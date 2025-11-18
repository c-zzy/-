<template>
  <div class="loveTalk">
   <button @click="getLoveTalk">获取一句土味情话</button>
   <ul>
    <li v-for="t in loveTalkStore.talkList" :key="t.id">{{ t.title }}</li>
   </ul>
  </div>
</template>

<script setup lang="ts"  name="LoveTalk">  //name用于定义当前组件的名字
  import axios from 'axios'
  import {nanoid} from 'nanoid'   //nanoid 是一个函数
  import { useLoveTalkStore } from '@/store/loveTalk'


  // 数据
  const loveTalkStore = useLoveTalkStore()
 
  // 拿到state种的数据

  // 方法
  // axios 请求 + async/await   async（用于定义异步函数，默认返回Promise对象） await（等待处理完成并返回结果）  
  async function getLoveTalk(){
    loveTalkStore.getATalk()
  }

</script>

<style scoped>
  .loveTalk{
    padding: 10px;
    border-radius: 10px;
    box-shadow: 0 0 10px;
    background-color: orange;
    height: 300px;
  }
  button{
    margin: 15px 5px;
    height: 50px;
  }
</style>

 