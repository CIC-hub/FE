<template>
  <div>{{ count }}</div>
  <button @click="count++">+1</button>
</template>

<script setup>
  import { ref, onMounted, onUpdated, onUnmounted } from 'vue';

  const count = ref(0);
  let timer = null;

  // 1. DOM挂载后执行：初始化定时器、请求数据
  onMounted(() => {
    console.log('组件挂载完成，可操作DOM');
    // 模拟请求数据
    // fetch('/api/todos')
    //   .then(res => res.json())
    //   .then(data => console.log('请求数据：', data));

    // 启动定时器
    timer = setInterval(() => {
      console.log('定时器执行');
    }, 1000);
  });

  // 2. 数据更新后执行
  onUpdated(() => {
    console.log('数据更新，DOM已重新渲染，count：', count.value);
  });

  // 3. 组件卸载前清除定时器（防止内存泄漏）
  onUnmounted(() => {
    console.log('组件卸载');
    clearInterval(timer);
  });
</script>