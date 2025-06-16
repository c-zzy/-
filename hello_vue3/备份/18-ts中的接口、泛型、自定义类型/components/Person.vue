<template>
  <div class="person">
   
  </div>
</template>
<!-- setup语法糖  用于配置组合式API  会自动return  且this弱化-->
<script lang="ts" setup name="Person">    //需要添加一个插件
 import {type PersonInter,type Persons} from '@/types'  //PersonInter为对象
  //1.对person进行限制（单人）
  // let person:PersonInter = {id:'asdds1d1',name:'张三',age:69}  
   //对personlist进行限制（多人）   写法一：泛型Array<PersonInter>
  //  写法二：在ts中做一个自定义类型 Person
  let personlist:Persons = [     
    {id:'asdds1d1',name:'张三',age:69},
    {id:'asdds1d2',name:'李四',age:6},
    {id:'asdds1d3',name:'王五',age:9}
  ]
</script>

<!-- scoped为局部样式 -->ts中的接口、泛型、自定义类型
<style scoped>
  .person{
    background-color: green;
    box-shadow: 0 0 10px;
    border-radius: 10px;
    padding: 20px;
  }
  button{
    margin: 0 10px;
  }
  li{
    font-size: 20px;
  }
</style>