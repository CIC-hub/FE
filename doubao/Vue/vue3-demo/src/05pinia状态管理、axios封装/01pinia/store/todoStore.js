import { defineStore } from "pinia"; 

export const userStore = defineStore("todo",{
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
        addTodo(todoText){
            if(!todoText)   return;
            const newTodo = {
                id:Date.now(),
                text:todoText,
                done:false
            };
            this.todoList.push(newTodo);
        },
        delTodo(id){
            this.todoList = this.todoList.filter(todo => todo.id !== id);
        },
        toggleTodo(id){
            const todo = this.todoList.find(todo => todo.id === id);
            if(todo)    todo.done = !todo.done;
        }
    }
}
);