<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import type { LogStreamState } from '../types'
import { copyText } from '../utils/task'
import AppIcon from './AppIcon.vue'

const props = withDefaults(defineProps<{
  text: string
  liveState: LogStreamState
  downloadUrl: string
  trimmed?: boolean
}>(), { trimmed: false })

const MAX_RENDER_LINES = 6000
const scroller = ref<HTMLElement | null>(null)
const searchInput = ref<HTMLInputElement | null>(null)
const follow = ref(true)
const wrap = ref(true)
const keyword = ref('')
const onlyIssues = ref(false)
const fullscreen = ref(false)
const isAtBottom = ref(true)
const unreadLines = ref(0)

const ERROR_RE = /(\[ERROR\]|BUILD FAILURE|Exception|Caused by:|构建失败|未预期异常|执行失败，退出码|\bnpm ERR!|\berror\b)/i
const WARN_RE = /(\[WARNING\]|WARN[ :]|警告)/i
const OK_RE = /(BUILD SUCCESS|构建及物料归档成功|打包成功)/
const CMD_RE = /^(\[[^\]]+\] )?(\$ |开始 |已检出 |收集 )/

function classifyLine(line: string): string {
  if (ERROR_RE.test(line)) return 'line-error'
  if (WARN_RE.test(line)) return 'line-warn'
  if (OK_RE.test(line)) return 'line-ok'
  if (CMD_RE.test(line)) return 'line-cmd'
  return ''
}

const parsed = computed(() => {
  if (!props.text) return { lines: [] as Array<{ no: number; text: string; tone: string }>, issues: [] as Array<{ no: number; text: string; tone: string }>, errorCount: 0 }
  const raw = props.text.split('\n')
  const lines: Array<{ no: number; text: string; tone: string }> = []
  const issues: Array<{ no: number; text: string; tone: string }> = []
  let errorCount = 0
  const end = raw[raw.length - 1] === '' ? raw.length - 1 : raw.length
  for (let i = 0; i < end; i++) {
    const text = raw[i].replace(/\r$/, '')
    const tone = classifyLine(text)
    const item = { no: i + 1, text, tone }
    lines.push(item)
    if (tone === 'line-error' || tone === 'line-warn') {
      issues.push(item)
      if (tone === 'line-error') errorCount++
    }
  }
  return { lines, issues, errorCount }
})

const filteredView = computed(() => {
  const base = onlyIssues.value ? parsed.value.issues : parsed.value.lines
  const kw = keyword.value.trim().toLowerCase()
  const matched = kw ? base.filter((item) => item.text.toLowerCase().includes(kw)) : base
  const visible = matched.length > MAX_RENDER_LINES ? matched.slice(-MAX_RENDER_LINES) : matched
  return { visible, hidden: matched.length - visible.length }
})

const visibleLines = computed(() => filteredView.value.visible)
const hiddenLineCount = computed(() => filteredView.value.hidden)

const liveLabel = computed(() => ({
  idle: '等待日志流',
  connecting: '正在连接日志流',
  live: '实时输出中',
  reconnecting: '连接中断，自动重连中',
  ended: '日志同步完成',
})[props.liveState])

const liveDotClass = computed(() => ({
  idle: 'is-idle',
  connecting: 'is-connecting',
  live: 'is-live',
  reconnecting: 'is-reconnecting',
  ended: 'is-ended',
})[props.liveState])

let lastLineCount = 0

function scrollToBottom() {
  const el = scroller.value
  if (!el) return
  el.scrollTop = el.scrollHeight
  isAtBottom.value = true
  unreadLines.value = 0
}

watch(() => props.text, async () => {
  const count = parsed.value.lines.length
  const delta = count - lastLineCount
  const resetLike = delta < 0 || (lastLineCount === 0 && count > 0)
  lastLineCount = count
  if (!follow.value && delta > 0 && !resetLike) unreadLines.value += delta
  await nextTick()
  if (follow.value || resetLike) scrollToBottom()
}, { flush: 'pre' })

watch(() => props.downloadUrl, () => {
  follow.value = true
  unreadLines.value = 0
  lastLineCount = 0
  keyword.value = ''
  onlyIssues.value = false
  nextTick(scrollToBottom)
})

let lastUpWheelAt = 0

function onScroll() {
  const el = scroller.value
  if (!el) return
  const distance = el.scrollHeight - el.scrollTop - el.clientHeight
  const atBottom = distance < 36
  isAtBottom.value = atBottom
  if (atBottom) {
    unreadLines.value = 0
    if (Date.now() - lastUpWheelAt > 500) follow.value = true
  }
}

function onWheel(event: WheelEvent) {
  if (event.deltaY < 0) {
    lastUpWheelAt = Date.now()
    follow.value = false
  }
}

function toggleFollow() {
  follow.value = !follow.value
  if (follow.value) scrollToBottom()
}

