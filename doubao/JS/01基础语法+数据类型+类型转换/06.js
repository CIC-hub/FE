// 1. 转数字
console.log(Number('123')); // 123
console.log(Number('123a')); // NaN
console.log(parseInt('123a')); // 123（取整，大厂常用）
console.log(parseFloat('123.45a')); // 123.45

// 2. 转字符串
console.log(String(123)); // '123'
console.log([1,2,3].toString()); // '1,2,3'

// 3. 转布尔
console.log(Boolean(0)); // false
console.log(Boolean([])); // true（坑点！）
console.log(Boolean({})); // true（坑点！）
/* JS 中没有专门的布尔转换函数逻辑，而是遵循 **“假值（Falsy）” 和 “真值（Truthy）”** 规则：
假值：只有 7 个值转换成布尔值是false，分别是：
false、0、-0、""（空字符串）、null、undefined、NaN
真值：除了上面 7 个，其他所有值（包括空数组[]、空对象{}、Infinity等）转换成布尔值都是true
*/

// 背答案+理解规则！
console.log(1 + '2' + '2'); // '122'（1+'2'='12'，再+'2'='122'）
console.log(1 + +'2' + '2'); // '32'（+'2'=2，1+2=3，3+'2'='32'）
console.log('A' - 'B' + 2); // NaN（'A'-'B'=NaN，NaN+2=NaN）
console.log([]+1); // 1（[]转为''，''+1='1'）
console.log([] + {}); // '[object Object]'（[]转为''，{}转为'[object Object]'）
console.log({} + []); // '[object Object]'（同上）
console.log(true + false); // 1（true=1，false=0）