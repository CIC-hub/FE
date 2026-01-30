console.log('Hello, JavaScript!');

console.log('1.面试题：typeof null 的结果？');
console.log(typeof null); // 'object'（记住这个bug！）
console.log(typeof undefined); // 'undefined'

// 正确判断null的方法
function isNull(val) {
  return val === null;
}

console.log("2.typeof NaN === 'number'");
console.log(typeof NaN === 'number'); // true
