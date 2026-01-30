<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 页头名 </span>
    </template>
    <template #title>
        <span> 返回 </span>
    </template>
  </el-page-header>
</template>

<script lang="ts" setup>
  const goBack = () => {
    console.log('go back')
  }
</script>

<style scoped>
.text-large.font-600.mr-3{
    color: red;
}
</style>