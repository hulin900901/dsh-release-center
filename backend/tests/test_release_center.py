import json
import shutil
import subprocess
import time
import zipfile
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.build_manager import BuildManager
from app.config import AppSettings
from app.db import Database
from app.errors import AppError
from app.git_service import GitService
from app.main import create_app
from app.planner import BuildPlanner
from app.policies import PolicyService, validate_branch_name
from app import project_profile
from app.schemas import BuildRequest


def run(args, cwd=None):
    subprocess.run(args, cwd=cwd, check=True, capture_output=True, text=True)


def make_origin(path: Path) -> str:
    path.mkdir(parents=True)
    run(["git", "init", "-b", "main-dev", str(path)])
    run(["git", "config", "user.email", "test@example.com"], path)
    run(["git", "config", "user.name", "Test"], path)
    (path / "README.md").write_text("base\n")
    run(["git", "add", "README.md"], path)
    run(["git", "commit", "-m", "initial"], path)
    run(["git", "branch", "feature/demo"], path)
    run(["git", "branch", "archive/20261218/old"], path)
    return str(path)


def settings_for(tmp_path: Path, backend_url: str = "", frontend_url: str = "") -> AppSettings:
    project = Path(__file__).resolve().parents[2]
    config_dir = tmp_path / "config"
    shutil.copytree(project / "config", config_dir)
    repo_data = [
        {
            "id": "backend", "name": "后端", "url": backend_url, "defaultBranch": "main-dev",
            "modules": [{
                "id": "gateway", "label": "Gateway", "reactor": "platform-gateway-2.0",
                "artifactDir": "platform-gateway-2.0/target",
            }],
        },
        {"id": "frontend", "name": "前端", "url": frontend_url, "defaultBranch": "main-dev", "modules": []},
    ]
    (config_dir / "repos.json").write_text(json.dumps(repo_data), encoding="utf-8")
    return AppSettings(
        root=tmp_path / "state",
        config_dir=config_dir,
        static_dir=tmp_path / "static",
        maven_bin="mvn",
        pnpm_bin="pnpm",
        admin_username="admin",
        admin_password="test-password",
        session_secret="test-secret-key",
    )


def test_auth_credentials_loaded_from_config_file(tmp_path: Path):
    settings = settings_for(tmp_path)
    (settings.config_dir / "auth.json").write_text(
        '{"username": "xsds_2026", "password": "Sjyy@2025"}', encoding="utf-8"
    )
    import os
    from app.config import load_settings
    old_root = os.environ.get("RELEASE_CENTER_ROOT")
    old_config = os.environ.get("RELEASE_CENTER_CONFIG_DIR")
    os.environ["RELEASE_CENTER_ROOT"] = str(settings.root)
    os.environ["RELEASE_CENTER_CONFIG_DIR"] = str(settings.config_dir)
    try:
        loaded = load_settings()
    finally:
        if old_root is None:
            os.environ.pop("RELEASE_CENTER_ROOT", None)
        else:
            os.environ["RELEASE_CENTER_ROOT"] = old_root
        if old_config is None:
            os.environ.pop("RELEASE_CENTER_CONFIG_DIR", None)
        else:
            os.environ["RELEASE_CENTER_CONFIG_DIR"] = old_config
    assert loaded.admin_username == "xsds_2026"
    assert loaded.admin_password == "Sjyy@2025"


def test_branch_policy_enforced():
    policy = PolicyService({"productionBranch": "main-dev"})
    policy.assert_build_allowed("prod", "main-dev")
    policy.assert_build_allowed("test", "feature/demo")
    with pytest.raises(AppError) as prod_error:
        policy.assert_build_allowed("prod", "feature/demo")
    assert prod_error.value.status_code == 403
    with pytest.raises(AppError):
        policy.assert_build_allowed("test", "archive/20261218/old")
    policy.assert_build_allowed("test", "feat-integration")
    policy.assert_build_allowed("test", "feat-integration-test")
    for independent in ("feat-integration", "feat-integration-test"):
        with pytest.raises(AppError) as independent_prod_error:
            policy.assert_build_allowed("prod", independent)
        assert independent_prod_error.value.status_code == 403
    with pytest.raises(AppError):
        validate_branch_name("main-dev; rm -rf /")


