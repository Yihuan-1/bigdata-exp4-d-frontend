# GDS 大数据实验 D 模块 - 前端可视化与实验报告

这是 GDS 大数据综合实验的 D 模块前端实现，负责数据的可视化展示和实验报告的整合。

## 📋 项目概述

- **框架**：Vue 3 + Vite
- **UI 组件库**：Element Plus
- **数据可视化**：ECharts
- **HTTP 客户端**：Axios
- **功能**：任务管理、数据可视化、实验报告

## 🚀 快速开始

### 前置要求

- Node.js 16+
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发环境运行

```bash
npm run dev
```

访问 http://localhost:5173

### 生产构建

```bash
npm run build
```

## 📁 项目结构

```
bigdata-exp4-d-frontend/
├── src/
│   ├── api/
│   │   └── analysis.js          # API 接口调用
│   ├── pages/
│   │   ├── JobManagement.vue    # 任务管理页面
│   │   ├── AnalysisResult.vue   # 结果展示页面
│   │   └── Report.vue           # 实验报告页面
│   ├── router/
│   │   └── index.js             # 路由配置
│   ├── App.vue                  # 根组件
│   └── main.js                  # 应用入口
├── index.html                   # HTML 入口
├── package.json                 # 项目依赖
├── vite.config.js               # Vite 配置
└── README.md                    # 项目说明
```

## 🎯 主要功能

### 1. 任务管理 (JobManagement)

- 上传 GDS 日志文件
- 查看任务列表
- 监控任务执行状态
- 跳转到结果详情页

### 2. 分析结果 (AnalysisResult)

- **数据统计概览**：总记录数、航空公司数、成功航班数、成功率
- **柱状图**：航空公司成功航班数对比
- **饼图**：航空公司航班分布
- **折线图**：时间序列趋势（成功/延误/取消）
- **详细数据表**：完整的统计数据，支持排序
- **高级筛选**：支持按航空公司代码、统计时间进行多条件查询

### 3. 实验报告 (Report)

- 实验概述和背景
- 完整的系统架构说明
- 技术栈详解
- 数据流程分析
- 关键功能介绍
- 部署运行说明
- API 接口文档
- 典型使用场景

## 🔗 后端 API 接口

所有接口基于 C 模块的 Spring Boot 后端，默认地址为 `http://localhost:8080`

### 任务相关

```http
# 查询所有任务
GET /api/analysis/jobs

# 查询任务详情
GET /api/analysis/jobs/{jobId}

# 提交分析任务
POST /api/analysis/jobs
Content-Type: multipart/form-data
file=<GDS日志文件>
```

### 统计结果

```http
# 查询任务统计结果
GET /api/analysis/jobs/{jobId}/stats

# 按航空公司筛选
GET /api/analysis/jobs/{jobId}/stats?airlineCode=CA

# 按时间和航空公司筛选
GET /api/analysis/jobs/{jobId}/stats?statHour=2018-08-30%2019&airlineCode=CA
```

### 运行环境

```http
# 关闭 Bigdata 运行环境
DELETE /api/analysis/runtime/bigdata
```

## ⚙️ 配置说明

### Vite 代理配置

在 `vite.config.js` 中已配置 API 代理，所有 `/api` 请求自动转发到 `http://localhost:8080`

```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true
  }
}
```

## 📊 数据展示说明

### 统计指标

- **成功数** (successCount)：航班按时完成数
- **延误数** (delayCount)：航班延误数
- **取消数** (cancelCount)：航班取消数
- **总数** (totalCount)：航班总数
- **成功率**：成功数 / 总数

### 时间维度

- **statHour**：原始日志中的业务时间（格式：YYYY-MM-DD HH）

## 🌐 浏览器兼容性

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

## 📝 开发指南

### 添加新页面

1. 在 `src/pages/` 下创建新的 `.vue` 组件
2. 在 `src/router/index.js` 中添加路由配置
3. 在 `src/App.vue` 中的菜单中添加对应的链接

### 调用新 API

1. 在 `src/api/analysis.js` 中添加 API 函数
2. 在组件中导入使用

### 样式定制

项目使用 Element Plus 的默认主题。如需修改全局样式，编辑各组件的 `<style scoped>` 部分。

## 🚨 常见问题

### Q: 前端无法连接后端？

A: 确保：
1. C 模块 Spring Boot 后端已启动在 `localhost:8080`
2. 开发环境已启动 (`npm run dev`)
3. 浏览器开发者工具检查网络请求是否被 CORS 阻止

### Q: 图表不显示？

A: 检查：
1. 是否选择了有效的任务
2. 任务状态是否为 SUCCESS
3. 浏览器控制台是否有错误信息

### Q: 如何修改 API 基础地址？

A: 修改 `vite.config.js` 中的代理配置或 `src/api/analysis.js` 中的 `API_BASE`

## 📄 许可证

MIT
