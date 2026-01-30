const form = document.getElementById('todo-form');
const input = document.querySelector('.todo-input');
const todoList = document.querySelector('.todo-list');

form.addEventListener('submit',e=>{
    e.preventDefault();//阻止表单默认提交行为
    const value = input.value.trim();
    const li = document.createElement('li');
    li.classList = 'todo-item';
    // li.innerHTML = `${value} <button class="del-btn">删除</button>`;
    li.innerHTML = `<span class="todo-text">${value}</span> <button class="del-btn">删除</button>`;//span包裹文本，方便后续操作
    todoList.appendChild(li);
    input.value = '';//清空输入框
});

todoList.addEventListener('click',e=>{
    if(e.target.classList.contains('del-btn')){
        todoItem = e.target.closest('.todo-item');
        todoList.removeChild(todoItem);
    }
    
    if(e.target.classList.contains('todo-text')){
        const todoItem = e.target.closest('.todo-item');//获取最近的todo-item元素
        todoItem.classList.toggle('completed');
    }
});

