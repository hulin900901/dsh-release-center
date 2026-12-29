<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { http } from './api'
import type { BuildsView, Commit, CommitDetail, RefInfo, Repo, RuntimeInfo, Task, WorkspaceInspect } from './types'
import { copyText, isActiveTask, policyBadgeClass } from './utils/task'
import AppIcon from './components/AppIcon.vue'
import BuildsWorkspace from './components/BuildsWorkspace.vue'
import CommitGraph from './CommitGraph.vue'

const username = ref('admin')
const authLoading = ref(true)
const activeTab = ref<'git' | 'builds'>('git')

const repos = ref<Repo[]>([])
const selectedRepo = ref('backend')
const branchKeyword = ref('')
const allBranches = ref(false)
const currentBranch = ref('main-dev')
const syncingTarget = ref<'' | 'one' | 'all'>('')
const loadingCommits = ref(false)
const hasMore = ref(false)
const nextSkip = ref<number | null>(null)
const commits = ref<Commit[]>([])
const selectedCommitSha = ref('')
const commitDetail = ref<CommitDetail | null>(null)
const loadingDetail = ref(false)
const refsByRepo = reactive<Record<string, { branches: RefInfo[]; tags: RefInfo[] }>>({})
const buildRefs = reactive<Record<string, { branches: RefInfo[]; tags: RefInfo[] }>>({})

const drawerVisible = ref(false)
const previewLoading = ref(false)
const previewText = ref('')
const submitLoading = ref(false)
const formError = ref('')

const workspaceRef = ref<InstanceType<typeof BuildsWorkspace> | null>(null)
const latestTasks = ref<Task[]>([])
const activeTasks = computed(() => latestTasks.value.filter(isActiveTask))
const syncing = computed(() => syncingTarget.value !== '')

const form = reactive({
  workspace_dir: '',
  environment: 'test',
  note: '',
  backend: { enabled: true, branch: 'main-dev', expected_sha: '', modules: [] as string[] },
  frontend: { enabled: true, branch: 'main-dev', expected_sha: '' },
})

const runtimeInfo = ref<RuntimeInfo | null>(null)
const workspaceInspect = ref<WorkspaceInspect | null>(null)
const workspaceInspectError = ref('')
const workspaceInspectLoading = ref(false)
let workspaceInspectTimer: number | undefined

const fileManagerName = computed(() => {
  if (runtimeInfo.value?.platform === 'darwin') return 'Finder'
  if (runtimeInfo.value?.platform === 'win32') return '资源管理器'
  return '文件管理器'
})

const workspacePlaceholder = computed(() => runtimeInfo.value?.platform === 'win32'
  ? '例如：D:\\workspace\\demo'
  : '例如：/Users/你的用户名/workspace/demo')

const currentRepo = computed(() => repos.value.find((item) => item.id === selectedRepo.value))
const currentRefs = computed(() => refsByRepo[selectedRepo.value] || { branches: [], tags: [] })
const filteredBranches = computed(() => {
  const keyword = branchKeyword.value.trim().toLowerCase()
  return currentRefs.value.branches.filter((item) => {
    const text = `${item.branch} ${item.subject}`.toLowerCase()
    return !keyword || text.includes(keyword)
  })
})

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : '操作失败'
}

async function loadRefs(repoId: string) {
  const { data } = await http.get(`/repos/${repoId}/refs`, { params: { workspace_dir: form.workspace_dir || undefined } })
  refsByRepo[repoId] = data
}

async function selectRepo(repoId: string) {
  if (selectedRepo.value === repoId && commits.value.length) return
  selectedRepo.value = repoId
  const repo = repos.value.find((item) => item.id === repoId)
  currentBranch.value = repo?.default_branch || 'main-dev'
  allBranches.value = false
  branchKeyword.value = ''
  if (!refsByRepo[repoId]) await loadRefs(repoId)
  await loadCommits(true)
}

