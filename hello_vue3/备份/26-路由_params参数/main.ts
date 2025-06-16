  // 引入createApp 用于创建应用
  import { createApp } from 'vue'
  // 引入App根组件
  import App from './App.vue'
  // 1.先引入路由器
  import router from './router'

  // 相当于createApp(App).mount('#app')
  // 创建一个应用
  const app = createApp(App)
  // 2.  再使用路由器
  app.use(router)
  // 挂载整个应用到app容器中
  app.mount('#app')