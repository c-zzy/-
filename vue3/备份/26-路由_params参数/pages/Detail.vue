  <template>
    <ul class="news-list">
      <li>编号:{{ params.id }}</li>
      <li>标题:{{ params.title }}</li>
      <li>内容:{{ params.content }}</li>
    </ul>
  </template>

  <script setup lang="ts" name="About">
  import { toRefs } from 'vue'
  // 接收参数
  import {useRoute} from 'vue-router'
  let route = useRoute()
  let {params} = toRefs(route)
  console.log(route.params)   //route为对象  {a=哈哈,b=你好,c=嘿嘿}


  </script>

  <style scoped>
  </style>