async function loadCommits(reset = false) {
  loadingCommits.value = true
  try {
    const skip = reset ? 0 : nextSkip.value || 0
    const { data } = await http.get(`/repos/${selectedRepo.value}/commits`, {
      params: {
        ref: allBranches.value ? undefined : `refs/heads/${currentBranch.value}`,
        all_refs: allBranches.value,
        skip,
        limit: 80,
        workspace_dir: form.workspace_dir || undefined,
      },
    })
    commits.value = reset ? data.items : [...commits.value, ...data.items]
    hasMore.value = data.has_more
    nextSkip.value = data.next_skip
    if (reset) {
      commitDetail.value = null
      if (data.items.length) await selectCommit(data.items[0])
    }
  } catch (error) {
    ElMessage.error(errorText(error))
  } finally {
    loadingCommits.value = false
  }
}

async function selectBranch(branch: string) {
  if (currentBranch.value === branch && !allBranches.value) return
  currentBranch.value = branch
  allBranches.value = false
  await loadCommits(true)
}

async function selectCommit(commit: Commit) {
  selectedCommitSha.value = commit.sha
  loadingDetail.value = true
  try {
    const { data } = await http.get(`/repos/${selectedRepo.value}/commits/${commit.sha}`, { params: { workspace_dir: form.workspace_dir || undefined } })
    commitDetail.value = data
  } catch (error) {
    ElMessage.error(errorText(error))
  } finally {
    loadingDetail.value = false
  }
}

async function syncSelected() {
  syncingTarget.value = 'one'
  try {
    await http.post(`/repos/${selectedRepo.value}/sync`)
    await loadRefs(selectedRepo.value)
    await loadCommits(true)
    ElMessage.success(`${currentRepo.value?.name || ''}同步完成`)
  } catch (error) {
    ElMessage.error(errorText(error))
  } finally {
    syncingTarget.value = ''
  }
}

async function syncAll() {
  syncingTarget.value = 'all'
  try {
    for (const repo of repos.value) {
      await http.post(`/repos/${repo.id}/sync`)
      await loadRefs(repo.id)
    }
    await loadCommits(true)
    ElMessage.success('两个远端仓库均已同步')
  } catch (error) {
    ElMessage.error(errorText(error))
  } finally {
    syncingTarget.value = ''
  }
}

async function loadBuildRefs(key: 'backend' | 'frontend') {
  const params = form.workspace_dir.trim() ? { workspace_dir: form.workspace_dir.trim() } : undefined
  const { data } = await http.get(`/repos/${key}/refs`, { params })
  buildRefs[key] = data
}

async function refreshBranchSha(key: 'backend' | 'frontend') {
  const component = form[key]
  if (!component.branch.trim()) return
  const params = form.workspace_dir.trim() ? { workspace_dir: form.workspace_dir.trim() } : undefined
  const { data } = await http.get(`/repos/${key}/branches/${encodeURIComponent(component.branch)}/latest`, { params })
  component.expected_sha = data.commit.sha
}

function branchOptions(key: 'backend' | 'frontend'): RefInfo[] {
  return buildRefs[key]?.branches?.length ? buildRefs[key].branches : (refsByRepo[key]?.branches || [])
}

function selectAllBackendModules() {
  form.backend.modules = repos.value.find((item) => item.id === 'backend')?.modules.map((item) => item.id) || []
}

function onWorkspaceDirInput() {
  workspaceInspect.value = null
  workspaceInspectError.value = ''
  previewText.value = ''
  if (workspaceInspectTimer !== undefined) window.clearTimeout(workspaceInspectTimer)
  workspaceInspectTimer = window.setTimeout(async () => {
    await inspectWorkspaceDir()
    if (workspaceInspect.value?.exists) await refreshBuildBranches()
  }, 400)
}

async function inspectWorkspaceDir() {
  const dir = form.workspace_dir.trim()
  workspaceInspect.value = null
  workspaceInspectError.value = ''
  if (!dir) return
  workspaceInspectLoading.value = true
  try {
    const { data } = await http.get('/workspace/inspect', { params: { path: dir } })
    workspaceInspect.value = data
    if (!data.exists) workspaceInspectError.value = '该本地目录不存在，请确认路径或本机共享盘挂载情况'
  } catch (error) {
    workspaceInspectError.value = errorText(error)
  } finally {
    workspaceInspectLoading.value = false
  }
}

