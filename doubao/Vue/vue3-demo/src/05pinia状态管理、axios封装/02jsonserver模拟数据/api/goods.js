// src/api/goods.js
import request from '../utils/request.js';
// json-server --watch mock/db.json --port 3000
// 1. 获取商品列表（GET请求）
export const getGoodsList = () => {
  // 对应JSON Server的http://localhost:3000/goods
  return request.get('/goods');
};

// 2. 获取单个商品详情（GET请求，动态参数）
export const getGoodsDetail = (id) => {
  // 对应JSON Server的http://localhost:3000/goods/1
  return request.get(`/goods/${id}`);
};

// 3. 新增商品（POST请求）
export const addGoods = (goodsData) => {
  // 对应JSON Server的POST http://localhost:3000/goods
  return request.post('/goods', goodsData);
};

// 4. 修改商品（PUT请求）
export const updateGoods = (id, goodsData) => {
  // 对应JSON Server的PUT http://localhost:3000/goods/1
  return request.put(`/goods/${id}`, goodsData);
};

// 5. 删除商品（DELETE请求）
export const deleteGoods = (id) => {
  // 对应JSON Server的DELETE http://localhost:3000/goods/1
  return request.delete(`/goods/${id}`);
};