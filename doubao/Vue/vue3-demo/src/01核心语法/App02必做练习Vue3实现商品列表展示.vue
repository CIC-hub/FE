<!-- 1. 定义商品数组数据（包含 id、name、price、isActive）；
2. 用v-for渲染商品列表；
3. 用v-if控制 “无数据” 提示的显示（数组为空时显示）；
4. 用v-on实现点击商品高亮（修改 isActive 状态）；
5. 用v-bind绑定高亮样式。 -->


<template>
  <div class="goods-container">
    <h2>商品列表</h2>
    <!-- 无数据提示 -->
    <div v-if="goods.length === 0" class="empty-tip">
      暂无商品数据
    </div>
    <!-- 商品列表 -->
    <ul class="goods-list" v-else>
      <li 
        v-for="item in goods" 
        :key="item.id"
        :class="{ active: item.isActive }"
        @click="toggleActive(item.id)"
      >
        <span class="goods-name">{{ item.name }}</span>
        <span class="goods-price">¥{{ item.price }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { reactive } from 'vue';

// 定义响应式商品数据
const goods = reactive([
  { id: 1, name: '小米14', price: 4299, isActive: false },
  { id: 2, name: '华为Mate70', price: 5999, isActive: false },
  { id: 3, name: 'iPhone16', price: 7999, isActive: false }
]);

// 点击商品切换高亮状态
function toggleActive(id) {
  // 找到对应商品，修改isActive
  const targetGoods = goods.find(item => item.id === id);
  if (targetGoods) {
    targetGoods.isActive = !targetGoods.isActive;
  }
}
</script>

<style scoped>
.goods-container {
  max-width: 600px;
  margin: 20px auto;
  padding: 0 15px;
}
.empty-tip {
  color: #999;
  text-align: center;
  padding: 20px;
}
.goods-list {
  list-style: none;
  padding: 0;
}
.goods-list li {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  border: 1px solid #eee;
  margin-bottom: 8px;
  border-radius: 4px;
  cursor: pointer;
}
.goods-list li.active {
  background-color: #f5f9ff;
  border-color: #1890ff;
}
.goods-price {
  color: #f44336;
  font-weight: bold;
}
</style>