/**
 * ========== Vite 构建配置 ==========
 * 作用：
 * 1. 使用 Vue 插件，支持 .vue 单文件组件。
 * 2. 配置 @ 别名指向 src 目录，方便 import '@/xxx'。
 * 3. 开发时把 /api 开头的请求代理到后端（默认 http://localhost:8080），避免跨域。
 */

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
