<template>
  <div class="person">
    <h2>姓名：{{ name }}</h2>
    <h2>年龄：{{ age }}</h2>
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
  data(){
    return{
      name:'张三',
      age:18,
      tel:'18888888'
    }
  },
  methods:{
    // 修改姓名
    changeName(){
      this.name = 'zhang-san'
    },
    // 修改年龄
    changeAge(){
      this.age += 1
    },
    // 展示联系方式
    showTel(){
      alert(this.tel)
    }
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