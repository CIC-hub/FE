function debounce(fn, delay, immediate = false) {
  let timer = null;
  return function(...args) {
    if (timer) clearTimeout(timer);
    // 立即执行逻辑
    if (immediate && !timer) {
      fn.apply(this, args);
    }
    // 重置定时器
    timer = setTimeout(() => {
      // 非立即执行：延迟执行
      if (!immediate) {
        fn.apply(this, args);
      }
      timer = null; // 执行后清空timer
    }, delay);
  };
}

// 测试
function test() {
  console.log('立即执行');
}
const debounceTest = debounce(test, 500, true);
debounceTest(); // 立即执行
debounceTest(); // 防抖（500ms内不执行）
