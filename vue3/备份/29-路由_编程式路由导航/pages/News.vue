<template>
  <div class="news">
    <!-- 导航区 -->
    <ul>
      <!-- 遍历数组 -->
       <li v-for="news in newsList" :key="news.id">
        <button @click="showNewsDetail(news)">点我</button>
         <RouterLink
          :to="{
            name:'xiang',   //与query不同 name:'' path:'/news/detail'
            params:{       //params参数  只有name:''
              id:news.id,
              title:news.title,
              content:news.content
            }
          }">
          {{ news.title }}
        </RouterLink>
        
       </li>
    </ul>
    <!-- 展示区 -->
     <div class="news-content">
       <RouterView/>
     </div>
  </div>
</template>

<script setup lang="ts">
  import {reactive} from 'vue' 
  import {RouterView,RouterLink,useRouter} from 'vue-router'    //useRouter 控制页面跳转行为


  const newsList = reactive([
    {id:'asffdtrfay01',title:'很好的抗癌食物',content:'西蓝花'},
    {id:'asffdtrfay02',title:'如何一夜暴富',content:'学IT'},
    {id:'asffdtrfay03',title:'震惊，万万没想到',content:'明天是周一'},
    {id:'asffdtrfay04',title:'好消息！好消息！',content:'快过年了！'}
  ])


  const router = useRouter()

  interface NewsInter {    //类型约束
    id:string,
    title:string,
    content:string
  }
  function showNewsDetail(news:NewsInter){
    router.push({     //复杂编程式导航  push === 历史记录
      name:'xiang',   //与query不同  path:'/news/detail'
      params:{       //params参数
         id:news.id,
         title:news.title,
         content:news.content
      }               
    })    //与to写法一样
  }
</script>

<style scoped lang="css">
/* 新闻 */
.news {
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  height: 100%;
}
.news ul {
  margin-top: 30px;
  /* list-style: none; */
  padding-left: 10px;
}
.news li::marker{
  color:#64967E
}
.news li>a {
  font-size: 18px;
  line-height: 40px;
  text-decoration: none;
  color: #64967E;
  text-shadow: 0 0 1px rgb(0, 84, 0);
}
.news-content {
  width: 70%;
  height: 90%;
  border: 1px solid;
  margin-top: 20px;
  border-radius: 10px;
}
</style>