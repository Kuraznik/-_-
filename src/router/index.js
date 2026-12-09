import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import DetailView from '../views/DetailView.vue';

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/activity/:id', name: 'ActivityDetail', component: DetailView, props: true }
];

const router = createRouter({
  history: createWebHistory('/-_-/'),
  routes
});

export default router;