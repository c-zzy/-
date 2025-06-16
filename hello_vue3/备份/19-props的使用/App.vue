<template>
  <!-- <h2 a="1+1" :b="1+1" c="x" :d="x" ref="quw"></h2> 冒号是读取的意思 -->
  <Person a="哈哈" :list="personList"/>    
</template>
<script lang="ts" setup name="App">
 import Person from './components/Person.vue'
 import {reactive} from 'vue'
 import {type Persons} from '@/types'

 let x = 9

 let personList = reactive<Persons>([   //reactive 直接传泛型
  {id:'asudfysafd01',name:'张三',age:18},
  {id:'asudfysafd02',name:'李四',age:22},
  {id:'asudfysafd03',name:'王五',age:25}
 ])
</script>
<style>
/* 样式 */
/* 组件样式 */
</style>