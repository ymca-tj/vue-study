<template>
  <div class="about-container">
    <el-card shadow="hover">
      <template #header>
        <h2>👋 关于我</h2>
      </template>
      <div class="about-content">
        <p class="intro">一名正在学习的软件工程专业学生，主攻 Vue3 前端、JavaWeb 全栈、鸿蒙应用开发。</p>
        <h3>擅长技术栈</h3>
        <el-space wrap>
          <el-tag type="primary">Vue3 + Element Plus</el-tag>
          <el-tag type="success">JavaScript / TypeScript</el-tag>
          <el-tag type="warning">Java SSM</el-tag>
          <el-tag>Mysql</el-tag>
        </el-space>
        <h3>学习目标</h3>
        <p>持续深耕前后端开发，积累实战项目，打造完整个人作品集网站。</p>
      </div>
    </el-card>
  </div>
</template>

<script setup></script>

<style scoped>
.about-container {
  padding: 30px;
  width: 90%;
  max-width: 1000px;
  margin: 0 auto;
}
.about-content {
  line-height: 1.8;
  font-size: 16px;
  color: #333;
}
.intro {
  font-size: 17px;
  color: #606266;
  margin-bottom: 20px;
}
.about-content h3 {
  margin: 24px 0 10px;
  font-size: 18px;
  border-left: 4px solid #409eff;
  padding-left: 10px;
}
</style>