def test_git_refs_commits_and_locked_worktree(tmp_path: Path):
    origin = make_origin(tmp_path / "origin")
    settings = settings_for(tmp_path, origin, origin)
    settings.ensure_directories()
    repos = settings.load_repos()
    git = GitService(settings, repos)
    git.sync("backend")
    refs = git.list_refs("backend")
    assert [item["branch"] for item in refs["branches"]][:1] == ["main-dev"]
    assert len(refs["branches"]) == 3

    branch_info = git.get_branch("backend", "main-dev")
    locked_sha = branch_info["sha"]
    (Path(origin) / "next.txt").write_text("next")
    run(["git", "add", "next.txt"], Path(origin))
    run(["git", "commit", "-m", "second"], Path(origin))
    git.sync("backend")
    assert git.get_branch("backend", "main-dev")["sha"] != locked_sha

    worktree = settings.work_dir / "locked"
    git.worktree_add("backend", worktree, locked_sha)
    assert (worktree / "next.txt").exists() is False
    git.worktree_remove("backend", worktree)
    page = git.commits("backend", "refs/heads/main-dev", False, 0, 10)
    assert page["items"][0]["subject"] == "second"
    detail = git.commit_detail("backend", locked_sha[:8])
    assert detail["commit"]["subject"] == "initial"


def test_planner_sha_race_and_module_whitelist(tmp_path: Path):
    origin = make_origin(tmp_path / "origin")
    settings = settings_for(tmp_path, origin, origin)
    settings.ensure_directories()
    git = GitService(settings, settings.load_repos())
    policy = PolicyService(settings.load_policy())
    planner = BuildPlanner(settings, settings.load_repos(), git, policy)
    git.sync("backend")
    old_sha = git.get_branch("backend", "main-dev")["sha"]
    with pytest.raises(AppError) as error:
        planner.prepare(BuildRequest(
            environment="test",
            backend={"branch": "main-dev", "expected_sha": "0" * 40, "modules": ["gateway"]},
            frontend={"enabled": False},
        ), check_disk=False)
    assert error.value.status_code == 409
    assert old_sha
    prepared = planner.prepare(BuildRequest(
        environment="prod",
        backend={"enabled": False},
        frontend={"branch": "main-dev"},
    ), check_disk=False)
    assert "--frozen-lockfile" in prepared["command_text"]

    with pytest.raises(AppError):
        planner.prepare(BuildRequest(
            environment="test",
            backend={"branch": "main-dev", "modules": ["unknown-module"]},
            frontend={"enabled": False},
        ), check_disk=False)


def test_no_login_required_and_strict_branch_errors(tmp_path: Path):
    origin = make_origin(tmp_path / "origin")
    settings = settings_for(tmp_path, origin, origin)
    app = create_app(settings)
    with TestClient(app) as client:
        assert client.get("/api/repos").status_code == 200
        assert client.get("/api/auth/me").json() == {"username": "admin"}
        csrf = {"X-Requested-With": "release-center"}
        assert client.post("/api/repos/backend/sync", headers=csrf).status_code == 200
        prod_rejected = client.post("/api/builds/preview", headers=csrf, json={
            "environment": "prod",
            "backend": {"branch": "feature/demo", "modules": ["gateway"]},
            "frontend": {"enabled": False},
        })
        assert prod_rejected.status_code == 403
        archive_rejected = client.post("/api/builds/preview", headers=csrf, json={
            "environment": "test",
            "backend": {"branch": "archive/20261218/old", "modules": ["gateway"]},
            "frontend": {"enabled": False},
        })
        assert archive_rejected.status_code == 403
        csrf_rejected = client.post("/api/repos/backend/sync", headers={"X-Requested-With": "wrong"})
        assert csrf_rejected.status_code == 403


def test_full_queue_collects_artifacts_and_manifest(tmp_path: Path):
    origin = make_origin(tmp_path / "origin")
    fake_mvn = tmp_path / "fake-mvn.py"
    fake_mvn.write_text(
        "#!/usr/bin/env python3\n"
        "from pathlib import Path\n"
        "import zipfile\n"
        "p=Path('platform-gateway-2.0/target'); p.mkdir(parents=True, exist_ok=True)\n"
        "with zipfile.ZipFile(p/'demo-2.0.0.jar', 'w') as z: z.writestr('BOOT-INF/app.txt', 'ok')\n"
        "with zipfile.ZipFile(p/'demo-2.0.0.jar.original', 'w') as z: z.writestr('wrong', 'wrong')\n",
        encoding="utf-8",
    )
    fake_mvn.chmod(0o755)

    settings = settings_for(tmp_path, origin)
    settings.maven_bin = str(fake_mvn)
    settings.ensure_directories()
    repos = settings.load_repos()
    db = Database(settings.db_path)
    git = GitService(settings, repos)
    policy = PolicyService(settings.load_policy())
    planner = BuildPlanner(settings, repos, git, policy)
    manager = BuildManager(settings, db, git, planner, 60)

    branch = git.sync("backend")
    assert branch["synced"]
    request = BuildRequest(
        environment="test",
        note="queue integration",
        backend={"branch": "main-dev", "modules": ["gateway"]},
        frontend={"enabled": False},
    )
    task = manager.create_task(request, "tester")
    locked_sha = task["plan"]["backend"]["sha"]
    (Path(origin) / "after-queue.txt").write_text("branch moved")
    run(["git", "add", "after-queue.txt"], Path(origin))
    run(["git", "commit", "-m", "after task queued"], Path(origin))
    manager.start()
    deadline = time.monotonic() + 40
    while time.monotonic() < deadline:
        current = db.get_task(task["id"])
        if current["status"] in {"success", "failed", "cancelled"}:
            break
        time.sleep(0.2)
    manager.stop()

    final = db.get_task(task["id"])
    assert final["status"] == "success", final["error"]
    artifacts = db.list_artifacts(task["id"])
    names = {item["filename"] for item in artifacts}
    assert "demo-2.0.0.jar" in names
    assert "demo-2.0.0.jar.original" not in names
    bundle = next(item for item in artifacts if item["kind"] == "bundle")
    with zipfile.ZipFile(Path(task["artifact_dir"]) / bundle["filename"]) as zf:
        assert "backend/demo-2.0.0.jar" in zf.namelist()
        assert "manifest.json" in zf.namelist()
        assert "SHA256SUMS" in zf.namelist()
    manifest = json.loads((Path(task["artifact_dir"]) / "manifest.json").read_text())
    assert manifest["plan"]["backend"]["sha"] == locked_sha
    assert git.get_branch("backend", "main-dev")["sha"] != locked_sha


