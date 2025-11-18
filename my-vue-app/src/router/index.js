// ①引入createRouter()  createWebHistory()
import { createRouter, createWebHashHistory } from "vue-router";

// ②创建一个路由器
const routers = createRouter({
  // ③设置路由工作模式
  history: createWebHashHistory(),
  // ④管理路由 并创建一个一个路由规则
  routes: [
    {
      path: '/',
      name: 'main',
      component: () => import('@/views/Main.vue'),
      // 要实现页面刷新后默认显示首页，通常需要在路由配置中设置默认路由（首页路由为默认匹配项）
      // 重定向 redirect   使得页面刷新后默认显示首页 
      redirect: '/home',
      children: [
        // 首页
        {
          path: 'home',
          name: 'home',
          component: () => import('@/views/Home.vue')    // 挂views组件
        },
        // 商品管理
         {
          path: 'mall',
          name: 'mall',
          component: () => import('@/views/Mall.vue')    // 挂views组件
        },
        // 用户管理
        {
          path: 'user',
          name: 'user',
          component: () => import('@/views/User.vue')      // 挂views组件
        }
      ]
    },
    {
      path: '/login',
      name: 'login',
      component:()=> import ('@/views/Login.vue')
    }
   
  ],
});

// ⑤将Router分别暴露出去
export default routers;
