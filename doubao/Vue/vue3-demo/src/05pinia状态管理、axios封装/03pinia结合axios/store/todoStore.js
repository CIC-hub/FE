// src/store/todoStore.js
import { defineStore } from 'pinia';
import request from '../utils/request'; // 后续封装的Axios
import { getTodosList,addTodos,deleteTodos,updateTodos } from '../api/todos';

// 定义并导出Store（第一个参数是唯一ID，必须唯一）
export const useTodoStore = defineStore('todo', {
  // 1. 状态：存储全局共享数据（类比Vuex的State）
  state: () => ({
    todoList: [], // 待办列表（全局共享）
    // loading: false, // 请求加载状态
    // errorMsg: '' // 错误信息
  }),

  // 2. 计算属性：基于State派生新值（类比Vuex的Getters/组件的computed）
  getters: {
    // 已完成待办数量
    completedCount: (state) => {
      return state.todoList.filter(todo => todo.done).length;
    },
    // 未完成待办数量
    unCompletedCount: (state) => {
      return state.todoList.length - state.completedCount;
    }
  },
  actions:{
    async fetchTodoList(){
      try {
        const data = await getTodosList();
        this.todoList = data;
      } catch (error) {
        console.log(`加载待办失败`,error);
      }
    },
    async addTodoApi(todoText){
      if(!todoText)   return;
      const newTodo = {
        id:Date.now(),
        text:todoText,
        done:false
      };
      try {
        await addTodos(newTodo);
        this.fetchTodoList();
      } catch (error) {
        console.log(`新增待办失败`,error);
      }
    },
    async deleteTodoApi(id){
      try {
        await deleteTodos(id);      
        this.fetchTodoList();
      } catch (error) {
        console.log(`删除待办失败`,error);
      }
    },
    async toggleTodo(id){
      const todo = this.todoList.find(todo => todo.id === id);
      if(todo)    todo.done = !todo.done;
      await updateTodos(id,todo);
    }

  // 3. 方法：修改State（同步/异步都可，替代Vuex的Mutations+Actions）
  // actions: {
  //   // 【异步】从接口获取待办列表（结合Axios）
  //   async fetchTodoList() {
  //     try {
  //       this.loading = true;
  //       this.errorMsg = '';
  //       // 调用封装的Axios请求（Mock接口）
  //       const res = await getTodosList('/todos');
  //       this.todoList.value = res; // 直接赋值给state
  //     } catch (err) {
  //       this.errorMsg = err.message || '获取待办列表失败';
  //     } finally {
  //       this.loading = false;
  //     }
  //   },

  //   // 【异步】新增待办（调用接口）
  //   async addTodoApi(todoText) {
  //     if (!todoText) return;
  //     try {
  //       this.loading = true;
  //       const newTodo = { id:Date.now(), text: todoText, done: false };
  //       // 调用新增接口
  //       const res = await addTodos(newTodo);
  //       this.todoList.push(res.data); // 接口返回新待办，添加到列表
  //     } catch (err) {
  //       this.errorMsg = err.message || '新增待办失败';
  //     } finally {
  //       this.loading = false;
  //     }
  //   },

  //   // 【异步】删除待办（调用接口）
  //   async deleteTodoApi(id) {
  //     try {
  //       this.loading = true;
  //       await deleteTodos(id);
  //       this.deleteTodo(id); // 调用同步方法删除本地数据
  //     } catch (err) {
  //       this.errorMsg = err.message || '删除待办失败';
  //     } finally {
  //       this.loading = false;
  //     }
  //   }
  }

      // 【同步】新增待办
    // addTodo(todoText) {
    //   if (!todoText) return;
    //   const newTodo = {
    //     id: Date.now(),
    //     text: todoText,
    //     done: false
    //   };
    //   this.todoList.push(newTodo); // 直接修改state，无需Mutations

    // },

    // // 【同步】删除待办
    // deleteTodo(id) {
    //   this.todoList = this.todoList.filter(todo => todo.id !== id);
    // },

    // // 【同步】切换待办状态
    // toggleTodo(id) {
    //   const todo = this.todoList.find(todo => todo.id === id);
    //   if (todo) todo.done = !todo.done;
    // },
});