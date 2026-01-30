/**
 * 手动实现bind函数
 * @param {Object} context - 要绑定的this指向
 * @param  {...any} args - 分批传递的参数
 * @returns {Function} 绑定后的新函数
 */
// 给Function原型添加myBind方法（所有函数都能调用）
Function.prototype.myBind = function(context, ...args) {
  // 步骤1：保存原函数（this指向调用myBind的函数，比如Person）
  const fn = this;

  // 步骤2：定义绑定后的新函数boundFn
  const boundFn = function(...newArgs) {
    // 步骤3：关键判断：是否是new调用（核心兼容逻辑）
    if (this instanceof boundFn) {
      // new调用：this指向新实例，无需绑定context
      // 合并绑定参数args和新参数newArgs，用new调用原函数
      return new fn(...args, ...newArgs);
    }
    // 普通调用：用apply绑定context，合并所有参数执行原函数
    return fn.apply(context, [...args, ...newArgs]);
  };

  // 步骤4：让新函数继承原函数的原型（保证new调用时实例能访问原型方法）
  boundFn.prototype = Object.create(fn.prototype);
  boundFn.prototype.constructor = boundFn;

  // 步骤5：返回绑定后的新函数
  return boundFn;
};

// 测试
function Person(name, age) {
  this.name = name;
  this.age = age;
}
Person.prototype.sayHi = function() {
  console.log(this.name);
};

// 测试1：普通调用
const obj = {};
const bindPerson = Person.myBind(obj, '张三');
bindPerson(18);
console.log(obj); // {name: '张三', age: 18}

// 测试2：new调用
const p1 = new bindPerson(20);
console.log(p1); // Person {name: '张三', age: 20}
p1.sayHi(); // '张三'（继承原型方法）