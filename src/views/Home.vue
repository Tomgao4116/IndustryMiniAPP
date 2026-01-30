<!--
  ========== 首页 Home.vue ==========
  作用：展示欢迎文案；未登录时显示“登录/注册”按钮，已登录时显示“个人中心/退出”。
-->
<template>
  <div class="home">
    <Header />
    <main class="main">
      <div class="hero">
        <h1 class="title">欢迎使用工业小程序</h1>
        <p class="subtitle">安全登录，便捷管理您的账户与个人信息</p>
      </div>
      <div class="card card--actions">
        <template v-if="!isLoggedIn">
          <p class="card-desc">登录或注册以继续使用</p>
          <div class="actions">
            <router-link to="/login" class="btn btn--secondary">登录</router-link>
            <router-link to="/register" class="btn btn--primary">注册</router-link>
          </div>
        </template>
        <template v-else>
          <p class="card-desc">您已登录，可管理个人资料</p>
          <div class="actions">
            <router-link to="/user/profile" class="btn btn--primary">个人中心</router-link>
            <button type="button" class="btn btn--secondary" @click="handleLogout">退出</button>
          </div>
        </template>
      </div>
    </main>
  </div>
</template>

<script setup>
import Header from '@/components/layout/Header.vue'
import { useAuth } from '@/composables/useAuth.js'
import { useRouter } from 'vue-router'

const { isLoggedIn, logout } = useAuth()
const router = useRouter()

/** 点击退出：清空登录态并跳回首页 */
function handleLogout() {
  logout()
  router.push('/')
}
</script>

<style scoped>
.home { min-height: 100vh; }
.main {
  padding: 3rem 1.5rem 4rem;
  max-width: 640px;
  margin: 0 auto;
}
.hero {
  text-align: center;
  margin-bottom: 2.5rem;
}
.title {
  margin: 0 0 0.75rem;
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--color-text);
  line-height: 1.3;
}
.subtitle {
  margin: 0;
  font-size: 1rem;
  color: var(--color-text-muted);
  font-weight: 500;
}
.card {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow-md);
  padding: 2rem;
  border: 1px solid var(--color-border);
}
.card-desc {
  margin: 0 0 1.5rem;
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}
.actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 0.9375rem;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, transform 0.1s;
}
.btn:active { transform: scale(0.98); }
.btn--primary {
  background: var(--color-primary);
  color: #fff;
}
.btn--primary:hover {
  background: var(--color-primary-hover);
}
.btn--secondary {
  background: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
}
.btn--secondary:hover {
  background: var(--color-bg);
  border-color: var(--color-text-muted);
}
</style>
