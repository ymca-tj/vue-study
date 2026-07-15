<template>
  <div class="home-container">
    <!-- 页面标题 -->
    <div class="page-title">
      <h2>个人技术主页</h2>
      <p>前端开发 | JavaWeb | 鸿蒙应用开发</p>
    </div>

    <!-- 技能栈区域 -->
    <div class="section-wrap">
      <h3 class="section-title">专业技能</h3>
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="8" v-for="(skill, index) in skillList" :key="index">
          <el-card shadow="hover" class="skill-card">
            <div class="skill-name">{{ skill.name }}</div>
            <el-progress
              :percentage="skill.level"
              :status="skill.color"
              style="margin-top: 10px"
            />
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 项目展示区域 -->
    <div class="section-wrap">
      <h3 class="section-title">实战项目</h3>
      <el-row :gutter="20">
        <el-col :xs="24" :md="12" v-for="(item, idx) in projectList" :key="idx">
          <el-card shadow="hover" class="project-card">
            <template #header>
              <div class="card-header">{{ item.title }}</div>
            </template>
            <div class="project-desc">{{ item.desc }}</div>
            <div class="tech-tag">
              <el-tag v-for="tag in item.tech" :key="tag" size="small" style="margin: 0 5px 5px 0">
                {{ tag }}
              </el-tag>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 页脚 -->
    <div class="footer">
      <p>© 2026 个人技术主页 版权所有</p>
      <p>前端Vue3 + Element Plus 搭建</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 修复：移除非法 info 进度条状态
const skillList = [
  { name: "HTML/CSS", level: 90, color: "success" },
  { name: "JavaScript/TS", level: 85, color: "success" },
  { name: "Vue3 + Element Plus", level: 88, color: "success" },
  { name: "JavaWeb / SSM", level: 80, color: "warning" },
  { name: "鸿蒙应用开发", level: 75, color: "success" },
  { name: "数据库 MySQL", level: 78, color: "success" },
]

// 项目数据
const projectList = [
  {
    title: "图书馆管理系统",
    desc: "基于SSM框架实现图书借阅、用户管理、图书分类、后台权限控制，分页查询+条件筛选功能完整。",
    tech: ["Java", "SSM", "MySQL", "JSP"]
  },
  {
    title: "鸿蒙简易工具App",
    desc: "DevEco Studio开发，页面路由、本地存储、列表渲染，适配手机平板双端布局。",
    tech: ["HarmonyOS", "ArkTS", "eTS"]
  }
]
</script>

<style scoped>
.home-container {
  width: 90%;
  max-width: 1200px;
  margin: 30px auto;
  min-height: calc(100vh - 180px);
}
.page-title {
  text-align: center;
  margin-bottom: 40px;
}
.page-title h2 {
  font-size: 28px;
  color: #303133;
  margin: 0 0 8px;
}
.page-title p {
  color: #909399;
  font-size: 16px;
}
.section-wrap {
  margin-bottom: 50px;
}
.section-title {
  font-size: 20px;
  color: #303133;
  border-left: 4px solid #409eff;
  padding-left: 12px;
  margin-bottom: 20px;
}
.skill-card {
  height: 140px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.skill-name {
  font-size: 16px;
  font-weight: 500;
}
.project-card {
  min-height: 220px;
}
.card-header {
  font-weight: 600;
  font-size: 17px;
}
.project-desc {
  color: #606266;
  line-height: 1.7;
  margin: 12px 0;
}
.tech-tag {
  margin-top: 10px;
}
.footer {
  margin-top: 60px;
  padding: 20px 0;
  text-align: center;
  color: #666;
  border-top: 1px solid #eee;
}
.footer p {
  margin: 6px 0;
  font-size: 14px;
}
</style>
