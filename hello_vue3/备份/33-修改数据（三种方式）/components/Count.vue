<template>
  <div class="count">
    <h2>当前求和为：{{ countStore.sum }}</h2>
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
  //引入useCountStore
  import {useCountStore} from '@/store/count'   
  // 使用useCountStore,得到一个专门保存count相关的store
  const  countStore = useCountStore()


  // 数据
  // 定义响应式数据
  let selectedValue =ref(1)   // 用户选择的数字

  // 方法
  function add(){
    // 第一种修改方式  少量修改
    // countStore.sum += selectedValue.value

    // 第二种修改方式  $patch 批量修改   
    // countStore.$patch({
    //   sum:888,
    //   school:'尚硅谷+',
    //   address:'北京+'
    // }) 

    // 第三种修改方式  比较麻烦  actions  
    countStore.increment(selectedValue.value)

  }
  function minus(){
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

 