import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import HomePage from '../views/HomePage.vue';
import ProfilePage from '../views/profilePage.vue';

import PostsPage from '@/views/PostsPage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/profile/:id',
    name: 'profile',
    component: ProfilePage,
  },
  {
    path: '/post/:id',
    name: 'post',
    component: PostsPage,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
