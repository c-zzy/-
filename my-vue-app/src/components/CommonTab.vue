<template>
  <div class="tabs">
    <el-tag
    v-for="(tag,index) in tags"
    :key="tag.name"
    :closable="tag.name !== 'home'"
    :effect="route.name === tag.name ? 'dark' : 'plain'"
    @click="handleMenu(tag)"
    @close="handleClose(tag,index)"
    >
    {{ tag.label }}
    </el-tag>
  </div>
</template>

<script setup>
import { ref,computed } from 'vue'
import { useRoute,useRouter } from 'vue-router'
import { useAllDataStore } from '@/store'
const store = useAllDataStore()     // 获取一个全局状态存储(useAllDataStore)实例
const tags = computed(()=>store.state.tags)     // 获取状态管理中的tags数组
const route = useRoute()   // 用于获取路由信息  获取当前页面参数等
const router = useRouter()   // 用于操作路由 实现页面跳转

const handleMenu = (tag) => {    // 点击菜单
  router.push(tag.name)      // router是路由实例，push方法用于跳转到指定的路由路径
  store.selectMenu(tag)     // 点击的菜单 若选中菜单不在tag中，则添加选中菜单  反之，则不进行任何的操作    以便后续的高亮处理
}


const handleClose = (tag, index) => {   // 点击关闭标签页
  // 通过pinia管理
  store.undateTags(tag)         // 在状态管理中执行关闭标签页的操作
  // 如果点击的关闭的tag  不是对应的当前页面
  if (tag.name !== route.name) return   // 要关闭的标签页的name和当前路由的name不一致，说明要关闭的不是当前正在显示的标签页，直接返回，不进行后续当前标签页切换的逻辑

  if (index === store.state.tags.length) {         // 若索引最后一个
    //先判断上一个标签是否存在
    if (index - 1 >= 0 && tags.value[index - 1]) {
      //  状态管理库pinia  数据
      store.selectMenu(tags.value[index - 1])       // 选中上一个标签页对应的菜单 以便在界面上高亮显示
      // Router 路由器
      // 路由会跳转到上一个标签页对应的路由名称所指向的页面   实现关闭当前最后一个标签页 且 自动切换到上一个标签页的页面展示
      router.push(tags.value[index - 1].name)
    } else {
      router.push({name:'home'})
    }
  }
}
</script>




<style lang="less" scoped>
.tabs{
  margin:20px 0 0 20px;   // 上20 左0 下0 右20px
}
.el-tag{
  margin-right:10px;
}
</style>