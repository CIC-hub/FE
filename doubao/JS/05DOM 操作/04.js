const toggleBtn = document.querySelector('.toggle-btn');
const todoList = document.querySelector('.todo-list');

todoList.addEventListener('click', (e) => {
      if (e.target.classList.contains('toggle-btn')) {
        const todoItem = e.target.closest('.todo-item');
        const todoId = todoItem.dataset.id;
        console.log('toggleBtn：', todoId);
        todoItem.classList.toggle('completed');
      }
      if (e.target.classList.contains('active-btn')) {
        const todoItem = e.target.closest('.todo-item');
        const todoId = todoItem.dataset.id;
        console.log('activeBtn：', todoId);
        todoItem.classList.toggle('active');
      }
});
    
// // 添加类
// todoItem.classList.add('completed');

// // 移除类
// todoItem.classList.remove('active');
// // 切换类（存在则移除，不存在则添加）
// todoItem.classList.toggle('completed');
// // 判断是否有类
// console.log(todoItem.classList.contains('completed')); // true