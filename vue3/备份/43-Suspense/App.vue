<template>
  <div class="app">
    <h2>我是app组件</h2>
    <suspense>
      <template v-slot:defaukt>
        <Child/>
      </template>
      <template v-slot:fallback>
        <h2>加载中......</h2>
      </template>
    </suspense>
  </div>
</template>

<script setup lang="ts" name="App">
 import { Suspense } from 'vue';
 import Child from './Child.vue'; 
</script>

<style scoped>
.app{
  background-color: #ddd;
  border-radius: 10px;
  padding: 10px;
  box-shadow: 0 0 10px;
  width: 500px;
  height: 500px;
}
</style>