<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import authService from './services/authService'

const router = useRouter()

// Para que el navbar reaccione cuando cambie el token,
// usamos un "trigger" que se recalcula cuando cambiamos ruta.
const routeTrigger = ref(0)

watchEffect(() => {
  // cada navegación cambia esto y fuerza recomputo
  routeTrigger.value = router.currentRoute.value.fullPath.length
})

const isAuthenticated = computed(() => {
  // usamos routeTrigger para que Vue recompute cuando navegues
  return !!routeTrigger.value || authService.isAuthenticated()
})

const logout = () => {
  authService.logout()
  router.push('/login')
}
</script>

<template>
  <div id="app">
    <nav class="navbar glass">
      <div class="nav-container">
        <router-link to="/" class="brand">
          <span class="logo-icon">💠</span>
          <span class="logo-text">AuthApp</span>
        </router-link>

        <div class="nav-links">
          <router-link to="/" class="nav-item">Inicio</router-link>

          <template v-if="!isAuthenticated">
            <router-link to="/login" class="nav-item">Ingresar</router-link>
            <router-link to="/register" class="btn btn-primary">Registrarse</router-link>
          </template>

          <template v-else>
            <router-link to="/profile" class="nav-item">Mi Perfil</router-link>
            <button @click="logout" class="btn btn-outline">Salir</button>
          </template>
        </div>
      </div>
    </nav>

    <main class="content">
      <router-view />
    </main>

    <footer class="footer">
      <p>&copy; 2024 AuthApp. Desarrollado con Vue & NestJS.</p>
    </footer>
  </div>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  height: 72px;
  display: flex;
  align-items: center;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.nav-container {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary);
}

.logo-icon {
  font-size: 1.5rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
}

.nav-item {
  color: var(--text-muted);
  font-weight: 500;
}

.nav-item:hover, .nav-item.router-link-active {
  color: var(--primary);
}

.btn {
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 0.95rem;
  border: none;
}

.btn-primary {
  background: var(--primary);
  color: white;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.4);
}

.btn-primary:hover {
  background: var(--primary-hover);
  transform: translateY(-1px);
}

.btn-outline {
  background: transparent;
  border: 1px solid var(--primary);
  color: var(--primary);
}

.btn-outline:hover {
  background: rgba(99, 102, 241, 0.05);
}

.content {
  flex: 1;
  width: 100%;
}

.footer {
  text-align: center;
  padding: 32px;
  color: var(--text-muted);
  font-size: 0.875rem;
}

@media (max-width: 640px) {
  .nav-links {
    gap: 12px;
  }
  .logo-text {
    display: none;
  }
}
</style>
