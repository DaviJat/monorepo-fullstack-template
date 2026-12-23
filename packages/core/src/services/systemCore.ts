import { ref, computed } from 'vue'

const systemStatus = ref<'offline' | 'booting' | 'online'>('offline')
const activeClients = ref<string[]>([])
const telemetryLatency = ref(0)

export function useSystemCore() {
  const initializeSystem = async (clientName: string) => {
    if (systemStatus.value === 'online') {
      if (!activeClients.value.includes(clientName)) {
        activeClients.value.push(clientName)
      }
      return
    }

    systemStatus.value = 'booting'

    // Simulate boot sequence and cross-package resolution
    await new Promise(resolve => setTimeout(resolve, 1200))

    systemStatus.value = 'online'
    activeClients.value.push(clientName)

    // Simulated precision telemetry
    setInterval(() => {
      telemetryLatency.value = Math.floor(Math.random() * 15) + 5
    }, 2000)
  }

  const statusColor = computed(() => {
    switch (systemStatus.value) {
      case 'online':
        return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
      case 'booting':
        return 'text-amber-400 bg-amber-400/10 border-amber-400/20'
      default:
        return 'text-zinc-500 bg-zinc-800/50 border-zinc-700'
    }
  })

  return {
    systemStatus,
    activeClients,
    telemetryLatency,
    initializeSystem,
    statusColor
  }
}
