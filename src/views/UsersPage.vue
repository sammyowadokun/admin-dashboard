<script setup>
import { onMounted } from 'vue'
import UserForm from '../components/UserForm.vue'
import { useUserStore } from '../stores/userstore'

const userStore = useUserStore()

onMounted(() => {
  if (!userStore.users.length) {
    userStore.fetchUsers()
  }
})
</script>

<template>
  <div>
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-slate-800">Users</h2>
      <p class="text-slate-500">Manage all registered users</p>
    </div>

    <div class="mb-6 rounded-2xl bg-white p-5 shadow-sm">
      <UserForm @add-user="userStore.addUser" />
    </div>

    <div class="mb-6 grid grid-cols-1 gap-4 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-3">
      <input
        v-model="userStore.searchTerm"
        type="text"
        placeholder="Search by name or email"
        class="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
      />

      <select
        v-model="userStore.selectedRole"
        class="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
      >
        <option>All</option>
        <option>Admin</option>
        <option>Editor</option>
        <option>Viewer</option>
      </select>

      <div class="flex items-center rounded-xl bg-slate-100 px-4 py-3 text-sm font-medium text-slate-600">
        Total Results: {{ userStore.filteredUsers.length }}
      </div>
    </div>

    <p v-if="userStore.loading" class="text-blue-500">Loading users...</p>
    <p v-else-if="userStore.error" class="text-red-500">{{ userStore.error }}</p>

    <div v-else class="overflow-hidden rounded-2xl bg-white shadow-sm">
      <table class="min-w-full border-collapse">
        <thead class="bg-slate-100">
          <tr>
            <th class="px-6 py-4 text-left text-sm font-semibold text-slate-700">Name</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-slate-700">Email</th>
            <th class="px-6 py-4 text-left text-sm font-semibold text-slate-700">Role</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="user in userStore.filteredUsers"
            :key="user.id"
            class="border-t border-slate-200"
          >
            <td class="px-6 py-4 text-sm text-slate-700">{{ user.name }}</td>
            <td class="px-6 py-4 text-sm text-slate-500">{{ user.email }}</td>
            <td class="px-6 py-4">
              <span class="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                {{ user.role }}
              </span>
            </td>
          </tr>

          <tr v-if="userStore.filteredUsers.length === 0">
            <td colspan="3" class="px-6 py-6 text-center text-sm text-slate-500">
              No matching users found
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>