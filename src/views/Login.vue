<!-- =============================================
  登录页面（带账号密码验证）
  功能：
  1. 输入账号密码
  2. 只有正确才能登录
  3. 错误会提示
============================================= -->
<template>
  <div class="login-container">
    <h2>我的生活日记</h2>

    <!-- 账号输入框 -->
    <input
      type="text"
      v-model="username"
      placeholder="请输入账号"
    />

    <!-- 密码输入框 -->
    <input
      type="password"
      v-model="password"
      placeholder="请输入密码"
    />

    <!-- 登录按钮 -->
    <button @click="login">登录</button>
  </div>
</template>

<script setup>
// 引入响应式数据
import { ref } from 'vue'
// 引入路由跳转
import { useRouter } from 'vue-router'
const router = useRouter()

// 绑定输入框的账号、密码
const username = ref('')
const password = ref('')

// =========================================
// 登录验证函数（核心）
// =========================================
const login = () => {
  // ========== 你可以自己改这里的账号密码 ==========
  const CORRECT_USER = 'admin'   // 正确账号
  const CORRECT_PWD  = '123456'  // 正确密码
  // ============================================

  // 判断输入是否为空
  if (!username.value || !password.value) {
    alert('请输入账号和密码')
    return
  }

  // 判断账号密码是否正确
  if (
    username.value === CORRECT_USER &&
    password.value === CORRECT_PWD
  ) {
    alert('登录成功！')
    // 正确 → 跳转到时间线
    router.push('/timeline')
  } else {
    // 错误 → 提示
    alert('账号或密码错误，请重试')
  }
}
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 120px auto;
  padding: 20px;
  text-align: center;
}
h2 {
  margin-bottom: 30px;
  font-size: 24px;
}
input {
  width: 100%;
  padding: 14px;
  margin: 10px 0;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 16px;
}
button {
  width: 100%;
  padding: 14px;
  background: #1677ff;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
}
</style>