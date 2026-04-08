<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authstore'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const errorMessage = ref('')

function handleLogin() {
  errorMessage.value = ''

  const success = authStore.login(email.value, password.value)

  if (success) {
    router.push('/')
  } else {
    errorMessage.value = 'Invalid email or password'
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-slate-100 px-4">
    <div class="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
      <h2 class="mb-2 text-2xl font-bold text-slate-800">Login</h2>
      <p class="mb-6 text-sm text-slate-500">Sign in to access the superAdmin dashboard</p>

      <div class="space-y-4">
        <input
          v-model="email"
          type="email"
          placeholder="Enter email"
          class="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        <input
          v-model="password"
          type="password"
          placeholder="Enter password"
          class="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        <button
          @click="handleLogin"
          class="w-full rounded-xl bg-slate-900 px-4 py-3 font-medium text-white transition hover:bg-slate-800"
        >
          Login
        </button>

        <p v-if="errorMessage" class="text-sm text-red-500">
          {{ errorMessage }}
        </p>

        <div class="rounded-xl bg-slate-100 p-4 text-sm text-slate-600">
          <p><strong>Email:</strong> admin@example.com</p>
          <p><strong>Password:</strong> 123456</p>
        </div>
      </div>
    </div>
  </div>
</template>