# vue-study 前端练习项目
## 项目简介
基于 Vite + Vue3 搭建的前端学习练习项目，用于巩固 HTML/CSS/JavaScript 基础与 Vue 组件化开发，同时对比学习鸿蒙 ArkTS 开发思路，完整使用 Git 进行版本管理并托管至 GitHub。

## 技术栈
- 基础：HTML5 / CSS3 / JavaScript
- 框架：Vue3 + Vite
- 工程工具：Git / Git Bash
- 拓展学习：HarmonyOS ArkTS、hvigor 构建工具

## 项目目录说明
vue-study/
├── src/                # 项目源码目录
│   ├── views/          # 页面视图文件
│   │   └── Home.vue    # 首页页面组件
│   ├── router/         # 路由配置文件
├── vite.config.js      # Vite 项目配置文件
├── .gitignore          # Git 忽略文件配置（过滤 node\_modules、缓存文件）
└── README.md           # 项目说明文档

## 本地运行步骤
1. 克隆仓库到本地
```bash
git clone https://github.com/ymca-tj/vue-study.git
2.进入项目文件夹
cd vue-study
3.安装项目依赖
npm install
4.启动开发服务
npm run dev
