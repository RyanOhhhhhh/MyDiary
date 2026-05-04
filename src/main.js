// 1. 从Vue核心库导入创建应用的函数（Vue应用的入口函数）
import { createApp } from 'vue'
// 2. 导入Vue根组件（所有页面的父组件）
import App from './App.vue'
// 3. 导入路由实例（从单独的router文件夹导入，规范写法）
import router from './router/index.js'

// 4. 核心启动逻辑：
// - createApp(App)：创建Vue应用实例
// - .use(router)：挂载路由功能（让页面能跳转）
// - .mount('#app')：把Vue应用挂载到index.html的#app节点
createApp(App)
  .use(router) 
  .mount('#app')

// 调试打印：确认Vue应用启动成功
console.log('✅ Vue应用启动成功，已挂载到#app节点')