import { defineStore } from "pinia";
import { ref, watch } from "vue";
function initState() {
    return {
        isCollapse: false, // 菜单是否折叠
        tags:[
            {
                path:'/home',
                name:'home',
                label:'首页',
                icon:'home'
            }
        ],
        currentMenu: null,
        menuList: [],
        token: "",
        routerList:[]
    }
} // 初始化状态
// defineStore 接收两个参数：
// 第一个参数 "allData" 是存储的唯一 ID
// 第二个参数是一个箭头函数，用于定义存储的状态、方法等。
// 函数内部通过 const state = ref(initState()); 
// 创建了一个响应式的 state 对象，其初始值由 initState() 函数返回。
export const useAllDataStore = defineStore("allData",() =>{
    
    const state = ref(initState());
    watch(state,(newObj) => {
        if(!newObj.token) return;
        localStorage.setItem("store", JSON.stringify(newObj));
    },
    {deep:true}
)
    function selectMenu(val) {
        if(val.name === 'home') {
            state.value.currentMenu = null;
        } else {
            let index = state.value.tags.findIndex((item) => item.name === val.name)
            index === -1 ? state.value.tags.push(val) : ""

        }
    }
    function updateMenu(tag) {
        let index = state.value.tags.findIndex((item) => item.name === tag.name)
        state.value.tags.splice(index,1)
    }
    function updateMenuList(val) {
        state.value.menuList = val
        // sessionStorage.setItem("menuList", JSON.stringify(val));
    }
    function addMenu(router,type) {
        if(type === 'refresh') {
            if(JSON.parse(localStorage.getItem("store"))) {
                state.value = JSON.parse(localStorage.getItem("store"));
                state.value.routerList = [];
            }else{
                return
            }
        }
        const menu = state.value.menuList;
        const module = import.meta.glob("../views/**/*.vue");
        const routeArr = [];
        menu.forEach((item) => {
            if(item.children) {
                item.children.forEach((val) => {
                    let url = `../views/${val.url}.vue`;
                    val.component = module[url];
                    routeArr.push(...item.children);
                });
            }else{
                let url = `../views/${item.url}.vue`;
                item.component = module[url];
                routeArr.push(item);
            }
        });
        state.value.routerList = [];
        let routers = router.getRoutes();
        routers.forEach(item => {
            if(item.name === "Main" || item.name === "login"){
                return
            }else{
                router.removeRoute(item.name);
            }
        })
        routeArr.forEach(item => {
            state.value.routerList.push(router.addRoute("Main",item));
        })
    }
    function clean() {
        state.value.routerList.forEach((item) => {
            if(item) item();
        });
        state.value = initState();
        localStorage.removeItem("store");
    }
    return {
        state,
        selectMenu,
        updateMenu,
        updateMenuList,
        clean,
        addMenu
    };
})