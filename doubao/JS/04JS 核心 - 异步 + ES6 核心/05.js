// 1. 数组扩展（合并、拷贝）
let arr1 = [1, 2];
let arr2 = [3, 4];
let arr3 = [...arr1, ...arr2]; // 合并：[1,2,3,4]
let arr4 = [...arr1]; // 浅拷贝：[1,2]

// 2. 对象扩展（合并、拷贝）
const obj1 = { a: 1 };
const obj2 = { b: 2 };
const obj3 = { ...obj1, ...obj2, c: 3 }; // 合并：{a:1,b:2,c:3}
const obj4 = { ...obj1 }; // 浅拷贝：{a:1}

// 3. 函数参数扩展
function sum(a, b, c) {
  return a + b + c;
}
const nums = [1, 2, 3];
console.log(sum(...nums)); // 6（展开数组为参数）