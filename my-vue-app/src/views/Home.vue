<template>
  <div>
    <!-- 这一行有20列 -->
    <el-row class="home" :gutter="20">   
    <!-- 首页左侧 -->
      <el-col :span="8" style="margin-top: 20px">
        <!-- admin 左上角 -->
        <el-card class="card" shadow="hover">
          <div class="user">
            <img :src="getImageUrl('user')" class="user"/>
            <div class="user-info">
              <p class="user-info-admin">Admin</p>
              <p class="user-info-p">超级管理员</p>
            </div>
          </div>
          <div class="login-info">
            <p>上次登录时间：<span>2003年2月10日</span></p>
            <p>上次登录地点：<span>三明大田</span></p>
          </div>
        </el-card>

        <!-- 表格 左下角  -->
        <!-- shadow="hover"   悬停时显示阴影的效果 -->
        <el-card class="table" shadow="hover">
          <el-table :data="tableData">
            <el-table-column 
            v-for="(val,key) in tableLabel"
            :key="key"
            :prop="key"
            :label="val"
            />
          </el-table>
        </el-card>
      </el-col>

      <!-- 首页右侧 -->
      <el-col :span="16" style="margin-top:20px">
        <div class="num">
          <el-card class="el-card"
            :body-style="{display:'flex',padding:0}"
            v-for="item in countData"
            :key="item.name">

            <!-- 弄一个图标 -->
            <component :is="item.icon" class="icons" :style="{background:item.color}"></component>
            <div class="detail">
              <p class="num">￥{{ item.value }}</p>
              <p class="txt">{{ item.name }}</p>
            </div>
          </el-card>
        </div>

        <!-- 右侧中部的图表 -->
         <el-card class="top-echart">
          <!-- ref就是拿到这个容器  渲染到div -->
          <div ref="echart" style="height:200px;"></div>
         </el-card>

         <div class="graph">
          <el-card>
            <div ref="userEchart" style="height: 200px;"></div>
          </el-card>
          <el-card>
            <div ref="videoEchart" style="height: 200px;"></div>
          </el-card>
         </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, getCurrentInstance, onMounted, reactive } from 'vue'
import * as echarts from 'echarts'   //引入echarts 图标

// import axios from 'axios'   //引入axios

// 获取图片的路径
const getImageUrl = (user) => {
  return new URL(`../assets/images/${user}.png`,import.meta.url).href
}

// 左下角表头
const tableLabel = ref({
    name: "课程",
    todayBuy: "今日购买",
    monthBuy: "本月购买",
    totalBuy: "总购买",
})

// 左下角表格下的死数据
const tableData = ref([    
  // 一开始没数据  就编写了死数据   后面有mock模拟的假数据 所以就可以把这些删了
    // {
    //   name: "Java",
    //   todayBuy: 100,
    //   monthBuy: 200,
    //   totalBuy: 300,
    // },
    // {
    //   name: "Python",
    //   todayBuy: 100,
    //   monthBuy: 200,
    //   totalBuy: 300,
    // }
])

// 右上角的数据统计
const countData = ref([])   

// 右中三个echarts图标展示
const chartData = ref([]) 

//这个是折线图和柱状图 两个图表共用的公共配置
// 折线图
const xOptions = reactive({
      // 图例文字颜色
      textStyle: {
        color: "#333",
      },
      legend: {},
      grid: {
        left: "20%",
      },
      // 提示框
      tooltip: {
        trigger: "axis",
      },
      xAxis: {
        type: "category", // 类目轴
        data: [],
        axisLine: {
          lineStyle: {
            color: "#17b3a3",
          },
        },
        axisLabel: {
          interval: 0,
          color: "#333",
        },
      },
      yAxis: [
        {
          type: "value",
          axisLine: {
            lineStyle: {
              color: "#17b3a3",
            },
          },
        },
      ],
      color: ["#2ec7c9", "#b6a2de", "#5ab1ef", "#ffb980", "#d87a80", "#8d98b3"],
      series: [],
})
// 柱状图
const pieOptions = reactive({
  tooltip: {
    trigger: "item",
  },
  legend: {},
  color: [
    "#0f78f4",
    "#dd536b",
    "#9462e5",
    "#a6a6a6",
    "#e1bb22",
    "#39c362",
    "#3ed1cf",
  ],
  series: []
})

//监听的变量
const observer = ref(null)

// 通过 getCurrentInstance 来获取当前组件实例，以便访问组件实例上的属性和方法。
const { proxy } = getCurrentInstance()  //解构   getCurrentInstance():获取当前组件实例的函数
// console.log("proxy:",proxy.$api.getTableData)    //得到的是api.js中的getTableData()的请求路径和方式

// 左下角表格数据   asnyc、await
const getTableData = async () => {
  try {
    const data = await proxy.$api.getTableData()
    // 异步获取的数据
    tableData.value = data.tableData    // 第一个tableData是死数据  const tableData = ref([])
    // console.log("异步获取的数据1：",data)
  } catch (error) {
    console.error('获取表格数据失败1',error)
  }
}


