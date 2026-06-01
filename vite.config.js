import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // 使用相对路径，解决静态托管部署时的资源加载问题
  server: {
    host: '127.0.0.1',  // 使用IP地址代替localhost
    port: 5180,
    strictPort: true,
    proxy: {
      '/__auth': {
        target: 'https://envId-appid.tcloudbaseapp.com/',
        changeOrigin: true,
      }
    },
    allowedHosts: true
  }
})
