console.log('Hello, JavaScript!');

// 普通循环（低效：每次循环都获取arr.length）
console.log('普通循环（低效：每次循环都获取arr.length）');
const arr = [1,2,3,4,5];
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

// 优化循环（预存length，减少读取次数）
console.log('优化循环（预存length，减少读取次数）');
for (let i = 0, len = arr.length; i < len; i++) {
  console.log(arr[i]);
}

// 数组遍历优选（大厂推荐）
console.log('数组遍历优选（大厂推荐）');

console.log('1. forEach：无返回值，遍历所有元素');
// 1. forEach：无返回值，遍历所有元素
arr.forEach(item => console.log(item));

console.log('2. for...of：可中断（break/continue），支持遍历可迭代对象');
// 2. for...of：可中断（break/continue），支持遍历可迭代对象
for (const item of arr) {
  if (item === 3) break;
  console.log(item);
}