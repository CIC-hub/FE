<!-- 子组件：src/components/TodoItem.vue -->
<template>
  <li class="todo-item" :class="{ completed: todo.done }">
    <span @click="handleToggle">{{ todo.text }}</span>
    <button @click="handleDelete">删除</button>
  </li>
</template>

<script setup>
  // 子组件接收父组件传递的props
  const props = defineProps({
    todo: {
      type: Object,
      required: true,
      // 定义对象结构（可选，增强类型校验）
      default: () => ({ id: 0, text: '', done: false })
    }
  });


  // 定义子组件向父组件发射的事件
  const emit = defineEmits(['toggle', 'delete']);

  // 切换待办状态：触发父组件的toggle事件
  function handleToggle() {
    emit('toggle', props.todo.id);

  }

  // 删除待办：触发父组件的delete事件
  function handleDelete() {
    emit('delete', props.todo.id);
  }
</script>

<style scoped>
  /* scoped：样式仅作用于当前组件 */
  .todo-item {
    display: flex;
    justify-content: space-between;
    padding: 8px;
    border: 1px solid #eee;
    margin: 4px 0;
  }
  .completed {
    text-decoration: line-through;
    color: #999;
  }
</style>