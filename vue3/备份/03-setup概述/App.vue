<template>
  <!-- html -->
   <!-- 组件结构 -->
    <!-- 在App组件中使用 Person 组件，需要先引入它 -->
     <!-- 根标签 -->
      
    <Person/>    
</template>
<script lang="ts">
//脚本标签  JS或TS

//引入
import Person from './components/Person.vue'

// 默认暴露
export default{
  name:'App',   //组件名
  components:{Person}  //注册组件
}
</script>
<style>
/* 样式 */
/* 组件样式 */
</style>