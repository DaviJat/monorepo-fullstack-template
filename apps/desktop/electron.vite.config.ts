import { fileURLToPath, URL } from 'node:url'
import { builtinModules } from 'node:module'
import { defineConfig } from 'electron-vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import type { PluginOption } from 'vite'
import pkg from './package.json'

const external = [
  'electron',
  ...builtinModules,
  ...builtinModules.map(m => `node:${m}`),
  ...Object.keys(pkg.dependencies || {})
]

export default defineConfig({
  main: {
    build: {
      rollupOptions: {
        external,
        output: {
          format: 'es',
          entryFileNames: 'index.js'
        }
      }
    }
  },
  preload: {
    build: {
      rollupOptions: {
        external,
        output: {
          format: 'es',
          entryFileNames: 'index.mjs'
        }
      }
    }
  },
  renderer: {
    server: {
      port: 3002
    },
    resolve: {
      alias: {
        '@renderer': fileURLToPath(new URL('./src/renderer/src', import.meta.url)),
        '@': fileURLToPath(new URL('./src/renderer/src', import.meta.url))
      }
    },
    plugins: [tailwindcss(), vue()] as unknown as PluginOption[],
    optimizeDeps: {
      include: ['@monorepo/core', '@monorepo/ui']
    }
  }
})
