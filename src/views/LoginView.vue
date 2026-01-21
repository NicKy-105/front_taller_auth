<template>
  <div class="auth-page">
    <div class="auth-card fade-in">
      <div class="auth-header">
        <h1>Bienvenido de nuevo</h1>
        <p>Ingresa tus credenciales para acceder</p>
      </div>

      <div v-if="errorMessage" class="alert alert-error">
        <span class="alert-icon">⚠️</span>
        {{ errorMessage }}
      </div>

      <form @submit.prevent="handleLogin" class="auth-form">
        <div class="form-group">
          <label>Correo electrónico</label>
          <div class="input-wrapper">
            
            <input
              type="email"
              v-model="email"
              required
              placeholder="nombre@ejemplo.com"
              :disabled="isLoading"
            />
          </div>
        </div>

        <div class="form-group">
          <label>Contraseña</label>
          <div class="input-wrapper">
            
            <input
              type="password"
              v-model="password"
              required
              placeholder="••••••••"
              :disabled="isLoading"
            />
          </div>
        </div>

        <button type="submit" class="btn btn-primary btn-block" :disabled="isLoading">
          <span v-if="!isLoading">Iniciar Sesión</span>
          <span v-else class="loader-spinner"></span>
        </button>
      </form>

      <div class="auth-footer">
        <p>¿No tienes una cuenta? <router-link to="/register">Regístrate</router-link></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: calc(100vh - 72px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.auth-card {
  background: white;
  padding: 48px;
  border-radius: 24px;
  width: 100%;
  max-width: 450px;
  box-shadow: var(--shadow-lg);
  border: 1px solid #f1f5f9;
}

.auth-header {
  text-align: center;
  margin-bottom: 32px;
}

.auth-header h1 {
  font-size: 1.875rem;
  font-weight: 700;
  color: var(--text-main);
  margin-bottom: 8px;
}

.auth-header p {
  color: var(--text-muted);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--text-main);
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}



input {
  width: 100%;
  padding: 12px 14px 12px 48px; /* 👈 antes 42px */
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.2s;
}

input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.btn-block {
  width: 100%;
  padding: 14px;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
}

.alert {
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 0.875rem;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.alert-error {
  background: #fef2f2;
  color: var(--error);
  border: 1px solid #fee2e2;
}

.auth-footer {
  margin-top: 32px;
  text-align: center;
  font-size: 0.875rem;
  color: var(--text-muted);
}

.auth-footer a {
  color: var(--primary);
  font-weight: 600;
}

.loader-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 0.8s linear infinite;
  display: inline-block;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../services/authService'

// Router para redireccionar
const router = useRouter()

// Variables del formulario
const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

// Función de login
const handleLogin = async () => {
  errorMessage.value = ''
  isLoading.value = true

  try {
    // Llamada al backend
    await authService.login({
      email: email.value,
      password: password.value
    })

    // Si fue exitoso → ir al perfil
    router.push('/profile')

  } catch (error: any) {
    errorMessage.value = error.message || 'Error al iniciar sesión'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f5f5;
}

.login-card {
  background: white;
  padding: 32px;
  border-radius: 8px;
  width: 100%;
  max-width: 380px;
}

.form-group {
  margin-bottom: 16px;
}

input {
  width: 100%;
  padding: 10px;
}

button {
  width: 100%;
  padding: 12px;
  background: #4caf50;
  color: white;
  border: none;
  cursor: pointer;
}

.error-message {
  background: #ffebee;
  color: #c62828;
  padding: 10px;
  margin-bottom: 12px;
}
</style>
