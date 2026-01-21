<template>
  <div class="auth-page">
    <div class="auth-card fade-in">
      <div class="auth-header">
        <h1>Crea tu cuenta</h1>
        <p>Completa tus datos para empezar</p>
      </div>

      <div v-if="successMessage" class="alert alert-success">
        <span class="alert-icon">✅</span>
        {{ successMessage }}
      </div>

      <div v-if="errorMessage" class="alert alert-error">
        <span class="alert-icon">⚠️</span>
        {{ errorMessage }}
      </div>

      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="form-row">
          <div class="form-group">
            <label>Usuario</label>
            <input
              type="text"
              v-model="username"
              required
              placeholder="Ej: nicky"
              :disabled="isLoading"
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Nombre</label>
            <input
              type="text"
              v-model="firstName"
              required
              placeholder="Ej: Ana"
              :disabled="isLoading"
            />
          </div>
          <div class="form-group">
            <label>Apellido</label>
            <input
              type="text"
              v-model="lastName"
              required
              placeholder="Ej: Pérez"
              :disabled="isLoading"
            />
          </div>
        </div>

        <div class="form-group">
          <label>Correo electrónico</label>
          <input
            type="email"
            v-model="email"
            required
            placeholder="usuario@dominio.com"
            :disabled="isLoading"
          />
        </div>

        <div class="form-group">
          <label>Teléfono</label>
          <input
            type="tel"
            v-model="phone"
            required
            placeholder="0999999999"
            :disabled="isLoading"
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              v-model="password"
              required
              placeholder="••••••••"
              :disabled="isLoading"
            />
          </div>
          <div class="form-group">
            <label>Confirmar</label>
            <input
              type="password"
              v-model="confirmPassword"
              required
              placeholder="••••••••"
              :disabled="isLoading"
            />
          </div>
        </div>

        <button type="submit" class="btn btn-primary btn-block" :disabled="isLoading || !!(confirmPassword && password !== confirmPassword)">
          {{ isLoading ? 'Creando cuenta...' : 'Registrarse' }}
        </button>
      </form>

      <div class="auth-footer">
        <p>¿Ya tienes una cuenta? <router-link to="/login">Inicia sesión</router-link></p>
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
  max-width: 550px;
  box-shadow: var(--shadow-lg);
}

.auth-header {
  text-align: center;
  margin-bottom: 32px;
}

.auth-header h1 {
  font-size: 1.875rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

@media (max-width: 480px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}

.form-group label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 6px;
}

input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  font-size: 0.95rem;
  transition: all 0.2s;
}

input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.alert {
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 0.875rem;
  margin-bottom: 20px;
}

.alert-success { background: #f0fdf4; color: var(--success); border: 1px solid #dcfce7; }
.alert-error { background: #fef2f2; color: var(--error); border: 1px solid #fee2e2; }

.btn-block {
  width: 100%;
  margin-top: 24px;
  padding: 14px;
  border-radius: 10px;
  font-weight: 600;
}

.auth-footer {
  margin-top: 24px;
  text-align: center;
  font-size: 0.875rem;
}

.auth-footer a {
  color: var(--primary);
  font-weight: 600;
}
</style>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../services/authService'

const router = useRouter()

// Campos
const username = ref('')
const firstName = ref('')
const lastName = ref('')
const phone = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')

// Mensajes
const errorMessage = ref('')
const successMessage = ref('')
const isLoading = ref(false)

// Errores por campo (para mostrar bajo cada input)
const fieldErrors = ref({
  username: '',
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  password: ''
})

/**
 * Validación rápida FRONTEND (para evitar que el backend rechace por cosas obvias)
 */
const validateFront = () => {
  // Limpiar errores previos
  fieldErrors.value = {
    username: '',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    password: ''
  }

  let ok = true

  if (username.value.trim().length < 3) {
    fieldErrors.value.username = 'El username debe tener al menos 3 caracteres'
    ok = false
  }

  if (firstName.value.trim().length < 2) {
    fieldErrors.value.firstName = 'El nombre debe tener al menos 2 caracteres'
    ok = false
  }

  if (lastName.value.trim().length < 2) {
    fieldErrors.value.lastName = 'El apellido debe tener al menos 2 caracteres'
    ok = false
  }

  // Regex exacta del backend: ^09\d{8}$
  const phoneRegex = /^09\d{8}$/
  if (!phoneRegex.test(phone.value.trim())) {
    fieldErrors.value.phone = 'Debe empezar con 09 y tener exactamente 10 dígitos'
    ok = false
  }

  if (!email.value.includes('@')) {
    fieldErrors.value.email = 'El email debe tener un formato válido'
    ok = false
  }

  if (password.value.length < 6) {
    fieldErrors.value.password = 'La contraseña debe tener al menos 6 caracteres'
    ok = false
  }

  return ok
}

const handleRegister = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Las contraseñas no coinciden'
    return
  }

  // Validación frontend
  if (!validateFront()) {
    errorMessage.value = 'Revisa los campos marcados'
    return
  }

  isLoading.value = true

  try {
    await authService.register({
      username: username.value.trim(),
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      phone: phone.value.trim(),
      email: email.value.trim(),
      password: password.value
    })

    successMessage.value = '¡Cuenta creada! Redirigiendo al login...'
    setTimeout(() => router.push('/login'), 1500)

  } catch (error: any) {
    /**
     * Tu backend puede responder:
     * - { message: "..." }
     * - o { message: ["err1", "err2", ...] } (típico de class-validator)
     */
    const msg = error?.message

    if (Array.isArray(msg)) {
      // Si llega lista de errores, muestro el primero (simple)
      errorMessage.value = msg[0]
    } else {
      errorMessage.value = msg || 'Error al crear la cuenta'
    }
  } finally {
    isLoading.value = false
  }
}
</script>


