// src/router.js
import { createRouter, createWebHistory } from 'vue-router';
import Header from './views/Header.vue';
import Abilities from './views/Abilities.vue';
import Articles from './views/Articles.vue';
// Import other views here when created

const routes = [
  { path: '/', component: Header },
  { path: '/abilities', component: Abilities },
  { path: '/articles', component: Articles },
  // Define other routes here
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