async function openBuild(repoId?: string, branch?: string, fromTask?: Task) {
  formError.value = ''
  previewText.value = ''
  workspaceInspect.value = null
  workspaceInspectError.value = ''
  form.workspace_dir = fromTask?.config?.workspace_dir || form.workspace_dir || runtimeInfo.value?.default_workspace_dir || ''
  if (workspaceInspectTimer !== undefined) window.clearTimeout(workspaceInspectTimer)

  if (fromTask) {
    form.environment = fromTask.config?.environment || fromTask.environment || 'test'
    form.note = fromTask.note || ''
    const backendCfg = fromTask.config?.backend
    const frontendCfg = fromTask.config?.frontend
    form.backend.enabled = backendCfg ? backendCfg.enabled : !!fromTask.plan.backend
    form.frontend.enabled = frontendCfg ? frontendCfg.enabled : !!fromTask.plan.frontend
    form.backend.branch = backendCfg?.branch || fromTask.plan.backend?.branch || 'main-dev'
    form.frontend.branch = frontendCfg?.branch || fromTask.plan.frontend?.branch || 'main-dev'
    form.backend.modules = backendCfg?.modules?.length
      ? [...backendCfg.modules]
      : fromTask.plan.backend?.modules.map((item) => item.id) || []
  } else {
    form.environment = 'test'
    form.note = ''
    form.backend.enabled = repoId !== 'frontend'
    form.frontend.enabled = repoId !== 'backend'
    form.backend.branch = repoId === 'backend' && branch ? branch : 'main-dev'
    form.frontend.branch = repoId === 'frontend' && branch ? branch : 'main-dev'
    form.backend.modules = repos.value.find((item) => item.id === 'backend')?.modules.map((item) => item.id) || []
  }

  for (const repo of repos.value) {
    if (!refsByRepo[repo.id]) {
      try {
        await loadRefs(repo.id)
      } catch {
        // 分支下拉暂缺时，提交前后端仍会给出明确校验错误。
      }
    }
  }
  drawerVisible.value = true
  void inspectWorkspaceDir()
  await refreshBuildBranches()
}

async function refreshBuildBranches() {
  formError.value = ''
  try {
    const tasksToRun: Promise<void>[] = []
    if (form.backend.enabled) {
      tasksToRun.push(loadBuildRefs('backend').then(() => refreshBranchSha('backend')))
    }
    if (form.frontend.enabled) {
      tasksToRun.push(loadBuildRefs('frontend').then(() => refreshBranchSha('frontend')))
    }
    await Promise.all(tasksToRun)
  } catch (error) {
    formError.value = errorText(error)
  }
}

async function onEnvironmentChange() {
  formError.value = ''
  previewText.value = ''
  if (form.environment === 'prod') {
    form.backend.branch = 'main-dev'
    form.frontend.branch = 'main-dev'
  }
  await refreshBuildBranches()
}

async function onBranchChange(key: 'backend' | 'frontend') {
  formError.value = ''
  previewText.value = ''
  try {
    await refreshBranchSha(key)
  } catch (error) {
    formError.value = errorText(error)
  }
}

function buildPayload() {
  return {
    workspace_dir: form.workspace_dir.trim(),
    environment: form.environment,
    note: form.note,
    backend: {
      enabled: form.backend.enabled,
      branch: form.backend.branch,
      expected_sha: form.backend.expected_sha || null,
      modules: form.backend.modules,
    },
    frontend: {
      enabled: form.frontend.enabled,
      branch: form.frontend.branch,
      expected_sha: form.frontend.expected_sha || null,
    },
  }
}

