import globals from 'globals'
import { baseConfig } from '@monorepo/config/eslint.config.mjs'

export default [
  ...baseConfig,
  {
    // Main process is Node.js-based
    files: ['src/main/**/*.ts', 'src/preload/**/*.ts', 'electron.vite.config.ts'],
    languageOptions: {
      globals: {
        ...globals.node, // allows Node.js global variables and Node.js scoping.
        ...globals.browser // allows browser global variables and browser scoping.
      }
    }
  },
  {
    // Renderer process is browser-based
    files: ['src/renderer/**/*.{ts,vue}'],
    languageOptions: {
      globals: {
        ...globals.browser // allows browser global variables and browser scoping.
      }
    }
  }
]
