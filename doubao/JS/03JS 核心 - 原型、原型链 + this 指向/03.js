// 父类
function Parent(name) {
  this.name = name;
  this.hobbies = ['篮球', '游戏']; // 引用类型属性（坑点）
}
Parent.prototype.sayName = function() {
  console.log(this.name);
};

// 子类
function Child(age) {
  this.age = age;
}
// 核心：子类原型指向父类实例
Child.prototype = new Parent('父类名称');
// 修正constructor指向（否则Child.prototype.constructor === Parent）
Child.prototype.constructor = Child;

// 测试
const c1 = new Child(10);
const c2 = new Child(12);
c1.sayName(); // '父类名称'（继承父类方法）
console.log(c1.hobbies); // ['篮球','游戏']（继承父类属性）
c1.hobbies.push('读书');
console.log(c2.hobbies); // ['篮球','游戏','读书']（坑点：引用类型属性共享）