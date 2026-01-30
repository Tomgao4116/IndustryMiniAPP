/**
 * ========== 配置状态（Pinia Store） ==========
 * 作用：把 auth.config.js 放进 Pinia，方便在组件里统一读配置；
 *       若以后需要从后端拉取配置，可以在这里扩展。
 */

import { defineStore } from 'pinia'
import { ref } from 'vue'
import authConfig from '@/config/auth.config.js'

export const useConfigStore = defineStore('config', () => {
  const auth = ref({ ...authConfig })
  return { auth }
})
