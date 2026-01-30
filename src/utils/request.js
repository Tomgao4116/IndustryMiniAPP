/**
 * ========== 请求相关工具 ==========
 * 作用：根据 config 拼出“带 Token 的请求头”对象。
 *       实际发请求时由 api/index.js 的 axios 拦截器统一加 Token，这里仅作备用工具。
 */

import authConfig from '@/config/auth.config.js'

/** 根据 token 拼出 { Authorization: 'Bearer xxx' }，没有 token 则返回空对象 */
export function buildAuthHeader(token) {
  if (!token) return {}
  return {
    [authConfig.authHeaderKey]: authConfig.authHeaderPrefix + token,
  }
}
