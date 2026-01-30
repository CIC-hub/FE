// 父类
class Parent {
  constructor(name) {
    this.name = name;
    this.hobbies = ['篮球', '游戏'];
  }
  sayName() { // 原型方法
    console.log(this.name);
  }
}

// 子类
class Child extends Parent {
  constructor(name, age) {
    super(name); // 必须先调用super，相当于Parent.call(this, name)
    this.age = age;
  }
  sayAge() { // 子类原型方法
    console.log(this.age);
  }
}

// 测试
const c1 = new Child('张三', 10);
c1.sayName(); // '张三'
c1.sayAge(); // 10
c1.hobbies.push('读书');
console.log(new Child('李四',12).hobbies); // ['篮球','游戏']（属性独立）