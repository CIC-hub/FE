// // src/utils/axios.js
// import axios from 'axios';

// // 1. 创建Axios实例（统一配置）
// const request = axios.create({
//   baseURL: 'http://localhost:3000', // 接口基础路径（配合Mock/后端代理）
//   timeout: 5000, // 请求超时时间
//   headers: {
//     'Content-Type': 'application/json;charset=utf-8' // 默认请求头
//   }
// });

// // 2. 请求拦截器：发送请求前处理（添加token、修改参数等）
// request.interceptors.request.use(
//   (config) => {
//     // 从本地存储获取token，添加到请求头（企业项目必备）
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     // 请求错误预处理
//     console.error('请求拦截器错误：', error);
//     return Promise.reject(error);
//   }
// );

// // 3. 响应拦截器：接收响应后处理（统一错误、格式化数据）
// request.interceptors.response.use(
//     (response) => {
//     // 直接返回响应数据，简化调用
//     return response.data;
//   },
//   (error) => {
//     // 统一处理错误
//     console.error('请求失败：', error.message);
//     return Promise.reject(error);
//   }
//   // (response) => {
//   //   // 只返回响应的data部分（简化组件中使用）
//   //   const res = response.data;
//   //   // 企业项目：统一处理业务错误码（如token过期、权限不足）
//   //   alert(res.data);
//   //   // if (res.code !== 200) {
//   //   //   // 错误提示（可结合Element Plus等UI库的Message组件）
//   //   //   alert(res.msg || '请求失败');
//   //   //   // token过期：跳转到登录页
//   //   //   if (res.code === 401) {
//   //   //     localStorage.removeItem('token');
//   //   //     window.location.href = '/login';
//   //   //   }
//   //   //   return Promise.reject(res);
//   //   // }
//   //   return res;
//   // },
//   // (error) => {
//   //   // 处理网络错误（如超时、404、500）
//   //   console.error('响应拦截器错误：', error);
//   //   let errorMsg = '网络异常，请稍后重试';
//   //   if (error.code === 'ECONNABORTED') {
//   //     errorMsg = '请求超时，请稍后重试';
//   //   } else if (error.response) {
//   //     // 后端返回的错误状态码
//   //     switch (error.response.status) {
//   //       case 404:
//   //         errorMsg = '接口不存在';
//   //         break;
//   //       case 500:
//   //         errorMsg = '服务器内部错误';
//   //         break;
//   //       default:
//   //         errorMsg = error.response.data?.msg || errorMsg;
//   //     }
//   //   }
//   //   alert(errorMsg);
//   //   return Promise.reject(error);
//   // }
// );

// export default request;
// src/utils/request.js
import axios from 'axios';

// 创建axios实例，配置JSON Server的基础地址
const request = axios.create({
  baseURL: 'http://localhost:3000', // JSON Server的地址+端口
  timeout: 5000, // 超时时间
  headers: {
    'Content-Type': 'application/json;charset=utf-8' // 默认请求头
  }
});

// 可选：请求拦截器（比如添加token、处理请求参数）
request.interceptors.request.use(
  (config) => {
    // 模拟添加token（如果JSON Server需要认证）
    // config.headers.Authorization = localStorage.getItem('token') || '';
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 可选：响应拦截器（统一处理响应/错误）
request.interceptors.response.use(
  (response) => {
    // 直接返回响应数据，简化调用
    return response.data;
  },
  (error) => {
    // 统一处理错误
    console.error('请求失败：', error.message);
    return Promise.reject(error);
  }
);

export default request;