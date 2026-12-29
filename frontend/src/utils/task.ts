import type { Task } from '../types'

export const ACTIVE_STATUSES = ['queued', 'running', 'cancel_requested']

export type StatusTone = 'success' | 'danger' | 'warning' | 'active' | 'neutral'

export function isActiveTask(task: Pick<Task, 'status'> | null | undefined): boolean {
  return !!task && ACTIVE_STATUSES.includes(task.status)
}

export function statusMeta(status: string): { label: string; tone: StatusTone } {
  switch (status) {
    case 'queued':
      return { label: '排队中', tone: 'neutral' }
    case 'running':
      return { label: '构建中', tone: 'active' }
    case 'cancel_requested':
      return { label: '取消中', tone: 'warning' }
    case 'cancelled':
      return { label: '已取消', tone: 'warning' }
    case 'success':
      return { label: '构建成功', tone: 'success' }
    case 'failed':
      return { label: '构建失败', tone: 'danger' }
    default:
      return { label: status || '未知', tone: 'neutral' }
  }
}

export function formatSize(size: number): string {
  if (size >= 1024 ** 3) return `${(size / 1024 ** 3).toFixed(2)} GB`
  if (size >= 1024 ** 2) return `${(size / 1024 ** 2).toFixed(1)} MB`
  return `${Math.max(1, Math.round(size / 1024))} KB`
}

export function formatDateTime(value?: string | null, withYear = true): string {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  const pad = (n: number) => String(n).padStart(2, '0')
  const prefix = withYear ? `${date.getFullYear()}-` : ''
  return `${prefix}${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

export function formatDuration(start?: string | null, end?: string | null, nowMs?: number): string {
  if (!start) return '—'
  const startMs = new Date(start).getTime()
  const endMs = end ? new Date(end).getTime() : nowMs ?? Date.now()
  if (Number.isNaN(startMs) || endMs < startMs) return '—'
  const totalSeconds = Math.floor((endMs - startMs) / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`
}

export function artifactKindLabel(kind: string): string {
  return ({
    backend_jar: '后端服务包',
    frontend_dist: '前端静态包',
    bundle: '完整物料包',
    manifest: '构建元数据',
    checksums: 'SHA256 校验清单',
    commands: '打包命令记录',
  } as Record<string, string>)[kind] || kind
}

export function policyBadgeClass(label?: string): string {
  if (label === '生产基线') return 'policy-prod'
  if (label === '独立功能') return 'policy-independent'
  if (label === '归档只读') return 'policy-archive'
  return 'policy-default'
}

export interface ProgressStep {
  key: string
  label: string
  state: 'done' | 'current' | 'todo' | 'error' | 'cancelled'
}

export function computeTaskProgress(task: Task, log: string): { steps: ProgressStep[]; percent: number; stageLabel: string; active: boolean } {
  const defs: Array<{ key: string; label: string; markers: string[] }> = [{ key: 'queue', label: '排队调度', markers: [] }]
  defs.push({ key: 'checkout', label: '检出代码', markers: ['任务 ', '已检出', '开始 '] })
  if (task.plan.backend) {
    defs.push({ key: 'backend', label: '后端打包', markers: ['开始 后端'] })
  }
  if (task.plan.frontend) {
    defs.push({ key: 'fe-install', label: '依赖安装', markers: ['开始 前端依赖安装'] })
    defs.push({ key: 'fe-build', label: '前端打包', markers: ['开始 前端生产打包', '开始 前端测试打包'] })
  }
  defs.push({ key: 'archive', label: '物料归档', markers: ['收集 ', '物料归档成功'] })

  const scanText = log.length > 262144 ? log.slice(-262144) : log
  let currentIndex = task.status === 'queued' ? 0 : 1
  defs.forEach((stage, index) => {
    if (index === 0) return
    if (stage.markers.some((marker) => scanText.includes(marker))) currentIndex = Math.max(currentIndex, index)
  })

  const isSuccess = task.status === 'success'
  const isFailed = task.status === 'failed'
  const isCancelled = task.status === 'cancelled'
  const active = isActiveTask(task) || task.status === 'running'
  if (isSuccess) currentIndex = defs.length - 1

  const steps: ProgressStep[] = defs.map((def, index) => {
    if (isSuccess) return { key: def.key, label: def.label, state: 'done' }
    if (isFailed || isCancelled) {
      if (index < currentIndex) return { key: def.key, label: def.label, state: 'done' }
      if (index === currentIndex) return { key: def.key, label: def.label, state: isFailed ? 'error' : 'cancelled' }
      return { key: def.key, label: def.label, state: 'todo' }
    }
    if (index < currentIndex) return { key: def.key, label: def.label, state: 'done' }
    if (index === currentIndex) return { key: def.key, label: def.label, state: 'current' }
    return { key: def.key, label: def.label, state: 'todo' }
  })

  const doneCount = steps.filter((step) => step.state === 'done').length
  const percent = isSuccess ? 100 : Math.round((doneCount / defs.length) * 100)
  let stageLabel = `当前阶段：${defs[currentIndex]?.label || ''}`
  if (task.status === 'queued') stageLabel = '排队等待构建资源'
  if (task.status === 'cancel_requested') stageLabel = '正在终止构建进程'
  if (isSuccess) stageLabel = '全部阶段已完成，物料已归档'
  if (isFailed) stageLabel = `构建失败于「${defs[currentIndex]?.label || '未知阶段'}」`
  if (isCancelled) stageLabel = '任务已取消'

  return { steps, percent, stageLabel, active }
}

export async function copyText(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch {
    // 回退到隐藏文本框复制，兼容内网 HTTP 访问。
  }
  try {
    const area = document.createElement('textarea')
    area.value = value
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}