def test_independent_branch_test_preview_allowed_and_log_stream(tmp_path: Path):
    origin = make_origin(tmp_path / "origin")
    run(["git", "branch", "feat-integration-test"], Path(origin))
    settings = settings_for(tmp_path, origin, origin)
    app = create_app(settings)
    with TestClient(app) as client:
        headers = {"X-Requested-With": "release-center"}
        assert client.post("/api/repos/backend/sync", headers=headers).status_code == 200
        test_preview = client.post("/api/builds/preview", headers=headers, json={
            "environment": "test",
            "backend": {"branch": "feat-integration-test", "modules": ["gateway"]},
            "frontend": {"enabled": False},
        })
        assert test_preview.status_code == 200
        assert test_preview.json()["plan"]["backend"]["branch"] == "feat-integration-test"

        prod_preview = client.post("/api/builds/preview", headers=headers, json={
            "environment": "prod",
            "backend": {"branch": "feat-integration-test", "modules": ["gateway"]},
            "frontend": {"enabled": False},
        })
        assert prod_preview.status_code == 403

        db = app.state.db
        log_path = tmp_path / "stream-build.log"
        log_path.write_text("第一行\n第二行\n", encoding="utf-8")
        db.create_task({
            "id": "stream-task-1",
            "environment": "test",
            "status": "failed",
            "note": "sse test",
            "config": {"environment": "test"},
            "plan": {"environment": "test", "backend": None, "frontend": None},
            "command_text": "echo ok",
            "log_path": str(log_path),
            "artifact_dir": str(tmp_path),
            "created_by": "tester",
            "created_at": "2026-12-25T00:00:00+00:00",
        })
        db.update_task("stream-task-1", status="failed", error="demo failure")

        incremental = client.get("/api/builds/stream-task-1/log?offset=10")
        assert incremental.status_code == 200
        assert "第二行" in incremental.json()["content"]

        with log_path.open("a", encoding="utf-8") as handle:
            handle.write("最后一行无换行")

        events = []
        with client.stream("GET", "/api/builds/stream-task-1/stream") as response:
            assert response.status_code == 200
            assert response.headers["x-accel-buffering"] == "no"
            event_name = None
            for line in response.iter_lines():
                if line.startswith("event: "):
                    event_name = line[7:]
                elif line.startswith("data: ") and event_name:
                    events.append((event_name, json.loads(line[6:])))
                    if event_name == "done":
                        break
        names = [name for name, _ in events]
        assert "task" in names and "log" in names and names[-1] == "done"
        log_payloads = [payload for name, payload in events if name == "log"]
        full_text = "".join(payload["content"] for payload in log_payloads)
        assert "第一行" in full_text and "最后一行无换行" in full_text




def test_builds_events_route_streams_tasks_snapshot(tmp_path: Path):
    import asyncio

    origin = make_origin(tmp_path / "origin")
    settings = settings_for(tmp_path, origin, origin)
    app = create_app(settings)

    async def invoke():
        body_parts = []
        status_code = None
        calls = 0

        async def receive():
            nonlocal calls
            calls += 1
            if calls == 1:
                return {"type": "http.request", "body": b"", "more_body": False}
            await asyncio.sleep(0.25)
            return {"type": "http.disconnect"}

        async def send(message):
            nonlocal status_code
            if message["type"] == "http.response.start":
                status_code = message["status"]
            elif message["type"] == "http.response.body":
                body_parts.append(message.get("body", b""))

        scope = {
            "type": "http",
            "asgi": {"version": "3.0", "spec_version": "2.3"},
            "http_version": "1.1",
            "method": "GET",
            "scheme": "http",
            "path": "/api/builds/events",
            "raw_path": b"/api/builds/events",
            "query_string": b"",
            "headers": [(b"cookie", b"rc_session=" + create_session(settings, "admin").encode())],
            "client": ("127.0.0.1", 12345),
            "server": ("127.0.0.1", 18081),
        }
        await app(scope, receive, send)
        return status_code, b"".join(body_parts).decode("utf-8")

    from app.security import create_session
    status_code, text = asyncio.run(asyncio.wait_for(invoke(), timeout=10))
    assert status_code == 200
    assert "event: tasks" in text


