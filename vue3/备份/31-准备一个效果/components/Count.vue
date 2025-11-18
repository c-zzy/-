<template>
  <div class="count">
    <h2>当前求和为：{{ sum }}</h2>
    <!-- 下拉菜单 -->
    <select v-model.number="selectedValue">
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="3">3</option>
    </select>
    <button @click="add">加</button>
    <button @click="minus">减</button>
  </div>
</template>

<script setup lang="ts"  name="Count">  //name用于定义当前组件的名字
  import {ref} from 'vue' // 先引入

  // 定义响应式数据
  let sum = ref(1)  // 当前求和
  let selectedValue =ref(1)   // 用户选择的数字

  // 方法
  function add(){
    sum.value += selectedValue.value
  }
  function minus(){
    sum.value -= selectedValue.value
  }
</script>

<style scoped>
  .count{
    padding: 10px;
    border-radius: 10px;
    box-shadow: 0 0 10px;
    background-color: skyblue;
  }
  select,button{
    margin: 1px 5px;
    height: 25px;
  }
</style>

 