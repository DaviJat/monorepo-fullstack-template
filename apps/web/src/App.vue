<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { BaseButton, BaseCard } from '@monorepo/ui'
import { useSystemCore } from '@monorepo/core'
import type { Item } from '@monorepo/core'

const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3003'}/v1/items`

const { systemStatus, statusColor, initializeSystem } = useSystemCore()

const items = ref<Item[]>([])
const name = ref('')
const description = ref('')
const isLoading = ref(true)
const isSaving = ref(false)
const error = ref<string | null>(null)

const toMessage = (err: unknown) => (err instanceof Error ? err.message : 'Unknown error')

const fetchItems = async () => {
  isLoading.value = true
  error.value = null
  try {
    const response = await fetch(API_URL)
    if (!response.ok) throw new Error('Could not load the items')
    items.value = await response.json()
  } catch (err) {
    error.value = toMessage(err)
  } finally {
    isLoading.value = false
  }
}

const createItem = async () => {
  isSaving.value = true
  error.value = null
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.value.trim(),
        description: description.value.trim() || undefined
      })
    })
    if (!response.ok) throw new Error('Could not create the item')
    items.value = [await response.json(), ...items.value]
    name.value = ''
    description.value = ''
  } catch (err) {
    error.value = toMessage(err)
  } finally {
    isSaving.value = false
  }
}

onMounted(() => {
  initializeSystem('Web Client')
  fetchItems()
})
</script>

<template>
  <main class="min-h-screen bg-[#09090b] text-zinc-100 p-6 sm:p-12">
    <div class="max-w-5xl mx-auto space-y-8">
      <header
        class="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/5 pb-8"
      >
        <div class="space-y-1">
          <h1 class="text-3xl font-bold tracking-tight">Items</h1>
          <p class="text-zinc-400 text-sm">
            Example resource shared by the API, the core package and the web client.
          </p>
        </div>

        <div class="flex items-center gap-4">
          <div
            class="px-3 py-1 rounded-full border text-xs font-mono transition-colors duration-500"
            :class="statusColor"
          >
            Core: {{ systemStatus }}
          </div>
          <BaseButton variant="outline" :loading="isLoading" @click="fetchItems">
            Refresh
          </BaseButton>
        </div>
      </header>

      <form class="flex flex-col sm:flex-row gap-3" @submit.prevent="createItem">
        <input
          v-model="name"
          aria-label="Name"
          placeholder="Name"
          maxlength="255"
          required
          class="flex-1 rounded-lg border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm placeholder:text-zinc-500"
        />
        <input
          v-model="description"
          aria-label="Description"
          placeholder="Description (optional)"
          class="flex-1 rounded-lg border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm placeholder:text-zinc-500"
        />
        <BaseButton type="submit" :loading="isSaving">Add item</BaseButton>
      </form>

      <p
        v-if="error"
        role="alert"
        class="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm"
      >
        {{ error }}
      </p>

      <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="i in 3"
          :key="i"
          class="h-32 bg-white/2 border border-white/5 rounded-2xl animate-pulse"
        ></div>
      </div>

      <div
        v-else-if="items.length > 0"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <BaseCard
          v-for="item in items"
          :key="item.id"
          :title="item.name"
          :description="item.description ?? undefined"
          glow
        >
          <template #content>
            <time class="text-xs text-zinc-500 font-mono" :datetime="item.createdAt">
              {{ new Date(item.createdAt).toLocaleString() }}
            </time>
          </template>
        </BaseCard>
      </div>

      <p
        v-else-if="!error"
        class="py-24 text-center text-sm text-zinc-500 border border-dashed border-white/10 rounded-2xl"
      >
        No items yet. Add the first one above.
      </p>
    </div>
  </main>
</template>
