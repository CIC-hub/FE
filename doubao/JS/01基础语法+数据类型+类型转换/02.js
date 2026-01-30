console.log('Hello, JavaScript!');
// 经典面试题
console.log(1 == '1'); // true（'1'转为数字1）
console.log(1 === '1'); // false（类型不同）

console.log(0 == false); // true（false转为0）
console.log('' == false); // true（''转为0，false转为0）
console.log([] == false); // true（[]转为''，再转为0；false转为0）
console.log({} == false); // false（{}转为'[object Object]'，转为NaN；false转为0）

console.log(null == undefined); // true（特殊规则）
console.log(null === undefined); // false（类型不同）

console.log(NaN == NaN); // false（NaN不等于任何值，包括自己）
console.log(NaN === NaN); // false

// 大厂常用
function isNaNValue(val) {
    return typeof val === 'number' && isNaN(val);
}
console.log(isNaNValue(NaN)); // true
console.log(isNaNValue('123')); // false（区别于全局isNaN）
// ES6更简洁
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN('123')); // false（区别于全局isNaN）