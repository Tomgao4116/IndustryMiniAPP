<!--
  ========== 认证页布局 AuthLayout.vue ==========
  作用：登录/注册页共用的外层布局：居中白卡片 + 标题（由父组件传 title）+ 插槽里放表单内容。
-->
<template>
  <div class="auth-layout">
    <div class="auth-card">
      <h1 class="title">{{ title }}</h1>
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: '' },
})
</script>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
}
.auth-card {
  background: #fff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  width: 100%;
  max-width: 420px;
}
.title {
  margin: 0 0 1.5rem;
  font-size: 1.5rem;
  text-align: center;
}
</style>
