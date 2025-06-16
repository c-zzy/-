<template>
  <div class="person">
     <ul>
      <li v-for="p in list":key="p.id">
        姓名：{{ p.name }}<br>年龄:{{ p.age }}
      </li>
     </ul>
  </div>
</template>

<script lang="ts" setup name="Person">    //需要添加一个插件
import { withDefaults } from 'vue'  //defineProps 有返回值   withDefaults为配置默认
import{type Persons} from '@/types'

  //define~为宏函数不需要引入 也可以用 
  // 接收list  同时将props保存起来
  // defineProps(['list'])
  
  // 接收list + 限制类型
  // defineProps<{list:Persons}>()  //defineProps可以传泛型

  // 接收list + 限制类型(Persons) + 限制必要性(list) +指定默认值(withDefaults)
  withDefaults(defineProps<{list?:Persons}>(),{
    list:()=>[{id:'ausdgyu01',name:'康师傅·特仑苏',age:19}]})
    
  // 接收list，同时将props保存起来
  /*let x = defineProps(['list'])
  console.log(x.list)*/
  
</script>

<!-- scoped为局部样式 -->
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