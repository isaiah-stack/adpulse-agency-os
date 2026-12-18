import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// In local development, /api/* (Meta sync, team invites) is forwarded to the deployed
// Vercel functions, so those buttons work without running serverless code locally.
// Override the target with VITE_API_PROXY_TARGET in .env.local (e.g. http://localhost:3000
// when running `vercel dev`).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiTarget = env.VITE_API_PROXY_TARGET || 'https://adpulse-agency-os-omwami.vercel.app'
  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': { target: apiTarget, changeOrigin: true, secure: true }
      }
    }
  }
})
