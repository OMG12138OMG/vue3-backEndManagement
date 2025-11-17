<script setup>
import { reactive, getCurrentInstance } from "vue";
import { useAllDataStore } from '@/stores'
import { useRouter, useRoute } from "vue-router";
import { ElMessage } from 'element-plus';

const loginForm = reactive({
    username: "",
    password: "",
});
const store = useAllDataStore();
const router = useRouter();
const { proxy } = getCurrentInstance();
const loading = reactive({ login: false });

const login = async () => {
    // 简单验证
    if (!loginForm.username || !loginForm.password) {
        ElMessage.warning('请输入用户名和密码');
        return;
    }
    loading.login = true;
    try {
        // 实际项目中替换为真实接口调用
        const res = await proxy.$api.getMenu(loginForm);
        store.updateMenuList(res.menuList)
        store.state.token = res.token
        ElMessage.success('登录成功');
        store.addMenu(router)
        router.push({ path: "/home" });
        
    } catch (error) {
        ElMessage.error('登录失败，请检查账号密码');
    } finally {
        loading.login = false;
    }
};
</script>

<template>
    <div class="login-page">
        <div class="login-card">
            <div class="login-header">
                <div class="logo"></div>
                <h3>系统登录</h3>
            </div>
            <el-form :model="loginForm" class="login-form">
                <el-form-item>
                    <el-input 
                        type="text" 
                        placeholder="请输入账号" 
                        v-model="loginForm.username"
                        prefix-icon="User"
                        clearable
                    >
                    </el-input>
                </el-form-item>
                <el-form-item>
                    <el-input 
                        type="password" 
                        placeholder="请输入密码" 
                        v-model="loginForm.password"
                        prefix-icon="Lock"
                        :show-password="true"
                        clearable
                    >
                    </el-input>
                </el-form-item>
                <el-form-item>
                    <el-button 
                        type="primary" 
                        @click="login"
                        :loading="loading.login"
                        class="login-btn"
                    >
                        登录
                    </el-button>
                </el-form-item>
            </el-form>
        </div>
    </div>
</template>

<style lang="less" scoped>
// 确保页面全屏
.login-page {
    width: 100vw;
    height: 100vh;
    background: linear-gradient(135deg, #6eb7f3 0%, #4a90e2 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

// 登录卡片样式
.login-card {
    width: 380px;
    background-color: #fff;
    border-radius: 12px;
    padding: 30px 40px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
    
    &:hover {
        transform: translateY(-5px);
    }
}

// 登录头部样式
.login-header {
    text-align: center;
    margin-bottom: 30px;
    
    .logo {
        width: 60px;
        height: 60px;
        background-color: #4a90e2;
        border-radius: 50%;
        margin: 0 auto 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        
        &::after {
            content: "\e7a0"; // Element Plus 用户图标
            font-family: "element-icons";
            font-size: 28px;
            color: white;
        }
    }
    
    h3 {
        color: #333;
        font-size: 20px;
        font-weight: 600;
        margin: 0;
    }
}

// 表单样式
.login-form {
    width: 100%;
    
    .el-form-item {
        margin-bottom: 20px;
    }
    
    .el-input {
        height: 45px;
        border-radius: 8px;
        
        .el-input__wrapper {
            height: 100%;
            border-radius: 8px;
            
            &:focus-within {
                box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
            }
        }
    }
}

// 登录按钮样式
.login-btn {
    width: 100%;
    height: 45px;
    font-size: 16px;
    border-radius: 8px;
    background-color: #4a90e2;
    border-color: #4a90e2;
    
    &:hover, &:focus {
        background-color: #3a80d2;
        border-color: #3a80d2;
    }
}

// 处理全局样式穿透
:deep(body) {
    margin: 0;
    padding: 0;
    height: 100%;
}
</style>
