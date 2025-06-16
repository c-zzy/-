<template>
  <div class="person">
  <h2>汽车信息：一辆{{car.brand}}车,价值{{car.price}}万元</h2>
  <button @click="changeCar">修改汽车</button>
  <button @click="changeBrand">修改汽车的品牌</button>
  <button @click="changePrice">修改汽车的价格</button>
  <hr>
  <h2>当前求和为：{{ sum }}</h2>
  <button @click="changeSum">点我sum加一</button>
</div>
</template>


<!-- setup语法糖  用于配置组合式API  会自动return-->
<script lang="ts" setup name="Person">    //需要添加一个插件
// ref也可以创建 对象类型 的响应式数据
// 先引入 
import { ref,reactive } from 'vue'
  //数据
  let car = reactive({brand:'奔驰',price:100 })    //被覆盖了
  let sum = ref(0)
  // 方法
  function changeCar(){
    // car = {brand:'奥拓',price:12}  //页面不更新
    // car = reactive({brand:'奥拓',price:12})  //页面还是不更新

    // 页面可以更新
    Object.assign(car,{brand:'奥拓',price:12})   //Object.assign()静态方法 用于对象拷贝
    console.log(car)
    
  }
  function changeBrand(){
      car.brand = '奥拓'
    }  
  function changePrice(){
      car.price += 10
    }
  function changeSum(){
   sum.value += 1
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