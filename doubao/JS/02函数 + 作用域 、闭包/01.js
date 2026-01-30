// 坑1：函数声明提升（优先于变量提升）
console.log(fn1()); // 'fn1'（函数声明提升）
function fn1() { return 'fn1'; }

console.log(fn2); // undefined（变量提升，值未赋值）
// console.log(fn2()); // 报错：fn2 is not a function
var fn2 = function() { return 'fn2'; };
//const/let存在暂时性死区，不会被提升

// 坑2：箭头函数无arguments
const fn3 = () => {
  console.log(arguments); // 报错：arguments is not defined
};
//fn3(1,2,3);// 报错：arguments is not defined

// 替代方案：rest参数
const fn4 = (...args) => {
  console.log(args); // 接收所有参数，返回数组
};
fn4(1,2,3); // [1,2,3]