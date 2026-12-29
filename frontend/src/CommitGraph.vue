<script setup lang="ts">
import { computed } from 'vue'
import type { Commit } from './types'

const props = defineProps<{ commits: Commit[]; selectedSha: string }>()
const emit = defineEmits<{ select: [commit: Commit] }>()

const rowHeight = 68
const colors = ['#0f6f5c', '#3f6488', '#b54708', '#8a5a44', '#5c6b73', '#94742b', '#3d7a68', '#6b5e4a']

const layout = computed(() => {
  const lanes: string[] = []
  const positions = new Map<string, { lane: number; row: number }>()
  const rows = props.commits.map((commit, row) => {
    let lane = lanes.indexOf(commit.sha)
    if (lane < 0) {
      const free = lanes.indexOf('')
      lane = free >= 0 ? free : lanes.length
      if (free < 0) lanes.push('')
    }
    lanes[lane] = commit.parents[0] || ''
    positions.set(commit.sha, { lane, row })
    for (const parent of commit.parents.slice(1)) {
      if (!lanes.includes(parent)) {
        const free = lanes.indexOf('')
        if (free >= 0) lanes[free] = parent
        else lanes.push(parent)
      }
    }
    return { commit, lane, row, color: colors[lane % colors.length] }
  })
  const laneCount = Math.max(lanes.length, 1)
  const width = Math.min(Math.max(laneCount * 22 + 28, 72), 240)
  const edges: Array<{ d: string; color: string }> = []
  rows.forEach((item) => {
    const x = 16 + item.lane * 22
    const y = item.row * rowHeight + rowHeight / 2
    item.commit.parents.forEach((parent, parentIndex) => {
      const target = positions.get(parent)
      if (!target) return
      const tx = 16 + target.lane * 22
      const ty = target.row * rowHeight + rowHeight / 2
      const d = x === tx
        ? `M ${x} ${y} L ${tx} ${ty}`
        : `M ${x} ${y} C ${x} ${y + 32}, ${tx} ${ty - 32}, ${tx} ${ty}`
      edges.push({ d, color: colors[(parentIndex ? target.lane : item.lane) % colors.length] })
    })
  })
  return { rows, edges, width }
})
</script>

<template>
  <div class="graph-scroll">
    <div class="graph-canvas" :style="{ height: `${commits.length * rowHeight}px`, minWidth: `${layout.width + 700}px` }">
      <svg class="graph-svg" :width="layout.width" :height="commits.length * rowHeight">
        <path v-for="(edge, index) in layout.edges" :key="index" :d="edge.d" :stroke="edge.color" stroke-width="1.8" fill="none" />
        <circle
          v-for="item in layout.rows"
          :key="item.commit.sha"
          :cx="16 + item.lane * 22"
          :cy="layout.rows.indexOf(item) * rowHeight + rowHeight / 2"
          r="5.5"
          :fill="item.color"
          stroke="white"
          stroke-width="2"
        />
      </svg>
      <div
        v-for="(item, index) in layout.rows"
        :key="item.commit.sha"
        class="commit-row"
        :class="{ selected: item.commit.sha === selectedSha }"
        :style="{ top: `${index * rowHeight}px` }"
        @click="emit('select', item.commit)"
      >
        <div class="commit-main">
          <div class="commit-subject">
            <span v-for="refName in item.commit.decorations" :key="refName" class="ref-pill">{{ refName.replace('origin/', '') }}</span>
            {{ item.commit.subject }}
          </div>
          <div class="commit-sub">
            <code>{{ item.commit.short_sha }}</code>
            <span>{{ item.commit.author }}</span>
            <span>{{ new Date(item.commit.date).toLocaleString('zh-CN', { hour12: false }) }}</span>
          </div>
        </div>
      </div>
    </div>
    <el-empty v-if="!commits.length" description="暂无提交记录" :image-size="60" />
  </div>
</template>
