<template>
  <button @click="isShow = true">展示弹窗</button>
  <!-- teleport(传送门) -->
 <teleport to="body">
  <div class="modal" v-show="isShow">
    <h2>弹窗的标题</h2>
    <p>弹窗的内容</p>
    <button @click="isShow = false">关闭弹窗</button>
  </div>
 </teleport>
</template>

<script setup lang="ts" name="Modal">
  import { ref } from 'vue'

  let isShow = ref(false)
</script>

<style scoped>
.modal{
  width: 200px;
  height: 150px;
  background-color: skyblue;
  border-radius: 10px;
  padding: 5px;
  box-shadow: 0 0 5px;
  text-align: left;
  position: fixed;
  left: 50%;
  top: 20px;
  margin-left: -100px;
}
</style>