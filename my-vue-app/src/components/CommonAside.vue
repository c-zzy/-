<!-- 自定义组件--左侧 侧边栏 -->
<template>
  <!-- width是动态的 -->
  <el-aside :width="width"> 
    <!-- 1.-->
     <!-- :collapse-transition="false"  菜单折叠过程中不过渡 -->
    <el-menu
      background-color="#545c64"
      text-color="#fff"
      :collapse="isCollapse"
      :collapse-transition="false"
      :default-active="activeMenu"
      >
      <h3 v-show="!isCollapse">通用后台管理</h3>
      <h3 v-show="isCollapse">后台</h3>

      <!--2.没有孩子-->
      <el-menu-item 
       v-for="item in noChildren"
       :index="item.path"
       :key="item.path"
       @click = "handleMenu(item)"
      >
       <!-- icons图标 -->
          <component class="icons" :is="item.icon"></component>
          <span>{{ item.label }}</span>
      </el-menu-item>

      <!-- 3.有孩子 -->
      <el-sub-menu 
        v-for="item in hasChildren"
        :index="item.path"
        :key="item.path"
      >
        <template #title>
          <component class="icons" :is="item.icon"></component>
          <span>{{ item.label }}</span>
        </template>
          <!-- 3.1 -->
        <el-menu-item-group>
          <el-menu-item 
            v-for="(subItem,subIndex) in item.children"
            :index="subItem.path"
            :key="subItem.path"
            @click = handleMenu(subItem)
        >
          <component class="icons" :is="subItem.icon"></component>
          <span>{{ subItem.label }}</span>
          </el-menu-item>
        </el-menu-item-group>
      </el-sub-menu>
    </el-menu>
  </el-aside>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAllDataStore } from '@/store'
import { useRoute,useRouter} from 'vue-router'     //1. 从 vue-router 导入 useRouter

// 侧边栏中内容
const list =ref([
      	{
          path: '/home',
          name: 'home',
          label: '首页',
          icon: 'house',
          url: 'Home'
      	},
        {
            path: '/mall',
            name: 'mall',
            label: '商品管理',
            icon: 'video-play',
            url: 'Mall'
        },
        {
            path: '/user',
            name: 'user',
            label: '用户管理',
            icon: 'user',
            url: 'User'
        },
        {
            path: 'other',
            label: '其他',
            icon: 'location',
            children: [
                {
                    path: '/page1',
                    name: 'page1',
                    label: '发大财',
                    icon: 'setting',
                    url: 'Page1'
                },
                {
                    path: '/page2',
                    name: 'page2',
                    label: '发小财',
                    icon: 'setting',
                    url: 'Page2'
                }
            ]
        }
])
// 暴露
// list.filter() - 对数组 list 进行过滤
// item=>... -  过滤条件
const noChildren = computed(() => list.value.filter(item=>!item.children))   //没有孩子
const hasChildren = computed(() => list.value.filter(item => item.children))   //有孩子
const store = useAllDataStore()    //调用useAllDataStore这个方法
// 通过计算获取isCollapse
const isCollapse = computed(() => store.state.isCollapse)
// width  根据状态动态计算宽度值
const width = computed(() => store.state.isCollapse ? '64px' : '180px')
const router = useRouter()    // 调用 useRouter 钩子获取路由实例
const route = useRoute()
const activeMenu = computed(()=>route.path)    
const handleMenu = (item) => {
  router.push(item.path)        // 跳转到指定路径
  store.selectMenu(item)        
}
</script>




<style lang="less" scoped>
.icons{
  width: 18px;
  height: 18Px;
  margin-right: 5px;
}
.el-menu{
  border-right: none;
  h3{
    line-height: 48px;
    color:#fff;
    text-align: center;
  }
}
.el-aside{
  height: 100%;
  background-color: #545c64;
}
</style>