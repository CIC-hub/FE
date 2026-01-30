// 父类：Animal
function Animal(name) {
  this.name = name;
}
Animal.prototype.eat = function() {
  console.log(`${this.name}在吃东西`);
};

// 子类：Dog
function Dog(name, breed) {
  // 继承父类实例属性
  Animal.call(this, name);
  this.breed = breed;
}
// 继承父类原型方法
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
// 子类原型方法
Dog.prototype.bark = function() {
  console.log(`${this.name}（${this.breed}）在叫：汪汪汪`);
};

// 测试
const dog1 = new Dog('旺财', '哈士奇');
dog1.eat(); // 旺财在吃东西
dog1.bark(); // 旺财（哈士奇）在叫：汪汪汪
console.log(dog1.name); // 旺财
console.log(dog1.breed); // 哈士奇