<script setup>
// import UserCard from '../components/UserCard.vue'
import { useUserStore } from '../stores/userstore'

const userStore = useUserStore()  
</script>

<template>
  <div class="p-6">
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-slate-800 mb-4">Dashboard Overview</h2>
      <p class="text-slate-500">Monitor activities and platform statistics</p>
    </div>
    
    <div class="grid grid-cols-2 gap-5 md:grid-cols-3">
      <div class="bg-wite p-4 rounded shadow">
        <h3 class="text-xl font-semibold text-slate-800">Total Users</h3>
        <p class="text-2xl font-bold text-blue-600">{{ userStore.users.length }}</p>
      </div>
    </div>

  </div>
</template>