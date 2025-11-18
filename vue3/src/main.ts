import { createApp } from 'vue'
import App from './App.vue'
import Hello from './Hello.vue'

// 创建应用
const app = createApp(App)

// 全局组件
app.component('Hello',Hello)
// 实在不行才能用这个
app.config.globalProperties.x = 99

declare module 'vue'{
  interface ComponentCustomPropertise{
    x:number
  }
}

// 挂载应用
app.mount('#app')