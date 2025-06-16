<template>
  <div class="app">
    <!-- 头部 -->
     <Header></Header>
    <!-- 导航区 -->
     <div class="navigate">
      <!-- active-class被激活的类名 -->
      <RouterLink replace to="/home" active-class="xiaozhupeiqi">首页</RouterLink>
      <RouterLink replace to="/news" active-class="xiaozhupeiqi">新闻</RouterLink>
      <RouterLink replace :to="{path:'/about'}" active-class="xiaozhupeiqi">关于</RouterLink>
     </div>
    <!-- 展示区 -->
     <div class="main-content">
      <RouterView></RouterView>   
     </div>
  </div>
</template>
<script lang="ts" setup name="App">
 import { RouterView,RouterLink } from 'vue-router';    //RouterView要引入
 import Header from './components/Header.vue'
</script>
<style>
/* App */
  
  .navigate {
    display: flex;
    justify-content: space-around;
    margin: 0 100px;
  }
  .navigate a {
    display: block;
    text-align: center;
    width: 90px;
    height: 40px;
    line-height: 40px;
    border-radius: 10px;
    background-color: gray;
    text-decoration: none;
    color: white;
    font-size: 18px;
    letter-spacing: 5px;
  }
  .navigate a.xiaozhupeiqi {
    background-color: #64967E;
    color: #ffc268;
    font-weight: 900;
    text-shadow: 0 0 1px black;
    font-family: 微软雅黑;
  }
  .main-content {
    margin: 0 auto;
    margin-top: 30px;
    border-radius: 10px;
    width: 90%;
    height: 400px;
    border: 1px solid;
  }
</style>