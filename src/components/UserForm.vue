<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-user'])

const name = ref('')
const email = ref('')
const role = ref('Admin')

function submitForm() {
  if (!name.value || !email.value) {
    alert('Please fill all fields')
    return
  }

  emit('add-user', {
    id: Date.now(),
    name: name.value,
    email: email.value,
    role: role.value
  })

  name.value = ''
  email.value = ''
  role.value = 'Admin'
}
</script>

<template>
  <div class="grid grid-cols-1 gap-4 md:grid-cols-4">
    <input
      v-model="name"
      type="text"
      placeholder="Enter name"
      class="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
    />

    <input
      v-model="email"
      type="email"
      placeholder="Enter email"
      class="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
    />

    <select
      v-model="role"
      class="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
    >
      <option>Admin</option>
      <option>Editor</option>
      <option>Viewer</option>
    </select>

    <button
      @click="submitForm"
      class="rounded-xl bg-slate-900 px-4 py-3 font-medium text-white transition hover:bg-slate-800"
    >
      Add User
    </button>

  </div>
</template>