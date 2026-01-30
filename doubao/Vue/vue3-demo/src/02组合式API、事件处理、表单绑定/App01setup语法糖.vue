<template>
  <div>{{ count }} - {{ doubleCount }}</div>
  <button @click="addCount">+1</button>
</template>

<script setup>
  // 按需导入Vue3核心API（核心！）
  import { ref, computed } from 'vue';

  // 响应式数据（自动暴露给模板）
  const count = ref(0);

  // 计算属性（自动暴露）
  const doubleCount = computed(() => count.value * 2);

  // 方法（自动暴露）
  function addCount() {
    count.value++;
  }
</script>