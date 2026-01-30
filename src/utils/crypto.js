/**
 * ========== 前端密码加密工具 ==========
 * 作用：在把密码发给后端之前，先做一次 SHA-256 哈希，
 *       这样网络里传的是哈希值，不是明文，降低泄露风险。
 * 注意：后端收到后还会再加密一次再存库，这里不能替代后端加密。
 */

/** 把字符串转成 ArrayBuffer，供 crypto.subtle.digest 使用 */
function str2ab(str) {
  const enc = new TextEncoder()
  return enc.encode(str)
}

/** 把哈希结果的 ArrayBuffer 转成十六进制字符串，方便传输 */
function ab2hex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

/**
 * 对明文密码做 SHA-256 哈希（前端第一次加密）
 * 返回值会作为 passwordHash 发给后端，后端再加密后与数据库里的密文比对
 */
export async function hashPassword(plainPassword) {
  const buffer = str2ab(plainPassword)
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer)
  return ab2hex(hashBuffer)
}

/**
 * 带盐的哈希（可选）
 * 若后端要求“盐+密码”一起哈希，可把盐传进来，这里会拼成 "盐:密码" 再哈希
 */
export async function hashPasswordWithSalt(plainPassword, salt = '') {
  const toHash = salt ? `${salt}:${plainPassword}` : plainPassword
  return hashPassword(toHash)
}
