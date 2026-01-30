<!--
  ========== 顶部导航 Header.vue ==========
  作用：品牌区（点击回首页）+ 导航链接。已登录显示“个人中心/设置/退出”，未登录显示“登录/注册”。
-->
<template>
  <header class="header">
    <router-link to="/" class="logo">
      <span class="logo-icon">◆</span>
      <span>工业小程序</span>
    </router-link>
    <nav>
      <template v-if="isLoggedIn">
        <router-link to="/dashboard" class="nav-link">工作台</router-link>
        <router-link to="/user/profile" class="nav-link">个人中心</router-link>
        <router-link to="/user/settings" class="nav-link">设置</router-link>
        <button class="btn-outline" @click="handleLogout">退出</button>
      </template>
      <template v-else>
        <router-link to="/login" class="nav-link">登录</router-link>
        <router-link to="/register" class="nav-link nav-link--primary">注册</router-link>
      </template>
    </nav>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth.js'

const router = useRouter()
const { isLoggedIn, logout } = useAuth()

/** 点击退出：清空登录态并跳回首页 */
function handleLogout() {
  logout()
  router.push('/')
}
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.875rem 2rem;
  background: var(--color-surface);
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  z-index: 100;
}
.logo {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1.125rem;
  text-decoration: none;
  color: var(--color-text);
  letter-spacing: -0.02em;
}
.logo:hover { color: var(--color-primary); }
.logo-icon {
  color: var(--color-primary);
  font-size: 0.9em;
}
nav { display: flex; gap: 0.5rem; align-items: center; }
.nav-link {
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  transition: color 0.2s, background 0.2s;
}
.nav-link:hover {
  color: var(--color-primary);
  background: var(--color-primary-light);
}
.nav-link--primary {
  color: var(--color-primary);
  background: var(--color-primary-light);
}
.nav-link--primary:hover {
  color: #fff;
  background: var(--color-primary);
}
.btn-outline {
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: transparent;
  font-weight: 500;
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s, background 0.2s;
}
.btn-outline:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
  background: var(--color-primary-light);
}
</style>
