/* Release Center native DSH Client UI (v4: rich styling + branch pickers).
 * Mounts as tRc("打包中心") in conversation.view next to Chat / Trajectory.
 * Pure React via module loader; all colors come from --dsw-alias-* theme tokens (+ color-mix).
 * Communicates only with the Host route /dsh-release-center/api/* (no external webpage). */
window.__ModuleLoader__.load({
  id: "dsh-release-center",
  factory(require) {
    const React = require("react");
    const h = React.createElement;
    const { useState, useEffect, useRef, useCallback, useMemo } = React;
    // ---- i18n (zh default, en optional) ----
    const RC_EN = {"打包中心":"Build Center","生产":"Production","归档":"Archived","独立":"Independent","成功":"Success","失败":"Failed","已取消":"Cancelled","取消中":"Cancelling","排队中":"Queued","构建中":"Building","已跟随会话":"Synced with session","默认打包分支（保存后仅当前项目生效）":"Default build branch (saved per project)","保存后仅对当前项目生效；未设置时自动采用仓库探测的默认分支（origin/HEAD），无可用项目时回退全局默认。":"Applies to this project only; when unset the repo-detected default (origin/HEAD) is used, falling back to the global default.","已将当前项目默认分支设为「":"Default branch for this project set to ","（仅当前项目生效）。":" (this project only).","已设为全局默认打包分支「":"Global default build branch set to ","当前项目生效：":"Active for this project: ","请先选择一个默认分支":"Please pick a default branch first","保存默认分支失败：":"Failed to save default branch: ","当前生效：":"Active: ","当前项目默认：":"Project default: ","响应解析失败 HTTP ":"Failed to parse response (HTTP ","请求超时（超过 ":"Request timed out (over "," 秒），请稍后重试或检查服务状态":" s). Please retry later or check the service status","选择分支":"Select branch","重新拉取远程分支列表":"Refresh remote branch list","搜索分支名称（或输入新分支名回车）":"Search branches (or type a new name and press Enter)","无匹配分支（可回车使用输入的分支名）":"No match (press Enter to use the typed name)","正在加载分支列表…（也可直接输入分支名后按 Enter）":"Loading branches… (or type a name and press Enter)","分支":"Branch","使用分支名：":"Use branch name: ","路径与目录":"Paths & directories","默认工作区目录":"Default workspace directory","如 D:/workspace/demo（留空走干净 worktree 打包）":"e.g. D:/workspace/demo (empty = clean worktree builds)","数据与产物存放根目录":"Root directory for data & artifacts","默认 ~/.release-center-plugin/data":"Default ~/.release-center-plugin/data","默认打包分支（可在工作台一键选择）":"Default build branch (also pickable in the workbench)","如 feat-integration-test":"e.g. feat-integration-test","内部服务端口（默认 18765）":"Internal service port (default 18765)","后端子目录名":"Backend subdirectory name","前端子目录名":"Frontend subdirectory name","Maven / JDK 工具链":"Maven / JDK toolchain","Maven 本地仓库路径":"Maven local repository path","如 D:/maven-repo":"e.g. D:/maven-repo","Maven 额外参数":"Extra Maven arguments","JDK 路径（JAVA_HOME）":"JDK path (JAVA_HOME)","如 D:/jdks/corretto-8":"e.g. D:/jdks/corretto-8","Maven JVM 参数（MAVEN_OPTS）":"Maven JVM options (MAVEN_OPTS)","如 -Xmx1536m":"e.g. -Xmx1536m","Maven 命令或路径":"Maven command or path","mvn（Windows 自动用 mvn.cmd）":"mvn (mvn.cmd is used automatically on Windows)","使用内置 maven-settings.xml（私服镜像）":"Use the bundled maven-settings.xml (private mirror)","打包时跳过测试编译与执行（-Dmaven.test.skip=true，避免残留测试文件导致打包失败）":"Skip test compilation & execution when building (-Dmaven.test.skip=true; avoids stale test files breaking builds)","前端脚本与运行环境":"Frontend scripts & runtime","前端包管理器":"Frontend package manager","前端测试脚本名（留空按系统选）":"Frontend test script name (blank = auto by OS)","Windows: build:win / 其他: build":"Windows: build:win / others: build","前端生产脚本名（留空按系统选）":"Frontend production script name (blank = auto by OS)","Windows: prod:win / 其他: prod":"Windows: prod:win / others: prod","pnpm 命令或路径":"pnpm command or path","npm 命令或路径":"npm command or path","Python 解释器路径（留空自动检测）":"Python interpreter path (blank = auto-detect)","python 或 python3 绝对路径":"Absolute path to python / python3","网页端":"Web console","启用浏览器网页端（默认开启；关闭后仍可在 DSH 面板与对话工具中使用，浏览器打开内部端口将显示禁用提示）":"Enable the browser web console (on by default; when off, the DSH panel and Agent tools still work and the browser shows a disabled page)","端口必须是 1024–65535 之间的整数（建议保留默认 18765）":"Port must be an integer between 1024 and 65535 (keep the default 18765)","没有需要保存的修改":"No changes to save","配置已保存并生效":"Configuration saved and applied","保存失败：":"Save failed: ","放弃未保存修改":"Discard unsaved changes","有未保存的配置修改，确定放弃并重新读取吗？":"There are unsaved changes. Discard them and reload?","放弃修改":"Discard changes","已重新读取当前生效配置":"Reloaded the effective configuration","所有参数保存在用户插件配置（~/.release-center-plugin/config.json），保存后 Agent 工具与本面板同时生效。工作区、Maven、前端脚本与网页端开关立即生效；端口、数据目录、仓库目录等启动参数保存后请重启本地打包服务（如正在构建，会在任务结束后由插件自动重启）。":"All settings live in the user plugin config (~/.release-center-plugin/config.json) and apply to both Agent tools and this panel once saved. Workspace, Maven, frontend scripts and the web-console toggle apply immediately; startup options such as port, data directory and repo directory require restarting the local build service (if a build is running, the plugin restarts it automatically when the task finishes).","● 已修改":"● Modified","有 ":""," 项参数已修改待保存":" setting(s) modified, pending save","所有配置项与已生效参数一致":"All settings match the effective values","重新读取":"Reload","保存中…":"Saving…","保存配置":"Save settings","请确认操作":"Please confirm","确认":"Confirm","取消":"Cancel","本地分支：":"Local branch: ","远程分支：":"Remote branch: ","标签：":"Tags: ","查看此标签提交":"View commits of this tag","基于此标签新建分支…":"New branch from this tag…","删除本地标签 ":"Delete local tag ","删除本地标签":"Delete local tag","确认删除本地标签 ":"Delete local tag ","？（不影响远程标签）":"? (remote tags untouched)","删除":"Delete","删除标签":"Delete tag","更新合并此分支与同名远程 ":"Update-merge this branch with its remote ","（当前分支更新工作区）":" (updates the current worktree)","（不切换当前分支）":" (current branch not switched)","已最新":"Up to date","推送此分支到远程 ":"Push this branch to remote ","推送分支到远程":"Push branch to remote","将本地分支 ":"Push local branch "," 推送到 ":" to ","\n\n将推送 ":"\n\nWill push "," 个未推送提交。":" unpushed commit(s).","确认推送":"Confirm push","推送分支":"Push branch","自定义推送选项…（改目标分支名 / 安全强推）":"Advanced push options… (target branch name / safe force-push)","检出此分支（切换当前分支到 ":"Check out this branch (switch current branch to ","检出分支":"Check out branch","切换到分支 ":"Switch to branch ","？":"?","（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）":" (git refuses if uncommitted changes would conflict)","检出":"Check out","当前已检出的分支":"Currently checked-out branch","查看此分支相对 ":"View commits this branch is ahead of "," 多出的未推送提交":" (unpushed)","合并与变基（作用于当前分支 ":"Merge & rebase (apply to current branch ","，与「更新此分支」不同)":", unlike \"update this branch\")","直接合并本地 ":"Merge local branch "," 到当前分支（Merge）":" into the current branch (Merge)","当前分支变基到此分支（Rebase onto ":"Rebase current branch onto this branch (Rebase onto ","基于此分支新建分支…":"New branch from this branch…","重命名此分支…":"Rename this branch…","删除本地分支（安全 -d）…":"Delete local branch (safe -d)…","删除本地分支":"Delete local branch","确认删除本地分支 ":"Delete local branch ","（未合并的分支 git 会拒绝）？":"? (git refuses unmerged branches)","删除分支":"Delete branch","强制删除本地分支（-D）…":"Force-delete local branch (-D)…","强制删除分支":"Force-delete branch","强制删除分支 ":"Force-delete branch "," 可能会丢失未合并的提交！确认？":" may lose unmerged commits! Confirm?","强制删除":"Force delete","抓取此远程分支最新提交（git fetch ":"Fetch latest commits of this remote branch (git fetch ","更新合并本地同名分支 ":"Update-merge local branch "," 与 ":" with ","推送当前分支到此远程分支 ":"Push the current branch to this remote branch ","检出为本地分支并跟踪（会切换分支）…":"Check out as local branch with tracking (switches branch)…","合并与变基到当前分支 ":"Merge & rebase into current branch ","合并到当前分支（Merge ":"Merge into current branch (Merge ","删除远程分支 ":"Delete remote branch ","删除远程分支":"Delete remote branch","确认从远程删除分支 ":"Delete remote branch ","会执行 git push ":"It runs git push ","，协作者也会受影响！":" — collaborators are affected too!","删除远程分支（基线分支受保护）":"Delete remote branch (baseline branches are protected)","优选到当前分支（Cherry-pick）":"Cherry-pick onto current branch","回退此提交（Revert，生成反向提交）":"Revert this commit (creates a reverse commit)","重置当前分支到此提交…":"Reset current branch to this commit…","基于此提交新建分支…":"New branch from this commit…","在此提交上创建标签…":"Create tag on this commit…","复制提交哈希 ":"Copy commit hash ","抓取远程分支 ":"Fetch remote branch ","已抓取远程分支 ":"Fetched remote branch "," 最新提交（本地没有同名分支，未切换分支）。如需修改可右键「检出为本地分支并跟踪」。":" latest commits (no local branch of the same name; current branch unchanged). Right-click \"Check out as local branch with tracking\" to work on it.","抓取远程分支失败：":"Failed to fetch remote branch: ","更新分支 ":"Update branch "," 到 ":" to ","分支 ":"Branch "," 已是其远程对应分支 ":" is already in sync with its remote branch "," 的最新状态（无需更新）。":" (nothing to update).","\n\n提示：该分支本地还有 ":"\n\nNote: this branch also has "," 个提交未推送到远程（可右键「推送此分支到远程」）。":" unpushed commit(s) locally (right-click \"Push this branch to remote\").","\n\n当前检出分支保持为 ":"\n\nThe current checked-out branch stays ","已将分支「":"Updated branch \"","」更新到远程对应分支 ":"\" to its remote branch "," 最新（拉入 ":" latest (pulled "," 个提交）✓":" commits) ✓","未切换分支：当前仍在 ":"Branch not switched: still on ","，工作区文件未改动。":", worktree untouched.","分支「":"Branch \"","」与其远程已分叉":"\" has diverged from its remote","对比对象是该分支自身的远程对应分支（不是当前分支）：":"The comparison is against this branch's own remote counterpart (not the current branch):","• 本地分支 ":"• Local branch "," 有 ":" has "," 个未推送提交":" unpushed commit(s)","• 远程 ":"• Remote "," 个新提交":" new commit(s)","\n\n选择「以远程为准更新」会把本地分支 ":"\n\nChoosing \"Update to remote\" resets the local branch "," 重置指向远程最新（覆盖本地未推送提交）；选择「取消」则不改动任何分支。当前分支 ":" to the remote latest (overwriting local unpushed commits); \"Cancel\" changes nothing. The current branch "," 始终保持不变。":" is never touched.","以远程为准更新此分支":"Update this branch to remote","取消更新":"Cancel update","确认覆盖本地分支 ":"Overwrite local branch ","再次确认：本地分支 ":"Final confirm: the "," 上未推送的 ":" branch's "," 个提交将不在该分支上保留（git reflog 仍可找回），覆盖为 ":" unpushed commit(s) will not stay on it (still recoverable via git reflog); it will be overwritten to "," 最新。确认执行？":" latest. Proceed?","确认覆盖":"Overwrite","已取消更新，分支 ":"Update cancelled; branch "," 保持原样。":" is untouched.","已将本地分支 ":"Aligned local branch "," 更新对齐到 ":" to ","（当前分支仍为 ":" (current branch still ","已取消更新：分支 ":"Update cancelled: branch "," 与当前分支 ":" and the current branch "," 均未改动。":" are both untouched.","当前分支 ":"Current branch "," 已快进到其远程对应分支 ":" has fast-forwarded to its remote branch "," 最新（更新 ":" latest (updated "," 分叉":" diverged","本地有 ":"Local: "," 个未推送提交，远程对应分支 ":" unpushed commit(s); its remote branch has "," 个新提交，无法直接快进。":" new commit(s); fast-forward is impossible.","请选择合并方式（只涉及当前分支与 ":"Choose how to integrate (only the current branch and ","Merge 合并远程更新":"Merge remote updates","Rebase 变基到远程":"Rebase onto remote","已取消更新，仓库保持原样。":"Update cancelled; repository untouched."," 已通过 ":" was updated via "," 更新到远程最新 ✓":" to the remote latest ✓","更新分支「":"Update branch \"","」失败：":"\" failed: ","\n\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）":"\n\n(If it says local changes would be overwritten, commit or stash them first)"," 最新提交（本地无同名分支，未切换分支）。":" latest commits (no same-name local branch; current branch unchanged).","更新合并分支 ":"Update-merge branch "," 与它的远程对应分支 ":" with its remote branch "," 合并时发生冲突，已自动中止该分支合并并保持原样；当前分支 ":" hit merge conflicts; that merge was aborted and left as-is; the current branch "," 未切换。":" was not switched."," 已是最新（与 ":" is up to date (matches "," 一致）":")","，当前分支工作区无需更新。":"; the current worktree needs no update.","；当前分支仍为 ":"; the current branch is still "," 已与同名远程分支 ":" has been update-merged with its remote branch "," 更新合并成功 ✓":" successfully ✓","（当前分支工作区已更新）":" (the current worktree was updated)","（未切换当前分支 ":" (current branch ","，工作区未受影响）":" untouched; worktree unaffected)","（提示：该操作需要重启一次 DSH 让最新后端动作生效）":" (Tip: restart DSH once so the latest backend takes effect)"," 失败：":" failed: ","更新合并所有本地分支（各自同名远程分支）":"Update-merge all local branches (each with its own remote)","将对仓库中每个本地分支分别执行：抓取它的同名远程分支（origin/<分支名>）最新代码，并合并到该本地分支自己。\n\n• 各分支独立处理，不会互相合并\n• 不切换你当前所在分支，当前工作区未提交改动不受影响（当前分支有未提交改动时会跳过它保护现场）\n• 有冲突的分支会自动中止并跳过，其它分支继续\n\n确认开始批量更新合并？":"For every local branch: fetch its own remote counterpart (origin/<branch>) and merge it into that local branch.\n\n• Branches are handled independently and never merged into each other\n• Your current branch is not switched; its uncommitted changes are untouched (a dirty current branch is skipped for safety)\n• Branches with conflicts are aborted and skipped; others continue\n\nStart the batch update-merge?","开始更新合并":"Start update-merge","更新合并全部本地分支":"Update-merge all local branches","已合并":"Merged","合并冲突已跳过":"Conflict skipped","有未提交改动已跳过":"Skipped (dirty worktree)","无远程分支":"No remote branch","全部同名分支更新合并完成：共 ":"Batch update-merge finished: "," 个，已合并 ":" total, ","，已最新 ":" up to date, ","，冲突跳过 ":" conflict-skipped, ","，其它跳过 ":" other-skipped, ","，失败 ":" failed ","更新合并全部本地分支失败：":"Batch update-merge failed: ","读取领先提交失败：":"Failed to read ahead commits: ","Git 读取失败：":"Git read failed: ","Git 操作":"Git operation"," 产生了合并冲突，请在「本地变更」中解决冲突后提交，或点击工具栏中止本次操作。":" hit merge conflicts. Resolve them under \"Local changes\" and commit, or abort the operation from the toolbar.","Git 操作完成":"Git operation finished"," 成功 ✓":" succeeded ✓","（提示：新操作需要重启一次 DSH 使最新后端动作生效）":" (Tip: restart DSH once so the latest backend takes effect)","Git 操作失败":"Git operation failed","请填写分支名":"Branch name is required","创建并切换分支":"Create & switch to branch","创建分支":"Create branch","请填写标签名":"Tag name is required","创建标签":"Create tag","请选择要合入的来源分支":"Pick a source branch to merge","合并分支":"Merge branch","请填写变基目标分支/基点":"Rebase target branch / base is required","变基 Rebase":"Rebase","请填写新的分支名称":"New branch name is required","重命名分支":"Rename branch","推送到远程":"Push to remote","确认推送以下分支到远程？":"Push the following branch to the remote?","远程仓库：":"Remote: ","当前分支":"Current branch","目标远程分支：":"Target remote branch: ","推送 Push":"Push","拉取 Pull":"Pull","硬重置确认":"Hard reset confirm","硬重置 --hard 会丢弃当前未提交的工作区改动！确认继续？":"Hard reset (--hard) discards uncommitted worktree changes! Continue?","继续硬重置":"Continue hard reset","重置 Reset":"Reset","Cherry-pick 确认":"Cherry-pick confirm","确认将 ":"Cherry-pick "," 个提交优选到当前分支（":" commit(s) onto the current branch (","）？\n注意：请遵守团队分支合并规范。":")?\nNote: follow your team's merge conventions.","确认优选":"Confirm cherry-pick","优选 Cherry-pick":"Cherry-pick","Revert 回退确认":"Revert confirm","确认生成反向提交以回退 ":"Create a reverse commit to revert ","确认回退":"Confirm revert","回退 Revert":"Revert","请填写提交说明":"Commit message is required","测试集成分支提交确认":"Integration branch commit confirm","当前在测试集成分支 feat-integration-test（按团队分支规范禁止直接提交）。确认这是你明确要求的临时提交吗？":"You are on the integration branch feat-integration-test (direct commits are forbidden by team policy). Confirm this is an explicitly requested temporary commit?","确认临时提交":"Confirm temporary commit","提交并推送确认":"Commit & push confirm","确认提交后立即推送分支 ":"Commit and immediately push branch "," 到远程？":" to the remote?","提交并推送":"Commit & push","提交":"Commit","(顶层)":"(top level)","单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单":"Click: update-merge with its remote (current branch not switched); right-click: full menu","该分支领先远程对应分支 ":"This branch is ahead of its remote by "," 个提交（未推送）":" commit(s) (unpushed)","该分支落后远程对应分支 ":"This branch is behind its remote by "," 个提交，点击直接更新此分支（不切换分支）":" commit(s) — click to update it in place (branch not switched)","更新合并此分支与同名远程分支（不切换当前分支）":"Update-merge this branch with its remote (current branch not switched)","推送此分支到远程 origin":"Push this branch to origin","推送当前分支到远程":"Push the current branch to remote","更多操作（同右键菜单）":"More actions (same as context menu)","无匹配分支":"No matching branch","切换分支":"Switch branch","确认切换到分支 ":"Switch to branch ","切换":"Switch","后端仓库":"Backend repository","前端仓库":"Frontend repository","指定目录":"Custom directory","输入本地 Git 仓库绝对路径":"Absolute path of a local Git repository","打开":"Open","跟踪 ":"Tracking ","本地领先远程":"Local ahead of remote","本地落后远程":"Local behind remote","进行中: ":"In progress: ","中止合并":"Abort merge","确认中止当前正在进行的 Merge？":"Abort the in-progress merge?","中止变基":"Abort rebase","确认中止当前正在进行的 Rebase？":"Abort the in-progress rebase?","抓取 Fetch":"Fetch","抓取":"Fetch","把仓库所有本地分支分别与它同名的远程分支(origin/分支名)更新并合并（各自独立，不切换当前分支）":"Update-merge every local branch with its same-name remote (origin/<branch>), independently, without switching the current branch","更新合并":"Update-merge","拉取":"Pull","推送":"Push","新分支":"New branch","合并":"Merge","变基":"Rebase","标签":"Tag","贮藏":"Stash","本地变更":"Local changes","刷新":"Refresh","仓库规范提示：":"Repository policy note: ","正在执行：":"Running: ","（如远程推送/拉取涉及网络传输，请稍候…）":" (remote push/pull may take a moment…)","分支与标签":"Branches & tags"," 本地":" local","搜索分支/标签…":"Search branches/tags…","本地分支 ":"Local branch ","远程分支 ":"Remote branch ","标签 ":"Tag ","本地分支":"Local branches","远程分支":"Remote branches","拉取更新":"Pull updates","推送此分支到远程":"Push this branch to remote","合并此分支到当前分支":"Merge this branch into the current branch","更多分支操作（重命名、变基、删除、删除远程分支等）":"More branch actions (rename, rebase, delete, delete remote…)","更多操作 ⋯":"More ⋯","提交历史":"Commit history","当前 HEAD":"Current HEAD","选中分支：":"Selected branch: ","未选":"None","全部本地与远程分支":"All local & remote branches","清除筛选":"Clear filters","文本 / 提交号 / 分支标签筛选…":"Filter by text / SHA / branch/tag…","全部作者":"All authors","日期：不限":"Date: any","近 1 周":"Last week","近 1 个月":"Last month","近 3 个月":"Last 3 months","自定义起始日 →":"Custom since →","按文件路径筛选（仓库内相对路径）":"Filter by file path (repo-relative)","正在读取提交历史…":"Loading commit history…","没有符合筛选条件的提交":"No commits match the filters","加载更早提交…":"Load earlier commits…","提交详情与逐文件 Diff":"Commit details & per-file diff","文件 Diff":"File diff","优选":"Cherry-pick","回退":"Revert","重置":"Reset","打标签":"Tag","父 ":"Parent ","关闭":"Close","点击左侧任意提交查看逐文件行级 Diff；或点击顶部「本地变更」查看未提交修改。":"Click any commit on the left for per-file diffs, or open \"Local changes\" above for uncommitted edits.","该文件无文本补丁内容（可能是二进制或无变更）。":"No text patch for this file (binary or unchanged).","本地变更与提交":"Local changes & commit","工作区很干净，没有未提交的文件改动。":"The worktree is clean — no uncommitted changes.","冲突文件（需先解决）":"Conflicted files (resolve first)","已暂存更改 (Staged)":"Staged changes","未暂存更改 (Unstaged)":"Unstaged changes","未跟踪文件 (Untracked)":"Untracked files","暂存文件":"Stage files","暂存全部":"Stage all","取消暂存":"Unstage","全部取消暂存":"Unstage all","丢弃本地改动":"Discard local changes","确认丢弃所选分组的文件改动？此操作不可恢复！":"Discard the selected group's file changes? This cannot be undone!","丢弃改动":"Discard changes","丢弃":"Discard","（点击查看行级 diff）":" (click for line diff)","暂存":"Stage","点击左侧文件名预览行级 Diff；勾选文件后可只提交勾选部分（留空则提交已暂存文件）。":"Click a file on the left to preview its diff; check files to commit only those (empty selection commits staged files).","提交说明（Git Hooks 正常执行，不会绕过 check-merge-loss）":"Commit message (Git hooks run normally; check-merge-loss is never bypassed)","例如：fix(app-module): 修复某业务逻辑":"e.g. fix(app-module): fix a business logic bug","--amend 修订上次提交":"--amend last commit","提交后推送到远程":"Push after commit","请先勾选文件":"Check files first","暂存勾选":"Stage checked","新建 / 检出分支":"New / check out branch","创建 Git 标签":"Create Git tag","合并分支 (Merge)":"Merge branch","变基 (Rebase)":"Rebase","推送到远程 (Push)":"Push to remote","拉取更新 (Pull)":"Pull updates","重置分支 (Reset)":"Reset branch","优选提交 (Cherry-pick)":"Cherry-pick commits","反向回退 (Revert)":"Revert","贮藏管理 (Stash)":"Stash manager","重命名分支 (Rename)":"Rename branch","新分支名称":"New branch name","如 feat/my-feature":"e.g. feat/my-feature","起点分支 / 提交（Start point）":"Start point (branch / commit)","\n将推送 ":"\nWill push ","\n提示：该分支本地还有 ":"\nNote: this branch also has ","\n当前检出分支保持为 ":"\nThe current checked-out branch stays ","\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）":"\n(If it says local changes would be overwritten, commit or stash them first)","\n本地分支：":"\nLocal branch: ","\n目标远程分支：":"\nTarget remote branch: ","Git 提交历史":"Git History","任务与日志":"Tasks & Logs","路径与参数配置":"Paths & Settings","改用干净 worktree 模式打包远程代码":"Switch to clean-worktree mode to build remote code","重新检查工作区":"Re-inspect workspace","本地打包引擎":"Local build engine","运行中":"Running","连接中…":"Connecting…"," · 本机服务":" · local service","默认打包分支":"Default build branch","当前生效：":"Effective: ","可在下方切换并保存":"Switch and save below","当前工作区":"Current workspace","干净 worktree 模式":"Clean worktree mode"," 个项目有未提交改动":" project(s) with uncommitted changes","工作区干净":"Worktree clean","待检查":"Not inspected","留空时使用远端干净隔离 worktree 打包":"When empty, builds run in a clean isolated worktree of the remote code","最近成功构建":"Latest successful build","暂无成功记录":"No successful build yet","打开该构建的任务详情与日志":"Open this build's task details & logs","工作区与默认打包分支":"Workspace & default build branch","分支列表实时来自远程仓库，可直接下拉选择或搜索":"Branches come live from the remote; pick from the dropdown or search","默认打包分支（保存后全局生效）":"Default build branch (applies globally once saved)","生效：":"Effective: ","选择或输入默认分支":"Pick or type the default branch","设为默认分支":"Set as default branch","保存后立即写入用户配置，作为对话工具与面板默认分支。":"Saved immediately to the user config as the default branch for Agent tools and the panel.","工作区目录（可选）":"Workspace directory (optional)","留空 = 干净隔离 worktree 打包远端代码":"Empty = build remote code in a clean isolated worktree","检查":"Inspect","清空路径，使用干净 worktree 打包远端已提交代码":"Clear the path and build committed remote code in a clean worktree","干净模式":"Clean mode","工作区检查报错：":"Workspace inspection error: ","工作区路径已修改，点击右侧「检查」查看最新分支与未提交改动状态。":"Workspace path changed — click \"Inspect\" to see the latest branch and dirty status.","目录未找到":"Directory not found","有未提交改动":"Has uncommitted changes","依赖已装":"Dependencies installed","需装依赖":"Dependencies missing","选择打包环境与构建内容":"Build environment & contents","test · 测试打包":"test · test build","prod · 生产打包":"prod · production build","生产打包仅允许生产分支（":"Production builds only allow the production branch (","），归档与独立分支会被策略拒绝。":"); archived and independent branches are rejected by policy.","后端打包":"Backend build","打包后端":"Include backend","不打包后端":"Skip backend","后端打包分支（直接选择或搜索）":"Backend build branch (pick or search)","选择后端分支":"Select backend branch","已选 ":"Selected "," 个模块":" module(s)","不勾 = 全部模块":"None checked = all modules","全部模块":"All modules","全选":"Select all","本次跳过后端打包。选好分支或点击右上角「打包后端」即可加入。":"Backend build is skipped this time. Pick a branch or click \"Include backend\" to add it.","前端打包":"Frontend build","打包前端":"Include frontend","启用前端打包":"Enable frontend build","前端打包分支（选择分支会自动启用前端打包）":"Frontend build branch (picking one enables the frontend build)","选择前端分支":"Select frontend branch","✓ 已加入本次构建 · Windows 自动用 build:win，macOS/Linux 自动用 build（按 OS 自动匹配脚本）":"✓ Added to this build · Windows uses build:win, macOS/Linux use build (matched by OS automatically)","本次暂不打包前端（前端代码未改动时可跳过）。选上面分支或点「启用前端打包」即加入。":"Frontend build is skipped this time (safe when frontend code is unchanged). Pick a branch above or click \"Enable frontend build\" to add it.","启动中… (":"Starting… (","开始打包":"Start build","预演中… (":"Previewing… (","预览打包命令":"Preview build commands","当前模式：本地工作区打包（请留意未提交改动提示）":"Mode: local workspace build (watch the uncommitted-changes warnings)","当前模式：干净 worktree 打包远程已提交代码":"Mode: clean-worktree build of committed remote code","打包命令预演（不执行构建）":"Build command preview (nothing is executed)","已复制预演命令":"Preview commands copied","复制失败，请手动选中复制":"Copy failed — please select and copy manually","复制命令":"Copy commands","后端 ":"Backend ","前端 ":"Frontend ","构建历史":"Build history","暂无构建记录，去「打包工作台」发起一次吧":"No builds yet — start one from the Build Workbench","最近一次成功构建默认保留，不可删除":"The latest successful build is always kept","最近成功 · 保留":"Latest success · kept","构建仍在进行中，必须保留，不能删除":"Build still in progress — must be kept","分支策略（branch-policy.json）":"Branch Policy (branch-policy.json)","生产基线分支（prod 打包唯一允许的分支）":"Production branch (the only branch allowed for prod builds)","如 main 或 main-dev":"e.g. main or main-dev","独立功能分支（逗号分隔，仅允许 test 打包）":"Independent feature branches (comma-separated, test builds only)","如 feat/my-feature, feat/other":"e.g. feat/my-feature, feat/other","归档分支前缀（逗号分隔，禁止任何打包）":"Archived branch prefixes (comma-separated, no builds allowed)","数据盘最低可用空间（GB，低于禁止新构建）":"Minimum free disk space (GB; builds blocked below this)","保存后立即写入 branch-policy.json 并热更新打包服务与 Git 保护规则，无需重启。":"Saved instantly to branch-policy.json and hot-applied to the build service and git guards — no restart needed.","保存分支策略":"Save Branch Policy","修改分支策略":"Modify Branch Policy","保存后立即生效：生产分支决定 prod 打包允许的分支；归档前缀分支禁止打包；独立分支仅允许 test 打包。确定保存吗？":"Takes effect immediately: the production branch controls which branch may be built for prod; archived prefixes are blocked entirely; independent branches allow test builds only. Save now?","分支策略已保存并即时生效":"Branch policy saved and applied instantly","生产分支不能为空":"Production branch cannot be empty","最低可用空间必须是不小于 1 的整数（GB）":"Minimum free space must be an integer ≥ 1 (GB)","读取分支策略失败：":"Failed to read branch policy: ","进行中 · 保留":"In progress · kept","删除此历史构建记录及其产物目录（不可恢复）":"Delete this build record and its artifact directory (irreversible)","删除历史构建 ":"Delete build ","后端(":"Backend (","构建详情与实时日志":"Build details & live logs","最近成功 · 默认保留":"Latest success · always kept","拉到底部":"Scroll to bottom","在浏览器中下载该任务的完整构建日志":"Download the full build log in the browser","下载日志":"Download log","产物目录":"Artifacts folder","物料包":"Bundle","删除中…":"Deleting…","取消构建":"Cancel build","失败原因：":"Failure reason: ","正在加载日志…":"Loading logs…","请选择左侧任务查看日志与产物":"Select a build on the left to view logs and artifacts","构建产物（":"Artifacts (","在浏览器中下载该物料":"Download this artifact in the browser","下载":"Download","已复制产物路径：":"Artifact path copied: ","复制失败，请手动选中路径复制":"Copy failed — please select the path and copy manually","复制":"Copy","？\n（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）":"?\n(git refuses if uncommitted changes would conflict)","，与「更新此分支」不同）":", unlike \"update this branch\")","（不切换分支）":" (branch not switched)","？\n会执行 git push ":"?\nIt runs git push "," 个提交）✓\n未切换分支：当前仍在 ":" commits) ✓\nBranch not switched: still on ","对比对象是该分支自身的远程对应分支（不是当前分支）：\n• 本地分支 ":"The comparison is against this branch's own remote counterpart (not the current branch):\n• Local branch "," 个未推送提交\n• 远程 ":" unpushed commit(s)\n• Remote "," 个新提交\n\n选择「以远程为准更新」会把本地分支 ":" new commit(s)\n\nChoosing \"Update to remote\" resets the local branch "," 个新提交，无法直接快进。\n请选择合并方式（只涉及当前分支与 ":" new commit(s); fast-forward is impossible.\nChoose how to integrate (only the current branch and ","确认推送以下分支到远程？\n远程仓库：":"Push the following branch to the remote?\nRemote: ","\n单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单":"\nClick: update-merge with its remote (current branch not switched); right-click: full menu","当前检出分支":"Current branch","创建后立即切换":"Switch immediately after creating","跟踪远程上游 (--track)":"Track remote upstream (--track)","原分支名":"Original branch name","输入新分支名":"Enter the new branch name","标签名称":"Tag name","如 v1.0.0":"e.g. v1.0.0","目标提交（留空为 HEAD）":"Target commit (blank = HEAD)","附注信息（填写则创建带注释标签 -a）":"Annotation (if filled, creates an annotated tag -a)","将来源分支合入当前分支：":"Merge the source branch into the current branch:","来源分支（本地或远程，如 main-dev）":"Source branch (local or remote, e.g. main)","输入或选择来源分支":"Type or pick a source branch","仅快进 (--ff-only)":"Fast-forward only (--ff-only)","强制生成合并提交 (--no-ff)":"Force a merge commit (--no-ff)","我已确认合并方向（覆盖分支方向保护提示）":"I confirm the merge direction (overrides the direction guard)","变基到目标分支 / 提交（onto）":"Rebase onto target branch / commit (onto)","拉取模式":"Pull mode","仅快进 (--ff-only，最安全)":"Fast-forward only (--ff-only, safest)","合并拉取 (--no-rebase)":"Merge pull (--no-rebase)","变基拉取 (--rebase)":"Rebase pull (--rebase)","远程名称":"Remote name","要推送的本地分支":"Local branch to push","目标远程分支名（默认同本地分支名）":"Target remote branch name (defaults to the local name)","设置上游 (--set-upstream)":"Set upstream (--set-upstream)","安全强推 (--force-with-lease，main-dev 禁用)":"Safe force-push (--force-with-lease; disabled on the production branch)","重置模式（目标 ":"Reset mode (target ","--soft 保留工作区与暂存区":"--soft keep worktree & index","--mixed 保留工作区（默认）":"--mixed keep worktree (default)","--hard 丢弃工作区改动":"--hard discard worktree changes","将优选提交 ":"Cherry-pick commit "," 到当前分支（":" onto the current branch (","提交来源于测试集成分支":"The commit comes from the integration branch","将对提交 ":"Create a reverse commit for "," 生成一个反向提交来撤销其改动，不改写历史。":" to undo its changes without rewriting history.","保存当前工作区改动为新贮藏":"Save current worktree changes as a new stash","贮藏备注（可选）":"Stash note (optional)","保存贮藏":"Save stash","包含未跟踪文件":"Include untracked files","贮藏列表 (":"Stashes (","暂无贮藏":"No stashes","应用贮藏":"Apply stash","应用":"Apply","弹出贮藏":"Pop stash","弹出":"Pop","删除贮藏":"Delete stash","确认删除贮藏记录 ":"Delete stash record ","执行中…":"Running…","确认执行":"Confirm","」相对当前分支领先的提交（共 ":"\" commits ahead of the current branch ("," 个）":" in total)","当前分支已包含该分支的全部提交（或两者一致）。":"The current branch already contains all of its commits (or they are identical).","加载打包中心状态失败：":"Failed to load build-center status: ","日志连接暂时中断：":"Log connection interrupted: ","（自动重试中）":" (auto-retrying)","工作区检查失败：":"Workspace inspection failed: ","请先选择一个默认分支":"Pick a default branch first","默认打包分支已设为「":"Default build branch set to \"","保存默认分支失败：":"Failed to save the default branch: ","请至少开启后端或前端一项构建":"Enable at least the backend or frontend build","预演未通过：":"Preview failed: ","构建已开始（任务 ":"Build started (task ","），下方实时跟踪日志与产物。":"); live logs and artifacts stream below.","创建构建任务失败：":"Failed to create the build task: ","取消失败：":"Cancel failed: ","该构建任务受保留规则保护，不能删除":"This build is protected by the retention rule and cannot be deleted","删除历史构建":"Delete build history","确认删除历史构建 ":"Delete build "," 及其产物吗？\n将永久删除该任务记录与整个产物目录（含日志、JAR、完整物料包等），不可恢复。\n保留规则：最近一次成功构建与进行中的任务会保留；失败/已取消的已结束任务可删除。":" and its artifacts?\nThis permanently deletes the task record and its whole artifact directory (logs, JARs, full bundles, etc.) and cannot be undone.\nRetention rule: the latest successful build and in-progress tasks are always kept; failed/cancelled finished builds can be deleted.","删除构建与产物":"Delete build & artifacts","已删除历史构建 ":"Deleted build "," 及其产物。":" and its artifacts.","删除历史构建失败：":"Failed to delete build history: ","当前环境无法唤起文件管理器，请复制路径手动打开":"Cannot open a file manager in this environment; copy the path and open it manually","已定位物料压缩包：":"Bundle archive located: ","打开产物失败：":"Failed to open artifacts: ","离开配置页签":"Leave settings tab","「路径与参数配置」有未保存的修改，确定要离开吗？":"\"Paths & settings\" has unsaved changes. Leave anyway?","离开":"Leave","后端":"Backend","前端":"Frontend"," 当前就在目标分支 ":" is already on the target branch "," 且存在未提交改动——本地模式下这些未提交改动也会被打进包里！":" with uncommitted changes — in local mode those changes are included in the build!"," 当前在 ":" is currently on "," 且有未提交改动，切换到 ":" with uncommitted changes; switching to "," 会被后端拒绝（409）以保护现场。建议先提交/stash，或点击「干净模式打包」。":" will be refused by the backend (409) to protect the worktree. Commit/stash first, or use \"Clean-mode build\".","完成一次成功构建后会在这里显示":"Shows here after the first successful build","本地打包引擎运行中":"Local build engine running","正在连接打包引擎…":"Connecting to build engine…","内部端口 ":"Internal port ","默认 ":"Default ","刷新中…":"Refreshing…","刷新状态":"Refresh status","打包工作台":"Build Workbench","启用浏览器网页端（默认关闭；开启后可从浏览器访问内部端口网页端，保存后自动重启服务生效）":"Browser web console (off by default; when on, the internal port serves the web console; saving auto-restarts the service to apply)","检索项目仓库失败：":"Failed to discover project repos: ","已保存，仅对当前项目生效（切换项目自动重新检索）":"Saved — applies to this project only (other projects are re-discovered automatically)","恢复自动检索":"Restore auto-discovery","将清除本项目的手动修改，恢复为按工作区自动检索的仓库信息。确定吗？":"This clears manual edits for this project and restores auto-discovered repo info from the workspace. Continue?","恢复":"Restore","已恢复自动检索":"Auto-discovery restored","重置失败：":"Reset failed: ","自动检索":"Auto-discovered","手动配置 · 仅当前项目":"Manual · this project only","全局配置":"Global config","项目仓库（按当前工作区自动检索）":"Project repos (auto-discovered from workspace)","工作区目录（留空用默认工作区）":"Workspace dir (empty = default workspace)","检索该项目":"Discover","检索中…":"Discovering…","该工作区未发现带 git 远程的前后端仓库（pom.xml / package.json）":"No backend/frontend git repos (pom.xml / package.json) found in this workspace","子目录":"Subdirectory","远程地址":"Remote URL","默认分支":"Default branch","Maven 模块 ":"Maven modules ","修改仅对当前项目生效并按工作区记忆；切换其他项目自动重新检索。":"Edits apply to this project only and are remembered per workspace; switching projects re-discovers automatically.","保存（仅当前项目）":"Save (this project)","保存":"Save","\\n将推送 ":"\\nWill push ","？\\n（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）":"?\\n(Git protects uncommitted changes and refuses the switch on conflict)","？\\n会执行 git push ":"?\\nRuns git push ","\\n提示：该分支本地还有 ":"\\nNote: this branch has ","\\n当前检出分支保持为 ":"\\nCurrent checkout stays at "," 个提交）✓\\n未切换分支：当前仍在 ":" commits) ✓\\nBranch not switched: still at ","对比对象是该分支自身的远程对应分支（不是当前分支）：\\n• 本地分支 ":" compared against its own remote counterpart (not the current branch):\\n• Local branch "," 个未推送提交\\n• 远程 ":" unpushed commits\\n• Remote "," 个新提交\\n\\n选择「以远程为准更新」会把本地分支 ":" new commits\\n\\nChoosing \"update from remote\" will make local branch "," 个新提交，无法直接快进。\\n请选择合并方式（只涉及当前分支与 ":" new commits and cannot fast-forward.\\nChoose a merge strategy (only involves this branch and ","\\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）":"\\n(If local changes would be overwritten, commit or stash them first)","将对仓库中每个本地分支分别执行：抓取它的同名远程分支（origin/<分支名>）最新代码，并合并到该本地分支自己。\\n\\n• 各分支独立处理，不会互相合并\\n• 不切换你当前所在分支，当前工作区未提交改动不受影响（当前分支有未提交改动时会跳过它保护现场）\\n• 有冲突的分支会自动中止并跳过，其它分支继续\\n\\n确认开始批量更新合并？":"For every local branch: fetch its own remote counterpart (origin/<branch>) and merge it into that branch only.\\n\\n• Branches are handled independently; nothing is merged across branches\\n• Your current checkout and uncommitted changes are untouched (branches with dirty state are skipped for safety)\\n• Branches with conflicts abort themselves and are skipped; the rest continue\\n\\nStart the batch update-merge?","确认推送以下分支到远程？\\n远程仓库：":"Push these branches to the remote?\\nRemote: ","\\n本地分支：":"\\nLocal branch: ","\\n目标远程分支：":"\\nTarget remote branch: ","）？\\n注意：请遵守团队分支合并规范。":")?\\nNote: follow your team's branch merge policy.","\\n单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单":"\\nClick: update-merge this branch (against its own remote, without switching); Right-click: full action menu"," 及其产物吗？\\n将永久删除该任务记录与整个产物目录（含日志、JAR、完整物料包等），不可恢复。\\n保留规则：最近一次成功构建与进行中的任务会保留；失败/已取消的已结束任务可删除。":" and its artifacts?\\nThis permanently deletes the build record and the whole artifact directory (logs, JARs, bundles — irreversible).\\nRetention: the latest successful build and in-progress tasks are always kept; failed/cancelled finished builds can be deleted."};
    const RC_LANG_KEY = "rc-lang";
    function rcDetectLang() { try { const saved = window.localStorage.getItem(RC_LANG_KEY); if (saved === "zh" || saved === "en") return saved; } catch {} return (typeof navigator !== "undefined" && /^en/i.test(navigator.language || "")) ? "en" : "zh"; }
    let rcLang = rcDetectLang();
    function tRc(zh) { if (rcLang !== "en") return zh; const en = RC_EN[zh]; return en === undefined ? zh : en; }
    function setRcLang(lang) { rcLang = (lang === "en") ? "en" : "zh"; try { window.localStorage.setItem(RC_LANG_KEY, rcLang); } catch {} try { window.dispatchEvent(new CustomEvent("rc-lang-change")); } catch {} }


    const API_BASE = (typeof document !== "undefined" && document.baseURI ? new URL("dsh-release-center/api", document.baseURI).href : "/dsh-release-center/api").replace(/\/+$/, "");
    const CSS = [
      ".rc-tasks-grid { align-items:stretch; }",
      ".rc-tasks-grid > .rc-card { display:flex; flex-direction:column; min-height:0; height:calc(100vh - 215px); max-height:1100px; min-height:520px; }",
      ".rc-tasks-grid > .rc-card > .rc-card-head { flex-shrink:0; }",
      ".rc-task-history-scroll { flex:1 1 50%; min-height:140px; max-height:none; }",
      ".rc-task-arts { flex:1 1 50%; min-height:120px; max-height:none; overflow-y:auto; border-top:1px solid var(--dsw-alias-border-l2); margin-top:10px; padding-top:10px; scrollbar-width:thin; }",
      ".rc-task-log-term { flex:1 1 auto; min-height:0; height:auto !important; max-height:none; }",
      ".rc-git-col-log .rc-git-scroll { min-height:0; max-height:calc(100vh - 430px); }",
      "@media (max-width:1100px) { .rc-tasks-grid { grid-template-columns:1fr; } .rc-tasks-grid > .rc-card { height:auto; max-height:none; min-height:0; } .rc-git-col-log .rc-git-scroll { max-height:60vh; } }",
      '.rc-root { display:flex; flex-direction:column; height:100%; background:var(--dsw-alias-bg-base); color:var(--dsw-alias-label-primary); font-family:inherit; font-size:13px; overflow:hidden; }',
      '.rc-scroll { scrollbar-width:thin; scrollbar-color:var(--dsw-alias-border-l2) transparent; }',
      '.rc-scroll::-webkit-scrollbar { width:8px; height:8px; }',
      '.rc-scroll::-webkit-scrollbar-thumb { background:var(--dsw-alias-border-l2); border-radius:8px; }',
      '.rc-scroll::-webkit-scrollbar-thumb:hover { background:var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)); }',
      '.rc-header { padding:16px 24px 0; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-base)), var(--dsw-alias-bg-base)); border-bottom:1px solid var(--dsw-alias-border-l2); }',
      '.rc-hero { display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; }',
      '.rc-logo { width:42px; height:42px; border-radius:12px; display:flex; align-items:center; justify-content:center; background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); color:var(--dsw-alias-label-primary-foreground); box-shadow:0 6px 16px color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent); flex-shrink:0; }',
      '.rc-title { margin:0; font-size:18px; font-weight:700; letter-spacing:.2px; color:var(--dsw-alias-label-primary); }',
      '.rc-subtitle { font-size:12px; color:var(--dsw-alias-label-secondary); margin-top:5px; display:flex; align-items:center; gap:10px; flex-wrap:wrap; }',
      '.rc-tabs { display:flex; gap:4px; margin-top:14px; align-items:center; }',
      '.rc-tab { display:flex; align-items:center; gap:7px; padding:10px 16px 11px; border:none; background:transparent; color:var(--dsw-alias-label-secondary); font-size:13px; font-weight:500; cursor:pointer; border-bottom:2px solid transparent; border-radius:8px 8px 0 0; transition:all .18s ease; font-family:inherit; }',
      '.rc-tab:hover { background:var(--dsw-alias-interactive-bg-hover); color:var(--dsw-alias-label-primary); }',
      '.rc-tab-active { color:var(--dsw-alias-brand-primary); border-bottom-color:var(--dsw-alias-brand-primary); background:color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent); font-weight:600; }',
      '.rc-body { flex:1; overflow-y:auto; padding:20px 24px 40px; }',
      '.rc-wrap { max-width:1140px; margin:0 auto; }',
      '.rc-card { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); border:1px solid var(--dsw-alias-border-l2); border-radius:14px; padding:18px 20px; margin-bottom:16px; box-shadow:0 2px 10px color-mix(in srgb, var(--dsw-alias-bg-layer-3) 45%, transparent); transition:border-color .2s ease, box-shadow .2s ease; }',
      '.rc-card:hover { border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l2)); }',
      '.rc-card-head { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:16px; flex-wrap:wrap; }',
      '.rc-card-title { display:flex; align-items:center; gap:10px; font-size:14px; font-weight:650; color:var(--dsw-alias-label-primary); }',
      '.rc-step { width:24px; height:24px; border-radius:8px; display:inline-flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; background:color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent); color:var(--dsw-alias-brand-primary); flex-shrink:0; }',
      '.rc-icon-box { width:28px; height:28px; border-radius:8px; display:inline-flex; align-items:center; justify-content:center; background:color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); color:var(--dsw-alias-brand-primary); flex-shrink:0; }',
      '.rc-label { display:block; font-size:12px; font-weight:500; color:var(--dsw-alias-label-secondary); margin-bottom:6px; }',
      '.rc-input, .rc-select { width:100%; box-sizing:border-box; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l2); border-radius:9px; padding:9px 12px; font-size:13px; outline:none; transition:border-color .15s ease, box-shadow .15s ease, background .15s ease; font-family:inherit; }',
      '.rc-input:hover, .rc-select:hover { border-color:var(--dsw-alias-border-l3, var(--dsw-alias-brand-primary)); }',
      '.rc-input:focus, .rc-select:focus { border-color:var(--dsw-alias-brand-primary); box-shadow:0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent); background:var(--dsw-alias-bg-base); }',
      '.rc-input::placeholder { color:var(--dsw-alias-label-tertiary); }',
      '.rc-btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; background:var(--dsw-alias-button-tool-bar-fill, var(--dsw-alias-bg-layer-2)); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l2); border-radius:9px; padding:8px 14px; font-size:12.5px; font-weight:550; cursor:pointer; transition:all .16s ease; font-family:inherit; white-space:nowrap; }',
      '.rc-btn:hover:not(:disabled) { background:var(--dsw-alias-button-tool-bar-hover, var(--dsw-alias-interactive-bg-hover)); border-color:var(--dsw-alias-border-l3, var(--dsw-alias-brand-primary)); transform:translateY(-1px); }',
      '.rc-btn:active:not(:disabled) { transform:translateY(0); }',
      '.rc-btn:disabled { opacity:.5; cursor:not-allowed; }',
      '.rc-btn-primary { display:inline-flex; align-items:center; justify-content:center; gap:7px; background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); color:var(--dsw-alias-label-primary-foreground); border:1px solid transparent; border-radius:10px; padding:10px 20px; font-size:13px; font-weight:650; cursor:pointer; transition:all .18s ease; font-family:inherit; box-shadow:0 4px 12px color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent); }',
      '.rc-btn-primary:hover:not(:disabled) { filter:brightness(1.12); transform:translateY(-1px); box-shadow:0 6px 18px color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, transparent); }',
      '.rc-btn-primary:disabled { opacity:.55; cursor:not-allowed; }',
      '.rc-btn-danger { color:var(--dsw-alias-state-error-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, transparent); background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, var(--dsw-alias-bg-base)); }',
      '.rc-btn-sm { padding:4px 10px; font-size:11.5px; border-radius:7px; }',
      '.rc-seg { display:inline-flex; background:var(--dsw-alias-bg-layer-2); border:1px solid var(--dsw-alias-border-l2); border-radius:10px; padding:3px; gap:3px; }',
      '.rc-seg-btn { border:none; background:transparent; color:var(--dsw-alias-label-secondary); padding:6px 16px; border-radius:7px; font-size:12.5px; font-weight:550; cursor:pointer; transition:all .16s ease; font-family:inherit; display:flex; align-items:center; gap:6px; }',
      '.rc-seg-btn:hover { color:var(--dsw-alias-label-primary); }',
      '.rc-seg-active { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-brand-primary); box-shadow:0 1px 4px color-mix(in srgb, var(--dsw-alias-bg-base) 40%, transparent); font-weight:650; }',
      '.rc-chip { display:flex; align-items:center; gap:6px; padding:7px 12px; border-radius:9px; border:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-primary); font-size:12px; font-weight:500; cursor:pointer; transition:all .15s ease; font-family:inherit; text-align:left; }',
      '.rc-chip:hover { border-color:var(--dsw-alias-brand-primary); background:var(--dsw-alias-interactive-bg-hover); }',
      '.rc-chip-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base)); border-color:var(--dsw-alias-brand-primary); color:var(--dsw-alias-brand-primary); font-weight:600; }',
      '.rc-chip-check { width:15px; height:15px; border-radius:4px; border:1.5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)); display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; }',
      '.rc-chip-on .rc-chip-check { background:var(--dsw-alias-brand-primary); border-color:var(--dsw-alias-brand-primary); color:var(--dsw-alias-label-primary-foreground); }',
      '.rc-pill { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border-radius:999px; font-size:11.5px; font-weight:600; line-height:1.5; white-space:nowrap; }',
      '.rc-dot { width:7px; height:7px; border-radius:50%; display:inline-block; }',
      '.rc-dot-pulse { animation:rc-pulse 1.6s ease-in-out infinite; }',
      '@keyframes rc-pulse { 0%,100% { box-shadow:0 0 0 0 color-mix(in srgb, var(--dsw-alias-state-success-primary) 40%, transparent); } 50% { box-shadow:0 0 0 5px transparent; } }',
      '.rc-progress { height:5px; border-radius:6px; background:var(--dsw-alias-bg-layer-2); overflow:hidden; position:relative; }',
      '.rc-progress-bar { height:100%; width:40%; border-radius:6px; background:var(--dsw-alias-brand-primary); animation:rc-slide 1.4s ease-in-out infinite; position:absolute; top:0; left:0; opacity:.75; }',
      '@keyframes rc-slide { 0% { left:-40%; } 100% { left:100%; } }',
      '.rc-spin { animation:rc-rotate 1.1s linear infinite; display:inline-flex; }',
      '@keyframes rc-rotate { 0% { transform:rotate(0deg); } 100% { transform:rotate(360deg); } }',
      '.rc-switch { position:relative; width:34px; height:19px; border-radius:999px; background:var(--dsw-alias-bg-layer-3); border:none; cursor:pointer; transition:background .18s ease; padding:0; flex-shrink:0; }',
      '.rc-switch-on { background:var(--dsw-alias-brand-primary); }',
      '.rc-switch-knob { position:absolute; top:2.5px; left:2.5px; width:14px; height:14px; border-radius:50%; background:var(--dsw-alias-card-fill, var(--dsw-alias-label-primary-foreground)); transition:transform .18s ease; }',
      '.rc-switch-on .rc-switch-knob { transform:translateX(15px); }',
      '.rc-branch-pop { position:absolute; z-index:120; top:calc(100% + 6px); left:0; right:0; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)); border-radius:12px; box-shadow:0 14px 34px -8px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.2)) 65%, transparent), 0 3px 10px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.2)) 35%, transparent); overflow:hidden; min-width:260px; isolation:isolate; }',
      '.rc-branch-head { padding:10px; border-bottom:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); }',
      '.rc-branch-list { max-height:280px; overflow-y:auto; padding:6px 4px; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); }',
      '.rc-branch-item { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:2px 4px; padding:8px 10px; border-radius:8px; cursor:pointer; transition:background .14s ease; background:transparent; color:var(--dsw-alias-label-primary); border:1px solid transparent; }',
      '.rc-branch-item:hover { background:var(--dsw-alias-interactive-bg-hover); border-color:var(--dsw-alias-border-l2); }',
      '.rc-branch-item-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent); }',
      '.rc-branch-item-on:hover { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); }',
      '.rc-branch-lead { width:22px; height:22px; border-radius:6px; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); }',
      '.rc-branch-lead-on { background:var(--dsw-alias-brand-primary); color:var(--dsw-alias-label-primary-foreground); }',
      '.rc-task-item { padding:11px 13px; border-radius:10px; border:1px solid transparent; background:transparent; cursor:pointer; transition:all .15s ease; margin-bottom:6px; }',
      '.rc-task-item:hover { background:var(--dsw-alias-interactive-bg-hover); }',
      '.rc-task-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-base)); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent); }',
      '.rc-term-body { background:var(--dsw-alias-bg-layer-2); border:1px solid var(--dsw-alias-border-l2); border-radius:10px; padding:12px 14px; height:380px; overflow-y:auto; font-family:ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size:12px; white-space:pre-wrap; word-break:break-word; line-height:1.6; color:var(--dsw-alias-label-primary); }',
      '.rc-field-card { background:var(--dsw-alias-bg-layer-2); border:1px solid transparent; border-radius:10px; padding:10px 12px 11px; transition:border-color .15s ease, background .15s ease; }',
      '.rc-field-card:focus-within { border-color:var(--dsw-alias-brand-primary); background:var(--dsw-alias-bg-base); }',
      '.rc-banner { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:12px 15px; border-radius:11px; margin-bottom:16px; font-size:12.5px; line-height:1.55; border:1px solid; }',
      '.rc-banner-ok { background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-success-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-success-primary) 28%, transparent); }',
      '.rc-banner-err { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 11%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-error-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, transparent); }',
      '.rc-banner-warn { background:color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 12%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-warn-label, var(--dsw-alias-label-primary)); border-color:color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 30%, transparent); }',
      '.rc-banner-warn-inner { color:var(--dsw-alias-label-primary); }',
      '.rc-grid2 { display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:14px; }',
      '.rc-grid-fields { display:grid; grid-template-columns:repeat(auto-fill, minmax(290px, 1fr)); gap:12px; }',
      "/* Git Workbench styles (JetBrains-inspired, theme-token safe) */",
      "      .rc-git-shell { display:flex; flex-direction:column; gap:10px; height:calc(100vh - 175px); min-height:640px; }",
      "      .rc-git-toolbar { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 14px; background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); border-radius:12px; flex-wrap:wrap; }",
      "      .rc-git-repos { display:flex; gap:4px; background:var(--dsw-alias-bg-layer-2); padding:3px; border-radius:9px; }",
      "      .rc-git-repo-btn { border:none; background:transparent; color:var(--dsw-alias-label-secondary); padding:6px 12px; border-radius:7px; cursor:pointer; font-size:12px; font-weight:550; display:flex; align-items:center; gap:6px; transition:all .15s; font-family:inherit; }",
      "      .rc-git-repo-btn-on { background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); box-shadow:0 1px 4px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.2)) 18%, transparent); }",
      "      .rc-git-op-btn { display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius:7px; border:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); font-size:12px; cursor:pointer; font-family:inherit; transition:background .14s, border-color .14s; }",
      "      .rc-git-op-btn:hover { background:var(--dsw-alias-interactive-bg-hover); border-color:var(--dsw-alias-brand-primary); }",
      "      .rc-git-op-btn:disabled { opacity:0.5; cursor:not-allowed; }",
      "      .rc-git-op-primary { background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); color:var(--dsw-alias-label-primary-foreground); border-color:transparent; }",
      "      .rc-git-op-primary:hover { background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); opacity:.9; }",
      "      .rc-git-op-danger { color:var(--dsw-alias-state-error-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent); }",
      "      .rc-git-ab { display:inline-flex; gap:3px; font-size:10.5px; font-family:monospace; font-weight:600; }",
      "      .rc-git-ab span { padding:0 5px; border-radius:5px; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); }",
      "      .rc-git-shell { width:100%; min-width:0; height:calc(100vh - 168px); min-height:560px; } .rc-git-main { flex:1; display:grid; grid-template-columns:248px minmax(380px, 1.3fr) minmax(360px, 1.15fr); gap:12px; min-height:0; width:100%; min-width:0; }",
      "      @media (max-width: 1040px) { .rc-git-main { grid-template-columns:220px minmax(320px, 1fr); } .rc-git-col-diff { grid-column: 1 / -1; min-height:420px; } }",
      "      .rc-git-col { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); border-radius:12px; display:flex; flex-direction:column; min-height:0; overflow:hidden; }",
      "      .rc-git-col-head { padding:10px 12px; border-bottom:1px solid var(--dsw-alias-border-l2); display:flex; align-items:center; justify-content:space-between; gap:8px; font-weight:600; font-size:12.5px; }",
      "      .rc-git-scroll { overflow-y:auto; scrollbar-width:thin; scrollbar-color:var(--dsw-alias-border-l2) transparent; }",
      "      .rc-git-tree-sec { padding:8px 10px 4px; font-size:11px; font-weight:650; color:var(--dsw-alias-label-secondary); display:flex; align-items:center; justify-content:space-between; cursor:pointer; user-select:none; border-radius:6px; }",
      "      .rc-git-tree-sec:hover { background:var(--dsw-alias-interactive-bg-hover); }",
      "      .rc-git-tree-row { display:flex; align-items:center; justify-content:space-between; gap:6px; padding:5px 10px; margin:1px 5px; border-radius:7px; font-size:12px; cursor:pointer; color:var(--dsw-alias-label-primary); border:1px solid transparent; }",
      "      .rc-git-tree-row:hover { background:var(--dsw-alias-interactive-bg-hover); }",
      "      .rc-git-tree-row-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 25%, transparent); color:var(--dsw-alias-brand-primary); font-weight:600; }",
      "      .rc-git-filter { padding:8px 10px; border-bottom:1px solid var(--dsw-alias-border-l2); display:flex; flex-direction:column; gap:6px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); }",
      "      .rc-git-frow { display:grid; gap:6px; grid-template-columns:1fr 1fr; }",
      "      .rc-git-input { width:100%; box-sizing:border-box; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l2); border-radius:7px; padding:5px 9px; font-size:12px; outline:none; font-family:inherit; }",
      "      .rc-git-input:focus { border-color:var(--dsw-alias-brand-primary); box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent); }",
      "      .rc-git-log-row { display:flex; align-items:stretch; min-height:34px; border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 55%, transparent); cursor:pointer; font-size:12px; background:transparent; }",
      "      .rc-git-log-row:hover { background:var(--dsw-alias-interactive-bg-hover); }",
      "      .rc-git-log-row-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))) !important; }",
      "      .rc-git-meta { padding:9px 12px; border-bottom:1px solid var(--dsw-alias-border-l2); font-size:12px; line-height:1.55; max-height:170px; overflow-y:auto; }",
      "      .rc-git-files { height:190px; overflow-y:auto; border-bottom:1px solid var(--dsw-alias-border-l2); }",
      "      .rc-git-file-row { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 10px; font-size:11.5px; cursor:pointer; border-left:2px solid transparent; }",
      "      .rc-git-file-row:hover { background:var(--dsw-alias-interactive-bg-hover); }",
      "      .rc-git-file-on { background:var(--dsw-alias-interactive-bg-hover); border-left-color:var(--dsw-alias-brand-primary); font-weight:600; }",
      "      .rc-git-diffbox { flex:1; overflow:auto; max-height:calc(100vh - 470px); min-height:180px; font-family:ui-monospace, SFMono-Regular, Consolas, monospace; font-size:11.5px; line-height:1.5; background:var(--dsw-alias-bg-base); }",
      "      .rc-git-diffline { display:flex; min-width:max-content; white-space:pre; }",
      "      .rc-git-ln { width:46px; flex-shrink:0; text-align:right; padding-right:8px; color:var(--dsw-alias-label-tertiary); user-select:none; border-right:1px solid var(--dsw-alias-border-l2); font-size:10.5px; background:var(--dsw-alias-bg-base); }",
      "      .rc-git-dtext { padding:0 12px 0 8px; }",
      "      .rc-git-hunk { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-brand-primary); }",
      "      .rc-git-hunk .rc-git-ln { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base)); }",
      "      .rc-git-add { background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 13%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); }",
      "      .rc-git-add .rc-git-ln { background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 20%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-success-primary); }",
      "      .rc-git-del { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); }",
      "      .rc-git-del .rc-git-ln { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 19%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-error-primary); }",
      "      .rc-git-tagpill { display:inline-flex; align-items:center; gap:3px; font-size:10px; padding:0 6px; border-radius:5px; line-height:17px; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex-shrink:0; font-weight:550; }",
      "      .rc-git-drawer { position:fixed; top:0; right:0; bottom:0; width:min(940px, 92vw); background:var(--dsw-alias-bg-base); border-left:1px solid var(--dsw-alias-border-l2); box-shadow:-16px 0 48px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.25)) 45%, transparent); z-index:900; display:flex; flex-direction:column; }",
      "      .rc-git-mask { position:fixed; inset:0; background:var(--dsw-alias-bg-mask-1, rgba(0,0,0,0.35)); z-index:850; display:flex; align-items:center; justify-content:center; padding:20px; }",
      "      .rc-git-modal { background:var(--dsw-alias-bg-base); border:1px solid var(--dsw-alias-border-l2); border-radius:14px; padding:20px; width:min(520px, 95vw); max-height:88vh; overflow-y:auto; box-shadow:0 20px 50px rgba(0,0,0,0.22); }",
      ".rc-git-ctx { position:fixed; z-index:1200; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); border-radius:11px; box-shadow:0 16px 42px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.35)) 32%, transparent), 0 2px 8px color-mix(in srgb, var(--dsw-alias-bg-mask-1, rgba(0,0,0,0.15)) 22%, transparent); padding:5px; user-select:none; }",
      ".rc-git-ctx-head { display:flex; align-items:center; gap:7px; padding:6px 10px 3px; font-size:12px; font-weight:650; color:var(--dsw-alias-label-primary); }",
      ".rc-git-ctx-sub { padding:0 10px 5px; font-size:11px; color:var(--dsw-alias-label-secondary); }",
      ".rc-git-ctx-list { max-height:calc(100vh - 160px); overflow-y:auto; }",
      ".rc-git-ctx-item { display:flex; align-items:center; gap:8px; width:100%; text-align:left; padding:6px 10px; border:none; background:transparent; color:var(--dsw-alias-label-primary); border-radius:7px; font-size:12px; cursor:pointer; transition:background 0.12s ease, color 0.12s ease; font-family:inherit; }",
      ".rc-git-ctx-item:hover:not(:disabled) { background:var(--dsw-alias-interactive-bg-hover); }",
      ".rc-git-ctx-item:disabled { opacity:0.45; cursor:default; }",
      ".rc-git-ctx-item.rc-git-ctx-danger { color:var(--dsw-alias-state-error-primary); }",
      ".rc-git-ctx-item.rc-git-ctx-danger:hover:not(:disabled) { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }",
      ".rc-git-ctx-icon { width:16px; display:inline-flex; align-items:center; justify-content:center; color:var(--dsw-alias-label-secondary); flex-shrink:0; }",
      ".rc-git-ctx-danger .rc-git-ctx-icon { color:var(--dsw-alias-state-error-primary); }",
      ".rc-git-ctx-sep { height:1px; background:var(--dsw-alias-border-l1, var(--dsw-alias-border-l2)); margin:4px 6px; opacity:0.7; }",
      ".rc-git-ctx-group { font-size:10.5px; font-weight:600; color:var(--dsw-alias-label-tertiary); padding:4px 10px 2px; letter-spacing:0.2px; }",
      ".rc-git-ctx-badge { font-size:10px; padding:0 6px; border-radius:4px; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); }",
      ".rc-git-ctx-head:not(:has(span)):after { display:none; }",
      ".rc-git-tree-row { position:relative; }",
      ".rc-git-row-quick { display:none; align-items:center; gap:2px; flex-shrink:0; }",
      ".rc-git-tree-row:hover .rc-git-row-quick { display:inline-flex; }",
      ".rc-git-quick-btn { display:inline-flex; align-items:center; justify-content:center; width:22px; height:22px; border-radius:5px; border:1px solid transparent; background:transparent; color:var(--dsw-alias-label-secondary); cursor:pointer; padding:0; transition:all 0.12s; }",
      ".rc-git-quick-btn:hover { background:var(--dsw-alias-bg-layer-3); color:var(--dsw-alias-brand-primary); border-color:var(--dsw-alias-border-l2); }",
      ".rc-git-branch-detail { border-top:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-bg-layer-2); padding:9px 10px; }",
      ".rc-git-detail-actions { display:flex; flex-wrap:wrap; gap:4px; margin-top:7px; }",
      ".rc-git-more-menu-btn { font-size:11px; font-weight:600; }",
      ".rc-git-col { min-width:0; overflow:hidden; }",
      ".rc-git-col-log .rc-git-log-row { min-width:0; overflow:hidden; }",
      ".rc-git-col-log .rc-git-tagpill { max-width:170px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex-shrink:0; display:inline-block; }",
      ".rc-git-filter { display:flex; flex-direction:column; gap:7px; padding:10px 12px; border-bottom:1px solid var(--dsw-alias-border-l2); }",
      ".rc-git-frow { display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 1fr); gap:7px; align-items:center; min-width:0; }",
      ".rc-git-frow .rc-git-input { min-width:0; width:100%; }",
      ".rc-git-tree-group { padding:4px 12px; font-size:11px; color:var(--dsw-alias-label-tertiary); font-weight:600; }",
      ".rc-git-row-label { display:flex; align-items:center; gap:6px; min-width:0; flex:1; overflow:hidden; }",
      ".rc-git-row-name { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }",
      ".rc-git-row-right { display:flex; align-items:center; gap:4px; flex-shrink:0; }",
      ".rc-git-cur-dot { font-size:9px; color:var(--dsw-alias-state-success-primary); flex-shrink:0; }",
      ".rc-git-tree-row:hover .rc-git-ab-inline { display:none; }",
      "/* ===== Full-width immersive layout & visual polish (overrides above) ===== */",
      ".rc-root { background:radial-gradient(1200px 480px at 8% -10%, color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent), transparent 62%), radial-gradient(900px 380px at 100% 0%, color-mix(in srgb, var(--dsw-alias-state-success-primary) 8%, transparent), transparent 58%), var(--dsw-alias-bg-base); }",
      ".rc-header { position:relative; padding:20px clamp(20px, 2.8vw, 40px) 16px; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)) 82%, var(--dsw-alias-brand-primary) 6%), color-mix(in srgb, var(--dsw-alias-bg-base) 92%, var(--dsw-alias-brand-primary) 4%)); border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 85%, transparent); box-shadow:0 18px 40px -32px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 60%, transparent); }",
      ".rc-hero { gap:18px; }",
      ".rc-logo { width:46px; height:46px; border-radius:14px; border:1px solid color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 28%, transparent); background:linear-gradient(135deg, var(--dsw-alias-brand-primary) 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 62%, var(--dsw-alias-state-success-primary)) 100%); box-shadow:0 12px 26px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent), inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 32%, transparent); }",
      ".rc-title { font-size:21px; letter-spacing:.4px; }",
      ".rc-subtitle { margin-top:7px; gap:9px; }",
      ".rc-tabs { display:flex; gap:5px; width:fit-content; max-width:100%; margin-top:16px; padding:5px; overflow-x:auto; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 78%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))); border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 80%, transparent); border-radius:13px; box-shadow:inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 35%, transparent), 0 2px 8px -4px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 35%, transparent); }",
      ".rc-tab { padding:8px 15px 9px; border:1px solid transparent; border-radius:9px; font-weight:550; white-space:nowrap; }",
      ".rc-tab:hover { background:color-mix(in srgb, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)) 65%, transparent); }",
      ".rc-tab-active { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l2)); border-bottom-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l2)); color:var(--dsw-alias-brand-primary); font-weight:650; box-shadow:0 5px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.16)) 16%, transparent); }",
      ".rc-body { padding:24px clamp(18px, 2.8vw, 44px) 52px; }",
      ".rc-wrap { width:100%; max-width:none; margin:0; }",
      ".rc-tasks-grid { display:grid; grid-template-columns:minmax(310px, 390px) minmax(0, 1fr); gap:18px; align-items:start; width:100%; }",
      ".rc-task-history-scroll { max-height:none; overflow-y:auto; padding-right:2px; }",
      "@media (max-width: 1100px) { .rc-tasks-grid { grid-template-columns:minmax(260px, 330px) minmax(0, 1fr); gap:14px; } }",
      "@media (max-width: 780px) { .rc-tasks-grid { grid-template-columns:1fr; } .rc-body { padding:16px 12px 36px; } .rc-header { padding:16px 14px 12px; } }",
      ".rc-card { position:relative; border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 86%, transparent); border-radius:18px; padding:22px 24px; margin-bottom:18px; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 3%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1))), var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)) 42%); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 7%, transparent), 0 18px 42px -32px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 55%, transparent); transition:border-color .2s ease, box-shadow .2s ease; }",
      ".rc-card:hover { border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, var(--dsw-alias-border-l2)); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 8%, transparent), 0 24px 50px -32px color-mix(in srgb, var(--dsw-alias-brand-primary) 38%, transparent); }",
      ".rc-card-head { margin-bottom:18px; padding-bottom:14px; border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 62%, transparent); }",
      ".rc-card-title { font-size:15px; letter-spacing:.2px; gap:11px; }",
      ".rc-icon-box { width:32px; height:32px; border-radius:10px; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); box-shadow:inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 38%, transparent); }",
      ".rc-step { width:28px; height:28px; border-radius:9px; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent); background:linear-gradient(140deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 92%, var(--dsw-alias-label-primary-foreground)), color-mix(in srgb, var(--dsw-alias-brand-primary) 72%, var(--dsw-alias-state-success-primary))); color:var(--dsw-alias-label-primary-foreground); box-shadow:0 6px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent); }",
      ".rc-grid2 { gap:16px; }",
      ".rc-grid-fields { grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:14px; }",
      ".rc-field-card { border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 62%, transparent); border-radius:12px; padding:12px 14px 13px; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-bg-layer-2) 88%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), var(--dsw-alias-bg-layer-2)); box-shadow:inset 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",
      ".rc-field-card:hover { border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l2)); }",
      ".rc-field-card:focus-within { border-color:var(--dsw-alias-brand-primary); background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); box-shadow:0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent); }",
      ".rc-input, .rc-select { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); border-radius:10px; padding:10px 12px; box-shadow:inset 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 6%, transparent); }",
      ".rc-label { font-weight:550; }",
      ".rc-btn { border-radius:10px; background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-2)); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 8%, transparent); }",
      ".rc-btn:hover:not(:disabled) { box-shadow:0 5px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 50%, transparent); }",
      ".rc-btn-primary { border-radius:11px; padding:10px 22px; background:linear-gradient(135deg, var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)) 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 74%, var(--dsw-alias-state-success-primary)) 100%); box-shadow:0 8px 22px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 72%, transparent), inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 26%, transparent); }",
      ".rc-btn-primary:hover:not(:disabled) { filter:brightness(1.07) saturate(1.04); box-shadow:0 12px 28px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 78%, transparent); }",
      ".rc-seg { padding:4px; border-radius:11px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 82%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))); }",
      ".rc-seg-active { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); box-shadow:0 4px 10px -6px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 35%, transparent); }",
      ".rc-chip { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-2)); border-color:var(--dsw-alias-border-l2); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 6%, transparent); }",
      ".rc-chip-on { background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent); }",
      ".rc-task-item { padding:13px 14px; margin-bottom:8px; border:1px solid transparent; border-radius:12px; background:linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-bg-layer-2) 56%, transparent), transparent 155%); }",
      ".rc-task-item:hover { background:color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 86%, var(--dsw-alias-bg-base)); border-color:color-mix(in srgb, var(--dsw-alias-border-l2) 75%, transparent); }",
      ".rc-task-on { background:linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 36%, transparent); box-shadow:inset 3px 0 0 var(--dsw-alias-brand-primary), 0 8px 18px -16px color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent); }",
      ".rc-term-body { height:clamp(360px, 48vh, 660px); border-radius:12px; border-color:color-mix(in srgb, var(--dsw-alias-border-l2) 82%, transparent); background:color-mix(in srgb, var(--dsw-alias-bg-base) 70%, var(--dsw-alias-bg-layer-2)); box-shadow:inset 0 2px 10px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 10%, transparent), 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 40%, transparent); line-height:1.65; }",
      ".rc-banner { border-radius:13px; box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",
      ".rc-switch { width:36px; height:20px; }",
      ".rc-switch-knob { width:15px; height:15px; top:2.5px; left:2.5px; }",
      ".rc-switch-on .rc-switch-knob { transform:translateX(16px); }",
      ".rc-git-shell { height:auto; flex:1; min-height:0; }",
      ".rc-stats { display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px; margin-bottom:18px; }",
      ".rc-stat { position:relative; overflow:hidden; display:flex; align-items:flex-start; gap:13px; min-width:0; padding:17px 18px; border-radius:16px; border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 84%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)) 95%, var(--dsw-alias-brand-primary) 5%), var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 7%, transparent), 0 16px 36px -30px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 55%, transparent); transition:transform .18s ease, border-color .18s ease, box-shadow .18s ease; }",
      ".rc-stat::after { content:\"\"; position:absolute; right:-34px; top:-46px; width:130px; height:130px; border-radius:50%; background:radial-gradient(circle, color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent), transparent 68%); pointer-events:none; }",
      ".rc-stat:hover { transform:translateY(-2px); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l2)); box-shadow:0 2px 4px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 8%, transparent), 0 22px 42px -28px color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent); }",
      ".rc-stat-click { cursor:pointer; }",
      ".rc-stat-icon { width:42px; height:42px; border-radius:13px; display:flex; align-items:center; justify-content:center; flex-shrink:0; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--dsw-alias-brand-primary); box-shadow:inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 42%, transparent), 0 6px 14px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 65%, transparent); }",
      ".rc-stat-tone-ok { border-color:color-mix(in srgb, var(--dsw-alias-state-success-primary) 20%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-state-success-primary) 22%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-state-success-primary) 9%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--dsw-alias-state-success-primary); }",
      ".rc-stat-tone-warn { border-color:color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 22%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 24%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 9%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary))); }",
      ".rc-stat-body { min-width:0; flex:1; }",
      ".rc-stat-label { font-size:11.5px; font-weight:600; color:var(--dsw-alias-label-secondary); letter-spacing:.3px; }",
      ".rc-stat-value { margin-top:5px; font-size:17px; font-weight:720; line-height:1.25; color:var(--dsw-alias-label-primary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }",
      ".rc-stat-hint { margin-top:5px; font-size:11px; color:var(--dsw-alias-label-tertiary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }",
      ".rc-tasks-grid { grid-template-columns:minmax(0, 1fr) minmax(0, 1fr) !important; }",
      "@media (max-width:1100px) { .rc-tasks-grid { grid-template-columns:1fr !important; } }",
      "@media (max-width: 780px) { .rc-stats { grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:10px; } .rc-stat { padding:14px; } }",
      "/* ===== Richer color palette & accents ===== */",
      ".rc-root { --rc-hue-violet:#7c5cf0; --rc-hue-blue:#2f7fd6; --rc-hue-amber:#d98a1f; --rc-hue-pink:#d64f8e; --rc-hue-cyan:#0e9bb5; }",
      ".rc-header { background:linear-gradient(115deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base)) 0%, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 9%, var(--dsw-alias-bg-base)) 34%, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 8%, var(--dsw-alias-bg-base)) 62%, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 7%, var(--dsw-alias-bg-base)) 100%); }",
      ".rc-header::after { content:\"\"; position:absolute; left:0; right:0; bottom:0; height:2px; background:linear-gradient(90deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0), var(--rc-hue-blue, #2f7fd6), var(--rc-hue-amber, #d98a1f), var(--rc-hue-pink, #d64f8e), var(--dsw-alias-brand-primary)); background-size:200% 100%; animation:rc-rainbow 14s linear infinite; opacity:.55; }",
      "@keyframes rc-rainbow { 0% { background-position:0% 50%; } 100% { background-position:200% 50%; } }",
      ".rc-root { background:radial-gradient(1200px 480px at 6% -12%, color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent), transparent 60%), radial-gradient(1000px 420px at 90% -6%, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 11%, transparent), transparent 58%), radial-gradient(900px 420px at 55% 110%, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 8%, transparent), transparent 60%), var(--dsw-alias-bg-base); }",
      ".rc-tab:nth-child(2):hover, .rc-tab:nth-child(2).rc-tab-active { color:var(--rc-hue-violet, #7c5cf0); }",
      ".rc-tab:nth-child(2).rc-tab-active { border-bottom-color:var(--rc-hue-violet, #7c5cf0); border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 30%, var(--dsw-alias-border-l2)); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 55%, transparent); }",
      ".rc-tab:nth-child(3):hover, .rc-tab:nth-child(3).rc-tab-active { color:var(--rc-hue-blue, #2f7fd6); }",
      ".rc-tab:nth-child(3).rc-tab-active { border-bottom-color:var(--rc-hue-blue, #2f7fd6); border-color:color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 30%, var(--dsw-alias-border-l2)); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 55%, transparent); }",
      ".rc-tab:nth-child(4):hover, .rc-tab:nth-child(4).rc-tab-active { color:var(--rc-hue-amber, #d98a1f); }",
      ".rc-tab:nth-child(4).rc-tab-active { border-bottom-color:var(--rc-hue-amber, #d98a1f); border-color:color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 32%, var(--dsw-alias-border-l2)); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 55%, transparent); }",
      ".rc-wrap .rc-card:nth-of-type(2) .rc-step { background:linear-gradient(140deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 88%, var(--dsw-alias-label-primary-foreground)), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 62%, var(--rc-hue-pink, #d64f8e))); }",
      ".rc-stat:nth-child(2) .rc-stat-icon { background:linear-gradient(145deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 24%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 10%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--rc-hue-violet, #7c5cf0); border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 22%, transparent); }",
      ".rc-stat:nth-child(3) .rc-stat-icon { background:linear-gradient(145deg, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 24%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 10%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--rc-hue-blue, #2f7fd6); border-color:color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 22%, transparent); }",
      ".rc-stat:nth-child(4) .rc-stat-icon { background:linear-gradient(145deg, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 26%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 11%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--rc-hue-amber, #d98a1f); border-color:color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 24%, transparent); }",
      ".rc-stat::after { background:radial-gradient(circle, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 16%, transparent), transparent 68%); }",
      ".rc-stat:nth-child(3)::after { background:radial-gradient(circle, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 15%, transparent), transparent 68%); }",
      ".rc-stat:nth-child(4)::after { background:radial-gradient(circle, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 14%, transparent), transparent 68%); }",
      ".rc-banner-ok { box-shadow:inset 3px 0 0 var(--dsw-alias-state-success-primary), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",
      ".rc-banner-err { box-shadow:inset 3px 0 0 var(--dsw-alias-state-error-primary), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",
      ".rc-banner-warn { box-shadow:inset 3px 0 0 var(--dsw-alias-state-warn-primary, var(--rc-hue-amber, #d98a1f)), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",
      ".rc-progress-bar { background:linear-gradient(90deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0), var(--rc-hue-blue, #2f7fd6)); }",
      ".rc-switch-on { background:linear-gradient(135deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0)); }",
      ".rc-btn-primary { background:linear-gradient(135deg, var(--dsw-alias-brand-primary) 0%, var(--rc-hue-violet, #7c5cf0) 100%); }",
      ".rc-chip-on { border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 55%, transparent); color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 78%, var(--dsw-alias-label-primary)); }",
      ".rc-chip-on .rc-chip-check { background:linear-gradient(135deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0)); border-color:transparent; }",
      ".rc-task-on { background:linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 8%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); }",
      ".rc-term-body { background:linear-gradient(180deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 5%, var(--dsw-alias-bg-base)), color-mix(in srgb, var(--dsw-alias-bg-base) 72%, var(--dsw-alias-bg-layer-2)) 40px); box-shadow:inset 0 2px 12px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 12%, transparent), inset 0 1px 0 color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 22%, transparent); }",
      ".rc-git-main > .rc-git-col:nth-child(1) .rc-git-col-head { background:linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent), transparent 70%); }",
      ".rc-git-main > .rc-git-col:nth-child(2) .rc-git-col-head { background:linear-gradient(90deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 10%, transparent), transparent 70%); }",
      ".rc-git-main > .rc-git-col:nth-child(3) .rc-git-col-head { background:linear-gradient(90deg, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 10%, transparent), transparent 70%); }",
      ".rc-git-toolbar { background:linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 5%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); }",
      ".rc-field-card:focus-within { border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 60%, var(--dsw-alias-brand-primary)); box-shadow:0 0 0 3px color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 14%, transparent); }",
      ".rc-input:focus, .rc-select:focus { border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 55%, var(--dsw-alias-brand-primary)); box-shadow:0 0 0 3px color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 15%, transparent); }",
      "@media (prefers-reduced-motion: reduce) { .rc-header::after { animation:none; } }",
          ".rc-lang-seg { position:relative; display:inline-flex; align-items:center; padding:3px; border-radius:999px; background:color-mix(in srgb, var(--dsw-alias-label-primary) 9%, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); }",
      ".rc-lang-thumb { position:absolute; left:3px; top:3px; bottom:3px; width:calc(50% - 3px); border-radius:999px; background:linear-gradient(135deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0)); transition:transform .22s ease; box-shadow:0 2px 10px color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent); }",
      ".rc-lang-thumb-en { transform:translateX(100%); }",
      ".rc-lang-opt { position:relative; z-index:1; border:none; background:transparent; padding:5px 16px; border-radius:999px; font-size:12px; font-weight:650; color:var(--dsw-alias-label-secondary); cursor:pointer; transition:color .18s ease; }",
      ".rc-lang-opt:hover { color:var(--dsw-alias-label-primary); }",
      ".rc-lang-opt-on { color:#fff !important; text-shadow:0 1px 2px rgba(0,0,0,.25); }",
      /* selected-state visibility & effects for all selectable controls */
      ".rc-tab-active { transform:translateY(-1px); }",
      ".rc-tab-active, .rc-git-tree-row-on, .rc-pill-on, .rc-chip-on, .rc-seg-on { color:var(--dsw-alias-label-primary) !important; font-weight:700; }",
      ".rc-tab-active::after { content:\"\"; position:absolute; left:16px; right:16px; bottom:4px; height:3px; border-radius:3px; background:linear-gradient(90deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0), var(--rc-hue-blue, #2f7fd6)); }",
      ".rc-git-tree-row-on { box-shadow:0 0 0 1px color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent), 0 3px 10px -6px color-mix(in srgb, var(--dsw-alias-brand-primary) 60%, transparent); transform:translateX(1px); }",
      ".rc-switch-on { box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent); }",
      ".rc-btn:active:not(:disabled) { transform:scale(.96); }",
      ".rc-btn { transition:transform .12s ease, box-shadow .15s ease, background .15s ease; }",
      ".rc-tab, .rc-git-tree-row, .rc-switch { transition:transform .15s ease, box-shadow .18s ease, background .18s ease, color .15s ease; }",
    ].join("\n");

    const T = {
      ok: "var(--dsw-alias-state-success-primary)",
      okBg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-state-success-primary) 26%, transparent), color-mix(in srgb, var(--dsw-alias-state-success-primary) 9%, var(--dsw-alias-bg-base)))",
      err: "var(--dsw-alias-state-error-primary)",
      errBg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent), color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, var(--dsw-alias-bg-base)))",
      warn: "var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-primary, var(--dsw-alias-label-primary)))",
      warnBg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 26%, transparent), color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 9%, var(--dsw-alias-bg-base)))",
      brand: "var(--dsw-alias-brand-primary)",
      brandBg: "linear-gradient(135deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 20%, transparent), color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-base)))",
      mutedBg: "var(--dsw-alias-bg-layer-2)",
      sub: "var(--dsw-alias-label-secondary)",
      dim: "var(--dsw-alias-label-tertiary)",
      text: "var(--dsw-alias-label-primary)",
      border: "var(--dsw-alias-border-l2)",
      card: "var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1))",
    };

    function Icon({ name, size = 16, strokeWidth = 1.8 }) {
      const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, style: { display: "block", flexShrink: 0 } };
      const P = {
        rocket: h("g", null, h("path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" }), h("path", { d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" }), h("path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" }), h("path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" })),
        branch: h("g", null, h("line", { x1: 6, y1: 3, x2: 6, y2: 15 }), h("circle", { cx: 18, cy: 6, r: 3 }), h("circle", { cx: 6, cy: 18, r: 3 }), h("path", { d: "M18 9a9 9 0 0 1-9 9" })),
        settings: h("g", null, h("circle", { cx: 12, cy: 12, r: 3 }), h("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" })),
        terminal: h("g", null, h("polyline", { points: "4 17 10 11 4 5" }), h("line", { x1: 12, y1: 19, x2: 20, y2: 19 })),
        folder: h("g", null, h("path", { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" })),
        search: h("g", null, h("circle", { cx: 11, cy: 11, r: 8 }), h("line", { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })),
        refresh: h("g", null, h("polyline", { points: "23 4 23 10 17 10" }), h("polyline", { points: "1 20 1 14 7 14" }), h("path", { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" })),
        chevron: h("polyline", { points: "6 9 12 15 18 9" }),
        check: h("polyline", { points: "20 6 9 17 4 12" }),
        alert: h("g", null, h("path", { d: "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }), h("line", { x1: 12, y1: 9, x2: 12, y2: 13 }), h("line", { x1: 12, y1: 17, x2: 12.01, y2: 17 })),
        x: h("g", null, h("line", { x1: 18, y1: 6, x2: 6, y2: 18 }), h("line", { x1: 6, y1: 6, x2: 18, y2: 18 })),
        server: h("g", null, h("rect", { x: 2, y: 2, width: 20, height: 8, rx: 2, ry: 2 }), h("rect", { x: 2, y: 14, width: 20, height: 8, rx: 2, ry: 2 }), h("line", { x1: 6, y1: 6, x2: 6.01, y2: 6 }), h("line", { x1: 6, y1: 18, x2: 6.01, y2: 18 })),
        package: h("g", null, h("path", { d: "M16.5 9.4 7.55 4.24" }), h("path", { d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" }), h("polyline", { points: "3.27 6.96 12 12.01 20.73 6.96" }), h("line", { x1: 12, y1: 22.08, x2: 12, y2: 12 })),
        star: h("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }),
        shield: h("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }),
        copy: h("g", null, h("rect", { x: 9, y: 9, width: 13, height: 13, rx: 2, ry: 2 }), h("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })),
        clock: h("g", null, h("circle", { cx: 12, cy: 12, r: 10 }), h("polyline", { points: "12 6 12 12 16 14" })),
        stop: h("rect", { x: 6, y: 6, width: 12, height: 12, rx: 2 }),
        layers: h("g", null, h("polygon", { points: "12 2 2 7 12 12 22 7 12 2" }), h("polyline", { points: "2 17 12 22 22 17" }), h("polyline", { points: "2 12 12 17 22 12" })),
        download: h("g", null, h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), h("polyline", { points: "7 10 12 15 17 10" }), h("line", { x1: 12, y1: 15, x2: 12, y2: 3 })),
        trash: h("g", null, h("polyline", { points: "3 6 5 6 21 6" }), h("path", { d: "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" }), h("path", { d: "M10 11v6M14 11v6" }), h("path", { d: "M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" })),
      };
      return h("svg", common, P[name] || P.package);
    }

    function policyStyle(label) {
      const s = label || "";
      if (s.includes(tRc("生产"))) return { background: T.brandBg, color: T.brand };
      if (s.includes(tRc("归档"))) return { background: T.mutedBg, color: T.dim };
      if (s.includes(tRc("独立"))) return { background: T.warnBg, color: T.warn };
      return { background: T.okBg, color: T.ok };
    }
    function statusMeta(st) {
      if (st === "success") return { text: tRc("成功"), bg: T.okBg, color: T.ok, dot: T.ok, pulse: false, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-success-primary) 55%, transparent)" };
      if (st === "failed") return { text: tRc("失败"), bg: T.errBg, color: T.err, dot: T.err, pulse: false, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-error-primary) 55%, transparent)" };
      if (st === "cancelled") return { text: tRc("已取消"), bg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-label-tertiary) 18%, transparent), color-mix(in srgb, var(--dsw-alias-label-tertiary) 6%, var(--dsw-alias-bg-base)))", color: T.sub, dot: T.dim, pulse: false };
      if (st === "cancel_requested") return { text: tRc("取消中"), bg: T.warnBg, color: T.warn, dot: T.warn, pulse: true, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 50%, transparent)" };
      return { text: st === "queued" ? tRc("排队中") : tRc("构建中"), bg: T.brandBg, color: T.brand, dot: T.brand, pulse: true, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent)" };
    }
    function fmtSize(n) {
      if (!n) return "0 B";
      if (n >= 1024 * 1024) return (n / 1024 / 1024).toFixed(1) + " MB";
      if (n >= 1024) return (n / 1024).toFixed(1) + " KB";
      return n + " B";
    }
    function camelize(k) { return k.replace(/_([a-z])/g, (_, c) => c.toUpperCase()); }

    async function callApi(path, body, timeoutMs = 180000) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      try {
        const res = await fetch(API_BASE + path, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-requested-with": "release-center" },
          credentials: "same-origin",
          signal: ctrl.signal,
          body: JSON.stringify(body || {}),
        });
        const data = await res.json().catch(() => ({ ok: false, error: tRc("响应解析失败 HTTP ") + res.status }));
        if (!res.ok || data.ok === false) {
          const err = new Error(typeof data.error === "string" ? data.error : JSON.stringify(data.error || ("HTTP " + res.status)));
          err.status = res.status;
          throw err;
        }
        return data.data;
      } catch (e) {
        if (e && e.name === "AbortError") throw new Error(tRc("请求超时（超过 ") + Math.round(timeoutMs / 1000) + tRc(" 秒），请稍后重试或检查服务状态"));
        throw e;
      } finally { clearTimeout(timer); }
    }
    async function runTool(tool, args, timeoutMs) {
      return callApi("/execute", { tool, args: args || {} }, timeoutMs);
    }

    async function copyText(text) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (_) {}
      return false;
    }

    function Switch({ checked, onChange }) {
      return h("button", { type: "button", className: "rc-switch" + (checked ? " rc-switch-on" : ""), onClick: (e) => { if (e && e.stopPropagation) e.stopPropagation(); onChange(!checked); }, "aria-pressed": checked },
        h("span", { className: "rc-switch-knob" }));
    }

    function BranchPicker({ value, onChange, branches, placeholder, onRefresh, loading }) {
      const [open, setOpen] = useState(false);
      const [q, setQ] = useState("");
      const wrapRef = useRef(null);
      useEffect(() => {
        if (!open) return;
        function onDoc(e) {
          if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
        }
        document.addEventListener("mousedown", onDoc);
        return () => document.removeEventListener("mousedown", onDoc);
      }, [open]);

      const list = branches || [];
      const filtered = useMemo(() => {
        const kw = q.trim().toLowerCase();
        const ordered = [...list].sort((a, b) => {
          const aA = (a.branch || "").startsWith("archive/") ? 1 : 0;
          const bA = (b.branch || "").startsWith("archive/") ? 1 : 0;
          return aA - bA;
        });
        if (!kw) return ordered;
        return ordered.filter(b => (b.branch || "").toLowerCase().includes(kw) || (b.policy_label || "").toLowerCase().includes(kw));
      }, [list, q]);

      const exactMatch = list.some(b => b.branch === value);
      return h("div", { ref: wrapRef, style: { position: "relative" } },
        h("div", { style: { display: "flex", gap: 6 } },
          h("button", {
            type: "button",
            onClick: () => { setOpen(o => !o); setQ(""); },
            className: "rc-input",
            style: { textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", minHeight: 40 },
          },
            h("span", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0, overflow: "hidden" } },
              h(Icon, { name: "branch", size: 14 }),
              h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontWeight: value ? 600 : 400, color: value ? "var(--dsw-alias-label-primary)" : "var(--dsw-alias-label-tertiary)" } }, value || placeholder || tRc("选择分支"))
            ),
            h("span", { style: { color: "var(--dsw-alias-label-secondary)" } }, h(Icon, { name: "chevron", size: 14 }))
          ),
          onRefresh && h("button", { type: "button", className: "rc-btn", title: tRc("重新拉取远程分支列表"), onClick: onRefresh, disabled: loading, style: { padding: "0 10px" } },
            h("span", { className: loading ? "rc-spin" : "", style: { display: "inline-flex" } }, h(Icon, { name: "refresh", size: 14 })))
        ),
        open && h("div", { className: "rc-branch-pop" },
          h("div", { className: "rc-branch-head" },
            h("div", { style: { position: "relative" } },
              h("input", { autoFocus: true, className: "rc-input", style: { paddingLeft: 32, paddingTop: 7, paddingBottom: 7 }, placeholder: tRc("搜索分支名称（或输入新分支名回车）"), value: q, onChange: e => setQ(e.target.value), onKeyDown: e => {
                if (e.key === "Enter" && q.trim()) { onChange(q.trim()); setOpen(false); }
                if (e.key === "Escape") setOpen(false);
              } }),
              h("span", { style: { position: "absolute", left: 10, top: 10, color: "var(--dsw-alias-label-tertiary)" } }, h(Icon, { name: "search", size: 14 }))
            )
          ),
          h("div", { className: "rc-scroll rc-branch-list" },
            filtered.length === 0 && h("div", { style: { padding: "12px 10px", fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, list.length ? tRc("无匹配分支（可回车使用输入的分支名）") : tRc("正在加载分支列表…（也可直接输入分支名后按 Enter）")),
            filtered.map(b => {
              const isArchive = (b.branch || "").startsWith("archive/");
              return h("div", {
                key: b.branch,
                className: "rc-branch-item" + (b.branch === value ? " rc-branch-item-on" : ""),
                onClick: () => { onChange(b.branch); setOpen(false); },
              },
                h("div", { style: { display: "flex", alignItems: "center", gap: 9, minWidth: 0, flex: 1 } },
                  h("span", { className: "rc-branch-lead" + (b.branch === value ? " rc-branch-lead-on" : "") }, h(Icon, { name: b.branch === value ? "check" : "branch", size: 12, strokeWidth: b.branch === value ? 3 : 1.8 })),
                  h("div", { style: { minWidth: 0, flex: 1 } },
                    h("div", { style: { fontSize: 12.5, fontWeight: b.branch === value ? 650 : 500, color: isArchive && b.branch !== value ? "var(--dsw-alias-label-secondary)" : "var(--dsw-alias-label-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, b.branch),
                    b.sha && h("div", { style: { fontSize: 10.5, color: "var(--dsw-alias-label-secondary)", marginTop: 2, fontFamily: "monospace", opacity: 0.85 } }, String(b.sha).slice(0, 8))
                  )
                ),
                h("span", { className: "rc-pill", style: { ...policyStyle(b.policy_label), fontSize: 10.5, padding: "1px 8px" } }, b.policy_label || tRc("分支"))
              );
            }),
            q.trim() && !exactMatch && h("div", { className: "rc-branch-item", onClick: () => { onChange(q.trim()); setOpen(false); }, style: { borderTop: "1px solid var(--dsw-alias-border-l2)", marginTop: 4 } },
              h("span", { style: { fontSize: 12.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, color: T.brand } }, h(Icon, { name: "branch", size: 13 }), tRc("使用分支名：") + q.trim())
            )
          )
        )
      );
    }

    const CONFIG_GROUPS = [
      { title: tRc("路径与目录"), icon: "folder", fields: [
        { key: "workspace_dir", label: tRc("默认工作区目录"), placeholder: tRc("如 D:/workspace/demo（留空走干净 worktree 打包）") },
        { key: "data_dir", label: tRc("数据与产物存放根目录"), placeholder: tRc("默认 ~/.release-center-plugin/data") },
        { key: "default_branch", label: tRc("默认打包分支（可在工作台一键选择）"), placeholder: tRc("如 feat-integration-test") },
        { key: "port", label: tRc("内部服务端口（默认 18765）"), placeholder: "18765", type: "number" },
        { key: "backend_dir_name", label: tRc("后端子目录名"), placeholder: "data-platform-server" },
        { key: "frontend_dir_name", label: tRc("前端子目录名"), placeholder: "data-platform-ui-admin" },
      ]},
      { title: tRc("Maven / JDK 工具链"), icon: "server", fields: [
        { key: "maven_repo", label: tRc("Maven 本地仓库路径"), placeholder: tRc("如 D:/maven-repo") },
        { key: "maven_extra_args", label: tRc("Maven 额外参数"), placeholder: "-o -llr -T 4" },
        { key: "java_home", label: tRc("JDK 路径（JAVA_HOME）"), placeholder: tRc("如 D:/jdks/corretto-8") },
        { key: "maven_jvm_opts", label: tRc("Maven JVM 参数（MAVEN_OPTS）"), placeholder: tRc("如 -Xmx1536m") },
        { key: "maven_bin", label: tRc("Maven 命令或路径"), placeholder: tRc("mvn（Windows 自动用 mvn.cmd）") },
        { key: "use_maven_settings", type: "switch", label: tRc("使用内置 maven-settings.xml（私服镜像）") },
        { key: "maven_test_skip", type: "switch", label: tRc("打包时跳过测试编译与执行（-Dmaven.test.skip=true，避免残留测试文件导致打包失败）") },
      ]},
      { title: tRc("前端脚本与运行环境"), icon: "layers", fields: [
        { key: "frontend_pm", label: tRc("前端包管理器"), type: "select", options: ["auto", "pnpm", "npm"] },
        { key: "frontend_build_script", label: tRc("前端测试脚本名（留空按系统选）"), placeholder: tRc("Windows: build:win / 其他: build") },
        { key: "frontend_prod_script", label: tRc("前端生产脚本名（留空按系统选）"), placeholder: tRc("Windows: prod:win / 其他: prod") },
        { key: "pnpm_bin", label: tRc("pnpm 命令或路径"), placeholder: "pnpm" },
        { key: "npm_bin", label: tRc("npm 命令或路径"), placeholder: "npm" },
        { key: "python_bin", label: tRc("Python 解释器路径（留空自动检测）"), placeholder: tRc("python 或 python3 绝对路径") },
      ]},
      { title: tRc("网页端"), icon: "terminal", fields: [
        { key: "web_enabled", type: "switch", label: tRc("启用浏览器网页端（默认关闭；开启后可从浏览器访问内部端口网页端，保存后自动重启服务生效）") },
      ]},
    ];

    function ConfigPanel({ effective, onSaved, onDirtyChange }) {
      const initialRef = useRef(null);
      const [form, setForm] = useState({});
      const [dirtyKeys, setDirtyKeys] = useState(new Set());
      const [saving, setSaving] = useState(false);
      const [msg, setMsg] = useState("");
      const [msgType, setMsgType] = useState("ok");
      const [hint, setHint] = useState(null); // shown only right after clicking 保存配置, auto-dismisses
      useEffect(() => {
        if (!hint) return undefined;
        const timer = window.setTimeout(() => setHint(null), 5000);
        return () => window.clearTimeout(timer);
      }, [hint]);

      const buildFormFrom = useCallback((eff) => {
        const next = {};
        for (const g of CONFIG_GROUPS) for (const f of g.fields) {
          if (f.type === "switch") { next[f.key] = eff ? (eff[camelize(f.key)] !== false) : true; continue; }
          let v = eff ? eff[camelize(f.key)] : undefined;
          if (v === undefined || v === null || v === "(auto)") v = "";
          if (f.key === "maven_extra_args" && Array.isArray(v)) v = v.join(" ");
          next[f.key] = v;
        }
        return next;
      }, []);

      useEffect(() => {
        const nf = buildFormFrom(effective);
        initialRef.current = nf;
        setForm(nf);
        setDirtyKeys(new Set());
        if (onDirtyChange) onDirtyChange(false);
      }, []);

      function updateField(key, val) {
        const next = { ...form, [key]: val };
        setForm(next);
        const base = initialRef.current || {};
        const nextDirty = new Set(dirtyKeys);
        if (String(base[key] ?? "") === String(val ?? "")) nextDirty.delete(key); else nextDirty.add(key);
        setDirtyKeys(nextDirty);
        if (onDirtyChange) onDirtyChange(nextDirty.size > 0);
      }

      async function save() {
        if (dirtyKeys.has("port")) {
          const p = Number(form.port);
          if (!Number.isInteger(p) || p < 1024 || p > 65535) { setMsg(tRc("端口必须是 1024–65535 之间的整数（建议保留默认 18765）")); setMsgType("err"); return; }
        }
        setSaving(true); setMsg("");
        try {
          const values = {};
          for (const k of dirtyKeys) {
            let v = form[k];
            if (k === "port") v = Number(v);
            values[k] = v;
          }
          if (Object.keys(values).length === 0) { setMsg(tRc("没有需要保存的修改")); setMsgType("ok"); setSaving(false); return; }
          const res = await runTool("rc_config_set", { values });
          setMsg("✓ " + (res.note || tRc("配置已保存并生效")));
          setMsgType("ok");
          setHint(SAVE_HINT);
          initialRef.current = { ...form };
          setDirtyKeys(new Set());
          if (onDirtyChange) onDirtyChange(false);
          if (res && res.restart_scheduled) {
            setTimeout(() => { window.location.href = res.restart_url || "/"; }, Math.max(1200, Number(res.restart_delay_ms) || 2200));
            return;
          }
          if (onSaved) await onSaved();
        } catch (e) {
          setMsg(tRc("保存失败：") + e.message); setMsgType("err");
        } finally { setSaving(false); }
      }

      async function reload() {
        if (dirtyKeys.size > 0 && !(await uiConfirm({ title: tRc("放弃未保存修改"), message: tRc("有未保存的配置修改，确定放弃并重新读取吗？"), okText: tRc("放弃修改") }))) return;
        const nf = buildFormFrom(effective);
        initialRef.current = nf; setForm(nf); setDirtyKeys(new Set());
        if (onDirtyChange) onDirtyChange(false);
        setMsg(tRc("已重新读取当前生效配置")); setMsgType("ok");
      }

      const SAVE_HINT = tRc("所有参数保存在用户插件配置（~/.release-center-plugin/config.json），保存后 Agent 工具与本面板同时生效。工作区、Maven、前端脚本与网页端开关立即生效；端口、数据目录、仓库目录等启动参数保存后请重启本地打包服务（如正在构建，会在任务结束后由插件自动重启）。");
      return h("div", null,
        hint && h("div", { className: "rc-banner rc-banner-warn" },
          h("div", { style: { display: "flex", gap: 10, alignItems: "flex-start" } },
            h(Icon, { name: "shield", size: 17 }),
            h("div", { className: "rc-banner-warn-inner" }, hint)
          )
        ),
        CONFIG_GROUPS.map(g => h("div", { className: "rc-card", key: g.title },
          h("div", { className: "rc-card-head" },
            h("div", { className: "rc-card-title" }, h("span", { className: "rc-icon-box" }, h(Icon, { name: g.icon, size: 15 })), g.title)
          ),
          h("div", { className: "rc-grid-fields" },
            g.fields.map(f => {
              if (f.type === "switch") {
                return h("div", { className: "rc-field-card", key: f.key, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gridColumn: "1 / -1" } },
                  h("span", { style: { fontSize: 12.5, color: "var(--dsw-alias-label-primary)" } }, f.label),
                  h(Switch, { checked: form[f.key] !== false, onChange: v => updateField(f.key, v) })
                );
              }
              return h("div", { className: "rc-field-card", key: f.key },
                h("label", { className: "rc-label" }, f.label, dirtyKeys.has(f.key) ? h("span", { style: { color: "var(--dsw-alias-brand-primary)", marginLeft: 6 } }, tRc("● 已修改")) : null),
                f.type === "select"
                  ? h("select", { className: "rc-select", value: form[f.key] || "auto", onChange: e => updateField(f.key, e.target.value) }, f.options.map(o => h("option", { key: o, value: o }, o)))
                  : h("input", { className: "rc-input", type: f.type || "text", value: form[f.key] !== undefined ? form[f.key] : "", placeholder: f.placeholder || "", onChange: e => updateField(f.key, e.target.value) })
              );
            })
          )
        )),
        h("div", { className: "rc-card", style: { position: "sticky", bottom: 0, boxShadow: "0 -6px 20px color-mix(in srgb, var(--dsw-alias-bg-base) 85%, transparent)" } },
          h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" } },
            h("div", { style: { fontSize: 12.5, color: msg ? (msgType === "ok" ? T.ok : T.err) : "var(--dsw-alias-label-secondary)" } }, msg || (dirtyKeys.size ? tRc("有 ") + dirtyKeys.size + tRc(" 项参数已修改待保存") : tRc("所有配置项与已生效参数一致"))),
            h("div", { style: { display: "flex", gap: 10 } },
              h("button", { className: "rc-btn", onClick: reload }, tRc("重新读取")),
              h("button", { className: "rc-btn-primary", disabled: saving || dirtyKeys.size === 0, onClick: save }, h(Icon, { name: "check", size: 15 }), saving ? tRc("保存中…") : tRc("保存配置"))
            )
          )
        )
      );
    }

    function ProjectReposPanel({ sessionCwd } = {}) {
      const [wsInput, setWsInput] = useState(sessionCwd || "");
      const [profile, setProfile] = useState(null);
      const [repos, setRepos] = useState([]);
      const [loading, setLoading] = useState(true);
      const [saving, setSaving] = useState(false);
      const [msg, setMsg] = useState("");
      const [msgType, setMsgType] = useState("ok");

      const load = useCallback(async (ws) => {
        setLoading(true); setMsg("");
        try {
          const res = await runTool("rc_project_repos", { action: "get", workspace_dir: ws || undefined });
          setProfile(res);
          const list = Array.isArray(res.repos) ? res.repos : Object.values(res.repos || {});
          setRepos(JSON.parse(JSON.stringify(list)));
          if (!ws) setWsInput(res.workspace_dir || "");
        } catch (e) { setMsg(tRc("检索项目仓库失败：") + e.message); setMsgType("err"); }
        finally { setLoading(false); }
      }, []);
      useEffect(() => { load(sessionCwd || ""); }, [load, sessionCwd]);

      async function saveChanges() {
        setSaving(true); setMsg("");
        try {
          const res = await runTool("rc_project_repos", { action: "save", workspace_dir: wsInput, repos });
          setProfile(res); const l1 = Array.isArray(res.repos) ? res.repos : Object.values(res.repos || {}); setRepos(JSON.parse(JSON.stringify(l1)));
          setMsg("✓ " + tRc("已保存，仅对当前项目生效（切换项目自动重新检索）"));
          setMsgType("ok");
        } catch (e) { setMsg(tRc("保存失败：") + e.message); setMsgType("err"); }
        finally { setSaving(false); }
      }
      async function resetToAuto() {
        if (!(await uiConfirm({ title: tRc("恢复自动检索"), message: tRc("将清除本项目的手动修改，恢复为按工作区自动检索的仓库信息。确定吗？"), okText: tRc("恢复") }))) return;
        setSaving(true); setMsg("");
        try {
          const res = await runTool("rc_project_repos", { action: "reset", workspace_dir: wsInput });
          setProfile(res); const l2 = Array.isArray(res.repos) ? res.repos : Object.values(res.repos || {}); setRepos(JSON.parse(JSON.stringify(l2)));
          setMsg("✓ " + tRc("已恢复自动检索"));
          setMsgType("ok");
        } catch (e) { setMsg(tRc("重置失败：") + e.message); setMsgType("err"); }
        finally { setSaving(false); }
      }
      function updRepo(idx, key, val) { setRepos(repos.map((r, i) => i === idx ? { ...r, [key]: val } : r)); }

      const sourceBadge = profile ? { discovered: tRc("自动检索"), override: tRc("手动配置 · 仅当前项目"), config: tRc("全局配置") }[profile.source] || profile.source : "";
      return h("div", { className: "rc-card" },
        h("div", { className: "rc-card-head" },
          h("div", { className: "rc-card-title" },
            h("span", { className: "rc-icon-box", style: { background: "color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 14%, transparent)" } }, h(Icon, { name: "branch", size: 15 })),
            tRc("项目仓库（按当前工作区自动检索）")),
          sessionCwd && h("span", { className: "rc-pill", style: { background: "color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 16%, transparent)", color: "var(--dsw-alias-label-primary)", maxWidth: 460, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, title: sessionCwd }, tRc("已跟随会话") + " · " + sessionCwd),
          h("span", { className: "rc-pill", style: { background: "color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 12%, transparent)", color: "var(--dsw-alias-label-secondary)" } }, sourceBadge)
        ),
        h("div", { className: "rc-field-card", style: { display: "flex", gap: 10, alignItems: "center" } },
          h("input", { className: "rc-input", value: wsInput, placeholder: tRc("工作区目录（留空用默认工作区）"), onChange: e => setWsInput(e.target.value) }),
          h("button", { className: "rc-btn rc-btn-sm", disabled: loading, onClick: () => load(wsInput) }, h(Icon, { name: "refresh", size: 12 }), tRc("检索该项目"))
        ),
        loading ? h("div", { style: { padding: "14px 2px", fontSize: 12.5, color: "var(--dsw-alias-label-tertiary)" } }, tRc("检索中…"))
          : (repos.length === 0 ? h("div", { style: { padding: "14px 2px", fontSize: 12.5, color: T.warn } }, tRc("该工作区未发现带 git 远程的前后端仓库（pom.xml / package.json）"))
            : repos.map((r, idx) => h("div", { key: (r.id || "") + idx, className: "rc-field-card", style: { display: "grid", gridTemplateColumns: "110px 1fr", gap: "8px 12px", alignItems: "center" } },
              h("span", { className: "rc-pill", style: { background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent)", color: "var(--dsw-alias-brand-primary)", justifySelf: "start" } }, r.id),
              h("div", { style: { display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.4fr)", gap: "6px 10px" } },
                h("label", { className: "rc-label", style: { margin: 0 } }, tRc("子目录") + " (" + (r.dirName || "-") + ")"),
                h("input", { className: "rc-input", value: r.dirName || "", onChange: e => updRepo(idx, "dirName", e.target.value) }),
                h("label", { className: "rc-label", style: { margin: 0 } }, tRc("远程地址")),
                h("input", { className: "rc-input", value: r.url || "", placeholder: "ssh://git@…", onChange: e => updRepo(idx, "url", e.target.value) }),
                h("label", { className: "rc-label", style: { margin: 0 } }, tRc("默认分支")),
                h("input", { className: "rc-input", value: r.defaultBranch || "", onChange: e => updRepo(idx, "defaultBranch", e.target.value) })
              ),
              Array.isArray(r.modules) && r.modules.length ? h("div", { style: { gridColumn: "1 / -1", fontSize: 11.5, color: "var(--dsw-alias-label-tertiary)" } },
                tRc("Maven 模块 ") + r.modules.length + "：" + r.modules.map(m => m.id).join(", ")) : null
            ))),
        h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 12, flexWrap: "wrap" } },
          h("div", { style: { fontSize: 12.5, color: msg ? (msgType === "ok" ? T.ok : T.err) : "var(--dsw-alias-label-tertiary)" } },
            msg || tRc("修改仅对当前项目生效并按工作区记忆；切换其他项目自动重新检索。")),
          h("div", { style: { display: "flex", gap: 10 } },
            h("button", { className: "rc-btn", disabled: saving || loading, onClick: resetToAuto }, tRc("恢复自动检索")),
            h("button", { className: "rc-btn-primary", disabled: saving || loading || repos.length === 0, onClick: saveChanges }, h(Icon, { name: "check", size: 14 }), saving ? tRc("保存中…") : tRc("保存（仅当前项目）"))
          )
        )
      );
    }

    function PolicyPanel() {
      const [policy, setPolicy] = useState(null);
      const [form, setForm] = useState({ productionBranch: "", independentBranches: "", archivePrefixes: "", minimumFreeGb: "" });
      const [loading, setLoading] = useState(true);
      const [saving, setSaving] = useState(false);
      const [msg, setMsg] = useState("");
      const [msgType, setMsgType] = useState("ok");

      const load = useCallback(async () => {
        setLoading(true);
        try {
          const res = await runTool("rc_policy_get");
          const pol = res && res.policy ? res.policy : {};
          setPolicy(pol);
          setForm({
            productionBranch: pol.productionBranch || "main",
            independentBranches: Array.isArray(pol.independentBranches) ? pol.independentBranches.join(", ") : "",
            archivePrefixes: Array.isArray(pol.archivePrefixes) ? pol.archivePrefixes.join(", ") : "archive/",
            minimumFreeGb: pol.minimumFreeGb !== undefined ? String(pol.minimumFreeGb) : "15",
          });
          setMsg("");
        } catch (e) { setMsg(tRc("读取分支策略失败：") + e.message); setMsgType("err"); }
        finally { setLoading(false); }
      }, []);
      useEffect(() => { load(); }, [load]);

      async function save() {
        const payload = {};
        const pb = form.productionBranch.trim();
        if (!pb) { setMsg(tRc("生产分支不能为空")); setMsgType("err"); return; }
        payload.productionBranch = pb;
        const splitList = (s) => s.split(/[,，]/).map(x => x.trim()).filter(Boolean);
        payload.independentBranches = splitList(form.independentBranches);
        payload.archivePrefixes = splitList(form.archivePrefixes);
        const gb = Number(form.minimumFreeGb);
        if (!Number.isInteger(gb) || gb < 1) { setMsg(tRc("最低可用空间必须是不小于 1 的整数（GB）")); setMsgType("err"); return; }
        payload.minimumFreeGb = gb;
        if (!(await uiConfirm({ title: tRc("修改分支策略"), message: tRc("保存后立即生效：生产分支决定 prod 打包允许的分支；归档前缀分支禁止打包；独立分支仅允许 test 打包。确定保存吗？"), okText: tRc("保存") }))) return;
        setSaving(true); setMsg("");
        try {
          await runTool("rc_policy_set", { policy: payload });
          setMsg("✓ " + tRc("分支策略已保存并即时生效"));
          setMsgType("ok");
          await load();
        } catch (e) { setMsg(tRc("保存失败：") + e.message); setMsgType("err"); }
        finally { setSaving(false); }
      }

      const field = (key, label, placeholder, inputMode) => h("div", { className: "rc-field-card", key: key },
        h("label", { className: "rc-label" }, label),
        h("input", { className: "rc-input", value: form[key], placeholder: placeholder || "", inputMode: inputMode, onChange: e => setForm({ ...form, [key]: e.target.value }) })
      );
      return h("div", { className: "rc-card" },
        h("div", { className: "rc-card-head" },
          h("div", { className: "rc-card-title" },
            h("span", { className: "rc-icon-box", style: { background: "color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 14%, transparent)" } }, h(Icon, { name: "shield", size: 15 })),
            tRc("分支策略（branch-policy.json）")),
          h("button", { className: "rc-btn rc-btn-sm", onClick: load, disabled: loading }, h(Icon, { name: "refresh", size: 12 }), tRc("重新读取"))
        ),
        h("div", { className: "rc-grid-fields" },
          field("productionBranch", tRc("生产基线分支（prod 打包唯一允许的分支）"), tRc("如 main 或 main-dev")),
          field("independentBranches", tRc("独立功能分支（逗号分隔，仅允许 test 打包）"), tRc("如 feat/my-feature, feat/other")),
          field("archivePrefixes", tRc("归档分支前缀（逗号分隔，禁止任何打包）"), "archive/"),
          field("minimumFreeGb", tRc("数据盘最低可用空间（GB，低于禁止新构建）"), "15", "numeric")
        ),
        h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 12, flexWrap: "wrap" } },
          h("div", { style: { fontSize: 12.5, color: msg ? (msgType === "ok" ? T.ok : T.err) : "var(--dsw-alias-label-tertiary)" } },
            msg || tRc("保存后立即写入 branch-policy.json 并热更新打包服务与 Git 保护规则，无需重启。")),
          h("button", { className: "rc-btn-primary", disabled: saving || loading, onClick: save }, h(Icon, { name: "check", size: 14 }), saving ? tRc("保存中…") : tRc("保存分支策略"))
        )
      );
    }

    const GIT_LANE_COLORS = ["#4d6bfe", "#e2a03f", "#3fb950", "#d2679b", "#59b0d6", "#b083f0", "#d2694a", "#8a9aa8"];
    function buildGitRows(commits) {
      const present = new Set();
      for (const c of commits) present.add(c.hash);
      const lanes = [];
      const headCommit = commits.find(c => Array.isArray(c.refs) && c.refs.some(r => String(r).indexOf("HEAD") >= 0));
      if (headCommit) lanes.push(headCommit.hash);
      const rows = [];
      for (const commit of commits) {
        const before = lanes.slice();
        let lane = lanes.indexOf(commit.hash);
        if (lane === -1) {
          lane = lanes.indexOf(null);
          if (lane === -1) { lanes.push(null); lane = lanes.length - 1; }
        }
        const parents = Array.isArray(commit.parents) ? commit.parents : [];
        const parentLanes = [];
        if (parents.length > 0) {
          const first = lanes.indexOf(parents[0]);
          if (first !== -1 && first !== lane) { lanes[lane] = null; parentLanes.push(first); }
          else if (present.has(parents[0])) lanes[lane] = parents[0];
          else lanes[lane] = null;
        } else lanes[lane] = null;
        for (let i = 1; i < parents.length; i++) {
          const p = parents[i];
          if (!present.has(p)) continue;
          let slot = lanes.indexOf(p);
          if (slot === -1) {
            slot = lanes.indexOf(null);
            if (slot === -1) { lanes.push(p); slot = lanes.length - 1; }
            else lanes[slot] = p;
          }
          parentLanes.push(slot);
        }
        rows.push({ commit, lane, parentLanes, before, after: lanes.slice(), width: 1 });
      }
      let laneCount = 1;
      for (const r of rows) laneCount = Math.max(laneCount, r.before.length, r.after.length);
      for (const r of rows) r.width = laneCount;
      return rows;
    }

    function gitLaneSegments(row, height) {
      const middle = height / 2;
      const depth = Math.max(row.before.length, row.after.length);
      const segs = [];
      for (let lane = 0; lane < depth; lane++) {
        const above = lane < row.before.length ? row.before[lane] : null;
        const below = lane < row.after.length ? row.after[lane] : null;
        const hasTop = above !== null && above !== undefined;
        const hasBottom = below !== null && below !== undefined;
        if (!hasTop && !hasBottom) continue;
        if (hasTop === false && row.parentLanes.indexOf(lane) >= 0) continue;
        const y1 = hasTop ? 0 : middle, y2 = hasBottom ? height : middle;
        if (y1 !== y2) segs.push({ lane, y1, y2 });
      }
      return segs;
    }

    const GitGraphCell = React.memo(function GitGraphCell({ row }) {
      const height = 34, width = Math.min(Math.max(1, row.width), 7) * 14 + 8;
      const middle = height / 2;
      const x = lane => 8 + Math.min(lane, 6) * 14;
      const color = lane => GIT_LANE_COLORS[lane % GIT_LANE_COLORS.length];
      const ch = [];
      for (const seg of gitLaneSegments(row, height)) {
        ch.push(h("line", { key: "s" + seg.lane, x1: x(seg.lane), y1: seg.y1, x2: x(seg.lane), y2: seg.y2, stroke: color(seg.lane), strokeWidth: 2, strokeLinecap: "round" }));
      }
      for (const pl of row.parentLanes) {
        if (pl === row.lane) continue;
        ch.push(h("path", { key: "e" + pl, d: "M " + x(row.lane) + " " + middle + " C " + x(row.lane) + " " + height + ", " + x(pl) + " " + middle + ", " + x(pl) + " " + height, fill: "none", stroke: color(pl), strokeWidth: 2, strokeLinecap: "round" }));
      }
      ch.push(h("circle", { key: "dot", cx: x(row.lane), cy: middle, r: 3.8, fill: color(row.lane), stroke: "var(--dsw-alias-bg-base)", strokeWidth: 1.2 }));
      return h("svg", { width, height, viewBox: "0 0 " + width + " " + height, style: { display: "block", flexShrink: 0, marginLeft: 4 } }, ch);
    });

    function parseDiffLines(patch) {
      if (!patch) return [];
      const out = [];
      let oldLine = 0, newLine = 0;
      for (const raw of patch.split("\n")) {
        if (raw.startsWith("@@")) {
          const m = /@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(raw);
          if (m) { oldLine = parseInt(m[1], 10); newLine = parseInt(m[2], 10); }
          out.push({ type: "hunk", text: raw, o: "", n: "" });
        } else if (raw.startsWith("+") && !raw.startsWith("+++")) {
          out.push({ type: "add", text: raw.slice(1), o: "", n: String(newLine++) });
        } else if (raw.startsWith("-") && !raw.startsWith("---")) {
          out.push({ type: "del", text: raw.slice(1), o: String(oldLine++), n: "" });
        } else if (raw.startsWith("diff --git") || raw.startsWith("index ") || raw.startsWith("--- ") || raw.startsWith("+++ ") || raw.startsWith("new file") || raw.startsWith("deleted file") || raw.startsWith("rename ")) {
          out.push({ type: "meta", text: raw, o: "", n: "" });
        } else if (raw !== "" || out.length) {
          const t = raw.startsWith(" ") ? raw.slice(1) : raw;
          out.push({ type: "ctx", text: t, o: String(oldLine++), n: String(newLine++) });
        }
      }
      return out.slice(0, 8000);
    }

    function refBadgeStyle(ref) {
      const r = String(ref || "");
      const base = { fontSize: 10, lineHeight: "17px", padding: "0 6px", borderRadius: 5 };
      if (r.startsWith("tag:")) return { ...base, background: "color-mix(in srgb, var(--dsw-alias-state-warn-primary, #e2a03f) 22%, transparent)", color: "var(--dsw-alias-state-warn-label, var(--dsw-alias-label-primary))" };
      if (r.includes("HEAD")) return { ...base, background: "var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary))", color: "var(--dsw-alias-label-primary-foreground)" };
      return { ...base, background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base))", color: "var(--dsw-alias-brand-primary)" };
    }

    function fmtDateShort(d) {
      if (!d) return "";
      const t = String(d);
      return t.length >= 16 ? t.slice(0, 16).replace("T", " ") : t;
    }

    let _confirmSet = null;
    function uiConfirm(opts) {
      return new Promise(resolve => {
        if (typeof _confirmSet !== "function") { resolve(false); return; }
        _confirmSet({
          title: (opts && opts.title) || tRc("请确认操作"),
          message: (opts && opts.message) || "",
          okText: (opts && opts.okText) || tRc("确认"),
          altText: (opts && opts.altText) || "",
          cancelText: (opts && opts.cancelText) || tRc("取消"),
          danger: !!(opts && opts.danger),
          resolve,
        });
      });
    }
    function ConfirmHost() {
      const [st, setSt] = React.useState(null);
      _confirmSet = setSt;
      if (!st) return null;
      const finish = (ok) => { const fn = st.resolve; setSt(null); if (fn) fn(ok); };
      return h("div", { className: "rc-git-mask", style: { zIndex: 3000 }, onClick: e => { if (e.target === e.currentTarget) finish(false); } },
        h("div", { className: "rc-git-modal", style: { width: "min(470px, 92vw)", background: "var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))", border: "1px solid var(--dsw-alias-border-l2)" } },
          h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 650, color: "var(--dsw-alias-label-primary)" } },
            h(Icon, { name: st.danger ? "shield" : "branch", size: 16 }), st.title
          ),
          h("div", { style: { margin: "12px 0 18px", fontSize: 12.5, lineHeight: 1.65, whiteSpace: "pre-wrap", wordBreak: "break-word", color: "var(--dsw-alias-label-primary)" } }, st.message),
          h("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 } },
            h("button", { className: "rc-btn", onClick: () => finish(false) }, st.cancelText),
            st.altText ? h("button", { className: "rc-btn", onClick: () => { const fn = st.resolve; setSt(null); if (fn) fn("alt"); } }, st.altText) : null,
            h("button", {
              className: "rc-btn rc-btn-primary", autoFocus: true,
              style: st.danger ? { background: "var(--dsw-alias-state-error-primary)", borderColor: "transparent", color: "var(--dsw-alias-label-primary-foreground)" } : null,
              onClick: () => finish(true),
            }, st.okText)
          )
        )
      );
    }
    function GitContextMenu({ menu, onClose, actions }) {
      const ref = React.useRef(null);
      const [inCommits, setInCommits] = React.useState(null);
      React.useEffect(() => {
        if (!menu) return;
        function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) onClose(); }
        function onKey(e) { if (e.key === "Escape") onClose(); }
        function onScroll() { onClose(); }
        document.addEventListener("mousedown", onDoc);
        document.addEventListener("keydown", onKey);
        window.addEventListener("blur", onClose);
        return () => {
          document.removeEventListener("mousedown", onDoc);
          document.removeEventListener("keydown", onKey);
          window.removeEventListener("blur", onClose);
        };
      }, [menu]);
      if (!menu) return null;
      const vw = (typeof window !== "undefined" && window.innerWidth) || 1280;
      const vh = (typeof window !== "undefined" && window.innerHeight) || 800;
      const menuW = menu.kind === "branch" ? 264 : 232;
      const left = Math.max(8, Math.min(menu.x || 0, vw - menuW - 12));
      const top = Math.max(8, Math.min(menu.y || 0, vh - 430));
      return h("div", { ref, className: "rc-git-ctx", style: { left, top, width: menuW } },
        h("div", { className: "rc-git-ctx-head" },
          h(Icon, { name: menu.kind === "branch" ? "branch" : menu.kind === "tag" ? "star" : "git", size: 13 }),
          h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, menu.title)
        ),
        menu.subtitle && h("div", { className: "rc-git-ctx-sub" }, menu.subtitle),
        h("div", { className: "rc-git-ctx-list rc-scroll" },
          menu.items.map((it, idx) => {
            if (it === "-" || it.sep) return h("div", { key: "sep" + idx, className: "rc-git-ctx-sep" });
            if (it.header) return h("div", { key: "h" + idx, className: "rc-git-ctx-group" }, it.header);
            return h("button", {
              key: idx, type: "button", className: "rc-git-ctx-item" + (it.danger ? " rc-git-ctx-danger" : ""),
              disabled: !!it.disabled, title: it.hint || it.label,
              onClick: () => { onClose(); it.run(actions); },
            },
              h("span", { className: "rc-git-ctx-icon" }, it.icon ? h(Icon, { name: it.icon, size: 13 }) : h("span", { style: { width: 13, display: "inline-block" } })),
              h("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, it.label),
              it.badge ? h("span", { className: "rc-git-ctx-badge" }, it.badge) : null
            );
          })
        )
      );
    }

    function buildBranchMenuItems(kind, b, env) {
      const { curBranch, openModal, doAction, doPullBranch, doSyncBranch, showBranchCommits, setScopeMode, setSelBranch, brLocalNames = [] } = env;
      const name = b.name;
      const remotePrefix = (name.match(/^[^/]+/) || ["origin"])[0];
      const localName = kind === "remote" ? name.replace(/^[^/]+\//, "") : name;
      const remoteShort = localName;
      const isCur = kind === "local" && (b.head || name === curBranch);
      const items = [];
      items.push({ label: (kind === "local" ? tRc("本地分支：") : kind === "remote" ? tRc("远程分支：") : tRc("标签：")) + name, icon: kind === "local" ? "branch" : "star", disabled: true, run: () => {} });

      if (kind === "tag") {
        items.push({ label: tRc("查看此标签提交"), icon: "git", run: () => { setSelBranch(name); setScopeMode("branch"); } });
        items.push({ label: tRc("基于此标签新建分支…"), icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: name, checkoutNow: true, track: false }) });
        items.push({ sep: true });
        items.push({ label: tRc("删除本地标签 ") + name, icon: "x", danger: true, run: async () => { if (await uiConfirm({ title: tRc("删除本地标签"), message: tRc("确认删除本地标签 ") + name + tRc("？（不影响远程标签）"), danger: true, okText: tRc("删除") })) doAction("tagDelete", { name, confirm: true }, tRc("删除标签")); } });
        return items;
      }

      if (kind === "local") {
        const cmpRef = b.compareRef || b.upstream || ("origin/" + name);
        items.push({ label: tRc("更新合并此分支与同名远程 ") + cmpRef + (isCur ? tRc("（当前分支更新工作区）") : tRc("（不切换当前分支）")), icon: "refresh", badge: b.behind ? ("↓" + b.behind) : tRc("已最新"), run: () => doSyncBranch(name) });
        items.push({ label: tRc("推送此分支到远程 ") + cmpRef, icon: "rocket", badge: b.ahead ? ("↑" + b.ahead) : "", run: async () => {
          if (await uiConfirm({ title: tRc("推送分支到远程"), message: tRc("将本地分支 ") + name + tRc(" 推送到 ") + cmpRef + "？" + (b.ahead ? tRc("\n将推送 ") + b.ahead + tRc(" 个未推送提交。") : ""), okText: tRc("确认推送") })) doAction("push", { remote: cmpRef.split("/")[0], branch: name, setUpstream: true, confirm: true }, tRc("推送分支"));
        } });
        items.push({ label: tRc("自定义推送选项…（改目标分支名 / 安全强推）"), icon: "rocket", run: () => openModal("push", { remote: "origin", branch: name, dstBranch: name, setUpstream: true, force: false }) });
        items.push({ sep: true });
        if (!isCur) {
          items.push({ label: tRc("检出此分支（切换当前分支到 ") + name + "）", icon: "check", run: async () => {
            if (await uiConfirm({ title: tRc("检出分支"), message: tRc("切换到分支 ") + name + tRc("？\n（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）"), okText: tRc("检出") })) doAction("checkout", { branch: name }, tRc("检出分支"));
          } });
        } else {
          items.push({ label: tRc("当前已检出的分支"), icon: "check", disabled: true, run: () => {} });
        }
        items.push({ label: tRc("查看此分支相对 ") + cmpRef + tRc(" 多出的未推送提交"), icon: "git", run: () => showBranchCommits(name, cmpRef) });
        items.push({ sep: true });
        items.push({ header: tRc("合并与变基（作用于当前分支 ") + (curBranch || "") + tRc("，与「更新此分支」不同）") });
        if (!isCur) {
          items.push({ label: tRc("直接合并本地 ") + name + tRc(" 到当前分支（Merge）"), icon: "merge", run: () => openModal("merge", { branch: name, ffOnly: false, noFf: false, allowDir: false }) });
          items.push({ label: tRc("当前分支变基到此分支（Rebase onto ") + name + "）", icon: "branch", run: () => openModal("rebase", { onto: name }) });
        }
        items.push({ label: tRc("基于此分支新建分支…"), icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: name, checkoutNow: true, track: false }) });
        items.push({ label: tRc("重命名此分支…"), icon: "edit", disabled: isCur, run: () => openModal("renameBranch", { oldName: name, name: name }) });
        if (!isCur) {
          items.push({ sep: true });
          items.push({ label: tRc("删除本地分支（安全 -d）…"), icon: "x", danger: true, run: async () => {
            if (await uiConfirm({ title: tRc("删除本地分支"), message: tRc("确认删除本地分支 ") + name + tRc("（未合并的分支 git 会拒绝）？"), danger: true, okText: tRc("删除分支") })) doAction("branchDelete", { name, force: false, confirm: true }, tRc("删除分支"));
          } });
          items.push({ label: tRc("强制删除本地分支（-D）…"), icon: "x", danger: true, run: async () => {
            if (await uiConfirm({ title: tRc("强制删除分支"), message: tRc("强制删除分支 ") + name + tRc(" 可能会丢失未合并的提交！确认？"), danger: true, okText: tRc("强制删除") })) doAction("branchDelete", { name, force: true, confirm: true }, tRc("强制删除分支"));
          } });
        }
      } else {
        const localExists = brLocalNames.includes(localName);
        items.push({ label: tRc("抓取此远程分支最新提交（git fetch ") + name + "）", icon: "refresh", run: () => doPullBranch(name) });
        if (localExists) {
          items.push({ label: tRc("更新合并本地同名分支 ") + localName + tRc(" 与 ") + name + tRc("（不切换分支）"), icon: "refresh", run: () => doSyncBranch(localName) });
        }
        items.push({ label: tRc("推送当前分支到此远程分支 ") + name + "…", icon: "rocket", run: () => openModal("push", { remote: remotePrefix, branch: curBranch || "main-dev", dstBranch: remoteShort, setUpstream: false, force: false }) });
        items.push({ sep: true });
        items.push({ label: tRc("检出为本地分支并跟踪（会切换分支）…"), icon: "check", run: () => openModal("newBranch", { name: localName, startPoint: name, checkoutNow: true, track: true }) });
        items.push({ sep: true });
        items.push({ header: tRc("合并与变基到当前分支 ") + (curBranch || "") });
        items.push({ label: tRc("合并到当前分支（Merge ") + name + "）", icon: "merge", run: () => openModal("merge", { branch: name, ffOnly: false, noFf: false, allowDir: false }) });
        items.push({ label: tRc("当前分支变基到此分支（Rebase onto ") + name + "）", icon: "branch", run: () => openModal("rebase", { onto: name }) });
        if (remoteShort !== "main-dev" && remoteShort !== "master") {
          items.push({ sep: true });
          items.push({ label: tRc("删除远程分支 ") + name + "…", icon: "x", danger: true, run: async () => {
            if (await uiConfirm({ title: tRc("删除远程分支"), message: tRc("确认从远程删除分支 ") + name + tRc("？\n会执行 git push ") + remotePrefix + " --delete " + remoteShort + tRc("，协作者也会受影响！"), danger: true, okText: tRc("删除远程分支") })) doAction("deleteRemoteBranch", { remote: remotePrefix, branch: remoteShort, confirm: true }, tRc("删除远程分支"));
          } });
        } else {
          items.push({ label: tRc("删除远程分支（基线分支受保护）"), icon: "shield", disabled: true, run: () => {} });
        }
      }
      return items;
    }
    function buildCommitMenuItems(c, env) {
      const { curBranch, openModal, doAction, setScopeMode, setSelBranch } = env;
      return [
        { label: c.shortHash + " · " + String(c.subject || "").slice(0, 36) },
        { label: tRc("优选到当前分支（Cherry-pick）"), icon: "git", run: () => openModal("cherryPick", { hash: c.hash, hashes: [c.hash], fromTest: curBranch === "feat-integration-test" }) },
        { label: tRc("回退此提交（Revert，生成反向提交）"), icon: "refresh", run: () => openModal("revert", { hash: c.hash }) },
        { sep: true },
        { label: tRc("重置当前分支到此提交…"), icon: "branch", run: () => openModal("reset", { hash: c.hash, mode: "mixed" }) },
        { label: tRc("基于此提交新建分支…"), icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: c.hash, checkoutNow: true, track: false }) },
        { label: tRc("在此提交上创建标签…"), icon: "star", run: () => openModal("tag", { name: "", message: "", hash: c.hash }) },
        { sep: true },
        { label: tRc("复制提交哈希 ") + c.shortHash, icon: "edit", run: () => { try { if (navigator.clipboard) navigator.clipboard.writeText(c.hash); } catch (_) {} } },
      ];
    }

    function GitPanel({ workspaceDir, effective, setBanner }) {
      const [repoMode, setRepoMode] = useState("backend");
      const [customRepo, setCustomRepo] = useState("");
      const [customDraft, setCustomDraft] = useState("");
      const [sum, setSum] = useState(null);
      const [br, setBr] = useState({ local: [], remote: [], tags: [] });
      const [commits, setCommits] = useState([]);
      const [hasMore, setHasMore] = useState(false);
      const [loading, setLoading] = useState(false);
      const [treeFilter, setTreeFilter] = useState("");
      const [openSecs, setOpenSecs] = useState({ local: true, remote: true, tags: false });
      const [selBranch, setSelBranch] = useState("");
      const [scopeMode, setScopeMode] = useState("current");
      const [fText, setFText] = useState("");
      const [fAuthor, setFAuthor] = useState("");
      const [fSince, setFSince] = useState("");
      const [fUntil, setFUntil] = useState("");
      const [fPath, setFPath] = useState("");
      const [skip, setSkip] = useState(0);
      const [selHash, setSelHash] = useState("");
      const [detail, setDetail] = useState(null);
      const [activeFile, setActiveFile] = useState("");
      const [patch, setPatch] = useState("");
      const [fileMeta, setFileMeta] = useState({ untracked: false, staged: false });
      const [diffErr, setDiffErr] = useState("");
      const [modal, setModal] = useState(null);
      const [mForm, setMForm] = useState({});
      const [busy, setBusy] = useState("");
      const [drawerOpen, setDrawerOpen] = useState(false);
      const [stashList, setStashList] = useState([]);
      const [msg, setMsg] = useState("");
      const [amend, setAmend] = useState(false);
      const [commitPush, setCommitPush] = useState(false);
      const [selPaths, setSelPaths] = useState({});
      const [branchActionRef, setBranchActionRef] = useState(null);
      const [ctxMenu, setCtxMenu] = useState(null);
      const [incomingInfo, setIncomingInfo] = useState(null);
      function openBranchMenu(e, kind, b) {
        e.preventDefault(); e.stopPropagation();
        setBranchActionRef({ ...b, kind });
        const env = getMenuEnv();
        setCtxMenu({ kind, title: b.name, subtitle: (b.shortHash ? b.shortHash + " · " : "") + (b.subject || ""), x: e.clientX, y: e.clientY, items: buildBranchMenuItems(kind, b, env) });
      }
      function openCommitMenu(e, c) {
        e.preventDefault(); e.stopPropagation();
        setCtxMenu({ kind: "commit", title: c.shortHash, subtitle: c.subject, x: e.clientX, y: e.clientY, items: buildCommitMenuItems(c, getMenuEnv()) });
      }
      function getMenuEnv() {
        return {
          curBranch: (sum && sum.branch) || "", defaultBranch: (effective && effective.defaultBranch) || "main-dev",
          openModal, doAction, doPullBranch, doSyncBranch, showBranchCommits,
          setScopeMode, setSelBranch, brLocalNames: (br.local || []).map(x => x.name),
        };
      }
      async function computeBranchVsRemote(localBranch, remoteRef) {
        const [a, b] = await Promise.all([
          callGit("branchIncoming", { branch: localBranch, base: remoteRef }),
          callGit("branchIncoming", { branch: remoteRef, base: localBranch }),
        ]);
        return { ahead: a ? (a.count || 0) : 0, behind: b ? (b.count || 0) : 0 };
      }

      async function doPullBranch(targetBranch) {
        const curBr = (sum && sum.branch) || "";
        const raw = String(targetBranch || curBr).trim();
        const slashIdx = raw.indexOf("/");
        const looksRemote = slashIdx !== -1 && (br.remote || []).some(r => r.name === raw);
        const remoteName = looksRemote ? raw.slice(0, slashIdx) : "origin";
        const remoteShort = looksRemote ? raw.slice(slashIdx + 1) : raw;
        const localName = looksRemote ? remoteShort : raw;
        const localExists = !looksRemote || (br.local || []).some(l => l.name === remoteShort);

        if (!localExists) {
          setBusy(tRc("抓取远程分支 ") + remoteName + "/" + remoteShort);
          try {
            await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + remoteName + "/" + remoteShort });
            setBanner({ type: "ok", text: tRc("已抓取远程分支 ") + remoteName + "/" + remoteShort + tRc(" 最新提交（本地没有同名分支，未切换分支）。如需修改可右键「检出为本地分支并跟踪」。") });
            await refreshAll();
          } catch (e) {
            setBanner({ type: "err", text: tRc("抓取远程分支失败：") + e.message });
          } finally { setBusy(""); }
          return;
        }

        const remoteRef = remoteName + "/" + remoteShort;
        const isCurrent = localName === curBr;
        setBusy(tRc("更新分支 ") + localName + tRc(" 到 ") + remoteRef);
        try {
          await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + remoteName + "/" + remoteShort });
          const { ahead, behind } = await computeBranchVsRemote(localName, remoteRef);

          if (behind === 0) {
            setBanner({ type: "ok", text: tRc("分支 ") + localName + tRc(" 已是其远程对应分支 ") + remoteRef + tRc(" 的最新状态（无需更新）。") + (ahead > 0 ? (tRc("\n提示：该分支本地还有 ") + ahead + tRc(" 个提交未推送到远程（可右键「推送此分支到远程」）。")) : "") + tRc("\n当前检出分支保持为 ") + curBr });
            await refreshAll();
            return;
          }

          if (!isCurrent) {
            if (ahead === 0) {
              await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/heads/" + localName });
              setBanner({ type: "ok", text: tRc("已将分支「") + localName + tRc("」更新到远程对应分支 ") + remoteRef + tRc(" 最新（拉入 ") + behind + tRc(" 个提交）✓\n未切换分支：当前仍在 ") + curBr + tRc("，工作区文件未改动。") });
              await refreshAll();
            } else {
              const choice = await uiConfirm({
                title: tRc("分支「") + localName + tRc("」与其远程已分叉"),
                message: tRc("对比对象是该分支自身的远程对应分支（不是当前分支）：\n• 本地分支 ") + localName + tRc(" 有 ") + ahead + tRc(" 个未推送提交\n• 远程 ") + remoteRef + tRc(" 有 ") + behind + tRc(" 个新提交\n\n选择「以远程为准更新」会把本地分支 ") + localName + tRc(" 重置指向远程最新（覆盖本地未推送提交）；选择「取消」则不改动任何分支。当前分支 ") + curBr + tRc(" 始终保持不变。"),
                okText: tRc("以远程为准更新此分支"),
                cancelText: tRc("取消更新"),
                danger: true,
              });
              if (choice === true) {
                const confirm2 = await uiConfirm({
                  title: tRc("确认覆盖本地分支 ") + localName,
                  message: tRc("再次确认：本地分支 ") + localName + tRc(" 上未推送的 ") + ahead + tRc(" 个提交将不在该分支上保留（git reflog 仍可找回），覆盖为 ") + remoteRef + tRc(" 最新。确认执行？"),
                  okText: tRc("确认覆盖"), danger: true,
                });
                if (!confirm2) { setBanner({ type: "warn", text: tRc("已取消更新，分支 ") + localName + tRc(" 保持原样。") }); return; }
                await callGit("fetch", { branch: "+refs/heads/" + remoteShort + ":refs/heads/" + localName });
                setBanner({ type: "ok", text: tRc("已将本地分支 ") + localName + tRc(" 更新对齐到 ") + remoteRef + tRc("（当前分支仍为 ") + curBr + "）" });
                await refreshAll();
              } else {
                setBanner({ type: "warn", text: tRc("已取消更新：分支 ") + localName + tRc(" 与当前分支 ") + curBr + tRc(" 均未改动。") });
              }
            }
          } else {
            if (ahead === 0) {
              await callGit("pull", { remote: remoteName, branch: remoteShort, mode: "ff-only" });
              setBanner({ type: "ok", text: tRc("当前分支 ") + localName + tRc(" 已快进到其远程对应分支 ") + remoteRef + tRc(" 最新（更新 ") + behind + tRc(" 个提交）✓") });
            } else {
              const choice = await uiConfirm({
                title: tRc("当前分支 ") + localName + tRc(" 与 ") + remoteRef + tRc(" 分叉"),
                message: tRc("本地有 ") + ahead + tRc(" 个未推送提交，远程对应分支 ") + remoteRef + tRc(" 有 ") + behind + tRc(" 个新提交，无法直接快进。\n请选择合并方式（只涉及当前分支与 ") + remoteRef + "）：",
                okText: tRc("Merge 合并远程更新"), altText: tRc("Rebase 变基到远程"), cancelText: tRc("取消"),
              });
              if (!choice) { setBanner({ type: "warn", text: tRc("已取消更新，仓库保持原样。") }); return; }
              const mode = choice === "alt" ? "rebase" : "merge";
              await callGit("pull", { remote: remoteName, branch: remoteShort, mode });
              setBanner({ type: "ok", text: tRc("当前分支 ") + localName + tRc(" 已通过 ") + (mode === "merge" ? "Merge" : "Rebase") + tRc(" 更新到远程最新 ✓") });
            }
            await refreshAll();
          }
        } catch (err) {
          setBanner({ type: "err", text: tRc("更新分支「") + localName + tRc("」失败：") + String(err && err.message || err) + tRc("\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）") });
        } finally { setBusy(""); }
      }
      async function doSyncBranch(branchName) {
        const curBr = (sum && sum.branch) || "";
        const localNames = (br.local || []).map(x => x.name);
        let target = String(branchName || "").trim();
        if (!target) return;
        const looksRemote = (br.remote || []).some(r => r.name === target);
        if (looksRemote) {
          const remoteShort = target.slice(target.indexOf("/") + 1);
          if (localNames.includes(remoteShort)) target = remoteShort;
          else {
            setBusy(tRc("抓取远程分支 ") + target);
            try {
              await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + target });
              setBanner({ type: "ok", text: tRc("已抓取远程分支 ") + target + tRc(" 最新提交（本地无同名分支，未切换分支）。") });
              await refreshAll();
            } catch (e) { setBanner({ type: "err", text: tRc("抓取远程分支失败：") + e.message }); }
            finally { setBusy(""); }
            return;
          }
        }
        if (!localNames.includes(target) && target !== curBr) {
          return doPullBranch(target);
        }
        setBusy(tRc("更新合并分支 ") + target + tRc("（不切换当前分支）"));
        try {
          const r = await callGit("syncBranch", { branch: target, mode: "merge" });
          if (r && r.conflicted) setBanner({ type: "warn", text: tRc("分支 ") + target + tRc(" 与它的远程对应分支 ") + (r.remoteRef || "") + tRc(" 合并时发生冲突，已自动中止该分支合并并保持原样；当前分支 ") + curBr + tRc(" 未切换。") });
          else if (r && r.upToDate) setBanner({ type: "ok", text: tRc("分支 ") + target + tRc(" 已是最新（与 ") + (r.remoteRef || "") + tRc(" 一致）") + (r.inCurrent ? tRc("，当前分支工作区无需更新。") : tRc("；当前分支仍为 ") + curBr + "。") });
          else setBanner({ type: "ok", text: tRc("分支 ") + target + tRc(" 已与同名远程分支 ") + (r.remoteRef || "") + tRc(" 更新合并成功 ✓") + (r.inCurrent ? tRc("（当前分支工作区已更新）") : tRc("（未切换当前分支 ") + curBr + tRc("，工作区未受影响）")) });
          await refreshAll();
        } catch (err) {
          const msg = String(err && err.message || err);
          const needRestart = /unknown git action|未知 git/.test(msg) ? tRc("（提示：该操作需要重启一次 DSH 让最新后端动作生效）") : "";
          setBanner({ type: "err", text: tRc("更新合并分支 ") + target + tRc(" 失败：") + msg + needRestart });
        } finally { setBusy(""); }
      }

      async function doSyncAllBranches() {
        const ok = await uiConfirm({
          title: tRc("更新合并所有本地分支（各自同名远程分支）"),
          message: tRc("将对仓库中每个本地分支分别执行：抓取它的同名远程分支（origin/<分支名>）最新代码，并合并到该本地分支自己。\n\n• 各分支独立处理，不会互相合并\n• 不切换你当前所在分支，当前工作区未提交改动不受影响（当前分支有未提交改动时会跳过它保护现场）\n• 有冲突的分支会自动中止并跳过，其它分支继续\n\n确认开始批量更新合并？"),
          okText: tRc("开始更新合并"),
          cancelText: tRc("取消"),
        });
        if (!ok) return;
        setBusy(tRc("更新合并全部本地分支"));
        try {
          const r = await callGit("syncAllBranches", { confirm: true });
          const lines = (r.results || []).map(x => "• " + x.branch + " [" + (x.status === "merged" ? tRc("已合并") : x.status === "up-to-date" ? tRc("已最新") : x.status === "conflicted" ? tRc("合并冲突已跳过") : x.status === "dirty-skipped" ? tRc("有未提交改动已跳过") : x.status === "no-remote" ? tRc("无远程分支") : tRc("失败")) + "] " + (x.detail || ""));
          setBanner({ type: (r.failed || r.conflicted || r.skipped) ? "warn" : "ok", text: tRc("全部同名分支更新合并完成：共 ") + r.total + tRc(" 个，已合并 ") + r.merged + tRc("，已最新 ") + r.upToDate + tRc("，冲突跳过 ") + r.conflicted + tRc("，其它跳过 ") + r.skipped + tRc("，失败 ") + r.failed + "\n" + lines.join("\n") });
          await refreshAll();
        } catch (err) {
          const msg = String(err && err.message || err);
          const needRestart = /unknown git action|未知 git/.test(msg) ? tRc("（提示：该操作需要重启一次 DSH 让最新后端动作生效）") : "";
          setBanner({ type: "err", text: tRc("更新合并全部本地分支失败：") + msg + needRestart });
        } finally { setBusy(""); }
      }

      async function showBranchCommits(bName, baseRef) {
        try {
          const r = await callGit("branchIncoming", { branch: bName, base: baseRef || "HEAD" });
          setIncomingInfo(r);
        } catch (e) { setBanner({ type: "err", text: tRc("读取领先提交失败：") + e.message }); }
      }

      const baseArgs = useCallback(() => {
        if (repoMode === "custom") return { repo_path: customRepo };
        const ws = (workspaceDir || (effective && effective.workspaceDir) || "").trim();
        if (ws) return { repo_id: repoMode, workspace_dir: ws };
        const dir = repoMode === "backend" ? (effective && effective.backendDirName) || "data-platform-server" : (effective && effective.frontendDirName) || "data-platform-ui-admin";
        return { repo_path: dir };
      }, [repoMode, workspaceDir, effective, customRepo]);

      async function callGit(action, payload = {}) {
        const r = await fetch("/dsh-release-center/api/git", {
          method: "POST", headers: { "Content-Type": "application/json", "x-requested-with": "release-center" }, credentials: "same-origin",
          body: JSON.stringify({ action, payload: { ...baseArgs(), ...payload } }),
        });
        const j = await r.json();
        if (!j.ok) throw new Error(typeof j.error === "string" ? j.error : JSON.stringify(j.error));
        return j.data;
      }

      const loadGraph = useCallback(async (append = false) => {
        const nextSkip = append ? skip + 80 : 0;
        const p = { limit: 80, skip: nextSkip };
        if (scopeMode === "all") p.all_branches = true;
        else if (scopeMode === "branch" && selBranch) p.rev = selBranch;
        if (fText.trim()) p.text = fText.trim();
        if (fAuthor) p.author = fAuthor;
        if (fSince) p.since = fSince;
        if (fUntil) p.until = fUntil;
        if (fPath.trim()) p.path = fPath.trim();
        const res = await callGit("log", p);
        setCommits(prev => append ? [...prev, ...res.commits] : res.commits);
        setHasMore(!!res.hasMore);
        setSkip(nextSkip);
      }, [baseArgs, scopeMode, selBranch, fText, fAuthor, fSince, fUntil, fPath, skip]);

      const refreshAll = useCallback(async () => {
        setLoading(true);
        try {
          const [s, b] = await Promise.all([callGit("summary"), callGit("branches")]);
          setSum(s);
          const remotes = (b.remote || []).map(r => r.name);
          const localList = (b.local || []).slice();
          await Promise.all(localList.map(async lb => {
            let remoteRef = lb.upstream || ("origin/" + lb.name);
            if (!lb.upstream) {
              const found = remotes.find(r => r === "origin/" + lb.name) || remotes.find(r => r.endsWith("/" + lb.name));
              if (found) remoteRef = found;
            }
            lb.compareRef = remoteRef;
            try {
              const [lAhead, lBehind] = await Promise.all([
                callGit("branchIncoming", { branch: lb.name, base: remoteRef }),
                callGit("branchIncoming", { branch: remoteRef, base: lb.name }),
              ]);
              lb.ahead = lAhead ? (lAhead.count || 0) : 0;
              lb.behind = lBehind ? (lBehind.count || 0) : 0;
            } catch (_) { lb.ahead = 0; lb.behind = 0; }
          }));
          b.local = localList;
          setBr(b);
          if (!selBranch && s.branch) setSelBranch(s.branch);
          await loadGraph(false);
          setBranchActionRef(null);
        } catch (e) {
          setBanner({ type: "err", text: tRc("Git 读取失败：") + e.message });
        } finally { setLoading(false); }
      }, [baseArgs, scopeMode, selBranch, fText, fAuthor, fSince, fUntil, fPath, skip]);

      useEffect(() => { setCommits([]); setSelHash(""); setDetail(null); setPatch(""); setActiveFile(""); refreshAll(); }, [repoMode, customRepo]);
      useEffect(() => { const t = setTimeout(() => { loadGraph(false).catch(e => setBanner({ type: "err", text: e.message })); }, 280); return () => clearTimeout(t); }, [scopeMode, selBranch, fText, fAuthor, fSince, fUntil, fPath]);

      const authors = useMemo(() => {
        const seen = []; for (const c of commits) if (c.author && !seen.includes(c.author)) seen.push(c.author);
        return seen;
      }, [commits]);

      const graphRows = useMemo(() => buildGitRows(commits), [commits]);
      const diffLines = useMemo(() => parseDiffLines(patch), [patch]);

      async function selectCommit(c) {
        setSelHash(c.hash); setFileMeta({ untracked: false, staged: false }); setDiffErr("");
        try {
          const d = await callGit("commitDetail", { hash: c.hash });
          setDetail(d);
          if (d.files && d.files.length) {
            const fp = d.files[0].path;
            setActiveFile(fp);
            const df = await callGit("diff", { hash: c.hash, path: fp });
            setPatch(df.patch || "");
          } else { setActiveFile(""); setPatch(""); }
        } catch (e) { setDiffErr(e.message); setDetail(null); }
      }

      async function openChangeFile(f, groupType) {
        setFileMeta({ untracked: groupType === "untracked", staged: groupType === "staged" });
        setActiveFile(f.path); setDetail(null); setDiffErr("");
        try {
          const df = await callGit("diff", { path: f.path, untracked: groupType === "untracked", staged: groupType === "staged" });
          setPatch(df.patch || "");
        } catch (e) { setDiffErr(e.message); }
      }

      async function doAction(action, payload = {}, label = "", opts = {}) {
        setBusy(label || action);
        try {
          const r = await callGit(action, payload);
          if (r && r.conflicted) {
            setBanner({ type: "warn", text: (label || tRc("Git 操作")) + tRc(" 产生了合并冲突，请在「本地变更」中解决冲突后提交，或点击工具栏中止本次操作。") });
          } else if (!opts.silent) {
            setBanner({ type: "ok", text: (label || tRc("Git 操作完成")) + tRc(" 成功 ✓") + (r && r.output ? "\n" + String(r.output).slice(0, 800) : "") });
          }
          await refreshAll();
          return r;
        } catch (e) {
          const msg = String(e.message || e);
          const needRestart = /unknown git action|未知 git/.test(msg) ? tRc("（提示：新操作需要重启一次 DSH 使最新后端动作生效）") : "";
          setBanner({ type: "err", text: (label || tRc("Git 操作失败")) + "：" + msg + needRestart });
          return null;
        } finally { setBusy(""); }
      }

      function openModal(kind, init) {
        setMForm(init || {});
        if (kind === "stash") callGit("stashList").then(r => setStashList(r.stashes || [])).catch(() => {});
        setModal({ kind });
      }

      async function submitModal() {
        if (!modal) return;
        const k = modal.kind, f = mForm;
        let r = null;
        if (k === "newBranch") {
          if (!f.name || !f.name.trim()) return setBanner({ type: "warn", text: tRc("请填写分支名") });
          if (f.checkoutNow !== false) r = await doAction("checkout", { branch: f.name.trim(), create: true, startPoint: f.startPoint || "", track: !!f.track }, tRc("创建并切换分支"));
          else r = await doAction("branchCreate", { name: f.name.trim(), startPoint: f.startPoint || "" }, tRc("创建分支"));
        } else if (k === "tag") {
          if (!f.name) return setBanner({ type: "warn", text: tRc("请填写标签名") });
          r = await doAction("tagCreate", { name: f.name.trim(), message: f.message || "", hash: f.hash || "" }, tRc("创建标签"));
        } else if (k === "merge") {
          if (!f.branch) return setBanner({ type: "warn", text: tRc("请选择要合入的来源分支") });
          r = await doAction("merge", { branch: f.branch, ffOnly: !!f.ffOnly, noFf: !!f.noFf, allow_direction_override: !!f.allowDir }, tRc("合并分支"));
        } else if (k === "rebase") {
          if (!f.onto) return setBanner({ type: "warn", text: tRc("请填写变基目标分支/基点") });
          r = await doAction("rebase", { onto: f.onto.trim() }, tRc("变基 Rebase"));
        } else if (k === "renameBranch") {
          if (!f.name || !f.name.trim()) return setBanner({ type: "warn", text: tRc("请填写新的分支名称") });
          if (f.newName === f.oldName) { setModal(null); return; }
          r = await doAction("branchRename", { oldName: f.oldName || "", name: f.name.trim() }, tRc("重命名分支"));
        } else if (k === "pullBranch") {
          await doPullBranch(f.branch);
          r = true;
        } else if (k === "push") {
          if (await uiConfirm({ title: tRc("推送到远程"), message: tRc("确认推送以下分支到远程？\n远程仓库：") + (f.remote || "origin") + tRc("\n本地分支：") + (f.branch || (sum && sum.branch) || tRc("当前分支")) + tRc("\n目标远程分支：") + (f.dstBranch || f.branch || (sum && sum.branch) || ""), okText: tRc("确认推送") })) {
            const spec = (f.dstBranch && f.dstBranch !== f.branch) ? ((f.branch || "") + ":" + f.dstBranch) : (f.branch || "");
            r = await doAction("push", { remote: f.remote || "origin", branch: spec, setUpstream: !!f.setUpstream, force: !!f.force, confirm: true }, tRc("推送 Push"));
          }
        } else if (k === "pull") {
          r = await doAction("pull", { mode: f.mode || "ff-only" }, tRc("拉取 Pull"));
        } else if (k === "reset") {
          if (!f.hash) return;
          if (f.mode === "hard" && !(await uiConfirm({ title: tRc("硬重置确认"), message: tRc("硬重置 --hard 会丢弃当前未提交的工作区改动！确认继续？"), danger: true, okText: tRc("继续硬重置") }))) return;
          r = await doAction("reset", { hash: f.hash, mode: f.mode || "mixed", confirm: true }, tRc("重置 Reset"));
        } else if (k === "cherryPick") {
          const hashes = f.hashes || [f.hash];
          if (!(await uiConfirm({ title: tRc("Cherry-pick 确认"), message: tRc("确认将 ") + hashes.length + tRc(" 个提交优选到当前分支（") + (sum && sum.branch || "") + tRc("）？\n注意：请遵守团队分支合并规范。"), okText: tRc("确认优选") }))) return;
          r = await doAction("cherryPick", { hashes, confirm: true, allow_branch_rule: !!f.allowRule, from_test_branch: !!f.fromTest }, tRc("优选 Cherry-pick"));
        } else if (k === "revert") {
          if (!(await uiConfirm({ title: tRc("Revert 回退确认"), message: tRc("确认生成反向提交以回退 ") + String(f.hash).slice(0, 8) + "？", okText: tRc("确认回退") }))) return;
          r = await doAction("revert", { hash: f.hash }, tRc("回退 Revert"));
        }
        if (r || (["push", "reset", "cherryPick", "revert", "renameBranch"].includes(k) && !r)) {
          if (r || (k !== "push" && k !== "pullBranch")) setModal(null);
        }
      }

      async function doCommit() {
        const paths = Object.keys(selPaths).filter(p => selPaths[p]);
        if (!msg.trim()) { setBanner({ type: "warn", text: tRc("请填写提交说明") }); return; }
        const curBr = sum ? sum.branch : "";
        let allowRule = false;
        if (curBr === "feat-integration-test") {
          allowRule = await uiConfirm({ title: tRc("测试集成分支提交确认"), message: tRc("当前在测试集成分支 feat-integration-test（按团队分支规范禁止直接提交）。确认这是你明确要求的临时提交吗？"), danger: true, okText: tRc("确认临时提交") });
          if (!allowRule) return;
        }
        const payload = { message: msg, paths, amend, push: commitPush, allow_branch_rule: allowRule };
        if (commitPush) {
          if (!(await uiConfirm({ title: tRc("提交并推送确认"), message: tRc("确认提交后立即推送分支 ") + curBr + tRc(" 到远程？"), okText: tRc("提交并推送") }))) return;
          payload.confirm = true;
        }
        const r = await doAction("commit", payload, commitPush ? tRc("提交并推送") : tRc("提交"));
        if (r) { setMsg(""); setAmend(false); setCommitPush(false); setSelPaths({}); }
      }

      async function openChanges() {
        try { const s = await callGit("summary"); setSum(s); setSelPaths({}); } catch (e) { setBanner({ type: "err", text: e.message }); }
        setDrawerOpen(true);
      }

      const allChangeCount = sum ? (sum.changes.staged.length + sum.changes.unstaged.length + sum.changes.untracked.length + sum.changes.conflicted.length) : 0;

      function renderBranchGroup(list, kind) {
        const tf = treeFilter.trim().toLowerCase();
        const rows = list.filter(b => !tf || b.name.toLowerCase().includes(tf));
        const groups = new Map();
        for (const b of rows) {
          const parts = b.name.split("/");
          const prefix = parts.length > 1 ? parts[0] : (kind === "remote" ? "origin" : tRc("(顶层)"));
          if (!groups.has(prefix)) groups.set(prefix, []);
          groups.get(prefix).push(b);
        }
        const keys = [...groups.keys()].sort();
        const out = [];
        for (const gk of keys) {
          const items = groups.get(gk);
          if (items.length >= 4) out.push(h("div", { key: kind + gk, className: "rc-git-tree-group" }, gk + " (" + items.length + ")"));
          for (const b of items) {
            const isLocal = kind === "local";
            const activeInTree = branchActionRef && branchActionRef.kind === kind && branchActionRef.name === b.name;
            const isCur = isLocal && (b.head || b.name === (sum && sum.branch));
            out.push(h("div", {
              key: kind + b.name, className: "rc-git-tree-row" + (activeInTree ? " rc-git-tree-row-on" : ""),
              title: b.name + (b.shortHash ? " · " + b.shortHash : "") + (b.subject ? "\n" + b.subject : "") + tRc("\n单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单"),
              onClick: () => { setSelBranch(b.name); setScopeMode("branch"); setBranchActionRef({ ...b, kind }); if (kind !== "tag") doSyncBranch(b.name); },
              onContextMenu: e => openBranchMenu(e, kind, b),
            },
              h("div", { className: "rc-git-row-label" },
                h(Icon, { name: kind === "tag" ? "star" : "branch", size: 12 }),
                h("span", { className: "rc-git-row-name" }, b.name),
                isCur ? h("span", { className: "rc-git-cur-dot", title: tRc("当前检出分支") }, "●") : null
              ),
              h("div", { className: "rc-git-row-right" },
                (b.ahead || b.behind) && kind !== "tag" ? h("div", { className: "rc-git-ab rc-git-ab-inline" },
                  b.ahead ? h("span", { style: { color: "var(--dsw-alias-state-success-primary)", fontSize: 11 }, title: tRc("该分支领先远程对应分支 ") + (b.compareRef || "") + " " + b.ahead + tRc(" 个提交（未推送）") }, "↑" + b.ahead) : null,
                  b.behind ? h("button", { onClick: e => { e.stopPropagation(); doSyncBranch(b.name); }, style: { background: "none", border: "none", padding: 0, cursor: "pointer", fontSize: 11, fontWeight: 650, color: "var(--dsw-alias-state-warn-label, #d67d00)" }, title: tRc("该分支落后远程对应分支 ") + (b.compareRef || "") + " " + b.behind + tRc(" 个提交，点击直接更新此分支（不切换分支）") }, "↓" + b.behind) : null
                ) : null,
                h("div", { className: "rc-git-row-quick", onClick: e => e.stopPropagation() },
                  kind === "tag" ? null : h("button", { className: "rc-git-quick-btn", title: tRc("更新合并此分支与同名远程分支（不切换当前分支）"), onClick: () => doSyncBranch(b.name) }, h(Icon, { name: "refresh", size: 12 })),
                  kind === "local" && !isCur ? h("button", { className: "rc-git-quick-btn", title: tRc("推送此分支到远程 origin"), onClick: () => openModal("push", { remote: "origin", branch: b.name, dstBranch: b.name, setUpstream: true, force: false }) }, h(Icon, { name: "rocket", size: 12 })) : null,
                  kind === "local" && isCur ? h("button", { className: "rc-git-quick-btn", title: tRc("推送当前分支到远程"), onClick: () => openModal("push", { remote: "origin", branch: b.name, dstBranch: b.name, setUpstream: false, force: false }) }, h(Icon, { name: "rocket", size: 12 })) : null,
                  h("button", { className: "rc-git-quick-btn", title: tRc("更多操作（同右键菜单）"), onClick: e => openBranchMenu({ ...e, preventDefault: () => {}, stopPropagation: () => {} }, kind, b) }, h("span", { style: { fontSize: 13, lineHeight: 1, fontWeight: 700 } }, "⋯"))
                )
              )
            ));
          }
        }
        if (!rows.length) out.push(h("div", { key: kind + "empty", style: { padding: "6px 12px", fontSize: 11.5, color: "var(--dsw-alias-label-tertiary)" } }, tRc("无匹配分支")));
        return out;
      }

      async function openBranchCheckout(b) {
        if (await uiConfirm({ title: tRc("切换分支"), message: tRc("确认切换到分支 ") + b.name + "？", okText: tRc("切换") })) doAction("checkout", { branch: b.name }, tRc("切换分支"));
      }
      return h("div", { className: "rc-git-shell" },
        h("div", { className: "rc-git-toolbar" },
          h("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" } },
            h("div", { className: "rc-git-repos" },
              [["backend", tRc("后端仓库")], ["frontend", tRc("前端仓库")], ["custom", tRc("指定目录")]].map(([k, label]) =>
                h("button", { key: k, className: "rc-git-repo-btn" + (repoMode === k ? " rc-git-repo-btn-on" : ""), onClick: () => setRepoMode(k) }, h(Icon, { name: k === "backend" ? "server" : (k === "frontend" ? "layers" : "folder"), size: 13 }), label)
              )
            ),
            repoMode === "custom" && h("div", { style: { display: "flex", gap: 6 } },
              h("input", { className: "rc-git-input", style: { width: 260 }, value: customDraft, placeholder: tRc("输入本地 Git 仓库绝对路径"), onChange: e => setCustomDraft(e.target.value) }),
              h("button", { className: "rc-git-op-btn", onClick: () => customDraft.trim() && setCustomRepo(customDraft.trim()) }, tRc("打开"))
            ),
            sum && h("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "4px 10px", borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", fontSize: 12, flexWrap: "wrap" } },
              h(Icon, { name: "branch", size: 14 }),
              h("span", { style: { fontWeight: 650, color: "var(--dsw-alias-brand-primary)" } }, sum.branch),
              sum.upstream && h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-secondary)" } }, tRc("跟踪 ") + sum.upstream),
              h("div", { className: "rc-git-ab" },
                h("span", { title: tRc("本地领先远程") }, "↑" + (sum.ahead || 0)),
                h("span", { title: tRc("本地落后远程") }, "↓" + (sum.behind || 0))
              ),
              sum.operation && h("span", { className: "rc-git-tagpill", style: { background: "color-mix(in srgb, var(--dsw-alias-state-error-primary) 18%, transparent)", color: "var(--dsw-alias-state-error-primary)" } }, tRc("进行中: ") + sum.operation)
            )
          ),
          h("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" } },
            sum && sum.operation === "merge" && h("button", { className: "rc-git-op-btn rc-git-op-danger", onClick: async () => { if (await uiConfirm({ title: tRc("中止合并"), message: tRc("确认中止当前正在进行的 Merge？"), danger: true, okText: tRc("中止合并") })) doAction("mergeAbort", {}, tRc("中止合并")); } }, tRc("中止合并")),
            sum && sum.operation === "rebase" && h("button", { className: "rc-git-op-btn rc-git-op-danger", onClick: async () => { if (await uiConfirm({ title: tRc("中止变基"), message: tRc("确认中止当前正在进行的 Rebase？"), danger: true, okText: tRc("中止变基") })) doAction("rebaseAbort", {}, tRc("中止变基")); } }, tRc("中止变基")),
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => doAction("fetch", {}, tRc("抓取 Fetch")) }, h(Icon, { name: "refresh", size: 13 }), tRc("抓取")),
            h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", title: tRc("把仓库所有本地分支分别与它同名的远程分支(origin/分支名)更新并合并（各自独立，不切换当前分支）"), onClick: doSyncAllBranches }, h(Icon, { name: "refresh", size: 13 }), tRc("更新合并")),
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => openModal("pull", { mode: "ff-only" }) }, tRc("拉取")),
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => openModal("push", { remote: "origin", branch: sum && sum.branch || "" }) }, h(Icon, { name: "rocket", size: 13 }), tRc("推送")),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("newBranch", { name: "", startPoint: sum && sum.branch || "HEAD", checkoutNow: true, track: false }) }, h(Icon, { name: "branch", size: 13 }), tRc("新分支")),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("merge", { branch: "", ffOnly: false, noFf: false, allowDir: false }) }, tRc("合并")),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("rebase", { onto: "origin/main-dev" }) }, tRc("变基")),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("tag", { name: "", message: "", hash: selHash || "" }) }, h(Icon, { name: "star", size: 12 }), tRc("标签")),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("stash", { message: "", includeUntracked: true }) }, tRc("贮藏") + (sum && sum.stashCount ? "(" + sum.stashCount + ")" : "")),
            h("button", { className: "rc-git-op-btn", style: allChangeCount ? { borderColor: "var(--dsw-alias-brand-primary)", color: "var(--dsw-alias-brand-primary)", fontWeight: 650 } : null, onClick: openChanges },
              h(Icon, { name: "package", size: 13 }), tRc("本地变更") + (allChangeCount ? " (" + allChangeCount + ")" : "")),
            h("button", { className: "rc-git-op-btn", onClick: refreshAll, disabled: loading, title: tRc("刷新") }, h("span", { className: loading ? "rc-spin" : "" }, h(Icon, { name: "refresh", size: 13 })))
          )
        ),

        sum && sum.policyNote && h("div", { style: { padding: "7px 12px", borderRadius: 8, background: T.warnBg, color: "var(--dsw-alias-label-primary)", fontSize: 11.5, display: "flex", gap: 8, alignItems: "center", flexShrink: 0 } },
          h(Icon, { name: "shield", size: 14 }), h("span", null, tRc("仓库规范提示：") + sum.policyNote)
        ),

        busy && h("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 8, background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-base))", color: "var(--dsw-alias-label-primary)", fontSize: 12, fontWeight: 600 } }, h("span", { className: "rc-spin" }, "⟳"), tRc("正在执行：") + busy + tRc("（如远程推送/拉取涉及网络传输，请稍候…）")),
        h("div", { className: "rc-git-main" },
          h("div", { className: "rc-git-col" },
            h("div", { className: "rc-git-col-head" }, h("span", null, tRc("分支与标签")), h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", fontWeight: 400 } }, (br.local || []).length + tRc(" 本地"))),
            h("div", { style: { padding: "7px 9px 3px" } }, h("input", { className: "rc-git-input", placeholder: tRc("搜索分支/标签…"), value: treeFilter, onChange: e => setTreeFilter(e.target.value) })),
            h("div", { className: "rc-git-scroll", style: { flex: 1 } },
              [["local", tRc("本地分支 ") + (br.local || []).length], ["remote", tRc("远程分支 ") + (br.remote || []).length], ["tags", tRc("标签 ") + (br.tags || []).length]].map(([k, label]) =>
                h(React.Fragment, { key: k },
                  h("div", { className: "rc-git-tree-sec", onClick: () => setOpenSecs(s => ({ ...s, [k]: !s[k] })) }, h("span", { style: { display: "flex", alignItems: "center", gap: 5 } }, h(Icon, { name: "chevron", size: 11 }), label)),
                  openSecs[k] && renderBranchGroup(k === "tags" ? (br.tags || []) : (br[k] || []), k)
                )
              )
            ),
            branchActionRef && h("div", { className: "rc-git-branch-detail" },
              h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 } },
                h("span", { style: { fontSize: 11.5, fontWeight: 650, color: "var(--dsw-alias-label-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }, title: branchActionRef.name }, branchActionRef.name),
                h("button", { style: { background: "none", border: "none", color: "var(--dsw-alias-label-tertiary)", cursor: "pointer", fontSize: 13, padding: 0 }, onClick: () => setBranchActionRef(null) }, "✕")
              ),
              h("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-secondary)", marginTop: 3 } },
                (branchActionRef.kind === "local" ? tRc("本地分支") : branchActionRef.kind === "remote" ? tRc("远程分支") : tRc("标签")) + (branchActionRef.shortHash ? " · " + branchActionRef.shortHash : ""),
                (branchActionRef.ahead || branchActionRef.behind) ? " · ↑" + (branchActionRef.ahead || 0) + " ↓" + (branchActionRef.behind || 0) : ""
              ),
              h("div", { className: "rc-git-detail-actions" },
                branchActionRef.kind === "local" && !(branchActionRef.head || branchActionRef.name === (sum && sum.branch)) && h("button", { className: "rc-git-op-btn", onClick: () => openBranchCheckout(branchActionRef) }, tRc("检出")),
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: tRc("更新合并此分支与同名远程分支（不切换当前分支）"), onClick: () => doSyncBranch(branchActionRef.name) }, tRc("拉取更新")),
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: tRc("推送此分支到远程"), onClick: () => openModal("push", { remote: "origin", branch: branchActionRef.kind === "local" ? branchActionRef.name : (sum && sum.branch || branchActionRef.name.replace(/^[^/]+\//, "")), dstBranch: branchActionRef.name.replace(/^[^/]+\//, ""), setUpstream: true, force: false }) }, tRc("推送")),
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: tRc("合并此分支到当前分支"), onClick: () => openModal("merge", { branch: branchActionRef.name, ffOnly: false, noFf: false, allowDir: false }) }, tRc("合并")),
                h("button", { className: "rc-git-op-btn rc-git-more-menu-btn", title: tRc("更多分支操作（重命名、变基、删除、删除远程分支等）"), onClick: e => {
                  const r = e.currentTarget.getBoundingClientRect();
                  openBranchMenu({ clientX: r.right - 250, clientY: r.bottom + 4, preventDefault: () => {}, stopPropagation: () => {} }, branchActionRef.kind, branchActionRef);
                } }, tRc("更多操作 ⋯"))
              )
            )
          ),

          h("div", { className: "rc-git-col rc-git-col-log" },
            h("div", { className: "rc-git-filter" },
              h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 } },
                h("div", { style: { display: "flex", alignItems: "center", gap: 6 } },
                  h("span", { style: { fontSize: 12, fontWeight: 650 } }, tRc("提交历史")),
                  h("select", { className: "rc-git-input", style: { width: "auto", maxWidth: 210, padding: "4px 8px" }, value: scopeMode, onChange: e => setScopeMode(e.target.value) },
                    h("option", { value: "current" }, tRc("当前 HEAD")),
                    h("option", { value: "branch" }, tRc("选中分支：") + (selBranch || tRc("未选"))),
                    h("option", { value: "all" }, tRc("全部本地与远程分支"))
                  )
                ),
                (fText || fAuthor || fSince || fUntil || fPath) && h("button", { className: "rc-git-op-btn", style: { padding: "3px 8px", fontSize: 11 }, onClick: () => { setFText(""); setFAuthor(""); setFSince(""); setFUntil(""); setFPath(""); } }, tRc("清除筛选"))
              ),
              h("div", { className: "rc-git-frow" },
                h("input", { className: "rc-git-input", placeholder: tRc("文本 / 提交号 / 分支标签筛选…"), value: fText, onChange: e => setFText(e.target.value) }),
                h("select", { className: "rc-git-input", value: fAuthor, onChange: e => setFAuthor(e.target.value) }, h("option", { value: "" }, tRc("全部作者")), authors.map(a => h("option", { key: a, value: a }, a)))
              ),
              h("div", { className: "rc-git-frow" },
                h("select", { className: "rc-git-input", value: fSince.indexOf("ago") !== -1 || fSince === "" ? fSince : "custom", onChange: e => { const v = e.target.value; if (v === "custom") return; setFSince(v === "all" ? "" : v); } },
                  h("option", { value: "all" }, tRc("日期：不限")),
                  h("option", { value: "1.week.ago" }, tRc("近 1 周")),
                  h("option", { value: "1.month.ago" }, tRc("近 1 个月")),
                  h("option", { value: "3.months.ago" }, tRc("近 3 个月")),
                  h("option", { value: "custom" }, tRc("自定义起始日 →"))
                ),
                h("input", { className: "rc-git-input", type: "date", value: /^\d{4}-\d{2}-\d{2}/.test(fSince) ? fSince.slice(0, 10) : "", onChange: e => setFSince(e.target.value ? e.target.value + " 00:00:00" : "") })
              ),
              h("input", { className: "rc-git-input", placeholder: tRc("按文件路径筛选（仓库内相对路径）"), value: fPath, onChange: e => setFPath(e.target.value) })
            ),
            h("div", { className: "rc-git-scroll", style: { flex: 1 } },
              commits.length === 0 && h("div", { style: { padding: 22, textAlign: "center", color: "var(--dsw-alias-label-tertiary)", fontSize: 12 } }, loading ? tRc("正在读取提交历史…") : tRc("没有符合筛选条件的提交")),
              graphRows.map(row => {
                const c = row.commit;
                const isSel = c.hash === selHash;
                return h("div", { key: c.hash, className: "rc-git-log-row" + (isSel ? " rc-git-log-row-on" : ""), onClick: () => selectCommit(c), onContextMenu: e => { selectCommit(c); openCommitMenu(e, c); } },
                  h(GitGraphCell, { row }),
                  h("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "4px 8px 4px 4px" } },
                    h("div", { style: { display: "flex", alignItems: "center", gap: 4, minWidth: 0 } },
                      (c.refs || []).slice(0, 3).map(r => h("span", { key: r, className: "rc-git-tagpill", style: refBadgeStyle(r), title: r }, r.replace("tag: ", "tag "))),
                      h("span", { style: { fontSize: 12, fontWeight: isSel ? 650 : 500, color: "var(--dsw-alias-label-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, title: c.subject }, c.subject)
                    ),
                    h("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 10.5, color: "var(--dsw-alias-label-secondary)", marginTop: 2 } },
                      h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, c.author),
                      h("span", { style: { fontFamily: "monospace", marginLeft: 8 } }, fmtDateShort(c.date) + " · " + c.shortHash)
                    )
                  )
                );
              }),
              hasMore && h("div", { style: { padding: 10, textAlign: "center" } }, h("button", { className: "rc-git-op-btn", disabled: loading, onClick: () => loadGraph(true) }, tRc("加载更早提交…")))
            )
          ),

          h("div", { className: "rc-git-col rc-git-col-diff" },
            h("div", { className: "rc-git-col-head" },
              h("span", null, detail ? tRc("提交详情与逐文件 Diff") : (activeFile ? tRc("文件 Diff") : tRc("提交详情与逐文件 Diff"))),
              selHash && h("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" } },
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("cherryPick", { hashes: [selHash] }) }, tRc("优选")),
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("revert", { hash: selHash }) }, tRc("回退")),
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("reset", { hash: selHash, mode: "mixed" }) }, tRc("重置")),
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("tag", { name: "", message: "", hash: selHash }) }, tRc("打标签"))
              )
            ),
            detail && h("div", { className: "rc-git-meta rc-git-scroll" },
              h("div", { style: { fontWeight: 650, fontSize: 12.5, color: "var(--dsw-alias-label-primary)", marginBottom: 4 } }, detail.subject),
              h("div", { style: { color: "var(--dsw-alias-label-secondary)", fontSize: 11.5 } }, detail.author + " <" + detail.email + "> · " + fmtDateShort(detail.date)),
              h("div", { style: { display: "flex", gap: 5, flexWrap: "wrap", marginTop: 4, alignItems: "center" } },
                h("span", { className: "rc-git-tagpill", style: { background: "var(--dsw-alias-bg-layer-2)", fontFamily: "monospace" } }, detail.shortHash),
                (detail.refs || []).map(r => h("span", { key: r, className: "rc-git-tagpill", style: refBadgeStyle(r) }, r)),
                (detail.parents || []).length > 0 && h("span", { style: { fontSize: 10.5, color: "var(--dsw-alias-label-tertiary)" } }, tRc("父 ") + (detail.parents || []).map(p => p.slice(0, 8)).join(", "))
              ),
              detail.body && h("div", { style: { marginTop: 5, fontSize: 11.5, whiteSpace: "pre-wrap", color: "var(--dsw-alias-label-secondary)" } }, detail.body)
            ),
            (detail && detail.files && detail.files.length > 0) ? h("div", { className: "rc-git-files rc-git-scroll" },
              detail.files.map(f => h("div", { key: f.path, className: "rc-git-file-row" + (activeFile === f.path ? " rc-git-file-on" : ""), onClick: async () => {
                setActiveFile(f.path); setDiffErr("");
                try { const df = await callGit("diff", { hash: detail.hash, path: f.path }); setPatch(df.patch || ""); } catch (e) { setDiffErr(e.message); }
              } },
                h("span", { style: { fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }, title: f.path }, f.path),
                h("span", { style: { fontFamily: "monospace", flexShrink: 0 } }, f.binary ? "BIN" : h(React.Fragment, null, h("span", { style: { color: "var(--dsw-alias-state-success-primary)" } }, "+" + f.additions), h("span", { style: { color: "var(--dsw-alias-state-error-primary)", marginLeft: 4 } }, "-" + f.deletions)))
              ))
            ) : (!detail && activeFile ? h("div", { style: { padding: "8px 10px", borderBottom: "1px solid var(--dsw-alias-border-l2)", fontSize: 11.5, display: "flex", justifyContent: "space-between", alignItems: "center" } }, h("span", { style: { fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, activeFile), h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => { setActiveFile(""); setPatch(""); } }, tRc("关闭"))) : h("div", { style: { padding: "12px 12px", fontSize: 12, color: "var(--dsw-alias-label-tertiary)", borderBottom: "1px solid var(--dsw-alias-border-l2)" } }, tRc("点击左侧任意提交查看逐文件行级 Diff；或点击顶部「本地变更」查看未提交修改。"))),
            h("div", { className: "rc-git-diffbox rc-git-scroll" },
              diffErr ? h("div", { style: { padding: 12, color: "var(--dsw-alias-state-error-primary)", fontFamily: "inherit" } }, diffErr) :
              diffLines.length === 0 ? h("div", { style: { padding: 14, color: "var(--dsw-alias-label-tertiary)", fontFamily: "inherit", fontSize: 12 } }, activeFile ? tRc("该文件无文本补丁内容（可能是二进制或无变更）。") : "") :
              diffLines.map((ln, idx) => {
                if (ln.type === "meta") return null;
                const cls = ln.type === "hunk" ? "rc-git-hunk" : ln.type === "add" ? "rc-git-add" : ln.type === "del" ? "rc-git-del" : "";
                const sign = ln.type === "add" ? "+" : ln.type === "del" ? "-" : " ";
                return h("div", { key: idx, className: ("rc-git-diffline " + cls).trim() },
                  h("span", { className: "rc-git-ln" }, ln.o), h("span", { className: "rc-git-ln" }, ln.n),
                  h("span", { className: "rc-git-dtext" }, ln.type === "hunk" ? ln.text : sign + " " + ln.text)
                );
              })
            )
          )
        ),

        drawerOpen && h(React.Fragment, null,
          h("div", { className: "rc-git-mask", onClick: () => setDrawerOpen(false), style: { zIndex: 899 } }),
          h("div", { className: "rc-git-drawer" },
            h("div", { className: "rc-git-toolbar", style: { borderRadius: 0 } },
              h("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, h("span", { style: { fontWeight: 700, fontSize: 14 } }, tRc("本地变更与提交")), sum && h("span", { className: "rc-git-tagpill", style: { background: "var(--dsw-alias-bg-layer-2)" } }, sum.branch)),
              h("div", { style: { display: "flex", gap: 6 } },
                h("button", { className: "rc-git-op-btn", onClick: async () => { const s = await callGit("summary"); setSum(s); } }, tRc("刷新")),
                h("button", { className: "rc-git-op-btn", onClick: () => setDrawerOpen(false) }, h(Icon, { name: "x", size: 14 }))
              )
            ),
            h("div", { style: { flex: 1, overflow: "hidden", display: "grid", gridTemplateColumns: "1.05fr 1fr", minHeight: 0 } },
              h("div", { className: "rc-git-scroll", style: { padding: 12, borderRight: "1px solid var(--dsw-alias-border-l2)", overflowY: "auto" } },
                allChangeCount === 0 && h("div", { style: { padding: 20, fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, tRc("工作区很干净，没有未提交的文件改动。")),
                [["conflicted", tRc("冲突文件（需先解决）")], ["staged", tRc("已暂存更改 (Staged)")], ["unstaged", tRc("未暂存更改 (Unstaged)")], ["untracked", tRc("未跟踪文件 (Untracked)")]].map(([gk, title]) => {
                  const list = (sum && sum.changes && sum.changes[gk]) || [];
                  if (!list.length) return null;
                  return h("div", { key: gk, style: { marginBottom: 14 } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6, flexWrap: "wrap", gap: 4 } },
                      h("span", { style: { fontSize: 12, fontWeight: 650 } }, title + " (" + list.length + ")"),
                      h("div", { style: { display: "flex", gap: 4 } },
                        gk !== "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => doAction("stage", { paths: list.map(f => f.path) }, tRc("暂存文件")) }, tRc("暂存全部")),
                        gk === "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => doAction("unstage", { paths: list.map(f => f.path) }, tRc("取消暂存")) }, tRc("全部取消暂存")),
                        (gk === "unstaged" || gk === "untracked") && h("button", { className: "rc-git-op-btn rc-git-op-danger", style: { fontSize: 11, padding: "2px 6px" }, onClick: async () => { if (await uiConfirm({ title: tRc("丢弃本地改动"), message: tRc("确认丢弃所选分组的文件改动？此操作不可恢复！"), danger: true, okText: tRc("丢弃改动") })) doAction("discard", { paths: list.map(f => f.path), untracked: gk === "untracked", confirm: true }, tRc("丢弃改动")); } }, tRc("丢弃"))
                      )
                    ),
                    list.map(f => h("div", { key: gk + f.path, style: { display: "flex", alignItems: "center", gap: 6, padding: "5px 6px", borderRadius: 6, background: "transparent" } },
                      h("input", { type: "checkbox", checked: !!selPaths[f.path], onChange: e => setSelPaths(s => ({ ...s, [f.path]: e.target.checked })) }),
                      h("span", { className: "rc-git-tagpill", style: { minWidth: 22, justifyContent: "center", background: "var(--dsw-alias-bg-layer-2)", fontFamily: "monospace" } }, (f.index || " ").trim() || (f.worktree || " ").trim()),
                      h("span", { style: { flex: 1, fontSize: 11.5, fontFamily: "monospace", cursor: "pointer", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, onClick: () => openChangeFile(f, gk), title: f.path + tRc("（点击查看行级 diff）") }, f.path),
                      h("span", { style: { fontSize: 10.5, fontFamily: "monospace", flexShrink: 0 } }, h("span", { style: { color: "var(--dsw-alias-state-success-primary)" } }, "+" + (f.additions || 0)), " ", h("span", { style: { color: "var(--dsw-alias-state-error-primary)" } }, "-" + (f.deletions || 0))),
                      gk !== "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 10, padding: "1px 5px" }, onClick: () => doAction("stage", { paths: [f.path] }, tRc("暂存")) }, tRc("暂存")),
                      gk === "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 10, padding: "1px 5px" }, onClick: () => doAction("unstage", { paths: [f.path] }, tRc("取消暂存")) }, tRc("取消"))
                    ))
                  );
                })
              ),
              h("div", { style: { display: "flex", flexDirection: "column", minHeight: 0 } },
                h("div", { className: "rc-git-diffbox rc-git-scroll" },
                  diffLines.length === 0 ? h("div", { style: { padding: 14, fontFamily: "inherit", fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, tRc("点击左侧文件名预览行级 Diff；勾选文件后可只提交勾选部分（留空则提交已暂存文件）。")) :
                  diffLines.map((ln, idx) => {
                    if (ln.type === "meta") return null;
                    const cls = ln.type === "hunk" ? "rc-git-hunk" : ln.type === "add" ? "rc-git-add" : ln.type === "del" ? "rc-git-del" : "";
                    const sign = ln.type === "add" ? "+" : ln.type === "del" ? "-" : " ";
                    return h("div", { key: idx, className: ("rc-git-diffline " + cls).trim() }, h("span", { className: "rc-git-ln" }, ln.o), h("span", { className: "rc-git-ln" }, ln.n), h("span", { className: "rc-git-dtext" }, ln.type === "hunk" ? ln.text : sign + " " + ln.text));
                  })
                ),
                h("div", { style: { borderTop: "1px solid var(--dsw-alias-border-l2)", padding: 12, background: "var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))" } },
                  h("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 } }, tRc("提交说明（Git Hooks 正常执行，不会绕过 check-merge-loss）")),
                  h("textarea", { className: "rc-git-input", rows: 3, placeholder: tRc("例如：fix(app-module): 修复某业务逻辑"), value: msg, onChange: e => setMsg(e.target.value), style: { resize: "vertical" } }),
                  h("div", { style: { display: "flex", gap: 12, marginTop: 8, fontSize: 11.5, flexWrap: "wrap" } },
                    h("label", { style: { display: "flex", gap: 5, alignItems: "center", cursor: "pointer" } }, h("input", { type: "checkbox", checked: amend, onChange: e => setAmend(e.target.checked) }), tRc("--amend 修订上次提交")),
                    h("label", { style: { display: "flex", gap: 5, alignItems: "center", cursor: "pointer" } }, h("input", { type: "checkbox", checked: commitPush, onChange: e => setCommitPush(e.target.checked) }), tRc("提交后推送到远程"))
                  ),
                  h("div", { style: { display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" } },
                    h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", onClick: doCommit }, h(Icon, { name: "check", size: 13 }), tRc("提交")),
                    h("button", { className: "rc-git-op-btn", onClick: () => { const paths = Object.keys(selPaths).filter(p => selPaths[p]); if (!paths.length) return setBanner({ type: "warn", text: tRc("请先勾选文件") }); doAction("stage", { paths }, tRc("暂存勾选")); } }, tRc("暂存勾选")),
                    h("button", { className: "rc-git-op-btn", onClick: () => { const paths = Object.keys(selPaths).filter(p => selPaths[p]); if (!paths.length) return setBanner({ type: "warn", text: tRc("请先勾选文件") }); doAction("unstage", { paths }, tRc("取消暂存")); } }, tRc("取消暂存"))
                  )
                )
              )
            )
          )
        ),

        modal && h("div", { className: "rc-git-mask", onClick: e => { if (e.target === e.currentTarget) setModal(null); } },
          h("div", { className: "rc-git-modal" },
            h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } },
              h("h3", { style: { margin: 0, fontSize: 15, color: "var(--dsw-alias-label-primary)" } },
                ({ newBranch: tRc("新建 / 检出分支"), tag: tRc("创建 Git 标签"), merge: tRc("合并分支 (Merge)"), rebase: tRc("变基 (Rebase)"), push: tRc("推送到远程 (Push)"), pull: tRc("拉取更新 (Pull)"), reset: tRc("重置分支 (Reset)"), cherryPick: tRc("优选提交 (Cherry-pick)"), revert: tRc("反向回退 (Revert)"), stash: tRc("贮藏管理 (Stash)"), renameBranch: tRc("重命名分支 (Rename)") })[modal.kind] || modal.kind
              ),
              h("button", { className: "rc-git-op-btn", onClick: () => setModal(null) }, h(Icon, { name: "x", size: 13 }))
            ),
            h("div", { style: { display: "flex", flexDirection: "column", gap: 11 } },
              modal.kind === "newBranch" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("新分支名称")), h("input", { className: "rc-git-input", placeholder: tRc("如 feat/my-feature"), value: mForm.name || "", onChange: e => setMForm({ ...mForm, name: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("起点分支 / 提交（Start point）")), h("input", { className: "rc-git-input", value: mForm.startPoint || "", onChange: e => setMForm({ ...mForm, startPoint: e.target.value }) })),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: mForm.checkoutNow !== false, onChange: e => setMForm({ ...mForm, checkoutNow: e.target.checked }) }), tRc("创建后立即切换")),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.track, onChange: e => setMForm({ ...mForm, track: e.target.checked }) }), tRc("跟踪远程上游 (--track)"))
              ),
              modal.kind === "renameBranch" && h("div", null,
                h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("原分支名")), h("input", { className: "rc-git-input", value: mForm.oldName || "", readOnly: true }),
                h("div", { style: { fontSize: 12, margin: "10px 0 4px" } }, tRc("新分支名称")), h("input", { className: "rc-git-input", value: mForm.name || "", autoFocus: true, placeholder: tRc("输入新分支名"), onChange: e => setMForm({ ...mForm, name: e.target.value }) })
              ),
              modal.kind === "tag" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("标签名称")), h("input", { className: "rc-git-input", placeholder: tRc("如 v1.0.0"), value: mForm.name || "", onChange: e => setMForm({ ...mForm, name: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("目标提交（留空为 HEAD）")), h("input", { className: "rc-git-input", value: mForm.hash || "", onChange: e => setMForm({ ...mForm, hash: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("附注信息（填写则创建带注释标签 -a）")), h("input", { className: "rc-git-input", value: mForm.message || "", onChange: e => setMForm({ ...mForm, message: e.target.value }) }))
              ),
              modal.kind === "merge" && h(React.Fragment, null,
                h("div", { style: { padding: 9, borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", fontSize: 12 } }, tRc("将来源分支合入当前分支："), h("b", null, sum && sum.branch)),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("来源分支（本地或远程，如 main-dev）")),
                  h("input", { className: "rc-git-input", list: "rc-git-merge-refs", value: mForm.branch || "", onChange: e => setMForm({ ...mForm, branch: e.target.value }), placeholder: tRc("输入或选择来源分支") }),
                  h("datalist", { id: "rc-git-merge-refs" }, [...(br.local || []), ...(br.remote || [])].map(b => h("option", { key: b.name, value: b.name })))
                ),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.ffOnly, onChange: e => setMForm({ ...mForm, ffOnly: e.target.checked, noFf: false }) }), tRc("仅快进 (--ff-only)")),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.noFf, onChange: e => setMForm({ ...mForm, noFf: e.target.checked, ffOnly: false }) }), tRc("强制生成合并提交 (--no-ff)")),
                h("label", { style: { display: "flex", gap: 6, fontSize: 11.5 } }, h("input", { type: "checkbox", checked: !!mForm.allowDir, onChange: e => setMForm({ ...mForm, allowDir: e.target.checked }) }), tRc("我已确认合并方向（覆盖分支方向保护提示）"))
              ),
              modal.kind === "rebase" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("变基到目标分支 / 提交（onto）")), h("input", { className: "rc-git-input", value: mForm.onto || "", onChange: e => setMForm({ ...mForm, onto: e.target.value }) })),
              modal.kind === "pull" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("拉取模式")),
                h("select", { className: "rc-git-input", value: mForm.mode || "ff-only", onChange: e => setMForm({ ...mForm, mode: e.target.value }) },
                  h("option", { value: "ff-only" }, tRc("仅快进 (--ff-only，最安全)")), h("option", { value: "merge" }, tRc("合并拉取 (--no-rebase)")), h("option", { value: "rebase" }, tRc("变基拉取 (--rebase)")))
              ),
              modal.kind === "push" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("远程名称")), h("input", { className: "rc-git-input", value: mForm.remote || "origin", onChange: e => setMForm({ ...mForm, remote: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("要推送的本地分支")), h("input", { className: "rc-git-input", value: mForm.branch || "", onChange: e => setMForm({ ...mForm, branch: e.target.value, dstBranch: e.target.value }) })), h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("目标远程分支名（默认同本地分支名）")), h("input", { className: "rc-git-input", value: mForm.dstBranch || mForm.branch || "", onChange: e => setMForm({ ...mForm, dstBranch: e.target.value }) })),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.setUpstream, onChange: e => setMForm({ ...mForm, setUpstream: e.target.checked }) }), tRc("设置上游 (--set-upstream)")),
                (mForm.branch || (sum && sum.branch)) !== "main-dev" && h("label", { style: { display: "flex", gap: 6, fontSize: 12, color: "var(--dsw-alias-state-error-primary)" } }, h("input", { type: "checkbox", checked: !!mForm.force, onChange: e => setMForm({ ...mForm, force: e.target.checked }) }), tRc("安全强推 (--force-with-lease，main-dev 禁用)"))
              ),
              modal.kind === "reset" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 6 } }, tRc("重置模式（目标 ") + String(mForm.hash || "").slice(0, 10) + "）"),
                h("select", { className: "rc-git-input", value: mForm.mode || "mixed", onChange: e => setMForm({ ...mForm, mode: e.target.value }) }, h("option", { value: "soft" }, tRc("--soft 保留工作区与暂存区")), h("option", { value: "mixed" }, tRc("--mixed 保留工作区（默认）")), h("option", { value: "hard" }, tRc("--hard 丢弃工作区改动")))
              ),
              modal.kind === "cherryPick" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 8 } }, tRc("将优选提交 ") + ((mForm.hashes || []).join(", ")) + tRc(" 到当前分支（") + (sum && sum.branch) + "）"),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.fromTest, onChange: e => setMForm({ ...mForm, fromTest: e.target.checked, allowRule: true }) }), tRc("提交来源于测试集成分支"))
              ),
              modal.kind === "revert" && h("div", { style: { fontSize: 12.5 } }, tRc("将对提交 ") + String(mForm.hash || "").slice(0, 10) + tRc(" 生成一个反向提交来撤销其改动，不改写历史。")),
              modal.kind === "stash" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("保存当前工作区改动为新贮藏")),
                  h("input", { className: "rc-git-input", placeholder: tRc("贮藏备注（可选）"), value: mForm.message || "", onChange: e => setMForm({ ...mForm, message: e.target.value }) }),
                  h("div", { style: { display: "flex", gap: 8, marginTop: 8, alignItems: "center" } },
                    h("button", { className: "rc-git-op-btn rc-git-op-primary", onClick: async () => { await doAction("stashPush", { message: mForm.message, includeUntracked: mForm.includeUntracked !== false }, tRc("保存贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, tRc("保存贮藏")),
                    h("label", { style: { display: "flex", gap: 4, fontSize: 11.5 } }, h("input", { type: "checkbox", checked: mForm.includeUntracked !== false, onChange: e => setMForm({ ...mForm, includeUntracked: e.target.checked }) }), tRc("包含未跟踪文件"))
                  )
                ),
                h("div", { style: { marginTop: 8 } }, h("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 } }, tRc("贮藏列表 (") + stashList.length + ")"),
                  stashList.length === 0 ? h("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, tRc("暂无贮藏")) :
                  stashList.map(s => h("div", { key: s.ref, style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, padding: "7px 8px", borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", marginBottom: 6 } },
                    h("div", { style: { minWidth: 0, flex: 1 } }, h("div", { style: { fontSize: 12, fontWeight: 600 } }, s.ref + " " + s.subject), h("div", { style: { fontSize: 10.5, color: "var(--dsw-alias-label-tertiary)" } }, fmtDateShort(s.date))),
                    h("div", { style: { display: "flex", gap: 4 } },
                      h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { await doAction("stashApply", { ref: s.ref, pop: false }, tRc("应用贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, tRc("应用")),
                      h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { await doAction("stashApply", { ref: s.ref, pop: true }, tRc("弹出贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, tRc("弹出")),
                      h("button", { className: "rc-git-op-btn rc-git-op-danger", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { if (await uiConfirm({ title: tRc("删除贮藏"), message: tRc("确认删除贮藏记录 ") + s.ref + "？", danger: true, okText: tRc("删除") })) { await doAction("stashDrop", { ref: s.ref, confirm: true }, tRc("删除贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } } }, tRc("删除"))
                    )
                  ))
                )
              )
            ),
            modal.kind !== "stash" && h("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 18 } },
              h("button", { className: "rc-git-op-btn", onClick: () => setModal(null) }, tRc("取消")),
              h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", onClick: submitModal }, busy ? tRc("执行中…") : tRc("确认执行"))
            )
          )
        ),
        h(GitContextMenu, { menu: ctxMenu, onClose: () => setCtxMenu(null), actions: {} }),
        incomingInfo && h("div", { className: "rc-git-mask", onClick: e => { if (e.target === e.currentTarget) setIncomingInfo(null); } },
          h("div", { className: "rc-git-modal", style: { width: "min(640px, 92vw)" } },
            h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 } },
              h("div", { style: { fontWeight: 650, fontSize: 13, color: "var(--dsw-alias-label-primary)" } }, "「" + incomingInfo.branch + tRc("」相对当前分支领先的提交（共 ") + incomingInfo.count + tRc(" 个）")),
              h("button", { className: "rc-git-op-btn", onClick: () => setIncomingInfo(null) }, tRc("关闭"))
            ),
            incomingInfo.commits.length === 0
              ? h("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary)", padding: "18px 0" } }, tRc("当前分支已包含该分支的全部提交（或两者一致）。"))
              : h("div", { style: { maxHeight: "52vh", overflowY: "auto", border: "1px solid var(--dsw-alias-border-l2)", borderRadius: 8 } },
                  incomingInfo.commits.map((c, i) => h("div", { key: c.hash, style: { display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderTop: i ? "1px solid var(--dsw-alias-border-l1)" : "none", fontSize: 12, color: "var(--dsw-alias-label-primary)" } },
                    h("span", { style: { fontFamily: "monospace", color: "var(--dsw-alias-brand-primary)", flexShrink: 0 } }, c.shortHash),
                    h("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, c.subject),
                    h("span", { style: { color: "var(--dsw-alias-label-tertiary)", fontSize: 11, flexShrink: 0 } }, c.author),
                    h("button", { className: "rc-git-op-btn", onClick: () => { openModal("cherryPick", { hash: c.hash, hashes: [c.hash] }); setIncomingInfo(null); } }, tRc("优选"))
                  ))
                )
          )
        )
      );
    }


    function ReleaseCenterView(slotProps = {}) {
      const { useProjection } = slotProps;
      // DSH passes slot props to conversation.view components; useProjection("workingDirectoryHost")
      // yields the calling session's working directory so the panel auto-follows the session project.
      const execHost = useProjection ? useProjection("workingDirectoryHost") : undefined;
      const sessionCwd = (execHost && execHost.cwd) || "";
      const [langVer, setLangVer] = useState(rcLang);
      useEffect(() => {
        const onLangChange = () => setLangVer(rcLang);
        window.addEventListener("rc-lang-change", onLangChange);
        return () => window.removeEventListener("rc-lang-change", onLangChange);
      }, []);
      const [tab, setTab] = useState("build");
      const [dash, setDash] = useState(null);
      const [loading, setLoading] = useState(true);
      const [banner, setBanner] = useState(null);
      useEffect(() => {
        if (sessionCwd && sessionCwd !== wsDir) { setWsDir(sessionCwd); refreshDashboard(sessionCwd); refreshTasks(); loadBranches(sessionCwd); }
      }, [sessionCwd]);
      // All banners (ok / warn / err) auto-dismiss after 5 seconds.
      useEffect(() => {
        if (!banner) return undefined;
        const timer = window.setTimeout(() => setBanner(null), 5000);
        return () => window.clearTimeout(timer);
      }, [banner]);

      const [wsDir, setWsDir] = useState("");
      const [inspectedDir, setInspectedDir] = useState(null);
      const [wsInspect, setWsInspect] = useState(null);
      const [env, setEnv] = useState("test");
      const [bEnabled, setBEnabled] = useState(true);
      const [bBranch, setBBranch] = useState("");
      const [mods, setMods] = useState([]);
      const [fEnabled, setFEnabled] = useState(false);
      const [fBranch, setFBranch] = useState("");
      const [defaultBranch, setDefaultBranch] = useState("");
      const [preview, setPreview] = useState(null);
      const [busyAction, setBusyAction] = useState("");
      const [elapsedSec, setElapsedSec] = useState(0);
      const [branches, setBranches] = useState({ backend: [], frontend: [] });
      const [branchesLoading, setBranchesLoading] = useState(false);
      const [tasks, setTasks] = useState([]);
      const [selectedId, setSelectedId] = useState("");
      const [detail, setDetail] = useState(null);
      const [logText, setLogText] = useState("");
      const [logErr, setLogErr] = useState("");
      const logOffsetRef = useRef(0);
      const logBoxRef = useRef(null);
      const autoScrollRef = useRef(true);
      const effectiveInitRef = useRef(false);
      const defaultBranchRef = useRef("");
      const configDirtyRef = useRef(false);

      const effective = dash && dash.config ? dash.config.effective : null;
      const modulesMeta = (dash && dash.repos && dash.repos.repos && dash.repos.repos[0] && dash.repos.repos[0].modules) || [];
      const policy = (dash && dash.repos && dash.repos.branch_policy) || {};

      useEffect(() => {
        if (!busyAction) { setElapsedSec(0); return; }
        const t = setInterval(() => setElapsedSec(s => s + 1), 1000);
        return () => clearInterval(t);
      }, [busyAction]);

      useEffect(() => { setPreview(null); }, [wsDir, env, bEnabled, bBranch, mods, fEnabled, fBranch]);

      const loadBranches = useCallback(async (dirOverride) => {
        setBranchesLoading(true);
        try {
          const q = dirOverride !== undefined ? dirOverride : "";
          const [bb, fb] = await Promise.all([
            runTool("rc_branches", { repo_id: "backend", workspace_dir: q }, 120000).catch(() => ({ branches: [] })),
            runTool("rc_branches", { repo_id: "frontend", workspace_dir: q }, 120000).catch(() => ({ branches: [] })),
          ]);
          setBranches(prev => ({
            backend: (bb.branches && bb.branches.length) ? bb.branches : prev.backend,
            frontend: (fb.branches && fb.branches.length) ? fb.branches : prev.frontend,
          }));
        } finally { setBranchesLoading(false); }
      }, []);

      const refreshDashboard = useCallback(async (wsOverride) => {
        setLoading(true);
        try {
          const d = await callApi("/dashboard", wsOverride !== undefined ? { workspace_dir: wsOverride } : {});
          setDash(d);
          if (d.branches) setBranches(prev => ({
            backend: (d.branches.backend && d.branches.backend.length) ? d.branches.backend : prev.backend,
            frontend: (d.branches.frontend && d.branches.frontend.length) ? d.branches.frontend : prev.frontend,
          }));
          const ed = (d.config && d.config.effective) || {};
          const prof = d.profile || {};
          const projWs = String(prof.workspace_dir || "").trim();
          const projDefault = (typeof prof.default_branch === "string" && prof.default_branch) || ed.defaultBranch || "main";
          if (!effectiveInitRef.current) {
            effectiveInitRef.current = true;
            const iw = (wsOverride !== undefined ? String(wsOverride).trim() : "") || projWs || ed.workspaceDir || "";
            setWsDir(iw);
            setBBranch(projDefault);
            setFBranch(projDefault);
            setDefaultBranch(projDefault);
            defaultBranchRef.current = projDefault;
            setInspectedDir(iw.trim());
            setWsInspect(d.workspace || null);
          } else {
            const prevDefault = defaultBranchRef.current;
            if (projDefault && projDefault !== prevDefault) {
              setDefaultBranch(projDefault);
              setBBranch(prev => (!prev || prev === prevDefault) ? projDefault : prev);
              setFBranch(prev => (!prev || prev === prevDefault) ? projDefault : prev);
              defaultBranchRef.current = projDefault;
            }
            const targetWs = wsOverride !== undefined ? String(wsOverride).trim() : projWs;
            if (targetWs !== undefined && targetWs !== null && targetWs !== wsDir) setWsDir(targetWs);
            if (d.workspace && (d.workspace.workspace_dir || "").trim() === String(targetWs || wsDir || "").trim()) {
              setWsInspect(d.workspace); setInspectedDir(String(targetWs || wsDir || "").trim());
            }
          }
        } catch (e) {
          setBanner({ type: "err", text: tRc("加载打包中心状态失败：") + e.message });
        } finally { setLoading(false); }
      }, [wsDir]);

      const refreshTasks = useCallback(async () => {
        try {
          const res = await runTool("rc_builds", { limit: 50 });
          const list = (res && res.items) || [];
          setTasks(list);
          setSelectedId(prev => (list.some(t => t.task_id === prev) ? prev : ((list[0] && list[0].task_id) || "")));
          return list;
        } catch (_) { return []; }
      }, []);

      useEffect(() => { refreshDashboard(); refreshTasks(); loadBranches(""); }, []);

      const hasActiveTask = tasks.some(t => ["queued", "running", "cancel_requested"].includes(t.status));
      useEffect(() => {
        if (tab !== "tasks" && !hasActiveTask) return;
        let stopped = false; let timer = null; let inFlight = false;
        async function tick() {
          if (stopped || inFlight) return;
          inFlight = true;
          try { await refreshTasks(); } finally { inFlight = false; }
          if (!stopped) timer = setTimeout(tick, 3500);
        }
        timer = setTimeout(tick, 2500);
        return () => { stopped = true; if (timer) clearTimeout(timer); };
      }, [tab, hasActiveTask, refreshTasks]);

      useEffect(() => {
        if (!selectedId) { setLogText(""); setDetail(null); return; }
        const myTask = selectedId;
        let stopped = false; let timer = null;
        logOffsetRef.current = 0;
        setLogText(""); setLogErr(""); setDetail(null);
        async function tick() {
          try {
            const [d, lg] = await Promise.all([
              runTool("rc_build_status", { task_id: myTask, log_tail_chars: 0 }),
              runTool("rc_logs", logOffsetRef.current > 0 ? { task_id: myTask, offset: logOffsetRef.current } : { task_id: myTask, tail_bytes: 65536 }),
            ]);
            if (stopped) return;
            setDetail(d); setLogErr("");
            if (lg && typeof lg.content === "string") {
              if (logOffsetRef.current === 0 || lg.reset) setLogText(lg.content);
              else if (lg.content) setLogText(prev => (prev + lg.content).slice(-400000));
              logOffsetRef.current = lg.offset || logOffsetRef.current;
            }
          } catch (e) {
            if (!stopped) setLogErr(tRc("日志连接暂时中断：") + e.message + tRc("（自动重试中）"));
          }
          if (!stopped) timer = setTimeout(tick, 2200);
        }
        tick();
        return () => { stopped = true; if (timer) clearTimeout(timer); };
      }, [selectedId]);

      useEffect(() => {
        if (autoScrollRef.current && logBoxRef.current) logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight;
      }, [logText, tab]);

      async function doInspect() {
        setBusyAction("inspect");
        try {
          const d = await runTool("rc_workspace_inspect", { workspace_dir: wsDir });
          setWsInspect(d); setInspectedDir((wsDir || "").trim());
        } catch (e) { setBanner({ type: "err", text: tRc("工作区检查失败：") + e.message }); }
        finally { setBusyAction(""); }
      }

      async function saveDefaultBranch(branchToSave) {
        const val = (branchToSave !== undefined ? branchToSave : defaultBranch) || bBranch || fBranch;
        if (!val) { setBanner({ type: "err", text: tRc("请先选择一个默认分支") }); return; }
        setBusyAction("saveDefault");
        try {
          const prevDefault = defaultBranchRef.current || defaultBranch;
          const wsNow = String(wsDir || sessionCwd || "").trim();
          let msg = "";
          if (wsNow) {
            await runTool("rc_project_repos", { action: "set_default_branch", workspace_dir: wsNow, default_branch: val });
            msg = tRc("已将当前项目默认分支设为「") + val + tRc("」（仅当前项目生效）。");
          } else {
            const r = await runTool("rc_config_set", { values: { default_branch: val } });
            msg = tRc("已设为全局默认打包分支「") + val + "」。" + (r.note || "");
          }
          setDefaultBranch(val);
          defaultBranchRef.current = val;
          if (!bBranch || bBranch === prevDefault) setBBranch(val);
          if (!fBranch || fBranch === prevDefault) setFBranch(val);
          setBanner({ type: "ok", text: msg });
          await refreshDashboard(wsDir);
        } catch (e) { setBanner({ type: "err", text: tRc("保存默认分支失败：") + e.message }); }
        finally { setBusyAction(""); }
      }

      function buildArgs(useSha) {
        const out = {
          workspace_dir: wsDir || "",
          environment: env,
          backend_enabled: bEnabled,
          backend_branch: bBranch || defaultBranch || (effective && effective.defaultBranch) || "feat-integration-test",
          backend_modules: mods.length ? mods : undefined,
          frontend_enabled: fEnabled,
          frontend_branch: fBranch || defaultBranch || (effective && effective.defaultBranch) || "feat-integration-test",
        };
        if (useSha && preview && preview._sig === formSig()) {
          if (preview.plan && preview.plan.backend && preview.plan.backend.sha) out.backend_expected_sha = preview.plan.backend.sha;
          if (preview.plan && preview.plan.frontend && preview.plan.frontend.sha) out.frontend_expected_sha = preview.plan.frontend.sha;
        }
        return out;
      }
      function formSig() {
        return JSON.stringify([wsDir, env, bEnabled, bBranch, mods.slice().sort().join(","), fEnabled, fBranch]);
      }

      async function doPreview() {
        if (!bEnabled && !fEnabled) { setBanner({ type: "err", text: tRc("请至少开启后端或前端一项构建") }); return; }
        setBusyAction("preview"); setBanner(null);
        try {
          const sig = formSig();
          const p = await runTool("rc_preview", buildArgs(false), 120000);
          p._sig = sig; setPreview(p);
        } catch (e) { setPreview(null); setBanner({ type: "err", text: tRc("预演未通过：") + e.message, is409: /409|未提交|切换/.test(e.message) }); }
        finally { setBusyAction(""); }
      }

      async function doStartBuild(opts = {}) {
        if (!bEnabled && !fEnabled) { setBanner({ type: "err", text: tRc("请至少开启后端或前端一项构建") }); return; }
        const cleanMode = !!opts.cleanMode;
        setBusyAction("build"); setBanner(null);
        try {
          const args = buildArgs(true);
          if (cleanMode) args.workspace_dir = "";
          const b = await runTool("rc_build", args);
          logOffsetRef.current = 0;
          setSelectedId(b.task_id);
          await refreshTasks();
          setTab("tasks");
          setBanner({ type: "ok", text: tRc("构建已开始（任务 ") + b.task_id.slice(0, 8) + tRc("），下方实时跟踪日志与产物。") });
        } catch (e) {
          const is409 = /409|未提交|切换/.test(e.message);
          setBanner({ type: "err", text: tRc("创建构建任务失败：") + e.message, is409 });
        } finally { setBusyAction(""); }
      }

      async function doCancel() {
        if (!selectedId) return;
        try { await runTool("rc_cancel", { task_id: selectedId }); await refreshTasks(); }
        catch (e) { setBanner({ type: "err", text: tRc("取消失败：") + e.message }); }
      }

      async function doDeleteTask(task) {
        if (!task || !task.task_id || busyAction === "delete") return;
        if (!task.can_delete) {
          setBanner({ type: "warn", text: task.delete_block_reason || tRc("该构建任务受保留规则保护，不能删除") });
          return;
        }
        const short = "#" + String(task.task_id).slice(0, 8);
        const ok = await uiConfirm({
          title: tRc("删除历史构建"),
          message: tRc("确认删除历史构建 ") + short + tRc(" 及其产物吗？\n将永久删除该任务记录与整个产物目录（含日志、JAR、完整物料包等），不可恢复。\n保留规则：最近一次成功构建与进行中的任务会保留；失败/已取消的已结束任务可删除。"),
          danger: true,
          okText: tRc("删除构建与产物"),
        });
        if (!ok) return;
        setBusyAction("delete");
        try {
          await runTool("rc_delete_build", { task_id: task.task_id });
          if (selectedId === task.task_id) {
            logOffsetRef.current = 0;
            setSelectedId("");
            setDetail(null);
            setLogText("");
          }
          await refreshTasks();
          setBanner({ type: "ok", text: tRc("已删除历史构建 ") + short + tRc(" 及其产物。") });
        } catch (e) {
          setBanner({ type: "err", text: tRc("删除历史构建失败：") + e.message });
          await refreshTasks();
        } finally {
          setBusyAction("");
        }
      }

      async function doOpen(target) {
        if (!selectedId || busyAction === "open") return;
        setBusyAction("open");
        try {
          const r = await runTool("rc_open_artifacts", { task_id: selectedId, target });
          if (r && r.opened === false) setBanner({ type: "err", text: r.detail || tRc("当前环境无法唤起文件管理器，请复制路径手动打开") });
          else if (target === "bundle") setBanner({ type: "ok", text: tRc("已定位物料压缩包：") + (r.path || "") });
        } catch (e) { setBanner({ type: "err", text: tRc("打开产物失败：") + e.message }); }
        finally { setBusyAction(""); }
      }

      function toggleMod(id) { setMods(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]); }

      async function switchTab(id) {
        if (id === tab) return;
        if (tab === "config" && configDirtyRef.current && !(await uiConfirm({ title: tRc("离开配置页签"), message: tRc("「路径与参数配置」有未保存的修改，确定要离开吗？"), okText: tRc("离开") }))) return;
        setTab(id);
        if (id === "tasks") refreshTasks();
      }

      const warnings = [];
      if (wsDir.trim() && wsInspect && !wsInspect.error && inspectedDir === wsDir.trim()) {
        for (const key of ["backend", "frontend"]) {
          const info = wsInspect[key];
          if (!info || !info.exists) continue;
          if (key === "backend" && !bEnabled) continue;
          if (key === "frontend" && !fEnabled) continue;
          const tb = key === "backend" ? (bBranch || defaultBranch) : (fBranch || defaultBranch);
          const name = key === "backend" ? tRc("后端") : tRc("前端");
          if (info.dirty && info.branch === tb) warnings.push(name + tRc(" 当前就在目标分支 ") + tb + tRc(" 且存在未提交改动——本地模式下这些未提交改动也会被打进包里！"));
          else if (info.dirty && info.branch !== tb) warnings.push(name + tRc(" 当前在 ") + info.branch + tRc(" 且有未提交改动，切换到 ") + tb + tRc(" 会被后端拒绝（409）以保护现场。建议先提交/stash，或点击「干净模式打包」。"));
        }
      }
      const wsFresh = !!wsDir.trim() && !!wsInspect && inspectedDir === wsDir.trim() && !wsInspect.error;
      const isActiveDetail = detail && ["queued", "running", "cancel_requested"].includes(detail.status);
      const backendBase = String((dash && dash.webConsoleUrl) || "").replace(/\/+$/, "");
      const activeCount = tasks.filter(t => ["queued", "running"].includes(t.status)).length;
      const serviceOk = !!(dash && dash.service && dash.service.ok !== false);
      const latestSuccessTask = tasks.find(t => t.is_latest_success);
      const wsDirtyCount = (wsFresh && wsInspect) ? ["backend", "frontend"].reduce((n, k) => n + (wsInspect[k] && wsInspect[k].dirty ? 1 : 0), 0) : 0;
      const uiPort = (effective && effective.port) || 18765;
      const latestSuccessSummary = latestSuccessTask ? (latestSuccessTask.plan_summary || {}) : null;
      const latestSuccessHint = latestSuccessTask
        ? [(latestSuccessSummary && latestSuccessSummary.environment || "test").toUpperCase(), ((latestSuccessSummary && latestSuccessSummary.backend && latestSuccessSummary.backend.branch) || (latestSuccessSummary && latestSuccessSummary.frontend && latestSuccessSummary.frontend.branch) || "-"), String(latestSuccessTask.created_at || "").replace("T", " ").slice(5, 16)].filter(Boolean).join(" · ")
        : tRc("完成一次成功构建后会在这里显示");

      return h("div", { className: "rc-root" },
        h("style", null, CSS),

        h("div", { className: "rc-header" },
          h("div", { className: "rc-hero" },
            h("div", { style: { display: "flex", alignItems: "center", gap: 14 } },
              h("div", { className: "rc-logo" }, h(Icon, { name: "rocket", size: 23, strokeWidth: 2 })),
              h("div", null,
                h("h2", { className: "rc-title" }, tRc("打包中心")),
                h("div", { className: "rc-subtitle" },
                  h("span", { className: "rc-pill", style: serviceOk ? { background: T.okBg, color: T.ok } : { background: T.mutedBg, color: T.sub } },
                    h("span", { className: "rc-dot" + (serviceOk ? " rc-dot-pulse" : ""), style: { background: serviceOk ? T.ok : T.dim } }),
                    serviceOk ? tRc("本地打包引擎运行中") : tRc("正在连接打包引擎…")),
                  h("span", null, tRc("内部端口 ") + ((effective && effective.port) || 18765)),
                  defaultBranch && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, h(Icon, { name: "branch", size: 11 }), tRc("默认 ") + defaultBranch)
                )
              )
            ),
            h("div", { className: "rc-lang-seg", title: "切换语言 / Switch language", style: { display: "inline-flex", alignItems: "center" } },
              h("span", { className: "rc-lang-thumb" + (rcLang === "en" ? " rc-lang-thumb-en" : "") }),
              h("button", { type: "button", className: "rc-lang-opt" + (rcLang === "zh" ? " rc-lang-opt-on" : ""), onClick: () => setRcLang("zh") }, "中文"),
              h("button", { type: "button", className: "rc-lang-opt" + (rcLang === "en" ? " rc-lang-opt-on" : ""), onClick: () => setRcLang("en") }, "EN")),
            h("button", { className: "rc-btn", onClick: () => { refreshDashboard(wsDir); refreshTasks(); loadBranches(wsDir); }, disabled: loading },
              h("span", { className: loading ? "rc-spin" : "", style: { display: "inline-flex" } }, h(Icon, { name: "refresh", size: 14 })), loading ? tRc("刷新中…") : tRc("刷新状态"))
          ),
          h("div", { className: "rc-tabs" },
            [["build", tRc("打包工作台"), "rocket"], ["git", tRc("Git 提交历史"), "branch"], ["tasks", tRc("任务与日志") + (activeCount ? " (" + activeCount + ")" : ""), "terminal"], ["config", tRc("路径与参数配置"), "settings"]].map(([id, label, icon]) =>
              h("button", { key: id, className: "rc-tab" + (tab === id ? " rc-tab-active" : ""), onClick: () => switchTab(id) }, h(Icon, { name: icon, size: 15 }), label)
            )
          )
        ),

        banner && h("div", { className: "rc-banner " + (banner.type === "ok" ? "rc-banner-ok" : banner.type === "warn" ? "rc-banner-warn" : "rc-banner-err"), style: { margin: "8px 16px 0" } },
          h("div", { style: { flex: 1, whiteSpace: "pre-wrap", wordBreak: "break-word" } },
            h("div", null, banner.text),
            tab !== "git" && banner.is409 && h("div", { style: { marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" } },
              h("button", { className: "rc-btn rc-btn-sm", onClick: () => { setWsDir(""); setWsInspect(null); setInspectedDir(""); doStartBuild({ cleanMode: true }); } }, h(Icon, { name: "shield", size: 12 }), tRc("改用干净 worktree 模式打包远程代码")),
              h("button", { className: "rc-btn rc-btn-sm", onClick: doInspect }, tRc("重新检查工作区"))
            )
          ),
          h("button", { className: "rc-btn rc-btn-sm", style: { padding: "2px 6px", background: "transparent", border: "none" }, onClick: () => setBanner(null) }, h(Icon, { name: "x", size: 14 }))
        ),
        h(ConfirmHost, null),
        tab === "git" && h("div", { className: "rc-body", style: { paddingTop: 12, paddingBottom: 14, overflow: "hidden", display: "flex", flexDirection: "column" } },
          h("div", { style: { maxWidth: 1760, margin: "0 auto", width: "100%", flex: 1, minHeight: 0, display: "flex", flexDirection: "column" } },
            h(GitPanel, { workspaceDir: effective && effective.workspaceDir || "", effective: effective || {}, setBanner: setBanner })
          )
        ),
        tab !== "git" && h("div", { className: "rc-body rc-scroll" },
          h("div", { className: "rc-wrap" },
            tab === "build" && h("div", null,
              h("div", { className: "rc-stats" },
                [
                  { icon: "server", tone: "ok", label: tRc("本地打包引擎"), value: serviceOk ? tRc("运行中") : tRc("连接中…"), hint: tRc("内部端口 ") + uiPort + tRc(" · 本机服务") },
                  { icon: "branch", tone: "brand", label: tRc("默认打包分支"), value: defaultBranch || "-", hint: defaultBranch ? tRc("当前项目生效：") + defaultBranch : tRc("可在下方切换并保存") },
                  { icon: "folder", tone: wsDirtyCount ? "warn" : "brand", label: tRc("当前工作区"), value: !wsDir.trim() ? tRc("干净 worktree 模式") : (wsFresh ? (wsDirtyCount ? wsDirtyCount + tRc(" 个项目有未提交改动") : tRc("工作区干净")) : tRc("待检查")), hint: wsDir.trim() || tRc("留空时使用远端干净隔离 worktree 打包") },
                  { icon: "clock", tone: latestSuccessTask ? "ok" : "brand", label: tRc("最近成功构建"), value: latestSuccessTask ? "#" + latestSuccessTask.task_id.slice(0, 8) : tRc("暂无成功记录"), hint: latestSuccessHint, onClick: latestSuccessTask ? () => { logOffsetRef.current = 0; setSelectedId(latestSuccessTask.task_id); switchTab("tasks"); } : null },
                ].map((s, i) => h("div", { key: "stat-" + i, className: "rc-stat" + (s.onClick ? " rc-stat-click" : ""), onClick: s.onClick || undefined, title: s.onClick ? tRc("打开该构建的任务详情与日志") : s.hint },
                  h("div", { className: "rc-stat-icon rc-stat-tone-" + s.tone }, h(Icon, { name: s.icon, size: 18 })),
                  h("div", { className: "rc-stat-body" },
                    h("div", { className: "rc-stat-label" }, s.label),
                    h("div", { className: "rc-stat-value" }, s.value),
                    h("div", { className: "rc-stat-hint" }, s.hint)
                  )
                ))
              ),
              h("div", { className: "rc-card" },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-step" }, "1"), tRc("工作区与默认打包分支")),
                  h("span", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)" } }, tRc("分支列表实时来自远程仓库，可直接下拉选择或搜索"))
                ),
                h("div", { className: "rc-grid2" },
                  h("div", { style: { background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-bg-layer-2))", borderRadius: 11, padding: "12px 14px", border: "1px solid var(--dsw-alias-border-l2)" } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 } },
                      h("label", { className: "rc-label", style: { marginBottom: 0, display: "flex", alignItems: "center", gap: 6 } }, h(Icon, { name: "star", size: 13 }), tRc("默认打包分支（保存后仅当前项目生效）")),
                      h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)" } }, tRc("生效：") + ((effective && effective.defaultBranch) || defaultBranch || "-"))
                    ),
                    h("div", { style: { display: "flex", gap: 8 } },
                      h("div", { style: { flex: 1, minWidth: 0 } },
                        h(BranchPicker, { value: defaultBranch, onChange: v => setDefaultBranch(v), branches: branches.backend || [], placeholder: tRc("选择或输入默认分支"), onRefresh: () => loadBranches(wsDir), loading: branchesLoading })
                      ),
                      h("button", { className: "rc-btn-primary", style: { padding: "8px 14px" }, disabled: busyAction !== "" || !defaultBranch, onClick: () => saveDefaultBranch() }, busyAction === "saveDefault" ? tRc("保存中…") : tRc("设为默认分支"))
                    ),
                    h("div", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)", marginTop: 8 } }, tRc("保存后仅对当前项目生效；未设置时自动采用仓库探测的默认分支（origin/HEAD），无可用项目时回退全局默认。"))
                  ),
                  h("div", { style: { background: "var(--dsw-alias-bg-layer-2)", borderRadius: 11, padding: "12px 14px", border: "1px solid var(--dsw-alias-border-l2)" } },
                    h("label", { className: "rc-label", style: { display: "flex", alignItems: "center", gap: 6 } }, h(Icon, { name: "folder", size: 13 }), tRc("工作区目录（可选）")),
                    h("div", { style: { display: "flex", gap: 8 } },
                      h("input", { className: "rc-input", style: { flex: 1 }, value: wsDir, placeholder: tRc("留空 = 干净隔离 worktree 打包远端代码"), onChange: e => { setWsDir(e.target.value); setWsInspect(null); } }),
                      h("button", { className: "rc-btn", disabled: busyAction === "inspect", onClick: doInspect }, busyAction === "inspect" ? "…" : tRc("检查")),
                      wsDir && h("button", { className: "rc-btn", title: tRc("清空路径，使用干净 worktree 打包远端已提交代码"), onClick: () => { setWsDir(""); setWsInspect(null); setInspectedDir(""); } }, tRc("干净模式"))
                    )
                  )
                ),

                wsDir.trim() && wsInspect && wsInspect.error && h("div", { className: "rc-banner rc-banner-err", style: { marginTop: 12, marginBottom: 0 } },
                  h("span", null, tRc("工作区检查报错：") + wsInspect.error)
                ),
                wsDir.trim() && wsInspect && !wsInspect.error && !wsFresh && h("div", { className: "rc-banner rc-banner-warn", style: { marginTop: 12, marginBottom: 0 } },
                  h("span", { className: "rc-banner-warn-inner" }, tRc("工作区路径已修改，点击右侧「检查」查看最新分支与未提交改动状态。"))
                ),
                wsFresh && wsInspect && h("div", { style: { display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 } },
                  [["backend", tRc("后端")], ["frontend", tRc("前端")]].map(([k, label]) => {
                    const info = wsInspect[k];
                    if (!info || !info.exists) return h("span", { key: k, className: "rc-pill", style: { background: T.mutedBg, color: T.dim } }, label + tRc("目录未找到"));
                    return h("div", { key: k, style: { display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-layer-2)", border: "1px solid var(--dsw-alias-border-l2)", fontSize: 12, flexWrap: "wrap" } },
                      h(Icon, { name: "branch", size: 13 }),
                      h("span", { style: { fontWeight: 600, color: "var(--dsw-alias-label-primary)" } }, label + "：" + info.branch),
                      h("span", { style: { fontFamily: "monospace", color: "var(--dsw-alias-label-tertiary)", fontSize: 11 } }, String(info.head || "").slice(0, 7)),
                      h("span", { className: "rc-pill", style: info.dirty ? { background: T.warnBg, color: T.warn } : { background: T.okBg, color: T.ok }, padding: "1px 8px" }, info.dirty ? tRc("有未提交改动") : tRc("工作区干净")),
                      k === "frontend" && h("span", { style: { fontSize: 11, color: info.has_node_modules ? T.ok : T.warn } }, info.has_node_modules ? tRc("依赖已装") : tRc("需装依赖"))
                    );
                  })
                ),
                warnings.map((w, i) => h("div", { key: i, className: "rc-banner rc-banner-warn", style: { marginTop: 10, marginBottom: 0 } },
                  h("div", { style: { display: "flex", gap: 8, alignItems: "flex-start" } }, h(Icon, { name: "alert", size: 15 }), h("span", { className: "rc-banner-warn-inner" }, w))
                ))
              ),

              h("div", { className: "rc-card" },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-step" }, "2"), tRc("选择打包环境与构建内容")),
                  h("div", { className: "rc-seg" },
                    [["test", tRc("test · 测试打包")], ["prod", tRc("prod · 生产打包")]].map(([v, label]) =>
                      h("button", { key: v, className: "rc-seg-btn" + (env === v ? " rc-seg-active" : ""), onClick: () => setEnv(v) }, h(Icon, { name: "shield", size: 13 }), label)
                    )
                  )
                ),
                env === "prod" && h("div", { className: "rc-banner rc-banner-warn", style: { marginBottom: 14 } }, h(Icon, { name: "alert", size: 15 }), h("span", { className: "rc-banner-warn-inner" }, tRc("生产打包仅允许生产分支（") + (policy.productionBranch || "main-dev") + tRc("），归档与独立分支会被策略拒绝。"))),

                h("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: 14 } },

                  // Backend card: branch picker ALWAYS visible & editable
                  h("div", { style: { border: "1px solid " + (bEnabled ? "color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, var(--dsw-alias-border-l2))" : "var(--dsw-alias-border-l2)"), borderRadius: 12, padding: 14, background: bEnabled ? "transparent" : "var(--dsw-alias-bg-layer-2)" } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12, flexWrap: "wrap" } },
                      h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontWeight: 650, fontSize: 13.5 } },
                        h("span", { className: "rc-icon-box" }, h(Icon, { name: "server", size: 15 })),
                        tRc("后端打包"),
                      ),
                      h("button", {
                        type: "button",
                        className: "rc-btn rc-btn-sm",
                        style: bEnabled
                          ? { background: T.brandBg, color: T.brand, borderColor: "color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent)", fontWeight: 650 }
                          : { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", borderColor: "var(--dsw-alias-border-l2)" },
                        onClick: () => setBEnabled(!bEnabled),
                      },
                        h(Icon, { name: bEnabled ? "check" : "x", size: 13 }), bEnabled ? tRc("打包后端") : tRc("不打包后端")
                      )
                    ),
                    h("div", { style: { marginBottom: 12 } },
                      h("label", { className: "rc-label" }, tRc("后端打包分支（直接选择或搜索）")),
                      h(BranchPicker, { value: bBranch, onChange: v => { setBBranch(v); setBEnabled(true); }, branches: branches.backend || [], placeholder: defaultBranch || tRc("选择后端分支"), onRefresh: () => loadBranches(wsDir), loading: branchesLoading })
                    ),
                    bEnabled
                      ? h("div", null,
                          h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap", gap: 6 } },
                            h("span", { className: "rc-label", style: { marginBottom: 0 } }, mods.length ? tRc("已选 ") + mods.length + tRc(" 个模块") : tRc("不勾 = 全部模块")),
                            h("div", { style: { display: "flex", gap: 6 } },
                              h("button", { className: "rc-btn rc-btn-sm", onClick: () => setMods([]) }, tRc("全部模块")),
                              h("button", { className: "rc-btn rc-btn-sm", onClick: () => setMods(modulesMeta.map(m => m.id)) }, tRc("全选"))
                            )
                          ),
                          h("div", { style: { display: "flex", flexWrap: "wrap", gap: 7 } },
                            modulesMeta.map(m => {
                              const on = mods.includes(m.id);
                              return h("button", { key: m.id, className: "rc-chip" + (on ? " rc-chip-on" : ""), style: { flex: "1 1 135px" }, onClick: () => { setBEnabled(true); toggleMod(m.id); }, title: m.reactor || m.id },
                                h("span", { className: "rc-chip-check" }, on ? h(Icon, { name: "check", size: 11, strokeWidth: 3 }) : null),
                                h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, m.label || m.id)
                              );
                            })
                          )
                        )
                      : h("div", { style: { padding: "10px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-base)", fontSize: 12, color: "var(--dsw-alias-label-secondary)", border: "1px dashed var(--dsw-alias-border-l2)" } }, tRc("本次跳过后端打包。选好分支或点击右上角「打包后端」即可加入。"))
                  ),

                  // Frontend card: branch picker ALWAYS visible & editable (same as backend)
                  h("div", { style: { border: "1px solid " + (fEnabled ? "color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, var(--dsw-alias-border-l2))" : "var(--dsw-alias-border-l2)"), borderRadius: 12, padding: 14, background: fEnabled ? "transparent" : "var(--dsw-alias-bg-layer-2)" } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12, flexWrap: "wrap" } },
                      h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontWeight: 650, fontSize: 13.5 } },
                        h("span", { className: "rc-icon-box" }, h(Icon, { name: "layers", size: 15 })),
                        tRc("前端打包"),
                      ),
                      h("button", {
                        type: "button",
                        className: "rc-btn rc-btn-sm",
                        style: fEnabled
                          ? { background: T.brandBg, color: T.brand, borderColor: "color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent)", fontWeight: 650 }
                          : { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", borderColor: "var(--dsw-alias-border-l2)" },
                        onClick: () => setFEnabled(!fEnabled),
                      },
                        h(Icon, { name: fEnabled ? "check" : "x", size: 13 }), fEnabled ? tRc("打包前端") : tRc("启用前端打包")
                      )
                    ),
                    h("div", { style: { marginBottom: 12 } },
                      h("label", { className: "rc-label" }, tRc("前端打包分支（选择分支会自动启用前端打包）")),
                      h(BranchPicker, { value: fBranch, onChange: v => { setFBranch(v); setFEnabled(true); }, branches: branches.frontend || [], placeholder: defaultBranch || tRc("选择前端分支"), onRefresh: () => loadBranches(wsDir), loading: branchesLoading })
                    ),
                    fEnabled
                      ? h("div", { style: { padding: "9px 12px", borderRadius: 9, background: T.brandBg, color: T.brand, fontSize: 12, lineHeight: 1.5 } }, tRc("✓ 已加入本次构建 · Windows 自动用 build:win，macOS/Linux 自动用 build（按 OS 自动匹配脚本）"))
                      : h("div", { style: { padding: "10px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-base)", fontSize: 12, color: "var(--dsw-alias-label-secondary)", border: "1px dashed var(--dsw-alias-border-l2)" } }, tRc("本次暂不打包前端（前端代码未改动时可跳过）。选上面分支或点「启用前端打包」即加入。"))
                  )
                )
              ),

              h("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" } },
                h("button", { className: "rc-btn-primary", disabled: busyAction !== "", onClick: () => doStartBuild() }, h(Icon, { name: "rocket", size: 16 }), busyAction === "build" ? tRc("启动中… (") + elapsedSec + "s)" : tRc("开始打包")),
                h("button", { className: "rc-btn", style: { padding: "10px 16px" }, disabled: busyAction !== "", onClick: doPreview }, h(Icon, { name: "terminal", size: 15 }), busyAction === "preview" ? tRc("预演中… (") + elapsedSec + "s)" : tRc("预览打包命令")),
                h("span", { style: { fontSize: 12, color: "var(--dsw-alias-label-secondary)" } }, wsDir.trim() ? tRc("当前模式：本地工作区打包（请留意未提交改动提示）") : tRc("当前模式：干净 worktree 打包远程已提交代码"))
              ),

              preview && h("div", { className: "rc-card" },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-icon-box" }, h(Icon, { name: "terminal", size: 14 })), tRc("打包命令预演（不执行构建）")),
                  h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const ok = await copyText(preview.command_text || ""); setBanner(ok ? { type: "ok", text: tRc("已复制预演命令") } : { type: "warn", text: tRc("复制失败，请手动选中复制") }); } }, h(Icon, { name: "copy", size: 12 }), tRc("复制命令"))
                ),
                h("div", { className: "rc-term-body rc-scroll", style: { height: "auto", maxHeight: 240 } }, preview.command_text || JSON.stringify(preview, null, 2)),
                preview.plan && h("div", { style: { marginTop: 10, fontSize: 12, color: "var(--dsw-alias-label-secondary)", display: "flex", gap: 12, flexWrap: "wrap" } },
                  preview.plan.backend && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, tRc("后端 ") + preview.plan.backend.branch + " @ " + preview.plan.backend.short_sha),
                  preview.plan.frontend && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, tRc("前端 ") + preview.plan.frontend.branch + " @ " + preview.plan.frontend.short_sha)
                )
              )
            ),

            tab === "tasks" && h("div", { className: "rc-tasks-grid" },
              h("div", { className: "rc-card", style: { marginBottom: 0 } },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-icon-box" }, h(Icon, { name: "clock", size: 14 })), tRc("构建历史")),
                  h("button", { className: "rc-btn rc-btn-sm", onClick: refreshTasks }, tRc("刷新"))
                ),
                tasks.length === 0 ? h("div", { style: { padding: "24px 6px", textAlign: "center", color: "var(--dsw-alias-label-tertiary)", fontSize: 12 } }, tRc("暂无构建记录，去「打包工作台」发起一次吧")) :
                  h("div", { className: "rc-scroll rc-task-history-scroll" },
                    tasks.map(t => {
                      const sm = statusMeta(t.status);
                      const ps = t.plan_summary || {};
                      return h("div", { key: t.task_id, className: "rc-task-item" + (t.task_id === selectedId ? " rc-task-on" : ""), onClick: () => { logOffsetRef.current = 0; setSelectedId(t.task_id); } },
                        h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 5, marginBottom: 5 } },
                          h("div", { style: { display: "flex", alignItems: "center", gap: 5, minWidth: 0 } },
                            h("span", { style: { fontWeight: 600, fontSize: 12.5 } }, (ps.environment || "test").toUpperCase() + " · " + t.task_id.slice(0, 8)),
                            t.is_latest_success && h("span", { className: "rc-pill", title: t.delete_block_reason || tRc("最近一次成功构建默认保留，不可删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 7px", fontSize: 10.5 } }, tRc("最近成功 · 保留")),
                            !t.is_latest_success && !t.can_delete && ["queued", "running", "cancel_requested"].includes(t.status) && h("span", { className: "rc-pill", title: t.delete_block_reason || tRc("构建仍在进行中，必须保留，不能删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 7px", fontSize: 10.5 } }, tRc("进行中 · 保留"))
                          ),
                          h("div", { style: { display: "flex", alignItems: "center", gap: 5, flexShrink: 0 } },
                            h("span", { className: "rc-pill", style: { background: sm.bg, color: sm.color, padding: "1px 8px", boxShadow: sm.glow || "none" } }, h("span", { className: "rc-dot" + (sm.pulse ? " rc-dot-pulse" : ""), style: { background: sm.dot } }), sm.text),
                            t.can_delete && h("button", { type: "button", className: "rc-btn rc-btn-danger rc-btn-sm", style: { padding: "2px 5px", fontSize: 10.5 }, disabled: busyAction === "delete", title: tRc("删除此历史构建记录及其产物目录（不可恢复）"), "aria-label": tRc("删除历史构建 ") + t.task_id.slice(0, 8), onClick: async e => { e.stopPropagation(); await doDeleteTask(t); } }, h(Icon, { name: "trash", size: 11 }))
                          )
                        ),
                        h("div", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } },
                          [ps.backend ? tRc("后端(") + (ps.backend.modules || []).join(",") + ")" : null, ps.frontend ? tRc("前端") : null].filter(Boolean).join(" + ") || "-"),
                        h("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", marginTop: 3 } }, String(t.started_at || t.created_at || "").replace("T", " ").slice(5, 19))
                      );
                    })
                  )
                ,

              detail && detail.artifacts && detail.artifacts.length > 0 && h("div", { className: "rc-task-arts" },
                  h("div", { className: "rc-label" }, tRc("构建产物（") + detail.artifacts.length + "）"),
                  detail.artifacts.map((a, i) => h("div", { key: i, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "8px 10px", borderRadius: 9, background: "var(--dsw-alias-bg-layer-2)", marginBottom: 6 } },
                    h("div", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 } },
                      h("span", { className: "rc-icon-box", style: { width: 26, height: 26 } }, h(Icon, { name: "package", size: 14 })),
                      h("div", { style: { minWidth: 0 } },
                        h("div", { style: { fontSize: 12, fontWeight: 600 } }, a.name, h("span", { style: { fontWeight: 400, color: "var(--dsw-alias-label-secondary)", marginLeft: 8 } }, fmtSize(a.size))),
                        h("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", wordBreak: "break-all" } }, a.path)
                      )
                    ),
                    h("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } },
                      a.id && backendBase && h("a", { className: "rc-btn rc-btn-sm", href: backendBase + "/api/artifacts/" + a.id + "/download", style: { textDecoration: "none" }, title: tRc("在浏览器中下载该物料") }, h(Icon, { name: "download", size: 11 }), tRc("下载")),
                      h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const ok = await copyText(a.path); setBanner(ok ? { type: "ok", text: tRc("已复制产物路径：") + a.path } : { type: "warn", text: tRc("复制失败，请手动选中路径复制") }); } }, h(Icon, { name: "copy", size: 11 }), tRc("复制"))
                    )
                  ))
                )
              ),

              h("div", { className: "rc-card", style: { marginBottom: 0 } },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" },
                    h("span", { className: "rc-icon-box" }, h(Icon, { name: "terminal", size: 14 })),
                    tRc("构建详情与实时日志"),
                    detail && h("span", { className: "rc-pill", style: { background: statusMeta(detail.status).bg, color: statusMeta(detail.status).color, boxShadow: statusMeta(detail.status).glow || "none" } }, statusMeta(detail.status).text),
                    detail && detail.is_latest_success && h("span", { className: "rc-pill", title: detail.delete_block_reason || tRc("最近一次成功构建默认保留，不可删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 8px" } }, tRc("最近成功 · 默认保留")),
                    detail && !detail.is_latest_success && !detail.can_delete && isActiveDetail && h("span", { className: "rc-pill", title: detail.delete_block_reason || tRc("构建仍在进行中，必须保留，不能删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 8px" } }, tRc("进行中 · 保留"))
                  ),
                  selectedId && h("div", { style: { display: "flex", gap: 7, flexWrap: "wrap" } },
                    h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const lg = await runTool("rc_logs", { task_id: selectedId, tail_bytes: 65536 }); setLogText(lg.content || ""); logOffsetRef.current = lg.offset || 0; autoScrollRef.current = true; if (logBoxRef.current) logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight; } }, tRc("拉到底部")),
                    backendBase && h("a", { className: "rc-btn rc-btn-sm", href: backendBase + "/api/builds/" + encodeURIComponent(selectedId) + "/log/download", style: { textDecoration: "none" }, title: tRc("在浏览器中下载该任务的完整构建日志") }, h(Icon, { name: "download", size: 12 }), tRc("下载日志")),
                    h("button", { className: "rc-btn rc-btn-sm", disabled: busyAction === "open", onClick: () => doOpen("folder") }, h(Icon, { name: "folder", size: 12 }), tRc("产物目录")),
                    h("button", { className: "rc-btn rc-btn-sm", disabled: busyAction === "open", onClick: () => doOpen("bundle") }, h(Icon, { name: "package", size: 12 }), tRc("物料包")),
                    detail && detail.can_delete && h("button", { className: "rc-btn rc-btn-danger rc-btn-sm", disabled: busyAction === "delete", title: tRc("删除此历史构建记录及其产物目录（不可恢复）"), onClick: () => doDeleteTask(detail) }, h(Icon, { name: "trash", size: 11 }), busyAction === "delete" ? tRc("删除中…") : tRc("删除历史构建")),
                    isActiveDetail && h("button", { className: "rc-btn rc-btn-danger rc-btn-sm", onClick: doCancel }, h(Icon, { name: "stop", size: 11 }), tRc("取消构建"))
                  )
                ),
                isActiveDetail && h("div", { className: "rc-progress", style: { marginBottom: 12 } }, h("div", { className: "rc-progress-bar" })),
                detail && detail.error && h("div", { className: "rc-banner rc-banner-err" }, h("span", null, tRc("失败原因：") + detail.error)),
                logErr && h("div", { style: { fontSize: 11.5, color: T.warn, marginBottom: 6 } }, logErr),
                selectedId ? h("div", { className: "rc-term-body rc-scroll rc-task-log-term", ref: logBoxRef, onScroll: e => { const el = e.currentTarget; autoScrollRef.current = (el.scrollHeight - el.scrollTop - el.clientHeight) < 40; } }, logText || tRc("正在加载日志…")) : h("div", { style: { padding: 40, textAlign: "center", color: "var(--dsw-alias-label-tertiary)" } }, tRc("请选择左侧任务查看日志与产物"))
              ),
            ),

            tab === "config" && h(ProjectReposPanel, { sessionCwd }),
            tab === "config" && h(PolicyPanel, {}),
            tab === "config" && h(ConfigPanel, {
              effective,
              onDirtyChange: (d) => { configDirtyRef.current = d; },
              onSaved: async () => { await refreshDashboard(wsDir); },
            })
          )
        )
      );
    }

    return {
      inject: ["slots"],
      apply(ctx) {
        ctx.slots.inject("conversation.view", () => ctx.slots.register({
          name: "conversation.view",
          id: "release-center",
          order: 20,
          label: () => tRc("打包中心"),
        }, ReleaseCenterView));
      },
    };
  },
});
