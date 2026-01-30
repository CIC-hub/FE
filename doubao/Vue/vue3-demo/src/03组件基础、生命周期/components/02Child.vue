<template>
  <div>
    <!-- 展示本地数据（和 props 初始值一致） -->
    <div>当前计数：{{ localCount }}</div>
    <!-- 点击按钮修改本地数据，并通知父组件 -->
    <button @click="changeCount">点击加1</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 1. 接收父组件传递的 props（只读，不能改）
const props = defineProps(['count'])

// 2. 定义触发父组件的事件（约定事件名，比如 update:count）
const emit = defineEmits(['update:count'])

// 3. 定义子组件自身的响应式数据，初始值赋值为 props.count
// 此时 localCount 是子组件自己的，修改它不会影响父组件
const localCount = ref(props.count)

// 4. 修改本地数据 + 通知父组件更新源数据
function changeCount() {
  // 第一步：修改子组件自己的 localCount（安全，不碰 props）
  localCount.value++;
  
  // 第二步：通过 emit 触发事件，把新值传给父组件
  emit('update:count', localCount.value)
}
</script>