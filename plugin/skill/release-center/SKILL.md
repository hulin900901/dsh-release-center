---
name: release-center
description: 面向前后端工程的本地构建与打包（前后端工程本地分支打包、指定 Maven 模块预演与构建、日志追踪、取消与产物定位）。当用户要求“打包、本地打包、构建后端模块、打 test/prod 包、查看打包进度或产物”时使用。
---

# Release Center 前后端工程本地打包

## 前置检查（每次打包前必做）

1. 调用 rc_service_status 与 rc_config_get：确认本地打包引擎已就绪（无需打开网页），核对工作区目录、Maven 仓库、default_branch 等是否符合预期。如需调整配置，直接用 rc_config_set 修改（不要打开网页，也不要手改 JSON）。
2. 调用 `rc_workspace_inspect`：确认前后端当前 Git 分支与 `dirty`（未提交改动）状态。
3. 调用 `rc_repos` 或 `rc_branches`：核对可选模块 id（如 `gateway`、`workflow`、`usercenter`、`systemcenter`、`app-module`）与分支策略（生产分支、独立分支、禁止打包的归档分支）。

## 分支与本地改动规则（重要）

- **先确认打包分支**：按项目规范确认用户要打包的分支（例如 `feat-integration-test` 测试集成分支或 `main-dev` 临时测试分支），不要默认把 `main-dev` 当成日常测试打包分支，也不要在对话含糊时直接打包 `prod` 环境。
- **未提交改动行为**：release-center 本地模式的行为是——
  - 若目标分支 **等于** 本地当前分支：直接在本地目录打包，**会包含未提交的改动**！如果用户只想打远程已提交代码，必须先提醒或改用干净分支/worktree；
  - 若目标分支 **不等于** 当前分支且工作区 `dirty=true`：后端会返回 **409 拒绝切换**以保护现场。此时不要擅自 `git checkout` 或丢弃用户改动，先告知用户让其确认提交/stash，或切换工作区目录。
- **归档与生产限制**：`archive/` 前缀分支与策略中禁止打包的分支会被后端拒绝（403）；`prod` 只允许 `productionBranch`（默认 `main-dev`）。

## 跨平台约定（Windows / macOS / Linux）

- 工具内部已按操作系统匹配语法：
  - Windows：自动优先 `.cmd` 可执行文件（避开 `.ps1` 执行策略拦截），前端优先 `build:win` / `prod:win`（`set VAR=...` 语法）；
  - macOS / Linux：使用 `build` / `prod`（`VAR=...` shell 语法）与无后缀二进制。
- 若项目前端脚本命名特殊，用 `rc_preview` 检查实际命令后再构建，必要时让用户调整 `frontend_build_script` / `frontend_prod_script` 或 `frontend_pm` 配置。

## 标准打包流程

1. `rc_preview`（强烈建议先预演）：传 `workspace_dir`、`environment`（默认 `test`）、`backend_branch`、`backend_modules`、`frontend_enabled`/`frontend_branch`。核对返回的 `command_text` 中 Maven 模块 `-pl` 与前端 `run <script>` 是否符合预期。
2. 调用 rc_build（默认 wait=false）：创建异步任务并拿到 task_id，立即告知用户已开始构建，直接用 rc_logs / rc_wait 在对话或面板中跟踪日志（无需打开网页）。
3. 轮询等待：
   - DSH 原生工具超时较长时可用 `rc_wait`（`timeout_seconds: 45~120`）；
   - **Codex 默认 MCP 工具超时较短**：把 `timeout_seconds` 设为 `30~40` 循环调用，直到 `status` 进入 `success` / `failed` / `cancelled`（`wait_completed=true`）。
   - 中途若想看进展或失败原因，用 `rc_logs`（`tail_bytes: 16384` 或上次返回的 `offset` 增量读取）。
4. 收尾汇报：
   - 成功：汇报打包环境、分支、锁定的 commit（plan_summary.*.short_sha）、模块列表与产物绝对路径（artifacts 中排除 .original，.zip 为完整物料包）。
   - 失败：用 `rc_logs` 取尾部日志定位编译错误，汇报 `error` 与关键报错片段，不要盲目重试。
5. 需要打开产物目录时用 `rc_open_artifacts`（`folder` 打开目录，`bundle` 定位 zip）；中途需要停止用 `rc_cancel`。
6. 需要清理历史构建时用 `rc_delete_build` 删除指定的已结束历史任务及其产物目录（不可恢复）；**保留最近一次成功构建**，失败或已取消的已结束任务可删除；**排队/运行/取消中的任务必须保留，不能删除**。删除前先核对 `rc_builds` 返回的 `is_latest_success` / `can_delete` / `delete_block_reason` 与任务分支，不要删除最近一次成功构建或进行中的任务。

## 参数速查（常用工具）

- `backend_modules`：支持数组，每项可以是模块 id（如 `"app-module"`）、逗号串（`"gateway,usercenter"`）或 Maven reactor 路径前缀（如 `"platform-module-app-module/..."`），自动去重合并。省略则打全部模块。
- `frontend_enabled`：默认 `false`。仅当前端代码有改动或用户明确要求时开启。
- `backend_expected_sha` / `frontend_expected_sha`：可选锁定 SHA；若远端分支在预演后被人推了新提交，带 SHA 会返回 409 避免打错代码。

## 路径与配置覆盖

工作区、数据/产物目录、Maven 仓库、JDK 等所有可变路径都不写死：
- 用户级配置文件：`~/.release-center-plugin/config.json`（键名如 `workspace_dir`、`data_dir`、`maven_repo`、`java_home`、`default_branch`、`port`、`python_bin`）；
- 环境变量（传给 MCP server 或 DSH 插件子进程）：`RC_WORKSPACE_DIR`、`RC_DATA_DIR`、`RC_MAVEN_REPO`、`RC_JAVA_HOME`、`RC_MAVEN_EXTRA_ARGS`、`RC_FRONTEND_PM` 等；
- 单次调用覆盖：工具入参 `workspace_dir` 可直接指定本次打包的工程目录。
