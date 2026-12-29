# Release Center 插件化评估与使用指南（DSH / Zcode / Codex）

> **使用方式**：所有配置与打包操作均可在插件内部完成，无需强制打开网页。在 [DSH] 会话顶部的 Chat / Trajectory 旁点击「**打包中心**」标签页即可在面板内修改路径参数、预览与发起构建、查看实时日志和产物；也可以直接对话（配置修改走 `rc_config_set`，查看走 `rc_config_get`）。Zcode / Codex 通过对话调用 MCP 工具完成同样的配置与打包。本地内部通信服务默认绑定 `127.0.0.1:18765`。
>
> **浏览器网页端（默认开启，可手动关闭）**：访问 `http://127.0.0.1:18765` 现在展示与 DSH 原生「打包中心」**同一套完整面板**（打包工作台、Git 工作台、任务与日志、路径与参数配置、产物下载），不再是与插件脱节的简化网页。可在「路径与参数配置 → 网页端」或 DSH 插件设置中打开/关闭「启用浏览器网页端」（`web_enabled` / `webEnabled`）；关闭后浏览器只显示禁用提示，DSH 面板、对话工具与 MCP 工具照常工作。

> 本地打包服务与 Web 控制台默认同机监听 `http://127.0.0.1:18765`（端口被占用时自动顺延至 18081~18099 并记录到 `runtime.json`）。

## 一、结论：能否改装为 DSH / Zcode / Codex 插件？

**可以，且非常适合插件化**，原因是它的后端本身已经是一个边界清晰的 FastAPI 构建服务（有任务队列、日志流、分支策略校验、产物归档与取消机制），只是缺少「Agent 可调用的接口层」和「跨平台/路径可配置」能力。

本次已完成改装并在**本机 DSH 真机安装验证通过**（原生工具在线可用），同时为 Zcode、Codex 提供了同源 MCP 与 Skill 接入：

| 宿主工具 | 集成形态 | 状态 | 包/配置位置 |
| --- | --- | --- | --- |
| **[DSH]** | 原生 Host Bundle（自包含，注册 19 个 `rc_*` 原生工具）+ 用户级 Skill | 已安装并激活（`fiberPhase: active`），当前会话可直接调用 | `integrations/dsh-plugin`；Skill `~/.dsh/skills/release-center`（仓库内目录插件同步被 DSH 识别） |
| **Zcode** | MCP stdio 工具（19 个）+ Skill；同时提供 Zcode 标准插件目录包（`.zcode-plugin/plugin.json` + `userConfig`） | 已写入本机 `~/.zcode/cli/config.json`（MCP）与 `~/.zcode/skills/release-center/SKILL.md`，重启/新开会话生效 | `integrations/release-center-mcp-plugin` |
| **Codex** | `~/.codex/config.toml` 的 `[mcp_servers.release-center]` + `~/.codex/skills` / `~/.agents/skills` | 已生成配置（`tomllib` 严格解析验证通过）与 Skill；本机若后续安装 Codex CLI 可直接读取 | 同一 MCP 核心 `plugin/mcp_server.py` |

### 为什么采用「原生 Host 工具（DSH）+ stdio MCP（通用）」双形态？

1. **DSH 原生 Host 插件体验最好**：工具名就是干净的 `rc_build` / `rc_preview`，带中英文插件详情卡片、原创图标、插件设置表单（`Config`）与 DSH Skill 联动，不依赖 MCP 前缀命名。
2. **stdio MCP 是跨工具的最大公约数**：DSH MCP、Zcode（`mcp.servers` / 插件 `mcpServers`）、Codex（`~/.codex/config.toml`）都支持 stdio MCP。用纯 Python 标准库写 MCP JSON-RPC 服务，**零额外 pip/npm 依赖**，不会被 Node 包 peer 依赖解析差异卡住。
3. **两种形态共享同一个本地 FastAPI 服务**：谁先调用谁拉起；后续调用通过健康检查自动复用已运行的服务。因此 DSH 里启动的打包，在 Zcode/Codex 或浏览器网页端里也能看到同一份任务与产物。浏览器网页端与 DSH 面板共用同一套前端代码与 Git 引擎；网页端默认启用，可在配置中独立关闭，不影响 DSH/工具/MCP 使用。

## 二、工具清单（19 个）

