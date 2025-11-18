import Mock from 'mockjs';  //引入mockjs
import homeApi from './mockData/home.js'      //homeApi是自定义的
import userApi from './mockData/user.js'      //引入userApi
import permissionApi from './mockData/permission.js'      //引入userApi

// 参数1：拦截路径（正则表达式），参数2：方法（get/post）,参数3：制造出假数据
/* /get/i:get不区分大小写   /get|post/i:get和post不区分大小写*/
Mock.mock(/\/api\/home\/getTableData/,/get/i,homeApi.getTableData);   //获得表格数据    第一个getTableData与api.js中的相对应 第二个getTableData与home.js中的相对应
Mock.mock(/\/api\/home\/getCountData/, /get/i, homeApi.getCountData);  //获得统计数据
Mock.mock(/\/api\/home\/getChartData/,/get/i,homeApi.getChartData);    //获得图表数据
Mock.mock(/\/api\/user\/getUserData/,/get/i,userApi.getUserList);     //获得用户数据    将getUserList 修改为  getUserData
Mock.mock(/\/api\/user\/deleteUser/,/get/i,userApi.deleteUser);      //获得用户删除数据
Mock.mock(/\/api\/user\/addUser/,/post/i,userApi.createUser);        //获得用户新增数据  第一个addUser与api.js中的相对应 第二个createUser与user.js中的相对应
Mock.mock(/\/api\/user\/editUser/, /post/i, userApi.updateUser);      //获取用户编辑数据
Mock.mock(/\/api\/permission\/getMenu/,/post/i,permissionApi.getMenu);      //获取用户编辑数据
