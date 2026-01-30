/**
 * ========== 表单校验工具 ==========
 * 作用：按 auth.config.js 里的规则，校验用户名、密码、昵称、邮箱、手机等。
 *       每个函数：校验通过返回 null，不通过返回错误文案字符串。
 * 与后端 DTO 校验保持一致，避免前端说“通过”后端却说“不通过”。
 */

import authConfig from '@/config/auth.config.js'

const { validation } = authConfig

/** 校验用户名：非空、长度、只允许字母数字下划线中文 */
export function validateUsername(value) {
  if (!value || typeof value !== 'string') return '用户名不能为空'
  const v = value.trim()
  if (v.length < validation.username.minLength)
    return `用户名至少 ${validation.username.minLength} 个字符`
  if (v.length > validation.username.maxLength)
    return `用户名最多 ${validation.username.maxLength} 个字符`
  if (!validation.username.pattern.test(v))
    return '用户名仅支持字母、数字、下划线和中文'
  return null
}

/** 校验密码：非空、长度、是否包含大小写字母和数字等 */
export function validatePassword(value, fieldName = '密码') {
  if (!value || typeof value !== 'string') return `${fieldName}不能为空`
  if (value.length < validation.password.minLength)
    return `${fieldName}至少 ${validation.password.minLength} 个字符`
  if (value.length > validation.password.maxLength)
    return `${fieldName}最多 ${validation.password.maxLength} 个字符`
  if (validation.password.requireUppercase && !/[A-Z]/.test(value))
    return `${fieldName}需包含大写字母`
  if (validation.password.requireLowercase && !/[a-z]/.test(value))
    return `${fieldName}需包含小写字母`
  if (validation.password.requireDigit && !/\d/.test(value))
    return `${fieldName}需包含数字`
  if (validation.password.requireSpecial && !/[!@#$%^&*(),.?":{}|<>]/.test(value))
    return `${fieldName}需包含特殊字符`
  return null
}

/** 校验“确认密码”：先按密码规则校验，再判断两次输入是否一致 */
export function validatePasswordConfirm(password, confirm) {
  const err = validatePassword(confirm, '确认密码')
  if (err) return err
  if (password !== confirm) return '两次输入的密码不一致'
  return null
}

/** 校验昵称：选填，有内容时检查长度 */
export function validateNickname(value) {
  if (!value) return null
  const v = String(value).trim()
  if (v.length > validation.nickname.maxLength)
    return `昵称最多 ${validation.nickname.maxLength} 个字符`
  return null
}

/** 校验邮箱：选填，有内容时检查格式和长度 */
export function validateEmail(value) {
  if (!value) return null
  const v = String(value).trim()
  if (v.length > validation.email.maxLength)
    return `邮箱最多 ${validation.email.maxLength} 个字符`
  if (!validation.email.pattern.test(v)) return '邮箱格式不正确'
  return null
}

/** 校验手机号：选填，有内容时检查格式和长度 */
export function validatePhone(value) {
  if (!value) return null
  const v = String(value).trim()
  if (v.length > validation.phone.maxLength)
    return `手机号最多 ${validation.phone.maxLength} 个字符`
  if (!validation.phone.pattern.test(v)) return '手机号格式不正确'
  return null
}

/** 根据密码内容算“强度”等级，用于注册页显示弱/中/强，返回 { level: 0-4, label: '弱'|'中'|'较强'|'强' } */
export function getPasswordStrength(value) {
  if (!value) return { level: 0, label: '' }
  let score = 0
  if (value.length >= 8) score += 1
  if (value.length >= 12) score += 1
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1
  if (/\d/.test(value)) score += 1
  if (/[!@#$%^&*(),.?":{}|<>]/.test(value)) score += 1
  const levels = ['', '弱', '中', '较强', '强']
  return { level: Math.min(score, 4), label: levels[Math.min(score, 4)] }
}
