<template>
  <div class="map-page">
    <!-- 地图功能控制面板 -->
    <div class="map-controls">
      <button @click="locateCurrentPosition" class="control-btn">📍 定位到当前位置</button>
      <button @click="addCustomMarker" class="control-btn">➕ 添加自定义标记点</button>
      <button @click="drawTrackLine" class="control-btn">📝 绘制轨迹线</button>
      <div class="search-box">
        <input v-model="searchAddress" placeholder="输入地址（如：天安门）" class="search-input">
        <button @click="searchAddressByGaode" class="search-btn">搜索</button>
      </div>
    </div>

    <!-- 地图容器 -->
    <div id="map-container" class="map-container"></div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import L from 'leaflet'
import 'leaflet.chinatmsproviders' 

// ===================== 1. 全局变量定义 =====================
// 地图实例（全局可访问）
let map = null
// 标记点数组（用于轨迹绘制）
const markerList = ref([])
// 搜索地址输入框
const searchAddress = ref('')
// 高德地图AK（替换成你自己申请的，用于地址解析）
const GAODE_AK = '你的高德AK密钥'

// ===================== 2. 初始化地图核心 =====================
onMounted(() => {
  // 1. 动态加载Leaflet CSS（解决Vite导入问题）
  // const cssLink = document.createElement('link')
  // cssLink.rel = 'stylesheet'
  // cssLink.href = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css'
  // document.head.appendChild(cssLink)

  // 2. 本地图标（永久）
  L.Icon.Default.prototype._getIconUrl = function (name) {
    switch (name) {
      case 'icon': return '/leaflet/images/marker-icon.png';
      case 'shadow': return '/leaflet/images/marker-shadow.png';
      case 'icon-retina': return '/leaflet/images/marker-icon-2x.png';
      default: return '';
    }
  };

  // 3. 创建地图实例（基础配置）
  map = L.map('map-container', {
    zoomControl: false, // 隐藏默认缩放控件，自定义位置
    attributionControl: true // 显示版权信息
  }).setView([39.9042, 116.4074], 13) // 默认定位北京

  // 永久瓦片（高德）
  L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}&s=Galileo', {
  maxZoom: 18,
  minZoom: 3,
  subdomains: ['1', '2', '3', '4'], // 多域名负载均衡
  attribution: '© 高德地图'
  }).addTo(map);
  
  // 初始化地图时，替换瓦片图层为：
  L.tileLayer.chinaProvider('Amap.Map', {
    maxZoom: 18,
    minZoom: 3
  }).addTo(map);

  // 5. 自定义缩放控件（放到右下角，更符合国内使用习惯）
  L.control.zoom({
    position: 'bottomright'
  }).addTo(map)

  // 6. 初始标记点（北京天安门）
  const initMarker = L.marker([39.9042, 116.4074], {
    draggable: true // 允许拖动标记点
  }).addTo(map)
  initMarker.bindPopup('<b>北京天安门</b><br>可拖动标记点').openPopup()
  // 监听标记点拖动事件
  initMarker.on('dragend', (e) => {
    const position = e.target.getLatLng()
    console.log('标记点新位置：', position)
    initMarker.bindPopup(`新坐标：${position.lat.toFixed(6)}, ${position.lng.toFixed(6)}`).openPopup()
  })

  // 7. 把初始标记点加入数组（用于轨迹绘制）
  markerList.value.push(initMarker.getLatLng())

  console.log('✅ 地图基础初始化完成！')
})

// ===================== 3. 功能函数定义 =====================
/**
 * 功能1：定位到当前位置（浏览器原生定位）
 */
const locateCurrentPosition = () => {
  if (!navigator.geolocation) {
    alert('你的浏览器不支持定位功能，请升级浏览器！')
    return
  }

  alert('正在获取你的位置，请允许定位权限～')
  navigator.geolocation.getCurrentPosition(
    // 定位成功
    (position) => {
      const lat = position.coords.latitude
      const lng = position.coords.longitude
      console.log('当前位置：', lat, lng)

      // 定位到当前位置
      map.setView([lat, lng], 15)
      // 添加当前位置标记点
      const currentMarker = L.marker([lat, lng], {
        icon: L.divIcon({
          html: '<div style="background: #409eff; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px;">你在这里</div>',
          className: 'custom-marker',
          iconSize: [80, 30]
        })
      }).addTo(map)
      currentMarker.bindPopup(`你的位置：${lat.toFixed(6)}, ${lng.toFixed(6)}`).openPopup()
      // 加入轨迹数组
      markerList.value.push({ lat, lng })
    },
    // 定位失败
    (error) => {
      console.error('定位失败：', error)
      switch (error.code) {
        case 1:
          alert('你拒绝了定位权限，请在浏览器设置中开启！')
          break
        case 2:
          alert('无法获取位置信息，请检查网络！')
          break
        case 3:
          alert('定位超时，请重试！')
          break
      }
      // 失败后默认定位北京
      map.setView([39.9042, 116.4074], 13)
    },
    {
      enableHighAccuracy: true, // 高精度定位
      timeout: 10000, // 超时时间10秒
      maximumAge: 0 // 不使用缓存位置
    }
  )
}

