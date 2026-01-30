<template>
    <li class="todo-item" :class="{completed: todo.done}">
        <span class="todo-text" @click="handleToggle">
            {{ todo.text }}
        </span>
        <!-- completed: props.todo.done   props.todo.text -->
        <button class="del-btn" @click="handleDelete">删除</button>
    </li>
</template>

<script setup>
    const props = defineProps({//
        todo:{

        }
    });

    const emit = defineEmits(['toggle-todo', 'delete-todo']);//引号分开

    function handleDelete(){
        emit("delete-todo",props.todo.id);//props.
    }

    function handleToggle(){
        emit("toggle-todo",props.todo.id);//props.
    }

    
</script>

<style scoped>
    .todo-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    border: 1px solid #eee;
    border-radius: 4px;
    margin: 8px 0;
  }
    .todo-item.completed .todo-text {
    text-decoration: line-through;
    color: #999;
  }
    .todo-text {
    cursor: pointer;
    flex: 1;
  }
   .del-btn {
    padding: 4px 8px;
    background: #f44336;
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
  }
</style>