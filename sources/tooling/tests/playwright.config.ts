import { defineConfig } from '@playwright/test'

const config = defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://127.0.0.1:5173' },
})

export default config
