// 1. 构造函数
function Person(name) {
  this.name = name;
}
// 原型对象添加公共方法
Person.prototype.sayHi = function() {
  console.log(`Hi, ${this.name}`);
};

// 2. 创建实例
const p1 = new Person('张三');

// 验证核心关系
console.log(p1.__proto__ === Person.prototype); // true（实例__proto__指向构造函数prototype）
console.log(Person.prototype.constructor === Person); // true（原型constructor指向构造函数）
console.log(Person.__proto__ === Function.prototype); // true（函数也是对象，__proto__指向Function.prototype）
console.log(Function.prototype.__proto__ === Object.prototype); // true（Function.prototype的原型是Object.prototype）
console.log(Object.prototype.__proto__ === null); // true（Object.prototype的原型是null）
console.log(Object.prototype.__proto__); // null（原型链终点）