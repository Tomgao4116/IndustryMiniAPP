/**
 * ========== 应用入口 main.js ==========
 * 作用：创建 Vue 应用，挂载路由、Pinia、全局指令，并把根组件挂到 #app 上。
 */

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router/index.js'
import authDirective from './directives/auth.js'

// 创建应用实例
const app = createApp(App)
const pinia = createPinia()

// 使用插件：Pinia（状态管理）、Vue Router（路由）
app.use(pinia)
app.use(router)
// 注册全局指令 v-auth，在任意组件里可用
app.directive('auth', authDirective)

// 把 router 挂到 window，供 api/index.js 里 401 响应拦截器跳转登录页用（那时可能拿不到 router 实例）
if (typeof window !== 'undefined') {
  window.__router = router
}

// 把根组件挂载到 index.html 里的 <div id="app"></div>
app.mount('#app')
