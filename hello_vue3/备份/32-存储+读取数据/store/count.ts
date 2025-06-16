// 引入defineStore用于创建store
import {defineStore} from 'pinia'

// 定义并暴露一个store
export const useCountStore = defineStore('count',{     // export 分别暴露
  // 真正存储数据的地方
  // 状态
  state(){         
    return{
      sum:6
    }
  }     
})