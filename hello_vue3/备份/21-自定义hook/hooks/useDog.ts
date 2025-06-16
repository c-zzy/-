  import {reactive} from 'vue'
  import axios from 'axios'    //下载并引入axios
  export default function (){     //export default交出去
    // 数据
  let dogList = reactive([
    'https://images.dog.ceo/breeds/pembroke/n02113023_4373.jpg'
])
  //方法
 async function getDog(){
  try{   //拦截器
    let result = await axios.get('https://dog.ceo/api/breed/pembroke/images/random')
    dogList.push(result.data.message)
  }catch(error){
    alert(error)
  }
  }
  // 向外部提供东西
  return{dogList,getDog}
  }
 