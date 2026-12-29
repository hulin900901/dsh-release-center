<script setup lang="ts">
import { computed } from 'vue'
import type { Task } from '../types'
import { computeTaskProgress } from '../utils/task'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ task: Task; log?: string; compact?: boolean }>()
const progress = computed(() => computeTaskProgress(props.task, props.log || ''))

const barTone = computed(() => {
  if (props.task.status === 'failed') return 'is-danger'
  if (props.task.status === 'cancelled' || props.task.status === 'cancel_requested') return 'is-warning'
  if (props.task.status === 'success') return 'is-success'
  return 'is-active'
})
</script>

<template>
  <div class="task-progress" :class="{ compact }">
    <div class="tp-header">
      <span class="tp-stage-label">{{ progress.stageLabel }}</span>
      <span class="tp-percent mono">{{ progress.percent }}%</span>
    </div>
    <div class="tp-track" role="progressbar" :aria-valuenow="progress.percent" aria-valuemin="0" aria-valuemax="100" :aria-label="progress.stageLabel">
      <div class="tp-fill" :class="barTone" :style="{ width: `${progress.percent}%` }" />
      <div v-if="progress.active" class="tp-indeterminate" />
    </div>
    <div v-if="!compact" class="tp-steps">
      <template v-for="(step, index) in progress.steps" :key="step.key">
        <div class="tp-step" :class="`step-${step.state}`">
          <span class="tp-step-dot">
            <AppIcon v-if="step.state === 'done'" name="check" :size="11" />
            <AppIcon v-else-if="step.state === 'error'" name="close" :size="11" />
            <span v-else>{{ index + 1 }}</span>
          </span>
          <span class="tp-step-label">{{ step.label }}</span>
        </div>
        <span v-if="index < progress.steps.length - 1" class="tp-connector" :class="{ done: step.state === 'done' }" />
      </template>
    </div>
  </div>
</template>
