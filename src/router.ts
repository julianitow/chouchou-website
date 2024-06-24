// src/router.js
import { createRouter, createWebHistory } from 'vue-router';
import Home from './views/Home.vue';
import Abilities from './views/Abilities.vue';
import Articles from './views/Articles.vue';
// Import other views here when created

const routes = [
  { path: '/', component: Home },
  { path: '/abilities', component: Abilities },
  { path: '/articles', component: Articles },
  // Define other routes here
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
