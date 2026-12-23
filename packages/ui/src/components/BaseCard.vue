<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  glow?: boolean
}>()
</script>

<template>
  <div
    class="relative flex flex-col gap-4 p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-xl transition-all duration-300 hover:border-zinc-700 group h-full"
  >
    <div
      v-if="glow"
      class="absolute inset-0 -z-10 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 rounded-2xl"
    />

    <header class="flex justify-between items-start gap-4">
      <div>
        <h3 class="text-lg font-medium text-zinc-100">{{ title }}</h3>
        <p v-if="description" class="text-sm text-zinc-400 mt-1 leading-relaxed">
          {{ description }}
        </p>
      </div>
      <slot name="badge" />
    </header>

    <div v-if="$slots.content" class="flex-1 text-sm text-zinc-300 py-2">
      <slot name="content" />
    </div>

    <footer v-if="$slots.actions" class="flex gap-3 pt-4 border-t border-zinc-800/50 mt-auto">
      <slot name="actions" />
    </footer>
  </div>
</template>
