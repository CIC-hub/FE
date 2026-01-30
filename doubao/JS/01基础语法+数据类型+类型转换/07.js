//方法 1：typeof（适合原始类型，缺陷：null / 引用类型判断不准）
function getTypeByTypeof(val) {
  const type = typeof val;
  // 修正null的类型
  if (val === null) return 'null';
  return type;
}

// 测试
console.log(getTypeByTypeof(123)); // 'number'
console.log(getTypeByTypeof(null)); // 'null'
console.log(getTypeByTypeof([])); // 'object'（缺陷）

//方法 2：Object.prototype.toString.call ()（大厂推荐，精准判断所有类型）
function getTypeByToString(val) {
  // 核心：返回 '[object 类型]'，截取后两位到倒数第一位
  const typeStr = Object.prototype.toString.call(val);
  return typeStr.slice(8, -1).toLowerCase();
}

// 测试（精准！）
console.log(getTypeByToString(123)); // 'number'
console.log(getTypeByToString(null)); // 'null'
console.log(getTypeByToString([])); // 'array'
console.log(getTypeByToString({})); // 'object'
console.log(getTypeByToString(Symbol())); // 'symbol'
console.log(getTypeByToString(function(){})); // 'function'


//练习 2：LeetCode 剑指 Offer 06 - 从尾到头打印链表（数组反转）
/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */
/**
 * @param {ListNode} head
 * @return {number[]}
 */
//解法 1：数组反转（基础版，大厂笔试够用）
var reversePrint = function(head) {
  const res = [];
  while (head) {
    res.push(head.val);
    head = head.next;
  }
  return res.reverse();
};
// 测试
const list = { val: 1, next: { val: 2, next: { val: 3, next: {val: 4, next: {val: 5, next: {val: 6, next: null}} } } } };
console.log(reversePrint(list)); // [3, 2, 1]

//解法 2：双指针反转（优化版，面试加分）
var reversePrint2 = function(head) {
  const res = [];
  while (head) {
    res.push(head.val);
    head = head.next;
  }
  console.log(res);
  // 双指针反转（避免使用内置reverse）
  console.log('双指针反转（避免使用内置reverse）');

  let left = 0, right = res.length - 1;
  while (left < right) {
    [res[left], res[right]] = [res[right], res[left]]; // 解构赋值交换
    left++;
    right--;
    console.log(res);
  }
  console.log('结束');
  return res;
};
// 测试
console.log(reversePrint2(list)); // [3, 2, 1]

let a = 10;
let b = { num: 20 };
function fn(x, y) {
  x = 30;
  y.num = 40;
  y = { num: 50 };
}
fn(a, b);
console.log(a); // 10
console.log(b.num); // 40
//a 是原始类型（值传递），修改 x 不影响 a；b 是引用类型，y.num=40 修改原对象，y={num:50} 指向新地址，不影响原 b。