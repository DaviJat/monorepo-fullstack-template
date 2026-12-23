<script setup lang="ts">
defineProps<{
  label: string
  value: string
  trend?: 'up' | 'down' | 'stable'
}>()
</script>

<template>
  <div class="p-4 bg-zinc-900/50 border border-zinc-800/50 rounded-xl flex flex-col gap-1">
    <span class="text-xs font-mono text-zinc-500 uppercase tracking-wider">{{ label }}</span>
    <div class="flex items-end justify-between">
      <span class="text-xl font-medium text-zinc-100">{{ value }}</span>
      <span v-if="trend === 'up'" class="text-emerald-400 text-xs font-mono">↗</span>
      <span v-if="trend === 'down'" class="text-red-400 text-xs font-mono">↘</span>
    </div>
  </div>
</template>
