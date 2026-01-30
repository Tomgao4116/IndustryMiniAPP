/**
 * ========== 权限指令 v-auth ==========
 * 作用：根据“是否登录”或“用户角色”控制元素是否显示（不满足条件时隐藏）。
 * 用法：
 *   v-auth          有 Token 才显示
 *   v-auth="'admin'"  已登录且角色为 admin 才显示
 *   v-auth="['admin','editor']"  已登录且角色在数组中才显示
 */

import { getToken } from '@/utils/storage.js'
import { useAuthStore } from '@/stores/auth.js'

function getStore() {
  try {
    return useAuthStore()
  } catch {
    return null
  }
}

export default {
  /** 元素挂载时执行：根据 binding.value 和当前登录态/角色决定是否隐藏 */
  mounted(el, binding) {
    const value = binding.value
    const token = getToken()
    const store = getStore()
    const user = store?.user

    let show = false
    if (value === undefined || value === true) {
      show = !!token
    } else if (typeof value === 'string') {
      show = !!token && user?.role === value
    } else if (Array.isArray(value)) {
      show = !!token && value.includes(user?.role)
    }

    if (!show) {
      el.style.display = 'none'
    }
  },
}
