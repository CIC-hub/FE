/**
 * 防抖函数
 * @param {Function} fn - 要防抖的函数
 * @param {Number} delay - 延迟时间（ms）
 * @returns {Function} 防抖后的函数
 */
function debounce(fn, delay) {
  let timer = null; // 闭包保存timer，避免每次调用重置
  // 返回防抖后的函数
  return function(...args) {
    // 每次触发，清除之前的定时器
    if (timer) clearTimeout(timer);
    // 重新设置定时器，延迟执行fn
    timer = setTimeout(() => {
      fn.apply(this, args); // 绑定this，传递参数
    }, delay);
  };
}

// 测试
function search(keyword) {
  console.log('搜索：', keyword);
}
// 防抖处理：输入停止500ms后执行搜索
const debounceSearch = debounce(search, 500);
// 模拟输入（高频触发）
debounceSearch('j');
debounceSearch('ja');
debounceSearch('jav');
debounceSearch('java'); // 仅最后一次触发后500ms执行