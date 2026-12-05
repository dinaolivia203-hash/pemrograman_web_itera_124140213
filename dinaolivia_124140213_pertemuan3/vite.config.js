import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Konfigurasi Vite untuk aplikasi dan Vitest untuk pengujian unit.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: true,
    clearMocks: true,
    restoreMocks: true,
  },
})
