import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // allow overriding backend host/port via BACKEND_URL or BACKEND_PORT env vars
      '/api': process.env.BACKEND_URL || `http://localhost:${process.env.BACKEND_PORT || 5000}`,
    },
  },
  build: {
    outDir: '../static',
    emptyOutDir: true,
  },
})
