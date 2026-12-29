# release-center MCP 插件包

本目录是一个自包含的 MCP 插件包（内置后端服务与 Web 前端静态资源），适用于 Zcode、Codex 及其他支持 stdio MCP 的工具。

- **Zcode**：在插件管理中添加本地市场（本目录的 `marketplace.json`）或直接安装本目录；也可直接复制 `plugin/` 与 `server/` 并用 `plugin/scripts/install.py` 写入 `config.json` 的 `mcp.servers`。
- **Codex**：推荐用 `plugin/scripts/install.py --target codex` 自动写入 `~/.codex/config.toml` 与 `~/.codex/skills/release-center/SKILL.md`（使用当前 Python 绝对路径，最稳妥）。
- 所有路径（`workspace_dir`、`data_dir`、`maven_repo`、`java_home`、`port` 等）均通过 `userConfig` / 环境变量 `RC_*` 或 `~/.release-center-plugin/config.json` 配置，无需改代码。
