"""Per-workspace project discovery and repo resolution.

Repos are resolved per active workspace:
  1. user override stored under <data_dir>/projects/<hash>/repos.json (edits apply to this project only)
  2. auto-discovered profile from the workspace directory (git remotes, pom.xml modules, ...)
  3. global repos.json fallback
Projects may contain only a backend or only a frontend; the discovered list reflects reality.
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import subprocess
from pathlib import Path

from .config import AppSettings, RepoConfig
from .errors import AppError

MODULE_RE = re.compile(r"<module>([^<]+)</module>")


def _git(repo_dir: Path, args: list[str]) -> str | None:
    try:
        out = subprocess.run(
            ["git", "-C", str(repo_dir)] + args,
            capture_output=True, timeout=30,
            env={**os.environ, "GIT_TERMINAL_PROMPT": "0"},
        )
        if out.returncode == 0:
            return out.stdout.decode("utf-8", errors="replace").strip() or None
    except Exception:
        pass
    return None


def _git_repos_in(workspace: Path) -> list[Path]:
    """Find git repos at depth 1 and 2 (skipping build/vendor dirs)."""
    skip = {"node_modules", "dist", "target", "build", ".git", ".idea", ".vscode", "apache-maven-3.6.3-repository"}
    found: list[Path] = []
    seen = set()
    def visit(d: Path, depth: int) -> None:
        try:
            entries = sorted(d.iterdir())
        except Exception:
            return
        for e in entries:
            if not e.is_dir() or e.name in skip or e.name.startswith("."):
                continue
            if (e / ".git").exists():
                key = e.resolve()
                if key not in seen:
                    seen.add(key)
                    found.append(e)
            elif depth < 2:
                visit(e, depth + 1)
    visit(workspace, 1)
    return found


def _detect_kind(repo_dir: Path) -> str | None:
    if (repo_dir / "pom.xml").is_file():
        return "backend"
    if (repo_dir / "package.json").is_file():
        return "frontend"
    return None


def _default_branch(repo_dir: Path) -> str:
    head = _git(repo_dir, ["symbolic-ref", "refs/remotes/origin/HEAD"])
    if head and head.startswith("refs/remotes/origin/"):
        return head[len("refs/remotes/origin/"):].strip()
    cur = _git(repo_dir, ["rev-parse", "--abbrev-ref", "HEAD"])
    return cur or "main"


def _maven_modules(repo_dir: Path) -> list[dict]:
    try:
        text = (repo_dir / "pom.xml").read_text(encoding="utf-8", errors="replace")
    except Exception:
        return []
    modules = []
    for m in MODULE_RE.finditer(text):
        rel = m.group(1).strip()
        if not rel or rel.startswith("${"):
            continue
        mod_dir = repo_dir / rel
        modules.append({
            "id": rel.replace("\\", "/").split("/")[-1],
            "label": rel.replace("\\", "/").split("/")[-1],
            "reactor": rel.replace("\\", "/"),
            "artifactDir": rel.replace("\\", "/") + "/target",
            "exists": mod_dir.is_dir(),
        })
    return modules


def _frontend_modules(repo_dir: Path) -> list[dict]:
    return []


def discover_workspace(workspace_dir: str) -> dict:
    ws_raw = (workspace_dir or "").strip()
    if not ws_raw:
        return {"workspace_dir": "", "exists": False, "repos": [], "source": "discovered"}
    ws = Path(ws_raw).expanduser().resolve()
    repos = []
    counter = 0
    for repo_dir in _git_repos_in(ws):
        kind = _detect_kind(repo_dir)
        if not kind:
            continue
        counter += 1
        url = _git(repo_dir, ["remote", "get-url", "origin"]) or ""
        entry = {
            "id": kind if kind not in [r["id"] for r in repos] else kind + "-" + str(counter),
            "name": "后端服务" if kind == "backend" else "前端工程",
            "dirName": repo_dir.name,
            "url": url,
            "defaultBranch": _default_branch(repo_dir),
            "modules": _maven_modules(repo_dir) if kind == "backend" else _frontend_modules(repo_dir),
        }
        repos.append(entry)
    return {"workspace_dir": str(ws), "exists": ws.is_dir(), "repos": repos, "source": "discovered"}


def projects_root(settings: AppSettings) -> Path:
    root = settings.root / "projects"
    root.mkdir(parents=True, exist_ok=True)
    return root


def workspace_hash(workspace_dir: str) -> str:
    norm = str(Path((workspace_dir or "").strip()).expanduser().resolve()).lower().replace("\\", "/")
    return hashlib.sha1(norm.encode("utf-8")).hexdigest()[:16]


def override_path(settings: AppSettings, workspace_dir: str) -> Path:
    return projects_root(settings) / workspace_hash(workspace_dir) / "repos.json"


def load_override(settings: AppSettings, workspace_dir: str) -> dict | None:
    p = override_path(settings, workspace_dir)
    try:
        data = json.loads(p.read_text(encoding="utf-8"))
        if isinstance(data, dict) and isinstance(data.get("repos"), list) and data["repos"]:
            return data
    except Exception:
        pass
    return None


def save_override(settings: AppSettings, workspace_dir: str, repos: list[dict]) -> dict:
    ws_raw = (workspace_dir or "").strip()
    if not ws_raw:
        raise AppError(400, "缺少工作区目录，无法保存项目级仓库信息")
    if not isinstance(repos, list) or not repos:
        raise AppError(400, "repos 必须是非空数组")
    p = override_path(settings, ws_raw)
    p.parent.mkdir(parents=True, exist_ok=True)
    payload = {"workspace_dir": str(Path(ws_raw).expanduser().resolve()), "repos": repos, "source": "override"}
    p.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return payload


def clear_override(settings: AppSettings, workspace_dir: str) -> bool:
    p = override_path(settings, workspace_dir)
    try:
        p.unlink()
        return True
    except FileNotFoundError:
        return False


def resolve_repos(settings: AppSettings, workspace_dir: str = "") -> dict:
    """Resolve the effective repo list for a workspace (override > discovered > global)."""
    ws_raw = (workspace_dir or "").strip()
    def _global_repos() -> list[dict]:
        try:
            data = json.loads((settings.config_dir / "repos.json").read_text(encoding="utf-8"))
            return data if isinstance(data, list) else []
        except Exception:
            return []

    if not ws_raw:
        return {"source": "config", "workspace_dir": "", "repos": _global_repos()}
    ov = load_override(settings, ws_raw)
    if ov:
        return {"source": "override", "workspace_dir": ov.get("workspace_dir", ws_raw), "repos": ov["repos"]}
    disc = discover_workspace(ws_raw)
    if disc["repos"]:
        return {"source": "discovered", "workspace_dir": disc["workspace_dir"], "repos": disc["repos"]}
    return {"source": "config", "workspace_dir": ws_raw, "repos": _global_repos()}


def repos_as_configs(resolved: dict) -> dict[str, RepoConfig]:
    out = {}
    for item in resolved["repos"]:
        try:
            out[item.get("id") or "repo"] = RepoConfig.from_dict(item)
        except Exception:
            continue
    return out
