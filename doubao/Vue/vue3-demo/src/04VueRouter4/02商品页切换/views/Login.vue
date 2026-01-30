<template>
  <div class="login">
    <h2>用户登录</h2>
    <form @submit.prevent="handleLogin" class="login-form">
      <div class="form-item">
        <label>用户名：</label>
        <input v-model="username" type="text" placeholder="请输入用户名">
        </div>
      <div class="form-item">
        <label>密码：</label>
        <input v-model="password" type="password" placeholder="请输入密码">
        </div>
      <button type="submit" class="login-btn">登录</button>
    </form>
  </div>
</template>

<script setup>
  import { useRouter, useRoute } from 'vue-router';
  import { ref } from 'vue';

  const router = useRouter();
  const route = useRoute();

  // 登录表单数据
  const username = ref('');
  const password = ref('');

  // 登录处理
  function handleLogin() {
    // 模拟登录验证（实际项目中调用接口）
    if (username.value && password.value) {
      // 1. 标记登录状态
      sessionStorage.setItem('isLogin', 'true');
      // 2. 跳转到之前的目标路由（若无则跳首页）
      const redirect = route.query.redirect || '/home';//TODO
      router.push(redirect);
      // 3. 清空表单
      username.value = '';
      password.value = '';
    } else {
      alert('请输入用户名和密码！');
    }
  }
</script>

<style scoped>
  .login {
    max-width: 400px;
    margin: 30px auto;
    padding: 0 15px;
  }
  .login-form {
    margin-top: 20px;
  }
  .form-item {
    margin-bottom: 15px;
    display: flex;
    align-items: center;
  }
  .form-item label {
    width: 80px;
  }
  .form-item input {
    flex: 1;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  .login-btn {
    width: 100%;
    padding: 10px;
    background: #1890ff;
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
</style>