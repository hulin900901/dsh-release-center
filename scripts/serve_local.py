#!/usr/bin/env python3
import argparse
import os
import shutil
import subprocess
import sys
import time
import urllib.request
import venv
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BACKEND_DIR = ROOT / "backend"
FRONTEND_DIR = ROOT / "frontend"
VENV_DIR = BACKEND_DIR / ".venv"


def venv_python() -> Path:
    return VENV_DIR / ("Scripts/python.exe" if os.name == "nt" else "bin/python")


def run_checked(argv: list[str], cwd: Path | None = None) -> None:
    cmd = ["cmd.exe", "/c", *argv] if os.name == "nt" else argv
    subprocess.run(cmd, cwd=str(cwd) if cwd else None, check=True)


def ensure_backend_env() -> Path:
    py = venv_python()
    if not py.exists():
        print("[初始化] 正在创建 Python 虚拟环境 backend/.venv ...", flush=True)
        venv.create(VENV_DIR, with_pip=True)
    probe = subprocess.run([str(py), "-c", "import fastapi, uvicorn, pydantic"], capture_output=True)
    if probe.returncode != 0:
        print("[初始化] 正在安装后端依赖 ...", flush=True)
        run_checked([str(py), "-m", "pip", "install", "-r", str(BACKEND_DIR / "requirements.txt")])
    return py


def frontend_build_stale() -> bool:
    dist_index = FRONTEND_DIR / "dist" / "index.html"
    if not dist_index.exists():
        return True
    dist_mtime = dist_index.stat().st_mtime
    for candidate in [FRONTEND_DIR / "index.html", FRONTEND_DIR / "package.json", *FRONTEND_DIR.glob("src/**/*")]:
        if candidate.is_file() and candidate.stat().st_mtime > dist_mtime:
            return True
    return False


def ensure_frontend_dist() -> None:
    pnpm = shutil.which("pnpm")
    if not pnpm:
        if frontend_build_stale():
            raise SystemExit("未检测到 pnpm，且前端 dist 未构建。请先安装 Node.js 与 pnpm 后重试。")
        print("[提示] 未检测到 pnpm，直接使用已有 frontend/dist。", flush=True)
        return
    node_modules = FRONTEND_DIR / "node_modules"
    lock_marker = node_modules / ".modules.yaml"
    pkg = FRONTEND_DIR / "package.json"
    deps_missing = not node_modules.exists() or not lock_marker.exists() or (
        pkg.exists() and pkg.stat().st_mtime > lock_marker.stat().st_mtime
    )
    if deps_missing:
        print("[初始化] 正在安装构建中心前端依赖（复用本机 pnpm 缓存）...", flush=True)
        run_checked([pnpm, "install", "--frozen-lockfile"], cwd=FRONTEND_DIR)
    if frontend_build_stale():
        print("[初始化] 正在构建构建中心前端页面 ...", flush=True)
        run_checked([pnpm, "build"], cwd=FRONTEND_DIR)
    else:
        print("[复用] frontend/dist 已是最新，跳过前端构建。", flush=True)


def lan_ipv4_addresses() -> list[str]:
    import socket
    addresses = set()
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            ip = info[4][0]
            if not ip.startswith("127."):
                addresses.add(ip)
    except OSError:
        pass
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.connect(("10.255.255.255", 1))
            ip = sock.getsockname()[0]
            if not ip.startswith("127."):
                addresses.add(ip)
    except OSError:
        pass
    return sorted(addresses)


def main() -> None:
    parser = argparse.ArgumentParser(description="本地启动前后端系统构建中心")
    parser.add_argument("--host", default=os.environ.get("RELEASE_CENTER_HOST", "0.0.0.0"))
    parser.add_argument("--port", type=int, default=int(os.environ.get("RELEASE_CENTER_PORT", "18080")))
    args = parser.parse_args()

    py = ensure_backend_env()
    ensure_frontend_dist()

    env = os.environ.copy()
    env.setdefault("PYTHONIOENCODING", "utf-8")
    cmd = [str(py), "-m", "uvicorn", "app.main:app", "--host", args.host, "--port", str(args.port)]
    local_host = "127.0.0.1" if args.host in {"0.0.0.0", "::", ""} else args.host
    local_url = f"http://{local_host}:{args.port}"
    print(f"\n[启动] 监听地址: {args.host}:{args.port}", flush=True)
    print(f"[访问] 本机地址: {local_url}", flush=True)
    if args.host in {"0.0.0.0", "::"}:
        for ip in lan_ipv4_addresses():
            print(f"[访问] 局域网地址: http://{ip}:{args.port}（可分享给同事访问本机服务）", flush=True)
    print("[提示] 已免登录，打开页面即可直接使用。按 Ctrl+C 停止服务。", flush=True)
    if args.host in {"0.0.0.0", "::"}:
        print("[提示] 当前对局域网开放访问，Windows 首次监听可能弹出防火墙提示，请允许专用网络访问。\n", flush=True)

    proc = subprocess.Popen(cmd, cwd=str(BACKEND_DIR), env=env)
    health_url = f"http://127.0.0.1:{args.port}/api/health"
    deadline = time.monotonic() + 30
    opened = False
    try:
        while time.monotonic() < deadline:
            if proc.poll() is not None:
                raise SystemExit(f"服务启动失败，退出码 {proc.returncode}")
            try:
                with urllib.request.urlopen(health_url, timeout=1):
                    opened = True
                    break
            except Exception:
                time.sleep(0.4)
        if opened:
            webbrowser.open(local_url)
        else:
            print("[警告] 健康检查未在预期时间内通过，请查看上方日志。", flush=True)
        return_code = proc.wait()
        if return_code != 0:
            raise SystemExit(return_code)
    except KeyboardInterrupt:
        print("\n[停止] 正在停止本地构建中心 ...", flush=True)
    finally:
        if proc.poll() is None:
            if os.name == "nt":
                subprocess.run(["taskkill", "/F", "/T", "/PID", str(proc.pid)], capture_output=True)
            else:
                proc.terminate()
            try:
                proc.wait(timeout=10)
            except subprocess.TimeoutExpired:
                proc.kill()


if __name__ == "__main__":
    main()
