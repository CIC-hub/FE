// 页面卸载前清除所有定时器
window.addEventListener('beforeunload', () => {
  clearTimeout(timer1);
  clearInterval(timer2);
});

// 替代setInterval（解决累计延迟问题）
function intervalFn(fn, delay) {
  let timer = null;
  function loop() {
    fn();
    timer = setTimeout(loop, delay);
  }
  loop();
  return () => clearTimeout(timer); // 返回清除函数
}
// 使用
const clear = intervalFn(() => console.log('每1秒执行'), 1000);
// 清除
clear();