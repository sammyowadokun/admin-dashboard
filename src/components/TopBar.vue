<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authstore'

const router = useRouter()
const authStore = useAuthStore()

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <header class="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
    <div>
      <h1 class="text-xl font-bold text-slate-800">Admin Dashboard</h1>
      <p class="text-sm text-slate-500">Manage your platform smoothly</p>
    </div>

    <div class="flex items-center gap-3">
      <div class="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
        {{ authStore.currentUser?.name || 'Guest' }}
      </div>

      <button
        @click="handleLogout"
        class="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
      >
        Logout
      </button>
    </div>
  </header>
</template>