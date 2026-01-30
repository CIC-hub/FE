<template>
  <div class="login-page">
    <div class="login-card">
      <h2 class="login-title">系统登录</h2>
      <!-- Element Plus表单组件核心 -->
      <el-form
        :model="loginForm"
        :rules="loginRules"
        ref="loginFormRef"
        label-width="80px"
        class="login-form"
        >
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            prefix-icon="el-icon-user"
            clearable
            @keyup.enter="handleLogin"
            />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            prefix-icon="el-icon-lock"
            show-password
            @keyup.enter="handleLogin"
            />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            class="login-btn"
            @click="handleLogin"
            :loading="isLoading"
            icon="el-icon-s-tools"
            >
            登录
          </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue'
  // 按需引入时，AutoImport会自动导入ElMessage，无需手动import
  // import { ElMessage } from 'element-plus'

  // 1. 表单引用（用于触发校验）
  const loginFormRef = ref(null)
  // 2. 加载状态
  const isLoading = ref(false)
  // 3. 表单数据
  const loginForm = reactive({
    username: '',
    password: ''
  })
  // 4. 表单校验规则（核心）
  const loginRules = reactive({
    username: [
      { required: true, message: '请输入用户名', trigger: 'blur' },
      { min: 3, max: 10, message: '用户名长度3-10位', trigger: 'blur' }
    ],
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      { min: 6, message: '密码至少6位', trigger: 'blur' }
    ]
  })

  // 5. 登录处理函数
  const handleLogin = () => {
    // 触发表单校验
    loginFormRef.value.validate((valid) => {
      if (!valid) return // 校验失败直接返回

      // 校验成功，模拟登录请求
      isLoading.value = true
      setTimeout(() => {
        if (loginForm.username === 'admin' && loginForm.password === '123456') {
          ElMessage.success('登录成功！')
          // 登录成功后的逻辑（如跳转到首页）
        } else {
          ElMessage.error('用户名或密码错误！')
        }
        isLoading.value = false
      }, 1000)
    })
  }
</script>

<style scoped>
  .login-page {
    width: 100vw;
    height: 100vh;
    background: #f5f5f5;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .login-card {
    width: 400px;
    padding: 30px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px rgba(0,0,0,0.1);
  }
  .login-title {
    text-align: center;
    margin-bottom: 20px;
    color: #333;
  }
  .login-form {
    margin-top: 20px;
  }
  .login-btn {
    width: 100%;
  }
</style>