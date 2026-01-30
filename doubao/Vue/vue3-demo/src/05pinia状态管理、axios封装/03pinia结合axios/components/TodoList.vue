<!-- src/components/TodoList.vue -->
<template>
  <div class="todo-container">
    <h2>待办清单（Pinia + Axios版）</h2>
    <!-- 新增待办 -->
    <div class="add-todo">
      <input 
        v-model="todoText" 
        placeholder="请输入待办事项"
        @keyup.enter="handleAddTodo"
        >
        <button @click="handleAddTodo">新增</button>
      </div>

    <!-- 统计信息（使用getters） -->
    <div class="stats">
      已完成：{{ todoStore.completedCount }} / 未完成：{{ todoStore.unCompletedCount }}
    </div>

    <!-- 待办列表（使用state） -->
    <ul class="todo-list" v-if="todoStore.todoList.length">
      <li v-for="todo in todoStore.todoList" :key="todo.id">
        <span 
          :class="{ completed: todo.done }"
          @click="todoStore.toggleTodo(todo.id)"
          >
          {{ todo.text }}
        </span>
        <button @click="handleDeleteTodo(todo.id)">删除</button>
      </li>
    </ul>
    <div v-else class="empty">暂无待办事项</div>
  </div>
</template>

<script setup>
  import { ref, onMounted } from 'vue';
  import { useTodoStore } from '../store/todoStore.js'; // 导入Store

  // 1. 创建Store实例（组件内唯一写法）
  const todoStore = useTodoStore();
  // 2. 输入框绑定值
  const todoText = ref('');

  // 3. 挂载后请求待办列表
  onMounted(() => {
    todoStore.fetchTodoList(); // 调用Store的异步方法
  });

  // 4. 新增待办（调用Store的异步方法）
  function handleAddTodo() {
    if (!todoText.value) return;
    todoStore.addTodoApi(todoText.value);
    todoText.value = ''; // 清空输入框
  }

  // 5. 删除待办（调用Store的异步方法）
  function handleDeleteTodo(id) {
    todoStore.deleteTodoApi(id);
  }
</script>

<style scoped>
  .todo-container {
    max-width: 600px;
    margin: 30px auto;
    padding: 0 15px;
  }
  .add-todo {
    display: flex;
    gap: 10px;
    margin: 20px 0;
  }
  .add-todo input {
    flex: 1;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  .add-todo button {
    padding: 8px 20px;
    background: #1890ff;
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  .stats {
    color: #666;
    margin: 10px 0;
  }
  .todo-list {
    list-style: none;
    padding: 0;
  }
  .todo-list li {
    display: flex;
    justify-content: space-between;
    padding: 10px;
    border: 1px solid #eee;
    margin: 8px 0;
    border-radius: 4px;
  }
  .completed {
    text-decoration: line-through;
    color: #999;
  }
  .todo-list button {
    padding: 4px 8px;
    background: #f44336;
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
  }
  .loading {
    color: #1890ff;
    text-align: center;
  }
  .error {
    color: #f44336;
    text-align: center;
  }
  .empty {
    text-align: center;
    color: #999;
    padding: 20px;
  }
</style>