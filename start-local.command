#!/usr/bin/env bash
cd "$(dirname "$0")"
if command -v python3 >/dev/null 2>&1; then
  python3 scripts/serve_local.py "$@"
else
  python scripts/serve_local.py "$@"
fi
code=$?
if [ $code -ne 0 ]; then
  echo ""
  echo "启动失败（退出码 $code），按任意键关闭窗口..."
  read -n 1 -s
fi
