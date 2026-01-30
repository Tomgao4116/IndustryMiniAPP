<!--
  ========== 加载指示器 Loader.vue ==========
  作用：显示转圈 + 文案（默认“加载中...”），用于登录/注册/设置页提交时或拉取数据时。
  使用：<Loader :show="loading" /> 或 <Loader :show="loading" text="保存中..." />
-->
<template>
  <div v-if="show" class="loader">
    <span class="spinner" /> {{ text }}
  </div>
</template>

<script setup>
defineProps({
  show: { type: Boolean, default: true },
  text: { type: String, default: '加载中...' },
})
</script>

<style scoped>
.loader { display: inline-flex; align-items: center; gap: 0.5rem; margin: 0.5rem 0; }
.spinner {
  display: inline-block;
  width: 18px;
  height: 18px;
  border: 2px solid #eee;
  border-top-color: #333;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
