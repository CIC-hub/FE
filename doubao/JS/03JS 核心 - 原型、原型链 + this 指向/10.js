function fn(a, b) {
  console.log(this.x, a + b);
}
const obj = { x: 10 };

// call：立即执行，参数逐个传递
fn.call(obj, 1, 2); // 10 3

// apply：立即执行，参数以数组传递
fn.apply(obj, [1, 2]); // 10 3

// bind：返回新函数，不立即执行，参数可分批传递
const fnBind = fn.bind(obj, 1);
fnBind(2); // 10 3