const todoList = document.querySelector('.todo-list');
const delBtn = document.querySelector('.del-btn');
// 事件委托：绑定到父元素，处理子元素事件
todoList.addEventListener('click', (e) => {
  // 判断触发事件的是否是删除按钮
  if (e.target.classList.contains('del-btn')) {

    console.log(`1 e:${e}`);
    console.log(`2 e.target:${e.target}`);
    console.log(`3 e.target.classList:${e.target.classList}`);
    console.log(e.target == delBtn);

    // 获取当前待办项（删除按钮的父元素li）
    const todoItem = e.target.closest('.todo-item');
    console.log(`4todoItem:${todoItem}`);
    // 获取待办ID（自定义属性）
    const todoId = todoItem.dataset.id;
    console.log('删除待办：', todoId);
    // 删除DOM元素
    todoItem.remove();
  }
  else {
    const todoItem = e.target.closest('.todo-item');
    console.log(`点击的不是删除按钮：${todoItem.textContent}`);
    console.log(`2 e.target:${e.target}`);
    console.log(`3 e.target.classList:${e.target.classList}`);
  }
});

// 动态新增待办项（自动拥有删除事件，无需重新绑定）
const newLi = document.createElement('li');
newLi.className = 'todo-item';
newLi.dataset.id = '3';
newLi.innerHTML = '待办3 <button class="del-btn">删除</button>';
todoList.appendChild(newLi);