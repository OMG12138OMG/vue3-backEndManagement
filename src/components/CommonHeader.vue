<script setup>
import { ref, computed } from 'vue';
import { useAllDataStore } from '../stores';
import { useRouter } from 'vue-router'
const store = useAllDataStore()
const router = useRouter()
const handleIsCollapse = () => {
    store.state.isCollapse= !store.state.isCollapse
}
const getImageUrl = (user) => {
    // 构造了一个图片的路径
    return new URL(`../assets/img/${user}.png`, import.meta.url).href
}
const handleLoginout = () => {
    store.clean()
    // router.push('/login')
    
    router.replace('/login');

}
</script>

<template>
    <div class="header">
        <div class="l-content">
            <el-button size="small" @click="handleIsCollapse">
                <component class="icons" is="menu"></component>
            </el-button>
        </div>
        <div class="r-content">
            <el-dropdown>
                <span class="el-dropdown-link">
                    <img :src="getImageUrl('user')" class="user" />
                </span>
                <template #dropdown>
                <el-dropdown-menu>
                    <el-dropdown-item>个人中心</el-dropdown-item>
                    <el-dropdown-item @click="handleLoginout">退出</el-dropdown-item>
                </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </div>
</template>

<style scoped lang="less">
.header {
    display: flex;
    justify-content: space-between;// 左右分散
    align-items: center;// 垂直居中
    width: 100%;
    height: 100%;
    background-color: #333;
}
.icons {
    width: 20px;
    height: 20px;
}
.l-content {
    display: flex;
    align-items: center;
    .el-button {
        margin-right: 20px;
    }
}
.r-content {
    .user {
        width: 40px;
        height: 40px;
        border-radius: 50%;
    }
}
// 修改面包屑的颜色 deep 作用域穿透
:deep(.bread span) {
    color: #fff !important;// 修改面包屑的文字颜色
    cursor:pointer !important// 鼠标变成小手
}
</style>
