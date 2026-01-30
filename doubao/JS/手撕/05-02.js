const todoList = document.querySelector('.todo-list');
const delBtn = document.querySelector('.del-btn');
const newBtn = document.querySelector('.new-btn');

todoList.addEventListener('click', (e) => {
    if(e.target.classList.contains('del-btn')){
        const todoItem = e.target.closest('.todo-item');
        const todoId = todoItem.dataset.id;
        todoList.removeChild(todoItem);
        console.log('删除待办：', todoId);        
    } else {
        const todoItem = e.target.closest('.todo-item');
        console.log(`点击的不是删除按钮：${todoItem.textContent}`);
    }
});

var newId = 4;
newBtn.addEventListener('click', () => {
    const li = document.createElement('li');
    li.classList = 'todo-item';
    li.dataset.id = newId++;
    li.innerHTML = `待办${li.dataset.id} <button class="del-btn">删除</button>`;
    todoList.appendChild(li);
});

const li = document.createElement('li');
li.classList = 'todo-item';
li.dataset.id = '3';
li.textContent = `待办${li.dataset.id} `;
const btn = document.createElement('button');
btn.classList = 'del-btn';
btn.textContent = '删除';
li.appendChild(btn);
todoList.appendChild(li);

