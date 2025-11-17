<script setup>
import * as echarts from 'echarts';
import { ref, getCurrentInstance, onMounted, reactive } from 'vue';
const {proxy} = getCurrentInstance()
//这是折线图和柱状图 两个图标公用的公共配置
const xOptions = reactive({
    //图例文字颜色
    textStyle: {
        color: "#333"
    },
    legend: {top: 'top'},
    grid: {
        left:  "5%",
        right: "3%",
        top: "15%",
        bottom: "15%",
    },
    //提示框
    tooltip: {
        trigger: "axis"
    },
    xAxis: {
        type: "category",//类目轴
        data: [],
        axisLine: {
            lineStyle: {
                color: "17b3a3"
            }
        },
        axisLabel: {
            interval: 0,
            color: "#333",
            // 标签旋转45度，避免重叠
            rotate: 10,
        }
    },
    yAxis: [
        {
            type: "value",
            axisLine: {
                lineStyle: {
                    color: "17b3a3"
                }
            },
        }
    ],
    color: ["#2ec7c9", "#b6a2de", "#5ab1ef", "#ffb980", "#d87a80", "#8d98b3"],
    series: []
})

const pieOptions = reactive({
    tooltip: {
        trigger: "item"
    },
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

const getImageUrl = (user) => {
    // 构造了一个图片的路径
    return new URL(`../assets/img/${user}.png`, import.meta.url).href
}

//造点假数据
const tableData = ref([])
const tableLable = ref({
    name: "商品名",
    todayBuy: "今日购买",
    monthBuy: "本月购买",
    totalBuy: "总购买"
})

const countData = ref([])
const observer = ref(null)
const getTableData = async() => {
    const data = await proxy.$api.getTableData()
    tableData.value = data.tableData
    // console.log("接口成功返回：", tableData.value)
}
const getCountData = async() => {
    const data = await proxy.$api.getCountData()
    countData.value = data
    // console.log("接口成功返回：", countData.value)
}
const getEchartsData = async() => {
    const {orderData,videoData,userData} = await proxy.$api.getEchartsData()
    //对第一个图进行x轴和series赋值
    xOptions.xAxis.data = orderData.date;
    xOptions.series = Object.keys(orderData.data[0]).map(val => ({
        name: val,
        data: orderData.data.map(item => item[val]),
        type: 'line',
    }))
    const oneEchart = echarts.init(proxy.$refs['echart'])
    oneEchart.setOption(xOptions)

    //对第二个图进行渲染
    xOptions.xAxis.data = userData.map(item => item.date)
    xOptions.series = [
        {
            name:'新增用户',
            data:userData.map(item=>item.new),
            type:'bar'
        },
        {
            name:'活跃用户',
            data:userData.map(item=>item.active),
            type:'bar'
        },
    ]
    const twoEchart = echarts.init(proxy.$refs['userEchart'])
    twoEchart.setOption(xOptions)

    //对饼状图进行渲染
    pieOptions.series = [
        {
            data: videoData,
            type: 'pie',
            center: ['50%', '40%'],
        }
    ]
    const threeEchart = echarts.init(proxy.$refs['videoEchart'])
    threeEchart.setOption(pieOptions)

    //监听页面的变化
    observer.value = new ResizeObserver((en)=>{
        oneEchart.resize()
        twoEchart.resize()
        threeEchart.resize()
    })

    //容器存在
    if(proxy.$refs['echart']){
        observer.value.observe(proxy.$refs['echart'])
    }

}

onMounted(()=>{
    getTableData()
    getCountData()
    getEchartsData()
})

</script>

<template>
    <el-row class="home" :gutter="10">
        <el-col :span="9" style="margin-top: 0%;">
            <el-card shadow="hover">
                <div class="user">
                    <img :src="getImageUrl('user')" class="user" />
                    <div class="user-info">
                        <p class="user-info-admin">Admin</p>
                        <p class="user-info-p">超级管理员</p>
                    </div>
                </div>
                <div class="login-info">
                    <p>上次登录时间:<span>2025-06-10</span></p>
                    <p>上次登录地址:<span>苏州</span></p>
                </div>
            </el-card>
            <el-card shadow="hover" class="user-table">
                <el-table :data="tableData">
                    <el-table-column
                        v-for="(val,key) in tableLable"
                        :key="key"
                        :label="val"
                        :prop="key"
                    >
        <!-- :prop="key"：指定该列对应的数据字段，值来自 tableLable 的键（如 'id'），
        即表格会自动从 tableData 的每行数据中读取 key 对应的字段值显示在该列 -->
                    </el-table-column>
                </el-table>
            </el-card>
        </el-col>

        <el-col :span="15" style="margin-top: 0%;">
            <div class="num">
                <el-card
                shadow="hover"
                :body-style="{display:'flex', padding:0}"
                v-for="item in countData"
                :key="item.name"
                >
                    <component :is="item.icon" class="icons" :style="{background:item.color}"></component>
                    <div class="detail">
                        <p class="num">${{ item.value }}</p>
                        <p class="txt">{{ item.name }}</p>
                    </div>
                </el-card>
            </div>
            <el-card class="top-echart" style="padding: 0;">
                <div ref="echart" style="height: 160px;"></div>
            </el-card>
            <div class="graph">
                <el-card>
                    <div ref="userEchart" style="height: 160px;"></div>
                </el-card>
                <el-card>
                    <div ref="videoEchart" style="height: 180px;"></div>
                </el-card>
            </div>
        </el-col>
    </el-row>
</template>

<style scoped lang="less">
.home {
    height: 100%;
    overflow: hidden;
    .user {
        display: flex;
        align-items: center;
        border-bottom: 1px solid #ccc;
        margin-bottom: 8px;
        img {
            width: 70px;
            height: 70px;
            border-radius: 50%;
            margin-right: 50px;
        }
        .user-info {
            p {
                line-height: 30px;
            }
            .user-info-p {
                font-size: 12px;
                color: #999;
            }
            .user-info-admin {
                font-size: 25px;
            }
        }
    }
    .login-info {
        p {
            line-height: 20px;
            font-size: 12px;
            color: #999;
            span {
                color: #666;
                margin-left: 60px;
            }
        }
    }
    .user-table {
        margin-top: 10px;
        .el-table th {
            background-color: #f5f7fa;
        }
    }
    .num {
        display:flex;
        flex-wrap:wrap;
        justify-content: space-between;
        .el-card {
            width: 32%;
            margin-bottom: 7px;
        }
        .icons {
            width:  42px;
            height: 42px;
            font-size: 10px;
            text-align: center;
            line-height: 60px;
            color: #fff;
        }
        .detail {
            margin-left: 16px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            .num {
                font-size: 20px;
                margin-bottom: 5px;
            }
            .txt {
                font-size: 12px;
                text-align: center;
                color: #999;
            }
        }
    }
    .graph {
        margin-top: 10px;
        display: flex;
        justify-content: space-between;
        .el-card {
            width: 49%;
            height: 200px;
        }
    }
}
</style>
