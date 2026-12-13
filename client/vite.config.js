import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The GitHub Pages base path is set in this one place: the BASE_PATH variable.
// Local builds use '/'. The deploy workflow sets it to '/<repo-name>/'.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    host: '127.0.0.1',
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
