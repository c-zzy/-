<template>
  <div class="person">
    <h1> 情况三:监视【reactive】定义的【对象类型】数据,且默认开启了深度监视 
</h1>
    <h2>姓名：{{ person.name }}</h2>
    <h2>年龄:{{ person.age }}</h2>
    <button @click="changeName">修改姓名</button>
    <button @click="changeAge">修改年龄</button>
    <button @click="changePerson">修改整个人</button>
</div>
</template>

<!-- setup语法糖  用于配置组合式API  会自动return  且this弱化-->
<script lang="ts" setup name="Person">    //需要添加一个插件
  import {reactive,watch} from 'vue'
  // 数据
  let person =reactive({
    name:'张三',
    age:18
  })
  // 方法
  function changeName(){
    person.name += '~'
  }
  function changeAge(){
    person.age += 1
  }
  function changePerson(){
    Object.assign(person ,{name:'李四',age:90})     //用Object.assign来修改整个对象中的值 
  }
  // 情况三:监视【reactive】定义的【对象类型】数据，且默认开启了深度监视   地址值没有变 所以newValue与oldValue相同
  watch(person,(newValue,oldValue)=>{
    console.log('person变化了',newValue,oldValue)
  })              //reactive中的深度监视是关不掉的（deep:false）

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