import os
import shlex
import shutil
import subprocess
import sys
import json
from pathlib import Path


def is_windows() -> bool:
    return os.name == "nt"


def resolve_executable(name_or_path: str, kind: str = "") -> str:
    """Resolve a command binary cross-platform without picking .ps1 on Windows or .cmd on POSIX."""
    raw = (name_or_path or "").strip()
    if not raw:
        raw = "mvn" if kind == "maven" else ("npm" if kind == "npm" else "pnpm")
    expanded = Path(raw).expanduser()
    has_sep = ("/" in raw) or ("\\" in raw)

    if is_windows():
        if has_sep or expanded.is_file():
            if expanded.suffix.lower() == ".ps1":
                for suffix in (".cmd", ".bat", ""):
                    cand = expanded.with_suffix(suffix) if suffix else expanded.with_suffix("").parent / expanded.stem
                    if cand.is_file():
                        return str(cand.resolve())
            if expanded.suffix.lower() in {".cmd", ".bat"}:
                return str(expanded.resolve())
            if expanded.is_file():
                return str(expanded.resolve())
            raw = raw.removesuffix(".exe").removesuffix(".cmd").removesuffix(".bat").removesuffix(".ps1")
        if raw.lower().endswith(".py"):
            return raw
        for suffix in (".exe", ".cmd", ".bat"):
            found = shutil.which(raw + suffix)
            if found:
                return found
        found = shutil.which(raw)
        return found or raw

    # POSIX (Linux / macOS): never return .cmd/.bat/.ps1 wrappers
    for suffix in (".cmd", ".bat", ".ps1"):
        if raw.endswith(suffix):
            raw = raw[: -len(suffix)]
            break
    if has_sep or expanded.is_file():
        return str(expanded.resolve())
    found = shutil.which(raw)
    return found or raw


def build_popen_argv(argv: list[str]) -> list[str]:
    """Build OS-native subprocess argv; supports .py, .cmd/.bat, .ps1 (via powershell), and native binaries."""
    if not argv:
        raise ValueError("empty command argv")
    first = argv[0]
    rest = list(argv[1:])
    lower = first.lower()
    if lower.endswith(".py"):
        return [sys.executable, first, *rest]
    if is_windows():
        resolved = resolve_executable(first)
        ext = Path(resolved).suffix.lower()
        if ext in {".cmd", ".bat"}:
            return ["cmd.exe", "/d", "/c", resolved, *rest]
        if ext == ".ps1":
            return ["powershell.exe", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", resolved, *rest]
        if ext in {".exe", ".com"} or Path(resolved).is_file():
            return [resolved, *rest]
        return ["cmd.exe", "/d", "/c", *argv]
    # POSIX
    if lower.endswith(".cmd") or lower.endswith(".bat"):
        raise ValueError(f"Windows batch command is not executable on POSIX: {first}")
    resolved = resolve_executable(first)
    if Path(resolved).is_file() and not os.access(resolved, os.X_OK):
        if lower.endswith(".sh"):
            return ["/bin/sh", resolved, *rest]
    return [resolved, *rest]


def format_command(argv: list[str]) -> str:
    if is_windows():
        return subprocess.list2cmdline([str(x) for x in argv])
    return shlex.join(str(x) for x in argv)


def read_package_scripts(project_dir: Path) -> dict[str, str]:
    pkg = Path(project_dir) / "package.json"
    if not pkg.is_file():
        return {}
    try:
        data = json.loads(pkg.read_text(encoding="utf-8"))
        scripts = data.get("scripts")
        return scripts if isinstance(scripts, dict) else {}
    except (OSError, ValueError):
        return {}


def pick_frontend_script(project_dir: Path, environment: str, override: str = "") -> str:
    """Pick frontend script matching OS shell syntax and available package.json scripts."""
    if override:
        return override
    base = "prod" if environment == "prod" else "build"
    scripts = read_package_scripts(project_dir)
    win_candidate = f"{base}:win"
    if is_windows() and win_candidate in scripts:
        return win_candidate
    if base in scripts:
        return base
    if win_candidate in scripts:
        return win_candidate
    return base


def resolve_package_manager(project_dir: Path, configured: str = "auto") -> str:
    pm = (configured or "auto").strip().lower()
    if pm in {"npm", "pnpm"}:
        return pm
    root = Path(project_dir)
    if (root / "package-lock.json").is_file() and not (root / "pnpm-lock.yaml").is_file():
        return "npm"
    return "pnpm"


def safe_home() -> Path:
    """Home directory that never crashes when HOME/USERPROFILE are unset (services, sandboxes)."""
    try:
        return Path.home()
    except (RuntimeError, KeyError):
        raw = os.environ.get("USERPROFILE") or os.environ.get("HOME")
        return Path(raw).expanduser() if raw else Path.cwd()

def decode_process_bytes(data: bytes) -> str:
    """Decode child-process output that may use UTF-8 or the system ANSI/OEM code page (Windows GBK etc.)."""
    if not data:
        return ""
    if isinstance(data, str):
        return data
    # 1) Strict UTF-8 first: modern Node/pnpm/Git and Java with UTF-8 flags output UTF-8.
    try:
        return data.decode("utf-8")
    except UnicodeDecodeError:
        pass
    # 2) Locale preferred encoding (e.g. cp936/GBK on Chinese Windows, utf-8 on Linux/macOS).
    candidates = []
    try:
        import locale
        pref = locale.getpreferredencoding(False)
        if pref:
            candidates.append(pref)
    except Exception:
        pass
    candidates.extend(["gb18030", "gbk", "cp936"])
    tried = set()
    for enc in candidates:
        key = enc.lower().replace("-", "").replace("_", "")
        if key in tried:
            continue
        tried.add(key)
        try:
            return data.decode(enc)
        except (UnicodeDecodeError, LookupError):
            continue
    # 3) Last resort: Windows ANSI or replacement decoding.
    for enc in ("cp1252", "latin-1"):
        try:
            return data.decode(enc)
        except Exception:
            pass
    return data.decode("utf-8", errors="replace")


def ensure_utf8_jvm_opts(opts: str) -> str:
    """Append UTF-8 flags for Maven/JDK logging so Chinese diagnostics are readable on Windows."""
    out = (opts or "").strip()
    for flag in ("-Dfile.encoding=UTF-8", "-Dsun.stdout.encoding=UTF-8", "-Dsun.stderr.encoding=UTF-8"):
        if flag not in out:
            out = (out + " " + flag).strip()
    return out
