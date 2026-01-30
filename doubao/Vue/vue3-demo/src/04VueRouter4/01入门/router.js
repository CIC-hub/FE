import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from './Homeview.vue'
import AboutView from './AboutView.vue'
const routes = [
    {path:'/',component: HomeView},
    {path:'/about',component: AboutView}
];

// 创建路由实例
const router = createRouter({
  history: createWebHashHistory(), // Hash模式（推荐新手，无需后端配置）
  // history: createWebHistory(), // History模式（需后端配置）
  routes,
});

export default router;