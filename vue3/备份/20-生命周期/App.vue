<template>
  <Person v-if="isShow"/>    
</template>
<script lang="ts" setup name="App">
 import Person from './components/Person.vue'
 import {ref} from 'vue'
 let isShow = ref(true)
</script>
<style>
/* 样式 */
/* 组件样式 */
</style>