import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // ネットワーク上の他のデバイス（スマホ等）からのアクセスを許可
    port: 5173
  }
})