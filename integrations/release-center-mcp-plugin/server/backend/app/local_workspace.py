import shutil
import subprocess
import sys
from pathlib import Path

from .errors import AppError
from .platform_utils import safe_home

PROJECT_DIR_NAMES = {
    "backend": "data-platform-server",
    "frontend": "data-platform-ui-admin",
}


def _git(project_dir: Path, args: list[str], timeout: int = 120) -> str:
    proc = subprocess.run(
        ["git", "-C", str(project_dir), *args],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        timeout=timeout,
    )
    if proc.returncode != 0:
        detail = (proc.stderr or proc.stdout).strip()[-600:]
        raise AppError(400, f"本地仓库 Git 检查失败 ({project_dir}): {detail}")
    return proc.stdout.strip()


def _project_names(overrides: dict[str, str] | None = None) -> dict[str, str]:
    merged = dict(PROJECT_DIR_NAMES)
    if overrides:
        merged.update({k: v for k, v in overrides.items() if v})
    return merged


def try_resolve_project_dir(
    workspace_dir: str, component_key: str, other_enabled: bool = False, project_dir_names: dict[str, str] | None = None
) -> Path | None:
    raw = (workspace_dir or "").strip()
    if not raw:
        return None
    ws = Path(raw).expanduser().resolve()
    if not ws.is_dir():
        return None
    names = _project_names(project_dir_names)
    expected_name = names[component_key]
    candidate = ws / expected_name
    if candidate.is_dir():
        return candidate
    if not other_enabled and ws.name == expected_name and (ws / ".git").exists():
        return ws
    return None


def resolve_project_dir(
    workspace_dir: str, component_key: str, other_enabled: bool = False, project_dir_names: dict[str, str] | None = None
) -> Path:
    raw = (workspace_dir or "").strip()
    if not raw:
        raise AppError(400, "请填写本地工程所在目录")
    resolved = try_resolve_project_dir(raw, component_key, other_enabled, project_dir_names)
    if resolved is not None:
        return resolved
    ws = Path(raw).expanduser().resolve()
    if not ws.is_dir():
        raise AppError(400, f"本地工程目录不存在: {ws}")
    expected = _project_names(project_dir_names)[component_key]
    raise AppError(400, f"未在 {ws} 下找到 {expected} 工程目录")


def resolve_maven_repo(workspace_dir: str, explicit_repo: str = "") -> Path | None:
    if (explicit_repo or "").strip():
        repo = Path(explicit_repo.strip()).expanduser().resolve()
        if repo.is_dir():
            return repo
    if workspace_dir:
        ws = Path(workspace_dir).expanduser().resolve()
        workspace_repo = ws / "apache-maven-3.6.3-repository"
        if workspace_repo.is_dir():
            return workspace_repo
    default_repo = safe_home() / ".m2" / "repository"
    if default_repo.is_dir():
        return default_repo
    return None


def inspect_workspace(workspace_dir: str, project_dir_names: dict[str, str] | None = None) -> dict:
    ws = Path((workspace_dir or "").strip()).expanduser().resolve()
    result = {"workspace_dir": str(ws), "exists": ws.is_dir(), "backend": None, "frontend": None}
    if not ws.is_dir():
        return result
    for key, dir_name in _project_names(project_dir_names).items():
        project_dir = ws / dir_name
        info = {"path": str(project_dir), "exists": project_dir.is_dir(), "branch": "", "head": "", "dirty": False}
        if info["exists"] and (project_dir / ".git").exists():
            info["branch"] = _git(project_dir, ["rev-parse", "--abbrev-ref", "HEAD"])
            info["head"] = _git(project_dir, ["rev-parse", "HEAD"])
            info["dirty"] = bool(_git(project_dir, ["status", "--porcelain", "--untracked-files=no"]))
        elif info["exists"]:
            info["exists"] = False
        if key == "frontend":
            info["has_node_modules"] = (project_dir / "node_modules").is_dir()
        result[key] = info
    return result


def can_open_local_files() -> bool:
    if sys.platform in {"darwin", "win32"}:
        return True
    import os
    return bool(shutil.which("xdg-open") and (os.environ.get("DISPLAY") or os.environ.get("WAYLAND_DISPLAY")))


def open_in_file_manager(target: Path, reveal: bool = False) -> tuple[bool, str]:
    if not target.exists():
        return False, f"目标路径不存在: {target}"
    try:
        if sys.platform == "darwin":
            args = ["open", "-R", str(target)] if reveal else ["open", str(target)]
            proc = subprocess.run(args, capture_output=True, text=True, timeout=15)
            if proc.returncode != 0:
                return False, (proc.stderr or "调用 Finder 失败").strip()
            return True, ""
        if sys.platform == "win32":
            args = ["explorer", f"/select,{target}"] if reveal else ["explorer", str(target)]
            subprocess.Popen(args)
            return True, ""
        import os
        if can_open_local_files():
            folder = target.parent if reveal else target
            proc = subprocess.run(
                ["xdg-open", str(folder)], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=15
            )
            if proc.returncode != 0:
                return False, (proc.stderr or "调用 xdg-open 失败").strip()
            return True, ""
        return False, "当前构建服务未运行在本机图形桌面环境，无法直接唤起文件管理器，请下载完整物料包或手动复制路径。"
    except Exception as exc:
        return False, f"打开文件管理器失败: {exc}"
