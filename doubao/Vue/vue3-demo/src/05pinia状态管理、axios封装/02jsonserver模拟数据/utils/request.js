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
