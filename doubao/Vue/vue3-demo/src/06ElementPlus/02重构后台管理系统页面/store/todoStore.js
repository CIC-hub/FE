import { defineStore } from "pinia"; 

export const useTodoStore = defineStore("todo",{
    state: () => {
        return {todoList:[]};
    },
    getters:{
        completedCount:(state) => {
            return state.todoList.filter(todo => todo.done).length;
        },
        unCompletedCount:(state) => {
            return state.todoList.length - state.completedCount;
        }
    },
    actions:{
        addTodoApi(todoText){
            if(!todoText)   return;
            const newTodo = {
                id:Date.now(),
                text:todoText,
                done:false,
                createTime:new Date(Date.now()).toString()
            };
            this.todoList.push(newTodo);
            localStorage.setItem('todo-list',JSON.stringify(this.todoList));
        },
        delTodoApi(id){
            this.todoList = this.todoList.filter(todo => todo.id !== id);
            localStorage.setItem('todo-list',JSON.stringify(this.todoList));
        },
        toggleTodo(id){
            const todo = this.todoList.find(todo => todo.id === id);
            if(todo){
                todo.done = !todo.done;
                localStorage.setItem('todo-list',JSON.stringify(this.todoList));
            }    
        }
    }
}
);