// 右上角统计数据
const getCountData = async () => {  
  try {
    const data = await proxy.$api.getCountData()
    // 异步获取的数据
    // console.log("需要输出的内容1:",data);
    countData.value = data        
  } catch (error) {
    console.error('获取表格数据失败2',error)
  }
}


// 右侧三个图表
//请求图表数据并渲染的方法
const getChartData = async () => {
    const {orderData,userData,videoData} = await proxy.$api.getChartData()  //解构   $api指的是是api.js
    //对第一个图表的xAxis和series赋值  折线图
    xOptions.xAxis.data = orderData.date  //日期
    xOptions.series = Object.keys(orderData.data[0]).map(val=>({
      name:val,
      data:orderData.data.map(item => item[val]),
      type: "line"
    })
    )
    //one   charts.inite方法初始化ECharts实例，需要传入dom对象
    const OneEcharts = echarts.init(proxy.$refs["echart"])
    //setOption方法应用配置对象
    OneEcharts.setOption(xOptions)
    
	//对第二个图表的xAxis和series赋值   柱状图
  xOptions.xAxis.data = userData.map(item => item.date)
  xOptions.series = [
    {
      name: '新增用户',
      data: userData.map(item => item.new),
      type: 'bar'
    },
    {
      name: '活跃用户',
      data: userData.map(item => item.active),
      type:'bar'
    }
  ]
  // two  charts.inite方法初始化ECharts实例，需要传入dom对象
  const TwoEcharts = echarts.init(proxy.$refs['userEchart'])
  TwoEcharts.setOption(xOptions)
  
    
	//对第三个图表的series赋值   饼状图
    pieOptions.series = [
        {
          data: videoData,
          type: "pie",
        },
      ]
    //three   charts.inite方法初始化ECharts实例，需要传入dom对象
    const ThreeEcharts = echarts.init(proxy.$refs["videoEchart"])
    ThreeEcharts.setOption(pieOptions);


     // 监听页面的变化
     // 写原生JS
    //ResizeObserver 如果监视的容器大小变化，如果改变会执行传递的回调
    observer.value = new ResizeObserver(() => {
        OneEcharts.resize()
        TwoEcharts.resize()
        ThreeEcharts.resize()
    })
    //如果这个容器存在
    if (proxy.$refs["echart"]) {
      //则调用监视器的observe方法，监视这个容器的大小
      observer.value.observe(proxy.$refs["echart"]);
  }
 
}




// 调用一下
onMounted(() => {
  getTableData(),      //调用getTableData
  getCountData(),      //调用getCountData
  getChartData()       
})

// 二次封装axios后（request.js），把这段给删了 // 使用axios
// axios({
//   url: '/api/home/getTableData',   //请求路径
//   method: 'get'                   //请求方法
// }).then(res => {
//   if (res.data.code === 200) {
//     tableData.value =res.data.data.tableData
//   }
//   // mockjs的模拟数据为getTableData()
// })
</script>

<style scoped lang="less"> 
  .home{
    height: 100%;
    overflow: hidden;
    // 左上
    .user{
      display: flex;
      align-items: center;   /* 垂直居中 */
      border-bottom: 1px solid #ccc ;
      margin-bottom: 20px;
        img{
          width: 150px;
          height: 150px;
          border-radius: 50%;
          margin-right: 50px;
        }
        .user-info{
          .user-info-admin{
            font-size: 30px;
          }
          .user-info-p{
            line-height: 30px;
            font-size: 15px;
            color: #999;
          }
        }
    }
    .login-info{
      p{
          line-height: 30px;
          font-size: 14px;
          color: #999;
          span{
            color: #666;
            margin-left: 40px;
          }
      }
    }
    // 左下
    .table{
        margin-top: 20px;
        margin-bottom: 20px;
        el-table-column{
          line-height: 30px;
      }
    }
    // 右上
    .num{
      display: flex;
      flex-wrap: wrap;   /* 允许子元素换行 */
      justify-content: space-between;  //弹性项目会平均分布在行里
      .el-card{
        width: 32%;
        margin-bottom: 20px;
      }
      .icons{
        width: 80px;
        height: 80px;
        font-size: 30px;
        // text-align: center;   //垂直居中
        line-height: 80px;  // 行高
        color: #fff;
      }
      .detail{
        display: flex;    //默认水平方向
        flex-direction: column; //决定了弹性子元素在容器中的排列方向  按垂直方向，从上到下依次排列
        justify-content: center;  //水平居中
        margin-left: 12px;
        .num{
          margin-bottom: 10px;
          font-size: 30px;
        }
        .txt{
          font-size: 14px;
          color: #999;
        }
      }
    }
    // 右下图表
    .graph{
      display: flex;
      justify-content: space-between;     //水平方向  平均分布
      margin-top:20px;
      .el-card{
        width: 48%;
        height: 240px;
      }
    }
  }
</style>