<template>
  <h2 ref="title2">你好</h2>
  <button @click="showLog">点我输出2</button>
  <Person ref="ren"/>    
</template>
<script lang="ts" setup name="App">
 import Person from './components/Person.vue'
 import {ref} from 'vue'
 let title2 = ref()
 function showLog(){
  console.log(title2.value)
 }
</script>
<style>
/* 样式 */
/* 组件样式 */
</style>