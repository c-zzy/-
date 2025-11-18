<template>
  <div class="news">
    <!-- 导航区 -->
    <ul>
      <!-- 遍历数组 -->
       <li v-for="news in newsList" :key="news.id">
        <!-- 第一种写法 -->
        <!-- tip：跳转路由 -->
         <!-- 传参：a为key  哈哈为value  &用来连接多个键值对 -->
        <!-- <RouterLink :to="`/news/detail?id=${news.id}&title=${news.title}&content=${news.content}`">{{ news.title }}</RouterLink> -->

        <!-- 第二种写法 -->
        <RouterLink 
          :to="{
            path:'/news/detail',  //可用name:''   path:''
            query:{              //query参数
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
  import {RouterView} from 'vue-router'

  defineOptions({
  name: 'News'
  })

  const newsList = reactive([
    {id:'asffdtrfay01',title:'很好的抗癌食物',content:'西蓝花'},
    {id:'asffdtrfay02',title:'如何一夜暴富',content:'学IT'},
    {id:'asffdtrfay03',title:'震惊，万万没想到',content:'明天是周一'},
    {id:'asffdtrfay04',title:'好消息！好消息！',content:'快过年了！'}
  ])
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