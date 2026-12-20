import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { VITE_KEY_COUNTRY } = loadEnv(mode, process.cwd(), 'VITE_KEY_COUNTRY')

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src")
      }
    },
    server: {
      proxy: {
        '^/api/countries\\?limit=\\d+&offset=\\d+$': {
          target: 'https://api.restcountries.com',
          changeOrigin: true,
          rewrite: url => url.replace('/api/countries', '/countries/v5'),
          headers: { Authorization: `Bearer ${VITE_KEY_COUNTRY}` },
        }
      }
    }
  }
})
