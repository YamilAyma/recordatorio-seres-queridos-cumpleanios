/**
 * Configuración del Router de Vue
 */
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { title: 'Inicio' }
  },
  {
    path: '/cumpleanos',
    name: 'BirthdayList',
    component: () => import('@/views/BirthdayListView.vue'),
    meta: { title: 'Cumpleaños' }
  },
  {
    path: '/nuevo',
    name: 'Register',
    component: () => import('@/views/RegisterView.vue'),
    meta: { title: 'Nuevo Cumpleaños' }
  },
  {
    path: '/editar/:id',
    name: 'Edit',
    component: () => import('@/views/RegisterView.vue'),
    meta: { title: 'Editar Cumpleaños' }
  },
  // Catch-all para rutas no encontradas
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
