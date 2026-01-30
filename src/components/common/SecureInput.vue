<!--
  ========== 安全输入框 SecureInput.vue ==========
  作用：密码输入框，默认 type="password" 隐藏输入；可用 v-model 绑定值，用法同普通 input。
-->
<template>
  <input
    :type="visible ? 'text' : 'password'"
    :value="modelValue"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    @input="$emit('update:modelValue', $event.target.value)"
  />
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  autocomplete: { type: String, default: 'current-password' },
})
defineEmits(['update:modelValue'])

/** 是否显示明文（当前未用，可扩展“显示/隐藏密码”按钮） */
const visible = ref(false)
</script>

<style scoped>
input { width: 100%; padding: 0.5rem; box-sizing: border-box; }
</style>
