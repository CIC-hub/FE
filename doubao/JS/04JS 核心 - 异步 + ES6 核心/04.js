function requestData(url) {
  // 封装为Promise
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`数据：${url}`);
    //   reject(`rejected:${url}`);
    }, 1000);
  });
}

// 1. Promise.all（并行请求）
const p1 = requestData('/api/user');
const p2 = requestData('/api/goods');
const p3 = requestData('/api/order');

Promise.all([p1, p2, p3])
  .then(([user, goods, order]) => { // 解构结果数组
    console.log('所有请求完成：', user, goods, order);
  })
  .catch((err) => {
    console.error('某个请求失败：', err);
  });

// 2. Promise.race（超时控制）
const request = requestData('/api/data');
const timeout = new Promise((_, reject) => {
  setTimeout(() => {
    reject('请求超时（5秒）');
  }, 5000);
});

Promise.race([request, timeout])
  .then((res) => console.log('请求成功：', res))
  .catch((err) => console.error(err)); // 5秒内请求未完成则输出：请求超时