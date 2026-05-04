<!-- =============================================
  时间线主页（新增：删除日记功能）
  功能：
  1. 展示所有日记
  2. 每条日记右上角有删除按钮
  3. 点击删除 → 确认 → 从本地移除
============================================= -->
<template>
  <div class="timeline">
    <h1>我的日记</h1>

    <!-- 循环展示日记列表 -->
    <div class="item" v-for="item in diaryList" :key="item.id">
      <!-- 删除按钮：放在每条日记右上角 -->
      <button class="del-btn" @click="deleteDiary(item.id)">删除</button>

      <div class="date">{{ item.date }}</div>
      <div class="content">{{ item.content }}</div>
      <div class="loc">📍 {{ item.location }}</div>
    </div>

    <!-- 右下角添加日记按钮 -->
    <button class="addBtn" @click="$router.push('/edit')">+</button>
  </div>
</template>

<script setup>
// 引入响应式数据 + 生命周期
import { ref, onMounted } from 'vue'

// 存储日记列表
const diaryList = ref([])

// =========================================
// 页面加载时，从本地读取日记
// =========================================
onMounted(() => {
  const data = localStorage.getItem('diaries')
  if (data) {
    diaryList.value = JSON.parse(data)
  }
})

// =========================================
// 删除日记函数（核心功能）
// 根据 id 删除对应日记
// =========================================
const deleteDiary = (id) => {
  // 弹出确认框，防止误删
  if (!confirm('确定要删除这条日记吗？')) {
    return
  }

  // 1. 读取本地所有日记
  const list = JSON.parse(localStorage.getItem('diaries')) || []

  // 2. 过滤掉要删除的那一条（保留不等于该id的日记）
  const newList = list.filter(item => item.id !== id)

  // 3. 把新列表存回本地
  localStorage.setItem('diaries', JSON.stringify(newList))

  // 4. 更新页面显示
  diaryList.value = newList

  alert('删除成功！')
}
</script>

<style scoped>
.timeline { padding: 20px; }

/* 单条日记卡片 */
.item {
  background: #f5f5f5;
  padding: 15px;
  margin: 15px 0;
  border-radius: 12px;
  position: relative;
}

/* 删除按钮样式 */
.del-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #ff4d4f;
  color: #fff;
  border: none;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
}

.date { color: #666; font-size: 14px; }
.content { margin: 10px 0; line-height: 1.6; }
.loc { color: #1677ff; font-size: 14px; }

/* 右下角添加按钮 */
.addBtn {
  position: fixed;
  right: 20px;
  bottom: 20px;
  width: 55px;
  height: 55px;
  border-radius: 50%;
  background: #1677ff;
  color: white;
  border: none;
  font-size: 24px;
  cursor: pointer;
}
</style>