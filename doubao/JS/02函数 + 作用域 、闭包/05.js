// 需求：每次调用计数器，数值+1，且数值不被外部修改
function createCounter() {
  let count = 0; // 私有变量，外部无法直接访问
  // 内部函数引用外部变量count，形成闭包
  return function() {
    count++;
    return count;
  };
}

// 测试
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
// 无法直接修改count（私有变量）
console.log(counter.count); // undefined