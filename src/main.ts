import './index.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// Registramos el router
app.use(router)

// Montamos la app
app.mount('#app')
