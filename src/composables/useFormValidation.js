/**
 * ========== 表单校验组合式函数 useFormValidation ==========
 * 作用：在登录/注册/设置页里统一做表单校验；errors 里按字段存错误文案，方便模板里显示。
 * 返回：errors、setError、validateField、validateRegisterForm、validateLoginForm、clearErrors、hasErrors。
 */

import { ref, computed } from 'vue'
import {
  validateUsername,
  validatePassword,
  validatePasswordConfirm,
  validateNickname,
  validateEmail,
  validatePhone,
} from '@/utils/validator.js'

export function useFormValidation() {
  /** 错误信息对象，如 { username: '用户名不能为空', password: '密码至少8位' } */
  const errors = ref({})

  /** 给某个字段设置或清除错误文案 */
  function setError(field, message) {
    if (!errors.value) errors.value = {}
    if (message) {
      errors.value[field] = message
    } else {
      delete errors.value[field]
    }
  }

  /** 校验单个字段，把结果写入 errors，通过返回 true，不通过返回 false */
  function validateField(field, value, opts = {}) {
    let msg = null
    switch (field) {
      case 'username':
        msg = validateUsername(value)
        break
      case 'password':
        msg = validatePassword(value, opts.label || '密码')
        break
      case 'passwordConfirm':
        msg = validatePasswordConfirm(opts.password, value)
        break
      case 'nickname':
        msg = validateNickname(value)
        break
      case 'email':
        msg = validateEmail(value)
        break
      case 'phone':
        msg = validatePhone(value)
        break
      default:
        break
    }
    setError(field, msg)
    return msg == null
  }

  /** 一次性校验注册表单所有必填和选填项，全部通过返回 true */
  function validateRegisterForm(form) {
    const { username, password, passwordConfirm, nickname, email, phone } = form
    let valid = true
    if (!validateField('username', username)) valid = false
    if (!validateField('password', password)) valid = false
    if (!validateField('passwordConfirm', passwordConfirm, { password })) valid = false
    if (nickname != null && nickname !== '' && !validateField('nickname', nickname)) valid = false
    if (email != null && email !== '' && !validateField('email', email)) valid = false
    if (phone != null && phone !== '' && !validateField('phone', phone)) valid = false
    return valid
  }

  /** 一次性校验登录表单（用户名、密码） */
  function validateLoginForm(form) {
    const { username, password } = form
    let valid = true
    if (!validateField('username', username)) valid = false
    if (!validateField('password', password)) valid = false
    return valid
  }

  /** 清空所有字段错误，提交前或重新输入时调用 */
  function clearErrors() {
    errors.value = {}
  }

  /** 当前是否有任意一个字段有错误 */
  const hasErrors = computed(() => Object.keys(errors.value).length > 0)

  return {
    errors,
    setError,
    validateField,
    validateRegisterForm,
    validateLoginForm,
    clearErrors,
    hasErrors,
  }
}