def make_local_workspace(tmp_path: Path) -> Path:
    ws = tmp_path / "local-ws"
    ws.mkdir(parents=True, exist_ok=True)
    backend_origin = make_origin(ws / "origins" / "backend-origin")
    frontend_origin = make_origin(ws / "origins" / "frontend-origin")
    backend_dir = ws / "data-platform-server"
    frontend_dir = ws / "data-platform-ui-admin"
    run(["git", "clone", backend_origin, str(backend_dir)])
    run(["git", "clone", frontend_origin, str(frontend_dir)])
    run(["git", "config", "user.email", "local@example.com"], backend_dir)
    run(["git", "config", "user.name", "Local"], backend_dir)
    run(["git", "config", "user.email", "local@example.com"], frontend_dir)
    run(["git", "config", "user.name", "Local"], frontend_dir)
    (backend_dir / "platform-gateway-2.0").mkdir(exist_ok=True)
    (backend_dir / "platform-gateway-2.0" / ".keep").write_text("1")
    (frontend_dir / "node_modules").mkdir(exist_ok=True)
    (ws / "apache-maven-3.6.3-repository").mkdir(exist_ok=True)
    return ws


def test_local_mode_reuses_dependencies_and_locks_local_repo(tmp_path: Path):
    ws = make_local_workspace(tmp_path)
    settings = settings_for(tmp_path, "", "")
    settings.ensure_directories()
    git = GitService(settings, settings.load_repos())
    planner = BuildPlanner(settings, settings.load_repos(), git, PolicyService(settings.load_policy()))

    prepared = planner.prepare(BuildRequest(
        workspace_dir=str(ws),
        environment="test",
        backend={"branch": "main-dev", "modules": ["gateway"]},
        frontend={"branch": "main-dev"},
    ), check_disk=False)

    assert prepared["plan"]["local_mode"] is True
    specs = prepared["commands"]
    mvn_spec = next(s for s in specs if s["repo_id"] == "backend")
    assert mvn_spec["cwd"] == ws / "data-platform-server"
    assert "-U" not in mvn_spec["argv"]
    assert f"-Dmaven.repo.local={ws / 'apache-maven-3.6.3-repository'}" in mvn_spec["argv"]
    fe_labels = [s["label"] for s in specs if s["repo_id"] == "frontend"]
    assert "前端依赖安装" not in fe_labels
    assert "前端测试打包" in fe_labels

    shutil.rmtree(ws / "data-platform-ui-admin" / "node_modules")
    prepared2 = planner.prepare(BuildRequest(
        workspace_dir=str(ws),
        environment="test",
        backend={"enabled": False},
        frontend={"branch": "main-dev"},
    ), check_disk=False)
    install_spec = next(s for s in prepared2["commands"] if s["label"] == "前端依赖安装")
    assert "--prefer-offline" in install_spec["argv"]
    assert "--store-dir" not in install_spec["argv"]


def test_local_build_manager_timestamped_artifacts_and_open_endpoint(tmp_path: Path, monkeypatch):
    ws = make_local_workspace(tmp_path)
    fake_mvn = tmp_path / "fake-local-mvn.py"
    fake_mvn.write_text(
        "#!/usr/bin/env python3\n"
        "from pathlib import Path\n"
        "import zipfile\n"
        "p=Path('platform-gateway-2.0/target'); p.mkdir(parents=True, exist_ok=True)\n"
        "with zipfile.ZipFile(p/'local-demo.jar', 'w') as z: z.writestr('BOOT-INF/app.txt', 'ok')\n",
        encoding="utf-8",
    )
    fake_mvn.chmod(0o755)

    settings = settings_for(tmp_path, "", "")
    settings.maven_bin = str(fake_mvn)
    settings.ensure_directories()
    opened_calls = []
    import app.main as main_module
    monkeypatch.setattr(main_module, "open_in_file_manager", lambda target, reveal=False: (opened_calls.append((str(target), reveal)) or (True, "")))

    app = create_app(settings)
    app.state.manager.settings.maven_bin = str(fake_mvn)
    with TestClient(app) as client:
        headers = {"X-Requested-With": "release-center"}
        resp = client.post("/api/builds", headers=headers, json={
            "workspace_dir": str(ws),
            "environment": "test",
            "backend": {"branch": "main-dev", "modules": ["gateway"]},
            "frontend": {"enabled": False},
        })
        assert resp.status_code == 202, resp.text
        task = resp.json()
        assert Path(task["artifact_dir"]).parent.name != task["id"]
        deadline = time.monotonic() + 40
        while time.monotonic() < deadline:
            detail = client.get(f"/api/builds/{task['id']}").json()
            if detail["status"] in {"success", "failed", "cancelled"}:
                break
            time.sleep(0.2)
        assert detail["status"] == "success", detail["error"]
        bundle = next(item for item in detail["artifacts"] if item["kind"] == "bundle")
        assert bundle["filename"].startswith("release-center-artifacts-") and bundle["filename"] != "release-center-artifacts.zip"
        manifest = json.loads((Path(detail["artifact_dir"]) / "manifest.json").read_text())
        assert manifest["local_mode"] is True
        assert manifest["workspace_dir"] == str(ws.resolve())

        open_resp = client.post(f"/api/builds/{task['id']}/open-artifacts", headers=headers, json={"target": "bundle"})
        assert open_resp.status_code == 200 and open_resp.json()["opened"] is True
        assert opened_calls[-1][1] is True and opened_calls[-1][0].endswith(bundle["filename"])
        bad = client.post(f"/api/builds/{task['id']}/open-artifacts", headers=headers, json={"target": "../../etc"})
        assert bad.status_code == 400


