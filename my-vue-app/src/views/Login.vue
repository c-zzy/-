<template>
<div class="body-login">
  <el-form :model="loginForm" class="login-containier">
    <h1>欢迎登录</h1>
    <el-form-item>
      <el-input type="input" placeholder="请输入账号" v-model="loginForm.username"></el-input>
    </el-form-item>
    <el-form-item>
      <el-input type="password" placeholder="请输入密码" v-model="loginForm.password"></el-input>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="handleLogin">登录</el-button>
    </el-form-item>

  </el-form>
</div>
</template>


<script setup>
import { reactive, getCurrentInstance } from 'vue'
import axios from 'axios'
const loginForm = reactive({
  username: '',
  password:''
})
const { proxy } = getCurrentInstance()
const handleLogin = async () => {
  try {
    const res = await proxy.$api.getMenu(loginForm)
    console.log('登录情况',res.data)
  } catch (e) {
    console.log('登录失败',e)
  }
}
</script>


<style scoped lang="less">
.body-login{
  width: 100%;
  height: 100vh;   /*用100vh确保高度占满整个视口，避免高度不足*/
  background-image:url("../assets/images/background.png");
  background-size: cover;  /*覆盖整个元素，保持比例，可能裁剪边缘*/
  background-position: center;
  background-repeat: no-repeat;  /*禁止图片重复平铺*/
  overflow: hidden;     // 隐藏超出元素边界的内容
}
.login-containier{
    width: 400px;
    background-color: #fff;
    border: 1px solid #eaeaea;
    border-radius: 15px;
    padding: 35px 35px 15px 35px;
    margin:250px auto;
    h1{
      text-align: center;   //水平居中
      margin-bottom: 15px;
      color: #000000;
      font-weight: 500;
    }
    :deep(.el-form-item__content){
      justify-content: center;
    }
   
  }
</style>


