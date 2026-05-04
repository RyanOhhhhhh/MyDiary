<!-- 根组件：整个APP的容器 -->
<template>
  <!-- 路由视图容器
    所有页面（登录/时间线/编辑/地图）
    都会显示在这个标签的位置
  -->
  <router-view />
</template>

<!-- 全局样式重置 -->
<style>
/* * 代表所有标签，清除默认边距，防止页面留白 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
</style>