console.log('Hello, JavaScript!');

// 案例1：原始类型（值传递）
let a = 10;
function fn(x) {
  x = 20;
}
fn(a);
console.log(a); // 10（x是a的副本，修改不影响a）

// 案例2：引用类型（引用传递）
let arr = [1,2,3];
function fn2(arr2) {
  arr2.push(4); // 修改堆内存中的值
  arr2 = [5,6]; // 重新赋值（指向新地址）
}
fn2(arr);
console.log(arr); // [1,2,3,4]（push修改原数组，重新赋值不影响）

// 案例3：如何避免修改原引用类型？（大厂编程题必考）
let obj = { name: '张三' };
// 方法1：对象浅拷贝
let obj2 = { ...obj };
// 方法2：数组浅拷贝
let arr3 = [...arr];
// 方法3：深拷贝（复杂对象）
let obj3 = JSON.parse(JSON.stringify(obj)); // 注意：无法拷贝函数/RegExp

console.log(obj2);
console.log(arr3);
console.log(obj3);  