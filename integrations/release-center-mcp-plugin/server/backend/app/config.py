import json
import os
from dataclasses import dataclass, field
import shlex
from pathlib import Path



@dataclass(frozen=True)
class ModuleConfig:
    id: str
    label: str
    reactor: str
    artifact_dir: str

    @classmethod
    def from_dict(cls, data: dict) -> "ModuleConfig":
        return cls(data["id"], data["label"], data["reactor"], data["artifactDir"])


@dataclass(frozen=True)
class RepoConfig:
    id: str
    name: str
    url: str
    default_branch: str
    modules: list[ModuleConfig]

    @classmethod
    def from_dict(cls, data: dict) -> "RepoConfig":
        return cls(
            id=data["id"],
            name=data["name"],
            url=data["url"],
            default_branch=data.get("defaultBranch", "main-dev"),
            modules=[ModuleConfig.from_dict(item) for item in data.get("modules", [])],
        )

    def public_dict(self) -> dict:
        return {
            "id": self.id,
            "name": self.name,
            "url": self.url,
            "default_branch": self.default_branch,
            "modules": [
                {"id": m.id, "label": m.label} for m in self.modules
            ],
        }


@dataclass
class AppSettings:
    root: Path
    config_dir: Path
    static_dir: Path
    maven_bin: str
    pnpm_bin: str
    admin_username: str
    admin_password: str
    session_secret: str
    default_workspace_dir: str = ""
    maven_repo: str = ""
    maven_extra_args: list[str] = field(default_factory=list)
    maven_jvm_opts: str = ""
    use_maven_settings: bool = True
    java_home: str = ""
    npm_bin: str = "npm"
    frontend_pm: str = "auto"
    frontend_build_script: str = ""
    frontend_prod_script: str = ""
    project_dir_names: dict[str, str] = field(default_factory=dict)
    maven_test_skip: bool = True
    web_enabled: bool = True

    @property
    def mirrors_dir(self) -> Path:
        return self.root / "mirrors"

    @property
    def work_dir(self) -> Path:
        return self.root / "work"

    @property
    def artifacts_dir(self) -> Path:
        return self.root / "artifacts"

    @property
    def cache_dir(self) -> Path:
        return self.root / "cache"

    @property
    def db_path(self) -> Path:
        return self.root / "db" / "release-center.sqlite3"

    @property
    def maven_settings(self) -> Path:
        return self.config_dir / "maven-settings.xml"

    @property
    def effective_project_dir_names(self) -> dict[str, str]:
        names = {"backend": "data-platform-server", "frontend": "data-platform-ui-admin"}
        names.update(self.project_dir_names or {})
        return names

    def ensure_directories(self) -> None:
        for path in (
            self.mirrors_dir,
            self.work_dir,
            self.artifacts_dir,
            self.cache_dir / "maven",
            self.cache_dir / "pnpm",
            self.root / "db",
            self.root / "logs",
        ):
            path.mkdir(parents=True, exist_ok=True)

    def load_repos(self) -> dict[str, RepoConfig]:
        data = json.loads((self.config_dir / "repos.json").read_text(encoding="utf-8"))
        repos = {item["id"]: RepoConfig.from_dict(item) for item in data}
        return repos

    def load_policy(self) -> dict:
        return json.loads((self.config_dir / "branch-policy.json").read_text(encoding="utf-8"))


def load_local_overrides() -> dict:
    """Optional gitignored JSON overrides (config/local-settings.json or RELEASE_CENTER_LOCAL_SETTINGS)."""
    backend_dir = Path(__file__).resolve().parents[1]
    project_dir = backend_dir.parent
    raw_path = os.environ.get("RELEASE_CENTER_LOCAL_SETTINGS", "").strip()
    path = Path(raw_path).expanduser() if raw_path else (project_dir / "config" / "local-settings.json")
    if not path.is_file():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except (OSError, ValueError):
        return {}


def _pick(env_key: str, local: dict, file_key: str, default="") -> object:
    env_val = os.environ.get(env_key)
    if env_val is not None and env_val != "":
        return env_val
    if file_key in local and local[file_key] is not None:
        return local[file_key]
    return default


def _parse_bool(value, default: bool = True) -> bool:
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


def _parse_args(value) -> list[str]:
    if isinstance(value, list):
        return [str(x) for x in value]
    if isinstance(value, str) and value.strip():
        return shlex.split(value, posix=(os.name != "nt"))
    return []


