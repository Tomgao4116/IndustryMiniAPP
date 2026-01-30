<!--
  ========== 密码强度指示器 PasswordStrength.vue ==========
  作用：根据当前输入的密码显示强度（弱/中/较强/强）和进度条，用于注册页。
  使用：<PasswordStrength :password="form.password" />
-->
<template>
  <div v-if="password" class="strength">
    <span class="label">密码强度：</span>
    <span class="value" :class="'level-' + strength.level">{{ strength.label || '弱' }}</span>
    <div class="bar">
      <div class="fill" :style="{ width: (strength.level / 4) * 100 + '%' }" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getPasswordStrength } from '@/utils/validator.js'

const props = defineProps({
  password: { type: String, default: '' },
})

/** 根据密码内容算出强度等级和文案 */
const strength = computed(() => getPasswordStrength(props.password))
</script>

<style scoped>
.strength { margin-top: 0.25rem; font-size: 0.875rem; color: #666; }
.bar { height: 4px; background: #eee; border-radius: 2px; overflow: hidden; margin-top: 4px; }
.fill { height: 100%; background: #0a0; transition: width 0.2s; }
.level-1 .value { color: #c00; }
.level-2 .value { color: #f80; }
.level-3 .value { color: #fa0; }
.level-4 .value { color: #0a0; }
</style>
