function createCounter() {
  let count = 0;
  const counter = function() {
    count++;
    return count;
  };
  // 扩展方法（闭包引用count）
  counter.reset = function() {
    count = 0;
    return count;
  };
  counter.add = function(n) {
    count += n;
    return count;
  };
  return counter;
}

// 测试
const counter = createCounter();
console.log(counter()); // 1
console.log(counter.add(2)); // 3
console.log(counter.reset()); // 0
console.log(counter()); // 1