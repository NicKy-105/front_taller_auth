<template>
  <div class="home-hero">
    <div class="hero-content fade-in">
      <div class="hero-badge">🚀 v1.0.0 está en vivo</div>
      <h1 class="hero-title">Sistema de Autenticación <span>Moderna</span></h1>
      <p class="hero-description">
        Una solución segura y elegante construida con Vue 3, TypeScript y NestJS. 
        Gestiona tus usuarios con tokens JWT y rutas protegidas.
      </p>

      <div class="hero-actions">
        <template v-if="!isAuthenticated">
          <router-link to="/login" class="btn btn-primary shadow-glow">Empezar Ahora</router-link>
          <router-link to="/register" class="btn btn-secondary">Crear Cuenta</router-link>
        </template>
        <template v-else>
          <router-link to="/profile" class="btn btn-primary shadow-glow">Ir a mi Perfil</router-link>
          <button @click="handleLogout" class="btn btn-outline">Cerrar Sesión</button>
        </template>
      </div>

      <div class="hero-features">
        <div class="feature-card">
          <div class="feature-icon">🛡️</div>
          <h3>Seguridad JWT</h3>
          <p>Autenticación basada en tokens segura y escalable.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">⚡</div>
          <h3>Vite Speed</h3>
          <p>Desarrollo ultra rápido con Vite y Hot Module Replacement.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🎨</div>
          <h3>Design System</h3>
          <p>Interfaz limpia, moderna y totalmente responsiva.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../services/authService'

const router = useRouter()

// Computed: se recalcula automáticamente cuando se use en el template
const isAuthenticated = computed(() => authService.isAuthenticated())

const handleLogout = () => {
  authService.logout()
  // Redirigir al home y refrescar estado visual
  router.push('/')
  router.go(0)
}
</script>

<style scoped>
.home-hero {
  min-height: calc(100vh - 72px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 24px;
  background: radial-gradient(circle at top right, rgba(99, 102, 241, 0.05), transparent),
              radial-gradient(circle at bottom left, rgba(244, 63, 94, 0.05), transparent);
}

.hero-content {
  max-width: 1000px;
  width: 100%;
  text-align: center;
}

.hero-badge {
  display: inline-block;
  padding: 6px 16px;
  background: rgba(99, 102, 241, 0.1);
  color: var(--primary);
  border-radius: 99px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 24px;
}

.hero-title {
  font-size: clamp(2.5rem, 8vw, 4rem);
  font-weight: 800;
  color: var(--text-main);
  line-height: 1.1;
  margin-bottom: 24px;
}

.hero-title span {
  background: linear-gradient(135deg, var(--primary), #a855f7);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-description {
  font-size: 1.25rem;
  color: var(--text-muted);
  max-width: 700px;
  margin: 0 auto 40px;
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 80px;
}

.btn {
  padding: 14px 32px;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
}

.btn-primary {
  background: var(--primary);
  color: white;
}

.btn-secondary {
  background: white;
  color: var(--text-main);
  border: 1px solid #e2e8f0;
}

.btn-outline {
  background: transparent;
  border: 1px solid var(--accent);
  color: var(--accent);
}

.shadow-glow {
  box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.4);
}

.hero-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.feature-card {
  background: white;
  padding: 32px;
  border-radius: 20px;
  text-align: left;
  box-shadow: var(--shadow);
  transition: transform 0.3s ease;
  border: 1px solid #f1f5f9;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 16px;
}

.feature-card h3 {
  margin-bottom: 12px;
  color: var(--text-main);
}

.feature-card p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

@media (max-width: 640px) {
  .hero-actions {
    flex-direction: column;
  }
}
</style>
