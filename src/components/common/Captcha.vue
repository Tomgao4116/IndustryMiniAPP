<!--
  ========== 验证码组件 Captcha.vue ==========
  作用：请求后端获取验证码图片并展示，用户输入后通过 v-model:captchaId、v-model:captchaCode 传给父组件。
  仅在 config 里 captcha.enabled 为 true 时在登录/注册页显示；后端未实现接口时请关闭 captcha。
-->
<template>
  <div class="captcha">
    <div class="input-row">
      <input
        v-model="code"
        type="text"
        placeholder="验证码"
        maxlength="6"
        autocomplete="off"
        @input="$emit('update:captchaCode', $event.target.value)"
      />
      <img
        v-if="imageUrl"
        :src="imageUrl"
        alt="验证码"
        class="captcha-img"
        @click="loadCaptcha"
      />
    </div>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { getCaptcha } from '@/api/auth.js'

const props = defineProps({
  captchaId: { type: String, default: '' },
  captchaCode: { type: String, default: '' },
})
const emit = defineEmits(['update:captchaId', 'update:captchaCode'])

const code = ref(props.captchaCode)
const imageUrl = ref('')
const error = ref('')

watch(() => props.captchaCode, (v) => { code.value = v })
watch(code, (v) => emit('update:captchaCode', v))

/** 请求后端获取验证码图片，把 captchaId 和图片地址交给父组件；失败时显示“获取验证码失败” */
async function loadCaptcha() {
  error.value = ''
  try {
    const res = await getCaptcha()
    emit('update:captchaId', res.captchaId || res.id)
    imageUrl.value = res.imageBase64 || res.imageUrl || ''
  } catch (e) {
    error.value = '获取验证码失败'
  }
}

// 挂载时拉取一次验证码；若后端未实现接口会报错，可在 config 里关闭 captcha.enabled
loadCaptcha().catch(() => {})
</script>

<style scoped>
.captcha { margin: 1rem 0; }
.input-row { display: flex; gap: 0.5rem; align-items: center; }
.input-row input { flex: 1; padding: 0.5rem; }
.captcha-img { height: 36px; cursor: pointer; border: 1px solid #ddd; border-radius: 4px; }
.error { color: #c00; font-size: 0.875rem; margin-top: 0.25rem; }
</style>