function validateForm(): string {
  if (!form.workspace_dir.trim()) return '请填写本地工程所在目录（Mac 或 Windows 本机路径）'
  if (!form.backend.enabled && !form.frontend.enabled) return '请至少启用前端或后端其中一项构建'
  if (form.backend.enabled && !form.backend.modules.length) return '后端构建至少选择一个模块'
  return ''
}

async function previewBuild() {
  const invalid = validateForm()
  if (invalid) {
    formError.value = invalid
    return
  }
  previewLoading.value = true
  formError.value = ''
  try {
    const { data } = await http.post('/builds/preview', buildPayload())
    previewText.value = data.command_text
    } catch (error) {
    formError.value = errorText(error)
    } finally {
    previewLoading.value = false
  }
}

async function submitBuild() {
  const invalid = validateForm()
  if (invalid) {
    formError.value = invalid
    return
  }
  submitLoading.value = true
  formError.value = ''
  try {
    if (form.environment === 'prod') {
      const summary = [
        form.backend.enabled ? `后端：${form.backend.branch} (${form.backend.expected_sha.slice(0, 12)})` : '',
        form.frontend.enabled ? `前端：${form.frontend.branch} (${form.frontend.expected_sha.slice(0, 12)})` : '',
      ].filter(Boolean).join('\n')
      await ElMessageBox.confirm(`确认提交生产构建？\n\n${summary}\n\n构建将锁定以上提交执行 pnpm prod 与 Maven 打包。`, '生产构建确认', {
        type: 'warning',
        confirmButtonText: '确认生产打包',
        cancelButtonText: '返回检查',
        customClass: 'rc-confirm-box',
      })
    }
    const { data } = await http.post('/builds', buildPayload())
    drawerVisible.value = false
    activeTab.value = 'builds'
    await nextTick()
    workspaceRef.value?.openTask(data.id, 'log')
    ElMessage.success('本地打包任务已创建，完成后可直接点击按钮打开物料目录')
  } catch (error) {
    if (error !== 'cancel' && error !== 'close') formError.value = errorText(error)
  } finally {
    submitLoading.value = false
  }
}

function onTasksChange(items: Task[]) {
  latestTasks.value = items
}

function onWorkspaceRoute(view: BuildsView, taskId?: string) {
  activeTab.value = 'builds'
  const nextHash = `#builds/${view}${taskId ? `/${encodeURIComponent(taskId)}` : ''}`
  if (window.location.hash !== nextHash) window.location.hash = nextHash
}

function switchMainTab(tab: 'git' | 'builds') {
  activeTab.value = tab
  const nextHash = tab === 'git' ? '#git' : (window.location.hash.startsWith('#builds') ? window.location.hash : '#builds/records')
  if (window.location.hash !== nextHash) window.location.hash = nextHash
}

