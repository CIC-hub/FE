// 模拟接口请求
function request(url) {
  return new Promise((resolve) => {
    const delay = Math.random() * 10000; // 随机延迟0-10秒
    setTimeout(() => {
      resolve(`成功：${url}`);
    }, delay);
  });
}

// 1. 并行请求3个接口
const requests = [
  request('/api/user'),
  request('/api/goods'),
  request('/api/order')
];

// 2. 超时控制（8秒）
const timeout = new Promise((_, reject) => {
  setTimeout(() => {
    reject(new Error('请求超时（8秒）'));
  }, 8000);
});

// 3. Promise.race控制超时，Promise.all并行请求
Promise.race([
  Promise.all(requests),
  timeout
])
  .then(([user, goods, order]) => {
    console.log('所有请求成功：', user, goods, order);
  })
  .catch((err) => {
    console.error(err.message); // 8秒内未完成则输出：请求超时（8秒）
  });