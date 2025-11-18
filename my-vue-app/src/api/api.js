/*
整个项目api的统一管理
*/
import request from "./request";

//    请求首页左侧的表格数据

export default {
  // home组件 左侧表格中数据的获取
  getTableData() {      
    return request({
      // url: '/api/home/getTableData',
      url:"/home/getTableData",
      method:"get",    
    })
  },
  // home组件 右侧统计中数据的获取
  getCountData() {
    return request({
      url:"/home/getCountData",
      method:"get",    
    })
  },
  // home组件  右侧三个图表中数据的获取
  getChartData() {
    return request({
      url:"/home/getChartData",
      method:"get",    
    })
  },
   // user组件  表单中数据的获取
  getUserData(data) {     //在mock.js中将getUserList 修改为  getUserData
    return request({
      url:"/user/getUserData",
      method: "get",    
      data,
    })
  },
  // user组件  用户删除
  deleteUser(data) {     
    return request({
      url:"/user/deleteUser",
      method: "get",    
      data,
    })
  },
  // user组件  用户新增
  addUser(params) {     
    return request({
      url:"/user/addUser",
      method: "post",    
      data:params,
    })
  },
  // user组件  用户编辑
  editUser(params) {     
    return request({
      url:"/user/editUser",
      method: "post",    
      data:params,
    })
  },
  // 菜单的方法
  getMenu(params) {
    return request({
      url: '/permission/getMenu',
      method: 'post',
      data: params
    })
}
}