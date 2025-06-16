<template>
  <div class="person">
    <h2>姓名：{{ name }}</h2>
    <h2>年龄：{{ age }}</h2>
    <hr>
    <h2>测试1:{{ a }}</h2>
    <h2>测试2:{{ c }}</h2>
    <button @click="b">测试</button>
        <!-- 绑定事件 -->
    <!-- @ 是Vue.js 中用于绑定事件的 语法糖 -->
    <button @click="changeName">修改名字</button>
    <button @click="changeAge">修改年龄</button>
    <button @click="showTel">查看联系方式</button>
</div>
</template>

<script lang="ts">
export default{    //name、data()、methods() 为配置项
  name:'Person',
  data() {   //data( )可以读取setup中的数据
    return{
      a:100,
      c:this.name     //一定要加this
    }
  },
  methods:{
    b(){
      console.log('b')
    }
  },
  // setup不能读取data中的数据   如果有重名的 setup优先
  setup(){        //有返回值   不能用this  setup中的this是undefined
    // ① 数据   原来是写在data中的，此时的name、age、tel都不是响应式的数据
    let name = '张三'  //注意此时的name不是响应式的
    let age = 18    
    let tel = 188888888   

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



    // 将数据、方法交出去 模板才能使用    返回一个对象
    // return{name:name,age:age}   返回key，vaule 
    // 或
    return{name,age,changeName,changeAge,showTel}    //对象的属性名与变量名相同，可省略冒号和变量名，直接使用变量名作为属性名。es6
    
    // 返回一个渲染函数
    // return () => '哈哈'     //箭头函数
    
  }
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