def test_local_repo_switch_protected_when_dirty(tmp_path: Path):
    ws = make_local_workspace(tmp_path)
    backend_dir = ws / "data-platform-server"
    run(["git", "branch", "other-branch"], backend_dir)
    run(["git", "checkout", "other-branch"], backend_dir)
    (backend_dir / "README.md").write_text("local uncommitted edit\n")

    settings = settings_for(tmp_path, "", "")
    settings.ensure_directories()
    manager = BuildManager(settings, Database(settings.db_path), GitService(settings, settings.load_repos()),
                           BuildPlanner(settings, settings.load_repos(), GitService(settings, settings.load_repos()), PolicyService(settings.load_policy())), 60)
    import threading
    task = {"id": "t1", "log_path": str(tmp_path / "dirty.log")}
    Path(task["log_path"]).write_text("")
    with pytest.raises(AppError) as exc:
        manager._prepare_local_repo(task, "后端", backend_dir, "main-dev", "0" * 40, threading.Event())
    assert "未提交改动" in exc.value.message
    assert manager._git_local(task, backend_dir, ["rev-parse", "--abbrev-ref", "HEAD"]) == "other-branch"


def test_delete_history_protects_latest_success_and_active(tmp_path: Path):
    origin = make_origin(tmp_path / "origin")
    settings = settings_for(tmp_path, origin, origin)
    settings.ensure_directories()
    app = create_app(settings)
    headers = {"X-Requested-With": "release-center"}

    with TestClient(app) as client:
        db = app.state.db

        def add_task(task_id: str, created_at: str, status: str, artifact_dir: Path, with_artifact: bool = False):
            artifact_dir.mkdir(parents=True, exist_ok=True)
            log_path = artifact_dir / "build.log"
            log_path.write_text("build log\n", encoding="utf-8")
            db.create_task({
                "id": task_id,
                "environment": "test",
                "status": status,
                "note": "delete test",
                "config": {"environment": "test"},
                "plan": {"environment": "test", "backend": None, "frontend": None},
                "command_text": "echo ok",
                "log_path": str(log_path),
                "artifact_dir": str(artifact_dir),
                "created_by": "tester",
                "created_at": created_at,
            })
            if with_artifact:
                artifact = artifact_dir / "bundle.zip"
                artifact.write_bytes(b"bundle")
                db.add_artifact(task_id, "bundle", artifact.name, artifact.name, artifact.stat().st_size, "abc")

        # The latest successful task is created first to prove protection follows created_at, not rowid.
        latest_dir = settings.artifacts_dir / "20261228-100000-latest"
        add_task("latest-task", "2026-12-28T10:00:00+00:00", "success", latest_dir, with_artifact=True)
        cancelled_dir = settings.artifacts_dir / "20261223-100000-cancelled"
        add_task("history-cancelled", "2026-12-23T10:00:00+00:00", "cancelled", cancelled_dir)
        history_dir = settings.artifacts_dir / "20261227-100000-history"
        add_task("history-ok", "2026-12-27T10:00:00+00:00", "success", history_dir, with_artifact=True)
        missing_dir = settings.artifacts_dir / "20261226-100000-missing"
        add_task("history-missing", "2026-12-26T10:00:00+00:00", "failed", missing_dir)
        active_dir = settings.artifacts_dir / "20261225-100000-active"
        add_task("history-active", "2026-12-25T10:00:00+00:00", "running", active_dir)
        outside_dir = tmp_path / "outside-build"
        outside_dir.mkdir()
        (outside_dir / "keep.txt").write_text("must stay", encoding="utf-8")
        add_task("history-outside", "2026-12-24T10:00:00+00:00", "success", outside_dir)
        # add_task recreates the directory under history dirs; emulate an old missing artifact dir for history-missing.
        shutil.rmtree(missing_dir)
        shutil.rmtree(active_dir)

        listed = client.get("/api/builds?limit=50").json()
        by_id = {item["id"]: item for item in listed}
        assert by_id["latest-task"]["is_latest_success"] is True
        assert by_id["latest-task"]["can_delete"] is False
        assert "最近一次成功" in by_id["latest-task"]["delete_block_reason"]
        assert by_id["history-ok"]["is_latest_success"] is False and by_id["history-ok"]["can_delete"] is True
        assert by_id["history-missing"]["can_delete"] is True
        assert by_id["history-cancelled"]["can_delete"] is True
        assert by_id["history-active"]["can_delete"] is False
        assert "进行中" in by_id["history-active"]["delete_block_reason"]

        # Latest successful build: rejected, task and artifact directory remain intact.
        blocked = client.delete("/api/builds/latest-task", headers=headers)
        assert blocked.status_code == 400
        assert "最近一次成功" in blocked.json()["detail"]
        assert latest_dir.exists() and db.get_task("latest-task") is not None
        assert len(db.list_artifacts("latest-task")) == 1

        # In-progress historical task cannot be deleted.
        active_blocked = client.delete("/api/builds/history-active", headers=headers)
        assert active_blocked.status_code == 400
        assert "进行中" in active_blocked.json()["detail"]
        assert db.get_task("history-active") is not None

        # A task whose artifact directory is outside the configured data root is refused.
        outside_blocked = client.delete("/api/builds/history-outside", headers=headers)
        assert outside_blocked.status_code == 403
        assert "数据目录" in outside_blocked.json()["detail"]
        assert (outside_dir / "keep.txt").exists()
        assert db.get_task("history-outside") is not None

        # A newer FAILED build is deletable even though it is the newest task overall; the latest success stays protected.
        failed_dir = settings.artifacts_dir / "20261228-110000-failed-newest"
        add_task("newest-failed", "2026-12-28T11:00:00+00:00", "failed", failed_dir, with_artifact=True)
        failed_list = {item["id"]: item for item in client.get("/api/builds?limit=50").json()}
        assert failed_list["newest-failed"]["is_latest_success"] is False
        assert failed_list["newest-failed"]["can_delete"] is True
        assert failed_list["latest-task"]["is_latest_success"] is True
        assert failed_list["latest-task"]["can_delete"] is False
        failed_deleted = client.delete("/api/builds/newest-failed", headers=headers)
        assert failed_deleted.status_code == 200, failed_deleted.text
        assert not failed_dir.exists() and db.get_task("newest-failed") is None
        # Cancelled finished tasks are likewise deletable history.
        cancelled_deleted = client.delete("/api/builds/history-cancelled", headers=headers)
        assert cancelled_deleted.status_code == 200, cancelled_deleted.text
        assert not cancelled_dir.exists() and db.get_task("history-cancelled") is None

        # Historical successful task: task record, artifact rows and directory are removed together.
        deleted = client.delete("/api/builds/history-ok", headers=headers)
        assert deleted.status_code == 200, deleted.text
        payload = deleted.json()
        assert payload["deleted"] is True and payload["directory_removed"] is True
        assert payload["artifact_records"] == 1
        assert not history_dir.exists()
        assert db.get_task("history-ok") is None
        assert db.list_artifacts("history-ok") == []

        # Historical task whose artifacts were already gone can still have its record deleted.
        missing_deleted = client.delete("/api/builds/history-missing", headers=headers)
        assert missing_deleted.status_code == 200, missing_deleted.text
        assert missing_deleted.json()["directory_removed"] is False
        assert db.get_task("history-missing") is None

        # Once a newer SUCCESS exists, the former latest success becomes a deletable historical build.
        newer_dir = settings.artifacts_dir / "20261229-100000-newer"
        add_task("new-latest", "2026-12-29T10:00:00+00:00", "success", newer_dir)
        refreshed = {item["id"]: item for item in client.get("/api/builds?limit=50").json()}
        assert refreshed["latest-task"]["is_latest_success"] is False
        assert refreshed["latest-task"]["can_delete"] is True
        assert refreshed["new-latest"]["is_latest_success"] is True
        assert refreshed["new-latest"]["can_delete"] is False
        old_latest_deleted = client.delete("/api/builds/latest-task", headers=headers)
        assert old_latest_deleted.status_code == 200, old_latest_deleted.text
        assert not latest_dir.exists()
        assert db.get_task("latest-task") is None
        assert db.get_task("new-latest") is not None

        # Audit entry survives the deleted task record.
        with db.connect() as conn:
            audit = conn.execute(
                "SELECT detail FROM audit_log WHERE action = 'build.delete' ORDER BY id DESC LIMIT 1"
            ).fetchone()
        assert audit is not None and "latest-task" in audit["detail"]


