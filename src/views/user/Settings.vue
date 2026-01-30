<!--
  ========== 编辑资料页 Settings.vue ==========
  作用：需登录才能访问。进入时拉取当前用户资料填表；提交时校验后调 updateProfile，成功则 refreshUser 并提示。
-->
<template>
  <div class="settings-page">
    <Header />
    <main class="main">
      <h1>编辑资料</h1>
      <form v-if="form" class="form" @submit.prevent="onSubmit">
        <div class="field">
          <label>昵称</label>
          <input v-model="form.nickname" type="text" placeholder="昵称" />
          <span v-if="errors.nickname" class="error">{{ errors.nickname }}</span>
        </div>
        <div class="field">
          <label>邮箱</label>
          <input v-model="form.email" type="email" placeholder="邮箱" />
          <span v-if="errors.email" class="error">{{ errors.email }}</span>
        </div>
        <div class="field">
          <label>手机</label>
          <input v-model="form.phone" type="tel" placeholder="手机号" />
          <span v-if="errors.phone" class="error">{{ errors.phone }}</span>
        </div>
        <div v-if="saveResult" class="result" :class="{ error: !saveResult.success }">
          {{ saveResult.message }}
        </div>
        <Loader :show="saving" />
        <button type="submit" class="btn primary" :disabled="saving">保存</button>
      </form>
      <Loader v-else-if="loading" :show="true" />
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import Header from '@/components/layout/Header.vue'
import Loader from '@/components/ui/Loader.vue'
import { getProfile, updateProfile } from '@/api/user.js'
import { useAuth } from '@/composables/useAuth.js'
import { useFormValidation } from '@/composables/useFormValidation.js'

const form = ref(null)
const loading = ref(true)
const saving = ref(false)
const saveResult = ref(null)
const { refreshUser } = useAuth()
const { errors, validateField, clearErrors } = useFormValidation()

/** 进入页面时拉取用户资料，填充表单 */
onMounted(async () => {
  try {
    const data = await getProfile()
    form.value = reactive({
      nickname: data.nickname || '',
      email: data.email || '',
      phone: data.phone || '',
    })
  } catch (e) {
    form.value = null
  } finally {
    loading.value = false
  }
})

/** 提交修改：校验昵称/邮箱/手机后调 updateProfile，成功则刷新用户信息并提示 */
async function onSubmit() {
  if (!form.value) return
  clearErrors()
  saveResult.value = null
  let valid = true
  if (!validateField('nickname', form.value.nickname)) valid = false
  if (!validateField('email', form.value.email)) valid = false
  if (!validateField('phone', form.value.phone)) valid = false
  if (!valid) return
  saving.value = true
  try {
    await updateProfile({
      nickname: form.value.nickname?.trim() || undefined,
      email: form.value.email?.trim() || undefined,
      phone: form.value.phone?.trim() || undefined,
    })
    await refreshUser()
    saveResult.value = { success: true, message: '保存成功' }
  } catch (e) {
    saveResult.value = {
      success: false,
      message: e.response?.data?.message || e.message || '保存失败',
    }
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.main { padding: 2rem; max-width: 480px; margin: 0 auto; }
.form .field { margin-bottom: 1rem; }
.form label { display: block; margin-bottom: 0.25rem; }
.form input { width: 100%; padding: 0.5rem; box-sizing: border-box; }
.error { color: #c00; font-size: 0.875rem; }
.result { margin: 0.5rem 0; }
.result.error { color: #c00; }
.btn { margin-top: 1rem; padding: 0.5rem 1rem; }
</style>
