<template>
  <div class="report-page">
    <el-card class="box-card">
      <template #header>
        <div class="card-header">
          <span class="title">📄 实验报告</span>
        </div>
      </template>

      <div class="report-content">
        <!-- 实验概述 -->
        <section class="report-section">
          <h2>1. 实验概述</h2>
          <p>
            本实验是 GDS 大数据综合实验的 D 模块，主要负责数据的可视化展示与实验报告的整合。
            通过前后端分离的架构，将 A、B、C 模块处理的数据结果进行可视化展示。
          </p>
        </section>

        <!-- 系统架构 -->
        <section class="report-section">
          <h2>2. 系统架构</h2>
          <p><strong>整体流程：</strong></p>
          <div class="architecture-flow">
            <div class="flow-item">📥 A 模块</div>
            <div class="flow-arrow">→</div>
            <div class="flow-item">🔄 B 模块</div>
            <div class="flow-arrow">→</div>
            <div class="flow-item">💾 C 模块</div>
            <div class="flow-arrow">→</div>
            <div class="flow-item">📊 D 模块</div>
          </div>
          <ul class="list-content">
            <li><strong>A 模块 (Kafka 数据采集)：</strong> 读取原始 GDS 日志文件，将数据写入 Kafka topic</li>
            <li><strong>B 模块 (Spark 数据处理)：</strong> 从 Kafka 消费数据，进行 Spark Streaming 或 Batch 处理，写入 HDFS</li>
            <li><strong>C 模块 (数据存储与后端接口)：</strong> 读取 HDFS 数据，导入 MySQL，提供 REST API</li>
            <li><strong>D 模块 (前端展示)：</strong> 调用 C 模块 API，展示分析结果和生成报告</li>
          </ul>
        </section>

        <!-- 技术栈 -->
        <section class="report-section">
          <h2>3. 技术栈</h2>
          <p><strong>前端部分 (D 模块)：</strong></p>
          <ul class="list-content">
            <li><strong>Vue 3：</strong> 前端框架，提供响应式数据绑定和组件化开发</li>
            <li><strong>Element Plus：</strong> UI 组件库，提供美观的界面控件</li>
            <li><strong>ECharts：</strong> 数据可视化库，用于绘制各类图表</li>
            <li><strong>Vite：</strong> 构建工具，提供快速的开发体验</li>
            <li><strong>Axios：</strong> HTTP 客户端库，用于调用后端 API</li>
          </ul>
          <p style="margin-top: 15px"><strong>后端部分 (C 模块)：</strong></p>
          <ul class="list-content">
            <li><strong>Spring Boot 3：</strong> Java 后端框架</li>
            <li><strong>MySQL 8：</strong> 关系型数据库</li>
            <li><strong>Kafka：</strong> 消息队列</li>
            <li><strong>Apache Spark：</strong> 大数据处理框架</li>
            <li><strong>HDFS：</strong> 分布式文件系统</li>
          </ul>
        </section>

        <!-- 数据流程 -->
        <section class="report-section">
          <h2>4. 数据流程详解</h2>
          <p><strong>单个任务的执行流程：</strong></p>
          <ol class="list-content">
            <li>用户在前端上传 GDS 日志文件</li>
            <li>C 模块接收文件，保存到本地</li>
            <li>C 模块启动 Kafka、ZooKeeper、HDFS、Spark 容器</li>
            <li>调用 A 模块 (Kafka Producer)，将原始日志写入 Kafka topic</li>
            <li>调用 B 模块 (Spark Job)，消费 Kafka 数据进行处理和聚合</li>
            <li>B 模块将处理结果写入 HDFS</li>
            <li>C 模块读取 HDFS part-* 文件，导入 MySQL</li>
            <li>前端调用 C 模块 API 查询结果</li>
            <li>前端绘制图表展示分析结果</li>
          </ol>
        </section>

        <!-- 关键功能 -->
        <section class="report-section">
          <h2>5. D 模块关键功能</h2>
          <div class="feature-grid">
            <div class="feature-card">
              <h4>📋 任务管理</h4>
              <p>上传日志文件、查看任务列表、监控任务执行状态</p>
            </div>
            <div class="feature-card">
              <h4>📈 数据可视化</h4>
              <p>柱状图、饼图、折线图等多种图表展示分析结果</p>
            </div>
            <div class="feature-card">
              <h4>🔍 数据查询</h4>
              <p>支持按航空公司、统计时间段进行多条件筛选</p>
            </div>
            <div class="feature-card">
              <h4>📊 详细数据表</h4>
              <p>表格形式展示完整的统计数据，支持排序</p>
            </div>
          </div>
        </section>

        <!-- 项目结构 -->
        <section class="report-section">
          <h2>6. 项目目录结构</h2>
          <pre class="code-block">bigdata-exp4-d-frontend/
