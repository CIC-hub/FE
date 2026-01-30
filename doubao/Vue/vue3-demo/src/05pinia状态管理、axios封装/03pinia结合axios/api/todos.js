// src/api/todos.js
import request from '../utils/request.js';
// json-server --watch mock/db.json --port 3000
// 1. 获取商品列表（GET请求）
export const getTodosList = () => {
  // 对应JSON Server的http://localhost:3000/todos
  return request.get('/todos');
};

// 2. 获取单个商品详情（GET请求，动态参数）
export const getTodosDetail = (id) => {
  // 对应JSON Server的http://localhost:3000/todos/1
  return request.get(`/todos/${id}`);
};

// 3. 新增商品（POST请求）
export const addTodos = (todosData) => {
  // 对应JSON Server的POST http://localhost:3000/todos
  return request.post('/todos', todosData);
};

// 4. 修改商品（PUT请求）
export const updateTodos = (id, todosData) => {
  // 对应JSON Server的PUT http://localhost:3000/todos/1
  return request.put(`/todos/${id}`, todosData);
};

// 5. 删除商品（DELETE请求）
export const deleteTodos = (id) => {
  // 对应JSON Server的DELETE http://localhost:3000/todos/1
  return request.delete(`/todos/${id}`);
};