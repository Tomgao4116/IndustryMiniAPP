<!--
  ========== 登录后空白页 Dashboard.vue ==========
  作用：登录成功后默认跳转到此页，作为“工作台/空白页”，可在此扩展内容。
-->
<template>
  <div class="dashboard">
    <Header />
    <main class="main">
      <p class="welcome">欢迎回来，您已登录。</p>
      <!-- 此处可扩展：工作台内容、快捷入口等 -->
    </main>
  </div>
</template>

<script setup>
import Header from '@/components/layout/Header.vue'
</script>

<style scoped>
.dashboard { min-height: 100vh; }
.main {
  padding: 3rem 1.5rem;
  max-width: 640px;
  margin: 0 auto;
}
.welcome {
  margin: 0;
  font-size: 1rem;
  color: var(--color-text-muted);
}
</style>
