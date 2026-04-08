<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from './components/SideBar.vue'
import Topbar from './components/TopBar.vue'

const route = useRoute()

const isLoginPage = computed(() => route.path === '/login')
</script>

<template>
  <div v-if="isLoginPage">
    <router-view />
  </div>

  <div v-else class="flex min-h-screen bg-slate-100">
    <Sidebar />

    <div class="flex flex-1 flex-col">
      <Topbar />

      <main class="flex-1 p-6">
        <router-view />
      </main>
    </div>
  </div>
</template>