function Parent(name) {
  this.name = name;
  this.hobbies = ['篮球', '游戏'];
}
Parent.prototype.sayName = function() {
  console.log(this.name);
};

function Child(name, age) {
  // 核心：调用父类构造函数，绑定this，传递参数
  Parent.call(this, name); 
  this.age = age;
}

// 测试
const c1 = new Child('张三', 10);
const c2 = new Child('李四', 12);
c1.hobbies.push('读书');
console.log(c1.hobbies); // ['篮球','游戏','读书']
console.log(c2.hobbies); // ['篮球','游戏']（引用类型独立）
// 缺点：无法继承父类原型方法
c1.sayName(); // 报错：sayName is not a function