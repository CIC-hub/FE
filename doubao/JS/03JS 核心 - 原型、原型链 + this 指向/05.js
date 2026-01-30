function Parent(name) {
  this.name = name;
  this.hobbies = ['篮球', '游戏'];
}
Parent.prototype.sayName = function() {
  console.log(this.name);
};

function Child(name, age) {
  // 构造函数继承：属性独立
  Parent.call(this, name); 
  this.age = age;
}
// 原型链继承：继承原型方法;只链接原型，不执行父构造函数（最优）
Child.prototype = Object.create(Parent.prototype);
//可视化原型链
// const c1 = new Child();
// c1.__proto__ → Child.prototype（空对象）
// Child.prototype.__proto__ → Parent.prototype
// Parent.prototype.__proto__ → Object.prototype
// Object.prototype.__proto__ → null

// 修正constructor
Child.prototype.constructor = Child;

// 测试
const c1 = new Child('张三', 10);
c1.sayName(); // '张三'（继承原型方法）
c1.hobbies.push('读书');
console.log(c1.hobbies); // ['篮球','游戏','读书']
const c2 = new Child('李四', 12);
c2.sayName(); // '李四'（继承原型方法）
console.log(c2.hobbies); // ['篮球','游戏']（属性独立）