/**
 * 功能2：添加自定义标记点（点击地图添加）
 */
const addCustomMarker = () => {
  alert('请点击地图上的任意位置，添加自定义标记点～')
  map.once('click', (e) => {
    const lat = e.latlng.lat
    const lng = e.latlng.lng
    // 自定义样式标记点
    const customMarker = L.marker([lat, lng], {
      icon: L.icon({
        iconUrl: 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34]
      })
    }).addTo(map)
    customMarker.bindPopup(`自定义标记点<br>坐标：${lat.toFixed(6)}, ${lng.toFixed(6)}`).openPopup()
    // 加入轨迹数组
    markerList.value.push({ lat, lng })
    console.log('添加自定义标记点：', lat, lng)
  })
}

/**
 * 功能3：绘制轨迹线（连接所有标记点）
 */
const drawTrackLine = () => {
  if (markerList.value.length < 2) {
    alert('至少需要2个标记点才能绘制轨迹线，请先添加标记点！')
    return
  }

  // 绘制轨迹线
  const trackLine = L.polyline(markerList.value, {
    color: '#409eff', // 线条颜色（蓝色）
    weight: 5, // 线条宽度
    opacity: 0.8, // 透明度
    dashArray: '5, 10', // 虚线样式（可选）
    lineJoin: 'round' // 线条拐角圆润
  }).addTo(map)

  // 轨迹线弹窗
  trackLine.bindPopup(`轨迹线：共${markerList.value.length}个点`)
  // 自动适配地图视野，显示全部轨迹
  map.fitBounds(trackLine.getBounds(), {
    padding: [50, 50] // 四周留边
  })

  console.log('✅ 轨迹线绘制完成！')
}

/**
 * 功能4：地址搜索（对接高德地图API解析地址）
 */
const searchAddressByGaode = async () => {
  if (!searchAddress.value.trim()) {
    alert('请输入要搜索的地址！')
    return
  }
  if (!GAODE_AK) {
    alert('请先替换成你自己的高德AK密钥！')
    return
  }

  try {
    // 调用高德地址解析API
    const response = await fetch(
      `https://restapi.amap.com/v3/geocode/geo?address=${encodeURIComponent(searchAddress.value)}&key=${GAODE_AK}`
    )
    const result = await response.json()

    if (result.status !== '1' || result.geocodes.length === 0) {
      alert('未找到该地址，请检查输入！')
      return
    }

    // 解析经纬度（高德返回：经度,纬度）
    const [lng, lat] = result.geocodes[0].location.split(',')
    // 定位到搜索地址
    map.setView([lat, lng], 15)
    // 添加搜索结果标记点
    const searchMarker = L.marker([lat, lng], {
      icon: L.divIcon({
        html: `<div style="background: #f56c6c; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px;">${searchAddress.value}</div>`,
        className: 'search-marker',
        iconSize: [100, 30]
      })
    }).addTo(map)
    searchMarker.bindPopup(`<b>${searchAddress.value}</b><br>坐标：${lat}, ${lng}`).openPopup()
    // 加入轨迹数组
    markerList.value.push({ lat: Number(lat), lng: Number(lng) })

    console.log('✅ 地址搜索成功：', result.geocodes[0])
  } catch (error) {
    console.error('地址搜索失败：', error)
    alert('地址搜索失败，请检查网络或AK密钥！')
  }
}
</script>

<style scoped>
/* 页面整体样式 */
.map-page {
  width: 100vw;
  height: 100vh;
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

/* 功能控制面板 */
.map-controls {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 999;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  background: white;
  padding: 10px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* 功能按钮 */
.control-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  background: #409eff;
  color: white;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.control-btn:hover {
  background: #66b1ff;
}

/* 搜索框样式 */
.search-box {
  display: flex;
  gap: 5px;
}

.search-input {
  padding: 8px 12px;
  border: 1px solid #e6e6e6;
  border-radius: 4px;
  font-size: 14px;
  width: 200px;
}

.search-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  background: #67c23a;
  color: white;
  cursor: pointer;
  font-size: 14px;
}

.search-btn:hover {
  background: #85ce61;
}

/* 地图容器 */
.map-container {
  width: 100% !important;
  height: 100vh !important; /* 直接占满视口高度 */
  margin: 0 !important;
  padding: 0 !important;
}

/* 穿透样式：解决Leaflet控件样式隔离 */
:deep(.leaflet-container) {
  width: 100%;
  height: 100%;
  font-family: "Microsoft YaHei", sans-serif; /* 适配中文字体 */
}

:deep(.leaflet-control-zoom) {
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

:deep(.custom-marker), :deep(.search-marker) {
  text-align: center;
  white-space: nowrap;
}
</style>