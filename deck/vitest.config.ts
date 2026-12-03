import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    fsModuleCache: true,
    include: ['modules/**/*.test.ts', 'server/**/*.test.ts', 'shared/**/*.test.ts'],
  },
})
