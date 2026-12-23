<script setup lang="ts">
import { BaseCard } from '@monorepo/ui'
</script>

<template>
  <main class="min-h-screen bg-[#09090b] flex items-center justify-center p-6 text-zinc-100">
    <div class="w-full max-w-md">
      <BaseCard title="PWA Client" description="Installable, offline-ready distribution." glow>
        <template #content>
          <div class="p-8 bg-black/40 border border-white/5 rounded-xl text-center">
            <h1 class="text-xl font-semibold mb-2">Welcome to the PWA</h1>
            <p class="text-sm text-zinc-400 font-mono">
              Start building your mobile experience here.
            </p>
          </div>
        </template>
      </BaseCard>
    </div>
  </main>
</template>
