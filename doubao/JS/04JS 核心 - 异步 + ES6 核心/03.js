// 改造回调地狱示例：链式调用
function requestData(url) {
  // 封装为Promise
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`数据：${url}`);
    }, 1000);
  });
}

// 链式调用：扁平化代码，解决回调地狱
requestData('/api/user')
  .then((user) => {
    console.log('用户数据：', user);
    return requestData(`/api/order/${user.id}`); // 返回新Promise，继续链式
  })
  .then((order) => {
    console.log('订单数据：', order);
    return requestData(`/api/order/${order.id}/detail`);
  })
  .then((detail) => {
    console.log('订单详情：', detail);
  })
  .catch((err) => { 
    console.error('任意一步失败：', err); // 统一错误处理
  });

console.log('顺序执行完成，等待Promise结果...');