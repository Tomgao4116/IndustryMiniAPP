/**
 * ========== 认证组合式函数 useAuth ==========
 * 作用：在页面/组件里调用 useAuth()，就能拿到登录态和登录/注册/登出/刷新用户等方法，
 *       不用直接操作 store，代码更简洁。
 * 返回：token、user、isLoggedIn，以及 login、register、logout、refreshUser 四个方法。
 */

import { useAuthStore } from '@/stores/auth.js'
import { storeToRefs } from 'pinia'

export function useAuth() {
  const store = useAuthStore()
  // storeToRefs 让 token/user/isLoggedIn 保持响应式，解构后仍会随 store 变化
  const { token, user, isLoggedIn } = storeToRefs(store)

  async function doLogin(payload) {
    return store.login(payload)
  }

  async function doRegister(payload) {
    return store.register(payload)
  }

  function doLogout() {
    store.logout()
  }

  /** 重新拉取当前用户资料，更新 store 和本地存储 */
  async function refreshUser() {
    return store.fetchProfile()
  }

  return {
    token,
    user,
    isLoggedIn,
    login: doLogin,
    register: doRegister,
    logout: doLogout,
    refreshUser,
  }
}
