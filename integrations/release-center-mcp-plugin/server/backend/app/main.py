import asyncio
import html
import json
import logging
import sys
import threading
import time
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import FileResponse, JSONResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from starlette.responses import HTMLResponse

from .build_manager import BuildManager
from .config import AppSettings, load_settings
from .db import Database
from .errors import AppError
from .git_service import GitService
from .local_workspace import (
    can_open_local_files,
    inspect_workspace,
    open_in_file_manager,
    resolve_maven_repo,
    try_resolve_project_dir,
)
from .planner import BuildPlanner
from . import project_profile
from .policies import PolicyService, normalize_policy
from .schemas import BuildRequest, OpenArtifactRequest
from .web_bridge import plugin_config_path, read_user_config_file, register_web_bridge

logger = logging.getLogger("release-center")

TERMINAL_STATUSES = {"success", "failed", "cancelled"}
INITIAL_LOG_TAIL_BYTES = 256 * 1024
MAX_LOG_READ_BYTES = 512 * 1024
SSE_HEADERS = {
    "Cache-Control": "no-cache, no-transform",
    "Connection": "keep-alive",
    "X-Accel-Buffering": "no",
}


def _sse(event: str, payload: dict) -> str:
    return f"event: {event}\ndata: {json.dumps(payload, ensure_ascii=False)}\n\n"


def _initial_log_tail(log_path: Path) -> tuple[str, int, bool]:
    if not log_path.exists():
        return "", 0, False
    size = log_path.stat().st_size
    start = max(0, size - INITIAL_LOG_TAIL_BYTES)
    with log_path.open("rb") as handle:
        handle.seek(start)
        data = handle.read(size - start)
    truncated = start > 0
    if truncated:
        newline = data.find(b"\n")
        if newline >= 0:
            data = data[newline + 1 :]
            start += newline + 1
    return data.decode("utf-8", errors="replace"), start + len(data), truncated


def _read_log_chunk(log_path: Path, offset: int, flush: bool = False) -> tuple[str, int, bool]:
    if not log_path.exists():
        return "", 0, offset != 0
    size = log_path.stat().st_size
    reset = offset > size
    pos = 0 if reset else offset
    available = size - pos
    if available <= 0:
        return "", pos, reset
    with log_path.open("rb") as handle:
        handle.seek(pos)
        data = handle.read(min(available, MAX_LOG_READ_BYTES))
    if not flush:
        newline = max(data.rfind(b"\n"), data.rfind(b"\r"))
        if newline >= 0 and newline + 1 < len(data):
            data = data[: newline + 1]
        elif newline < 0 and len(data) < 64 * 1024:
            return "", pos, reset
    return data.decode("utf-8", errors="replace"), pos + len(data), reset


