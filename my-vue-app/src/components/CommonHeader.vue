<!-- 自定义组件--左侧 头部 -->
<template>
  <div class="header">
    <!-- 1.头部左侧 -->
    <div class="l-content">
      <!-- ①点一下图标按钮 菜单会折叠 -->
      <el-button size="small" style="margin-right: 20px;" @click="handleCollpase">
        <component class="icons" is="menu"></component>
      </el-button>

      <!-- ②breadcrumb面包屑：显示当前页面的路径，快速返回之前的任意页面-->
      <el-breadcrumb separator="/" class="bread">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <!-- 2.头部右侧 -->
    <div class="r-content">
      <el-dropdown>
        <span class="el-dropdown-link">
         <!-- 应该是一张图片（动态）   单标签包裹-->
          <img :src="getImageUrl('user')" class="user"/>   
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>个人中心</el-dropdown-item>
            <el-dropdown-item>退出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>


<script setup>
import { ref, computed } from 'vue'
import { useAllDataStore } from '@/store'


const getImageUrl = (user) => {
  // 参数1: 相对路径
  // 参数2: import.meta.url 是当前模块的URL，作为基础路径
  return new URL(`../assets/images/${user}.png`,import.meta.url).href
}
const store = useAllDataStore()    //调用useAllDataStore这个方法
// 点击按钮图标
const handleCollpase = ()=>{
  store.state.isCollapse = !store.state.isCollapse
}
</script>


<style scoped lang="less"> 
  .header{
    display:flex;
    justify-content: space-between;  // 水平
    align-items: center;   // 垂直居中
    width: 100%;
    height: 100%;
    background-color: #333;
  }
  // 图标
  .icons{
    width: 20px;
    height: 20px;
  }
  .l-content{
    display: flex;
    align-items: center;  // 垂直居中
  }
  .r-content{
    .user{
      width: 40px;
      height: 40px;
      // 圆角
      border-radius: 100%;
    }
  }
  // 深度选择器 或 样式穿透
  :deep(.bread span ){
    color:#fff !important;
    cursor:pointer !important;    // 指针光标
  }

</style>
