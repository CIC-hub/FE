const form = document.getElementById('todo-form');
const input = document.querySelector('.todo-input');

// 实时验证（input事件）
input.addEventListener('input', (e) => {
  const value = e.target.value.trim();//trim()去除字符串首尾的所有空白字符，保留中间空白；
  console.log(`1：${e}`);
  console.log(`2：${e.target}`);
  console.log(`3：${e.target.value}`);

  if (value.length === 0) {
    input.style.border = '1px solid red';
  } else {
    input.style.border = '1px solid #ccc';
  }
  console.log(`4：${input}`);
  console.log(`5：${input.style}`);
  console.log('输入内容：', value);
});

// 表单提交（阻止默认行为）
form.addEventListener('submit', (e) => {
  e.preventDefault(); // 阻止表单默认提交（刷新页面）
  const value = input.value.trim();
  console.log(`e：${e}`);
  console.log(`1：${input}`);
  console.log(`2：${input.value}`);

  if (value.length === 0) {
    alert('请输入待办内容');
    return;
  }
  console.log('添加待办：', value);
  input.value = ''; // 清空输入框
});