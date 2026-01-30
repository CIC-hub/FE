// 经典面试题：var导致的i全局共享
for (var i = 0; i < 5; i++) {
  setTimeout(() => {
    console.log(i); // 5个5（i是全局变量，循环结束后i=5）
  }, 100);
}

// 解决1：let（块级作用域，每次循环创建新i）
for (let i = 0; i < 5; i++) {
  setTimeout(() => {
    console.log(i); // 0,1,2,3,4
  }, 100);
}

// 解决2：闭包（经典方案，面试常考）
for (var i = 0; i < 5; i++) {
  (function(j) {
    setTimeout(() => {
      console.log(j); // 0,1,2,3,4
    }, 100);
  })(i); // 立即执行函数，传i为j
}

const a = 10; // 全局作用域
function fn1() {
  const b = 20; // fn1作用域
  function fn2() {
    const c = 30; // fn2作用域
    console.log(a + b + c); // 60（查找a→全局，b→fn1，c→fn2）
  }
  fn2();
}
fn1();