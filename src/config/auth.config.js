/**
 * ========== 认证统一配置文件 ==========
 * 作用：把登录、注册、会话相关的“定量标准”集中写在这里，
 *       与后端约定一致，避免前后端校验规则冲突。
 * 使用：在 api、utils、stores、页面里 import 后读取各项配置。
 */

export default {
  // ---------- 接口与存储 ----------
  // 所有请求的前缀，如 /api；可通过 .env 的 VITE_API_BASE_URL 覆盖
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api',
  // 存到 localStorage 时用的 key，存的是登录后拿到的 JWT
  tokenStorageKey: 'auth_token',
  // 存用户简要信息的 key（只存非敏感信息，如昵称、头像地址）
  userStorageKey: 'auth_user',

  // ---------- 表单校验规则（与后端 DTO 一致） ----------
  validation: {
    username: {
      minLength: 2,   // 最少字符数
      maxLength: 32,
      pattern: /^[a-zA-Z0-9_\u4e00-\u9fa5]+$/,  // 只允许字母、数字、下划线、中文
    },
    password: {
      minLength: 8,
      maxLength: 32,
      requireUppercase: true,   // 必须有大写字母
      requireLowercase: true,   // 必须有小写字母
      requireDigit: true,       // 必须有数字
      requireSpecial: false,    // 是否必须包含特殊字符
    },
    nickname: { maxLength: 32 },
    email: {
      maxLength: 64,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,  // 简单邮箱格式
    },
    phone: {
      maxLength: 20,
      pattern: /^[\d\-+() ]+$/,  // 数字、横线、括号、空格
    },
  },

  // ---------- 登录失败限制（仅用于前端提示，实际限制在后端） ----------
  loginLimit: {
    warnThreshold: 3,        // 失败几次后端会返回“警告”
    lockThreshold: 5,         // 失败几次后端会“限制登录”
    lockDurationMinutes: 15,  // 限制时长（分钟）
  },

  // ---------- 请求头里放 Token 的方式 ----------
  // 后端校验 JWT 时，会从请求头里读 Authorization: Bearer <token>
  authHeaderKey: 'Authorization',
  authHeaderPrefix: 'Bearer ',

  // ---------- 验证码（可选） ----------
  // 后端没有验证码接口时请设为 false，否则会一直请求失败
  captcha: {
    enabled: false,
    length: 4,
    expireSeconds: 300,
  },
}
