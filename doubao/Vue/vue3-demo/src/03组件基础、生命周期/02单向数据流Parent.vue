<template>
  <div>
    <h3>父组件源数据：{{ parentCount }}</h3>
    <!-- 1. 把父组件数据传给子组件 props -->
    <!-- 2. 监听子组件的 update:count 事件，接收新值并修改源数据 -->
    <!-- $event 就是子组件 emit 传递的第二个参数（localCount.value） -->
    <Child :count="parentCount" @update:count="parentCount = $event" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Child from './/components/02Child.vue'

// 父组件的源数据（唯一数据源）
const parentCount = ref(0)
</script>