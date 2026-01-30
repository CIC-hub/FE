/**
 * 节流函数
 * @param {Function} fn - 要节流的函数
 * @param {Number} interval - 间隔时间（ms）
 * @returns {Function} 节流后的函数
 */
function throttle(fn, interval) {
  let lastTime = 0; // 闭包保存上一次执行时间
  return function(...args) {
    const now = Date.now();
    // 距离上次执行时间超过interval，才执行
    if (now - lastTime >= interval) {
      fn.apply(this, args); // 绑定this，传递参数
      lastTime = now; // 更新上次执行时间
    }
  };
}

// 测试
function handleScroll() {
  console.log('滚动位置：', window.scrollY);
}
// 节流处理：每隔1000ms执行一次
const throttleScroll = throttle(handleScroll, 1000);
// 模拟滚动（高频触发）
window.addEventListener('scroll', throttleScroll);