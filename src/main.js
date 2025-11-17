import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import api from '@/api/api'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import '@/assets/less/index.less'
import 'element-plus/dist/index.css'
import '@/api/mock.js'
import { useAllDataStore } from './stores'

const app = createApp(App)
const pinia = createPinia()

app.config.globalProperties.$api = api;
app.use(pinia)
app.use(ElementPlus)

const store = useAllDataStore()

app.use(router)
store.addMenu(router,"refresh")
app.mount('#app')

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}