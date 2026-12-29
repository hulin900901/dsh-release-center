<script setup lang="ts">
import { computed, h, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ElButton, ElMessage, ElMessageBox, ElNotification } from 'element-plus'
import { http } from '../api'
import type { BuildsView, LogStreamState, Task } from '../types'
import {
  artifactKindLabel,
  copyText,
  formatDateTime,
  formatDuration,
  formatSize,
  isActiveTask,
} from '../utils/task'
import AppIcon from './AppIcon.vue'
import LogTerminal from './LogTerminal.vue'
import StatusBadge from './StatusBadge.vue'
import TaskProgress from './TaskProgress.vue'

const props = defineProps<{ active: boolean }>()
const emit = defineEmits<{
  'tasks-change': [tasks: Task[]]
  'route-change': [view: BuildsView, taskId?: string]
  rebuild: [task: Task]
  'new-build': []
}>()

const MAX_LOG_BUFFER = 2_500_000

const tasks = ref<Task[]>([])
const initialLoading = ref(true)
const listLoading = ref(false)
const listStreamLive = ref(false)
const view = ref<BuildsView>('records')
const selectedTaskId = ref('')
const selectedTask = ref<Task | null>(null)
const taskLog = ref('')
const logTrimmed = ref(false)
const logOffset = ref(0)
const hasLogBuffer = ref(false)
const streamState = ref<LogStreamState>('idle')
const detailLoading = ref(false)
const deletingTaskId = ref('')

const fileManagerName = ref('文件管理器')
const keyword = ref('')
const envFilter = ref('all')
const statusFilter = ref('all')
const clockNow = ref(Date.now())

let clockTimer: number | undefined
let listSource: EventSource | null = null
let taskReconnectTimer: number | undefined
let stopTaskStreamFn: (() => void) | null = null
let taskGeneration = 0
let taskStreamOpen = false
let streamingTaskId = ''
let reconnectAttempts = 0
let routeSuppressed = false

const statusCache = new Map<string, string>()
let statusMapReady = false
const notifiedTerminal = new Set<string>()

const filteredTasks = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return tasks.value.filter((task) => {
    if (envFilter.value !== 'all' && task.environment !== envFilter.value) return false
    if (statusFilter.value === 'active' && !isActiveTask(task)) return false
    if (statusFilter.value === 'success' && task.status !== 'success') return false
    if (statusFilter.value === 'failed' && task.status !== 'failed') return false
    if (statusFilter.value === 'cancelled' && task.status !== 'cancelled') return false
    if (!kw) return true
    const haystack = [
      task.id,
      task.note,
      task.created_by,
      task.plan.backend?.branch || '',
      task.plan.backend?.short_sha || '',
      task.plan.frontend?.branch || '',
      task.plan.frontend?.short_sha || '',
    ].join(' ').toLowerCase()
    return haystack.includes(kw)
  })
})

const activeCount = computed(() => tasks.value.filter(isActiveTask).length)

function rowClassName({ row }: { row: Task }): string {
  return row.id === selectedTaskId.value ? 'is-current-task' : ''
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : '操作失败'
}

function branchSummary(task: Task): string {
  const parts: string[] = []
  if (task.plan.backend) parts.push(`后端 ${task.plan.backend.branch}`)
  if (task.plan.frontend) parts.push(`前端 ${task.plan.frontend.branch}`)
  return parts.join(' · ') || task.note || '未指定仓库'
}

function moduleSummary(task: Task): string {
  const modules = task.plan.backend?.modules || []
  if (!modules.length) return ''
  if (modules.length <= 2) return modules.map((item) => item.label).join('、')
  return `${modules.slice(0, 2).map((item) => item.label).join('、')} 等 ${modules.length} 个模块`
}

function taskOptionLabel(task: Task): string {
  const branch = task.plan.backend?.branch || task.plan.frontend?.branch || ''
  return `#${task.id.slice(0, 8)} · ${branch}`
}