function applyHashRoute() {
  const raw = window.location.hash.replace(/^#/, '')
  if (raw.startsWith('builds')) {
    const parts = raw.split('/')
    const viewPart = parts[1]
    const view: BuildsView = viewPart === 'detail' || viewPart === 'log' ? viewPart : 'records'
    const taskId = parts[2] ? decodeURIComponent(parts.slice(2).join('/')) : undefined
    activeTab.value = 'builds'
    nextTick(() => workspaceRef.value?.applyRoute(view, taskId))
  } else {
    activeTab.value = 'git'
  }
}

function openHeaderActiveTask() {
  const target = activeTasks.value[0]
  if (!target) return
  activeTab.value = 'builds'
  nextTick(() => workspaceRef.value?.openTask(target.id, 'log'))
}

async function initialize() {
  try {
    const { data: runtime } = await http.get('/runtime')
    runtimeInfo.value = runtime
    if (!form.workspace_dir && runtime.default_workspace_dir) form.workspace_dir = runtime.default_workspace_dir
  } catch {
    // 运行信息不可用时仍允许手动填写本地目录。
  }
  const { data } = await http.get('/repos')
  repos.value = data
  for (const repo of repos.value) { try { await loadRefs(repo.id) } catch {} }
  await loadCommits(true)
  try {
    const { data: taskList } = await http.get('/builds')
    latestTasks.value = taskList
  } catch {
    // 工作区挂载后也会自行拉取任务列表。
  }
}

async function copySha(sha: string) {
  const ok = await copyText(sha)
  if (ok) ElMessage.success('提交 SHA 已复制')
  else ElMessage.warning('复制失败，请手动复制')
}

onMounted(async () => {
  window.addEventListener('hashchange', applyHashRoute)
  try {
    const { data } = await http.get('/auth/me')
    username.value = data.username
    authLoading.value = false
    applyHashRoute()
    initialize().catch((err) => ElMessage.warning('仓库数据稍后自动刷新：' + errorText(err)))
  } catch (error) {
    ElMessage.error(errorText(error))
  } finally {
    authLoading.value = false
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', applyHashRoute)
  if (workspaceInspectTimer !== undefined) window.clearTimeout(workspaceInspectTimer)
})
</script>

<template>
  <div class="app-shell">
    <div v-if="authLoading" class="auth-loading">
      <div class="loading-mark" />
      <span>正在加载构建中心…</span>
    </div>

    <div v-else class="app-layout" :class="{ 'is-builds': activeTab === 'builds' }">
      <header class="topbar">
        <div class="brand" role="banner">
          <span class="brand-mark"><AppIcon name="terminal" :size="18" /></span>
          <div class="brand-text">
            <strong>前后端系统构建中心</strong>
            <small class="mono">Release Center</small>
          </div>
        </div>

        <nav class="main-nav" aria-label="主导航">
          <button type="button" :class="{ active: activeTab === 'git' }" @click="switchMainTab('git')">Git 提交视图</button>
          <button type="button" :class="{ active: activeTab === 'builds' }" @click="switchMainTab('builds')">
            任务与物料
            <span v-if="activeTasks.length" class="nav-live-badge mono"><i class="live-dot" />{{ activeTasks.length }}</span>
          </button>
        </nav>

        <div class="top-actions">
          <button
            v-if="activeTasks.length"
            type="button"
            class="global-build-chip"
            title="查看正在进行的构建日志"
            @click="openHeaderActiveTask"
          >
            <span class="chip-pulse" />
            <span class="chip-text">{{ activeTasks[0].status === 'queued' ? '排队中' : '构建中' }} · {{ activeTasks[0].plan.backend?.branch || activeTasks[0].plan.frontend?.branch }}</span>
            <span v-if="activeTasks.length > 1" class="chip-more mono">+{{ activeTasks.length - 1 }}</span>
          </button>
          <el-button type="primary" @click="openBuild()">
            <AppIcon name="plus" :size="15" class="btn-icon" />新建打包
          </el-button>
          <span class="top-sep" />
          <span class="user-name mono">{{ username }}</span>
        </div>
      </header>

      <main v-if="activeTab === 'git'" class="git-page">
        <div class="repo-bar">
          <div class="repo-switch" role="tablist" aria-label="选择仓库">
            <button v-for="repo in repos" :key="repo.id" type="button" :class="{ active: selectedRepo === repo.id }" @click="selectRepo(repo.id)">
              {{ repo.name }}
              <span class="repo-switch-sub mono">{{ repo.id }}</span>
            </button>
          </div>
          <div class="repo-actions">
            <el-checkbox v-model="allBranches" @change="loadCommits(true)">查看所有分支</el-checkbox>
            <el-button :loading="syncingTarget === 'one'" :disabled="syncing && syncingTarget !== 'one'" @click="syncSelected">同步当前仓库</el-button>
            <el-button :loading="syncingTarget === 'all'" :disabled="syncing && syncingTarget !== 'all'" @click="syncAll">同步全部仓库</el-button>
          </div>
        </div>

        <div class="git-grid">
          <aside class="git-panel branch-panel">
            <div class="panel-head compact">
              <strong>分支列表</strong>
              <span class="count-chip mono">{{ currentRefs.branches.length }}</span>
            </div>
            <div class="branch-search">
              <el-input v-model="branchKeyword" placeholder="搜索分支名称或提交说明" clearable size="small">
                <template #prefix><AppIcon name="search" :size="13" /></template>
              </el-input>
            </div>
            <div class="branch-list">
              <button
                v-for="branch in filteredBranches"
                :key="branch.full_ref"
                type="button"
                class="branch-item"
                :class="{ active: !allBranches && currentBranch === branch.branch }"
                @click="selectBranch(branch.branch!)"
              >
                <div class="branch-line">
                  <strong class="mono" :title="branch.branch">{{ branch.branch }}</strong>
                  <span class="policy-badge" :class="policyBadgeClass(branch.policy_label)">{{ branch.policy_label }}</span>
                </div>
                <p class="branch-subject">{{ branch.subject }}</p>
              </button>
              <div v-if="!filteredBranches.length" class="branch-empty">暂无匹配分支，可尝试同步远端仓库</div>
            </div>
            <div v-if="currentRefs.tags.length" class="tags-section">
              <div class="tags-title">Tags（{{ currentRefs.tags.length }}）</div>
              <div class="tag-cloud"><span v-for="tag in currentRefs.tags.slice(0, 20)" :key="tag.full_ref" class="tag-chip mono" :title="tag.sha">{{ tag.tag }}</span></div>
            </div>
          </aside>

          <section class="git-panel commit-panel">
            <div class="commit-toolbar">
              <div class="commit-ref-info">
                <span class="ref-name mono">{{ allBranches ? '全部远端分支与标签' : currentBranch }}</span>
                <span class="muted-text">远端提交记录</span>
              </div>
              <el-button v-if="currentRepo && !allBranches" size="small" type="primary" plain @click="openBuild(currentRepo.id, currentBranch)">
                打包当前分支
              </el-button>
            </div>
            <div class="commit-scroll" v-loading="loadingCommits">
              <CommitGraph :commits="commits" :selected-sha="selectedCommitSha" @select="selectCommit" />
              <div class="load-more">
                <el-button v-if="hasMore" size="small" :loading="loadingCommits" @click="loadCommits(false)">加载更多提交</el-button>
              </div>
            </div>
          </section>

          <aside class="git-panel detail-panel" v-loading="loadingDetail">
            <template v-if="commitDetail">
              <div class="panel-head compact"><strong>提交详情</strong></div>
              <h3 class="detail-subject">{{ commitDetail.commit.subject }}</h3>
              <p class="commit-meta">{{ commitDetail.commit.author }} · {{ new Date(commitDetail.commit.date).toLocaleString('zh-CN', { hour12: false }) }}</p>
              <div class="sha-box mono" title="点击复制完整 SHA" @click="copySha(commitDetail.commit.sha)">
                <span>{{ commitDetail.commit.sha }}</span>
                <AppIcon name="copy" :size="13" />
              </div>
              <div class="detail-section-title">变更文件（{{ commitDetail.files.length }}）</div>
              <div class="file-list">
                <div v-for="file in commitDetail.files" :key="file.path" class="file-item">
                  <span class="file-status mono">{{ file.status }}</span>
                  <span class="mono file-path">{{ file.path }}</span>
                </div>
              </div>
              <div class="detail-section-title">
                Diff <span v-if="commitDetail.diff_truncated" class="muted-text">（内容过长，已截断）</span>
              </div>
              <pre class="diff-view">{{ commitDetail.diff || '合并提交或未文本化展示' }}</pre>
            </template>
            <div v-else class="detail-empty-hint">点击中间列表中的提交查看变更详情</div>
          </aside>
        </div>
      </main>

      <main v-show="activeTab === 'builds'" class="builds-main">
        <BuildsWorkspace
          ref="workspaceRef"
          :active="activeTab === 'builds'"
          @tasks-change="onTasksChange"
          @route-change="onWorkspaceRoute"
          @rebuild="(task: Task) => openBuild(undefined, undefined, task)"
          @new-build="() => openBuild()"
        />
      </main>
    </div>

    <el-drawer v-model="drawerVisible" size="680px" class="build-drawer" :with-header="false">
      <div class="drawer-head">
        <div>
          <h2>新建打包任务</h2>
          <p>任务在本机本地运行，锁定远端提交并复用本机依赖；完成后可直接在 {{ fileManagerName }} 中打开物料。</p>
        </div>
        <button type="button" class="icon-btn" aria-label="关闭" @click="drawerVisible = false"><AppIcon name="close" :size="18" /></button>
      </div>

      <div class="drawer-body">
        <el-form label-position="top" @submit.prevent>
          <section class="local-dir-section">
            <div class="local-dir-tip">
              <strong>本地打包提示</strong>
              <p>提交后将在你的电脑本地运行打包，自动同步所选分支至远端最新提交（有未提交改动需切分支时会安全拦截）。完成后页面会弹出带按钮的完成提示，并可在详情页一键打开物料目录，方便直接拷贝、移动。</p>
            </div>
            <el-form-item label="本地工程所在目录（前后端父目录）" required class="local-dir-form-item">
              <el-input
                v-model="form.workspace_dir"
                :placeholder="workspacePlaceholder"
                clearable
                @input="onWorkspaceDirInput"
                @change="inspectWorkspaceDir"
              >
                <template #append>
                  <el-button :loading="workspaceInspectLoading" @click="inspectWorkspaceDir">检查目录</el-button>
                </template>
              </el-input>
              <p class="field-hint">
                该目录下需包含 <code>data-platform-server</code> 与 <code>data-platform-ui-admin</code>。
                <br />Mac 示例：<code>/Users/你的用户名/workspace/demo</code>；Windows 示例：<code>D:\workspace\demo</code>
              </p>
              <div v-if="workspaceInspectError" class="workspace-status-msg is-error">{{ workspaceInspectError }}</div>
              <div v-else-if="workspaceInspect" class="workspace-status-row">
                <span v-for="key in (['backend', 'frontend'] as const)" :key="key" class="workspace-repo-chip" :class="workspaceInspect[key]?.exists ? 'ok' : 'missing'">
                  {{ key === 'backend' ? '后端' : '前端' }}：
                  <template v-if="workspaceInspect[key]?.exists">
                    {{ workspaceInspect[key]!.branch }}
                    <em v-if="workspaceInspect[key]!.dirty">（有未提交改动）</em>
                    <em v-if="key === 'frontend' && workspaceInspect[key]!.has_node_modules">· 复用 node_modules</em>
                  </template>
                  <template v-else>未找到对应子目录</template>
                </span>
              </div>
            </el-form-item>
          </section>

          <section class="form-section">
            <div class="form-section-head"><h3>构建环境</h3></div>
            <el-radio-group v-model="form.environment" @change="onEnvironmentChange">
              <el-radio-button label="test">测试环境</el-radio-button>
              <el-radio-button label="prod">生产环境</el-radio-button>
            </el-radio-group>
            <p class="field-hint">
              测试环境支持 main-dev 与独立功能分支（含 feat-integration-test）；生产环境仅允许 main-dev；归档分支禁止打包。
            </p>
            <div v-if="form.environment === 'prod'" class="prod-notice">生产构建将锁定 main-dev 分支，提交后需二次确认，并执行 pnpm prod 生产打包。</div>
          </section>

          <section class="form-section">
            <div class="form-section-head">
              <el-checkbox v-model="form.backend.enabled" class="section-check">后端仓库构建</el-checkbox>
              <span v-if="form.backend.enabled" class="section-meta">Maven clean package · 跳过测试</span>
            </div>
            <template v-if="form.backend.enabled">
              <el-form-item label="构建分支">
                <el-select v-model="form.backend.branch" filterable class="full-width" placeholder="选择或输入分支" @change="onBranchChange('backend')">
                  <el-option v-for="item in branchOptions('backend')" :key="item.full_ref" :label="item.branch" :value="item.branch">
                    <div class="branch-option"><span class="mono">{{ item.branch }}</span><span class="policy-badge" :class="policyBadgeClass(item.policy_label)">{{ item.policy_label }}</span></div>
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="锁定提交 SHA">
                <div class="sha-input-row">
                  <el-input v-model="form.backend.expected_sha" readonly class="mono-input">
                    <template #prepend>SHA</template>
                  </el-input>
                  <el-button :disabled="!form.backend.branch" @click="onBranchChange('backend')">
                    <AppIcon name="refresh" :size="14" class="btn-icon" />重新获取
                  </el-button>
                </div>
                <p class="field-hint">若分支有新提交导致 SHA 冲突，点击「重新获取」后再提交。</p>
              </el-form-item>
              <el-form-item label="构建模块">
                <template #label>
                  <div class="module-label-row">
                    <span>构建模块（已选 {{ form.backend.modules.length }} 个）</span>
                    <button type="button" class="link-btn" @click="selectAllBackendModules">全选</button>
                  </div>
                </template>
                <el-checkbox-group v-model="form.backend.modules" class="module-grid" @change="previewText = ''">
                  <el-checkbox v-for="module in repos.find((r) => r.id === 'backend')?.modules || []" :key="module.id" :label="module.id">
                    {{ module.label }}
                  </el-checkbox>
                </el-checkbox-group>
              </el-form-item>
            </template>
          </section>

          <section class="form-section">
            <div class="form-section-head">
              <el-checkbox v-model="form.frontend.enabled" class="section-check">前端仓库构建</el-checkbox>
              <span v-if="form.frontend.enabled" class="section-meta">{{ form.environment === 'prod' ? 'pnpm prod' : 'pnpm build' }}</span>
            </div>
            <template v-if="form.frontend.enabled">
              <el-form-item label="构建分支">
                <el-select v-model="form.frontend.branch" filterable class="full-width" placeholder="选择或输入分支" @change="onBranchChange('frontend')">
                  <el-option v-for="item in branchOptions('frontend')" :key="item.full_ref" :label="item.branch" :value="item.branch">
                    <div class="branch-option"><span class="mono">{{ item.branch }}</span><span class="policy-badge" :class="policyBadgeClass(item.policy_label)">{{ item.policy_label }}</span></div>
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="锁定提交 SHA">
                <div class="sha-input-row">
                  <el-input v-model="form.frontend.expected_sha" readonly class="mono-input">
                    <template #prepend>SHA</template>
                  </el-input>
                  <el-button :disabled="!form.frontend.branch" @click="onBranchChange('frontend')">
                    <AppIcon name="refresh" :size="14" class="btn-icon" />重新获取
                  </el-button>
                </div>
              </el-form-item>
            </template>
          </section>

          <section class="form-section">
            <el-form-item label="任务备注">
              <el-input v-model="form.note" type="textarea" :rows="2" placeholder="填写用途、发布说明或需求单号（可选）" maxlength="500" show-word-limit />
            </el-form-item>
          </section>

          <div v-if="formError" class="drawer-error" role="alert">
            <AppIcon name="alert" :size="16" />
            <div class="drawer-error-body">
              <p>{{ formError }}</p>
              <div class="drawer-error-actions">
                <button type="button" class="link-btn" :disabled="submitLoading" @click="refreshBuildBranches">刷新锁定提交 SHA</button>
              </div>
            </div>
          </div>

          <div class="preview-area">
            <el-button size="small" :loading="previewLoading" @click="previewBuild">生成打包命令预览</el-button>
          </div>
          <pre v-if="previewText" class="preview-code">{{ previewText }}</pre>
        </el-form>
      </div>

      <div class="drawer-footer">
        <span class="drawer-footer-hint">本机后台排队执行，完成后弹出带「打开物料目录」按钮的提示</span>
        <div class="drawer-footer-actions">
          <el-button @click="drawerVisible = false">取消</el-button>
          <el-button type="primary" :loading="submitLoading" @click="submitBuild">提交本地打包</el-button>
        </div>
      </div>
    </el-drawer>
  </div>
</template>
