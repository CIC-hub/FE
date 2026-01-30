// 案例1：原型链查找
function Person() {}
Person.prototype.age = 18;

const p1 = new Person();
p1.name = '张三';

console.log(p1.name); // '张三'（自身属性）
console.log(p1.age); // 18（原型链查找）
console.log(p1.gender); // undefined（原型链终点仍找不到）

// 案例2：赋值不修改原型
p1.age = 20;
console.log(p1.age); // 20（自身属性，覆盖原型）
console.log(Person.prototype.age); // 18（原型属性不变）

// 案例3：修改原型影响所有实例
const p2 = new Person();
console.log(p2.age); // 18（未赋值，取原型值）
Person.prototype.age = 25;
console.log(p1.age); // 20（自身有值，不受影响）
console.log(p2.age); // 25（原型值修改，实例同步）