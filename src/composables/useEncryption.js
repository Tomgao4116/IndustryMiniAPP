/**
 * ========== 加密组合式函数 useEncryption ==========
 * 作用：在组件里需要“前端加密密码”时调用，得到哈希值再发给后端。
 * 返回：hashPassword、hashPasswordWithSalt、encryptPassword（可选盐）。
 */

import { hashPassword, hashPasswordWithSalt } from '@/utils/crypto.js'

export function useEncryption() {
  /** 对明文密码做哈希，可选传盐（若后端要求盐+密码一起哈希） */
  async function encryptPassword(plainPassword, salt) {
    if (salt) {
      return hashPasswordWithSalt(plainPassword, salt)
    }
    return hashPassword(plainPassword)
  }

  return {
    hashPassword,
    hashPasswordWithSalt,
    encryptPassword,
  }
}
