/**
 * Archivo: src/services/api.ts
 * Propósito: Configurar Axios como cliente HTTP para comunicarse con el backend
 * 
 * Este archivo centraliza la configuración de las peticiones HTTP.
 * Usamos interceptores para agregar automáticamente el token a cada petición.
 */

import axios, { type InternalAxiosRequestConfig, type AxiosResponse } from 'axios'

// Crear instancia de Axios con configuración base
const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json'
  }
})

/**
 * INTERCEPTOR DE PETICIONES (Request Interceptor)
 * Se ejecuta ANTES de cada petición HTTP.
 */
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Buscar el token en localStorage
    const token = localStorage.getItem('access_token')

    // Si existe un token, agregarlo al header Authorization
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

/**
 * INTERCEPTOR DE RESPUESTAS (Response Interceptor)
 * Se ejecuta DESPUÉS de recibir cada respuesta.
 */
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  (error) => {
    // Si el error es 401 (No autorizado), el token probablemente expiró
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('access_token')
    }

    // Mejorar mensaje si no hay conexión
    if (!error.response && error.code === 'ERR_NETWORK') {
      return Promise.reject({ message: 'No se puede conectar con el servidor. Verifica que el backend esté corriendo en http://localhost:3000 y que los CORS estén habilitados.' })
    }

    return Promise.reject(error)
  }
)

export default api
