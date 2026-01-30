<template>
  <div>count <input v-model="count"></div>
  <div>todos：{{ todos }}</div>
  
</template>

<script setup>
  import { ref, watch, reactive } from 'vue';

  const count = ref(0);
  const todos = reactive([{ id: 1, text: '学习watch', done: false }]);

  // 1. 监听单个ref数据
  watch(count, (newVal, oldVal) => {
    console.log(`1. 监听单个ref数据，从${oldVal}变到${newVal}`);
  });

  // 2. 监听reactive对象/数组（深度监听）
  // 监听数组元素属性变化（需开启deep: true）
  watch(
    todos, // 监听reactive对象
    (newVal) => {
      console.log('2. 监听reactive对象/数组（深度监听）：', newVal);
    },
    { deep: true} 
    // { deep: true, immediate: true } // deep：深度监听；immediate：页面加载立即执行
    // 这里不需要immediate，因为我们不需要页面加载时就执行回调；加入immediate会导致页面加载时打印一次当前todos内容

  );

  // 3. 监听多个数据,() => todos.length是动态获取todos.length；直接写 todos.length是静态值，不会变化
  watch([count, () => todos.length], ([newCount, newLen], [oldCount, oldLen]) => {
    console.log(`3. 监听多个数据，count: ${oldCount}→${newCount}，列表长度：${oldLen}→${newLen}`);
  });

  todos.push({ id: 2, text: '练习watch', done: true });


  // 4. 停止监听（返回停止函数）
  const stopWatch = watch(count, (val) => console.log('stopwatch,count:',val));
  // 手动停止
  stopWatch();

  // 接收 watch 的返回值（停止函数）
  const stopWatch2 = watch(
    count,
    (newVal) => {
      if (newVal === '0123') {
        // 手动停止监听
        stopWatch2()
        console.log('停止监听输入内容')
      }
    }
  )
</script>