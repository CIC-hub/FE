const obj = {
  a: 10,
  fn1: function() {
    const fn2 = () => {
      console.log(this.a); // 10（箭头函数继承fn1的this，即obj）
    };
    fn2();
  },
  fn3: () => {
    console.log(this.a); // undefined（fn3是箭头函数，继承全局this）
  }
};
obj.fn1(); // 10
obj.fn3(); // undefined