def create_app(settings: AppSettings | None = None) -> FastAPI:
    settings = settings or load_settings()
    settings.ensure_directories()
    repos = settings.load_repos()
    policy = PolicyService(settings.load_policy())
    db = Database(settings.db_path)
    git = GitService(settings, repos)
    planner = BuildPlanner(settings, repos, git, policy)
    manager = BuildManager(settings, db, git, planner, policy.command_timeout)

    @asynccontextmanager
    async def lifespan(_: FastAPI):
        manager.start()
        import os
        if os.environ.get("RELEASE_CENTER_SYNC_MIRRORS_ON_START") == "1":
            for repo_id in repos:
                if not git.mirror_path(repo_id).exists():
                    threading.Thread(target=_safe_initial_sync, args=(git, repo_id), daemon=True).start()
        yield
        manager.stop()

    def _safe_initial_sync(service: GitService, repo_id: str) -> None:
        try:
            service.sync(repo_id)
        except Exception as exc:
            logger.warning("Initial repository sync failed for %s: %s", repo_id, exc)

    app = FastAPI(title="前后端系统构建中心", version="1.7.0", lifespan=lifespan)
    app.state.settings = settings
    app.state.db = db
    app.state.git = git
    app.state.policy = policy
    app.state.planner = planner
    app.state.manager = manager
    app.state.repos = repos

    @app.exception_handler(AppError)
    async def app_error_handler(_: Request, exc: AppError):
        return JSONResponse(status_code=exc.status_code, content={"detail": exc.message})

    @app.exception_handler(RequestValidationError)
    async def validation_error_handler(_: Request, exc: RequestValidationError):
        return JSONResponse(status_code=422, content={"detail": f"请求参数不合法: {exc.errors()[:3]}"})

    @app.middleware("http")
    async def authentication_middleware(request: Request, call_next):
        path = request.url.path
        if path.startswith("/api/") or path.startswith("/dsh-release-center/api/"):
            if request.method not in {"GET", "HEAD", "OPTIONS"}:
                if request.headers.get("x-requested-with") != "release-center":
                    return JSONResponse(status_code=403, content={"detail": "缺少防跨站请求标识"})
            request.state.username = settings.admin_username
        return await call_next(request)

    @app.get("/api/health")
    def health():
        return {"status": "ok", "service": "release-center"}

    @app.get("/api/auth/me")
    def me(request: Request):
        return {"username": settings.admin_username}

    @app.get("/api/runtime")
    def runtime_info():
        return {
            "platform": sys.platform,
            "os_name": "macOS" if sys.platform == "darwin" else ("Windows" if sys.platform == "win32" else "Linux"),
            "can_open_local": can_open_local_files(),
            "default_workspace_dir": settings.default_workspace_dir,
            "maven_repo": str(resolve_maven_repo(settings.default_workspace_dir, settings.maven_repo)) if (settings.default_workspace_dir or settings.maven_repo) else "",
        }

    @app.get("/api/workspace/inspect")
    def workspace_inspect(path: str):
        return inspect_workspace(path, settings.effective_project_dir_names)

    def _global_default_branch() -> str:
        return str(read_user_config_file().get("default_branch") or "")

    def _workspace_profile_payload(ws: str) -> dict:
        resolved = project_profile.resolve_repos(settings, ws)
        return {
            "workspace_dir": resolved["workspace_dir"],
            "source": resolved["source"],
            "repos": resolved["repos"],
            "default_branch": project_profile.resolve_default_branch(settings, ws, resolved, _global_default_branch()),
        }

    @app.get("/api/workspace/profile")
    def workspace_profile(workspace_dir: str = ""):
        ws = (workspace_dir or "").strip() or settings.default_workspace_dir
        return _workspace_profile_payload(ws)

    @app.put("/api/workspace/profile")
    def save_workspace_profile(request: Request, body: dict):
        if not isinstance(body, dict):
            raise AppError(400, "请求体必须是 JSON 对象")
        ws = (body.get("workspace_dir") or "").strip() or settings.default_workspace_dir
        repos = body.get("repos")
        if repos is None:
            repos = project_profile.resolve_repos(settings, ws)["repos"]
        if not isinstance(repos, list) or not repos:
            raise AppError(400, "repos 必须是非空数组")
        db_val = body.get("default_branch")
        if db_val is not None:
            db_val = str(db_val).strip()
            if db_val:
                from .policies import validate_branch_name
                validate_branch_name(db_val)
        payload = project_profile.save_override(settings, ws, repos, default_branch=db_val)
        db.audit(request.state.username, "project.repos_save", {"workspace_dir": payload["workspace_dir"], "repos": len(payload["repos"])})
        out = _workspace_profile_payload(ws)
        out.update({"ok": True, "source": "override", "workspace_dir": payload["workspace_dir"], "repos": payload["repos"]})
        return out

    @app.delete("/api/workspace/profile")
    def reset_workspace_profile(request: Request, workspace_dir: str = ""):
        ws = (workspace_dir or "").strip() or settings.default_workspace_dir
        removed = project_profile.clear_override(settings, ws)
        db.audit(request.state.username, "project.repos_reset", {"workspace_dir": ws, "removed": removed})
        out = _workspace_profile_payload(ws)
        out.update({"ok": True, "removed": removed})
        return out

    @app.get("/api/repos")
    def list_repos():
        return [repo.public_dict() for repo in repos.values()]

    @app.get("/api/policy")
    def get_policy():
        return {"policy": app.state.policy.policy, "policy_file": str(settings.config_dir / "branch-policy.json")}

    @app.put("/api/policy")
    def put_policy(payload: dict):
        if isinstance(payload.get("policy"), dict):
            payload = payload["policy"]
        merged = normalize_policy(app.state.policy.policy | payload)
        target = settings.config_dir / "branch-policy.json"
        tmp = target.with_suffix(".json.tmp")
        tmp.write_text(json.dumps(merged, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        tmp.replace(target)
        app.state.policy.apply_policy(merged)
        return {"ok": True, "policy": app.state.policy.policy, "policy_file": str(target)}

    @app.post("/api/repos/{repo_id}/sync")
    def sync_repo(repo_id: str, request: Request):
        result = git.sync(repo_id)
        db.audit(request.state.username, "git.sync", result)
        return result

    @app.get("/api/repos/{repo_id}/refs")
    def list_refs(repo_id: str, workspace_dir: str = ""):
        if workspace_dir.strip():
            project_dir = try_resolve_project_dir(workspace_dir, repo_id, True, settings.effective_project_dir_names)
            if project_dir is not None:
                branches = git.local_remote_branches(project_dir)
                return {
                    "branches": [item | {"policy_label": policy.label(item["branch"])} for item in branches],
                    "tags": [],
                    "source": "local-ls-remote",
                }
        data = git.list_refs(repo_id)
        data["branches"] = [
            item | {"policy_label": policy.label(item["branch"])} for item in data["branches"]
        ]
        return data

    def _local_read_repo(repo_id: str, workspace_dir: str) -> Path | None:
        """Resolve a local repo dir for read-only history/diff views (avoids blocking full mirror clones)."""
        ws = (workspace_dir or "").strip() or (settings.default_workspace_dir or "").strip()
        if not ws:
            return None
        return try_resolve_project_dir(ws, repo_id, True, settings.effective_project_dir_names)

    @app.get("/api/repos/{repo_id}/commits")
    def commits(repo_id: str, ref: str | None = None, all_refs: bool = False, skip: int = 0, limit: int = 80, workspace_dir: str = ""):
        return git.commits(repo_id, ref, all_refs, skip, limit, project_dir=_local_read_repo(repo_id, workspace_dir))

    @app.get("/api/repos/{repo_id}/branches/{branch:path}/latest")
    def latest_commit(repo_id: str, branch: str, workspace_dir: str = ""):
        if workspace_dir.strip():
            project_dir = try_resolve_project_dir(workspace_dir, repo_id, True, settings.effective_project_dir_names)
            if project_dir is not None:
                sha = git.local_branch_remote_sha(project_dir, branch)
                return {
                    "branch": {"branch": branch, "sha": sha},
                    "commit": {"sha": sha, "short_sha": sha[:8]},
                    "source": "local-ls-remote",
                }
        return git.latest_for_branch(repo_id, branch)

    @app.get("/api/repos/{repo_id}/commits/{sha}")
    def commit_detail(repo_id: str, sha: str, workspace_dir: str = ""):
        return git.commit_detail(repo_id, sha, project_dir=_local_read_repo(repo_id, workspace_dir))

    @app.post("/api/builds/preview")
    def preview_build(body: BuildRequest):
        prepared = planner.prepare(body)
        return {"plan": prepared["plan"], "command_text": prepared["command_text"]}

    @app.post("/api/builds", status_code=202)
    def create_build(body: BuildRequest, request: Request):
        return manager.create_task(body, request.state.username)

    def with_delete_state(task: dict, latest_success_task_id: str | None = None) -> dict:
        if latest_success_task_id is None:
            latest_success_task_id = db.latest_success_task_id()
        return task | manager.delete_state(task, latest_success_task_id)

    @app.get("/api/builds")
    def list_builds(limit: int = 50):
        latest_success_task_id = db.latest_success_task_id()
        return [with_delete_state(task, latest_success_task_id) for task in db.list_tasks(limit)]

    def with_artifacts(task: dict) -> dict:
        return with_delete_state(task) | {"artifacts": db.list_artifacts(task["id"])}

    @app.get("/api/builds/events")
    def builds_events(limit: int = 50):
        async def stream():
            last_signature = None
            last_ping = time.monotonic()
            while True:
                items = await asyncio.to_thread(db.list_tasks, limit)
                latest_success_task_id = await asyncio.to_thread(db.latest_success_task_id)
                items = [with_delete_state(item, latest_success_task_id) for item in items]
                signature = [
                    (item["id"], item["status"], item["error"], item["started_at"], item["finished_at"],
                     item.get("can_delete"), item.get("is_latest_success"))
                    for item in items
                ]
                now = time.monotonic()
                if signature != last_signature:
                    last_signature = signature
                    yield _sse("tasks", {"items": items})
                    last_ping = now
                elif now - last_ping >= 10:
                    yield ": ping\n\n"
                    last_ping = now
                await asyncio.sleep(0.8)

        return StreamingResponse(stream(), media_type="text/event-stream", headers=SSE_HEADERS)

    @app.get("/api/builds/{task_id}")
    def get_build(task_id: str):
        task = db.get_task(task_id)
        if not task:
            raise AppError(404, "构建任务不存在")
        return with_artifacts(task)

    @app.get("/api/builds/{task_id}/log")
    def task_log(task_id: str, tail_bytes: int = 131072, offset: int | None = None):
        task = db.get_task(task_id)
        if not task:
            raise AppError(404, "构建任务不存在")
        log_path = Path(task["log_path"])
        if offset is not None:
            content, next_offset, reset = _read_log_chunk(log_path, max(offset, 0), flush=True)
            size = log_path.stat().st_size if log_path.exists() else 0
            return {"content": content, "size": size, "offset": next_offset, "reset": reset, "truncated": False}
        if not log_path.exists():
            return {"content": "", "size": 0}
        size = log_path.stat().st_size
        length = min(max(tail_bytes, 4096), 8 * 1024 * 1024)
        with log_path.open("rb") as handle:
            if size > length:
                handle.seek(size - length)
            content = handle.read().decode("utf-8", errors="replace")
        return {"content": content, "size": size, "offset": size, "truncated": size > length}

    @app.get("/api/builds/{task_id}/log/download")
    def download_task_log(task_id: str):
        task = db.get_task(task_id)
        if not task:
            raise AppError(404, "构建任务不存在")
        log_path = Path(task["log_path"])
        if not log_path.is_file():
            raise AppError(404, "日志文件尚未生成")
        return FileResponse(log_path, media_type="text/plain; charset=utf-8", filename=f"build-{task_id[:12]}.log")

    @app.get("/api/builds/{task_id}/stream")
    def task_stream(task_id: str, offset: int | None = None):
        task = db.get_task(task_id)
        if not task:
            raise AppError(404, "构建任务不存在")

        def task_signature(current: dict) -> tuple:
            return (current["status"], current["error"], current["started_at"], current["finished_at"])

        async def stream():
            log_path = Path(task["log_path"])
            current_offset = max(offset, 0) if offset is not None else 0
            if offset is None:
                content, current_offset, truncated = await asyncio.to_thread(_initial_log_tail, log_path)
                yield _sse("log", {
                    "content": content, "offset": current_offset, "reset": True, "truncated": truncated,
                })
            else:
                content, current_offset, reset = await asyncio.to_thread(_read_log_chunk, log_path, current_offset)
                if content or reset:
                    yield _sse("log", {
                        "content": content, "offset": current_offset, "reset": reset, "truncated": False,
                    })

            current = await asyncio.to_thread(db.get_task, task_id)
            if not current:
                return
            last_signature = task_signature(current)
            yield _sse("task", with_artifacts(current))

            last_ping = time.monotonic()
            terminal_since: float | None = None
            while True:
                text, next_offset, reset = await asyncio.to_thread(_read_log_chunk, log_path, current_offset)
                if text or reset:
                    current_offset = next_offset
                    yield _sse("log", {
                        "content": text, "offset": current_offset, "reset": reset, "truncated": False,
                    })

                current = await asyncio.to_thread(db.get_task, task_id)
                if not current:
                    return
                signature = task_signature(current)
                if signature != last_signature:
                    last_signature = signature
                    yield _sse("task", with_artifacts(current))

                now = time.monotonic()
                if current["status"] in TERMINAL_STATUSES:
                    size = log_path.stat().st_size if log_path.exists() else 0
                    if next_offset >= size:
                        if terminal_since is None:
                            terminal_since = now
                        elif now - terminal_since >= 1.0:
                            tail_text, current_offset, _ = await asyncio.to_thread(
                                _read_log_chunk, log_path, current_offset, True
                            )
                            if tail_text:
                                yield _sse("log", {
                                    "content": tail_text, "offset": current_offset, "reset": False, "truncated": False,
                                })
                            yield _sse("task", with_artifacts(current))
                            yield _sse("done", {"status": current["status"]})
                            return
                    else:
                        terminal_since = None
                else:
                    terminal_since = None

                if now - last_ping >= 10:
                    yield ": ping\n\n"
                    last_ping = now
                await asyncio.sleep(0.35)

        return StreamingResponse(stream(), media_type="text/event-stream", headers=SSE_HEADERS)

    @app.post("/api/builds/{task_id}/cancel")
    def cancel_build(task_id: str, request: Request):
        return with_artifacts(manager.cancel_task(task_id, request.state.username))

    @app.delete("/api/builds/{task_id}")
    def delete_build(task_id: str, request: Request):
        return manager.delete_task(task_id, request.state.username)

    @app.post("/api/builds/{task_id}/open-artifacts")
    def open_artifacts(task_id: str, body: OpenArtifactRequest, request: Request):
        task = db.get_task(task_id)
        if not task:
            raise AppError(404, "构建任务不存在")
        if body.target not in {"folder", "bundle"}:
            raise AppError(400, "不支持的打开目标")
        base = Path(task["artifact_dir"]).resolve()
        target = base
        reveal = False
        if body.target == "bundle":
            bundle = next((item for item in db.list_artifacts(task_id) if item["kind"] == "bundle"), None)
            if not bundle:
                raise AppError(404, "完整物料包尚未生成")
            target = (base / bundle["relative_path"]).resolve()
            reveal = True
        try:
            target.relative_to(base)
        except ValueError as exc:
            raise AppError(403, "物料路径不合法") from exc
        opened, message = open_in_file_manager(target, reveal=reveal)
        db.audit(request.state.username, "build.open_artifacts", {"task_id": task_id, "target": body.target, "opened": opened})
        return {"opened": opened, "path": str(target), "detail": message}

    @app.get("/api/artifacts/{artifact_id}/download")
    def download_artifact(artifact_id: int):
        artifact = db.get_artifact(artifact_id)
        if not artifact:
            raise AppError(404, "物料记录不存在")
        task = db.get_task(artifact["task_id"])
        if not task:
            raise AppError(404, "构建任务不存在")
        base = Path(task["artifact_dir"]).resolve()
        candidate = (base / artifact["relative_path"]).resolve()
        try:
            candidate.relative_to(base)
        except ValueError as exc:
            raise AppError(403, "物料路径不合法") from exc
        if not candidate.is_file():
            raise AppError(404, "物料文件不存在")
        return FileResponse(candidate, filename=artifact["filename"], media_type="application/octet-stream")

    register_web_bridge(app, settings, db, git, manager, planner, repos, policy)

    static_files = StaticFiles(directory=str(settings.static_dir), html=True, check_dir=False)

    def _web_disabled_page() -> str:
        cfg_path = html.escape(str(plugin_config_path()))
        return (
            "<!doctype html><html lang=\"zh-CN\"><head><meta charset=\"utf-8\">"
            "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
            "<title>网页端已禁用 · Release Center</title><style>"
            "body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f5f6f7;color:#181c23;font-family:-apple-system,BlinkMacSystemFont,'Microsoft YaHei',sans-serif;}"
            ".card{width:min(620px,calc(100vw - 48px));background:#fff;border:1px solid #e3e5e9;border-radius:14px;padding:28px 30px;box-shadow:0 12px 36px rgba(20,30,40,.08);}"
            "h1{margin:0 0 10px;font-size:20px;}p{margin:8px 0;color:#3b424d;font-size:14px;line-height:1.7;}"
            "code{background:#f2f4f5;border-radius:5px;padding:2px 6px;font-family:Consolas,monospace;font-size:12.5px;word-break:break-all;}"
            "a{color:#0f6f5c;}"
            "</style></head><body><div class=\"card\">"
            "<h1>浏览器网页端当前已禁用</h1>"
            "<p>网页端开关已关闭，因此不再展示打包中心页面；<strong>DSH 插件面板、对话工具与 MCP 工具仍可正常使用</strong>。</p>"
            "<p>需要重新启用时，请在 DSH 插件「打包中心 → 路径与参数配置 → 网页端」打开「启用浏览器网页端」，"
            "或执行 <code>rc_config_set {&quot;values&quot;:{&quot;web_enabled&quot;:true}}</code>，"
            "也可以编辑用户配置文件 <code>" + cfg_path + "</code> 将 <code>web_enabled</code> 设为 <code>true</code> 后重启本地打包服务。</p>"
            "<p>DSH 原生面板入口不变，可在会话顶部点击「打包中心」继续使用。</p>"
            "</div></body></html>"
        )

    async def frontend_app(scope, receive, send):
        if scope.get("type") == "http" and not settings.web_enabled:
            response = HTMLResponse(_web_disabled_page(), status_code=403)
            await response(scope, receive, send)
            return
        await static_files(scope, receive, send)

    app.mount("/", frontend_app, name="static")
    return app


app = create_app()