function notifyCompletion(task: Task) {
  if (notifiedTerminal.has(task.id)) return
  notifiedTerminal.add(task.id)
  const type = task.status === 'success' ? 'success' : task.status === 'failed' ? 'error' : 'warning'
  const title = task.status === 'success' ? '本地打包已完成，物料已就绪' : task.status === 'failed' ? '打包任务失败' : '打包任务已取消'
  if (task.status === 'success') {
    ElNotification({
      title,
      message: h('div', { class: 'rc-completion-notice' }, [
        h('p', { class: 'rc-completion-desc' }, `${branchSummary(task)}。可直接打开 ${fileManagerName.value} 拷贝或移动物料。`),
        h('div', { class: 'rc-completion-btns' }, [
          h(ElButton, {
            size: 'small',
            type: 'success',
            onClick: (event: MouseEvent) => {
              event.stopPropagation()
              void openArtifacts(task.id, 'folder')
            },
          }, () => '打开物料目录'),
          h(ElButton, {
            size: 'small',
            type: 'primary',
            plain: true,
            onClick: (event: MouseEvent) => {
              event.stopPropagation()
              void openArtifacts(task.id, 'bundle')
            },
          }, () => '定位物料包'),
        ]),
      ]),
      type,
      duration: 0,
      showClose: true,
      position: 'bottom-right',
      onClick: () => openTask(task.id, 'detail'),
    })
    return
  }
  const message = task.status === 'failed' && task.error
    ? `${branchSummary(task)}\n${task.error}`
    : branchSummary(task)
  ElNotification({
    title,
    message,
    type,
    duration: task.status === 'failed' ? 12000 : 8000,
    position: 'bottom-right',
    onClick: () => openTask(task.id, 'log'),
  })
}

function recordStatus(task: Task) {
  const prev = statusCache.get(task.id)
  if (statusMapReady && prev && prev !== task.status && isActiveTask({ status: prev }) && !isActiveTask(task)) {
    notifyCompletion(task)
  }
  statusCache.set(task.id, task.status)
}

function applyTaskList(items: Task[]) {
  for (const item of items) recordStatus(item)
  statusMapReady = true
  tasks.value = items
  if (selectedTask.value) {
    const summary = items.find((item) => item.id === selectedTaskId.value)
    if (summary && selectedTask.value.id === summary.id) {
      selectedTask.value = {
        ...selectedTask.value,
        status: summary.status,
        error: summary.error,
        started_at: summary.started_at,
        finished_at: summary.finished_at,
        is_latest_success: summary.is_latest_success,
        can_delete: summary.can_delete,
        delete_block_reason: summary.delete_block_reason,
      }
    }
  }
  emit('tasks-change', items)
}

function applySingleTask(taskData: Task) {
  recordStatus(taskData)
  if (taskData.id === selectedTaskId.value) selectedTask.value = taskData
  const index = tasks.value.findIndex((item) => item.id === taskData.id)
  if (index >= 0) {
    const next = tasks.value.slice()
    next[index] = taskData
    tasks.value = next
  } else {
    tasks.value = [taskData, ...tasks.value]
  }
  emit('tasks-change', tasks.value)
}

async function loadTasks(silent = true) {
  if (!silent) listLoading.value = true
  try {
    const { data } = await http.get('/builds')
    applyTaskList(data)
  } catch (error) {
    if (!silent) ElMessage.error(errorText(error))
  } finally {
    initialLoading.value = false
    listLoading.value = false
  }
}

function startListStream() {
  if (listSource) listSource.close()
  const source = new EventSource('/api/builds/events')
  listSource = source
  source.onopen = () => { listStreamLive.value = true }
  source.onerror = () => { listStreamLive.value = false }
  source.addEventListener('tasks', (event) => {
    const payload = JSON.parse((event as MessageEvent).data)
    if (Array.isArray(payload.items)) applyTaskList(payload.items)
  })
}

function closeTaskStream() {
  taskGeneration++
  if (stopTaskStreamFn) {
    stopTaskStreamFn()
    stopTaskStreamFn = null
  }
  if (taskReconnectTimer !== undefined) {
    window.clearTimeout(taskReconnectTimer)
    taskReconnectTimer = undefined
  }
  taskStreamOpen = false
  streamingTaskId = ''
}

