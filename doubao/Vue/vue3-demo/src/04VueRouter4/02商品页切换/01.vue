<template>
  <div class="app-container">
    <!-- 导航栏：router-link替代a标签（无刷新跳转） -->
    <nav class="nav">
      <router-link to="/home" active-class="active">首页</router-link>
      <router-link to="/login" active-class="active">登录</router-link>
    </nav>

    <!-- 路由视图：匹配的组件会渲染到这里 -->
    <router-view></router-view>
  </div>
</template>

<style scoped>
  .nav {
    background: #f5f5f5;
    padding: 10px;
    margin-bottom: 20px;
  }
  .nav a {
    margin-right: 20px;
    text-decoration: none;
    color: #333;
  }
  .nav a.active {
    color: #1890ff;
    font-weight: bold;
  }
</style>