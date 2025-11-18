import { createApp } from 'vue'
import App from './App.vue'
import "@/assets/less/index.less"    //静态资源
import router from './router'
import ElementPlus from 'element-plus'    //引入element-plus
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { createPinia } from 'pinia'    //引入pinia
import '@/api/mock.js';     // 本地的mock  引入mock.js  随机生成数据，拦截Ajax
// 挂载
import api from '@/api/api.js'     //引入api 



const app = createApp(App)
app.config.globalProperties.$api = api  // api 全局去注册

const pinia = createPinia()     //创建pinia实例
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(pinia)                    //使用pinia
app.use(ElementPlus)              //使用ElementPlus
app.use(router).mount('#app')     //使用并挂载
