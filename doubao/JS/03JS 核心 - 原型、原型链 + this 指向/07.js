const obj = {
  a: 10,
  fn1: function() {
    console.log(this.a); // 10（obj调用，this指向obj）
    const fn2 = function() {
      console.log(this.a); // undefined（普通函数，this指向window）
    };
    fn2();
  }
};
obj.fn1();
