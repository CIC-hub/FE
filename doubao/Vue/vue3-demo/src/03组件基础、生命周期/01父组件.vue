<!-- 父组件：src/App.vue -->
<template>
  <div class="todo-container">
    <h2>待办清单（组件化版）</h2>
    <!-- 添加待办 -->
    <input v-model="todoText" @keyup.enter="addTodo">
      <button @click="addTodo">添加</button>

      <!-- 复用子组件：TodoItem -->
      <div>已完成：{{ completedCount }}</div>
      <TodoItem 
        v-for="todo in todos" 
        :key="todo.id"
        :todo="todo"
        @toggle="handleToggle"
        @delete="handleDelete"
        />
    </div>
</template>

<script setup>
  // 1. 局部注册：导入子组件（自动注册，无需手动声明）
  import TodoItem from './components/01TodoItem.vue';
  import { ref, computed } from 'vue';

  // 2. 父组件数据
  const todoText = ref('');
  const todos = ref([
    { id: 1, text: '学习组件通信', done: false },
    { id: 2, text: '拆分TodoList', done: true }
  ]);

  // 3. 计算属性
  const completedCount = computed(() => {
    return todos.value.filter(t => t.done).length;
  });

  // 4. 父组件方法（接收子组件事件）
  function addTodo() {
    if (!todoText.value) return;
    todos.value.push({
      id: Date.now(), // 用时间戳做唯一ID
      text: todoText.value,
      done: false
    });
    todoText.value = '';
  }

  function handleToggle(id) {
    const todo = todos.value.find(t => t.id === id);
    if (todo) todo.done = !todo.done;
  }

  function handleDelete(id) {
    todos.value = todos.value.filter(t => t.id !== id);
  }
</script>