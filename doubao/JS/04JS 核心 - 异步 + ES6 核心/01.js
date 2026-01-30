// 模拟异步请求
function requestData(url, callback) {
  setTimeout(() => {
    // 模拟请求成功返回数据
    const data = `数据：${url}`;
    callback(null, data); // 第一个参数传错误，第二个传结果（Node.js规范）
  }, 1000);
}

// 调用：回调函数处理结果
requestData('/api/user', (err, data) => {
  if (err) {
    console.error('请求失败：', err);
    return;
  }
  console.log('请求成功：', data); // 1秒后输出：数据：/api/user
});

