import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../pages/LandingPage.vue'),
    },
    {
      path: '/lowongan',
      name: 'jobs',
      component: () => import('../pages/JobsPage.vue'),
    },
    {
      path: '/lowongan/:id',
      name: 'job-detail',
      component: () => import('../pages/JobDetailPage.vue'),
    },
    {
      path: '/tentang',
      name: 'about',
      component: () => import('../pages/AboutPage.vue'),
    },
    {
      path: '/kontak',
      name: 'contact',
      component: () => import('../pages/ContactPage.vue'),
    },
    {
      path: '/bimbingan-karir',
      name: 'career-guidance',
      component: () => import('../pages/CareerGuidancePage.vue'),
    },
    {
      path: '/tracer-study',
      name: 'tracer-study',
      component: () => import('../pages/TracerStudyPage.vue'),
    },
    {
      path: '/admin/login',
      name: 'admin-login',
      component: () => import('../pages/admin/LoginPage.vue'),
    },
    {
      path: '/admin',
      redirect: '/admin/dashboard'
    },
    {
      path: '/admin/dashboard',
      name: 'admin-dashboard',
      component: () => import('../pages/admin/DashboardPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/admin/lowongan',
      name: 'admin-jobs',
      component: () => import('../pages/admin/JobsManagementPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/admin/alumni',
      name: 'admin-alumni',
      component: () => import('../pages/admin/AlumniManagementPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/admin/konten',
      name: 'admin-content',
      component: () => import('../pages/admin/ContentManagementPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/admin/tracer-study',
      name: 'admin-tracer-study',
      component: () => import('../pages/admin/TracerStudyManagementPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/admin/pengaturan',
      name: 'admin-settings',
      component: () => import('../pages/admin/SettingsPage.vue'),
      meta: { requiresAuth: true }
    },
  ],
})

export default router
