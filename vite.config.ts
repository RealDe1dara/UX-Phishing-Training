import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    // Polling reliably detects changes on the Windows drive under WSL.
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
})
