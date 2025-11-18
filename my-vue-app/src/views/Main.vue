<!-- 结合 ElementUI 的布局容器组件，搭建了包含侧边栏、头部及路由视图的整体页面布局结构 -->
<template>
  <div class="common-layout">
    <!-- el-container是布局容器 -->
    <el-container class="lay-container">
      <!-- 左侧为自定义组件  侧边栏组件 -->
      <common-aside></common-aside>

      <!-- 右侧 -->
      <el-container>
        <!-- 右侧头部 -->
        <el-header class="el-header">
          <common-header></common-header>
        </el-header>
        <!-- 右侧内容 -->
         <common-tab></common-tab>
        <el-main class="right-main">
          <router-view></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>


<script setup>
// 引入自定组件
import CommonAside from '@/components/CommonAside.vue';
import CommonHeader from '@/components/CommonHeader.vue';
import CommonTab from '@/components/CommonTab.vue';
</script>


<!-- less是增强版CSS -->
<style scoped lang="less">
  .common-layout,.lay-container{
    width: 100%;
    height: 100%;
  }
  .el-header{
    background-color: #333;
  }
</style>