def test_web_bridge_config_toggle_and_disabled_page(tmp_path: Path, monkeypatch):
    monkeypatch.setenv("RELEASE_CENTER_PLUGIN_CONFIG", str(tmp_path / "plugin-config.json"))
    origin = make_origin(tmp_path / "origin")
    settings = settings_for(tmp_path, origin, origin)
    settings.static_dir.mkdir(parents=True, exist_ok=True)
    (settings.static_dir / "index.html").write_text("<html><body>release-center-web-index</body></html>", encoding="utf-8")
    app = create_app(settings)
    headers = {"X-Requested-With": "release-center"}

    with TestClient(app) as client:
        assert client.get("/").status_code == 200
        assert "release-center-web-index" in client.get("/").text

        # The unified web panel bridge uses the same execute contract as the DSH host.
        r = client.post("/dsh-release-center/api/execute", headers=headers, json={"tool": "rc_config_get", "args": {}})
        assert r.status_code == 200 and r.json()["ok"] is True, r.text
        effective = r.json()["data"]["effective"]
        assert effective["webEnabled"] is True
        assert effective["port"] == 18765

        # CSRF fence applies to the web bridge as well.
        no_csrf = client.post("/dsh-release-center/api/execute", json={"tool": "rc_config_get", "args": {}})
        assert no_csrf.status_code == 403

        r = client.post("/dsh-release-center/api/execute", headers=headers, json={
            "tool": "rc_config_set",
            "args": {"values": {"web_enabled": False, "maven_test_skip": False, "default_branch": "feature/web-bridge"}},
        })
        payload = r.json()
        assert payload["ok"] is True, payload
        data = payload["data"]
        assert data["effective"]["webEnabled"] is False
        assert data["effective"]["mavenTestSkip"] is False
        assert data["effective"]["defaultBranch"] == "feature/web-bridge"
        assert "网页端已禁用" in data["note"]
        assert settings.maven_test_skip is False
        assert settings.web_enabled is False

        # Disabled web console hides the page but keeps health/API routes alive.
        disabled = client.get("/")
        assert disabled.status_code == 403
        assert "浏览器网页端当前已禁用" in disabled.text
        assert client.get("/api/health").status_code == 200
        dash = client.post("/dsh-release-center/api/execute", headers=headers, json={"tool": "rc_service_status", "args": {}})
        assert dash.json()["ok"] is True

        r = client.post("/dsh-release-center/api/execute", headers=headers, json={
            "tool": "rc_config_set", "args": {"values": {"web_enabled": True}},
        })
        assert r.json()["ok"] is True
        again = client.get("/")
        assert again.status_code == 200 and "release-center-web-index" in again.text

        # A saved config file is the same user config the DSH plugin/MCP core reads.
        saved = json.loads((tmp_path / "plugin-config.json").read_text(encoding="utf-8"))
        assert saved["web_enabled"] is True
        assert saved["maven_test_skip"] is False
        assert saved["default_branch"] == "feature/web-bridge"


