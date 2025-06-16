// 引入defineStore用于创建Store
import {defineStore} from 'pinia'

// 定义并暴露一个store
export const useLoveTalkStore = defineStore('loveTalk',{
  // 真正存储数据的地方
  // 状态
  state(){
    return{
      talkList:[
        {id:'01',title:'你是我一生中上天最唯美的安排'},
        {id:'02',title:'对你最初的印象，久久难以忘怀'},
        {id:'03',title:'你今天有点怪，哪里怪？怪好看的'},
        {id:'04',title:'草莓、蓝莓、蔓越莓，你想我了没？'},
        {id:'05',title:'心里给你留了一块地，我的死心塌地'}
      ]
    }
  }
})
