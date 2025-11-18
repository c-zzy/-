<template>
  <div class="home">
    <img src="http://www.atguigu.com/images/index_new/logo.png" alt="">
  </div>
</template>

<script setup lang="ts" name="Home">
  import { onMounted } from 'vue';  //组件挂载
  import {useRouter} from 'vue-router'

  const router = useRouter()
  // 简单的编程式导航
  /*onMounted(()=>{   //挂载作用是在组件挂载（渲染）完成后立即执行某些操作   设置定时器setTimeout()
    setTimeout(()=>{
      // 在此处编写一段代码，让路由实现跳转
      router.push('/news')
    },3000)
  })*/
</script>

<style scoped>
  .home {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
  }
</style>