
<template>
  <!-- 1. 用户头部 -->
  <div class="user-header">
    <!-- 1.1新增按钮    主按钮 primary 且按钮颜色为蓝色 -->
    <el-button type="primary" @click="handleAdd">+新增</el-button>
   <!--  1.2搜索表单  :inline="true" 表单内的表单项会水平排列   不设置或设为 false（默认值），表单项会垂直堆叠 -->
     <!-- :inline="true 使得输入框与搜索按钮会在同一行    :model="formInline" 绑定表单的数据模型（表单数据会关联到 formInline 对象）-->
    <el-form :inline="true" :model="formInline">
      <!-- label 属性设置标签文本 -->
      <el-form-item label="请输入">    
        <!-- v-model="formInline.keyWord" 实现双向绑定，输入的内容会实时同步到 formInline.keyWord 变量中 -->
        <el-input placeholder="请输入用户名" v-model="formInline.keyWord"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
      </el-form-item>
    </el-form>
  </div>

   <!-- 用户表格 -->
  <div class="table">
    <el-table :data="tableData" style="width: 100%">
      <!-- 通过循环遍历 -->
      <!-- :prop 绑定组件的 prop 属性（和 v-for 无关） -->
      <el-table-column
        v-for="item in tableLabel"
        :key="item.prop"
        :width="item.width ? item.width : 125"   
        :prop="item.prop"   
        :label="item.label" 
      />
      <el-table-column fixed="right" label="操作" min-width="120">
        <!-- 通过插槽scope（作用域插槽）   拿到要删除的数据 -->
        <template #="scope">   
          <!-- (scope.row) 获取当前行的数据 -->
          <el-button size="small" @click="handleEdit(scope.row)">  
            编辑
          </el-button>
          <el-button type="danger" size="small" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页功能的实现 -->
    <el-pagination 
     class="pager"
     background 
     layout="prev, pager, next" 
     size="small"
     :total="config.total"
     @current-change = "handleChange"
    />
  </div>


  <!-- 新增部分 -->
  <el-dialog
    v-model="dialogVisible"
    :title="action == 'add' ? '新增用户' : '编辑用户'"
    width="35%"
    :before-close="handleClose"
  >
    <!--需要注意的是设置了:inline="true"，
		会对el-select的样式造成影响，我们通过给他设置一个class=select-clearn
		在css进行处理-->
    <el-form :inline="true"  :model="formUser" :rules="rules" ref="userForm">
      <el-row>
        <el-col :span="12">
          <el-form-item label="姓名" prop="name">
            <el-input v-model="formUser.name" placeholder="请输入姓名" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="年龄" prop="age">
            <el-input v-model.number="formUser.age" placeholder="请输入年龄" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item class="select-clearn" label="性别" prop="sex">
            <el-select  v-model="formUser.sex" placeholder="请选择">
              <el-option label="男" value="1" />
              <el-option label="女" value="0" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="出生日期" prop="birth">
            <el-date-picker
              v-model="formUser.birth"
              type="date"
              placeholder="请输入"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-form-item
          label="地址"
          prop="addr"
        >
          <el-input v-model="formUser.addr" placeholder="请输入地址" />
        </el-form-item>
      </el-row>
      <el-row style="justify-content: flex-end">
        <el-form-item>
          <el-button type="primary" @click="handleCancel">取消</el-button>
          <el-button type="primary" @click="onSubmit">确定</el-button>
        </el-form-item>
      </el-row>
    </el-form>
  </el-dialog>
          
</template>


<script setup>
import { ref, getCurrentInstance, onMounted, reactive,nextTick } from 'vue'
import {ElMessage,ElMessageBox} from 'element-plus'

const handleDelete = (val) => {       // 删除按钮
  // 删除前做一个提示   proxy.$api
  ElMessageBox.confirm("你确定要删除吗？").then(async () => {
    await proxy.$api.deleteUser({ id: val.id })    // 删除成功
    ElMessage({
      showClose: true,        // 显示带关闭按钮的错误提示
      message: '删除成功',
      type:'success'
    })
    getUserData()    
  })
}

const tableLabel = reactive([
  {
    prop: 'name',
    label:'姓名'
  },
  {
    prop: 'age',
    label:'年龄'
  },
  {
    prop: 'sex',
    label:'性别'
  },
  {
    prop: 'birth',
    label: '出生日期',
    width: 200
  },
  {
    prop: 'addr',
    label: '地址',
    width: 400
  },
])

