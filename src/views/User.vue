<script setup>
import { ref, getCurrentInstance, onMounted, reactive, nextTick } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
const {proxy} = getCurrentInstance()
const tableData = ref([])
const formInline = reactive({
  keyWord:''
})
const tableLabel = reactive([
  {
    prop:'name',
    label:'姓名'
  },
  {
    prop:'age',
    label:'年龄'
  },
  {
    prop:'sexLabel',
    label:'性别'
  },
  {
    prop:'birth',
    label:'出生日期',
    width:150
  },
  {
    prop:'addr',
    label:'地址',
    width:450
  },
])
const config = reactive({
  name:'',
  total:0,
  page:1
})
const getUserData = async() => {
    const data = await proxy.$api.getUserData(config)
    tableData.value = data.list.map(item=>({
      ...item,
      sexLabel : item.sex === 1 ? '女' : '男'
    }))
    config.total = data.count
}
const handleSearch = () => {
  config.name = formInline.keyWord
  getUserData()
}
const handleChange = (page) =>{
  config.page = page
  getUserData()
}
const handleDelete = (val) => {
  ElMessageBox.confirm('你确定要删除吗？',
      {confirmButtonText: '确认删除',
      cancelButtonText: '取消',}).then(async() =>{
    await proxy.$api.deleteUser({id:val.id})
    ElMessage.success('删除成功')
    getUserData()
  })

}
const action = ref('add')
const dialogVisible = ref(false)
const formUser = reactive({
  sex:'1'
})
const rules = reactive({
  name:[{ required: true, message: '请输入用户名', trigger:"blur"}],
  age:[{ required: true, message: '请输入年龄', trigger:"blur"},
    {type:'number', message: '请输入数字'}
  ],
  sex:[{ required: true, message: '请选择性别', trigger:"blur"}],
  birth:[{ required: true, message: '请选择出生日期', trigger:"blur"}],
  addr:[{ required: true, message: '请输入地址', trigger:"blur"}],
})
const handleClose = () => {
  dialogVisible.value = false
  proxy.$refs['userForm'].resetFields()
}
const handleAdd = () => {
  dialogVisible.value = true
  action.value = 'add'
}
const timeFormat = (time) => {
  var time = new Date(time)
  var year = time.getFullYear()
  var month = time.getMonth() + 1
  var day = time.getDate()
  function add(m) {
    return m < 10 ? '0' + m : m
  }
  return year + '-' + add(month) + '-' + add(day)
}
const onSubmit = () => {
  proxy.$refs['userForm'].validate(async (valid)=>{
    if(valid){
      let res = null;
      formUser.birth = /^\d{4}-\d{2}-\d{2}$/.test(formUser.birth) ? formUser.birth : timeFormat(formUser.birth)
      if(action.value === 'add'){
        res = await proxy.$api.createUser(formUser)
      }else{
        res = await proxy.$api.updateUser(formUser)
      }
      if(res){
        dialogVisible.value = false
        proxy.$refs['userForm'].resetFields()
        getUserData()
      }
    }else{
      ElMessage.error('请检查输入项')
    }
  })
}
const handleUpdate = (val) => {
  dialogVisible.value = true
  action.value = 'edit'
  nextTick(()=>{
    Object.assign(formUser,{...val,sex:''+val.sex})
  })
}
onMounted(()=>{
  getUserData()
})
</script>

<template>
    <div class="user-header">
        <el-button type="primary" @click="handleAdd">新增</el-button>
        <el-form :inline="true" :model="formInline">
            <el-form-item label="请输入">
                <el-input placeholder="请输入用户名" v-model="formInline.keyWord" clearable></el-input>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="handleSearch">搜索</el-button>
            </el-form-item>
        </el-form>
    </div>
    <div class="table">
      <el-table :data="tableData" style="width: 100%;">
        <el-table-column 
        v-for="item in tableLabel"
        :key="item.prop"
        :width="item.width ? item.width : 80"
        :prop="item.prop"
        :label="item.label"
        />
        <el-table-column fixed="right" label="操作" min-width="120">
        <template #="scope">
            <el-button type="primary" size="small" @click="handleUpdate(scope.row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(scope.row)">删除</el-button>
        </template>
        </el-table-column>
      </el-table>
      <el-pagination 
        class="pager"
        background 
        layout="prev, pager, next" 
        :total="config.total" 
        size="meduim"
        @current-change="handleChange"
        />
    </div>
    <!--el-dialog是一个弹出窗，在里面我们可以新增或编辑用户-->
    <!--v-model是否显示，handleClose关闭触发的方法，title显示的标题-->
    <el-dialog
      v-model="dialogVisible"
      :before-close="handleClose"
      :title="action=='add'?'新增用户':'编辑用户'"
      width="50%">
    <!--ref是获取组件实例的关键-->
      <el-form
        :model="formUser"
        label-width="60px"
        ref="userForm"
        :rules="rules"
        :inline="true">
        <el-row>
          <el-col :span="12">
                <!--el-form-item上必须要有一个prop其中的值就是内部表单的v-model绑定的属性，比如formUser.name，那这个prop的值就是name-->
            <el-form-item label="姓名" prop="name">
              <el-input placeholder="请输入姓名" v-model="formUser.name" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="年龄" prop="age">
              <el-input placeholder="请输入年龄" v-model.number="formUser.age" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="性别" prop="sex" class="select-clean">
              <el-select  v-model="formUser.sex" placeholder="请选择" size="large">
                <el-option label="女" value="1" />
                <el-option label="男" value="0" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="时间" prop="birth">
              <el-date-picker
                v-model="formUser.birth"
                type="date"
                placeholder="请选择"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-form-item label="地址" prop="addr">
            <el-input placeholder="请输入地址" v-model="formUser.addr" />
            </el-form-item>
        </el-row>
        <el-row style="justify-content: right;">
          <el-form-item >
            <!--handleclose点击取消触发的方法-->
            <el-button type="primary"  @click="handleClose">取消</el-button>
          </el-form-item>
          <el-form-item >
          <!--submitForm点击提交触发的方法-->
          <el-button type="primary"  @click="onSubmit">提交</el-button>
          </el-form-item> 
        </el-row>
      </el-form>
  </el-dialog>
</template>

<style scoped lang="less">
.user-header {
    display: flex;
    justify-content: space-between;
}
.table {
  position: relative;
  height: 480px;
  .pager {
    position: absolute;
    bottom: -5px;
    right: 10px;
  }
  .el-table {
    width: 100%;
    height: 500px;
  }
}
.select-clean {
  display: flex;
}
</style>
