// 题目：以下代码执行后输出什么？
for (var i = 0; i < 5; i++) {
  setTimeout(function() {
    console.log(i);
  }, 100);
}
// 答案：5个5
// 原因：var无块级作用域，i是全局变量，循环结束后i=5，定时器执行时i=5

// 改造题：如何修改让输出0,1,2,3,4？（3种方法）
// 方法1：let（块级作用域）
for (let i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 100);
}

// 方法2：立即执行函数（闭包）
for (var i = 0; i < 5; i++) {
  (function(j) {
    setTimeout(() => console.log(j), 100);
  })(i);
}

// 方法3：setTimeout第三个参数
for (var i = 0; i < 5; i++) {
  setTimeout((j) => console.log(j), 100, i);
}