function openTaskStream() {
  if (!selectedTaskId.value) return
  closeTaskStream()
  const generation = taskGeneration
  const targetId = selectedTaskId.value
  const url = `/api/builds/${targetId}/stream${hasLogBuffer.value ? `?offset=${logOffset.value}` : ''}`
  const source = new EventSource(url)
  taskStreamOpen = true
  streamingTaskId = targetId
  let closed = false

  stopTaskStreamFn = () => {
    closed = true
    source.close()
  }

  source.onopen = () => {
    if (closed || generation !== taskGeneration) return
    reconnectAttempts = 0
    streamState.value = 'live'
  }

  source.addEventListener('log', (event) => {
    if (closed || generation !== taskGeneration || targetId !== selectedTaskId.value) return
    const payload = JSON.parse((event as MessageEvent).data) as { content: string; offset: number; reset: boolean; truncated?: boolean }
    taskLog.value = payload.reset ? (payload.content || '') : taskLog.value + (payload.content || '')
    if (taskLog.value.length > MAX_LOG_BUFFER) {
      const tail = taskLog.value.slice(-2_200_000)
      const newline = tail.indexOf('\n')
      taskLog.value = newline >= 0 ? tail.slice(newline + 1) : tail
      logTrimmed.value = true
    }
    if (payload.truncated) logTrimmed.value = true
    logOffset.value = payload.offset
    hasLogBuffer.value = true
  })

  source.addEventListener('task', (event) => {
    if (closed || generation !== taskGeneration || targetId !== selectedTaskId.value) return
    const payload = JSON.parse((event as MessageEvent).data) as Task
    applySingleTask(payload)
    detailLoading.value = false
    if (!isActiveTask(payload)) streamState.value = streamState.value === 'ended' ? 'ended' : 'live'
  })

  source.addEventListener('done', () => {
    if (closed || generation !== taskGeneration) return
    streamState.value = 'ended'
    detailLoading.value = false
    closed = true
    source.close()
    taskStreamOpen = false
    stopTaskStreamFn = null
    void loadTasks(true)
  })

  source.onerror = () => {
    if (closed || generation !== taskGeneration) return
    closed = true
    source.close()
    taskStreamOpen = false
    stopTaskStreamFn = null
    streamState.value = 'reconnecting'
    reconnectAttempts += 1
    if (reconnectAttempts >= 4) {
      http.get('/auth/me').catch(() => undefined)
    }
    const delay = Math.min(1000 * reconnectAttempts, 5000)
    taskReconnectTimer = window.setTimeout(() => {
      if (generation !== taskGeneration) return
      openTaskStream()
    }, delay)
  }
}

function syncTaskStream() {
  const wantsStream = props.active && (view.value === 'detail' || view.value === 'log') && !!selectedTaskId.value
  if (!wantsStream) {
    if (taskStreamOpen || taskReconnectTimer !== undefined) closeTaskStream()
    if (streamState.value !== 'ended') streamState.value = 'idle'
    return
  }
  if (taskStreamOpen && streamingTaskId === selectedTaskId.value) return
  if (streamState.value === 'ended' && selectedTask.value?.id === selectedTaskId.value && !isActiveTask(selectedTask.value)) return
  streamState.value = hasLogBuffer.value ? 'reconnecting' : 'connecting'
  openTaskStream()
}

watch(() => [props.active, view.value] as const, syncTaskStream)

function emitRoute() {
  if (routeSuppressed) return
  emit('route-change', view.value, view.value === 'records' ? undefined : selectedTaskId.value || undefined)
}

function goView(nextView: BuildsView) {
  if ((nextView === 'detail' || nextView === 'log') && !selectedTaskId.value && tasks.value.length) {
    void openTask(tasks.value[0].id, nextView)
    return
  }
  view.value = nextView
  if (nextView !== 'records' && selectedTaskId.value && !taskLog.value) syncTaskStream()
  emitRoute()
}

function openTask(id: string, targetView: BuildsView = 'detail') {
  if (!id) return
  if (selectedTaskId.value !== id) {
    closeTaskStream()
    selectedTaskId.value = id
    selectedTask.value = tasks.value.find((item) => item.id === id) || null
    taskLog.value = ''
    logTrimmed.value = false
    logOffset.value = 0
    hasLogBuffer.value = false
    streamState.value = 'connecting'
    detailLoading.value = true
  }
  view.value = targetView
  emitRoute()
  syncTaskStream()
}

function applyRoute(nextView: BuildsView, taskId?: string) {
  routeSuppressed = true
  try {
    if (taskId) openTask(taskId, nextView)
    else {
      if (view.value !== nextView) view.value = nextView
      if ((nextView === 'detail' || nextView === 'log') && !selectedTaskId.value && tasks.value.length) {
        void openTask(tasks.value[0].id, nextView)
      }
    }
  } finally {
    routeSuppressed = false
  }
}

async function cancelTask(task: Task) {
  try {
    await ElMessageBox.confirm(
      `确定取消任务 #${task.id.slice(0, 12)} 吗？正在运行的构建命令将被终止。`,
      '取消构建任务',
      { type: 'warning', confirmButtonText: '确认取消', cancelButtonText: '继续构建' },
    )
  } catch {
    return
  }
  try {
    const { data } = await http.post(`/builds/${task.id}/cancel`)
    applySingleTask(data)
    ElMessage.success('已提交取消请求')
  } catch (error) {
    ElMessage.error(errorText(error))
  }
}

