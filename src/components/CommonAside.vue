<script setup>
import { ref, computed } from 'vue';
import { useAllDataStore } from '../stores';
import { useRouter, useRoute } from 'vue-router';
const store = useAllDataStore()
const isCollapse = computed(() => store.state.isCollapse)
const width = computed(() => store.state.isCollapse ? '64px' : '160px')

const list = computed(() => store.state.menuList)

// 过滤出没有子菜单的菜单
const noChildren = computed(() => list.value.filter(item => !item.children))
// 过滤出有子菜单的菜单
const hasChildren = computed(() => list.value.filter(item => item.children && item.children.length > 0))

const router = useRouter()
const route = useRoute()
const activeMenu = computed(() => route.path)

const handleMenu = (item) => {
    // console.log(item)
    router.push(item.path)
    store.selectMenu(item)
}

</script>

<template>
    <el-aside :width="width">
        <el-menu
            background-color="#545c64"
            text-color="#fff"
            :collapse="isCollapse"
            :collapse-transition="false"
            :default-active="activeMenu"
        >
        <h3 v-if="!isCollapse">后台管理系统</h3>
        <h3 v-if="isCollapse">后台</h3>
        <!-- index是路径，key相当于id -->
        <el-menu-item 
            v-for="item in noChildren"
            :index="item.path"
            :key="item.path"
            @click="handleMenu(item)"
        >
          <component class="icons" :is="item.icon"></component> 
          <span>{{ item.label }}</span>
        </el-menu-item>
        <el-sub-menu
            v-for="item in hasChildren"
            :index="item.path"
            :key="item.path"
        >
          <template #title>
            <component class="icons" :is="item.icon"></component> 
            <span>{{ item.label }}</span>
          </template>
          <el-menu-item-group>
            <el-menu-item 
                v-for="(subitem, subIndex) in item.children"
                :index="subitem.path"
                :key="subitem.path"
                @click="handleMenu(subitem)"
            >
            <component class="icons" :is="subitem.icon"></component> 
            <span>{{ subitem.label }}</span>
            </el-menu-item>
          </el-menu-item-group>
        </el-sub-menu>
      </el-menu>
    </el-aside>
</template>

<style lang="less" scoped>
.icons {
    width: 18px;
    height: 18px;
    margin-right: 5px;
}
.el-menu {
    border-right: none;
    h3 {
        line-height: 48px;
        color: #fff;
        text-align: center;
    }
}
.el-aside {
    height: 100%;
    background-color: #545c64;
}
</style>
