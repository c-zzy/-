<template>
  <div class="person">
  <h2>汽车信息：一辆{{car.brand}}车,价值{{car.price}}万元</h2>
  <button @click="changePrice">修改汽车的价格</button>
  <br>
  <h2>游戏列表：</h2>
  <ul>
    <!-- games为数据源     g（形参）为数据源中的每一个数据   一般简写为：key="g.id"-->
    <li v-for="g in games" v-bind:key="g.id">{{ g.name }}</li>     
  </ul>
  <button @click="changeFirstGame">修改第一个游戏的名字</button>
</div>
</template>


<!-- setup语法糖  用于配置组合式API  会自动return-->
<script lang="ts" setup name="Person">    //需要添加一个插件
// ref也可以创建 对象类型 的响应式数据
// 先引入 
import { ref } from 'vue'
  //数据
  let car = ref({brand:'奔驰',price:100 })    //车  对象  用ref包起来
  let games = ref([    //游戏  数组  用ref包起来
    {id:'aysdytfsatr01',name:'王者荣耀'},
    {id:'aysdytfsatr02',name:'金铲铲'},
    {id:'aysdytfsatr03',name:'CSGO'}
  ])

  // 方法
  function changePrice(){
      car.value.price += 10
    }
  function changeFirstGame(){
    games.value[0].name = '斗地主'    //记得加.value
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