// 创建一个路由器 并暴露出去
// 第一步：引入createRouter
import { createRouter, createWebHistory } from 'vue-router'
// 引入一个一个可能要呈现的文件
import Home from '@/pages/Home.vue'
import News from '@/pages/News.vue'
import About from '@/pages/About.vue'
import Detail from '@/pages/Detail.vue'

// 第二步：创建路由器
const router = createRouter({   //传入配置对象
  history: createWebHistory(),   //路由器的工作模式（稍后讲解）
  routes: [  //一个一个的路由规则routes
    {
      name: 'zhuye',
      path: '/home',
      component: Home
    },
    {
      name: 'xinwen',
      path: '/news',
      component: News,
      children: [    //嵌套路由（children）
        {
          name: 'xiang',
          path: 'detail/:id/:title/:content',
          component: Detail,
          // 写法一：将路由收到的所有怕params说参数作为props传给路由组件
          props: true      //parmas参数时使用

          // 写法二：函数写法，可以自己决定将什么作为props给路由组件
          //  props(route){      //route是一个对象
          //   return route.query     //query参数时使用             
          //  }
        }
      ]
    },
    {
      name: 'guanyu',
      path: '/about',
      component: About
    },
    {
      path: '/',
      redirect: '/home'      //路由的重定向
    }
  ]
})
// 将router暴露出去
export default router   //分别暴露