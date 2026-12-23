import globals from 'globals'
import { baseConfig } from '@monorepo/config/eslint.config.mjs'

export default [
  ...baseConfig,
  {
    // Renderer process is browser-based
    files: ['src/**/*.{ts,vue}'],
    languageOptions: {
      globals: {
        ...globals.browser // allows browser global variables and browser scoping.
      }
    }
  }
]
