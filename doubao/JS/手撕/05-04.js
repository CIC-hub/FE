const todoList = document.querySelector('.todo-list');

todoList.addEventListener('click', (e) => {
    if(e.target.classList.contains('toggle-btn')) {
        const todoItem = e.target.closest('.todo-item');
        todoItem.classList.toggle('completed');
    }
    if(e.target.classList.contains('active-btn')) {
        const todoItem = e.target.closest('.todo-item');
        todoItem.classList.toggle('active');
    }
});