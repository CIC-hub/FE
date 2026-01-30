// 案例1：普通函数this
function fn() {
  console.log(this);
}
fn(); // window（浏览器）
const obj = { fn };
obj.fn(); // obj

// 案例2：箭头函数this（静态绑定）
const obj2 = {
  a: 10,
  fn1: function() {
    const fn2 = () => {
      console.log(this.a); // 10（指向fn1的this，即obj2）
    };
    fn2();
  },
  fn3: () => {
    console.log(this.a); // undefined（指向window，无a属性）
  }
};
obj2.fn1(); // 10
obj2.fn3(); // undefined

// 案例3：call/apply/bind修改this
function fn4(a, b) {
  console.log(this.x, a + b);
}
const obj3 = { x: 10 };
fn4.call(obj3, 1, 2); // 10 3（立即执行）
fn4.apply(obj3, [1,2]); // 10 3（参数为数组）
const fnBind = fn4.bind(obj3, 1, 2); // 绑定后不执行
fnBind(); // 10 3