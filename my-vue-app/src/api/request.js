// 优化axios   对其进行二次封装
import axios from 'axios'       //网络请求
import { ElMessage } from 'element-plus'     // ElMessage 用于在页面上显示短暂的操作反馈（如成功、错误、警告等提示信息）
import config from '@/config'

const service = axios.create({  //使用自定义创建一个实例
  baseURL:config.baseApi,
})   
// 1.添加请求拦截器
service.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么
  //
    return config;
  }, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error)
  });

  
// 2.添加响应拦截器
service.interceptors.response.use((res) => {
    console.log(res)        //res是一个对象
  const { code, data, msg } = res.data
    if (code === 200) {
      return data
    } else {
      const NETWORK_ERROR = '网络错误...'    //定义一个常量
      ElMessage.error(msg || NETWORK_ERROR)   //短路表达式
      return Promise.reject(msg || NETWORK_ERROR)
    }
  }
);
// 核心方法   request 请求
function request(options) {
  // options.method = options.method || /get/i;     /get/i:get不区分大小写
  options.method = options.method || /get/i;
  // 通过axios的使用 增加关于get请求参数的调整
  if (options.method.toLowerCase() === 'get') {    //get→params    post→data
    options.params = options.data                  //将params赋值为data   这样不管使用get还是post都可以用data
  }
  // 对mock的开关做一个处理
  let isMock = config.mock
  if (typeof options.mock !== "undefined") {
    isMock = options.mock;
  }

  // 针对环境做一个处理
  if (config.env === 'prod') {   //如果是线上环境，不能mock
    // 不能用mock
    service.defaults.baseURL = config.baseApi
  } else {
    service.defaults.baseURL = isMock ? config.mockApi : config.baseApi
  }
  return service(options);
}

// 最后暴露出去
export default request; 