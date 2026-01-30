<!--
  ========== 注册页 Register.vue ==========
  作用：用户名、密码、确认密码、选填昵称/邮箱；前端校验后调 useAuth().register()，成功提示并跳登录页。
  密码在 api/auth.js 里先哈希再发，不传明文。
-->
<template>
  <AuthLayout title="注册">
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
        <PasswordStrength :password="form.password" />
        <span v-if="errors.password" class="error">{{ errors.password }}</span>
      </div>
      <div class="field">
        <label>确认密码</label>
        <SecureInput
          v-model="form.passwordConfirm"
          placeholder="请再次输入密码"
          @blur="validateField('passwordConfirm', form.passwordConfirm, { password: form.password })"
        />
        <span v-if="errors.passwordConfirm" class="error">{{ errors.passwordConfirm }}</span>
      </div>
      <div class="field">
        <label>昵称（选填）</label>
        <input v-model="form.nickname" type="text" placeholder="昵称" @blur="validateField('nickname', form.nickname)" />
        <span v-if="errors.nickname" class="error">{{ errors.nickname }}</span>
      </div>
      <div class="field">
        <label>邮箱（选填）</label>
        <input v-model="form.email" type="email" placeholder="邮箱" @blur="validateField('email', form.email)" />
        <span v-if="errors.email" class="error">{{ errors.email }}</span>
      </div>
      <Captcha
        v-if="authConfig.captcha?.enabled"
        v-model:captcha-id="form.captchaId"
        v-model:captcha-code="form.captchaCode"
      />
      <div v-if="registerResult" class="result" :class="{ error: !registerResult.success }">
        {{ registerResult.message }}
      </div>
      <Loader v-if="loading" />
      <button type="submit" class="btn primary" :disabled="loading">注册</button>
      <p class="link">
        已有账号？<router-link to="/login">去登录</router-link>
      </p>
    </form>
  </AuthLayout>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import SecureInput from '@/components/common/SecureInput.vue'
import PasswordStrength from '@/components/common/PasswordStrength.vue'
import Captcha from '@/components/common/Captcha.vue'
import Loader from '@/components/ui/Loader.vue'
import { useAuth } from '@/composables/useAuth.js'
import { useFormValidation } from '@/composables/useFormValidation.js'
import authConfig from '@/config/auth.config.js'

const router = useRouter()
const { register } = useAuth()
const { errors, validateField, validateRegisterForm, clearErrors } = useFormValidation()

const form = reactive({
  username: '',
  password: '',
  passwordConfirm: '',
  nickname: '',
  email: '',
  captchaId: '',
  captchaCode: '',
})
const loading = ref(false)
const registerResult = ref(null)

/** 提交注册：先校验表单，再调注册接口，成功则提示并跳登录页，失败则显示 message */
async function onSubmit() {
  clearErrors()
  registerResult.value = null
  if (!validateRegisterForm(form)) return
  loading.value = true
  try {
    const res = await register({
      username: form.username.trim(),
      password: form.password,
      nickname: form.nickname?.trim() || undefined,
      email: form.email?.trim() || undefined,
      captchaId: form.captchaId || undefined,
      captchaCode: form.captchaCode || undefined,
    })
    if (res.success !== false) {
      registerResult.value = { success: true, message: '注册成功，请登录' }
      setTimeout(() => router.push('/login'), 1500)
    } else {
      registerResult.value = { success: false, message: res.message || '注册失败' }
    }
  } catch (e) {
    registerResult.value = {
      success: false,
      message: e.response?.data?.message || e.message || '注册失败',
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
