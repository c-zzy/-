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
  // ① 数据   原来是写在data中的，此时的name、age、tel都不是响应式的数据
  let name = '张三'  //注意此时的name不是响应式的
    let age = 18    
    let tel = 188888888  
    let address = '福建三明' 

    // ② 方法  函数
    function changeName(){
      name = 'zhang-san'    //注意这样修改name 页面是没有变化的
      console.log(name)     //name确实是改了 但name不是响应式的
    } 
    function changeAge(){
      age += 1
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