`rc_service_status`、`rc_workspace_inspect`、`rc_repos`、`rc_branches`、`rc_preview`、`rc_build`、`rc_wait`、`rc_builds`、`rc_build_status`、`rc_logs`、`rc_cancel`、`rc_open_artifacts`、`rc_delete_build`，以及 `rc_config_get` / `rc_config_set`、4 个 Git 只读查询工具（`rc_git_log` / `rc_git_branches` / `rc_git_commit_detail` / `rc_git_diff`）。`rc_delete_build` 删除失败或已取消的已结束历史构建记录及产物目录；最近一次成功构建默认保留不可删除，仍在排队/构建/取消中的任务也必须保留。

- `backend_modules` 支持模块 id（`gateway` / `app-module`）、逗号分隔串或 Maven reactor 路径前缀（如 `platform-gateway-2.0`、`platform-module-app-module/...`）自动映射去重。
- `rc_build` 默认异步返回 `task_id`，避免卡死宿主对话；`rc_wait` 可设短超时循环等待（适配 Codex 工具超时）。

## 三、跨平台匹配（Windows / macOS / Linux）——已落地的硬约束

针对原始项目只适配 macOS/Linux 的问题做了系统级修补：

1. **前端脚本语法差异（最关键）**：许多前端工程 `build` / `prod` 是 Unix `VAR=val` 语法，在 Windows cmd/pnpm 下会直接报错，必须使用 `build:win` / `prod:win`（`set VAR=... &&` 语法）。现在插件读取目标工程 `package.json` 的 `scripts`：
   - Windows：优先选 `build:win` / `prod:win`（没有该键时回退 `build` / `prod`）；
   - macOS / Linux：选 `build` / `prod`（若只有 `:win` 键才回退）；
   - 均可被 `frontend_build_script` / `frontend_prod_script` 显式覆盖。
2. **包管理器调用**：不再拼 `pnpm build` 简写，统一用 `<pm> run <script>`（避免 `npm build` 触发 `npm rebuild` 的语义陷阱）；支持 `frontend_pm` 切换 `pnpm` / `npm`（`npm` 用 `npm ci` / `npm install`）。
3. **可执行文件解析**：
   - Windows：优先解析 `.exe` / `.cmd` / `.bat`，**主动避开 `.ps1`**（避免 PowerShell 执行策略拦截导致脚本无法运行）；对 `.cmd/.bat` 统一通过 `cmd.exe /d /c` 启动；
   - 对 `.py` 脚本（包括测试夹具）用当前 `sys.executable` 运行（修复了上游在 Windows 下 2 个基线测试失败的问题）；
   - macOS / Linux：自动剥离 `.cmd/.bat/.ps1` 后缀，直接调用原生二进制或脚本。
4. **Maven 参数**：支持配置 `maven_extra_args`（例如 `["-o", "-llr", "-T", "4"]`），若含 `-o` 则不会自动加 `-U`（避免离线与强制更新冲突）；`maven_repo` 显式指定 `-Dmaven.repo.local`；`java_home` 通过 `subprocess` 的 `env` 字典注入 `JAVA_HOME` 与 `PATH`（不拼 Unix `VAR=val cmd` 前缀）。
5. **后台服务进程存活与稳定性（Windows 深坑修复）**：
   - 后台服务在 Windows 下用 `CREATE_NO_WINDOW | CREATE_NEW_PROCESS_GROUP` 启动（隐藏窗口、独立进程组）。**切勿用 `DETACHED_PROCESS`**——测试证实 `DETACHED_PROCESS` 下 git 孙进程会因控制台句柄问题报 `0xC000013A`（`STATUS_CONTROL_C_EXIT`）。
   - 插件通过 stdio 与客户端通信时强制 `UTF-8`（避免中文 Windows 控制台 GBK/936 编码导致 JSON 解析失败）；服务环境注入 `PYTHONUTF8=1`。
   - 非交互式 Git 设 `GIT_TERMINAL_PROMPT=0`，避免 SSH 密码弹窗挂起构建。

## 四、可变路径与参数配置（全部可配置，不写死）

配置优先级（高覆盖低）：
**工具单次入参**（如 `workspace_dir`）> **插件 config / 环境变量 `RC_*`** > **用户配置文件 `~/.release-center-plugin/config.json`** > **内置自动探测默认值**。

### 1. 用户配置文件 `~/.release-center-plugin/config.json`（本机已生成示例）

