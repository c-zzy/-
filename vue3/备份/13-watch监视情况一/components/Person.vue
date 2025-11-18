<template>
  <div class="person">
    <h1>情况一:监视【ref】定义的【基本类型】数据</h1>
  <h2>当前求和为：{{ sum }}</h2>
  <button @click="changeSum">点我sum+1</button>
</div>
</template>

<!-- setup语法糖  用于配置组合式API  会自动return  且this弱化-->
<script lang="ts" setup name="Person">    //需要添加一个插件
  import {ref,watch} from 'vue'
  // 数据
  let sum = ref(0)         //sum为数据
  // 方法
  function changeSum(){
    sum.value += 1         //sum.value为数据属性
  }
  //情况一:监视【ref】定义的【基本类型】数据
  // watch(监视谁，回调函数)
  const stopWatch = watch(sum,(newValue,oldValue) =>{   //ref所定义数据 sum不用写value
    console.log('sum变化了',newValue,oldValue)
    if(newValue >= 10){
      stopWatch()              // 停止监视
    }
  })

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