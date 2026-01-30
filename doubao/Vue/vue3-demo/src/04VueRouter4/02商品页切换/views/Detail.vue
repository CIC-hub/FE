<template>
  <div class="detail">
    <button @click="goBack">← 返回首页</button>
    <h2>商品详情（ID：{{ route.params.id }}）</h2>
    <div v-if="goods" class="goods-info">
      <p>名称：{{ goods.name }}</p>
      <p>价格：¥{{ goods.price }}</p>
    </div>
    <div v-else class="loading">加载中...</div>
  </div>
</template>

<script setup>
  import { useRoute , useRouter} from 'vue-router'; // 组合式API导入route
  import { ref, onMounted,watch } from 'vue';

  // 1. 获取当前路由信息
  const route = useRoute();

  // 2. 商品详情数据
  const goods = ref(null);

  // 模拟接口请求（实际项目中替换为真实API）
    const goodsList = [
      { id: 1, name: '小米14', price: 4299 },
      { id: 2, name: '华为Mate70', price: 5999 },
      { id: 3, name: 'iPhone16', price: 7999 }
    ];  
  // 3. 挂载后根据ID获取商品详情
  onMounted(() => {
    // // 模拟接口请求（实际项目中替换为真实API）
    // const goodsList = [
    //   { id: 1, name: '小米14', price: 4299 },
    //   { id: 2, name: '华为Mate70', price: 5999 },
    //   { id: 3, name: 'iPhone16', price: 7999 }
    // ];
    // 根据动态路由参数ID筛选数据
    goods.value = goodsList.find(item => item.id === Number(route.params.id));
  });

  // 4. 返回上一页组合式 API
  const router = useRouter();
  function goBack() {
    router.push('/home');
    // router.go(-1); 同一动态路由页面切换（如从 /detail/1 到 /detail/2），为返回上一页
  }


  // 监听路由参数变化
  watch(() => route.params.id, (newId) => {
    // 重新请求新ID的商品数据
    goods.value = goodsList.find(item => item.id === Number(newId));
  });
    
</script>
<!-- <script>export default {
    //返回上一页选项式 API
  methods: {
    goBack() {
      this.$router.go(-1)
    },
  },
}
</script> -->
<style scoped>
  .detail {
    max-width: 600px;
    margin: 0 auto;
  }
  .goods-info {
    margin-top: 20px;
    padding: 20px;
    border: 1px solid #eee;
    border-radius: 4px;
  }
  .loading {
    color: #999;
    margin-top: 20px;
  }
</style>