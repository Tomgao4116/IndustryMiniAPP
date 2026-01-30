<!--
  ========== 登录页 Login.vue ==========
  作用：用户名、密码表单；前端校验后调 useAuth().login()，成功跳转（或跳回 redirect），失败显示后端返回的 warn/locked/message。
  密码由 api/auth.js 里先哈希再发，不传明文。
-->
<template>
  <AuthLayout title="登录">
    <form class="auth-form" @submit.prevent="onSubmit">
      <div class="field">
        <label>用户名</label>
        <input
          v-model="form.username"
          type="text"
          autocomplete="username"
          placeholder="请输入用户名"
          @blur="validateField('username', form.username)"
        />
        <span v-if="errors.username" class="error">{{ errors.username }}</span>
      </div>
      <div class="field">
        <label>密码</label>
        <SecureInput
          v-model="form.password"
          placeholder="请输入密码"
          @blur="validateField('password', form.password)"
        />
        <span v-if="errors.password" class="error">{{ errors.password }}</span>
      </div>
      <Captcha
        v-if="authConfig.captcha?.enabled"
        v-model:captcha-id="form.captchaId"
        v-model:captcha-code="form.captchaCode"
      />
      <div v-if="loginResult" class="result" :class="{ error: !loginResult.success }">
        <template v-if="loginResult.warn">登录失败次数较多，请注意账号安全。</template>
        <template v-else-if="loginResult.locked">
          登录失败次数过多，请 {{ loginResult.lockUntil ? `于 ${loginResult.lockUntil} 后` : '' }} 再试。
        </template>
        <template v-else-if="!loginResult.success">{{ loginResult.message }}</template>
      </div>
      <Loader v-if="loading" />
      <button type="submit" class="btn primary" :disabled="loading">登录</button>
      <p class="link">
        没有账号？<router-link to="/register">去注册</router-link>
      </p>
    </form>
  </AuthLayout>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import SecureInput from '@/components/common/SecureInput.vue'
import Captcha from '@/components/common/Captcha.vue'
import Loader from '@/components/ui/Loader.vue'
import { useAuth } from '@/composables/useAuth.js'
import { useFormValidation } from '@/composables/useFormValidation.js'
import authConfig from '@/config/auth.config.js'

const router = useRouter()
const route = useRoute()
const { login } = useAuth()
const { errors, validateField, validateLoginForm, clearErrors } = useFormValidation()

const form = reactive({
  username: '',
  password: '',
  captchaId: '',
  captchaCode: '',
})
const loading = ref(false)
const loginResult = ref(null)

/** 提交登录：先校验表单，再调登录接口，成功则跳转（或 redirect），失败则把结果写入 loginResult 供模板显示 */
async function onSubmit() {
  clearErrors()
  loginResult.value = null
  if (!validateLoginForm(form)) return
  loading.value = true
  try {
    const res = await login({
      username: form.username.trim(),
      password: form.password,
      captchaId: form.captchaId || undefined,
      captchaCode: form.captchaCode || undefined,
    })
    if (res.success) {
      const redirect = route.query.redirect || '/dashboard'
      router.push(redirect)
    } else {
      loginResult.value = res
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-form { max-width: 360px; margin: 0 auto; }
.field { margin-bottom: 1rem; }
.field label { display: block; margin-bottom: 0.25rem; }
.field input { width: 100%; padding: 0.5rem; }
.error { color: #c00; font-size: 0.875rem; }
.result { margin: 0.5rem 0; font-size: 0.875rem; }
.result.error { color: #c00; }
.btn { margin-top: 1rem; padding: 0.5rem 1rem; }
.link { margin-top: 1rem; }
</style>
