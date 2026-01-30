// src/router/index.js
import { createRouter, createWebHashHistory } from 'vue-router'
import Login from '../views/Login.vue'
import GoodsList from '../views/GoodsList.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/goods', component: GoodsList }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router