@pytest.mark.skipif(shutil.which("node") is None, reason="Node.js is required for the shared Git engine bridge")
def test_web_bridge_git_actions_and_dashboard(tmp_path: Path, monkeypatch):
    monkeypatch.setenv("RELEASE_CENTER_PLUGIN_CONFIG", str(tmp_path / "plugin-config.json"))
    ws = make_local_workspace(tmp_path)
    settings = settings_for(tmp_path, "", "")
    settings.default_workspace_dir = str(ws)
    settings.static_dir.mkdir(parents=True, exist_ok=True)
    (settings.static_dir / "index.html").write_text("<html><body>web</body></html>", encoding="utf-8")
    app = create_app(settings)
    headers = {"X-Requested-With": "release-center"}

    with TestClient(app) as client:
        r = client.post("/dsh-release-center/api/git", headers=headers, json={
            "action": "summary", "payload": {"repo_id": "backend", "workspace_dir": str(ws)},
        })
        body = r.json()
        assert body["ok"] is True, body
        assert body["data"]["branch"] == "main-dev"
        assert body["data"]["changes"]["untracked"]

        r = client.post("/dsh-release-center/api/git", headers=headers, json={
            "action": "branches", "payload": {"repo_id": "backend", "workspace_dir": str(ws)},
        })
        body = r.json()
        assert body["ok"] is True and body["data"]["local"]
        assert any(item["name"] == "main-dev" for item in body["data"]["local"])

        # Write action goes through the same Node engine and is serialized safely.
        r = client.post("/dsh-release-center/api/git", headers=headers, json={
            "action": "branchCreate", "payload": {"repo_id": "backend", "workspace_dir": str(ws), "name": "web-bridge-demo"},
        })
        assert r.json()["ok"] is True, r.text
        r = client.post("/dsh-release-center/api/git", headers=headers, json={
            "action": "checkout", "payload": {"repo_id": "backend", "workspace_dir": str(ws), "branch": "web-bridge-demo"},
        })
        assert r.json()["ok"] is True, r.text
        r = client.post("/dsh-release-center/api/git", headers=headers, json={
            "action": "summary", "payload": {"repo_id": "backend", "workspace_dir": str(ws)},
        })
        assert r.json()["data"]["branch"] == "web-bridge-demo"

        # Unknown/dangerous actions are rejected by the whitelist or engine.
        bad = client.post("/dsh-release-center/api/git", headers=headers, json={
            "action": "runShell", "payload": {"repo_id": "backend"},
        })
        assert bad.json()["ok"] is False and "unknown git action" in bad.json()["error"]

        # Dashboard payload matches what the browser panel consumes and webEnable is exposed.
        dash = client.post("/dsh-release-center/api/dashboard", headers=headers, json={})
        payload = dash.json()
        assert payload["ok"] is True, payload
        data = payload["data"]
        assert data["config"]["effective"]["workspaceDir"] == str(ws)
        assert data["config"]["effective"]["webEnabled"] is True
        assert data["repos"]["repos"]
        assert data["service"]["ok"] is True
        assert data["webConsoleUrl"].startswith("http://testserver")

        # Execute bridge supports task listing and git reads.
        r = client.post("/dsh-release-center/api/execute", headers=headers, json={"tool": "rc_builds", "args": {"limit": 5}})
        assert r.json()["ok"] is True and r.json()["data"]["items"] == []
        r = client.post("/dsh-release-center/api/execute", headers=headers, json={
            "tool": "rc_git_log", "args": {"repo_id": "backend", "workspace_dir": str(ws), "limit": 5},
        })
        assert r.json()["ok"] is True, r.text


