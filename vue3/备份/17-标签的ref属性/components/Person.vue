<template>
  <div class="person">
   <h1>中国</h1>
   <h2 ref="title2">北京</h2>
   <h3>尚硅谷</h3>
   <button @click="showLog">点我输出h2这个元素</button>
  </div>
</template>
<!-- setup语法糖  用于配置组合式API  会自动return  且this弱化-->
<script lang="ts" setup name="Person">    //需要添加一个插件
 import {ref,defineExpose} from 'vue'
//创建一个title2，用于存储ref标记的内容  ref写在html标签中
let title2 = ref()  
let a = ref()
let b = ref()
 function showLog(){
   console.log(title2.value)}
 defineExpose({a,b})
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