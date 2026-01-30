/**
 * ========== 认证状态（Pinia Store） ==========
 * 作用：集中管理“是否登录”、Token、当前用户信息；
 *       登录/登出时同步更新内存和 localStorage，关闭浏览器再打开可从本地恢复。
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as authApi from '@/api/auth.js'
import * as userApi from '@/api/user.js'
import {
  getToken,
  setToken,
  getUserFromStorage,
  setUserToStorage,
  clearAuthStorage,
} from '@/utils/storage.js'

export const useAuthStore = defineStore('auth', () => {
  // ---------- 状态：从 localStorage 恢复 ----------
  const token = ref(getToken())
  const user = ref(getUserFromStorage())

  /** 是否已登录（有 Token 即视为已登录） */
  const isLoggedIn = computed(() => !!token.value)

  /** 设置登录态：把 Token 和用户信息写入内存和 localStorage */
  function setAuth(newToken, userInfo) {
    token.value = newToken
    setToken(newToken)
    if (userInfo) {
      user.value = userInfo
      setUserToStorage(userInfo)
    }
  }

  /** 登出：清空内存和 localStorage 里的 Token、用户信息 */
  function logout() {
    token.value = null
    user.value = null
    clearAuthStorage()
  }

  /** 调用登录接口，成功则 setAuth，失败则返回 warn/locked/message 等供页面展示 */
  async function login(payload) {
    const res = await authApi.login(payload)
    if (res.token) {
      setAuth(res.token, res.user ?? null)
      return { success: true, data: res }
    }
    return {
      success: false,
      warn: res.warn,
      locked: res.locked,
      lockUntil: res.lockUntil,
      message: res.message || '登录失败',
    }
  }

  /** 调用注册接口，返回后端结果（成功/失败信息） */
  async function register(payload) {
    const res = await authApi.register(payload)
    return res
  }

  /** 拉取当前用户资料并更新 store 和 localStorage（个人中心、设置页会用到） */
  async function fetchProfile() {
    if (!token.value) return null
    const profile = await userApi.getProfile()
    user.value = profile
    setUserToStorage(profile)
    return profile
  }

  return {
    token,
    user,
    isLoggedIn,
    setAuth,
    logout,
    login,
    register,
    fetchProfile,
  }
})
