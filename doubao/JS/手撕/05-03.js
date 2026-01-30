const form = document.getElementById('todo-form');
const input = document.querySelector('.todo-input');

input.addEventListener('input',e =>{
    const value = e.target.value.trim();
    if(value.length === 0){
        input.style.border = '1px solid red';
    }else{
        input.style.border = '1px solid #ccc';
    }
});

form.addEventListener('submit', e=>{
    e.preventDefault();
    const value = input.value.trim();
    if(value.length ===0){
        alert('请输入待办内容');
        return;
    }
    console.log('添加待办：', value);
    input.value = '';// 清空输入框
});