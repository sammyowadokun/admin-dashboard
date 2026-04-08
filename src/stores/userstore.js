import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('users', () => {
  const users = ref([])
  const loading = ref(false)
  const error = ref(null)

  const searchTerm = ref('')
  const selectedRole = ref('All')

  async function fetchUsers() {
    loading.value = true
    error.value = null

    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = await res.json()

      users.value = data.map((user, index) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        role: index % 3 === 0 ? 'Super Admin' : index % 3 === 1 ? 'Editor' : 'Viewer' 
      }))
    } catch (err) {
      error.value = 'Failed to fetch users'
    } finally {
      loading.value = false
    }
  }

  function addUser(newUser) {
    const exists = users.value.find(user => user.email === newUser.email)

    if (exists) {
      alert('User already exists')
      return
    }

    users.value.push(newUser)
  }

  const filteredUsers = computed(() => {
    return users.value.filter(user => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.value.toLowerCase())

      const matchesRole =
        selectedRole.value === 'All' || user.role === selectedRole.value

      return matchesSearch && matchesRole
    })
  })

  return {
    users,
    loading,
    error,
    searchTerm,
    selectedRole,
    filteredUsers,
    fetchUsers,
    addUser
  }
})