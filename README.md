# vueTest

一个基于 `Vue 3 + Vite` 搭建的后台管理示例，集成了 `Element Plus` 组件库、`Pinia` 状态管理、`Mock.js` 数据模拟与 `ECharts` 数据可视化，适合作为中后台管理台或 KPI 看板的起始模板。

## 功能特性
- **用户登录与路由守卫**：在 `router` 全局前置守卫中校验 `Pinia` 内保存的 token，未登录自动跳转登录页。
- **动态菜单与多标签页**：`stores/index.js` 通过后端菜单配置（或本地 mock）动态注册子路由，并维护多标签导航。
- **首页数据可视化**：`views/Home.vue` 使用 `ECharts` 展示折线图、柱状图、饼图以及统计卡片。
- **统一接口封装与 Mock 数据**：`api/request.js` 封装 Axios，`api/mock.js` 与 `mockData` 提供静态数据，方便联调前的页面开发。
- **Element Plus 组件化布局**：`CommonAside`、`CommonHeader`、`CommonTab` 等组件组成基础布局，`Less` 定制主题样式。

## 技术栈
- 框架：`Vue 3 (Composition API)`、`Vite`
- UI：`Element Plus`、`@element-plus/icons-vue`
- 状态管理：`Pinia`
- 路由：`Vue Router 4`
- 数据：`Axios`、`Mock.js`
- 可视化：`ECharts`
- 样式：`Less`

## 快速开始
```bash
# 1. 安装依赖（建议 Node.js ≥ 18）
npm install

# 2. 启动开发环境，默认端口 http://localhost:5173
npm run dev

# 3. 构建产物（输出至 dist/）
npm run build

# 4. 本地预览构建结果
npm run preview
```

## 目录结构
```
vueTest
├─ public/              # 静态资源
├─ src/
│  ├─ api/              # Axios 封装与 Mock 数据
│  ├─ assets/           # 样式、图片
│  ├─ components/       # 通用组件（侧边栏、头部、标签页）
│  ├─ router/           # 路由配置与守卫
│  ├─ stores/           # Pinia 状态管理
│  ├─ views/            # 页面视图（登录、首页、用户、邮件等）
│  └─ main.js           # 入口文件
├─ vite.config.js       # Vite 配置
└─ package.json
```

## 开发提示
- 需要对接真实后端时，可在 `api/api.js` 中替换为真实接口，并移除 `src/api/mock.js` 的引入。
- 菜单与动态路由依赖 `menuList` 数据，真实场景下应在登录成功后请求并写入 `Pinia`。
- 若需部署到子路径，可在 `vite.config.js` 中调整 `base`。

## License
自由用于学习与商业项目，欢迎按照自身需求继续扩展。


