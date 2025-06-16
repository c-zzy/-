<template>
  <div class="loveTalk">
   <button @click="getLoveTalk">获取一句土味情话</button>
   <ul>
    <li v-for="t in talkList" :key="t.id">{{ t.title }}</li>
   </ul>
  </div>
</template>

<script setup lang="ts"  name="LoveTalk">  //name用于定义当前组件的名字
  import {storeToRefs} from 'pinia' 
  import axios from 'axios'
  import {nanoid} from 'nanoid'   //nanoid 是一个函数
  import { useLoveTalkStore } from '@/store/loveTalk'


  // 数据
  const loveTalkStore = useLoveTalkStore()
  const {talkList} = storeToRefs(loveTalkStore)   //解构赋值 需要用到storeToRefs  否则会失去响应式
  loveTalkStore.$subscribe((mutate,state)=>{    // mutate本次修改信息   state真正的数据
    console.log('loveTalkStore里面保存的数据发生了变化',mutate,state)
    
  })
  // 拿到state种的数据

  // 方法
  // axios 请求 + async/await   async（用于定义异步函数，默认返回Promise对象） await（等待处理完成并返回结果）  
  async function getLoveTalk(){
    loveTalkStore.getATalk()
  }talkList:JSON.parse(localStorage.getItem('talkList') as string) || []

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

 