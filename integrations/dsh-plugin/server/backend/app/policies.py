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


def normalize_policy(policy: dict) -> dict:
    """Validate and normalize a branch-policy payload; raises AppError on bad input."""
    if not isinstance(policy, dict):
        raise AppError(400, "策略必须是对象")
    out = dict(policy)
    production = out.get("productionBranch", "main-dev")
    if not isinstance(production, str) or not production.strip():
        raise AppError(400, "productionBranch 不能为空")
    validate_branch_name(production.strip())
    out["productionBranch"] = production.strip()

    def _str_list(key: str) -> list:
        raw = out.get(key, [])
        if isinstance(raw, str):
            raw = [part.strip() for part in raw.replace("，", ",").split(",")]
        if not isinstance(raw, list) or any(not isinstance(x, str) for x in raw):
            raise AppError(400, f"{key} 必须是字符串数组或逗号分隔字符串")
        items = [x.strip() for x in raw if x.strip()]
        for x in items:
            if key == "archivePrefixes":
                if not x or " " in x or x.startswith("-") or ".." in x:
                    raise AppError(400, f"archivePrefixes 中的前缀不合法: {x}")
            else:
                validate_branch_name(x)
        return items

    out["archivePrefixes"] = _str_list("archivePrefixes") or ["archive/"]
    out["independentBranches"] = _str_list("independentBranches")
    try:
        out["minimumFreeGb"] = int(out.get("minimumFreeGb", 15))
    except (TypeError, ValueError):
        raise AppError(400, "minimumFreeGb 必须是整数")
    if not (1 <= out["minimumFreeGb"] <= 500):
        raise AppError(400, "minimumFreeGb 必须在 1-500 之间")
    try:
        out["taskCommandTimeoutSeconds"] = int(out.get("taskCommandTimeoutSeconds", 7200))
    except (TypeError, ValueError):
        raise AppError(400, "taskCommandTimeoutSeconds 必须是整数")
    if not (60 <= out["taskCommandTimeoutSeconds"] <= 86400):
        raise AppError(400, "taskCommandTimeoutSeconds 必须在 60-86400 之间")
    return out


class PolicyService:
    def __init__(self, policy: dict):
        self.apply_policy(policy)

    def apply_policy(self, policy: dict) -> None:
        """Hot-reload this instance in place so holders (planner/manager/bridge) see updates."""
        policy = normalize_policy(policy)
        self.policy = policy
        self.production_branch = policy.get("productionBranch", "main-dev")
        self.archive_prefixes = tuple(policy.get("archivePrefixes", ["archive/"]))
        self.independent_branches = set(policy.get("independentBranches", ["feat-integration", "feat-integration-test"]))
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
