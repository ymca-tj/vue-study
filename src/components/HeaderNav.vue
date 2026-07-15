<template>
  <el-menu mode="horizontal" class="header-nav">
    <el-menu-item>
      <router-link to="/home">首页</router-link>
    </el-menu-item>
    <el-menu-item>
      <router-link to="/about">关于我</router-link>
    </el-menu-item>
  </el-menu>
</template>

<script setup></script>

<style scoped>
.header-nav {
  width: 100%;
}
:deep(.router-link-active) {
  color: #409eff;
}
</style>
