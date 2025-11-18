<template>
  <div class="loveTalk">
   <button @click="getLoveTalk">获取一句土味情话</button>
   <ul>
    <li v-for="t in talkList" :key="t.id">{{ t.title }}</li>
   </ul>
  </div>
</template>

<script setup lang="ts"  name="LoveTalk">  //name用于定义当前组件的名字
  import {reactive} from 'vue'
  import axios from 'axios'
  import {nanoid} from 'nanoid'   //nanoid 是一个函数
  // 数据
  const talkList = reactive([
    {id:'01',title:'你是我一生中上天最唯美的安排'},
    {id:'02',title:'对你最初的印象，久久难以忘怀'},
    {id:'03',title:'你今天有点怪，哪里怪？怪好看的'},
    {id:'04',title:'草莓、蓝莓、蔓越莓，你想我了没？'},
    {id:'05',title:'心里给你留了一块地，我的死心塌地'}
  ])
  // 方法
  // axios 请求 + async/await   async（用于定义异步函数，默认返回Promise对象） await（等待处理完成并返回结果）  
  async function getLoveTalk(){
    // 写法一
    // 	axios.get 向后端请求数据
    // let result = await axios.get('http://api.zxki.cn/api/twqh')
    // // 把请求回来的字符串 包装成一个对象
    // let obj ={id:nanoid(),title:result.data.content}

    // 写法二  写法：连续解构赋值+重命名
    let {data:{content:{title}}} = await axios.get('http://api.zxki.cn/api/twqh')
    let obj ={id:nanoid(),title}
    // 放到数组中    unshift() 数组的一个方法   添加到数组开头   返回值：数组的新长度
    talkList.unshift()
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

 