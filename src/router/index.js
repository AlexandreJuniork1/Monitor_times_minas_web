import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/time/:slug',
      name: 'team',
      component: () => import('../views/TeamView.vue'),
    },
    {
      path: '/noticias',
      name: 'news',
      component: () => import('../views/NewsView.vue'),
    },
    {
      path: '/noticia/:id',
      name: 'news-detail',
      component: () => import('../views/NewsDetailView.vue'),
    },
    {
      path: '/admin/noticia',
      name: 'news-create',
      component: () => import('../views/NewsCreateView.vue'),
    },
  ],
})

export default router
