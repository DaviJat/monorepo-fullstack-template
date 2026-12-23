import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import type { PluginOption } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss() as PluginOption,
    vue() as PluginOption,
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      manifest: {
        name: 'Monorepo PWA',
        short_name: 'Monorepo',
        description: 'Installable PWA built with the shared monorepo packages',
        theme_color: '#09090b',
        background_color: '#09090b',
        display: 'standalone',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      },
      workbox: {
        // Ensures caching of all assets for offline operation
        globPatterns: ['**/*.{js,css,html,ico,png,svg,txt}']
      }
    })
  ],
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
  envDir: '../../',
  server: {
    port: 3001,
    strictPort: true
  }
})