├── src/
│   ├── api/                 # API 接口层
│   │   └── analysis.js      # 后端接口调用
│   ├── pages/              # 页面组件
│   │   ├── JobManagement.vue    # 任务管理页面
│   │   ├── AnalysisResult.vue   # 结果展示页面
│   │   └── Report.vue           # 报告页面
│   ├── router/              # 路由配置
│   │   └── index.js         # 路由定义
│   ├── App.vue              # 根组件
│   └── main.js              # 应用入口
├── index.html               # HTML 入口
├── package.json             # 项目依赖
├── vite.config.js           # Vite 配置
└── README.md                # 项目说明</pre>
        </section>

        <!-- 部署说明 -->
        <section class="report-section">
          <h2>7. 部署与运行</h2>
          <p><strong>开发环境运行：</strong></p>
          <pre class="code-block">npm install
npm run dev</pre>
          <p>访问 http://localhost:5173</p>
          <p style="margin-top: 15px"><strong>生产构建：</strong></p>
          <pre class="code-block">npm run build</pre>
          <p>生成的 dist 文件夹可部署到任何静态文件服务器</p>
        </section>

        <!-- 核心 API -->
        <section class="report-section">
          <h2>8. 核心 API 接口说明</h2>
          <table class="api-table">
            <thead>
              <tr>
                <th>接口</th>
                <th>方法</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>/api/analysis/jobs</td>
                <td>GET</td>
                <td>查询所有任务列表</td>
              </tr>
              <tr>
                <td>/api/analysis/jobs/{jobId}</td>
                <td>GET</td>
                <td>查询任务详情及状态</td>
              </tr>
              <tr>
                <td>/api/analysis/jobs/{jobId}/stats</td>
                <td>GET</td>
                <td>查询任务统计结果（支持 airlineCode、statHour 筛选）</td>
              </tr>
              <tr>
                <td>/api/analysis/jobs</td>
                <td>POST</td>
                <td>提交分析任务（multipart/form-data）</td>
              </tr>
              <tr>
                <td>/api/analysis/runtime/bigdata</td>
                <td>DELETE</td>
                <td>关闭 Bigdata 运行环境</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- 使用场景示例 -->
        <section class="report-section">
          <h2>9. 典型使用场景</h2>
          <p><strong>场景1：航班延误分析</strong></p>
          <ul class="list-content">
            <li>上传包含航班数据的 GDS 日志</li>
            <li>系统自动处理并统计各航空公司的延误情况</li>
            <li>通过柱状图和折线图直观展示不同时段各航空公司的延误数据</li>
            <li>支持按航空公司或时间段进行深度分析</li>
          </ul>
          <p style="margin-top: 15px"><strong>场景2：数据质量监控</strong></p>
          <ul class="list-content">
            <li>对比成功、延误、取消三类航班的数据比例</li>
            <li>通过饼图直观展示各航空公司的数据分布</li>
            <li>识别异常数据和质量问题</li>
          </ul>
        </section>

        <!-- 总结 -->
        <section class="report-section">
          <h2>10. 总结</h2>
          <p>
            D 模块作为整个大数据实验的展示层，承担了将复杂的数据处理结果转化为直观可视化信息的职责。
            通过现代化的前端框架和丰富的图表库，为用户提供了友好的数据分析界面。
            该模块充分展示了大数据处理从采集、处理、存储到展示的完整流程。
          </p>
        </section>
      </div>
    </el-card>
  </div>
</template>

<script setup>
// 报告页面纯展示，无需交互逻辑
</script>

<style scoped>
.report-page {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.box-card {
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.report-content {
  line-height: 1.8;
  color: #333;
}

.report-section {
  margin-bottom: 40px;
  padding-bottom: 30px;
  border-bottom: 1px solid #eee;
}

.report-section:last-child {
  border-bottom: none;
}

.report-section h2 {
  font-size: 20px;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 2px solid #667eea;
}

.report-section p {
  margin-bottom: 15px;
}

.list-content {
  margin-left: 20px;
  margin-bottom: 15px;
}

.list-content li {
  margin-bottom: 10px;
}

.architecture-flow {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin: 20px 0;
  padding: 20px;
  background: #f5f7fa;
  border-radius: 6px;
}

.flow-item {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 10px 20px;
  border-radius: 6px;
  font-weight: bold;
  white-space: nowrap;
}

.flow-arrow {
  font-size: 20px;
  color: #667eea;
  font-weight: bold;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin: 20px 0;
}

.feature-card {
  background: #f5f7fa;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.feature-card h4 {
  margin-bottom: 10px;
  color: #333;
}

.feature-card p {
  margin: 0;
  font-size: 14px;
  color: #666;
}

.code-block {
  background: #2c3e50;
  color: #ecf0f1;
  padding: 15px;
  border-radius: 6px;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  line-height: 1.5;
  margin: 15px 0;
}

.api-table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
}

.api-table th,
.api-table td {
  border: 1px solid #dcdfe6;
  padding: 12px 15px;
  text-align: left;
}

.api-table th {
  background: #f5f7fa;
  font-weight: bold;
  color: #333;
}

.api-table tr:hover {
  background: #f9f9f9;
}

@media (max-width: 768px) {
  .report-section h2 {
    font-size: 18px;
  }

  .architecture-flow {
    flex-direction: column;
    gap: 5px;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
