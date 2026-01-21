<template>
  <div class="profile-page">
    <div class="profile-container fade-in">
      <div v-if="isLoading" class="loading-state">
        <div class="loader-spinner large"></div>
        <p>Cargando perfil...</p>
      </div>

      <div v-else-if="errorMessage" class="alert alert-error">
        {{ errorMessage }}
      </div>

      <div v-else-if="user" class="profile-card">
        <div class="profile-header">
          <div class="profile-avatar">
            {{ getInitial(user.firstName || user.username) }}
          </div>
          <div class="profile-title">
            <h1>Hola, {{ user.firstName }}</h1>
            <p>{{ user.email }}</p>
          </div>
        </div>

        <div class="profile-grid">
          <div class="info-group">
            <span class="info-label">Nombre de usuario</span>
            <span class="info-value">{{ user.username }}</span>
          </div>
          <div class="info-group">
            <span class="info-label">Nombre completo</span>
            <span class="info-value">{{ user.firstName }} {{ user.lastName }}</span>
          </div>
          <div class="info-group">
            <span class="info-label">Correo electrónico</span>
            <span class="info-value">{{ user.email }}</span>
          </div>
          <div class="info-group">
            <span class="info-label">Teléfono</span>
            <span class="info-value">{{ user.phone }}</span>
          </div>
          <div class="info-group full-width" v-if="user.roles && user.roles.length">
            <span class="info-label">Roles</span>
            <div class="roles-tags">
              <span v-for="role in user.roles" :key="role" class="role-tag">{{ role }}</span>
            </div>
          </div>
        </div>

        <div class="profile-actions">
          <button class="btn btn-danger" @click="handleLogout">
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-page {
  padding: 60px 20px;
  display: flex;
  justify-content: center;
}

.profile-container {
  width: 100%;
  max-width: 800px;
}

.profile-card {
  background: white;
  border-radius: 24px;
  padding: 40px;
  box-shadow: var(--shadow-lg);
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 40px;
  padding-bottom: 32px;
  border-bottom: 1px solid #f1f5f9;
}

.profile-avatar {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, var(--primary), #a855f7);
  color: white;
  font-size: 2.5rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  box-shadow: 0 8px 16px rgba(99, 102, 241, 0.2);
}

.profile-title h1 {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 4px;
}

.profile-title p {
  color: var(--text-muted);
  font-size: 1.1rem;
}

.profile-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  margin-bottom: 40px;
}

.info-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-value {
  font-size: 1.125rem;
  color: var(--text-main);
  font-weight: 500;
}

.full-width {
  grid-column: 1 / -1;
}

.roles-tags {
  display: flex;
  gap: 10px;
  margin-top: 4px;
}

.role-tag {
  background: #f1f5f9;
  color: var(--text-main);
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
}

.profile-actions {
  display: flex;
  justify-content: flex-end;
}

.btn-danger {
  background: #fef2f2;
  color: var(--error);
  border: 1px solid #fee2e2;
  padding: 12px 24px;
  border-radius: 10px;
  font-weight: 600;
}

.btn-danger:hover {
  background: var(--error);
  color: white;
}

.loading-state {
  text-align: center;
  padding: 80px;
  color: var(--text-muted);
}

.loader-spinner.large {
  width: 48px;
  height: 48px;
  margin-bottom: 16px;
}

@media (max-width: 640px) {
  .profile-grid {
    grid-template-columns: 1fr;
  }
  .profile-header {
    flex-direction: column;
    text-align: center;
  }
}
</style>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../services/authService'

const router = useRouter()

interface User {
  id?: string | number
  username: string
  email: string
  firstName: string
  lastName: string
  phone: string
  roles?: string[]
}

const user = ref<User | null>(null)
const isLoading = ref(true)
const errorMessage = ref('')

/**
 * Obtiene la inicial para el "avatar"
 */
const getInitial = (text: string) => {
  return text ? text.charAt(0).toUpperCase() : '?'
}

/**
 * Carga el perfil desde el backend usando el token
 */
const loadProfile = async () => {
  try {
    const profileData = await authService.getProfile()
    user.value = profileData
  } catch (error) {
    // Si falla, lo más probable es token inválido o expirado
    errorMessage.value = 'No se pudo cargar el perfil. Inicia sesión nuevamente.'

    // Limpia token y redirige al login
    setTimeout(() => {
      authService.logout()
      router.push('/login')
    }, 1500)
  } finally {
    isLoading.value = false
  }
}

/**
 * Logout manual
 */
const handleLogout = () => {
  authService.logout()
  router.push('/login')
}

// Cuando se monta la vista, se carga el perfil
onMounted(() => {
  loadProfile()
})
</script>

<style scoped>
.profile-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f5f5;
  padding: 20px;
}

.profile-card {
  background: white;
  padding: 36px;
  border-radius: 10px;
  width: 100%;
  max-width: 520px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

h1 {
  margin-bottom: 24px;
  color: #333;
}

.loading {
  color: #666;
  padding: 30px 0;
}

.error-message {
  background: #ffebee;
  color: #c62828;
  padding: 12px;
  border-radius: 6px;
}

.avatar {
  width: 80px;
  height: 80px;
  margin: 0 auto 18px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #667eea;
  color: white;
  font-size: 34px;
  font-weight: bold;
}

.user-info {
  text-align: left;
  margin: 22px 0;
}

.info-item {
  padding: 12px 10px;
  border-bottom: 1px solid #eee;
}

.info-item:last-child {
  border-bottom: none;
}

.label {
  display: block;
  font-size: 12px;
  text-transform: uppercase;
  color: #777;
  margin-bottom: 4px;
}

.value {
  font-size: 16px;
  color: #222;
}

.btn-logout {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 6px;
  background: #ff5722;
  color: white;
  cursor: pointer;
  font-size: 16px;
}

.btn-logout:hover {
  background: #e64a19;
}
</style>