function enableFollowAndJump() {
  follow.value = true
  nextTick(scrollToBottom)
}

async function copyLog() {
  const ok = await copyText(props.text)
  if (ok) ElMessage.success('日志内容已复制')
  else ElMessage.error('复制失败，请使用下载日志')
}

function showErrors() {
  onlyIssues.value = true
  keyword.value = 'ERROR'
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && fullscreen.value) fullscreen.value = false
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  nextTick(scrollToBottom)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="log-terminal" :class="{ 'is-fullscreen': fullscreen }">
    <div class="term-toolbar">
      <div class="term-status-group">
        <span class="term-live" :class="liveDotClass"><i class="term-live-dot" />{{ liveLabel }}</span>
        <span class="term-divider">|</span>
        <span class="term-count">{{ parsed.lines.length }} 行</span>
        <span v-if="trimmed" class="term-hint" title="页面仅保留最近日志缓冲，完整内容请点击右侧下载">（缓冲截断，完整日志请下载）</span>
      </div>
      <div class="term-tools">
        <label class="term-search">
          <AppIcon name="search" :size="13" />
          <input ref="searchInput" v-model="keyword" type="text" placeholder="过滤日志内容" aria-label="过滤日志内容" />
          <button v-if="keyword" type="button" class="term-clear" aria-label="清空过滤条件" @click="keyword = ''">
            <AppIcon name="close" :size="12" />
          </button>
        </label>
        <button v-if="onlyIssues || keyword" type="button" class="term-btn" @click="onlyIssues = false; keyword = ''">显示全部</button>
        <button
          v-if="parsed.errorCount > 0 && !onlyIssues"
          type="button"
          class="term-btn term-issue-btn"
          title="只看包含 ERROR 的日志行"
          @click="showErrors"
        >
          ERROR {{ parsed.errorCount }}
        </button>
        <button type="button" class="term-btn" :class="{ active: onlyIssues && !keyword }" @click="onlyIssues = !onlyIssues; if (onlyIssues) keyword = ''">
          异常
        </button>
        <button type="button" class="term-btn" :class="{ active: wrap }" title="自动换行" @click="wrap = !wrap">
          <AppIcon name="wrap" :size="14" /><span class="term-btn-label">换行</span>
        </button>
        <button type="button" class="term-btn" :class="{ active: follow }" title="自动滚动到最新日志" @click="toggleFollow">
          <AppIcon name="arrow-down" :size="14" /><span class="term-btn-label">跟随最新</span>
        </button>
        <button type="button" class="term-btn" title="复制当前日志内容" @click="copyLog">
          <AppIcon name="copy" :size="14" /><span class="term-btn-label">复制</span>
        </button>
        <a class="term-btn" :href="downloadUrl" download title="下载完整日志文件">
          <AppIcon name="download" :size="14" /><span class="term-btn-label">下载</span>
        </a>
        <button type="button" class="term-btn" :title="fullscreen ? '退出全屏 (Esc)' : '全屏查看日志'" :aria-label="fullscreen ? '退出全屏' : '全屏查看日志'" @click="fullscreen = !fullscreen">
          <AppIcon :name="fullscreen ? 'minimize' : 'maximize'" :size="14" />
        </button>
      </div>
    </div>

    <div v-if="hiddenLineCount > 0" class="term-trim-notice">
      行数较多，仅渲染末尾 {{ visibleLines.length }} 行（当前条件下省略前 {{ hiddenLineCount }} 行），完整内容请下载查看
    </div>

    <div
      ref="scroller"
      class="term-scroller"
      :class="{ 'is-wrap': wrap }"
      tabindex="0"
      role="log"
      aria-label="构建日志实时输出"
      aria-live="off"
      @scroll.passive="onScroll"
      @wheel.passive="onWheel"
    >
      <div v-if="!visibleLines.length" class="term-empty">
        {{ text ? '当前过滤条件下没有匹配的日志行' : '暂无日志输出，构建开始后日志将实时显示在此处' }}
      </div>
      <div class="term-lines" :class="{ 'is-wrap': wrap }">
        <div
          v-for="line in visibleLines"
          :key="line.no"
          v-memo="[line.text, line.tone, wrap]"
          class="term-line"
          :class="line.tone"
        >
          <span class="term-ln" aria-hidden="true">{{ line.no }}</span>
          <span class="term-lc">{{ line.text || ' ' }}</span>
        </div>
      </div>
    </div>

    <transition name="rc-fade">
      <button v-if="!follow || !isAtBottom" type="button" class="jump-latest" @click="enableFollowAndJump">
        <AppIcon name="arrow-down" :size="14" />
        <span>{{ unreadLines > 0 ? `${unreadLines} 行新日志，回到底部` : '回到底部查看最新日志' }}</span>
      </button>
    </transition>
  </div>
</template>
