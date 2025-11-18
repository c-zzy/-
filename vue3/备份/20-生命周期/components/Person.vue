<template>
  <div class="person">
     <h2>当前求和为：{{ sum }}</h2>
     <button @click="add">点我sum+1</button>
  </div>
</template>

<script lang="ts" setup name="Person">    //需要添加一个插件
import {onBeforeMount, onBeforeUnmount, onBeforeUpdate, onMounted, onUnmounted, onUpdated, ref} from 'vue'
  // 数据
  let sum = ref(0)
  // 方法
  function add(){
    sum.value += 1
  }
  // 创建  setup(在vue3中直接写)
  console.log('创建')

  // 挂载前 onBeforeMount
  onBeforeMount(()=>{
  console.log('挂载前')
  })

  // 挂载完毕 onMounted
  onMounted(()=>{
  console.log('挂载完毕')
  })

  // 更新前 onBeforeUpdate
  onBeforeUpdate(()=>{
    console.log('更新前')  
  })

  // 更新完毕 onUpdated
  onUpdated(()=>{
    console.log('更新完毕')
  })

  // 卸载前 onBeforeUnmount
  onBeforeUnmount(()=>{
    console.log('卸载前')    
  })

  // 卸载完毕 onUnmounted
  onUnmounted(()=>{
    console.log('卸载完毕')    
  })
</script>

<!-- scoped为局部样式 -->
<style scoped>
  .person{
    background-color: green;
    box-shadow: 0 0 10px;
    border-radius: 10px;
    padding: 20px;
  }
  button{
    margin: 0 10px;
  }
  li{
    font-size: 20px;
  }
</style>