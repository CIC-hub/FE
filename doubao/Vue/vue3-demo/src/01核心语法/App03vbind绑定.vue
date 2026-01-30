<template>
  <!-- :class="{ active: isActive }" 核心逻辑：
       - isActive 是 Vue 中的响应式数据（布尔值）
       - 当 isActive = true 时，元素会有 active 类；false 则没有
  -->
  <div :class="{ active1: isActive, danger: isError1 }">动态类名</div>
  <button @click="toggleActive">切换active类</button>
  <button @click="toggleError">切换danger类</button>

</template>

<script setup>
import { ref } from 'vue'
// 响应式数据，控制类名是否生效
const isActive = ref(true)
const isError1 = ref(false)

// 切换 isActive 的值
const toggleActive = () => {
  isActive.value = !isActive.value
}
// 切换 isError 的值
const toggleError = () => {
  isError1.value = !isError1.value
}
</script>

<style>
.active1 { background: skyblue; }
.danger { color: red; }
</style>