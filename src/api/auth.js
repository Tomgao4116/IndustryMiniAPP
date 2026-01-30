/**
 * ========== 认证相关接口 ==========
 * 作用：封装注册、登录、验证码等请求。密码在前端先哈希再传 passwordHash，不传明文。
 */

import request from './index.js'
import { hashPassword } from '@/utils/crypto.js'

/**
 * 注册接口
 * 入参：username, password（明文）, 可选 nickname/email/phone/captchaId/captchaCode
 * 内部：把 password 转成 passwordHash 再发，后端收到后再加密存库
 */
export async function register(payload) {
  const { password, ...rest } = payload
  const passwordHash = await hashPassword(password)
  const { data } = await request.post('/auth/register', {
    ...rest,
    passwordHash,
  })
  return data
}

/**
 * 登录接口
 * 入参：username, password（明文）, 可选验证码
 * 内部：password 转成 passwordHash 发往后端，后端再加密与库中密文比对
 * 返回里可能有：token、user；或 warn/locked/lockUntil/message（失败/警告/限制）
 */
export async function login(payload) {
  const { password, ...rest } = payload
  const passwordHash = await hashPassword(password)
  const { data } = await request.post('/auth/login', {
    ...rest,
    passwordHash,
  })
  return data
}

/** 刷新 Token（若后端提供了刷新接口） */
export async function refreshToken(refreshToken) {
  const { data } = await request.post('/auth/refresh', { refreshToken })
  return data
}

/** 获取图形验证码（配置里 captcha.enabled 为 true 时登录/注册页会调） */
export async function getCaptcha() {
  const { data } = await request.get('/auth/captcha')
  return data
}
