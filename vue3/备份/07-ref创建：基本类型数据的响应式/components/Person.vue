<template>
  <div class="person">
    <h2>姓名：{{ name }}</h2>
    <h2>年龄：{{ age }}</h2>
    <h2>地址：{{ address }}</h2>
    
        <!-- 绑定事件 -->
    <!-- @ 是Vue.js 中用于绑定事件的 语法糖 -->
    <button @click="changeName">修改名字</button>
    <button @click="changeAge">修改年龄</button>
    <button @click="showTel">查看联系方式</button>
</div>
</template>

<!-- 这个script不能删除  用于配置组件名字的  这里是Person
<script lang="ts">
export default{    //name、data()、methods() 为配置项
  name:'Person'
}
</script> -->

<!-- setup语法糖  用于配置组合式API  会自动return-->
<script lang="ts" setup name="Person">    //需要添加一个插件
  import {ref} from 'vue'      //先引入
  // ① 数据   
    let name = ref('张三')     //响应式： ref()（是函数）
    let age = ref(18)    
    let tel = 188888888  
    let address = '福建三明' 

    // ② 方法  函数
    function changeName(){
      name.value = 'zhang-san'    // name.value 是响应式的
      console.log(name)     
    } 
    function changeAge(){
      age.value += 1             //age.value 是响应式的
    } 
    function showTel(){
      alert(tel)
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
</style>