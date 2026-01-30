<template>
  <div id="app">
    <!-- 简单导航 -->
    <el-menu mode="horizontal" default-active="1" style="margin-bottom: 20px">
      <el-menu-item index="1">
        <router-link to="/login">登录页</router-link>
      </el-menu-item>
      <el-menu-item index="2">
        <router-link to="/goods">商品列表</router-link>
      </el-menu-item>
    </el-menu>
    <router-view />
  </div>
</template>

<script setup>
  // 无需额外代码
</script>

<style>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
</style>