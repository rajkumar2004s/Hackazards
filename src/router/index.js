import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'navbar',
      component: () => import('../components/Navbar.vue'),
    },
    {
      path: '/home',
      name: 'home',
      component: () => import('../components/Home.vue'),
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../components/About.vue'),
    },
    {
      path: '/theme',
      name: 'theme',
      component: () => import('../components/Theme.vue'),
    },
    {
      path: '/schedule',
      name: 'schedule',
      component: () => import('../components/Schedule.vue'),
    },
    {
      path: '/whyparticipate',
      name: 'whyparticipate',
      component: () => import('../components/Whyparticipate.vue'),
    },
    {
      path: '/badge',
      name: 'badge',
      component: () => import('../components/Badge.vue'),
    },
    {
      path: '/problemstatement',
      name: 'problemstatement',
      component: () => import('../components/Problemstatement.vue'),
    },
    {
      path: '/footer',
      name: 'footer',
      component: () => import('../components/Footer.vue'),
    },
    {
      path: '/prize',
      name: 'prize',
      component: () => import('../components/Prize.vue'),
    },
  ],
})

export default router
