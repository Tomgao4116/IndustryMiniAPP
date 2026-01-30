# 登录系统 - Vue3 前端实现说明

## 一、统一配置

所有定量标准集中在 **`src/config/auth.config.js`**，与后端约定一致：

- `apiBaseUrl`：接口基础路径（可配合 `.env` 的 `VITE_API_BASE_URL`）
- `validation`：用户名、密码、昵称、邮箱、手机等校验规则（与后端 DTO 一致）
- `loginLimit`：登录失败警告/限制次数与锁定时长（仅前端提示用）
- `authHeaderKey` / `authHeaderPrefix`：请求头中 Token 的 key，如 `Authorization: Bearer <token>`
- `captcha.enabled`：是否启用验证码（后端未实现时可设为 `false`）

## 二、安全与数据流

1. **注册**
   - 前端：表单校验（与 config 一致）→ 密码 SHA-256 哈希 → 提交 `passwordHash` 等（不提交明文密码）
   - 后端：再次加密 `passwordHash` 后入库；返回的 DTO 不包含敏感信息

2. **登录**
   - 前端：密码同样 SHA-256 后传 `passwordHash`
   - 后端：对 `passwordHash` 再加密后与库中比对；失败次数过多可返回 `warn` / `locked` / `lockUntil`，前端在登录结果中展示

3. **会话**
   - 登录成功后后端返回 JWT，前端 Pinia + `localStorage` 存 Token 和用户摘要
   - 之后所有请求在 **axios 请求拦截器** 中自动在 Header 加上 `Authorization: Bearer <token>`
   - 关闭浏览器再打开：从本地恢复 Token，访问需登录页面时自动带 Token；若后端返回 401（如 Redis 中 token 失效），响应拦截器清空本地并跳转登录

## 三、目录与职责

| 路径 | 职责 |
|------|------|
| `config/auth.config.js` | 统一配置 |
| `utils/crypto.js` | 前端密码哈希（SHA-256） |
| `utils/validator.js` | 表单校验（与 config 一致） |
| `utils/storage.js` | Token/用户信息本地存取 |
| `api/index.js` | Axios 实例、请求头带 Token、401 跳转登录 |
| `api/auth.js` | 注册、登录、验证码接口（密码已在前端哈希） |
| `api/user.js` | 获取/更新个人信息（需登录） |
| `stores/auth.js` | Pinia：token、user、login、register、logout、fetchProfile |
| `router/index.js` | 路由与鉴权守卫（需登录页无 Token 则跳登录） |
| `composables/useAuth.js` | 认证逻辑组合式函数 |
| `composables/useFormValidation.js` | 表单校验组合式函数 |
| `composables/useEncryption.js` | 加密组合式函数 |
| `directives/auth.js` | `v-auth` 指令（按登录态/角色控制显示） |

## 四、后端接口约定（示例）

- `POST /api/auth/register`  
  体：`{ username, passwordHash, nickname?, email?, captchaId?, captchaCode? }`  
  返回：注册结果，不含敏感信息

- `POST /api/auth/login`  
  体：`{ username, passwordHash, captchaId?, captchaCode? }`  
  返回：成功时 `{ token, user }`；失败时可带 `warn`、`locked`、`lockUntil`、`message`

- `GET /api/user/profile`  
  Header：`Authorization: Bearer <token>`  
  返回：当前用户信息（不含敏感字段）

- `PUT /api/user/profile`  
  Header：同上  
  体：`{ nickname?, email?, phone? }`

验证码（可选）：`GET /api/auth/captcha` 返回 `{ captchaId, imageBase64 }` 等。

## 五、运行与代理

- 安装依赖：`npm install`
- 开发：`npm run dev`（默认 `vite.config.js` 将 `/api` 代理到 `http://localhost:8080`，可按需改）
- 构建：`npm run build`
