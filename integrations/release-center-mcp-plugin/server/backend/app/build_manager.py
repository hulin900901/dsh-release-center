import hashlib
import json
import os
import queue
import shlex
import shutil
import signal
import subprocess
import tempfile
import threading
import time
import uuid
import zipfile
from pathlib import Path

from .config import AppSettings
from .db import Database, now_iso
from .errors import AppError
from .platform_utils import build_popen_argv, decode_process_bytes, ensure_utf8_jvm_opts, format_command, resolve_executable
from .git_service import GitService
from .planner import BuildPlanner
from .schemas import BuildRequest


class TaskCancelled(Exception):
    pass


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


class BuildManager:
    def __init__(self, settings: AppSettings, db: Database, git: GitService, planner: BuildPlanner, timeout: int):
        self.settings = settings
        self.db = db
        self.git = git
        self.planner = planner
        self.timeout = timeout
        self.thread: threading.Thread | None = None
        self.stop_event = threading.Event()
        self.cancel_events: dict[str, threading.Event] = {}
        self.processes: dict[str, object] = {}
        self.lock = threading.RLock()

    def start(self) -> None:
        self.db.mark_unfinished_failed()
        if self.thread and self.thread.is_alive():
            return
        self.thread = threading.Thread(target=self._loop, name="release-center-builder", daemon=True)
        self.thread.start()

    def stop(self) -> None:
        self.stop_event.set()
        with self.lock:
            for proc in self.processes.values():
                self._terminate(proc)
        if self.thread:
            self.thread.join(timeout=10)

    def create_task(self, request: BuildRequest, username: str) -> dict:
        prepared = self.planner.prepare(request)
        task_id = uuid.uuid4().hex
        timestamp = prepared["plan"].get("timestamp") or time.strftime("%Y%m%d-%H%M%S")
        artifact_dir = self.settings.artifacts_dir / f"{timestamp}-{task_id[:8]}"
        artifact_dir.mkdir(parents=True, exist_ok=False)
        log_path = artifact_dir / "build.log"
        log_path.write_text("", encoding="utf-8")
        config = request.model_dump()
        self.db.create_task(
            {
                "id": task_id,
                "environment": request.environment,
                "status": "queued",
                "note": request.note,
                "config": config,
                "plan": prepared["plan"],
                "command_text": prepared["command_text"],
                "log_path": str(log_path),
                "artifact_dir": str(artifact_dir),
                "created_by": username,
                "created_at": now_iso(),
            }
        )
        with self.lock:
            self.cancel_events[task_id] = threading.Event()
        self.db.audit(username, "build.create", {"task_id": task_id, "plan": prepared["plan"]})
        return self.db.get_task(task_id)

    @staticmethod
    def delete_state(task: dict, latest_success_task_id: str | None) -> dict:
        """Protect the most recent successful build and all still-active (in-progress) tasks.

        Failed or cancelled finished tasks are deletable even when they are the newest
        task overall; older successful builds (superseded by a newer success) are also
        deletable as history.
        """
        status = task.get("status")
        is_latest_success = (
            status == "success" and bool(latest_success_task_id) and task.get("id") == latest_success_task_id
        )
        if status in {"queued", "running", "cancel_requested"}:
            reason = "构建任务仍在进行中，必须保留，不能删除；请等待构建结束后再处理历史结果"
        elif is_latest_success:
            reason = "最近一次成功构建默认保留，不支持删除；产生新的成功构建后可删除此历史成功结果"
        else:
            reason = ""
        return {
            "is_latest_success": is_latest_success,
            "can_delete": reason == "",
            "delete_block_reason": reason,
        }

    def delete_task(self, task_id: str, username: str) -> dict:
        with self.lock:
            task = self.db.get_task(task_id)
            if not task:
                raise AppError(404, "构建任务不存在")
            latest_task_id = self.db.latest_success_task_id()
            state = self.delete_state(task, latest_task_id)
            if not state["can_delete"]:
                raise AppError(400, state["delete_block_reason"])

            artifacts_root = self.settings.artifacts_dir.resolve()
            artifact_dir = Path(task["artifact_dir"]).resolve()
            try:
                relative = artifact_dir.relative_to(artifacts_root)
            except ValueError as exc:
                raise AppError(403, "产物目录不在当前数据目录内，已拒绝删除") from exc
            if not relative.parts or relative == Path("."):
                raise AppError(403, "产物目录不合法，已拒绝删除")

            artifact_count = len(self.db.list_artifacts(task_id))
            directory_removed = False
            if artifact_dir.exists():
                if not artifact_dir.is_dir():
                    raise AppError(409, "产物路径不是目录，已拒绝删除")
                try:
                    shutil.rmtree(artifact_dir)
                except OSError as exc:
                    raise AppError(409, f"删除历史构建产物目录失败，任务记录已保留: {exc}") from exc
                directory_removed = True

            if not self.db.delete_task(task_id):
                raise AppError(404, "构建任务已不存在")
            self.db.audit(username, "build.delete", {
                "task_id": task_id,
                "artifact_dir": str(artifact_dir),
                "directory_removed": directory_removed,
                "artifact_records": artifact_count,
            })
            return {
                "deleted": True,
                "task_id": task_id,
                "artifact_dir": str(artifact_dir),
                "directory_removed": directory_removed,
                "artifact_records": artifact_count,
            }

    def cancel_task(self, task_id: str, username: str) -> dict:
        task = self.db.get_task(task_id)
        if not task:
            raise AppError(404, "构建任务不存在")
        if task["status"] == "queued":
            self.db.update_task(task_id, status="cancelled", finished_at=now_iso(), error="用户在排队阶段取消")
        elif task["status"] in {"running", "cancel_requested"}:
            self.db.update_task(task_id, status="cancel_requested")
        else:
            raise AppError(400, "当前状态的任务不能取消")
        with self.lock:
            event = self.cancel_events.get(task_id)
            if event:
                event.set()
        self.db.audit(username, "build.cancel", {"task_id": task_id})
        return self.db.get_task(task_id)

    def _loop(self) -> None:
        while not self.stop_event.is_set():
            task = self.db.next_queued_task()
            if not task:
                time.sleep(1)
                continue
            self.db.update_task(task["id"], status="running", started_at=now_iso(), error="")
            self._execute(task)

    def _log(self, task: dict, message: str) -> None:
        timestamp = time.strftime("%Y-%m-%d %H:%M:%S")
        with open(task["log_path"], "a", encoding="utf-8") as handle:
            handle.write(f"[{timestamp}] {message}\n")
            handle.flush()

    @staticmethod
    def _terminate(proc, force: bool = False) -> None:
        try:
            if proc.poll() is not None:
                return
            if os.name == "nt":
                if force:
                    subprocess.run(
                        ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
                        capture_output=True,
                        timeout=15,
                    )
                else:
                    proc.terminate()
            else:
                os.killpg(proc.pid, signal.SIGKILL if force else signal.SIGTERM)
        except (ProcessLookupError, PermissionError, OSError):
            pass

    def _run_command(self, task: dict, label: str, argv: list[str], cwd: Path, cancel_event: threading.Event) -> None:
        self._log(task, f"开始 {label}")
        self._log(task, f"$ {format_command(argv)}")
        env = os.environ.copy()
        jvm_opts = getattr(self.settings, "maven_jvm_opts", "") or env.get("MAVEN_OPTS") or "-Xmx1536m"
        jvm_opts = ensure_utf8_jvm_opts(jvm_opts)
        env.update({"CI": "true", "GIT_TERMINAL_PROMPT": "0", "MAVEN_OPTS": jvm_opts, "PYTHONUTF8": "1", "PYTHONIOENCODING": "utf-8"})
        java_home = getattr(self.settings, "java_home", "") or os.environ.get("JAVA_HOME", "")
        if java_home:
            env["JAVA_HOME"] = java_home
            java_bin = os.path.join(java_home, "bin")
            env["PATH"] = java_bin + os.pathsep + env.get("PATH", "")
        try:
            popen_argv = build_popen_argv(argv)
        except ValueError as exc:
            raise AppError(500, f"命令不兼容当前操作系统: {exc}") from exc
        popen_kwargs = (
            {"creationflags": subprocess.CREATE_NEW_PROCESS_GROUP}
            if os.name == "nt"
            else {"start_new_session": True}
        )
        try:
            proc = subprocess.Popen(
                popen_argv,
                cwd=str(cwd),
                env=env,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=False,
                bufsize=0,
                **popen_kwargs,
            )
        except OSError as exc:
            raise AppError(500, f"启动 {label} 失败: {exc}") from exc

        lines: queue.Queue[str] = queue.Queue()
        reader_done = threading.Event()

        def reader() -> None:
            if proc.stdout:
                for raw_line in proc.stdout:
                    lines.put(decode_process_bytes(raw_line) if isinstance(raw_line, (bytes, bytearray)) else raw_line)
            reader_done.set()

        reader_thread = threading.Thread(target=reader, daemon=True)
        reader_thread.start()
        with self.lock:
            self.processes[task["id"]] = proc

        start = time.monotonic()
        last_cancel_at: float | None = None
        try:
            while True:
                try:
                    line = lines.get(timeout=0.5)
                    with open(task["log_path"], "a", encoding="utf-8") as handle:
                        handle.write(line)
                except queue.Empty:
                    pass

                return_code = proc.poll()
                if return_code is not None and reader_done.is_set() and lines.empty():
                    break
                if cancel_event.is_set() and last_cancel_at is None:
                    self._log(task, "收到取消请求，正在终止构建进程")
                    self._terminate(proc)
                    last_cancel_at = time.monotonic()
                if last_cancel_at is not None and time.monotonic() - last_cancel_at > 8 and proc.poll() is None:
                    self._terminate(proc, force=True)
                if time.monotonic() - start > self.timeout and proc.poll() is None:
                    self._terminate(proc)
                    raise AppError(504, f"{label} 执行超过 {self.timeout} 秒")
            return_code = proc.returncode if proc.returncode is not None else 1
            if cancel_event.is_set():
                raise TaskCancelled()
            if return_code != 0:
                raise AppError(500, f"{label} 执行失败，退出码 {return_code}")
            self._log(task, f"{label} 完成")
        finally:
            with self.lock:
                self.processes.pop(task["id"], None)

    def _git_local(self, task: dict, project_dir: Path, args: list[str], timeout: int = 120) -> str:
        env = os.environ.copy()
        env["GIT_TERMINAL_PROMPT"] = "0"
        self._log(task, f"$ {format_command(['git', '-C', str(project_dir), *args])}")
        proc = subprocess.run(
            ["git", "-C", str(project_dir), *args],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=timeout,
            env=env,
        )
        output = ((proc.stdout or "") + (proc.stderr or "")).strip()
        if output:
            self._log(task, output[-2000:])
        if proc.returncode != 0:
            raise AppError(409, f"本地 Git 操作失败（{args[0]}）: {output[-600:]}")
        return proc.stdout.strip()

    def _prepare_local_repo(
        self,
        task: dict,
        repo_label: str,
        project_dir: Path,
        branch: str,
        sha: str,
        cancel_event: threading.Event,
    ) -> None:
        if cancel_event.is_set():
            raise TaskCancelled()
        self._log(task, f"准备本地{repo_label}工程: {project_dir}（目标分支 {branch}）")
        self._git_local(task, project_dir, ["fetch", "origin", branch], timeout=300)
        current_branch = self._git_local(task, project_dir, ["rev-parse", "--abbrev-ref", "HEAD"])
        dirty = self._git_local(task, project_dir, ["status", "--porcelain", "--untracked-files=no"])
        if current_branch != branch:
            if dirty:
                raise AppError(
                    409,
                    f"{repo_label}本地目录 {project_dir} 当前位于 {current_branch} 且存在未提交改动，"
                    f"为保护现场未切换到 {branch}，请先提交或 stash 后重试",
                )
            self._git_local(task, project_dir, ["checkout", branch], timeout=60)
        if dirty and current_branch == branch:
            self._log(task, "提示：本地分支已是最新目标分支，保留现有未提交改动参与本次打包")
        self._git_local(task, project_dir, ["merge", "--ff-only", sha], timeout=120)
        head = self._git_local(task, project_dir, ["rev-parse", "HEAD"])
        if head.lower() != sha.lower():
            raise AppError(409, f"本地工程 HEAD ({head[:12]}) 与锁定提交 ({sha[:12]}) 不一致")
        self._log(task, f"已在本地工程就绪 {branch} 锁定提交 {sha[:12]}")

    def _execute(self, task: dict) -> None:
        task_id = task["id"]
        local_mode = bool(task["plan"].get("local_mode"))
        with self.lock:
            cancel_event = self.cancel_events.get(task_id) or threading.Event()
            self.cancel_events[task_id] = cancel_event
        work_root = self.settings.work_dir / task_id
        workdirs = {"backend": work_root / "backend", "frontend": work_root / "frontend"}
        work_created: list[tuple[str, Path]] = []
        try:
            self._log(task, f"任务 {task_id} 开始，环境={task['environment']}，本地模式={local_mode}")
            for key, label in (("backend", "后端"), ("frontend", "前端")):
                component = task["plan"].get(key)
                if not component:
                    continue
                if local_mode:
                    self._prepare_local_repo(
                        task, label, Path(component["project_dir"]), component["branch"], component["sha"], cancel_event
                    )
                else:
                    self.git.sync(component["repo_id"])
                    path = workdirs[key]
                    self.git.worktree_add(component["repo_id"], path, component["sha"])
                    work_created.append((component["repo_id"], path))
                    self._log(task, f"已检出 {component['branch']} 的锁定提交 {component['sha']}")

            specs = self.planner.command_specs(task["plan"], None if local_mode else workdirs)
            for spec in specs:
                if cancel_event.is_set():
                    raise TaskCancelled()
                self._run_command(task, spec["label"], spec["argv"], Path(spec["cwd"]), cancel_event)
            self._collect_artifacts(task)
            self.db.update_task(task_id, status="success", finished_at=now_iso(), error="")
            self._log(task, f"构建及物料归档成功，物料目录: {task['artifact_dir']}")
        except TaskCancelled:
            self.db.update_task(task_id, status="cancelled", finished_at=now_iso(), error="任务已取消")
            self._log(task, "任务已取消")
        except AppError as exc:
            self.db.update_task(task_id, status="failed", finished_at=now_iso(), error=exc.message)
            self._log(task, f"构建失败: {exc.message}")
        except Exception as exc:
            self.db.update_task(task_id, status="failed", finished_at=now_iso(), error=str(exc))
            self._log(task, f"未预期异常: {exc}")
        finally:
            for repo_id, path in reversed(work_created):
                self.git.worktree_remove(repo_id, path)
            if not local_mode and work_root.exists():
                shutil.rmtree(work_root, ignore_errors=True)
            with self.lock:
                self.cancel_events.pop(task_id, None)

    @staticmethod
    def _valid_jars(directory: Path) -> list[Path]:
        if not directory.is_dir():
            return []
        return [
            p for p in directory.glob("*.jar")
            if p.is_file()
            and not p.name.endswith((".original", "-sources.jar", "-javadoc.jar"))
            and zipfile.is_zipfile(p)
        ]

    def _collect_artifacts(self, task: dict) -> None:
        task_id = task["id"]
        local_mode = bool(task["plan"].get("local_mode"))
        timestamp = task["plan"].get("timestamp") or time.strftime("%Y%m%d-%H%M%S")
        artifact_dir = Path(task["artifact_dir"])
        backend_out = artifact_dir / "backend"
        frontend_out = artifact_dir / "frontend"
        backend_out.mkdir(exist_ok=True)
        frontend_out.mkdir(exist_ok=True)
        deliverables: list[tuple[str, Path, Path]] = []

        backend = task["plan"].get("backend")
        if backend:
            backend_base = Path(backend["project_dir"]) if local_mode else self.settings.work_dir / task_id / "backend"
            for module in backend["modules"]:
                target_dir = backend_base / module["artifact_dir"]
                jars = self._valid_jars(target_dir)
                if not jars:
                    raise AppError(500, f"模块 {module['label']} 未找到可部署 Spring Boot JAR")
                selected = max(jars, key=lambda item: item.stat().st_mtime)
                target = backend_out / selected.name
                shutil.copy2(selected, target)
                deliverables.append(("backend_jar", target, Path("backend") / target.name))
                self._log(task, f"收集 {module['label']}: {selected.name}")

        frontend = task["plan"].get("frontend")
        if frontend:
            frontend_base = Path(frontend["project_dir"]) if local_mode else self.settings.work_dir / task_id / "frontend"
            dist = frontend_base / "dist"
            if not dist.is_dir():
                raise AppError(500, "前端打包完成后未找到 dist 目录")
            archive = frontend_out / f"dist-{timestamp}.zip"
            with zipfile.ZipFile(archive, "w", compression=zipfile.ZIP_DEFLATED) as zf:
                for path in sorted(dist.rglob("*")):
                    if path.is_file():
                        zf.write(path, (Path("dist") / path.relative_to(dist)).as_posix())
            deliverables.append(("frontend_dist", archive, Path("frontend") / archive.name))
            self._log(task, f"收集前端 {archive.name}（保留 dist 目录结构）")

        command_file = artifact_dir / "commands.txt"
        command_file.write_text(task["command_text"] + "\n", encoding="utf-8")
        deliverables.append(("commands", command_file, Path("commands.txt")))

        manifest = {
            "task_id": task_id,
            "environment": task["environment"],
            "local_mode": local_mode,
            "workspace_dir": task["plan"].get("workspace_dir", ""),
            "note": task["note"],
            "created_by": task["created_by"],
            "created_at": task["created_at"],
            "finished_at": now_iso(),
            "plan": task["plan"],
            "tools": self._tool_versions(self.settings.maven_bin),
        }
        manifest_file = artifact_dir / "manifest.json"
        manifest_file.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        deliverables.append(("manifest", manifest_file, Path("manifest.json")))

        sha_file = artifact_dir / "SHA256SUMS"
        sha_entries = []
        for _, source, archive_name in deliverables:
            sha_entries.append(f"{sha256_file(source)}  {archive_name.as_posix()}")
        sha_file.write_text("\n".join(sha_entries) + "\n", encoding="utf-8")
        deliverables.append(("checksums", sha_file, Path("SHA256SUMS")))

        bundle = artifact_dir / f"release-center-artifacts-{timestamp}.zip"
        bundle_entries = deliverables + [("log", Path(task["log_path"]), Path("build.log"))]
        with zipfile.ZipFile(bundle, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            for _, source, archive_name in bundle_entries:
                zf.write(source, archive_name.as_posix())
        deliverables.append(("bundle", bundle, Path(bundle.name)))

        for kind, source, relative in deliverables:
            self.db.add_artifact(task_id, kind, source.name, relative.as_posix(), source.stat().st_size, sha256_file(source))

    @staticmethod
    def _tool_versions(maven_bin: str) -> dict:
        versions = {}
        for name, argv in [
            ("java", ["java", "-version"]),
            ("maven", [resolve_executable(maven_bin, kind="maven"), "-version"]),
            ("node", ["node", "--version"]),
        ]:
            try:
                with tempfile.TemporaryDirectory() as temp_dir:
                    run_argv = build_popen_argv(argv)
                    proc = subprocess.run(
                        run_argv, cwd=temp_dir, capture_output=True, text=True,
                        encoding="utf-8", errors="replace", timeout=10,
                    )
                versions[name] = ((proc.stdout or "") + (proc.stderr or "")).strip().splitlines()[:2]
            except Exception:
                versions[name] = []
        return versions
