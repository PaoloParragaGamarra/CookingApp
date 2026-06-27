import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.d.ts',
        'src/**/index.ts',
        'src/**/*.types.ts',
        'src/test/**',
        'src/**/*.spec.ts',
      ],
    },
    exclude: ['src/test/e2e/**', 'node_modules'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
})
