import os
import shutil
import subprocess
import threading
import uuid
from pathlib import Path

from .config import AppSettings, RepoConfig
from .errors import AppError
from .policies import validate_branch_name, validate_sha


class GitService:
    FIELD_SEP = "\x1f"
    RECORD_SEP = "\x1e"
    FORMAT = (
        "%H%x1f%P%x1f%an%x1f%aI%x1f%s%x1f%D"
        f"%x{ord(RECORD_SEP):02x}"
    )

    def __init__(self, settings: AppSettings, repos: dict[str, RepoConfig]):
        self.settings = settings
        self.repos = repos
        self.locks = {repo_id: threading.RLock() for repo_id in repos}
        self.base_env = os.environ.copy()
        self.base_env["GIT_TERMINAL_PROMPT"] = "0"
        self.base_env["LC_ALL"] = "C.UTF-8"
        if "GIT_SSH_COMMAND" not in self.base_env:
            self.base_env["GIT_SSH_COMMAND"] = "ssh -o BatchMode=yes"

    def get_repo(self, repo_id: str) -> RepoConfig:
        repo = self.repos.get(repo_id)
        if not repo:
            raise AppError(404, "仓库不存在")
        return repo

    def mirror_path(self, repo_id: str) -> Path:
        self.get_repo(repo_id)
        return self.settings.mirrors_dir / f"{repo_id}.git"

    def _run(
        self,
        args: list[str],
        cwd: Path | None = None,
        timeout: int = 120,
        env: dict | None = None,
    ) -> subprocess.CompletedProcess:
        process_env = self.base_env.copy()
        if env:
            process_env.update(env)
        try:
            proc = subprocess.run(
                args,
                cwd=str(cwd) if cwd else None,
                env=process_env,
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=timeout,
            )
        except subprocess.TimeoutExpired as exc:
            raise AppError(504, f"Git 命令执行超时: {args[0]}") from exc
        except OSError as exc:
            raise AppError(500, f"无法执行 Git: {exc}") from exc
        if proc.returncode != 0:
            detail = ((proc.stderr or "").strip() or (proc.stdout or "").strip())[-1200:]
            raise AppError(502, f"Git 操作失败 (exit={proc.returncode}, cmd={args[:4]}): {detail or '(无错误输出，请检查 HOME/SSH/PATH 环境变量)'}")
        return proc

    def sync(self, repo_id: str) -> dict:
        repo = self.get_repo(repo_id)
        mirror = self.mirror_path(repo_id)
        with self.locks[repo_id]:
            if mirror.exists():
                self._run(["git", "--git-dir", str(mirror), "rev-parse", "--git-dir"])
                self._run(["git", "--git-dir", str(mirror), "remote", "update", "--prune"], timeout=300)
            else:
                mirror.parent.mkdir(parents=True, exist_ok=True)
                temp_path = mirror.parent / f".{mirror.name}.{uuid.uuid4().hex}.tmp"
                try:
                    self._run(["git", "clone", "--mirror", repo.url, str(temp_path)], timeout=600)
                    temp_path.rename(mirror)
                finally:
                    if temp_path.exists():
                        shutil.rmtree(temp_path, ignore_errors=True)
        refs = self.list_refs(repo_id)
        return {
            "repo_id": repo_id,
            "branches": len(refs["branches"]),
            "tags": len(refs["tags"]),
            "synced": True,
        }

    def ensure_synced(self, repo_id: str) -> Path:
        mirror = self.mirror_path(repo_id)
        if not mirror.exists():
            self.sync(repo_id)
        return mirror

    def _refs(self, mirror: Path) -> list[dict]:
        fmt = "%(refname)%1f%(objectname)%1f%(subject)%1f%(authorname)%1f%(committerdate:iso-strict)"
        proc = self._run(
            ["git", "--git-dir", str(mirror), "for-each-ref", f"--format={fmt}", "refs/heads", "refs/tags"]
        )
        result = []
        for line in proc.stdout.splitlines():
            parts = line.split(self.FIELD_SEP)
            if len(parts) != 5:
                continue
            full_ref, sha, subject, author, date = parts
            result.append(
                {
                    "full_ref": full_ref,
                    "sha": sha,
                    "subject": subject,
                    "author": author,
                    "date": date,
                }
            )
        return result

    def list_refs(self, repo_id: str) -> dict:
        self.get_repo(repo_id)
        mirror = self.mirror_path(repo_id)
        if not mirror.exists():
            return {"branches": [], "tags": []}
        branches = []
        tags = []
        for item in self._refs(mirror):
            if item["full_ref"].startswith("refs/heads/"):
                item = item | {
                    "branch": item["full_ref"][len("refs/heads/"):],
                    "type": "branch",
                }
                branches.append(item)
            else:
                item = item | {
                    "tag": item["full_ref"][len("refs/tags/"):],
                    "type": "tag",
                }
                tags.append(item)
        branches.sort(key=lambda item: (item["branch"] != "main-dev", item["branch"]))
        tags.sort(key=lambda item: item["tag"], reverse=True)
        return {"branches": branches, "tags": tags}

    def resolve_ref(self, repo_id: str, full_ref: str) -> dict:
        refs = self.list_refs(repo_id)
        candidates = {item["full_ref"]: item for item in refs["branches"] + refs["tags"]}
        item = candidates.get(full_ref)
        if not item:
            raise AppError(400, "分支或标签不存在，请先同步远端仓库")
        if item["type"] == "branch":
            self.get_branch(repo_id, item["branch"])
        return item

    def get_branch(self, repo_id: str, branch: str) -> dict:
        validate_branch_name(branch)
        refs = self.list_refs(repo_id)
        for item in refs["branches"]:
            if item["branch"] == branch:
                return item
        raise AppError(400, f"远端分支不存在: {branch}")

    def _parse_log(self, output: str) -> list[dict]:
        result = []
        for record in output.split(self.RECORD_SEP):
            record = record.strip("\n")
            if not record.strip():
                continue
            parts = record.split(self.FIELD_SEP)
            if len(parts) < 6:
                continue
            sha, parents, author, date, subject = parts[:5]
            decorations = self.FIELD_SEP.join(parts[5:])
            result.append(
                {
                    "sha": sha,
                    "short_sha": sha[:8],
                    "parents": parents.split() if parents else [],
                    "author": author,
                    "date": date,
                    "subject": subject,
                    "decorations": [item.strip() for item in decorations.split(",") if item.strip()],
                }
            )
        return result

    def commits(
        self,
        repo_id: str,
        full_ref: str | None,
        all_refs: bool,
        skip: int,
        limit: int,
        project_dir: Path | None = None,
    ) -> dict:
        self.get_repo(repo_id)
        if skip < 0 or limit < 1 or limit > 200:
            raise AppError(400, "分页参数不合法")
        git_base = ["git", "-C", str(project_dir)] if project_dir is not None else ["git", "--git-dir", str(self.ensure_synced(repo_id))]
        args = git_base + [
            "log", "--topo-order", f"--format={self.FORMAT}",
            f"--max-count={limit + 1}", f"--skip={skip}",
        ]
        if all_refs:
            args.extend(["--branches", "--remotes"] if project_dir is not None else ["--branches", "--tags"])
        else:
            if not full_ref:
                raise AppError(400, "必须指定分支")
            args.append(self._display_ref(project_dir, full_ref))
        proc = self._run(args, timeout=30)
        items = self._parse_log(proc.stdout)
        has_more = len(items) > limit
        return {"items": items[:limit], "has_more": has_more, "next_skip": skip + limit if has_more else None}

    def _display_ref(self, project_dir: Path | None, full_ref: str) -> str:
        if project_dir is None:
            return full_ref
        branch = full_ref[len("refs/heads/"):] if full_ref.startswith("refs/heads/") else full_ref
        validate_branch_name(branch)
        if self._run_quiet(["git", "-C", str(project_dir), "rev-parse", "--verify", "--quiet", f"refs/remotes/origin/{branch}^{{commit}}"]):
            return f"refs/remotes/origin/{branch}"
        return full_ref

    def _run_quiet(self, args: list[str]) -> str:
        try:
            p = subprocess.run(args, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=10, env=self.base_env)
            return p.stdout.strip() if p.returncode == 0 else ""
        except Exception:
            return ""

    def latest_for_branch(self, repo_id: str, branch: str) -> dict:
        branch_info = self.get_branch(repo_id, branch)
        page = self.commits(repo_id, f"refs/heads/{branch}", False, 0, 1)
        if not page["items"]:
            raise AppError(400, "分支没有可构建的提交")
        latest = page["items"][0]
        return {"branch": branch_info, "commit": latest}

    def commit_detail(self, repo_id: str, sha: str, project_dir: Path | None = None) -> dict:
        self.get_repo(repo_id)
        validate_sha(sha, full=False)
        git_base = ["git", "-C", str(project_dir)] if project_dir is not None else ["git", "--git-dir", str(self.ensure_synced(repo_id))]
        full_sha = self._run(git_base + ["rev-parse", f"{sha}^{{commit}}"], timeout=15).stdout.strip()
        page_items = self._parse_log(
            self._run(git_base + ["show", "-s", f"--format={self.FORMAT}", full_sha], timeout=15).stdout
        )
        if not page_items:
            raise AppError(404, "提交不存在")
        files_text = self._run(
            git_base + ["show", "--format=", "--name-status", "--max-count=1", full_sha],
            timeout=30,
        ).stdout
        files = []
        for line in files_text.splitlines():
            parts = line.split("\t")
            if len(parts) >= 2:
                files.append({"status": parts[0], "path": parts[-1]})
        diff = self._run(
            git_base + ["show", "--format=", "--patch", "--max-count=1", full_sha],
            timeout=30,
        ).stdout
        diff_truncated = len(diff) > 200_000
        return {"commit": page_items[0], "files": files, "diff": diff[:200_000], "diff_truncated": diff_truncated}

    def local_remote_branches(self, project_dir: Path) -> list[dict]:
        if not project_dir.is_dir():
            raise AppError(400, f"本地工程目录不存在: {project_dir}")
        output = self._run(
            ["git", "-C", str(project_dir), "ls-remote", "--heads", "origin"], timeout=20
        ).stdout
        branches = []
        for line in output.splitlines():
            parts = line.split("\t")
            if len(parts) != 2 or not parts[1].startswith("refs/heads/"):
                continue
            branch = parts[1][len("refs/heads/"):]
            branches.append({
                "full_ref": parts[1],
                "branch": branch,
                "sha": parts[0],
                "type": "branch",
                "subject": "",
                "author": "",
                "date": "",
            })
        branches.sort(key=lambda item: (item["branch"] != "main-dev", item["branch"]))
        return branches

    def local_branch_remote_sha(self, project_dir: Path, branch: str) -> str:
        validate_branch_name(branch)
        output = self._run(
            ["git", "-C", str(project_dir), "ls-remote", "origin", f"refs/heads/{branch}"], timeout=60
        ).stdout.strip()
        if not output:
            raise AppError(400, f"远端分支不存在: {branch}")
        return output.split()[0]

    def local_fetch_sha(self, project_dir: Path, branch: str) -> str:
        validate_branch_name(branch)
        if not project_dir.is_dir():
            raise AppError(400, f"本地工程目录不存在: {project_dir}")
        self._run(["git", "-C", str(project_dir), "rev-parse", "--git-dir"], timeout=30)
        self._run(["git", "-C", str(project_dir), "fetch", "--no-tags", "origin", branch], timeout=300)
        return self._run(["git", "-C", str(project_dir), "rev-parse", "FETCH_HEAD"], timeout=30).stdout.strip()

    def worktree_add(self, repo_id: str, destination: Path, sha: str) -> None:
        validate_sha(sha)
        mirror = self.ensure_synced(repo_id)
        destination.parent.mkdir(parents=True, exist_ok=True)
        with self.locks[repo_id]:
            self._run(
                ["git", "--git-dir", str(mirror), "worktree", "add", "--detach", str(destination), sha],
                timeout=300,
            )
        head = self._run(["git", "-C", str(destination), "rev-parse", "HEAD"]).stdout.strip()
        if head.lower() != sha.lower():
            raise AppError(500, f"worktree HEAD 校验失败: {head} != {sha}")
        dirty = self._run(["git", "-C", str(destination), "status", "--porcelain"]).stdout.strip()
        if dirty:
            raise AppError(500, "新建 worktree 存在非预期改动")

    def worktree_remove(self, repo_id: str, path: Path) -> None:
        mirror = self.mirror_path(repo_id)
        if mirror.exists() and path.exists():
            try:
                self._run(
                    ["git", "--git-dir", str(mirror), "worktree", "remove", "--force", str(path)],
                    timeout=120,
                )
            except AppError:
                pass
        if path.exists():
            shutil.rmtree(path, ignore_errors=True)
