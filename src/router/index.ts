import { createRouter, createWebHistory } from 'vue-router'
import authService from '../services/authService'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('../views/HomeView.vue')
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/LoginView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('../views/RegisterView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/profile',
      name: 'Profile',
      component: () => import('../views/ProfileView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

// Guard: proteger rutas
router.beforeEach((to: any) => {
  const isAuthenticated = authService.isAuthenticated()

  // si requiere auth y no hay sesión -> login
  if (to.meta?.requiresAuth && !isAuthenticated) {
    return { name: 'Login' }
  }

  // si requiere guest y sí hay sesión -> profile
  if (to.meta?.requiresGuest && isAuthenticated) {
    return { name: 'Profile' }
  }

  return true
})

export default router
