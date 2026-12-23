<script setup lang="ts">
const { variant = 'primary', loading = false } = defineProps<{
  variant?: 'primary' | 'outline' | 'ghost'
  loading?: boolean
}>()
</script>

<template>
  <button
    :disabled="loading"
    class="relative inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
    :class="{
      'bg-zinc-100 text-black hover:bg-white shadow-[0_0_15px_rgba(255,255,255,0.1)]':
        variant === 'primary',
      'border border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white':
        variant === 'outline',
      'text-zinc-400 hover:text-white hover:bg-white/5': variant === 'ghost'
    }"
  >
    <span v-if="loading" class="absolute inset-0 flex items-center justify-center bg-inherit">
      <svg
        class="w-4 h-4 animate-spin"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          class="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="4"
        ></circle>
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
    </span>
    <span :class="{ 'opacity-0': loading }"><slot /></span>
  </button>
</template>
