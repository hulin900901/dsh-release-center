import shlex
import shutil
import time
from pathlib import Path

from .config import AppSettings, RepoConfig
from .errors import AppError
from .platform_utils import (
    pick_frontend_script,
    resolve_executable,
    resolve_package_manager,
    format_command,
)
from .git_service import GitService
from .local_workspace import resolve_maven_repo, resolve_project_dir
from .policies import PolicyService, validate_sha
from .schemas import BuildRequest, ComponentRequest


class BuildPlanner:
    def __init__(
        self,
        settings: AppSettings,
        repos: dict[str, RepoConfig],
        git: GitService,
        policy: PolicyService,
    ):
        self.settings = settings
        self.repos = repos
        self.git = git
        self.policy = policy

    def _component_plan(self, request: BuildRequest, component_key: str) -> dict | None:
        repo_id = component_key
        component: ComponentRequest = getattr(request, component_key)
        if not component.enabled:
            return None
        repo = self.repos[repo_id]
        environment = request.environment
        self.policy.assert_build_allowed(environment, component.branch)
        workspace_dir = (request.workspace_dir or "").strip()
        local_mode = bool(workspace_dir)
        project_dir: Path | None = None
        if local_mode:
            other_enabled = request.frontend.enabled if component_key == "backend" else request.backend.enabled
            project_dir = resolve_project_dir(workspace_dir, component_key, other_enabled, self.settings.effective_project_dir_names)
            remote_sha = self.git.local_fetch_sha(project_dir, component.branch)
        else:
            self.git.sync(repo_id)
            branch = self.git.get_branch(repo_id, component.branch)
            remote_sha = branch["sha"]
        if component.expected_sha:
            validate_sha(component.expected_sha)
            if component.expected_sha.lower() != remote_sha.lower():
                raise AppError(409, f"{repo.name} 分支 {component.branch} 已更新，当前为 {remote_sha[:12]}，请重新确认")

        modules = []
        if component_key == "backend":
            requested = component.modules if component.modules is not None else [m.id for m in repo.modules]
            if not requested:
                raise AppError(400, "后端打包至少选择一个模块")
            by_id = {m.id: m for m in repo.modules}
            unknown = set(requested) - set(by_id)
            if unknown:
                raise AppError(400, f"存在未授权模块: {', '.join(sorted(unknown))}")
            ordered = [module_id for module_id in (m.id for m in repo.modules) if module_id in requested]
            modules = [
                {"id": item.id, "label": item.label, "reactor": item.reactor, "artifact_dir": item.artifact_dir}
                for item in (by_id[item_id] for item_id in ordered)
            ]
        result = {
            "repo_id": repo_id,
            "repo_name": repo.name,
            "repo_url": repo.url,
            "branch": component.branch,
            "sha": remote_sha,
            "short_sha": remote_sha[:12],
            "modules": modules,
        }
        if project_dir is not None:
            result["project_dir"] = str(project_dir)
        return result

    def prepare(self, request: BuildRequest, check_disk: bool = True) -> dict:
        if request.environment not in {"test", "prod"}:
            raise AppError(400, "构建环境只能是 test 或 prod")
        workspace_dir = (request.workspace_dir or "").strip()
        if check_disk:
            free = shutil.disk_usage(self.settings.artifacts_dir).free
            self.policy.assert_disk_available(free)
        backend = self._component_plan(request, "backend")
        frontend = self._component_plan(request, "frontend")
        if not backend and not frontend:
            raise AppError(400, "前后端至少启用一项构建")
        plan = {
            "environment": request.environment,
            "local_mode": bool(workspace_dir),
            "workspace_dir": str(Path(workspace_dir).expanduser().resolve()) if workspace_dir else "",
            "timestamp": time.strftime("%Y%m%d-%H%M%S"),
            "backend": backend,
            "frontend": frontend,
        }
        specs = self.command_specs(plan, None)
        command_text = "\n".join(
            f"# {spec['label']} (cwd: {spec['display_cwd']})\n{format_command(spec['argv'])}"
            for spec in specs
        )
        if plan["local_mode"]:
            command_text = f"# 本地工程目录: {plan['workspace_dir']}\n" + command_text
        return {"plan": plan, "commands": specs, "command_text": command_text}

    def command_specs(self, plan: dict, workdirs: dict[str, Path] | None) -> list[dict]:
        specs = []
        local_mode = bool(plan.get("local_mode"))
        backend = plan.get("backend")
        if backend:
            if local_mode:
                cwd = Path(backend["project_dir"])
            else:
                cwd = workdirs["backend"] if workdirs else Path("<backend-worktree>")
            reactor = ",".join(dict.fromkeys(m["reactor"] for m in backend["modules"]))
            argv = [resolve_executable(self.settings.maven_bin, kind="maven")]
            if self.settings.use_maven_settings and self.settings.maven_settings.exists():
                argv.extend(["-s", str(self.settings.maven_settings)])
            extra_args = list(self.settings.maven_extra_args or [])
            argv.extend(extra_args)
            if not local_mode and not any(a in {"-o", "--offline"} for a in extra_args):
                argv.append("-U")
            argv.extend(["clean", "package"])
            has_repo_arg = any(a.startswith("-Dmaven.repo.local=") for a in extra_args)
            if not has_repo_arg:
                if local_mode:
                    maven_repo = resolve_maven_repo(
                        plan.get("workspace_dir") or str(cwd.parent), self.settings.maven_repo
                    )
                    if maven_repo:
                        argv.append(f"-Dmaven.repo.local={maven_repo}")
                else:
                    cache_repo = self.settings.maven_repo or str(self.settings.cache_dir / "maven")
                    argv.append(f"-Dmaven.repo.local={cache_repo}")
            argv.extend(["-pl", reactor, "-am"])
            if not any(a == "-DskipTests" or a.startswith("-DskipTests=") for a in argv):
                argv.append("-DskipTests")
            if getattr(self.settings, "maven_test_skip", True) and not any(a.startswith("-Dmaven.test.skip=") for a in argv):
                argv.append("-Dmaven.test.skip=true")
            display_cwd = str(cwd) if (workdirs or local_mode) else "<后端独立 worktree>"
            specs.append({"label": "后端 Maven", "repo_id": "backend", "cwd": cwd, "display_cwd": display_cwd, "argv": argv})

        frontend = plan.get("frontend")
        if frontend:
            cwd = Path(frontend["project_dir"]) if local_mode else (
                workdirs["frontend"] if workdirs else Path("<frontend-worktree>")
            )
            display_cwd = str(cwd) if (workdirs or local_mode) else "<前端独立 worktree>"
            pm = resolve_package_manager(cwd, self.settings.frontend_pm)
            pm_bin = self.settings.pnpm_bin if pm == "pnpm" else self.settings.npm_bin
            pm_exe = resolve_executable(pm_bin, kind="npm" if pm == "npm" else "pnpm")
            lock_mode = self.policy.policy.get("pnpmLockMode", "no-frozen-lockfile")
            if lock_mode not in {"frozen-lockfile", "no-frozen-lockfile", "lockfile"}:
                raise AppError(500, f"不支持的 pnpmLockMode: {lock_mode}")
            lock_arg = "--no-lockfile" if lock_mode == "lockfile" else f"--{lock_mode}"
            has_deps = (cwd / "node_modules").is_dir()
            if not local_mode or not has_deps:
                if pm == "npm":
                    has_lock = (cwd / "package-lock.json").is_file()
                    install_argv = [pm_exe, "ci" if has_lock else "install"]
                    if local_mode:
                        install_argv.append("--prefer-offline")
                else:
                    install_argv = [pm_exe, "install", lock_arg]
                    if local_mode:
                        install_argv.append("--prefer-offline")
                    else:
                        install_argv.extend(["--store-dir", str(self.settings.cache_dir / "pnpm")])
                specs.append({
                    "label": "前端依赖安装",
                    "repo_id": "frontend",
                    "cwd": cwd,
                    "display_cwd": display_cwd,
                    "argv": install_argv,
                })
            env_key = "prod" if plan["environment"] == "prod" else "test"
            script = pick_frontend_script(
                cwd, env_key,
                self.settings.frontend_prod_script if env_key == "prod" else self.settings.frontend_build_script,
            )
            specs.append({
                "label": "前端生产打包" if env_key == "prod" else "前端测试打包",
                "repo_id": "frontend",
                "cwd": cwd,
                "display_cwd": display_cwd,
                "argv": [pm_exe, "run", script],
            })
        return specs
