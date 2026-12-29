<script setup lang="ts">
import { computed } from 'vue'
import { statusMeta } from '../utils/task'

const props = defineProps<{ status: string; showPulse?: boolean }>()
const meta = computed(() => statusMeta(props.status))
</script>

<template>
  <span class="status-badge" :class="[`tone-${meta.tone}`, { 'is-pulse': showPulse !== false && (status === 'running' || status === 'queued' || status === 'cancel_requested') }]">
    <span class="status-dot" aria-hidden="true" />
    <span>{{ meta.label }}</span>
  </span>
</template>