```json
{
  "repo_dir": "D:/Desktop/Workdir/release-center",
  "workspace_dir": "D:/workspace/demo",
  "data_dir": "C:/Users/hulin/.release-center-plugin/data",
  "port": 18765,
  "python_bin": "D:/Users/hulin/AppData/Local/Programs/Python/Python312/python.exe",
  "default_branch": "feat-integration-test",
  "maven_bin": "mvn",
  "pnpm_bin": "pnpm",
  "npm_bin": "npm",
  "maven_repo": "D:/Users/hulin/.m2/repository",
  "maven_extra_args": ["-o", "-llr", "-T", "4"],
  "java_home": "D:/Users/hulin/.jdks/corretto-1.8.0_512",
  "use_maven_settings": false
}
```

### 2. 可配置项一览

| 配置键（配置文件 / `core.py`） | 环境变量 `RC_*` | 说明 |
| --- | --- | --- |
| `repo_dir` | `RC_REPO_DIR` | release-center 源码根目录（内置独立包会自动指向包内 `server/`） |
| `workspace_dir` | `RC_WORKSPACE_DIR` | 默认本地工程目录（如工程根目录；工具入参 `workspace_dir` 可单次覆盖） |
| `data_dir` | `RC_DATA_DIR` | 数据根目录（SQLite、日志 `logs/`、产物 `artifacts/`） |
| `config_dir` / `static_dir` | `RC_CONFIG_DIR` / `RC_STATIC_DIR` | 后端配置目录 / 前端静态产物目录（默认同包内 `config` 与 `frontend/dist`） |
| `host` / `port` | `RC_HOST` / `RC_PORT` | 服务监听地址（默认 `127.0.0.1`，只对本机开放更安全）与端口 |
| `python_bin` | `RC_PYTHON_BIN` | Python 解释器绝对路径（需安装 `fastapi`、`uvicorn`、`pydantic`） |
| `default_branch` | `RC_DEFAULT_BRANCH` | 默认打包分支 |
| `maven_bin` / `npm_bin` / `pnpm_bin` | `RC_MAVEN_BIN` 等 | 工具可执行文件路径或命令名 |
| `maven_repo` / `maven_extra_args` / `maven_jvm_opts` / `java_home` | `RC_MAVEN_REPO` 等 | Maven 本地仓库、额外参数（JSON 数组字符串或空格分隔均可）、JVM 参数、JDK 路径 |
| `use_maven_settings` | `RC_USE_MAVEN_SETTINGS` | 是否使用 `config/maven-settings.xml`（离线/私服按需） |
| `frontend_pm` / `frontend_build_script` / `frontend_prod_script` | `RC_FRONTEND_PM` 等 | 包管理器选择与前/后端脚本覆盖 |
| `backend_dir_name` / `frontend_dir_name` | `RC_BACKEND_DIR_NAME` 等 | 子工程目录名（默认 `data-platform-server` / `data-platform-ui-admin`） |

此外后端 `load_settings()` 也支持 `RELEASE_CENTER_*` 环境变量与 `config/local-settings.json`（不入 git，参考 `config/local-settings.example.json`）。

## 五、三种工具的安装与卸载方法

### [DSH]
- 已安装目录插件：`integrations/dsh-plugin`（软链方式，文件改动后重启 DSH 即可加载最新 `index.js` 与设置表单）。
- 换机器安装：解压 `dist/release-center-dsh-plugin-1.2.0.zip` 到任意目录（该 zip 已内置 `server/` 后端、前端 `dist` 与 `core.py`，**不依赖原源码目录**），然后在 DSH 的「插件」里添加本地目录，或在有权限的会话中执行：
  `plugin_manager(action="install_bundle", target="<解压后的目录绝对路径>")`。
  （注意：`install_bundle` 接收的是**目录路径**而非 `.zip` 文件路径。）
- 配置方式：可在「设置 → 插件 → 前后端系统构建中心」表单中填写（重启 DSH 加载 `Config` 后生效），或直接改 `~/.release-center-plugin/config.json`（工具调用实时读取，改路径类配置立即生效；Maven/JDK 等服务级参数在下次拉起服务时生效）。

### Zcode
- 方式 A（本机已完成）：运行
  `python plugin/scripts/install.py --target zcode --workspace-dir D:/workspace/demo`
  脚本会自动备份 `~/.zcode/cli/config.json` 后写入 `mcp.servers.release-center`（自动使用当前 Python 绝对路径）并安装 `~/.zcode/skills/release-center/SKILL.md`。
  卸载：`python plugin/scripts/install.py --target zcode --uninstall`。
