  import { createApp } from 'vue'
  import App from './App.vue'
  // 第一步：引入creatPinia,用于创建pinia
  import {createPinia} from 'pinia'

  
  const app = createApp(App)
  // 第二步：创建pinia
  const pinia = createPinia()
  // 第三步：使用插件
  app.use(pinia) 
  app.mount('#app')