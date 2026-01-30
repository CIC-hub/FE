<template>
    <div class="todo-container">
        <h2>待办清单（组件化版）</h2>
        <form @submit.prevent="addTodo" class="todo-form">
            <input 
                v-model.trim="todoText" 
                type="text"
                class="todo=unput" 
                placeholder="请输入"
            >
            <button type="submit" class="add-btn" :disabled="!todoText">添加待办</button>
        </form>
        <!-- form -->
         <div class="todo-status">
            已完成：{{ completedCount }} / 总数：{{ todos.length }}
            <!-- 无value -->
         </div>
        <ul class="todo-list" v-if="todos.length">
            <TodoItem
            v-for="todo in todos"
            :key="todo.id"
            :todo="todo"
            @delete-todo="handleDeleteTodo"
            @toggle-todo="handleToggleTodo"
             />
        </ul>
        <div class="empty-tip" v-else>暂无待办事项</div>
        <!-- :key，冒号别丢 -->
    </div>
</template>

<script setup>
    const storage = {
        local:{
            set(key, value) {
                try {
                    const data = JSON.stringify(value);
                    localStorage.setItem(key, data);
                } catch (error) {
                    console.error('Local Storage is not supported:', error);
                }            
            },

            get(key, defaultValue = null) {
                try {
                    const data = localStorage.getItem(key);
                    return data ? JSON.parse(data) : defaultValue;
                } catch (error) {
                    console.error('Local Storage is not supported:', error);
                }
            },

            remove(key) {
                localStorage.removeItem(key);
            },

            clear() {
            localStorage.clear();
            }
        }
    };
    import { onMounted,computed, ref } from 'vue';
    import TodoItem from './components/04TodoItem.vue';

    const todoText = ref('');   //.value
    const todos = ref([]);  //.value

    const completedCount = computed(() => {
        return todos.value.filter(todo => todo.done).length;
    })

    onMounted(() => {
        const savedTodos = storage.local.get('todos');
        if(savedTodos){
            todos.value = savedTodos;
        }
    });

    function addTodo(){
        if(!todoText.value) return;

        const newTodo = {
            id: Date.now(),
            text: todoText.value,//todoText.value
            done: false
        };
        todos.value.push(newTodo);
        todoText.value = '';
        storage.local.set('todos',todos.value);
    }

    function handleDeleteTodo(id){
        todos.value = todos.value.filter(item => item.id !== id);//赋值
        storage.local.set('todos',todos.value);

    }

    function handleToggleTodo(id){
        const targetItem = todos.value.find(item => item.id === id);
        if(targetItem){
            targetItem.done = !targetItem.done;
            storage.local.set('todos',todos.value);
        }
    }
</script>

<style scoped>
    .todo-container {
    max-width: 600px;
    margin: 30px auto;
    padding: 0 15px;
  }
  .todo-form {
    display: flex;
    gap: 10px;
    margin: 20px 0;
  }
    .todo-input {
    flex: 1;
    padding: 8px 12px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
   .add-btn {
    padding: 8px 20px;
    background: #1890ff;
    color: #fff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  .add-btn:disabled {
    background: #91d5ff;
    cursor: not-allowed;
  }
  .todo-stats {
    color: #666;
    margin: 10px 0;
  }
    .todo-list {
    list-style: none;
    padding: 0;
  }
   .empty-tip {
    text-align: center;
    color: #999;
    padding: 20px;
  }
</style>