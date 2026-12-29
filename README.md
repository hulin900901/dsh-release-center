# dsh-release-center · 前后端系统构建中心（Release Center）

[English](#english) | 简体中文

![License](https://img.shields.io/badge/license-MIT-green) ![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-blue) ![DSH](https://img.shields.io/badge/DeepSeek%20Harness-plugin-teal) ![i18n](https://img.shields.io/badge/i18n-%E4%B8%AD%E6%96%87%20%2F%20English-orange) ![Version](https://img.shields.io/badge/version-v1.7.0-purple)

**English below** · 面板支持中英文一键切换（面板右上角 EN / 中文 按钮，选择自动记住）。

面向 Maven / pnpm 工程的**本地打包中心**：以 [DeepSeek Harness（DSH）原生插件](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 形态提供 —— 原生面板 + 19 个对话工具，并附带一个与面板完全同源的浏览器网页端。选分支、勾模块、预演命令、实时日志、下载产物、管理 Git 工作区，全程不离开 DSH，也不必打开任何网页。

| 打包工作台 | Git 工作台 |
| --- | --- |
| ![打包工作台](docs/screenshots/workbench.png) | ![Git 工作台](docs/screenshots/git-workbench.png) |

| 任务与日志 | 路径与参数配置 |
| --- | --- |
| ![任务与日志](docs/screenshots/tasks-logs.png) | ![路径与参数配置](docs/screenshots/settings.png) |

| 英文界面 / English UI | 中文界面 / 中文界面 |
| --- | --- |
| ![English UI](docs/screenshots/workbench-en.png) | ![中文界面](docs/screenshots/workbench.png) |

> 面板右上角 **EN / 中文** 一键切换语言，选择自动记忆。One-click language switch in the panel header; the choice is remembered per browser.

## 架构总览

```mermaid
flowchart LR
  subgraph DSH["DeepSeek Harness"]
    Panel["原生面板<br/>(打包工作台 / Git / 日志 / 配置)"]
    Tools["19 个 rc_* 对话工具"]
  end
  subgraph Local["本机（仅 127.0.0.1 回环）"]
    API["FastAPI 打包服务 :18765"]
    Git["git-workspace.js<br/>Git 引擎"]
    Mvn["Maven / pnpm<br/>子进程构建"]
  end
  Browser["浏览器网页端<br/>(可开关，同一套 UI)"]
  Repo["你的前后端<br/>Git 仓库"]
  Panel --> API
  Tools --> API
  Browser --> API
  API --> Git --> Repo
  API --> Mvn --> Repo
```

## 功能特性

- **打包工作台**：远程分支实时下拉（带生产基线 / 独立功能 / 归档只读策略标签）、前后端分支独立选择、Maven 模块勾选、test / prod 环境切换、打包命令预演、干净 worktree 模式（不打本地未提交改动）、构建前 SHA 锁定（远端变化自动 409 保护）。
- **Git 工作台**：三栏布局（分支与标签 / 提交图 / 行级 diff），本地变更的暂存、取消暂存、丢弃与提交；检出、新建、重命名、删除分支；同名分支「更新合并」（临时 worktree 合并，不切当前分支、不碰脏工作区）、合并、变基、优选、回退、抓取、拉取、推送（含 `--force-with-lease`，禁止对基线分支强推）、贮藏与标签管理；分支合并方向保护。
- **任务与日志**：实时日志流、进度阶段、取消构建、打开产物目录 / 定位物料包、产物与日志浏览器下载、**历史构建删除**（保留最近一次成功构建与进行中任务，失败 / 已取消的已结束任务可删）。
- **自动跟随当前会话**：面板与对话工具优先读取当前会话的工作目录（DSH `workingDirectory` 服务 / 视图投影），切换会话自动切换到对应项目的仓库检索、默认分支与打包配置，无需手动指定路径；找不到时明确报错，绝不静默换项目。
- **默认打包分支按项目解析**：优先级 = 该项目手动保存的默认分支 → 项目仓库探测的默认分支（`origin/HEAD`）→ 全局默认；在面板点「设为默认分支」只记到当前项目，切换项目不会串。
- **分支策略可视化配置**：生产基线分支（prod 打包唯一允许的分支）、独立功能分支（仅允许 test 打包）、归档前缀（禁止打包）、磁盘阈值，全部可在配置页直接修改并即时热生效，无需重启。
- **路径与参数配置**：所有路径与工具链均可在面板可视化修改，保存即写入用户级配置（`~/.release-center-plugin/config.json`），Agent 工具与网页端同步生效。
- **浏览器网页端（可开关）**：`http://127.0.0.1:18765` 与 DSH 原生面板共用同一套 UI 与后端；`web_enabled` 关闭后仅浏览器不可访问，DSH / 工具 / MCP 一切照常。
- **跨平台**：Windows（`mvn.cmd`、前端 `build:win`）/ macOS / Linux 自动匹配；子进程输出按 UTF-8 / GBK 自动解码，JVM 强制 UTF-8，中文日志不乱码。

## 安装

前置：Python 3.10+（`fastapi`、`uvicorn`、`pydantic`）、Git；打包时需要 Maven / pnpm（路径可配置）。

```sh
dsh plugin add https://github.com/hulin900901/dsh-release-center
```

或在 DSH 插件市场 / `plugin_manager` 中从源码安装。插件加载后会自动拉起本地打包服务（默认 `127.0.0.1:18765`，仅本机回环）。重启 DSH 后，会话顶部出现「打包中心」标签页。

## 快速开始

1. **配置**：打开「路径与参数配置」，设置工作区目录、Maven 仓库、JDK、默认分支；或直接对 Agent 说「把默认分支改成 feat-xxx」。
2. **打包**：在打包工作台选分支与模块 →「预览打包命令」确认 →「开始打包」；或对 Agent 说「打 app-module 包」。
3. **跟踪**：任务与日志页自动实时滚动日志；完成后一键打开产物目录或下载物料包。
4. **对话式**：`rc_build(wait=false)` 拿到 task_id → `rc_wait(timeout_seconds=30~45)` 循环等待 → `rc_logs` 排错 → `rc_open_artifacts` 打开产物。

## 对话工具清单（19 个）

| 工具 | 说明 |
| --- | --- |
| `rc_service_status` | 本地服务状态、端口与最近构建 |
| `rc_workspace_inspect` | 工作区前后端分支 / 未提交改动检查 |
| `rc_repos` / `rc_branches` | 仓库与模块清单、远端 / 本地分支与策略标签 |
| `rc_preview` | 预演打包命令（不执行），返回锁定 SHA |
| `rc_build` / `rc_wait` | 创建异步构建；循环等待至终态（适配短超时宿主） |
| `rc_builds` / `rc_build_status` | 构建列表 / 详情（含 `is_latest_success`、`can_delete` 删除状态） |
| `rc_logs` | 增量 / 尾部日志 |
| `rc_cancel` | 取消构建并终止 Maven / pnpm 进程 |
| `rc_open_artifacts` | 打开产物目录 / 定位完整物料包 |
| `rc_delete_build` | 删除历史构建及产物目录（保留规则见下） |
| `rc_config_get` / `rc_config_set` | 读取 / 修改全部配置项 |
| `rc_git_log` / `rc_git_branches` / `rc_git_commit_detail` / `rc_git_diff` | Git 只读查询 |

**删除保护规则**：保留最近一次成功构建（`is_latest_success`）；排队 / 运行 / 取消中的任务一律保留；失败或已取消的已结束任务可删除（即使它是时间上最新的）。

## 配置参考

配置优先级：DSH 插件设置表单 > 环境变量 `RC_*` > `~/.release-center-plugin/config.json` > 内置默认。所有条目都可在「路径与参数配置」页修改。

| 配置键 | 环境变量 | 默认 | 说明 |
| --- | --- | --- | --- |
| `workspace_dir` / `workspaceDir` | `RC_WORKSPACE_DIR` | 自动探测 | 前后端工程的父目录；留空则用干净 worktree 打包远端代码 |
| `data_dir` / `dataDir` | `RC_DATA_DIR` | `~/.release-center-plugin/data` | SQLite、日志、产物、运行时状态根目录 |
| `port` | `RC_PORT` | `18765` | 内部服务端口（仅绑定 127.0.0.1，占用自动顺延） |
| `host` | `RC_HOST` | `127.0.0.1` | 监听地址 |
| `default_branch` | `RC_DEFAULT_BRANCH` | `main-dev` | 默认打包分支 |
| `maven_repo` | `RC_MAVEN_REPO` | 自动探测 | `-Dmaven.repo.local` 本地仓库路径 |
| `maven_bin` / `pnpm_bin` / `npm_bin` | `RC_MAVEN_BIN` 等 | `mvn` / `pnpm` / `npm` | 可执行文件（Windows 自动优先 `.cmd`） |
| `java_home` | `RC_JAVA_HOME` | 继承 `JAVA_HOME` | JDK 根目录 |
| `maven_extra_args` | `RC_MAVEN_EXTRA_ARGS` | `[]` | 附加 Maven 参数，如 `["-o","-llr","-T","4"]` |
| `maven_jvm_opts` | `RC_MAVEN_JVM_OPTS` | `-Xmx1536m` | `MAVEN_OPTS`（自动追加 UTF-8 输出参数） |
| `maven_test_skip` | `RC_MAVEN_TEST_SKIP` | `true` | 追加 `-Dmaven.test.skip=true`，跳过测试编译与执行 |
| `use_maven_settings` | `RC_USE_MAVEN_SETTINGS` | `true` | 使用 `config/maven-settings.xml` 镜像配置 |
| `web_enabled` / `webEnabled` | `RC_WEB_ENABLED` | `true` | 是否启用浏览器网页端（关闭不影响 DSH / 工具 / MCP） |
| `frontend_pm` | `RC_FRONTEND_PM` | `auto` | 前端包管理器 `auto` / `pnpm` / `npm` |
| `frontend_build_script` | `RC_FRONTEND_BUILD_SCRIPT` | 空 | 覆盖测试打包脚本名（留空按 OS 选 `build:win` / `build`） |
| `frontend_prod_script` | `RC_FRONTEND_PROD_SCRIPT` | 空 | 覆盖生产打包脚本名（`prod:win` / `prod`） |
| `backend_dir_name` / `frontend_dir_name` | `RC_BACKEND_DIR_NAME` 等 | `data-platform-server` / `data-platform-ui-admin` | 工作区下的前后端子目录名 |
| `python_bin` | `RC_PYTHON_BIN` | 自动探测 | Python 解释器路径 |
| `repo_dir` / `repoDir` | `RC_REPO_DIR` | 自动识别 | 插件自带服务源码目录（一般无需修改） |
| `config_dir` / `static_dir` | `RC_CONFIG_DIR` 等 | 随包 | 仓库 / 分支策略配置目录与前端静态目录 |
| `autoStart`（仅 DSH 设置表单） | — | `true` | 插件加载时预热本地服务 |

## 分支策略与安全

- `archive/` 前缀归档分支禁止打包（403）；`prod` 仅允许生产基线分支。
- 本地模式目标分支 = 当前分支时会**包含未提交改动**（面板会醒目提示）；分支不同且有未提交改动时后端 409 拒绝切换以保护现场。
- Git 动作经参数数组执行（无 shell 注入），破坏性操作需二次确认，Git hooks 不会被绕过。

## English

**dsh-release-center** is a local build center for Maven/pnpm projects, shipped as a native DeepSeek Harness plugin. It provides a native panel (packaging workbench, JetBrains-style git workbench, tasks & live logs, visual settings) plus 19 `rc_*` conversational tools, and an optional browser console on `127.0.0.1:18765` that shares the exact same UI as the native panel.

- **Version**: v1.7.0 — the panel ships with one-click **Chinese / English switching** (EN button in the panel header; the choice is remembered per browser).
- **Install**: `dsh plugin add https://github.com/hulin900901/dsh-release-center` (requires Python 3.10+ with fastapi/uvicorn/pydantic; Maven/pnpm for builds)
- **Highlights**: remote-branch pickers with policy labels, locked-SHA builds (409 on upstream drift), clean-worktree mode, live log streaming, artifact/bundle download, history deletion that always keeps the latest successful build and in-progress tasks, cross-platform command resolution (Windows `.cmd` / `build:win`, POSIX `build`), UTF-8/GBK-safe log decoding, and configurable merge-direction guards driven by branch-policy.json.
- **Configuration**: everything is editable from the settings tab or via `rc_config_set` / `RC_*` env vars / `~/.release-center-plugin/config.json` — see the configuration table above (keys are identical for all three layers).

## License

[MIT](LICENSE)
