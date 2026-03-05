import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/todo',
    name: 'Todo',
    component: () => import('@/views/Todo.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
