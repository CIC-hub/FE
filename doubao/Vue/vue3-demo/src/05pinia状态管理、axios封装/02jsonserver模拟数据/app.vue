<template>
  <div>
    <h3>商品列表</h3>
    <ul>
      <li v-for="item in goodsList" :key="item.id">
        {{ item.name }} - ¥{{ item.price }}
        <button @click="deleteGoodsById(item.id)">删除</button>
      </li>
    </ul>
    <button @click="addNewGoods">新增商品</button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getGoodsList, addGoods, deleteGoods } from './api/goods.js';

const goodsList = ref([]);

// 加载商品列表
const loadGoodsList = async () => {
  try {
    const data = await getGoodsList();
    goodsList.value = data;
  } catch (error) {
    console.error('加载商品失败：', error);
  }
};

// 新增商品
const addNewGoods = async () => {
  const newGoods = { name: '平板', price: 1999, stock: 80 };
  try {
    await addGoods(newGoods);
    loadGoodsList(); // 新增后刷新列表
  } catch (error) {
    console.error('新增商品失败：', error);
  }
};

// 删除商品
const deleteGoodsById = async (id) => {
  try {
    await deleteGoods(id);
    loadGoodsList(); // 删除后刷新列表
  } catch (error) {
    console.error('删除商品失败：', error);
  }
};

// 页面加载时获取列表
onMounted(() => {
  loadGoodsList();
});
</script>