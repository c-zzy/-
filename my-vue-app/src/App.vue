<script setup>

</script>

<template>
  <router-view/>
</template>

<!-- 这个是app的样式，设置全屏展示，防止滚动条的出现 -->
<!-- 注意，style上不要使用scoped -->
<style> 
#app{
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
