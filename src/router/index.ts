import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import ProfilePage from '../views/profilePage.vue';

import EventBrowserPage from '@/views/EventBrowserPage.vue';
import EventDetailsPage from '@/views/EventDetailsPage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/events',
  },
  {
    path: '/profile',
    name: 'profile',
    component: ProfilePage,
  },
  {
    path: '/events/',
    name: 'events',
    component: EventBrowserPage,
  },
  {
    path: '/events/:id',
    name: 'particular',
    component: EventDetailsPage,
  },
];


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
