<template>
    <h2>TodoList</h2>
    <form @submit.prevent="addTodo1">
        <input v-model.trim="todoText" type="text" placeholder="请输入">
        <button type="submit">添加</button>
    </form>
    <ul class="todo-list"  v-if="store.todoList.length">
        <div>已完成：{{ store.completedCount }}，未完成：{{ store.unCompletedCount }}</div>
        <li v-for="todo in store.todoList" :id="todo.id">
            <span
                @click="store.toggleTodo(todo.id)" 
                :class="{completed: todo.done}"
                >
                {{ todo.text }}
            </span>        
            <button @click="store.delTodo(todo.id);">删除</button>
        </li>
    </ul>
     <div class="empty-tip" v-else>
        no data
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { userStore } from '../store/todoStore';

    const store = userStore();

    store.todoList = reactive([{
        id:1,
        text:'待办1',
        done:false
    },{
        id:2,
        text:'待办2',
        done:true
    }]);

    const todoText = ref('');

    function addTodo1(){
        store.addTodo(todoText.value);
        todoText.value = '';
    }
</script>

<style scoped>
    .completed{
        color: red;
    }
</style>