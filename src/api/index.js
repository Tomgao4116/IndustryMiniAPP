/**
 * ========== 全局请求实例（Axios） ==========
 * 作用：
 * 1. 所有接口请求都用这个 instance 发，baseURL、超时、默认头在这里统一配。
 * 2. 请求拦截器：每次发请求前从 localStorage 取 Token，自动加到请求头 Authorization: Bearer xxx。
 * 3. 响应拦截器：若后端返回 401（未登录或 Token 失效），清空本地登录信息并跳转到登录页。
 */

import axios from 'axios'
import authConfig from '@/config/auth.config.js'
import { getToken, clearAuthStorage } from '@/utils/storage.js'

// 创建 axios 实例：基础地址、超时时间、默认请求头
const instance = axios.create({
  baseURL: authConfig.apiBaseUrl,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// ---------- 请求拦截器：发请求前自动在 Header 里带上 Token ----------
instance.interceptors.request.use(
  (config) => {
    const token = getToken()
    if (token) {
      config.headers[authConfig.authHeaderKey] =
        authConfig.authHeaderPrefix + token
    }
    return config
  },
  (err) => Promise.reject(err)
)

// ---------- 响应拦截器：收到 401 时清空登录态并跳转登录页 ----------
instance.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      clearAuthStorage()
      if (window.__router) {
        window.__router.push('/login')
      } else {
        window.location.href = '/#/login'
      }
    }
    return Promise.reject(err)
  }
)

export default instance
