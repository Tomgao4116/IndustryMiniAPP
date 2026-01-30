/**
 * ========== 本地存储封装 ==========
 * 作用：统一读写 Token 和用户简要信息到 localStorage，
 *       关闭浏览器再打开时可以从这里恢复登录态。
 * 注意：只存后端允许的非敏感信息（如昵称、头像地址），不存密码等。
 */

import authConfig from '@/config/auth.config.js'

const { tokenStorageKey, userStorageKey } = authConfig

/** 从 localStorage 读取当前保存的 JWT */
export function getToken() {
  try {
    return localStorage.getItem(tokenStorageKey)
  } catch {
    return null
  }
}

/** 把登录后拿到的 JWT 写入 localStorage，传空则删除 */
export function setToken(token) {
  try {
    if (token) {
      localStorage.setItem(tokenStorageKey, token)
    } else {
      localStorage.removeItem(tokenStorageKey)
    }
  } catch (e) {
    console.warn('setToken failed', e)
  }
}

/** 删除本地保存的 Token（登出时用） */
export function removeToken() {
  try {
    localStorage.removeItem(tokenStorageKey)
  } catch {}
}

/** 从 localStorage 读取之前存过的用户简要信息（如昵称、头像） */
export function getUserFromStorage() {
  try {
    const raw = localStorage.getItem(userStorageKey)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

/** 把后端返回的用户摘要写入 localStorage（只存非敏感字段：id、昵称、头像等） */
export function setUserToStorage(user) {
  try {
    if (user && typeof user === 'object') {
      localStorage.setItem(userStorageKey, JSON.stringify(user))
    } else {
      localStorage.removeItem(userStorageKey)
    }
  } catch (e) {
    console.warn('setUserToStorage failed', e)
  }
}

/** 删除本地保存的用户信息 */
export function removeUserFromStorage() {
  try {
    localStorage.removeItem(userStorageKey)
  } catch {}
}

/** 登出时一次性清空 Token 和用户信息 */
export function clearAuthStorage() {
  removeToken()
  removeUserFromStorage()
}
