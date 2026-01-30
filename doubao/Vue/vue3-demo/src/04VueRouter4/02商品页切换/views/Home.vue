<!-- src/views/Home.vue（首页/商品列表） -->
<template>
  <div class="home">
    <h2>商品列表</h2>
    <ul class="goods-list">
      <li 
        v-for="goods in goodsList" 
        :key="goods.id"
        @click="toDetail(goods.id)"
        >
        {{ goods.name }} - ¥{{ goods.price }}
      </li>
    </ul>
  </div>
</template>

<script setup>
  import { useRouter } from 'vue-router'; // 组合式API导入router
  import { reactive } from 'vue';

  // 1. 获取路由实例
  const router = useRouter();

  // 2. 商品列表数据
  const goodsList = reactive([
    { id: 1, name: '小米14', price: 4299 },
    { id: 2, name: '华为Mate70', price: 5999 },
    { id: 3, name: 'iPhone16', price: 7999 }
  ]);

  // 3. 编程式导航到详情页（动态传参）
  function toDetail(id) {
    // 方式1：路径传参
    // router.push(`/detail/${id}`);
    // 方式2：命名路由+params传参（更推荐，路径变化时无需修改代码）
    router.push({ name: 'Detail', params: { id } });
  }
</script>

<style scoped>
  .goods-list {
    list-style: none;
    padding: 0;
  }
  .goods-list li {
    padding: 10px;
    border: 1px solid #eee;
    margin: 8px 0;
    border-radius: 4px;
    cursor: pointer;
  }
  .goods-list li:hover {
    background: #f5f5f5;
  }
</style>