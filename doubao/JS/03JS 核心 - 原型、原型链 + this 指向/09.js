// HTML：<button id="btn">点击</button>
const btn = document.getElementById('btn');
btn.onclick = function() {
  console.log(this); // btn元素（事件绑定，this指向DOM）
  setTimeout(function() {
    console.log(this); // window（定时器，this指向window）
  }, 100);
  setTimeout(() => {
    console.log(this); // btn元素（箭头函数继承外层this）
  }, 200);
};