def test_policy_get_put_and_hot_reload(tmp_path: Path):
    origin = make_origin(tmp_path / "origin")
    settings = settings_for(tmp_path, origin, origin)
    app = create_app(settings)
    with TestClient(app) as client:
        csrf = {"X-Requested-With": "release-center"}
        got = client.get("/api/policy")
        assert got.status_code == 200
        assert got.json()["policy"]["productionBranch"]

        updated = client.put("/api/policy", json={"policy": {"productionBranch": "release-prod"}}, headers=csrf)
        assert updated.status_code == 200
        body = updated.json()
        assert body["policy"]["productionBranch"] == "release-prod"
        # hot reload: in-memory policy reflects the change without restart
        assert app.state.policy.production_branch == "release-prod"
        # persisted to disk
        on_disk = json.loads(Path(body["policy_file"]).read_text(encoding="utf-8"))
        assert on_disk["productionBranch"] == "release-prod"

        rejected = client.put("/api/policy", json={"policy": {"productionBranch": "bad branch!"}}, headers=csrf)
        assert rejected.status_code == 400


def test_project_default_branch_follows_workspace(tmp_path: Path):
    def make_repo(dir_path: Path, branch: str, marker: str):
        dir_path.mkdir(parents=True)
        run(["git", "init", "-b", branch, str(dir_path)])
        run(["git", "config", "user.email", "t@e.com"], dir_path)
        run(["git", "config", "user.name", "T"], dir_path)
        (dir_path / marker).write_text("x", encoding="utf-8")
        run(["git", "add", "."], dir_path)
        run(["git", "commit", "-m", "init"], dir_path)

    ws = tmp_path / "project-a"
    ws.mkdir()
    backend = ws / "server"
    make_repo(backend, "trunk", "pom.xml")
    run(["git", "remote", "add", "origin", "ssh://git@example.com/team/server.git"], backend)
    run(["git", "update-ref", "refs/remotes/origin/trunk", "HEAD"], backend)
    run(["git", "symbolic-ref", "refs/remotes/origin/HEAD", "refs/remotes/origin/trunk"], backend)

    settings = settings_for(tmp_path)
    resolved = project_profile.resolve_repos(settings, str(ws))
    assert resolved["source"] == "discovered"
    assert project_profile.resolve_default_branch(settings, str(ws), resolved, "main-dev") == "trunk"

    project_profile.save_override(settings, str(ws), resolved["repos"], default_branch="feature/x")
    assert project_profile.resolve_default_branch(settings, str(ws), None, "main-dev") == "feature/x"

    other = tmp_path / "project-b"
    other.mkdir()
    assert project_profile.resolve_default_branch(settings, str(other), None, "global-default") == "global-default"

    fe = tmp_path / "project-fe"
    fe.mkdir()
    make_repo(fe / "web", "develop", "package.json")
    fe_res = project_profile.resolve_repos(settings, str(fe))
    assert project_profile.resolve_default_branch(settings, str(fe), fe_res, "main-dev") == "develop"
