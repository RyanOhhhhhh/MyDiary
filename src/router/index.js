// 1. 引入路由创建方法
// createRouter：创建路由实例
// createWebHistory：使用history模式（网址干净不带#）
import { createRouter, createWebHistory } from 'vue-router'

// 2. 引入我们写好的4个页面组件
import Login from '../views/Login.vue'
import Timeline from '../views/Timeline.vue'
import Edit from '../views/Edit.vue'
import Map from '../views/Map.vue'

// 3. 路由规则配置
// 数组里每一个对象，都是一条"网址 -> 页面"的对应关系
const routes = [
  { path: '/', component: Login },        // 首页 → 登录页
  { path: '/login', component: Login },       // 登录页
  { path: '/timeline', component: Timeline }, // 时间线页
  { path: '/edit', component: Edit },     // 写日记页
  { path: '/map', component: Map }        // 地图页
]

// 4. 创建路由实例
const router = createRouter({
  history: createWebHistory(), // 开启history模式
  routes // 加载上面配置的规则
})

// 5. 导出路由，供main.js引入使用
export default router

// 调试打印：确认路由配置完成
console.log('✅ 路由配置完成，已定义4个页面路由')