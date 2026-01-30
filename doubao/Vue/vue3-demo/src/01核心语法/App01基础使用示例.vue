<template>
  <div>
    <!-- ref数据：模板中直接用，无需.value -->
    <p>计数：{{ count }}</p>
    <button @click="addCount">+1</button>

    <!-- reactive数据：直接遍历 -->
    <ul>
      <li v-for="item in list" :key="item.id">
        {{ item.name }}
      </li>
    </ul>
  </div>
</template>

<script setup>
// Vue3 setup语法糖（企业主流写法）
import { ref, reactive } from 'vue';

// 1. ref定义基本类型响应式数据
const count = ref(0);
function addCount() {
  // 脚本中必须用.value修改ref数据
  count.value++;
}

// 2. reactive定义引用类型响应式数据
const list = reactive([
  { id: 1, name: 'Vue3入门' },
  { id: 2, name: '响应式原理' }
]);
</script>