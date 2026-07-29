import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/views/DashboardView.vue'),
  },
  {
    path: '/gateway/devices',
    name: 'gateway-devices',
    component: () => import('@/pages/GatewayDevices.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
