import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/webhook-test': {
        target: 'https://primary-needlessly-dinosaur.ngrok-free.app',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
