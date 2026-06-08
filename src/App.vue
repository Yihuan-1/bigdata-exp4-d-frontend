<template>
  <el-container class="app-container">
    <el-header class="app-header">
      <div class="header-title">
        <h1>🔬 GDS 大数据实验 D 模块</h1>
        <p>前端可视化与实验报告</p>
      </div>
    </el-header>
    <el-container>
      <el-aside class="app-aside">
        <el-menu router active-text-color="#409eff" :default-active="activeMenu">
          <el-menu-item index="/" @click="activeMenu = '/'">
            <span>📊 任务管理</span>
          </el-menu-item>
          <el-menu-item index="/analysis" @click="activeMenu = '/analysis'">
            <span>📈 分析结果</span>
          </el-menu-item>
          <el-menu-item index="/report" @click="activeMenu = '/report'">
            <span>📄 实验报告</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-main class="app-main">
        <router-view></router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref } from 'vue'

const activeMenu = ref('/')
</script>

<style scoped>
.app-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px 30px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.header-title h1 {
  margin: 0;
  font-size: 28px;
  font-weight: bold;
}

.header-title p {
  margin: 5px 0 0 0;
  font-size: 14px;
  opacity: 0.9;
}

.app-aside {
  width: 200px;
  background: #f5f7fa;
  border-right: 1px solid #dcdfe6;
}

.app-main {
  flex: 1;
  overflow-y: auto;
  background: #fafbfc;
  padding: 20px;
}
</style>