async function deleteTask(task: Task) {
  if (deletingTaskId.value) return
  if (!task.can_delete) {
    ElMessage.warning(task.delete_block_reason || '该构建任务受保留规则保护，不能删除')
    return
  }
  try {
    await ElMessageBox.confirm(
      `确定删除历史构建 #${task.id.slice(0, 12)} 及其产物吗？将永久删除该任务记录与整个产物目录（含日志、JAR、完整物料包等），不可恢复。最近一次成功构建与进行中的任务会保留；失败/已取消的已结束任务可删除。`,
      '删除历史构建与产物',
      { type: 'warning', confirmButtonText: '确认删除', cancelButtonText: '取消', confirmButtonClass: 'el-button--danger' },
    )
  } catch {
    return
  }
  const currentView = view.value
  deletingTaskId.value = task.id
  try {
    await http.delete(`/builds/${task.id}`)
    if (selectedTaskId.value === task.id) {
      closeTaskStream()
      selectedTaskId.value = ''
      selectedTask.value = null
      taskLog.value = ''
      logTrimmed.value = false
      logOffset.value = 0
      hasLogBuffer.value = false
      streamState.value = 'idle'
    }
    await loadTasks(true)
    if (currentView === 'detail' || currentView === 'log') {
      if (tasks.value.length) openTask(tasks.value[0].id, currentView)
      else goView('records')
    }
    ElMessage.success(`历史构建 #${task.id.slice(0, 8)} 及其产物已删除`)
  } catch (error) {
    ElMessage.error(errorText(error))
  } finally {
    deletingTaskId.value = ''
  }
}

function downloadArtifact(id: number) {
  window.location.href = `/api/artifacts/${id}/download`
}

async function openArtifacts(taskId: string, target: 'folder' | 'bundle') {
  try {
    const { data } = await http.post(`/builds/${taskId}/open-artifacts`, { target })
    if (data.opened) {
      ElMessage.success(target === 'bundle' ? `已在 ${fileManagerName.value} 中选中物料包` : '物料目录已打开')
      return
    }
    try {
      await ElMessageBox.confirm(
        h('div', { class: 'open-fallback-box' }, [
          h('p', null, data.detail || '当前环境无法直接唤起本机文件管理器。'),
          h('p', { class: 'mono open-fallback-path' }, data.path || ''),
          h('p', { class: 'open-fallback-sub' }, '可点击下方按钮复制路径手动打开，或在下方「物料下载」面板直接下载完整物料包。'),
        ]),
        '打开物料位置',
        { confirmButtonText: '复制物料路径', cancelButtonText: '关闭', type: 'info' },
      )
      const ok = await copyText(data.path || '')
      if (ok) ElMessage.success('物料路径已复制')
    } catch {
      // 用户关闭弹窗。
    }
  } catch (error) {
    ElMessage.error(errorText(error))
  }
}

async function copyValue(value: string, label = '内容') {
  const ok = await copyText(value)
  if (ok) ElMessage.success(`${label}已复制`)
  else ElMessage.warning('复制失败，请手动选择复制')
}

onMounted(() => {
  void loadTasks(false)
  startListStream()
  http.get('/runtime').then(({ data }) => {
    if (data.platform === 'darwin') fileManagerName.value = 'Finder'
    else if (data.platform === 'win32') fileManagerName.value = '资源管理器'
  }).catch(() => undefined)
  clockTimer = window.setInterval(() => { clockNow.value = Date.now() }, 1000)
})

onBeforeUnmount(() => {
  if (clockTimer) window.clearInterval(clockTimer)
  if (listSource) listSource.close()
  closeTaskStream()
})

defineExpose({ openTask, applyRoute, showRecords: () => goView('records'), refresh: loadTasks })
</script>

