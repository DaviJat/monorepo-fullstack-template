import { baseConfig } from '@monorepo/config/eslint.config.mjs'

export default [
  ...baseConfig,
  {
    files: ['src/**/*.{ts,vue}']
  }
]
