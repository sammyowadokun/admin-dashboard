<script setup>
import { useAuthStore } from '../stores/authstore'

const authStore = useAuthStore()
</script>

<template>
  <aside class="w-64 min-h-screen bg-slate-900 text-white px-5 py-6">
    <h2 class="mb-8 text-2xl font-bold">SuperAdmin</h2>

    <nav class="flex flex-col gap-3">
      <router-link to="/" class="hover:text-blue-400">
        Dashboard
      </router-link>

      <router-link
        v-if="['Super Admin', 'Editor'].includes(authStore.currentUser?.role)"
        to="/users"
        class="hover:text-blue-400"
      >
        Users
      </router-link>

      <router-link
        v-if="authStore.currentUser?.role === 'Super Admin'"
        to="/settings"
        class="hover:text-blue-400"
      >
        Settings
      </router-link>
    </nav>
  </aside>
</template>