import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref(null)

  const isAuthenticated = computed(() => !!currentUser.value)

  function login(email, password) {
  if (email === 'admin@example.com' && password === '123456') {
    currentUser.value = {
      id: 1,
      name: 'Super Admin',
      email,
      role: 'Super Admin'
    }
    return true
  }

  if (email === 'editor@example.com' && password === '123456') {
    currentUser.value = {
      id: 2,
      name: 'Editor User',
      email,
      role: 'Editor'
    }
    return true
  }

  if (email === 'viewer@example.com' && password === '123456') {
    currentUser.value = {
      id: 3,
      name: 'Viewer User',
      email,
      role: 'Viewer'
    }
    return true
  }

  return false
}

  function logout() {
    currentUser.value = null
  }

  return {
    currentUser,
    isAuthenticated,
    login,
    logout
  }
})