import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import type { PluginOption } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss() as PluginOption, vue() as PluginOption],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  optimizeDeps: {
    include: ['@monorepo/core', '@monorepo/ui']
  },
  build: {
    reportCompressedSize: false,
    target: 'esnext'
  },
  // Reads the .env file at the root of the monorepo
  envDir: '../../',
  server: {
    port: 3000,
    strictPort: true
  }
})
