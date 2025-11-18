import { defineStore } from "pinia";
import { ref } from 'vue'

// 1. 初始化：调用 initState() 函数，得到初始状态对象 { isCollapse: false }
function initState() {
  return {
    isCollapse: false,
    tags:[
      {
        path: '/home',
        name: 'home',
        label: '首页',
        icon:'home'
      },
    ],
    
    currentMenu:null
  }
}


// 向外暴露    useAllDataStore(全局状态存储)
export const useAllDataStore = defineStore('allData', () => {
  // ref()→state属性     computed()→getters    function()→actions
    // 2. 响应化：使用 ref() 包装这个对象，使其成为响应式数据。
    //    现在 state.value 就是响应式的，state.value.isCollapse 的变化会被追踪。
  const state = ref(initState())
  function selectMenu(val) {     // 选中菜单    
    if (val.name === 'home') {
      state.value.currentMenu = null;       // 如果 val.name === 'home'，就将 state.value.currentMenu 设置为 null
    } else {
      let index = state.value.tags.findIndex((item) => item.name === val.name)    // 查找数组中满足指定条件的第一个元素的索引
      // 确保不重复添加相同的菜单标签
      index === -1 ? state.value.tags.push(val) : ""       // index最小为0 所以-1表没找到   就用push添加进去    ""已存在，就不做操作
    }
  }

  function undateTags(tag) {     // 删除标签
    let index = state.value.tags.findIndex(item => item.name === tag.name)   // 在tags中查找name属性与传入tag的name属性相同的元素  获其索引
    state.value.tags.splice(index,1)     // 将获得到的索引  删除一个
  }
  
  // 3. 暴露：将响应式的 state 返回出去
  //    组件中可以通过 `const store = useAllDataStore()` 然后 `store.state.isCollapse` 来访问和修改它。
  return {
    state,
    selectMenu,
    undateTags,
  }
})