<template>
  <div class="builds-workspace">
    <div class="builds-subbar">
      <div class="view-tabs" role="tablist" aria-label="任务与物料视图切换">
        <button type="button" role="tab" :aria-selected="view === 'records'" :class="{ active: view === 'records' }" @click="goView('records')">
          <AppIcon name="list" :size="15" />
          <span>任务记录</span>
          <span class="tab-count mono">{{ tasks.length }}</span>
        </button>
        <button type="button" role="tab" :aria-selected="view === 'detail'" :class="{ active: view === 'detail' }" @click="goView('detail')">
          <AppIcon name="file" :size="15" />
          <span>任务详情</span>
          <span v-if="selectedTaskId" class="tab-hash mono">#{{ selectedTaskId.slice(0, 8) }}</span>
        </button>
        <button type="button" role="tab" :aria-selected="view === 'log'" :class="{ active: view === 'log' }" @click="goView('log')">
          <AppIcon name="terminal" :size="15" />
          <span>构建日志</span>
          <span v-if="streamState === 'live'" class="mini-live-dot" title="实时日志流已连接" />
        </button>
      </div>

      <div class="subbar-right">
        <div v-if="activeCount > 0 && view === 'records'" class="subbar-live-summary">
          <span class="live-pulse-dot" />{{ activeCount }} 个任务进行中
        </div>
        <template v-if="view !== 'records'">
          <span class="switcher-label">切换任务</span>
          <el-select
            :model-value="selectedTaskId"
            filterable
            size="small"
            placeholder="选择任务编号或分支"
            class="task-switcher-select"
            @update:model-value="(id: string) => openTask(String(id), view)"
          >
            <el-option v-for="item in tasks" :key="item.id" :label="taskOptionLabel(item)" :value="item.id">
              <div class="task-option">
                <StatusBadge :status="item.status" :show-pulse="false" />
                <span class="mono option-branch">{{ item.plan.backend?.branch || item.plan.frontend?.branch }}</span>
                <span class="mono option-id">#{{ item.id.slice(0, 8) }}</span>
              </div>
            </el-option>
          </el-select>
        </template>
      </div>
    </div>

    <section v-if="view === 'records'" class="records-view" aria-label="任务记录">
      <div class="records-filter-bar">
        <div class="filter-left">
          <el-input v-model="keyword" clearable class="filter-search" placeholder="搜索分支、提交号、备注、操作者或任务 ID">
            <template #prefix><AppIcon name="search" :size="14" /></template>
          </el-input>
          <el-select v-model="envFilter" class="filter-select" aria-label="环境筛选">
            <el-option label="全部环境" value="all" />
            <el-option label="测试环境" value="test" />
            <el-option label="生产环境" value="prod" />
          </el-select>
          <el-select v-model="statusFilter" class="filter-select" aria-label="状态筛选">
            <el-option label="全部状态" value="all" />
            <el-option label="进行中（排队/构建）" value="active" />
            <el-option label="构建成功" value="success" />
            <el-option label="构建失败" value="failed" />
            <el-option label="已取消" value="cancelled" />
          </el-select>
        </div>
        <div class="filter-right">
          <span class="sync-indicator" :class="{ online: listStreamLive }">
            <i class="sync-dot" />{{ listStreamLive ? '状态实时推送中' : '列表连接重连中' }}
          </span>
          <span class="result-count">显示 {{ filteredTasks.length }} / {{ tasks.length }} 条</span>
          <el-button class="refresh-btn" :loading="listLoading" title="手动同步一次任务列表" @click="loadTasks(false)">
            <AppIcon v-if="!listLoading" name="refresh" :size="14" />
            <span class="refresh-label">同步</span>
          </el-button>
        </div>
      </div>

      <div class="records-table-wrap" v-loading="initialLoading">
        <el-table
          :data="filteredTasks"
          row-key="id"
          class="rc-task-table"
          :row-class-name="rowClassName"
          @row-click="(row: Task) => openTask(row.id, 'detail')"
        >
          <el-table-column label="状态" width="146">
            <template #default="{ row }">
              <StatusBadge :status="row.status" />
              <div v-if="isActiveTask(row)" class="row-progress-track" aria-hidden="true"><i /></div>
            </template>
          </el-table-column>
          <el-table-column label="环境" width="80">
            <template #default="{ row }">
              <span class="env-label" :class="{ 'is-prod': row.environment === 'prod' }">{{ row.environment === 'prod' ? '生产' : '测试' }}</span>
            </template>
          </el-table-column>
          <el-table-column label="构建内容" min-width="330">
            <template #default="{ row }">
              <div v-if="row.plan.backend" class="build-line">
                <span class="comp-badge">后端</span>
                <span class="mono branch-text" :title="row.plan.backend.branch">{{ row.plan.backend.branch }}</span>
                <code class="sha-text">{{ row.plan.backend.short_sha }}</code>
                <span v-if="moduleSummary(row)" class="module-hint" :title="row.plan.backend.modules.map((m: any) => m.label).join(', ')">{{ moduleSummary(row) }}</span>
              </div>
              <div v-if="row.plan.frontend" class="build-line" :class="{ 'build-subline': row.plan.backend }">
                <span class="comp-badge comp-frontend">前端</span>
                <span class="mono branch-text" :title="row.plan.frontend.branch">{{ row.plan.frontend.branch }}</span>
                <code class="sha-text">{{ row.plan.frontend.short_sha }}</code>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="任务备注" min-width="160" show-overflow-tooltip>
            <template #default="{ row }"><span :class="{ 'muted-dash': !row.note }">{{ row.note || '—' }}</span></template>
          </el-table-column>
          <el-table-column prop="created_by" label="操作者" width="112" />
          <el-table-column label="耗时" width="96">
            <template #default="{ row }">
              <span class="mono duration-cell">{{ row.status === 'queued' ? '—' : formatDuration(row.started_at || row.created_at, row.finished_at, clockNow) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="创建时间" width="150">
            <template #default="{ row }"><span class="mono time-cell" :title="formatDateTime(row.created_at)">{{ formatDateTime(row.created_at, false) }}</span></template>
          </el-table-column>
          <el-table-column label="操作" width="212">
            <template #default="{ row }">
              <div class="row-actions">
                <button type="button" class="link-btn" @click.stop="openTask(row.id, 'detail')">详情</button>
                <button type="button" class="link-btn" @click.stop="openTask(row.id, 'log')">日志</button>
                <button v-if="isActiveTask(row)" type="button" class="link-btn link-danger" @click.stop="cancelTask(row)">取消</button>
                <span v-if="row.is_latest_success" class="latest-action" :title="row.delete_block_reason || '最近一次成功构建默认保留，不可删除'">最近成功保留</span>
                <span v-else-if="!row.can_delete && isActiveTask(row)" class="latest-action" :title="row.delete_block_reason || '构建仍在进行中，必须保留，不能删除'">进行中保留</span>
                <button v-else-if="row.can_delete" type="button" class="link-btn link-danger" :disabled="deletingTaskId === row.id" :title="'删除历史构建及其产物目录（不可恢复）'" @click.stop="deleteTask(row)">{{ deletingTaskId === row.id ? '删除中…' : '删除' }}</button>
              </div>
            </template>
          </el-table-column>
          <template #empty>
            <div class="table-empty">
              <p>{{ tasks.length ? '没有符合筛选条件的任务记录' : '还没有打包任务记录' }}</p>
              <div class="empty-actions">
                <el-button v-if="tasks.length" size="small" @click="keyword = ''; envFilter = 'all'; statusFilter = 'all'">清除筛选</el-button>
                <el-button v-else type="primary" size="small" @click="emit('new-build')">新建打包任务</el-button>
              </div>
            </div>
          </template>
        </el-table>
      </div>
    </section>

    <section v-else-if="view === 'detail'" class="detail-view" aria-label="任务详情">
      <div v-if="!selectedTask" class="view-empty">
        <AppIcon name="file" :size="28" />
        <h3>{{ detailLoading ? '正在读取任务信息…' : '尚未选择任务' }}</h3>
        <p>{{ detailLoading ? '正在从构建服务获取任务详情' : '从任务记录中选择一条任务，或直接查看最近一次构建。' }}</p>
        <div class="empty-actions">
          <el-button type="primary" plain @click="goView('records')">浏览任务记录</el-button>
          <el-button v-if="tasks.length" @click="openTask(tasks[0].id, 'detail')">查看最新任务</el-button>
        </div>
      </div>

      <div v-else class="detail-content" :class="{ 'is-loading': detailLoading && !selectedTask }">
        <div class="view-breadcrumb">
          <button type="button" class="back-link" @click="goView('records')"><AppIcon name="arrow-left" :size="14" />任务记录</button>
          <span class="crumb-sep">/</span>
          <span class="crumb-current">任务详情</span>
        </div>

        <div class="detail-main-panel">
          <div class="detail-head">
            <div class="detail-head-left">
              <div class="detail-id-row">
                <h2 class="detail-title">任务 <span class="mono">#{{ selectedTask.id.slice(0, 12) }}</span></h2>
                <button type="button" class="icon-btn" title="复制完整任务 ID" aria-label="复制完整任务 ID" @click="copyValue(selectedTask.id, '任务 ID')">
                  <AppIcon name="copy" :size="14" />
                </button>
                <StatusBadge :status="selectedTask.status" />
                <span v-if="selectedTask.is_latest_success" class="latest-badge" :title="selectedTask.delete_block_reason || '最近一次成功构建默认保留，不可删除'">最近成功 · 默认保留</span>
                <span v-else-if="!selectedTask.can_delete && isActiveTask(selectedTask)" class="latest-badge" :title="selectedTask.delete_block_reason || '构建仍在进行中，必须保留，不能删除'">进行中 · 保留</span>
              </div>
              <div class="detail-sub-row">
                <span class="env-label" :class="{ 'is-prod': selectedTask.environment === 'prod' }">{{ selectedTask.environment === 'prod' ? '生产环境' : '测试环境' }}</span>
                <span class="detail-note">{{ selectedTask.note || '无备注' }}</span>
                <span class="muted-dot">·</span>
                <span class="meta-text">发起人 {{ selectedTask.created_by }}</span>
              </div>
            </div>
            <div class="detail-head-actions">
              <el-button @click="emit('rebuild', selectedTask)">按此配置重打包</el-button>
              <el-button v-if="isActiveTask(selectedTask)" type="danger" plain @click="cancelTask(selectedTask)">取消任务</el-button>
              <el-button v-if="selectedTask.can_delete" type="danger" plain :loading="deletingTaskId === selectedTask.id" @click="deleteTask(selectedTask)">
                <AppIcon v-if="deletingTaskId !== selectedTask.id" name="trash" :size="14" class="btn-icon" />删除历史构建
              </el-button>
              <el-button type="primary" @click="openTask(selectedTask.id, 'log')">
                <AppIcon name="terminal" :size="14" class="btn-icon" />构建日志
              </el-button>
            </div>
          </div>

          <div class="detail-progress-block">
            <TaskProgress :task="selectedTask" :log="taskLog" />
            <div class="time-facts">
              <span>创建 <strong class="mono">{{ formatDateTime(selectedTask.created_at) }}</strong></span>
              <span>开始 <strong class="mono">{{ formatDateTime(selectedTask.started_at) }}</strong></span>
              <span>结束 <strong class="mono">{{ formatDateTime(selectedTask.finished_at) }}</strong></span>
              <span>耗时 <strong class="mono">{{ selectedTask.status === 'queued' ? '—' : formatDuration(selectedTask.started_at || selectedTask.created_at, selectedTask.finished_at, clockNow) }}</strong></span>
            </div>
          </div>

          <div v-if="selectedTask.error" class="error-banner" :class="{ 'is-cancelled': selectedTask.status !== 'failed' }" role="alert">
            <AppIcon name="alert" :size="18" />
            <div class="error-body">
              <strong>{{ selectedTask.status === 'failed' ? '构建失败原因' : '任务状态说明' }}</strong>
              <p>{{ selectedTask.error }}</p>
            </div>
            <el-button size="small" plain @click="openTask(selectedTask.id, 'log')">查看日志定位</el-button>
          </div>

          <div v-if="selectedTask.status === 'success'" class="success-banner" role="status">
            <AppIcon name="check" :size="20" />
            <div class="success-body">
              <strong>本地打包完成，可直接拷贝或移动物料</strong>
              <p class="mono success-dir" :title="selectedTask.artifact_dir">{{ selectedTask.artifact_dir }}</p>
              <span class="success-hint">「打开物料目录」进入文件夹；「定位物料包」直接在 {{ fileManagerName }} 中选中带时间戳的完整压缩包。</span>
            </div>
            <div class="success-actions">
              <el-button type="success" @click="openArtifacts(selectedTask.id, 'folder')">打开物料目录</el-button>
              <el-button type="primary" plain @click="openArtifacts(selectedTask.id, 'bundle')">定位物料包</el-button>
              <el-button text size="small" @click="copyValue(selectedTask.artifact_dir || '', '物料目录路径')">复制路径</el-button>
            </div>
          </div>
        </div>

        <div class="detail-grid">
          <div class="detail-panel">
            <div class="panel-head"><h3>锁定构建配置</h3><span class="panel-sub">提交 SHA 在任务创建时已锁定</span></div>
            <div class="config-body">
              <div v-if="selectedTask.plan.workspace_dir" class="workspace-path-row">
                <span>本地工程目录</span>
                <code class="mono">{{ selectedTask.plan.workspace_dir }}</code>
              </div>
              <div v-if="selectedTask.plan.backend" class="repo-config-block">
                <div class="repo-config-head">
                  <span class="comp-badge">后端</span>
                  <strong class="mono branch-lg">{{ selectedTask.plan.backend.branch }}</strong>
                </div>
                <div class="sha-full-row mono">
                  <span>{{ selectedTask.plan.backend.sha }}</span>
                  <button type="button" class="icon-btn" title="复制提交 SHA" @click="copyValue(selectedTask.plan.backend.sha, '提交 SHA')"><AppIcon name="copy" :size="13" /></button>
                </div>
                <div class="module-chips">
                  <span v-for="m in selectedTask.plan.backend.modules" :key="m.id" class="module-chip">{{ m.label }}</span>
                </div>
              </div>
              <div v-if="selectedTask.plan.frontend" class="repo-config-block">
                <div class="repo-config-head">
                  <span class="comp-badge comp-frontend">前端</span>
                  <strong class="mono branch-lg">{{ selectedTask.plan.frontend.branch }}</strong>
                </div>
                <div class="sha-full-row mono">
                  <span>{{ selectedTask.plan.frontend.sha }}</span>
                  <button type="button" class="icon-btn" title="复制提交 SHA" @click="copyValue(selectedTask.plan.frontend.sha, '提交 SHA')"><AppIcon name="copy" :size="13" /></button>
                </div>
                <p class="helper-text">{{ selectedTask.plan.local_mode ? '在本机工程目录执行构建，已有 node_modules 时直接复用跳过依赖安装' : (selectedTask.environment === 'prod' ? '执行 pnpm install --frozen-lockfile 与 pnpm prod' : '执行 pnpm install --frozen-lockfile 与 pnpm build') }}</p>
              </div>

              <div class="command-block-head">
                <span>执行命令</span>
                <button type="button" class="link-btn" @click="copyValue(selectedTask.command_text, '打包命令')">复制命令</button>
              </div>
              <pre class="command-code">{{ selectedTask.command_text }}</pre>
            </div>
          </div>

          <div class="detail-panel">
            <div class="panel-head">
              <h3>物料下载 <span class="count-chip mono">{{ selectedTask.artifacts?.length || 0 }}</span></h3>
              <span class="panel-sub">含 SHA256 校验值</span>
            </div>
            <div v-if="selectedTask.artifacts?.length" class="artifact-list">
              <div v-for="item in selectedTask.artifacts" :key="item.id" class="artifact-row" :class="{ 'is-bundle': item.kind === 'bundle' }">
                <div class="artifact-icon"><AppIcon :name="item.kind === 'bundle' ? 'download' : 'file'" :size="18" /></div>
                <div class="artifact-info">
                  <div class="artifact-name mono">{{ item.filename }}<span v-if="item.kind === 'bundle'" class="bundle-tag">推荐下载</span></div>
                  <div class="artifact-meta">{{ artifactKindLabel(item.kind) }} · {{ formatSize(item.size) }}</div>
                  <div class="artifact-sha mono" :title="item.sha256">
                    SHA256 {{ item.sha256.slice(0, 24) }}…
                    <button type="button" class="inline-copy" title="复制完整 SHA256" aria-label="复制完整 SHA256" @click="copyValue(item.sha256, 'SHA256')">
                      <AppIcon name="copy" :size="12" />
                    </button>
                  </div>
                </div>
                <el-button size="small" plain type="primary" @click="downloadArtifact(item.id)">
                  <AppIcon name="download" :size="13" class="btn-icon" />下载
                </el-button>
              </div>
            </div>
            <div v-else class="artifact-empty">
              <AppIcon name="clock" :size="24" />
              <p>{{ isActiveTask(selectedTask) ? '构建尚在进行中' : '该任务未生成可下载物料' }}</p>
              <span>{{ isActiveTask(selectedTask) ? '任务成功完成后，JAR、dist.zip、完整物料包与校验清单会自动出现在这里。' : selectedTask.error || '可查看构建日志了解详情。' }}</span>
              <el-button v-if="isActiveTask(selectedTask)" size="small" plain type="primary" class="artifact-log-btn" @click="openTask(selectedTask.id, 'log')">
                前往实时构建日志
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section v-else class="log-view-section" aria-label="构建日志">
      <div v-if="!selectedTaskId" class="view-empty log-empty-card">
        <AppIcon name="terminal" :size="28" />
        <h3>选择要查看日志的构建任务</h3>
        <p>选择后日志将通过实时推送输出并自动滚动到最新行。</p>
        <el-button type="primary" plain @click="goView('records')">从任务记录中选择</el-button>
      </div>

      <template v-else>
        <div class="log-context-bar">
          <div class="log-context-left">
            <button type="button" class="back-link" @click="goView('records')"><AppIcon name="arrow-left" :size="14" />记录</button>
            <span class="crumb-sep">|</span>
            <template v-if="selectedTask">
              <div class="log-title-block">
                <div class="log-title-top">
                  <span class="mono log-task-id" :title="`任务 ${selectedTask.id}`">#{{ selectedTask.id.slice(0, 12) }}</span>
                  <StatusBadge :status="selectedTask.status" />
                  <span class="log-branch-summary">{{ branchSummary(selectedTask) }}</span>
                </div>
                <div class="log-sub-meta">
                  <span>{{ selectedTask.environment === 'prod' ? '生产环境' : '测试环境' }}</span>
                  <span>·</span>
                  <span>{{ selectedTask.created_by }}</span>
                  <span>·</span>
                  <span>耗时 <strong class="mono">{{ selectedTask.status === 'queued' ? '—' : formatDuration(selectedTask.started_at || selectedTask.created_at, selectedTask.finished_at, clockNow) }}</strong></span>
                </div>
              </div>
              <div class="log-inline-progress">
                <TaskProgress :task="selectedTask" :log="taskLog" compact />
              </div>
            </template>
          </div>
          <div v-if="selectedTask" class="log-context-actions">
            <el-button size="small" @click="openTask(selectedTask.id, 'detail')">任务详情</el-button>
            <el-button v-if="isActiveTask(selectedTask)" size="small" type="danger" plain @click="cancelTask(selectedTask)">取消任务</el-button>
          </div>
        </div>

        <LogTerminal
          :text="taskLog"
          :live-state="streamState"
          :download-url="`/api/builds/${selectedTaskId}/log/download`"
          :trimmed="logTrimmed"
        />
      </template>
    </section>
  </div>
</template>
