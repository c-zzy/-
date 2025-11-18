<template>
  <div class="count">
    <h2>当前求和为：{{ sum }} <br> 放大十倍后：{{ bigSum }}</h2>
    <h3>欢迎来到：{{ school }} <br>坐落于：{{ address }} <br>大写:{{ upperSchool }}</h3>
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

<script setup lang="ts"  name="Count">  // name用于定义当前组件的名字
  import {ref,toRefs} from 'vue' // 先引入
  // 引入storeToRefs 
  import { storeToRefs } from 'pinia'
  // 引入useCountStore
  import {useCountStore} from '@/store/count'   
  // 使用useCountStore,得到一个专门保存count相关的store
  const  countStore = useCountStore()
  // storeToRefs只会关注store中的数据，不会对方法进行ref包裹
  const {sum,school,address,bigSum,upperSchool} = storeToRefs(countStore)   //解构赋值 需要用到storeToRefs  否则会失去响应式

  // 数据
  // 定义响应式数据
  let selectedValue =ref(1)   // 用户选择的数字

  // 方法
  function add(){
    countStore.increment(selectedValue.value)
  }
  function minus(){
    countStore.sum -= selectedValue.value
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

 