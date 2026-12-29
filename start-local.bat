@echo off
chcp 65001 >nul
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel%==0 (
  python scripts\serve_local.py %*
) else (
  py -3 scripts\serve_local.py %*
)
if %errorlevel% neq 0 (
  echo.
  echo 启动失败，请检查上方提示（需已安装 Python 3.10+、Node/pnpm、Maven 和 JDK）。
  pause
)
