import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import path from 'path'

export default defineConfig({
  plugins: [
    vue(),
    viteStaticCopy({
      targets: [
        {
          src: path.resolve(__dirname, 'node_modules/leaflet/dist/images'),
          dest: 'leaflet'
        }
      ]
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      // 关键：给Leaflet CSS加别名
      'leaflet-css': path.resolve(__dirname, 'node_modules/leaflet/dist/leaflet.css')
    }
  },
  optimizeDeps: {
    include: ['leaflet']
  },
  // 关键：告诉Vite允许导入CSS文件
  server: {
    hmr: {
      overlay: false // 先关掉报错弹窗，方便测试
    }
  }
})