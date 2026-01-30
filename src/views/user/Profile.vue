<!--
  ========== 个人中心页 Profile.vue ==========
  作用：需登录才能访问（路由守卫）。进入时调 refreshUser() 拉取当前用户资料并显示；无 Token 或 401 由拦截器跳登录。
-->
<template>
  <div class="profile-page">
    <Header />
    <main class="main">
      <h1>个人信息</h1>
      <Loader v-if="loading && !profile" :show="true" />
      <template v-else-if="profile">
        <div class="card">
          <p><strong>用户名：</strong>{{ profile.username }}</p>
          <p><strong>昵称：</strong>{{ profile.nickname || '—' }}</p>
          <p><strong>邮箱：</strong>{{ profile.email || '—' }}</p>
          <p><strong>手机：</strong>{{ profile.phone || '—' }}</p>
          <router-link to="/user/settings">编辑资料</router-link>
        </div>
      </template>
      <p v-else class="tip">未获取到个人信息，请重新登录。</p>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import Header from '@/components/layout/Header.vue'
import Loader from '@/components/ui/Loader.vue'
import { useAuth } from '@/composables/useAuth.js'

const { user, refreshUser } = useAuth()
const profile = computed(() => user.value)
const loading = ref(true)

/** 进入页面时拉取用户资料，更新 store 和本地存储；401 时由 api 拦截器自动跳登录 */
onMounted(async () => {
  try {
    await refreshUser()
  } catch (e) {
    if (e.response?.status === 401) {
      // 由 api 拦截器处理跳转登录
    }
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.main { padding: 2rem; max-width: 640px; margin: 0 auto; }
.card { background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }
.card p { margin: 0.5rem 0; }
.tip { color: #666; }
</style>
