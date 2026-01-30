// 1. arguments：类数组（无数组方法），仅普通函数可用
function fn() {
  console.log(arguments); // [1,2,3]（类数组）
  // 转为数组：Array.from(arguments) 或 [...arguments]
  const args = Array.from(arguments);
  console.log(args); // [1,2,3]（真数组）
  console.log(args.reduce((a,b)=>a+b)); // 6
}
fn(1,2,3);

// 2. rest参数：真数组，箭头函数/普通函数都可用（大厂推荐）
function fn2(...args) {
  console.log(args); // [1,2,3]（真数组）
  console.log(args.reduce((a,b)=>a+b)); // 6
}
const fn3 = (...args) => console.log(args);
fn2(1,2,3);
fn3(1,2,3);