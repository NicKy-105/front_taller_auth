import api from './api'
import axios, { AxiosError } from 'axios'

type RegisterData = {
    username: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string
}

type LoginCredentials = {
    email: string
    password: string
}

type BackendError = { message?: string }

const authService = {
    async register(userData: RegisterData) {
        try {
            const payload: RegisterData = {
                username: userData.username,
                email: userData.email,
                password: userData.password,
                firstName: userData.firstName,
                lastName: userData.lastName,
                phone: userData.phone
            }

            if (!payload.phone) delete payload.phone

            const response = await api.post('/auth/register', payload)
            return response.data
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                const axErr = err as AxiosError<BackendError>
                throw axErr.response?.data || { message: 'Error de conexión' }
            }
            throw { message: 'Error inesperado' }
        }
    },

    async login(credentials: LoginCredentials) {
        try {
            const response = await api.post('/auth/login', {
                email: credentials.email,
                password: credentials.password
            })

            const token = (response.data as any)?.access_token
            if (token) localStorage.setItem('access_token', token)

            return response.data
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                const axErr = err as AxiosError<BackendError>
                throw axErr.response?.data || { message: 'Error de conexión' }
            }
            throw { message: 'Error inesperado' }
        }
    },

    async getProfile() {
        try {
            const response = await api.get('/auth/profile')
            return response.data
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                const axErr = err as AxiosError<BackendError>
                throw axErr.response?.data || { message: 'Error al obtener perfil' }
            }
            throw { message: 'Error inesperado' }
        }
    },

    logout() {
        localStorage.removeItem('access_token')
    },

    isAuthenticated() {
        return !!localStorage.getItem('access_token')
    },

    getToken() {
        return localStorage.getItem('access_token')
    }
}

export default authService
