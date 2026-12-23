<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { BaseButton, BaseCard } from '@monorepo/ui'
import { useSystemCore } from '@monorepo/core'
import SystemMetricWidget from './components/SystemMetricWidget.vue'

const { systemStatus, telemetryLatency, initializeSystem } = useSystemCore()
const isMaximized = ref(false)

// Estados para os dados reais do PC
const sysStats = ref({
  cpu: 0,
  memoryUsed: '0.0',
  memoryTotal: '0.0',
  platform: 'unknown',
  uptime: 0
})
let pollingInterval: ReturnType<typeof setInterval>

// Setup do IPC seguro
const ipc = window.electron?.ipcRenderer || {
  send: () => {},
  on: () => {},
  invoke: async () => ({ cpu: 0, memoryUsed: '0', memoryTotal: '0', platform: 'web', uptime: 0 }),
  removeAllListeners: () => {}
}

const minimizeApp = () => ipc.send('minimize-app')
const maximizeApp = () => ipc.send('maximize-app')
const quitApp = () => ipc.send('quit-app')

// Função para buscar dados do PC local via Electron
const fetchRealSystemStats = async () => {
  try {
    const stats = await ipc.invoke('get-sys-stats')
    sysStats.value = stats
  } catch (error) {
    console.warn('IPC Bridge not available or running in browser mode:', error)
  }
}

// Formatação amigável de tempo de atividade (uptime)
const formatUptime = (seconds: number) => {
  const hrs = Math.floor(seconds / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  return `${hrs}h ${mins}m`
}

onMounted(() => {
  initializeSystem('Desktop Environment')

  // Listeners da janela
  ipc.on('window-state', (_, state: boolean) => (isMaximized.value = state))

  // Busca os dados imediatamente e depois a cada 2 segundos
  fetchRealSystemStats()
  pollingInterval = setInterval(fetchRealSystemStats, 2000)
})

onUnmounted(() => {
  ipc.removeAllListeners('window-state')
  clearInterval(pollingInterval)
})
</script>

<template>
  <div class="h-screen bg-[#09090b] text-zinc-100 font-sans flex flex-col overflow-hidden">
    <header
      class="drag-region h-11 bg-zinc-950 flex items-center pl-4 justify-between border-b border-zinc-800/80 shrink-0 select-none"
    >
      <div class="flex items-center gap-3">
        <div class="w-3 h-3 rounded-full border border-zinc-700 flex items-center justify-center">
          <div
            class="w-1.5 h-1.5 rounded-full"
            :class="systemStatus === 'online' ? 'bg-emerald-500' : 'bg-zinc-600'"
          ></div>
        </div>
        <span class="text-[11px] text-zinc-400 font-mono tracking-widest"
          >WORKSPACE_CONTROL_PANEL</span
        >
      </div>

      <div class="no-drag-region flex items-center h-full">
        <button
          class="h-full w-12 flex items-center justify-center text-zinc-500 hover:bg-zinc-800 transition-colors"
          @click="minimizeApp"
        >
          _
        </button>
        <button
          class="h-full w-12 flex items-center justify-center text-zinc-500 hover:bg-zinc-800 transition-colors text-sm"
          @click="maximizeApp"
        >
          {{ isMaximized ? '❐' : '▢' }}
        </button>
        <button
          class="h-full w-12 flex items-center justify-center text-zinc-500 hover:bg-red-500 hover:text-white transition-colors"
          @click="quitApp"
        >
          ✕
        </button>
      </div>
    </header>

    <div class="flex-1 flex overflow-hidden">
      <aside class="w-64 border-r border-zinc-800/50 bg-zinc-950/50 p-4 flex flex-col gap-2">
        <div class="text-xs font-mono text-zinc-500 mb-2 px-2">MODULES</div>
        <button class="text-left px-3 py-2 rounded-lg bg-zinc-800 text-sm font-medium text-white">
          Overview Panel
        </button>
        <button
          class="text-left px-3 py-2 rounded-lg hover:bg-zinc-800/50 text-sm font-medium text-zinc-400 transition-colors"
        >
          Process Manager
        </button>
        <button
          class="text-left px-3 py-2 rounded-lg hover:bg-zinc-800/50 text-sm font-medium text-zinc-400 transition-colors"
        >
          Network Logs
        </button>
      </aside>

      <main
        class="flex-1 p-6 overflow-y-auto bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-blend-overlay opacity-90"
      >
        <div class="max-w-4xl mx-auto space-y-6">
          <header class="flex justify-between items-end mb-8">
            <div>
              <h2 class="text-2xl font-semibold">System Overview</h2>
              <p class="text-zinc-400 text-sm mt-1">
                Real-time local environment diagnostics on
                <span class="uppercase text-zinc-300 font-mono">{{ sysStats.platform }}</span
                >.
              </p>
            </div>
            <BaseButton variant="primary">Generate Report</BaseButton>
          </header>

          <div class="grid grid-cols-4 gap-4">
            <SystemMetricWidget
              label="CPU Usage"
              :value="`${sysStats.cpu}%`"
              :trend="sysStats.cpu > 80 ? 'up' : 'stable'"
            />
            <SystemMetricWidget
              label="Memory"
              :value="`${sysStats.memoryUsed} GB`"
              :trend="
                parseFloat(sysStats.memoryUsed) > parseFloat(sysStats.memoryTotal) * 0.8
                  ? 'up'
                  : 'stable'
              "
            />
            <SystemMetricWidget label="Total RAM" :value="`${sysStats.memoryTotal} GB`" />
            <SystemMetricWidget label="Sys Uptime" :value="formatUptime(sysStats.uptime)" />
          </div>

          <BaseCard
            title="Active Operations"
            description="Monitoring local hardware and background sync processes."
          >
            <template #content>
              <div class="space-y-4 py-2">
                <div
                  class="flex items-center justify-between p-3 rounded-lg border border-zinc-800 bg-zinc-900/30"
                >
                  <div class="flex items-center gap-3">
                    <div
                      class="w-2 h-2 rounded-full"
                      :class="sysStats.cpu > 0 ? 'bg-emerald-500' : 'bg-zinc-600'"
                    ></div>
                    <span class="text-sm font-medium">Hardware Telemetry Bridge</span>
                  </div>
                  <span class="text-xs font-mono text-zinc-500">POLLING: 2000ms</span>
                </div>

                <div
                  class="flex items-center justify-between p-3 rounded-lg border border-zinc-800 bg-zinc-900/30"
                >
                  <div class="flex items-center gap-3">
                    <div class="w-2 h-2 rounded-full bg-amber-500"></div>
                    <span class="text-sm font-medium">Core Synchronization</span>
                  </div>
                  <span class="text-xs font-mono text-zinc-500"
                    >LATENCY: {{ telemetryLatency }}ms</span
                  >
                </div>
              </div>
            </template>
            <template #actions>
              <BaseButton variant="outline">Restart Services</BaseButton>
              <BaseButton variant="ghost">View Complete Logs</BaseButton>
            </template>
          </BaseCard>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.drag-region {
  -webkit-app-region: drag;
}
.no-drag-region {
  -webkit-app-region: no-drag;
}
</style>
