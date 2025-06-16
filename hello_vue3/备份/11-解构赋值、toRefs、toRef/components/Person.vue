<template>
  <div class="person">
  <!-- person.name === name -->
  <h2>姓名：{{ person.name }}</h2>    
  <h2>年龄：{{ age }}</h2>
  <button @click="changeName">修改名字</button>
  <button @click="changeAge">修改年龄</button>
</div>
</template>

<!-- setup语法糖  用于配置组合式API  会自动return-->
<script lang="ts" setup name="Person">    //需要添加一个插件
  import {reactive,toRefs,toRef} from 'vue'
  // 数据
  let person = reactive({
    name:'佩奇',
    age:18,
  })
  // 解构赋值
  // let {name,age} = person  //不是响应式的
  let {name,age} = toRefs(person)  //是响应式的  复数
  let nl = toRef(person,'age')   //一个一个取
  console.log(nl)
  
  // 方法
  function changeName(){
   name.value += '~'         //加 .value
   console.log(name.value,person.name)    // name.value === person.name
  }
 function changeAge(){
    age.value += 1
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