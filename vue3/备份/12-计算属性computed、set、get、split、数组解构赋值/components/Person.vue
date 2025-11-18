<template>
  <div class="person">
  姓：<input type="text" v-model="firstName"><br>
  名：<input type="text" v-model="lastName"><br>
  <button @click="changeFullName">将全名改为li-si</button>
  全名：<span>{{fullName}}</span>
</div>
</template>

<!-- setup语法糖  用于配置组合式API  会自动return  且this弱化-->
<script lang="ts" setup name="Person">    //需要添加一个插件
  import { ref,computed } from 'vue'

  let firstName = ref('张')
  let lastName = ref('三')

  //计算属性 只做计算   有缓存机制  是ref所定义的响应式数据  
  // 1. fullName是一个计算属性  只读  不做修改    
  // let fullName = computed(()=>{     //箭头函数          
  //   return firstName.value.slice(0,1).toUpperCase()+firstName.value.slice(1)+'-'+lastName.value     
  // })

  // 2. fullName是一个计算属性 可读可改  get set   
  let fullName = computed({         //计算属性
    get(){   //读
    return firstName.value.slice(0,1).toUpperCase()+firstName.value.slice(1)+'-'+lastName.value     
    },
    set(val){  //改  set必有参数
     const [str1,str2] = val.split('-')     //split将字符串拆分成数组  ['li','si']
     firstName.value = str1
     lastName.value = str2
    }   
  })
  function changeFullName(){
    fullName.value = 'li-si'
  }
</script>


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