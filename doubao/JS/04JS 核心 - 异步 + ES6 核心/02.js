// 创建Promise
const promise = new Promise((resolve, reject) => {
  // 异步操作
  setTimeout(() => {
    const success = true; // 模拟操作结果
    if (success) {
      resolve('操作成功'); // 状态变为fulfilled，传递成功结果
    } else {
      reject('操作失败'); // 状态变为rejected，传递失败原因
    }
  }, 1000);
});

// 消费Promise：then（成功）+ catch（失败）+ finally（无论成败都执行）
promise
  .then((res) => {
    console.log('成功：', res); // 1秒后输出：成功：操作成功
  })
  .catch((err) => {
    console.error('失败：', err);
  })
  .finally(() => {
    console.log('操作完成（无论成败）');
  });
console.log('顺序执行完成，等待Promise结果...');