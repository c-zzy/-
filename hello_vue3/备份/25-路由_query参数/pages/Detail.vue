  <template>
    <ul class="news-list">
      <li>编号:{{ query.id }}</li>
      <li>标题:{{ query.title }}</li>
      <li>内容:{{ query.content }}</li>
    </ul>
  </template>

  <script setup lang="ts" name="About">
  import {useRoute} from 'vue-router'
  import {toRefs} from 'vue'
  let route = useRoute()
  // console.log('@',route)   //route为对象  {a=哈哈,b=你好,c=嘿嘿}
  let {query} = toRefs(route)    //要用toRef来解构赋值 否则会失去响应式

  
  </script>

  <style scoped>
  </style>