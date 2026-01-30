/**
 * ========== 用户信息相关接口 ==========
 * 作用：获取/修改当前用户资料。这些接口需要登录，Token 由 api/index.js 的拦截器自动带上。
 */

import request from './index.js'

/** 获取当前登录用户的信息（后端只返回非敏感字段，如昵称、邮箱、手机等） */
export async function getProfile() {
  const { data } = await request.get('/user/profile')
  return data
}

/** 更新当前用户资料，一般只允许改 nickname、email、phone 等 */
export async function updateProfile(payload) {
  const { data } = await request.put('/user/profile', payload)
  return data
}

/** 修改密码：传的是前端哈希后的 oldPasswordHash、newPasswordHash，后端再加密处理 */
export async function changePassword(oldPasswordHash, newPasswordHash) {
  const { data } = await request.post('/user/change-password', {
    oldPasswordHash,
    newPasswordHash,
  })
  return data
}
