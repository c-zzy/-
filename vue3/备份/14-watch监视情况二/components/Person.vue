<template>
  <div class="person">
    <h1>情况二:监视【ref】定义的【对象类型】数据</h1>
    <h2>姓名：{{ person.name }}</h2>
    <h2>年龄:{{ person.age }}</h2>
    <button @click="changeName">修改姓名</button>
    <button @click="changeAge">修改年龄</button>
    <button @click="changePerson">修改整个人</button>
</div>
</template>

<!-- setup语法糖  用于配置组合式API  会自动return  且this弱化-->
<script lang="ts" setup name="Person">    //需要添加一个插件
  import {ref,watch} from 'vue'
  // 数据
  let person =ref({
    name:'张三',
    age:18
  })
  // 方法
  function changeName(){
    person.value.name += '~'
  }
  function changeAge(){
    person.value.age += 1
  }
  function changePerson(){
    person.value ={
      name:'李四',
      age:90
    }
  }
  // 情况二:监视【ref】定义的【对象类型】数据，若想要监视对象内部的数据，需要手动开启深度监视 
  watch(person,(newValue,oldValue)=>{           //watch(参数1,(参数2),参数3)
    console.log('person变化了',newValue,oldValue)
  },{deep:true,immediate:true}                 //immediate:true  立即监视
  ) 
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