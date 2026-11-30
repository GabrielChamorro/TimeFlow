import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Evita EBUSY en Windows cuando .bat/.cmd auxiliares estan abiertos.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    port: 15431,
    strictPort: true,
    watch: {
      ignored: ['**/*.bat', '**/*.cmd', '**/*.ps1'],
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 15431,
    strictPort: true,
  },
})
