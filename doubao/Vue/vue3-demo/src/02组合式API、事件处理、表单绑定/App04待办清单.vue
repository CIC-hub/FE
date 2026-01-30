<!-- 三、必做练习：实现待办清单（TodoList）
需求（覆盖所有核心考点）
1. 输入框添加待办事项（v-model双向绑定 + 表单提交）； form input 完成
2. 点击待办项切换“已完成/未完成”状态（事件绑定）；  isActive完成
3. 点击删除按钮移除事项（事件绑定 + 数组操作）；    button完成
4. 用computed计算“已完成事项数量”（缓存优化）； computed完成
5. 显示“无待办”提示（v-if条件渲染）。    v-if完成 -->
<template>
    <div class="todo-container">
        <h2>待办事项</h2>
        <form @submit.prevent="handleSubmit" class="todo-form">
          <!--trim、type、placeholder  -->
            <input
                v-model.trim="todoText"
                type="text"
                placeholder="请输入待办事项"
                class="todo-input" 
            >
            <!-- type、:disabled -->
            <button type="submit" class="add-btn" :disabled="!todoText">添加</button>    
        </form>

        <div class="todo-stats">已完成：{{ completedCount }} / 总数：{{ todos.length }}</div>
        <ul class="todo-list" v-if="todos.length">
          <!-- completed -->
            <li 
            v-for="item in todos" 
            :key="item.id"
            :class="{completed: item.isDone}"
            class="todo-item"
            >
                <span class="todo-text" @click.self="toggleDone(item.id)">{{ item.text }}</span>
                <button class="del-btn" @click="delTodo(item.id)">删除</button>
            </li>
        </ul>
        <div class="empty-tip" v-else>暂无待办事项，添加一个吧～</div>

    </div>
</template>
    
<script setup>
    import {ref,reactive, computed} from 'vue';

    const todoText = ref('');

    const todos = reactive([
        {id:1,text:'待办1',isDone:false},
        {id:2,text:'待办2',isDone:true},
        {id:3,text:'待办3',isDone:false},
    ]);

    //用 ref 需加.value
    // const todos = ref([
    //     { id: 1, text: '学习Vue3组合式API', done: false },
    //     { id: 2, text: '理解v-model语法糖', done: true }
    // ]);

    const  completedCount = computed(()=>{
        return todos.filter(item => item.isDone).length;
    });


    function handleSubmit(){//
        if (!todoText.value) return; // 空内容不添加

        const newId = todos.length ? todos[todos.length-1].id+1 : 1;
        // const item = reactive({id:newId,text:`${todoText.value}`,isDone:false});
        // todos.push(item);

        todos.push({
            id: newId,
            text: todoText.value,
            done: false
        });
        // 清空输入框
        todoText.value = '';
    }

    function toggleDone(id){
        const targetTodos = todos.find(item => item.id === id)
        if(targetTodos){
            targetTodos.isDone = !targetTodos.isDone;
        }
    }
    
    function delTodo(id){
        const index = todos.findIndex(item => item.id === id);
        todos.splice(index,1);    

        
        // const todos = ref([
        //     { id: 1, text: '学习Vue3组合式API', done: false },
        //     { id: 2, text: '理解v-model语法糖', done: true }
        // ]);
        // todos.value = todos.value.filter(todo => todo.id !== id);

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
    .todo-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    border: 1px solid #eee;
    border-radius: 4px;
    margin-bottom: 8px;
  }
    .todo-item.completed .todo-text {
    text-decoration: line-through;
    color: #999;
  }
  todo-text {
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
  .empty-tip {
    text-align: center;
    color: #999;
    padding: 20px;
  }
</style>