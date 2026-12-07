import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const streamUrl = new URL(env.CV_STREAM_URL || 'http://127.0.0.1:8081/stream.mjpg')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api/camera-stream': {
          target: streamUrl.origin,
          changeOrigin: true,
          rewrite: () => `${streamUrl.pathname}${streamUrl.search}`,
        },
        '/api/camera-status': {
          target: streamUrl.origin,
          changeOrigin: true,
          rewrite: () => '/status',
        },
      },
    },
  }
})