- 方式 B（插件包形式）：将 `dist/release-center-mcp-plugin-1.2.0.zip` 解压后通过 Zcode 插件管理安装本地市场（内含 `marketplace.json` 与 `.zcode-plugin/plugin.json`，带可视化 `userConfig` 配置项）。

### Codex
- 运行：
  `python plugin/scripts/install.py --target codex --workspace-dir D:/workspace/demo`
  写入 `~/.codex/config.toml` 的 `[mcp_servers.release-center]`（带托管注释块标记，可重复执行幂等更新，`tool_timeout_sec=120`）以及 `~/.codex/skills/release-center` 与 `~/.agents/skills/release-center` 下的 Skill。
  卸载：`python plugin/scripts/install.py --target codex --uninstall`。

## 六、安全边界、业务风险与原项目问题评估

### 必须知道的业务/工作区风险（已在工具描述与 SKILL.md 中显著提示）
1. **「目标分支 == 当前本地分支」时会打包未提交改动**：原项目 `_prepare_local_repo` 只 `fetch` 并 `--ff-only merge` 到远程 SHA，不会清理工作区——所以若本地已在 `feat-integration-test` 且有本地未提交修改，打出来的包会包含未提交代码。若目标分支不同且工作区脏，才会返回 409 拒绝切换保护现场。
   - 若目标工作区当前分支不是待打包分支且有未提交改动，切分支会被 409 拦截（保护机制正常生效）。
   - 建议日常测试打包走插件默认的**隔离 worktree 模式**（`workspace_dir` 留空/传 `""`，从 mirror 克隆干净 worktree 构建，不碰本地工作区与分支），或先按团队流程提交合并后再在本地目录打包。
2. **分支策略**：`branch-policy.json` 中 `independentBranches` / `productionBranch` 均可按团队约定配置。在非本地 worktree 模式下，`git sync` 会使用 `config/repos.json` 中的远程地址建 mirror；本地模式则直接操作目标工作区的 git。
3. **原项目已有的良好保护**：非 GET API 强制 `x-requested-with: release-center` 防 CSRF；禁止打包 `archive/` 归档分支；`prod` 仅允许 `main-dev`；模块白名单校验（`-pl` 不能传任意非法模块）；构建超时（默认 7200s）与取消机制完善。

### 顺手修复的上游缺陷
- 缺少 `HOME/USERPROFILE` 环境变量时 `Path.home()` 崩溃导致服务 500 的问题（改为安全回退）。
- Windows 下 `cmd.exe /c <script.py>` 无法执行 Python 脚本导致基线测试失败的问题（修复后原有测试从 9 过 2 败变为 **11 全过**，加新增跨平台/配置测试共 **19 全过**）。
- `GitService` 失败报错在 stderr 为空时只有空字符串「Git 操作失败: 」难以排查的问题（现在附带退出码、失败命令摘要与排查提示）。
- 构建日志回显统一用当前 OS 的命令行转义格式。

### 局限与未做项（诚实说明）
- 真实工程流水线已用隔离的本地 Git 仓库 + 模拟 Maven/pnpm 做端到端验证。整条真实流水线已用隔离的本地 Git 仓库 + 模拟 `.cmd` Maven/pnpm 做端到端验证（构建→收集 jar/dist zip→生成完整物料包与 SHA256→取消构建全部通过）。
- MCP `core.py` 拉起服务的 Python 环境需要已安装 `fastapi==0.115.6`（或新版兼容版本）、`uvicorn`、`pydantic`（本机 Python 3.12 已具备；换机建议 `pip install -r backend/requirements.txt`）。
- DSH 插件的标题、描述、图标、详情页 Markdown 文件均已按规范放置并通过清单检查；本运行时报告本地 bundle 改动为 `unmanaged-plugin`（当前会话 19 个工具已在线运行，插件设置表单的最新版本在下次重启 DSH 后刷新）。未打开浏览器逐项肉眼核对卡片 UI 外观。

## 七、目录结构与重新打包

