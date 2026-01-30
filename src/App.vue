<!--
  ========== 根组件 App.vue ==========
  作用：整个应用的最外层，只放一个 <router-view />，根据当前路由显示对应页面（首页/登录/注册/个人中心等）。
-->
<template>
  <router-view />
</template>

<script setup>
</script>

<style>
/* 全局样式：字体、CSS 变量（颜色、圆角、阴影）、基础重置 */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

:root {
  --color-bg: #f8fafc;
  --color-surface: #ffffff;
  --color-primary: #0f766e;
  --color-primary-hover: #0d9488;
  --color-primary-light: #ccfbf1;
  --color-text: #1e293b;
  --color-text-muted: #64748b;
  --color-border: #e2e8f0;
  --radius: 12px;
  --radius-sm: 8px;
  --shadow: 0 1px 3px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);
  --shadow-lg: 0 12px 40px rgba(0,0,0,0.1);
}

* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  background: var(--color-bg);
  color: var(--color-text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
#app { min-height: 100vh; }
</style>
