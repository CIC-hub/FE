<template>
  <!-- 直接使用，无需加()调用 -->
  <div>已完成待办数：{{ completedCount }}</div>
  <div>已完成待办数：{{ completedCount }}</div>
  <div>已完成待办数：{{ completedCount }}</div>
  <div>姓：{{ firstName }}</div>
  <div>名：{{ lastName }}</div>
  <div>全名（可修改）：<input v-model="fullName"></div>
</template>

<script setup>
  import { ref, computed } from 'vue';

  // 待办列表数据
  const todos = ref([
    { id: 1, text: '学习Vue3', done: true },
    { id: 2, text: '写TodoList', done: false },
    { id: 3, text: '理解computed', done: true }
  ]);

  // 计算已完成的待办数量（核心：依赖todos变化才重新计算）
  const completedCount = computed(() => {
    console.log('计算已完成待办数');// 该日志只会在todos变化时打印
    return todos.value.filter(item => item.done).length;
  });

//可写计算属性（极少用，了解即可）
const firstName = ref('张')
const lastName = ref('三')

// 可写的计算属性：get 推导值，set 接收手动修改的值并更新源数据
const fullName = computed({
  // get：获取计算结果（和只读写法逻辑一致）
  get() {
    return firstName.value + lastName.value
  },
  // set：当手动修改 fullName 时触发（比如输入框输入）
  set(newValue) {
    // 比如输入“李四”，拆分成 firstName=李，lastName=四
    const [first, last] = newValue.split('')
    firstName.value = first
    lastName.value = last
  }
})
</script>