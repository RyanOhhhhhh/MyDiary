<template>
  <div class="edit">
    <button @click="$router.back()">返回</button>
    <h2>写日记</h2>

    <textarea
      v-model="content"
      placeholder="记录今天的生活..."
    ></textarea>

    <input
      v-model="location"
      placeholder="点击按钮自动获取位置"
    />

    <!-- 获取真实地址按钮（绿色） -->
    <button @click="getRealAddress" class="locate-btn">
      获取当前位置（省市区街道）
    </button>

    <button @click="saveDiary">保存日记</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const content = ref('')
const location = ref('')

// =============================================
// 【最终版】获取真实地理位置（省市区街道）
// =============================================
const getRealAddress = () => {
  if (!navigator.geolocation) {
    alert('浏览器不支持定位')
    return
  }

  alert('正在获取位置...')

  // 1. 获取经纬度
  navigator.geolocation.getCurrentPosition(async (res) => {
    const lat = res.coords.latitude
    const lng = res.coords.longitude

    // 2. 调用高德地图API，把经纬度转为地址
    const url = `https://restapi.amap.com/rgeocode/v3/regeo?key=28c64d891ceb3a61203300b9819752ba&location=${lng},${lat}`

    try {
      const resp = await fetch(url)
      const data = await resp.json()

      // 3. 拿到详细地址
      const addr = data.regeocode.formatted_address
      
      // 4. 自动填入输入框
      location.value = addr
      alert('获取成功：' + addr)
    } catch (err) {
      alert('获取地址失败')
    }
  })
}

// =============================================
// 保存日记
// =============================================
const saveDiary = () => {
  if (!content.value) {
    alert('请输入内容')
    return
  }

  const newDiary = {
    id: Date.now(),
    date: new Date().toLocaleString(),
    content: content.value,
    location: location.value || '未设置位置'
  }

  const old = JSON.parse(localStorage.getItem('diaries')) || []
  localStorage.setItem('diaries', JSON.stringify([newDiary, ...old]))

  alert('保存成功！')
  router.push('/timeline')
}
</script>

<style scoped>
.edit { padding: 20px; }
textarea {
  width: 100%; height: 180px;
  padding: 12px; margin: 10px 0;
  border-radius: 8px; border: 1px solid #ddd;
}
input {
  width: 100%; padding: 12px; margin: 10px 0;
  border-radius: 8px; border: 1px solid #ddd;
}
button {
  background: #1677ff; color: white;
  border: none; padding: 10px 16px;
  border-radius: 6px; margin: 5px;
  cursor: pointer;
}
.locate-btn {
  background: #00b96b;
}
</style>