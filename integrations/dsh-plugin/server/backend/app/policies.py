import re
from pathlib import Path

from .errors import AppError

BRANCH_PATTERN = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._/-]{0,249}$")
SHA_PATTERN = re.compile(r"^(?:[0-9a-fA-F]{40}|[0-9a-fA-F]{64})$")
SHORT_SHA_PATTERN = re.compile(r"^[0-9a-fA-F]{7,64}$")


def validate_branch_name(branch: str) -> None:
    if (
        not branch
        or not BRANCH_PATTERN.fullmatch(branch)
        or branch.startswith("-")
        or branch.endswith(("/", "."))
        or ".." in branch
        or "//" in branch
        or "@{" in branch
        or "//" in branch
        or "/." in branch
    ):
        raise AppError(400, "分支名称不合法")


def validate_sha(sha: str, full: bool = True) -> None:
    pattern = SHA_PATTERN if full else SHORT_SHA_PATTERN
    if not sha or not pattern.fullmatch(sha):
        raise AppError(400, "提交 SHA 不合法")


class PolicyService:
    def __init__(self, policy: dict):
        self.policy = policy
        self.production_branch = policy.get("productionBranch", "main-dev")
        self.archive_prefixes = tuple(policy.get("archivePrefixes", ["archive/"]))
        self.independent_branches = set(
            policy.get("independentBranches", ["feat-integration", "feat-integration-test"])
        )
        self.minimum_free_gb = int(policy.get("minimumFreeGb", 15))
        self.command_timeout = int(policy.get("taskCommandTimeoutSeconds", 7200))

    def label(self, branch: str) -> str:
        if branch == self.production_branch:
            return "生产基线"
        if self.is_archived(branch):
            return "归档只读"
        if branch in self.independent_branches:
            return "独立功能"
        return "测试分支"

    def is_archived(self, branch: str) -> bool:
        return branch.startswith(self.archive_prefixes)

    def assert_build_allowed(self, environment: str, branch: str) -> None:
        validate_branch_name(branch)
        if environment not in {"test", "prod"}:
            raise AppError(400, "构建环境只能是 test 或 prod")
        if self.is_archived(branch):
            raise AppError(403, f"归档分支 {branch} 仅允许查看，禁止打包")
        if environment == "prod" and branch != self.production_branch:
            raise AppError(403, f"生产环境仅允许构建 {self.production_branch}")

    def assert_disk_available(self, free_bytes: int) -> None:
        minimum = self.minimum_free_gb * 1024**3
        if free_bytes < minimum:
            raise AppError(507, f"数据盘可用空间不足 {self.minimum_free_gb}GB，禁止新构建")

    def artifact_path_is_safe(self, base: Path, candidate: Path) -> bool:
        try:
            candidate.resolve().relative_to(base.resolve())
            return True
        except ValueError:
            return False
