"""Web bridge for the browser console.

Exposes the same /dsh-release-center/api/{dashboard,execute,git} contract that the
DSH native panel uses, so the web console can embed the exact same full-featured
UI (packaging workbench, Git workspace, tasks/logs, configuration) and stay in
sync with the DSH plugin. Git write actions are executed by the shared Node
git-workspace engine; everything else reuses the local FastAPI backend.
"""
from __future__ import annotations

import json
import os
import shlex
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from fastapi import Request
from starlette.concurrency import run_in_threadpool

from .config import AppSettings
from .errors import AppError
from .local_workspace import (
    can_open_local_files,
    inspect_workspace,
    open_in_file_manager,
    resolve_maven_repo,
    try_resolve_project_dir,
)
from .platform_utils import build_popen_argv, resolve_executable
from .schemas import BuildRequest

TERMINAL_STATUSES = {"success", "failed", "cancelled"}

GIT_ACTIONS = {
    "summary", "branches", "log", "commitDetail", "diff",
    "stage", "unstage", "discard", "commit",
    "checkout", "branchCreate", "branchDelete", "branchRename",
    "merge", "mergeAbort", "branchIncoming", "updateBranch", "syncBranch",
    "syncAllBranches", "deleteRemoteBranch", "rebase", "rebaseAbort",
    "cherryPick", "revert", "reset", "fetch", "pull", "push",
    "stashList", "stashPush", "stashApply", "stashDrop", "tagCreate", "tagDelete",
}

CONFIG_BOOL_KEYS = {"use_maven_settings", "maven_test_skip", "web_enabled"}
HOT_CONFIG_KEYS = {
    "workspace_dir", "default_branch", "maven_bin", "npm_bin", "pnpm_bin",
    "maven_repo", "maven_extra_args", "maven_jvm_opts", "java_home",
    "use_maven_settings", "maven_test_skip", "web_enabled", "frontend_pm",
    "frontend_build_script", "frontend_prod_script",
    "backend_dir_name", "frontend_dir_name", "python_bin",
}
# These change where/how the backend process itself runs, so they take effect after restart.
RESTART_CONFIG_KEYS = {"host", "port", "data_dir", "repo_dir", "config_dir", "static_dir"}


def _safe_home() -> Path:
    for key in ("USERPROFILE", "HOME"):
        val = os.environ.get(key)
        if val:
            return Path(val)
    try:
        return Path.home()
    except Exception:
        return Path.cwd()


def plugin_config_path() -> Path:
    raw = os.environ.get("RELEASE_CENTER_PLUGIN_CONFIG", "").strip()
    if raw:
        return Path(raw).expanduser()
    home_raw = os.environ.get("RELEASE_CENTER_PLUGIN_HOME", "").strip()
    home = Path(home_raw).expanduser() if home_raw else (_safe_home() / ".release-center-plugin")
    return home / "config.json"


def read_user_config_file() -> dict:
    path = plugin_config_path()
    if not path.is_file():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def _parse_extra_args(value) -> list[str]:
    if isinstance(value, list):
        return [str(x) for x in value if str(x).strip()]
    if isinstance(value, str) and value.strip():
        try:
            parsed = json.loads(value)
            if isinstance(parsed, list):
                return [str(x) for x in parsed if str(x).strip()]
        except Exception:
            pass
        try:
            return shlex.split(value, posix=(os.name != "nt"))
        except ValueError:
            return value.split()
    return []


def _to_bool(value, default: bool = True) -> bool:
    if isinstance(value, bool):
        return value
    if value is None:
        return default
    s = str(value).strip().lower()
    if s in {"1", "true", "yes", "on"}:
        return True
    if s in {"0", "false", "no", "off"}:
        return False
    return default


def _as_path_str(value) -> str:
    raw = str(value or "").strip()
    if not raw:
        return ""
    return str(Path(raw).expanduser().resolve())


def _detect_repo_root() -> Path:
    env = os.environ.get("RC_REPO_DIR", "").strip()
    if env:
        return Path(env).expanduser().resolve()
    return Path(__file__).resolve().parents[2]