def default_workspace_dir(local: dict | None = None) -> str:
    local = local or {}
    env_value = os.environ.get("RELEASE_CENTER_WORKSPACE_DIR", "").strip()
    configured = env_value or str(local.get("default_workspace_dir") or "").strip()
    if configured:
        return str(Path(configured).expanduser())
    names = ["data-platform-server", "data-platform-ui-admin"]
    backend_name = str(local.get("backend_dir_name") or "data-platform-server")
    names.insert(0, backend_name)
    here = Path.cwd()
    candidates = [here, here.parent, Path(__file__).resolve().parents[3], Path(__file__).resolve().parents[3].parent]
    for candidate in candidates:
        if (candidate / names[0]).is_dir() or (candidate / "data-platform-ui-admin").is_dir():
            return str(candidate)
    return ""


def load_settings() -> AppSettings:
    backend_dir = Path(__file__).resolve().parents[1]
    project_dir = backend_dir.parent
    local = load_local_overrides()
    root = Path(str(_pick("RELEASE_CENTER_ROOT", local, "root", str(project_dir / ".dev-data")))).expanduser()
    config_dir = Path(str(_pick("RELEASE_CENTER_CONFIG_DIR", local, "config_dir", str(project_dir / "config")))).expanduser()
    static_dir = Path(str(_pick("RELEASE_CENTER_STATIC_DIR", local, "static_dir", str(project_dir / "frontend" / "dist")))).expanduser()
    auth_path = config_dir / "auth.json"
    auth_data = json.loads(auth_path.read_text(encoding="utf-8")) if auth_path.exists() else {}
    password = auth_data.get("password") or os.environ.get("RELEASE_CENTER_ADMIN_PASSWORD", "admin123")
    secret = os.environ.get("RELEASE_CENTER_SESSION_SECRET") or auth_data.get("session_secret", "local-development-secret-change-me")
    names: dict[str, str] = dict(local.get("project_dir_names") or {}) if isinstance(local.get("project_dir_names"), dict) else {}
    if local.get("backend_dir_name"):
        names["backend"] = str(local["backend_dir_name"])
    if local.get("frontend_dir_name"):
        names["frontend"] = str(local["frontend_dir_name"])
    if os.environ.get("RELEASE_CENTER_BACKEND_DIR_NAME"):
        names["backend"] = os.environ["RELEASE_CENTER_BACKEND_DIR_NAME"].strip()
    if os.environ.get("RELEASE_CENTER_FRONTEND_DIR_NAME"):
        names["frontend"] = os.environ["RELEASE_CENTER_FRONTEND_DIR_NAME"].strip()
    jvm_opts = _pick("RELEASE_CENTER_MAVEN_JVM_OPTS", local, "maven_jvm_opts", "")
    java_home = str(_pick("RELEASE_CENTER_JAVA_HOME", local, "java_home", "") or "")
    return AppSettings(
        root=root,
        config_dir=config_dir,
        static_dir=static_dir,
        maven_bin=str(_pick("RELEASE_CENTER_MAVEN_BIN", local, "maven_bin", "mvn")),
        pnpm_bin=str(_pick("RELEASE_CENTER_PNPM_BIN", local, "pnpm_bin", "pnpm")),
        admin_username=auth_data.get("username") or os.environ.get("RELEASE_CENTER_ADMIN_USERNAME", "admin"),
        admin_password=password,
        session_secret=secret,
        default_workspace_dir=default_workspace_dir(local),
        maven_repo=str(_pick("RELEASE_CENTER_MAVEN_REPO", local, "maven_repo", "") or ""),
        maven_extra_args=_parse_args(_pick("RELEASE_CENTER_MAVEN_EXTRA_ARGS", local, "maven_extra_args", [])),
        maven_jvm_opts=str(jvm_opts or ""),
        use_maven_settings=bool(_pick("RELEASE_CENTER_USE_MAVEN_SETTINGS", local, "use_maven_settings", True)),
        java_home=java_home,
        npm_bin=str(_pick("RELEASE_CENTER_NPM_BIN", local, "npm_bin", "npm")),
        frontend_pm=str(_pick("RELEASE_CENTER_FRONTEND_PM", local, "frontend_pm", "auto")),
        frontend_build_script=str(_pick("RELEASE_CENTER_FRONTEND_BUILD_SCRIPT", local, "frontend_build_script", "") or ""),
        frontend_prod_script=str(_pick("RELEASE_CENTER_FRONTEND_PROD_SCRIPT", local, "frontend_prod_script", "") or ""),
        project_dir_names=names,
        maven_test_skip=_parse_bool(_pick("RELEASE_CENTER_MAVEN_TEST_SKIP", local, "maven_test_skip", True), True),
        web_enabled=_parse_bool(_pick("RELEASE_CENTER_WEB_ENABLED", local, "web_enabled", True), True),
    )
