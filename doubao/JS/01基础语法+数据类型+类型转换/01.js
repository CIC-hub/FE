console.log('Hello, JavaScript!');
console.log('var、let、const使用中的常见坑');
// 坑1：var的变量提升 + 函数作用域
console.log(a); // undefined（var提升，值未赋值）
var a = 10;

for (var i = 0; i < 3; i++) {
  // 循环结束后i全局可用，值为3
}
console.log(i); // 3

// // 坑2：let/const的暂时性死区（TDZ）
// console.log(b); // 报错：Cannot access 'b' before initialization
// let b = 20;

// 坑3：const的"不可变"是指引用地址，而非值
const arr = [1,2,3];
arr.push(4); // 合法！arr引用地址未变
console.log(arr)
// arr = [5,6]; // 报错：Assignment to constant variable