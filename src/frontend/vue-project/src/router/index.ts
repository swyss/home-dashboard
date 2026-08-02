import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { title: 'Dashboard' },
  },
  {
    path: '/tasks',
    name: 'tasks',
    component: () => import('@/views/TasksView.vue'),
    meta: { title: 'Aufgaben' },
  },
  {
    path: '/plants',
    name: 'plants',
    component: () => import('@/views/PlantsView.vue'),
    meta: { title: 'Pflanzen' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Nicht gefunden' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.afterEach((to) => {
  const title = (to.meta.title as string | undefined) ?? 'Home Dashboard'
  document.title = `${title} · Home Dashboard`
})

export default router