```
release-center/
  backend/app/              # 原 FastAPI 后端（已做跨平台与可配置增强）
    platform_utils.py       # 新增：跨平台可执行文件/脚本/命令格式化工具
  frontend/dist/            # 已构建的 Vue Web 控制台静态资源
  plugin/
    core.py                 # 纯标准库共享核心：配置合并、服务守护、REST 调用、工具实现与 schema
    mcp_server.py           # 纯标准库 stdio MCP Server（UTF-8）
    tools.json              # 19 个工具的 JSON Schema（DSH 插件与 MCP 共用）
    skill/release-center/   # SKILL.md（分支安全、跨平台、打包 SOP）
    scripts/
      build_packages.py     # 打包自包含插件目录与 zip（生成 SHA256SUMS）
      install.py            # 一键安装/卸载到 Zcode / Codex / DSH Skill（自动备份）
      test_e2e_mcp.py       # 隔离端到端测试脚本（可在 Win/macOS/Linux 运行）
  integrations/
    dsh-plugin/             # DSH 原生 Host Bundle（含自包含 server/、locale、icon、DETAIL.md）
    release-center-mcp-plugin/ # Zcode / Codex / Claude 兼容 MCP 插件包（含 marketplace.json）
  dist/                     # 最终 zip 分发包与 SHA256SUMS.txt
```

重新构建分发包：
```bash
# 前端有改动时先重建前端静态资源
cd frontend && npm run build && cd ..
python plugin/scripts/build_packages.py
# 跑后端单元与跨平台测试
cd backend && python -m pytest tests -q
# 跑隔离端到端流水线测试（不会碰真实仓库）
python plugin/scripts/test_e2e_mcp.py
```

## 面板功能与分支选择（v3 更新）

- **无需任何网页**：配置与打包全部在 [DSH] 会话内「打包中心」标签页（Chat / Trajectory 旁）或对话工具里完成。
- **端口不冲突**：默认内部端口 **18765**（仅监听 `127.0.0.1`）。
- **分支选择与默认分支**：工作台顶部「默认打包分支」卡片以及后端/前端各自的「打包分支」均使用实时远程分支下拉框：
  - 支持关键字搜索过滤（非归档分支优先，归档分支置底显示为灰色）；
  - 每项显示远程最新 SHA 前缀与分支策略标签（生产基线 / 独立功能 / 测试分支 / 归档只读）；
  - 支持输入新分支名后按 Enter 使用、右侧按钮一键刷新分支；
  - 在默认分支框选好分支后点「**设为默认分支**」，立即写入 `~/.release-center-plugin/config.json` 并同步到面板所有分支输入框。
- **视觉美化**：统一注入 CSS 样式表（纯 `--dsw-alias-*` 主题 token + `color-mix` 柔和底色）：SVG 图标、渐变洗色页头、步骤序号徽章、模块胶囊勾选框、开关切换组件、真实 `:hover` / `:focus` 过渡、脉动状态灯与进度条动画、自定义滚动条。

## Git 提交历史工作台（插件内直接完成，无需跳网页）

在「打包中心」顶部新增「**Git 提交历史**」标签页，提供 JetBrains 风格的三栏布局：
- **左侧分支与变更树**：本地分支、远程分支、标签分组；每个分支带 `↑ ahead / ↓ behind` 角标；底部「变更（Changes）」抽屉汇总 Staged / Unstaged / Untracked / Conflicted 文件与行增删统计，支持暂存（Stage）、取消暂存（Unstage）、提交（Commit，正常执行 Git Hooks，不绕过 check-merge-loss）与贮藏（Stash）。
- **中间提交图谱**：带彩色泳道与贝塞尔合并连线（最多 8 色泳道），支持文本关键字、作者、起始/截止日期、文件路径过滤以及「全部分支」开关；分支标签（HEAD、远端分支、tag）以胶囊高亮显示；底部可「加载更多」。
- **右侧提交详情与行级 Diff**：显示作者、时间、父提交、文件列表（增删行数）与逐文件行级 diff（带新旧行号、红删绿增、合并提交 diff 处理、二进制提示）；可直接在详情里执行优选（Cherry-pick）、回退（Revert）等操作。
- **顶部仓库与操作工具栏**：切换后端 / 前端 / 自定义仓库路径；分支右键/行内按钮提供检出、新建分支、重命名、删除、合并（Merge，含 分支合并方向保护检查）、变基（Rebase）、重置（Soft/Mixed/Hard，Hard 需二次确认）、抓取（Fetch）、拉取（Pull）、推送（Push）；标签与贮藏弹窗集中管理。
- **安全与规范约束**：所有写操作走 `git` 参数数组（不经 shell 拼接，杜绝命令注入），破坏性操作要求二次确认；默认遵循 团队分支规范 的分支约定——测试集成分支 `feat-integration-test` 上提交/cherry-pick 需显式确认允许，禁止把测试分支反向合并进 `main-dev` 等开发分支（除非显式覆盖确认）。
