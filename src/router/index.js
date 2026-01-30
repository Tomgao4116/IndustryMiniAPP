/**
 * ========== 路由配置与鉴权守卫 ==========
 * 作用：
 * 1. 定义所有页面的路径和对应组件（路由表）。
 * 2. beforeEach：进入“需登录”的页面时，若本地没有 Token 就跳转到登录页，并记下 redirect 以便登录后跳回。
 * 3. 若访问的是“仅游客”页面（如登录/注册）且已登录，则重定向到首页。
 */

import { createRouter, createWebHashHistory } from 'vue-router'
import { getToken } from '@/utils/storage.js'

// ---------- 路由表 ----------
// meta.requiresAuth: true 表示必须登录才能访问
// meta.guest: true 表示仅未登录时可访问（已登录会重定向到首页）
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: { requiresAuth: false, guest: true },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/Register.vue'),
    meta: { requiresAuth: false, guest: true },
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/user/profile',
    name: 'Profile',
    component: () => import('@/views/user/Profile.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/user/settings',
    name: 'Settings',
    component: () => import('@/views/user/Settings.vue'),
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHashHistory(),  // 使用 #/ 这种 hash 模式，不依赖服务器配置
  routes,
})

// ---------- 全局前置守卫：每次跳转前执行 ----------
router.beforeEach((to, from, next) => {
  const token = getToken()
  const requiresAuth = to.matched.some((r) => r.meta.requiresAuth)  // 目标页是否需要登录
  const guestOnly = to.matched.some((r) => r.meta.guest)             // 目标页是否“仅游客”

  // 需要登录但没 Token → 去登录页，并带上 redirect 方便登录后跳回
  if (requiresAuth && !token) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
    return
  }
  // 已登录却访问“仅游客”页（如登录/注册）→ 去首页
  if (guestOnly && token) {
    next({ name: 'Home' })
    return
  }
  next()
})

export default router
