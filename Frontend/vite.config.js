import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/battle': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        configure: (proxy) => {
          proxy.on('proxyRes', (proxyRes) => {
            // Express 5 sends both headers; Node's parser rejects that combo
            if (proxyRes.headers['transfer-encoding']) {
              delete proxyRes.headers['content-length']
            }
          })
        },
      },
    },
  },
})

