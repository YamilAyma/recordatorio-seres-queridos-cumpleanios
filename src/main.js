/**
 * Punto de entrada de la aplicación Vue
 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Estilos globales
import '@/assets/styles/main.css'

// Crear aplicación
const app = createApp(App)

// Usar plugins
app.use(createPinia())
app.use(router)

// Montar aplicación
app.mount('#app')