class WebBridge:
    def __init__(self, settings, db, git, manager, planner, repos, policy):
        self.settings = settings
        self.db = db
        self.git = git
        self.manager = manager
        self.planner = planner
        self.repos = repos
        self.policy = policy
        self.repo_dir = _detect_repo_root()
        self._config_lock = threading.RLock()
        file_cfg = read_user_config_file()
        self.state = {
            "host": str(file_cfg.get("host") or os.environ.get("RC_HOST") or "127.0.0.1"),
            "port": int(file_cfg.get("port") or os.environ.get("RC_PORT") or 18765),
            "default_branch": str(file_cfg.get("default_branch") or os.environ.get("RC_DEFAULT_BRANCH") or "main-dev"),
            "python_bin": str(file_cfg.get("python_bin") or os.environ.get("RC_PYTHON_BIN") or ""),
        }
        self.pending = {}

    # ---------------- configuration ----------------

    def effective_config(self) -> dict:
        s = self.settings
        pending = self.pending
        names = s.effective_project_dir_names
        file_cfg = read_user_config_file()
        python_bin = file_cfg.get("python_bin") if "python_bin" in file_cfg else self.state["python_bin"]
        return {
            "repoDir": str(pending.get("repo_dir") or self.repo_dir),
            "workspaceDir": str(s.default_workspace_dir or ""),
            "dataDir": str(pending.get("data_dir") or s.root),
            "configDir": str(pending.get("config_dir") or s.config_dir),
            "staticDir": str(pending.get("static_dir") or s.static_dir),
            "host": str(pending.get("host") or file_cfg.get("host") or self.state["host"]),
            "port": int(pending.get("port") or file_cfg.get("port") or self.state["port"]),
            "pythonBin": str(python_bin or ""),
            "defaultBranch": str(pending.get("default_branch") or file_cfg.get("default_branch") or self.state["default_branch"]),
            "mavenBin": s.maven_bin,
            "npmBin": s.npm_bin,
            "pnpmBin": s.pnpm_bin,
            "mavenRepo": s.maven_repo,
            "mavenExtraArgs": list(s.maven_extra_args or []),
            "mavenJvmOpts": s.maven_jvm_opts,
            "javaHome": s.java_home,
            "useMavenSettings": bool(s.use_maven_settings),
            "mavenTestSkip": bool(s.maven_test_skip),
            "webEnabled": bool(s.web_enabled),
            "frontendPm": s.frontend_pm,
            "frontendBuildScript": s.frontend_build_script,
            "frontendProdScript": s.frontend_prod_script,
            "backendDirName": names.get("backend", "data-platform-server"),
            "frontendDirName": names.get("frontend", "data-platform-ui-admin"),
            "autoStart": True,
        }

    def config_get(self) -> dict:
        return {
            "config_file": str(plugin_config_path()),
            "effective": self.effective_config(),
            "file_values": read_user_config_file(),
            "plugin_row_config": {},
        }

    def config_set(self, values: dict | None) -> dict:
        if not isinstance(values, dict) or not values:
            raise RuntimeError("请通过 values 对象传入要修改的配置项")
        allowed = HOT_CONFIG_KEYS | RESTART_CONFIG_KEYS | {"data_dir"}
        clean: dict = {}
        for key, value in values.items():
            if key not in allowed or value is None:
                continue
            if key in CONFIG_BOOL_KEYS:
                clean[key] = _to_bool(value, True)
            elif key == "port":
                try:
                    port = int(value)
                except Exception as exc:
                    raise RuntimeError("端口必须是 1024–65535 之间的整数") from exc
                if not (1024 <= port <= 65535):
                    raise RuntimeError("端口必须是 1024–65535 之间的整数")
                clean[key] = port
            elif key == "maven_extra_args":
                clean[key] = _parse_extra_args(value)
            elif key in {"host"}:
                clean[key] = str(value).strip() or "127.0.0.1"
            elif key in {"data_dir", "repo_dir", "config_dir", "static_dir", "workspace_dir"}:
                clean[key] = _as_path_str(value)
            elif key in {"python_bin"}:
                clean[key] = str(value).strip()
            else:
                clean[key] = value

        if "data_dir" in clean and not clean["data_dir"]:
            raise RuntimeError("数据目录不能为空")
        if "python_bin" in clean and clean["python_bin"] == "":
            clean.pop("python_bin", None)
            clear_python_bin = True
        else:
            clear_python_bin = False

        with self._config_lock:
            old_effective = self.effective_config()
            path = plugin_config_path()
            path.parent.mkdir(parents=True, exist_ok=True)
            merged = read_user_config_file()
            if clear_python_bin:
                merged.pop("python_bin", None)
            merged.update(clean)
            path.write_text(json.dumps(merged, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

            restart_needed: list[str] = []
            # Decide before mutating live state whether startup parameters changed.
            for key in list(clean):
                if key not in RESTART_CONFIG_KEYS:
                    continue
                current_map = {
                    "host": old_effective.get("host"), "port": old_effective.get("port"),
                    "data_dir": old_effective.get("dataDir"), "repo_dir": old_effective.get("repoDir"),
                    "config_dir": old_effective.get("configDir"), "static_dir": old_effective.get("staticDir"),
                }
                if str(current_map.get(key)) != str(clean[key]):
                    restart_needed.append(key)
                    self.pending[key] = clean[key]

            s = self.settings
            if "workspace_dir" in clean:
                s.default_workspace_dir = clean["workspace_dir"]
            if "default_branch" in clean and str(clean["default_branch"]).strip():
                self.state["default_branch"] = str(clean["default_branch"]).strip()
            if "backend_dir_name" in clean and str(clean["backend_dir_name"]).strip():
                s.project_dir_names["backend"] = str(clean["backend_dir_name"]).strip()
            if "frontend_dir_name" in clean and str(clean["frontend_dir_name"]).strip():
                s.project_dir_names["frontend"] = str(clean["frontend_dir_name"]).strip()
            for key in ("maven_bin", "npm_bin", "pnpm_bin", "maven_repo", "maven_jvm_opts",
                        "java_home", "frontend_pm", "frontend_build_script", "frontend_prod_script"):
                if key in clean:
                    setattr(s, key, str(clean[key]))
            if "maven_extra_args" in clean:
                s.maven_extra_args = list(clean["maven_extra_args"])
            if "use_maven_settings" in clean:
                s.use_maven_settings = bool(clean["use_maven_settings"])
            if "maven_test_skip" in clean:
                s.maven_test_skip = bool(clean["maven_test_skip"])
            if "web_enabled" in clean:
                s.web_enabled = bool(clean["web_enabled"])
            if "port" in clean:
                self.state["port"] = int(clean["port"])
            if "host" in clean:
                self.state["host"] = str(clean["host"])
            if "python_bin" in clean:
                self.state["python_bin"] = str(clean["python_bin"])
            if clear_python_bin:
                self.state["python_bin"] = ""

            notes = ["配置已保存并立即生效。"]
            if "web_enabled" in clean:
                notes.append("网页端已启用，刷新页面即可使用。" if s.web_enabled else "网页端已禁用：当前页面刷新后将无法访问；可在 DSH「打包中心 → 路径与参数配置」或配置文件中重新启用。")
            if restart_needed:
                notes.append("端口/数据目录/仓库目录等启动参数已保存，重启本地打包服务后生效。")

            return {
                "ok": True,
                "config_file": str(path),
                "saved": clean,
                "effective": self.effective_config(),
                "service_restarted": False,
                "note": " ".join(notes),
            }

    # ---------------- git bridge ----------------

    def _git_workspace_js(self) -> Path:
        env = os.environ.get("RELEASE_CENTER_GIT_WORKSPACE_JS", "").strip()
        candidates = []
        if env:
            candidates.append(Path(env).expanduser())
        candidates.append(Path(__file__).resolve().with_name("git-workspace.js"))
        candidates.append(self.repo_dir / "integrations" / "dsh-plugin" / "git-workspace.js")
        candidates.append(self.repo_dir / "git-workspace.js")
        for candidate in candidates:
            if candidate.is_file():
                return candidate
        raise RuntimeError("未找到共享 Git 引擎 git-workspace.js，请先重新构建插件分发包")

    def policy_get(self) -> dict:
        path = Path(self.effective_config().get("configDir") or "") / "branch-policy.json"
        try:
            policy = json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            policy = {}
        return {"policy": policy, "policy_file": str(path)}

    def policy_set(self, payload: dict) -> dict:
        from .policies import normalize_policy
        merged = normalize_policy(self.policy.policy | payload)
        path = Path(self.effective_config().get("configDir") or "") / "branch-policy.json"
        tmp = path.with_suffix(".json.tmp")
        tmp.write_text(json.dumps(merged, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        tmp.replace(path)
        self.policy.apply_policy(merged)
        return {"ok": True, "policy": self.policy.policy, "policy_file": str(path)}

    def _load_branch_policy(self) -> dict:
        """Read branch-policy.json from the config dir to drive git branch guards."""
        try:
            config_dir = Path(self.effective_config().get("configDir") or "")
            policy = json.loads((config_dir / "branch-policy.json").read_text(encoding="utf-8"))
            if isinstance(policy, dict):
                return {
                    "productionBranch": policy.get("productionBranch"),
                    "integrationBranches": policy.get("independentBranches"),
                    "archivePrefixes": policy.get("archivePrefixes"),
                }
        except Exception:
            pass
        return {}

    def run_git_action(self, action: str, payload: dict, base_url: str = ""):
        if action not in GIT_ACTIONS:
            raise RuntimeError("unknown git action: " + str(action))
        payload = dict(payload or {})
        cfg = self.effective_config()
        if not payload.get("workspace_dir") and cfg.get("workspaceDir"):
            payload.setdefault("workspace_dir", cfg["workspaceDir"])
        settings = {
            "workspaceDir": cfg.get("workspaceDir") or "",
            "backendDirName": cfg.get("backendDirName") or "data-platform-server",
            "frontendDirName": cfg.get("frontendDirName") or "data-platform-ui-admin",
        }
        policy = self._load_branch_policy()
        if policy:
            settings["guard"] = policy
        node_bin = os.environ.get("RC_NODE_BIN", "").strip() or "node"
        argv = build_popen_argv([
            resolve_executable(node_bin),
            str(Path(__file__).resolve().with_name("git_bridge_runner.mjs")),
            str(self._git_workspace_js()),
        ])
        request = json.dumps({"action": action, "payload": payload, "settings": settings}, ensure_ascii=False)
        try:
            proc = subprocess.run(
                argv,
                input=request,
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=240,
            )
        except FileNotFoundError as exc:
            raise RuntimeError("未找到 Node.js，可配置环境变量 RC_NODE_BIN 指向 node 可执行文件") from exc
        except subprocess.TimeoutExpired as exc:
            raise RuntimeError("Git 操作超时（超过 240 秒）") from exc
        raw = (proc.stdout or "").strip()
        lines = [line for line in raw.splitlines() if line.strip()]
        if not lines:
            detail = (proc.stderr or "").strip()[:800]
            raise RuntimeError("Git 引擎无返回" + (f": {detail}" if detail else ""))
        try:
            response = json.loads(lines[-1])
        except Exception as exc:
            raise RuntimeError("Git 引擎返回无法解析: " + raw[:500]) from exc
        if not response.get("ok"):
            raise RuntimeError(response.get("error") or "Git 操作失败")
        return response.get("data")

    # ---------------- task summaries ----------------

    def summarize_task(self, task: dict, base_url: str, log_tail_chars: int = 0) -> dict:
        plan = task.get("plan") or {}
        artifact_dir = task.get("artifact_dir") or ""
        artifacts = []
        for item in task.get("artifacts") or []:
            rel = item.get("relative_path") or ""
            artifacts.append({
                "id": item.get("id"),
                "name": item.get("filename"),
                "kind": item.get("kind"),
                "size": item.get("size"),
                "sha256": item.get("sha256"),
                "path": str(Path(artifact_dir) / rel) if artifact_dir else rel,
            })
        out = {
            "task_id": task.get("id"),
            "status": task.get("status"),
            "error": task.get("error") or None,
            "is_latest_success": bool(task.get("is_latest_success")),
            "can_delete": bool(task.get("can_delete")),
            "delete_block_reason": task.get("delete_block_reason") or "",
            "created_at": task.get("created_at"),
            "started_at": task.get("started_at"),
            "finished_at": task.get("finished_at"),
            "artifact_dir": artifact_dir,
            "artifacts": artifacts,
            "plan_summary": {
                "environment": plan.get("environment"),
                "local_mode": plan.get("local_mode"),
                "workspace_dir": plan.get("workspace_dir"),
                "backend": (
                    {
                        "branch": plan["backend"].get("branch"),
                        "short_sha": plan["backend"].get("short_sha"),
                        "modules": [m.get("id") for m in plan["backend"].get("modules", [])],
                    }
                    if plan.get("backend") else None
                ),
                "frontend": (
                    {"branch": plan["frontend"].get("branch"), "short_sha": plan["frontend"].get("short_sha")}
                    if plan.get("frontend") else None
                ),
            },
            "web_url": base_url,
        }
        if log_tail_chars > 0 and task.get("id"):
            try:
                content = self.read_log_tail(task, max(log_tail_chars, 4096))
                out["log_tail"] = content[-log_tail_chars:] if len(content) > log_tail_chars else content
            except Exception as exc:
                out["log_error"] = str(exc)
        return out

    # ---------------- repos / workspace ----------------

    def rc_repos(self) -> dict:
        repos_out = []
        for repo in self.repos.values():
            repos_out.append({
                "id": repo.id,
                "name": repo.name,
                "url": repo.url,
                "default_branch": repo.default_branch,
                "modules": [
                    {"id": m.id, "label": m.label, "reactor": m.reactor, "artifact_dir": m.artifact_dir}
                    for m in repo.modules
                ],
            })
        policy = self.policy.policy if hasattr(self.policy, "policy") else {}
        return {
            "repos": repos_out,
            "branch_policy": policy,
            "default_workspace_dir": self.settings.default_workspace_dir or "",
        }

    def rc_workspace_inspect(self, args: dict) -> dict:
        ws = args.get("workspace_dir")
        if ws is None:
            ws = self.effective_config().get("workspaceDir") or ""
        return inspect_workspace(str(ws), self.settings.effective_project_dir_names)

    def rc_branches(self, args: dict) -> dict:
        repo_id = str(args.get("repo_id") or "backend")
        ws = args.get("workspace_dir")
        if ws is None:
            ws = self.effective_config().get("workspaceDir") or ""
        if str(ws).strip():
            project_dir = try_resolve_project_dir(str(ws), repo_id, True, self.settings.effective_project_dir_names)
            if project_dir is not None:
                branches = self.git.local_remote_branches(project_dir)
                return {
                    "branches": [item | {"policy_label": self.policy.label(item["branch"])} for item in branches],
                    "tags": [],
                    "source": "local-ls-remote",
                }
        data = self.git.list_refs(repo_id)
        data["branches"] = [item | {"policy_label": self.policy.label(item["branch"])} for item in data["branches"]]
        return data

    # ---------------- task helpers ----------------

    def _decorate(self, task: dict) -> dict:
        return task | self.manager.delete_state(task, self.db.latest_success_task_id())

    def _task_with_artifacts(self, task: dict) -> dict:
        return self._decorate(task) | {"artifacts": self.db.list_artifacts(task["id"])}

    def _build_task_line(self, base_url: str) -> dict:
        runtime = {
            "platform": sys.platform,
            "os_name": "macOS" if sys.platform == "darwin" else ("Windows" if sys.platform == "win32" else "Linux"),
            "can_open_local": can_open_local_files(),
            "default_workspace_dir": self.settings.default_workspace_dir,
            "maven_repo": str(resolve_maven_repo(self.settings.default_workspace_dir, self.settings.maven_repo))
            if (self.settings.default_workspace_dir or self.settings.maven_repo) else "",
        }
        rows = self.db.list_tasks(5)
        return {
            "ok": True, "url": base_url, "started_by_this_call": False,
            "config": self.effective_config(), "runtime": runtime,
            "recent_builds": [{"task_id": t.get("id"), "status": t.get("status")} for t in rows],
        }

    @staticmethod
    def _read_log_prefix(log_path: Path, offset: int) -> dict:
        if not log_path.exists():
            return {"content": "", "size": 0, "offset": offset, "reset": offset != 0, "truncated": False}
        size = log_path.stat().st_size
        reset = offset > size
        pos = 0 if reset else offset
        available = size - pos
        if available <= 0:
            return {"content": "", "size": size, "offset": pos, "reset": reset, "truncated": False}
        with log_path.open("rb") as handle:
            handle.seek(pos)
            data = handle.read(min(available, 512 * 1024))
        return {"content": data.decode("utf-8", errors="replace"), "size": size, "offset": pos + len(data), "reset": reset, "truncated": False}

    def read_log_tail(self, task: dict, tail_bytes: int) -> str:
        log_path = Path(task.get("log_path") or "")
        if not log_path.exists():
            return ""
        size = log_path.stat().st_size
        length = min(max(int(tail_bytes or 32768), 4096), 8 * 1024 * 1024)
        with log_path.open("rb") as handle:
            if size > length:
                handle.seek(size - length)
            data = handle.read()
        return data.decode("utf-8", errors="replace")

    def read_logs(self, task_id: str, args: dict) -> dict:
        task = self.db.get_task(task_id)
        if not task:
            raise RuntimeError("构建任务不存在")
        log_path = Path(task.get("log_path") or "")
        if args.get("offset") is not None:
            return self._read_log_prefix(log_path, max(int(args.get("offset") or 0), 0))
        if not log_path.exists():
            return {"content": "", "size": 0, "offset": 0, "truncated": False}
        size = log_path.stat().st_size
        tail_bytes = int(args.get("tail_bytes") or 32768)
        length = min(max(tail_bytes, 4096), 8 * 1024 * 1024)
        truncated = size > length
        with log_path.open("rb") as handle:
            if truncated:
                handle.seek(size - length)
            data = handle.read()
        return {"content": data.decode("utf-8", errors="replace"), "size": size, "offset": size, "truncated": truncated}

    def _build_task(self, args: dict, base_url: str) -> dict:
        request = BuildRequest(**self.build_body(args))
        task = self.manager.create_task(request, self.settings.admin_username)
        detail = self._task_with_artifacts(task)
        return self.summarize_task(detail, base_url, 0)

    def _wait_task(self, task_id: str, base_url: str, timeout_seconds, poll_seconds, log_tail_chars: int) -> dict:
        timeout = max(1, min(int(timeout_seconds or 45), 3600))
        poll = max(1, min(int(poll_seconds or 4), 30))
        deadline = time.monotonic() + timeout
        task = self.db.get_task(task_id)
        if not task:
            raise RuntimeError("构建任务不存在")
        while task.get("status") not in TERMINAL_STATUSES and time.monotonic() < deadline:
            time.sleep(min(poll, max(0.2, deadline - time.monotonic())))
            task = self.db.get_task(task_id)
            if not task:
                raise RuntimeError("构建任务不存在")
        detail = self._task_with_artifacts(task)
        done = task.get("status") in TERMINAL_STATUSES
        summary = self.summarize_task(detail, base_url, int(log_tail_chars or 0) if done else min(int(log_tail_chars or 0), 1500))
        summary["wait_completed"] = done
        if not done:
            summary["hint"] = "构建仍在进行中，可再次调用 rc_wait 或 rc_build_status / rc_logs 查询进度。"
        return summary

    # ---------------- build helpers ----------------

    def normalize_modules(self, raw):
        if raw is None or raw == []:
            return None
        arr = raw if isinstance(raw, list) else [raw]
        backend = self.repos.get("backend")
        available = backend.modules if backend else []
        ordered_ids = [m.id for m in available]
        by_id = {m.id: m for m in available}
        selected: set[str] = set()
        for item in arr:
            for token in str(item).split(","):
                token = token.strip()
                if not token:
                    continue
                if token in by_id:
                    selected.add(token)
                    continue
                matched = False
                for m in available:
                    parts = [p.strip() for p in m.reactor.split(",") if p.strip()]
                    if any(token == p or token in p or p.startswith(token + "/") for p in parts):
                        selected.add(m.id)
                        matched = True
                        break
                if not matched:
                    valid = ", ".join(ordered_ids)
                    raise RuntimeError(f"未知模块 \"{token}\"，可选模块 id: {valid}")
        result = [mid for mid in ordered_ids if mid in selected]
        return result or None

    def build_body(self, args: dict) -> dict:
        cfg = self.effective_config()
        if "workspace_dir" in args and args.get("workspace_dir") is not None:
            ws = args.get("workspace_dir")
        else:
            ws = cfg.get("workspaceDir") or ""
        backend_enabled = bool(args.get("backend_enabled", True))
        frontend_enabled = bool(args.get("frontend_enabled", False))
        b = args.get("backend") if isinstance(args.get("backend"), dict) else {}
        f = args.get("frontend") if isinstance(args.get("frontend"), dict) else {}
        if "enabled" in b:
            backend_enabled = bool(b.get("enabled"))
        if "enabled" in f:
            frontend_enabled = bool(f.get("enabled"))
        modules = self.normalize_modules(args.get("backend_modules") if args.get("backend_modules") is not None else b.get("modules"))
        from . import project_profile
        global_default = cfg.get("defaultBranch") or ""
        if str(ws or "").strip():
            proj_resolved = project_profile.resolve_repos(self.settings, str(ws))
            proj_default = project_profile.resolve_default_branch(self.settings, str(ws), proj_resolved, global_default) or global_default
        else:
            proj_default = global_default
        body = {
            "environment": args.get("environment") or "test",
            "note": args.get("note") or "",
            "workspace_dir": ws or "",
            "backend": {
                "enabled": backend_enabled,
                "branch": args.get("backend_branch") or b.get("branch") or proj_default,
            },
            "frontend": {
                "enabled": frontend_enabled,
                "branch": args.get("frontend_branch") or f.get("branch") or proj_default,
            },
        }
        sha_b = args.get("backend_expected_sha") or b.get("expected_sha")
        sha_f = args.get("frontend_expected_sha") or f.get("expected_sha")
        if sha_b:
            body["backend"]["expected_sha"] = sha_b
        if sha_f:
            body["frontend"]["expected_sha"] = sha_f
        if modules:
            body["backend"]["modules"] = modules
        return body

    # ---------------- tool execution ----------------

    def execute_tool(self, name: str, args: dict, base_url: str):
        args = args or {}
        if name == "rc_config_get":
            return self.config_get()
        if name == "rc_config_set":
            return self.config_set(args.get("values") if isinstance(args.get("values"), dict) else args)
        if name == "rc_policy_get":
            return self.policy_get()
        if name == "rc_policy_set":
            payload = args.get("policy") if isinstance(args.get("policy"), dict) else args
            return self.policy_set(payload)
        if name == "rc_project_repos":
            from . import project_profile
            act = str(args.get("action") or "get")
            ws = str(args.get("workspace_dir") or "").strip() or self.settings.default_workspace_dir
            global_default = self.effective_config().get("defaultBranch") or ""
            if act == "save":
                repos = args.get("repos") if isinstance(args.get("repos"), list) else None
                if repos is None:
                    repos = project_profile.resolve_repos(self.settings, ws)["repos"]
                db_arg = args.get("default_branch")
                if db_arg is not None:
                    db_arg = str(db_arg).strip()
                    if db_arg:
                        from .policies import validate_branch_name
                        validate_branch_name(db_arg)
                payload = project_profile.save_override(self.settings, ws, repos or [], default_branch=db_arg)
                self.db.audit(self.settings.admin_username, "project.repos_save", {"workspace_dir": payload["workspace_dir"], "repos": len(payload["repos"])})
                resolved = project_profile.resolve_repos(self.settings, ws)
                return {"ok": True, "source": "override", "workspace_dir": resolved["workspace_dir"], "repos": resolved["repos"],
                        "default_branch": project_profile.resolve_default_branch(self.settings, ws, resolved, global_default)}
            if act == "set_default_branch":
                db_arg = str(args.get("default_branch") or "").strip()
                if not db_arg:
                    raise AppError(400, "缺少 default_branch")
                from .policies import validate_branch_name
                validate_branch_name(db_arg)
                resolved = project_profile.resolve_repos(self.settings, ws)
                payload = project_profile.save_override(self.settings, ws, resolved["repos"] or [], default_branch=db_arg)
                self.db.audit(self.settings.admin_username, "project.default_branch_save", {"workspace_dir": payload["workspace_dir"], "default_branch": db_arg})
                resolved = project_profile.resolve_repos(self.settings, ws)
                return {"ok": True, "source": "override", "workspace_dir": resolved["workspace_dir"], "repos": resolved["repos"], "default_branch": db_arg}
            if act == "reset":
                removed = project_profile.clear_override(self.settings, ws)
                resolved = project_profile.resolve_repos(self.settings, ws)
                self.db.audit(self.settings.admin_username, "project.repos_reset", {"workspace_dir": ws, "removed": removed})
                return {"ok": True, "removed": removed, "source": resolved["source"], "repos": resolved["repos"],
                        "default_branch": project_profile.resolve_default_branch(self.settings, ws, resolved, global_default)}
            resolved = project_profile.resolve_repos(self.settings, ws)
            return {"workspace_dir": resolved["workspace_dir"], "source": resolved["source"], "repos": resolved["repos"],
                    "default_branch": project_profile.resolve_default_branch(self.settings, ws, resolved, global_default)}
        if name == "rc_service_status":
            return self._build_task_line(base_url)
        if name == "rc_repos":
            return self.rc_repos()
        if name == "rc_workspace_inspect":
            return self.rc_workspace_inspect(args)
        if name == "rc_branches":
            return self.rc_branches(args)
        if name == "rc_preview":
            prepared = self.planner.prepare(BuildRequest(**self.build_body(args)))
            return {"plan": prepared["plan"], "command_text": prepared["command_text"]}
        if name == "rc_build":
            if args.get("wait"):
                created = self._build_task(args, base_url)
                return self._wait_task(created["task_id"], base_url, args.get("wait_timeout_seconds", 600),
                                       args.get("poll_interval_seconds", 5), args.get("log_tail_chars", 3000))
            return self._build_task(args, base_url)
        if name == "rc_wait":
            return self._wait_task(str(args.get("task_id") or ""), base_url, args.get("timeout_seconds", 45),
                                   args.get("poll_interval_seconds", 4), args.get("log_tail_chars", 3000))
        if name == "rc_builds":
            limit = min(max(int(args.get("limit") or 10), 1), 200)
            latest_success_id = self.db.latest_success_task_id()
            tasks = [task | self.manager.delete_state(task, latest_success_id) for task in self.db.list_tasks(limit)]
            return {"items": [self.summarize_task(task, base_url, 0) for task in tasks]}
        if name == "rc_build_status":
            task_id = str(args.get("task_id") or "")
            task = self.db.get_task(task_id)
            if not task:
                raise RuntimeError("构建任务不存在")
            detail = self._task_with_artifacts(task)
            return self.summarize_task(detail, base_url, int(args.get("log_tail_chars") or 0))
        if name == "rc_logs":
            return self.read_logs(str(args.get("task_id") or ""), args)
        if name == "rc_cancel":
            task = self.manager.cancel_task(str(args.get("task_id") or ""), self.settings.admin_username)
            return self.summarize_task(self._task_with_artifacts(task), base_url, 0)
        if name == "rc_open_artifacts":
            task_id = str(args.get("task_id") or "")
            task = self.db.get_task(task_id)
            if not task:
                raise RuntimeError("构建任务不存在")
            target = str(args.get("target") or "folder")
            if target not in {"folder", "bundle"}:
                raise RuntimeError("不支持的打开目标")
            base = Path(task["artifact_dir"]).resolve()
            reveal = False
            target_path = base
            if target == "bundle":
                bundle = next((item for item in self.db.list_artifacts(task_id) if item["kind"] == "bundle"), None)
                if not bundle:
                    raise RuntimeError("完整物料包尚未生成")
                target_path = (base / bundle["relative_path"]).resolve()
                reveal = True
            try:
                target_path.relative_to(base)
            except ValueError as exc:
                raise RuntimeError("物料路径不合法") from exc
            opened, message = open_in_file_manager(target_path, reveal=reveal)
            self.db.audit(self.settings.admin_username, "build.open_artifacts",
                          {"task_id": task_id, "target": target, "opened": opened, "source": "web"})
            return {"opened": opened, "path": str(target_path), "detail": message}
        if name == "rc_delete_build":
            task_id = str(args.get("task_id") or "").strip()
            if not task_id:
                raise RuntimeError("task_id 不能为空")
            return self.manager.delete_task(task_id, self.settings.admin_username)
        if name == "rc_git_log":
            return self.run_git_action("log", args, base_url)
        if name == "rc_git_branches":
            return self.run_git_action("branches", args, base_url)
        if name == "rc_git_diff":
            return self.run_git_action("diff", args, base_url)
        if name == "rc_git_commit_detail":
            return self.run_git_action("commitDetail", args, base_url)
        raise RuntimeError("未知工具: " + name)

    def dashboard(self, body: dict, base_url: str) -> dict:
        cfg_info = self.config_get()
        repos = self.rc_repos()
        service = self._build_task_line(base_url)
        ws_dir = body.get("workspace_dir") if isinstance(body, dict) and isinstance(body.get("workspace_dir"), str) else (cfg_info.get("effective", {}).get("workspaceDir") or "")
        ws_inspect = None
        if ws_dir:
            try:
                ws_inspect = self.rc_workspace_inspect({"workspace_dir": ws_dir})
            except Exception as exc:
                ws_inspect = {"error": str(exc)}
        branch_lists = {"backend": [], "frontend": []}
        try:
            bb = self.rc_branches({"repo_id": "backend", "workspace_dir": ws_dir or ""})
            fb = self.rc_branches({"repo_id": "frontend", "workspace_dir": ws_dir or ""})
            branch_lists = {"backend": (bb or {}).get("branches", []), "frontend": (fb or {}).get("branches", [])}
        except Exception as exc:
            branch_lists["error"] = str(exc)
        from . import project_profile
        prof_resolved = project_profile.resolve_repos(self.settings, ws_dir or "")
        profile = {
            "workspace_dir": prof_resolved["workspace_dir"],
            "source": prof_resolved["source"],
            "repos": prof_resolved["repos"],
            "default_branch": project_profile.resolve_default_branch(self.settings, ws_dir or "", prof_resolved, (cfg_info.get("effective", {}) or {}).get("defaultBranch") or ""),
        }
        return {
            "config": cfg_info,
            "repos": repos,
            "profile": profile,
            "service": service,
            "workspace": ws_inspect,
            "branches": branch_lists,
            "webConsoleUrl": base_url,
        }


def register_web_bridge(app, settings, db, git, manager, planner, repos, policy) -> None:
    bridge = WebBridge(settings, db, git, manager, planner, repos, policy)
    app.state.web_bridge = bridge

    async def _read_json(request) -> dict:
        try:
            raw = await request.body()
            if not raw:
                return {}
            data = json.loads(raw.decode("utf-8", errors="replace"))
            return data if isinstance(data, dict) else {}
        except Exception:
            return {}

    @app.post("/dsh-release-center/api/dashboard")
    async def web_dashboard(request: Request):
        body = await _read_json(request)
        base_url = str(request.base_url).rstrip("/")
        try:
            data = await run_in_threadpool(bridge.dashboard, body, base_url)
            return {"ok": True, "data": data}
        except Exception as exc:
            return {"ok": False, "error": str(exc)}

    @app.post("/dsh-release-center/api/execute")
    async def web_execute(request: Request):
        body = await _read_json(request)
        tool = str(body.get("tool") or "")
        base_url = str(request.base_url).rstrip("/")
        try:
            data = await run_in_threadpool(bridge.execute_tool, tool, body.get("args") if isinstance(body.get("args"), dict) else {}, base_url)
            return {"ok": True, "data": data}
        except Exception as exc:
            return {"ok": False, "error": str(exc)}

    @app.post("/dsh-release-center/api/git")
    async def web_git(request: Request):
        body = await _read_json(request)
        action = str(body.get("action") or "")
        payload = body.get("payload") if isinstance(body.get("payload"), dict) else {}
        base_url = str(request.base_url).rstrip("/")
        try:
            data = await run_in_threadpool(bridge.run_git_action, action, payload, base_url)
            return {"ok": True, "data": data}
        except Exception as exc:
            return {"ok": False, "error": str(exc)}
