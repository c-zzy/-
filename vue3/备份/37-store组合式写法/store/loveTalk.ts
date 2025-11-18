// 引入defineStore用于创建Store
import {defineStore} from 'pinia'
import axios from 'axios'
import { nanoid } from 'nanoid'

// 选项式写法
// 定义并暴露一个store
// export const useLoveTalkStore = defineStore('loveTalk',{
//   actions:{
//     async getATalk(){
//       // 写法二  写法：连续解构赋值+重命名
//     let {data:{content:{title}}} = await axios.get('http://api.zxki.cn/api/twqh')
//     let obj ={id:nanoid(),title}
//     // 放到数组中    unshift() 数组的一个方法   添加到数组开头   返回值：数组的新长度
//     this.talkList.unshift(obj)
//     }
//   },
//   // 真正存储数据的地方
//   // 状态
//   state(){
//     return{
//       talkList:JSON.parse(localStorage.getItem('talkList') as string) || []
//     }
//   }
// })



import {reactive} from 'vue'
export const useLoveTalkStore = defineStore('talk',()=>{
  // talkList就是state
  const talkList = reactive(
    // 将 JSON 字符串解析为 JavaScript 对象（比如数组或对象）
    // localStorage.getItem 本地存储中获取键为 "talkList" 的数据，返回的是一个字符串或 null
    JSON.parse(localStorage.getItem('talkList') as string) || []
  )
  // getATalk函数相当于action
  async function getATalk(){
    // 写法二  写法：连续解构赋值+重命名
    let {data:{content:{title}}} = await axios.get('http://api.zxki.cn/api/twqh')
    let obj ={id:nanoid(),title}
    // 放到数组中    unshift() 数组的一个方法   添加到数组开头   返回值：数组的新长度
    talkList.unshift(obj)
    }
    return {talkList,getATalk}
})