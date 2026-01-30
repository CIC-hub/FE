import { createRouter, createWebHashHistory } from 'vue-router';
// 导入页面组件
import Home from './views/Home.vue'; // 首页（商品列表）
import Detail from './views/Detail.vue'; // 详情页（动态路由）
import Login from './views/Login.vue'; // 登录页

// 路由规则
const routes = [
  {
    path: '/', // 默认路由
    redirect: '/home' // 重定向到首页
  },
  {
    path: '/home',
    name: 'Home',//通过名称跳转路由
    component: Home,
    meta: { title: '首页 - 商品列表' } // 自定义元信息（如页面标题）
  },
  {
    path: '/detail/:id', // 动态路由：:id是参数
    name: 'Detail',
    component: Detail,//设置页面标题
    meta: { 
      title: '商品详情',
      requireAuth: true // 标记：需要登录才能访问
    }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { title: '登录' }
  },
  // 404路由（匹配所有未定义路由）
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home'
  }
];

// 创建路由实例
const router = createRouter({
  history: createWebHashHistory(), // Hash模式（推荐新手，无需后端配置）
  // history: createWebHistory(), // History模式（需后端配置）
  routes,
});

router.beforeEach((to,from,next) => {
  if(to.meta.title){
    document.title = to.meta.title;
  }

  const requireAuth = to.meta.requireAuth;
  if(requireAuth){
    const isLogin = sessionStorage.getItem('isLogin') === 'true';
    if(isLogin){
      next();
    }else{
      next({ path: '/login', query: { redirect: to.fullPath } });//TODO跳转到登录页，并记录目标路由（登录后可返回）

    }
  }else{
    next();
  }
});

export default router;