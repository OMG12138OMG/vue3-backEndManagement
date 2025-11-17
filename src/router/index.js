import { createRouter, createWebHashHistory } from "vue-router";
import { useAllDataStore } from "@/stores/index.js";
const routes = [
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/Login.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    name: "404",
    component: () => import("@/views/404.vue"),
  },
  {
    path: "/",
    name: "Main",
    component: () => import("@/views/Main.vue"),
    redirect: "/home",
    children: [
      {
        path: "/home",
        name: "home",
        component: () => import("@/views/Home.vue"),
      },
      {
        path: "/user",
        name: "user",
        component: () => import("@/views/User.vue"),
      },
      {
        path: "/mail",
        name: "mail",
        component: () => import("@/views/Mail.vue"),
      }
    ]
  },
  
];

const router = createRouter({
//设置路由模式
  history: createWebHashHistory(),
  routes,
});

// 全局前置守卫
router.beforeEach((to, from, next) => {
  const store = useAllDataStore();
  const token = store.state.token; // 获取存储的token

  // 1. 如果访问登录页，直接放行
  if (to.path === '/login') {
    next();
    return;
  }

  // 2. 非登录页需要验证token
  if (!token) {
    // 未登录，强制跳转到登录页
    next('/login');
    return;
  }

  // 3. 已登录，正常访问
  next();
});

export default router;