const tableData = ref([])   // tableData要动态的显示
const { proxy } = getCurrentInstance()
const getUserData = async () => {
  // 获取到api.js中getUserData()的数据
  let data = await proxy.$api.getUserData(config);     // 这整个过程属于异步操作 
  // console.log(data);
  tableData.value = data.list 
  

  /*若性别没有拿到  针对性别做处理        返回一个对象时l,要加一个小括号
  tableData.value = data.list.map(item => ({
    ...item,            // ...item 对象扩展运算符  新对象包含原对象的所有属性
    sexLabel : item.sex === 1 ? '男' : '女'
  }))
  
  */
 //获取数据总条数
  config.total = data.count
}

// 定义表单数据对象
const formInline = reactive({
  keyWord:''     // 存储输入框中的搜索关键词，初始为空
})
const config = reactive({    // 定义请求参数对象
  name: '' ,       // 用于传递给接口的搜索参数
  total: 0,
  page:1         // 初始化当前页面为1
})
const handleSearch = () => {         // 搜索按钮
  // 将输入框中的关键词赋值给请求参数的name属性
  config.name = formInline.keyWord
  getUserData()
}
const handleChange = (page) => {
  config.page = page     // 当前页面发生变化
  getUserData()    //再重新调用用户数据方法
}


// 新增部分
// 新增用户的静态实现
const action = ref('add')
const dialogVisible = ref(false)   // 新增表单   初始值为关闭
const formUser = reactive({
  sex: '1',
  addr:'厦门集美'
})

//表单校验规则
const rules = reactive({
  name: [{required:true, message:"姓名是必填项", trigger:"blur"}],
  age: [
    { required: true, message: "年龄是必填项", trigger: "blur" },
    { type:"number", message:"年龄必须是数字"},
  ],
  sex: [{ required:true, message:"性别是必填项", trigger:'change'}],
  birth: [{required:true, message:"出生日期是必选项"}],
  addr:[{required:true, message:"地址是必填项"}]
})

// 新增表单的×
const handleClose = () => {
  // 要获取表单  重置表单
  dialogVisible.value = false
  proxy.$refs['userForm'].resetFields()    // 且重置新增表单
}

// 点击 取消按钮
const handleCancel = () => {
  dialogVisible.value = false   // 点击 取消   新增表单关闭
  proxy.$refs['userForm'].resetFields()    // 且重置新增表单
}

// 新增用户的动态实现    
const handleAdd = () => {      // 新增按钮
  dialogVisible.value = true    // 点击 +新增   新增表单显现
  action.value = 'add'
}

// 对时间进行格式化的处理
const timeFormat = (time) => {
  var time = new Date(time)
  var year = time.getFullYear()
  var month = time.getMonth() + 1
  var date = time.getDate()
  function add(m) {      // m 为形参
    return m < 10 ? "0"+m : m     // 字符串拼接
  }
  return year + "-" + add(month) + "-" + add(date)    // month、date为实参
}

// 确定前先校验
const onSubmit = () => {
  proxy.$refs['userForm'].validate(async (vaild) => {
    if (vaild) {     
      let res = null
      // 用正则检验生日是否符合YYYY - MM - DD格式
      formUser.birth = /^\d{4}-\d{2}-\d{2}$/.test(formUser.birth) ? formUser.birth : timeFormat(formUser.birth)   
      if (action.value === 'add') {      // 若为'add'  即为新增用户
        // console.log(formUser);
        res = await proxy.$api.addUser(formUser)   // 将formUser异步获取到addUser()中
      } else{
        res = await proxy.$api.editUser(formUser)
      }
      if (res) {   // 若动态渲染成功  
        dialogVisible.value = false      // 则关闭新增表单
        proxy.$refs['userForm'].resetFields()    // 且重置新增表单
        getUserData()                 //  最后再重新获取用户数据
      }
    } else {
      ElMessage({
        showClose: true,      // 显示带关闭按钮的错误提示
        message: "请输入正确的内容！",
        type:'error'
      })
    }
  })
}

const handleEdit = (val) => {       // 编辑按钮
  action.value = 'edit'
  dialogVisible.value = true    // 编辑用户显现
  nextTick(() => {     // nextTick的作用：等待这个异步DOM更新完成后，再执行回调函数，确保获取最新的DOM
    Object.assign(formUser, { ...val })  // 浅拷贝     当编辑用户取消时，该页面的数据会成为新增用户的初始值
  })
}

// 挂载 调用
onMounted(() => {
  getUserData()
})
</script>





<!-- less是增强版CSS -->
<style scoped lang="less">
.user-header{
  display: flex;
  justify-content: space-between;   //使得弹性容器内的子元素水平排列  均匀分布  故新建按钮靠最左，搜索表单靠最右
}
.table{
  position: relative;   // 相对定位
  height: 520px;
  .el-table{
    height: 500px;
  }
  .pager{
    position: absolute;
    right: 10px;
    bottom: 30px;
  }
}
.select-clearn{
  display:flex;  // 弹性
}
</style>