const parent = document.querySelector('.parent');
const child = document.querySelector('.child');

// 捕获阶段触发
parent.addEventListener('click', () => console.log('父元素捕获'), true);
// 冒泡阶段触发
parent.addEventListener('click', () => console.log('父元素冒泡'));
child.addEventListener('click', (e) => {
  console.log('子元素点击');
  // 阻止事件冒泡（父元素冒泡事件不再触发）
  e.stopPropagation();
  // 阻止默认行为（如a标签跳转、表单提交）
  // e.preventDefault();
});

// 点击按钮输出：父元素捕获 → 子元素点击（父元素冒泡被阻止）