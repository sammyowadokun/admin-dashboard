import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/DashBoard.vue'
import UsersPage from '../views/UsersPage.vue'
import SettingsPage from '../views/SettingsPage.vue'
import LoginPage from '../views/LoginPage.vue'
import { useAuthStore } from '../stores/authstore'


const routes = [
  {
    path: '/login',
    name: 'LoginPage',
    component: LoginPage,
  },
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/users',
    name: 'UsersPage',
    component: UsersPage,
    meta: { requiresAuth: true, role: ['Super Admin', 'Editor'] }
  },
  {
    path: '/settings',
    name: 'SettingsPage',
    component: SettingsPage,
    meta: { requiresAuth: true, role: ['Super Admin'] }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.currentUser) {
    return '/login'
  }

  if (to.meta.role && authStore.currentUser) {
    if (!to.meta.role.includes(authStore.currentUser.role)) {
      return '/'
    }
  }

  if (to.path === '/login' && authStore.currentUser) {
    return '/'
  }
})


export default router