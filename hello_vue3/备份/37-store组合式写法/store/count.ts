// 引入defineStore用于创建store
import { defineStore } from 'pinia'

// 定义并暴露一个store
export const useCountStore = defineStore('count', {     // export 分别暴露
  // 第三个修改方式   actions里面放置的是一个一个的方法,用于响应组件中的“动作”
  actions: {
    increment(value: number) {
      console.log('increment被调用了', value)
      // 可以进行一些限制   例
      if (this.sum <= 10) {
        // 修改数据
        this.sum += value
      }
    }
  },
  // 真正存储数据的地方
  // 状态
  state() {
    return {
      sum: 1,
      school: 'shangguige',
      address: '北京'
    }
  },
  getters: {
    bigSum: state => state.sum * 10,   // 写法一  箭头函数
    // 写法二   用到了this  不能用箭头函数
    upperSchool():string {
      return this.school.toUpperCase()    // toUpperCase()  英文字母大写
    }
  }
})