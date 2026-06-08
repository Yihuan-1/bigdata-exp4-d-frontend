<template>
  <div class="analysis-result">
    <el-card class="box-card">
      <template #header>
        <div class="card-header">
          <span class="title">📈 分析结果</span>
          <div class="controls">
            <el-select v-model="selectedJobId" placeholder="选择任务" style="width: 250px; margin-right: 10px" @change="loadStats">
              <el-option
                v-for="job in jobs"
                :key="job.id"
                :label="`${job.id.slice(0, 8)}... (${formatStatus(job.status)})`"
                :value="job.id"
              ></el-option>
            </el-select>
            <el-button type="primary" @click="loadStats" :loading="loading">刷新</el-button>
          </div>
        </div>
      </template>

      <div v-if="!selectedJobId" class="empty-state">
        <p>请先从左侧任务列表中选择一个已完成的任务</p>
      </div>

      <div v-else>
        <!-- 筛选区域 -->
        <div class="filter-section">
          <el-form :model="filters" label-width="100px">
            <el-row :gutter="20">
              <el-col :xs="24" :sm="12" :md="8">
                <el-form-item label="航空公司">
                  <el-input v-model="filters.airlineCode" placeholder="如: CA, MU, CZ" @change="loadStats" clearable></el-input>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :md="8">
                <el-form-item label="统计小时">
                  <el-input v-model="filters.statHour" placeholder="如: 2018-08-30 19" @change="loadStats" clearable></el-input>
                </el-form-item>
              </el-col>
              <el-col :xs="24" :sm="12" :md="8">
                <el-button type="primary" @click="loadStats" :loading="loading">查询</el-button>
              </el-col>
            </el-row>
          </el-form>
        </div>

        <!-- 统计概览 -->
        <div class="stats-overview">
          <el-row :gutter="20">
            <el-col :xs="24" :sm="12" :md="6">
              <div class="stat-card">
                <div class="stat-value">{{ totalCount }}</div>
                <div class="stat-label">总记录数</div>
              </div>
            </el-col>
            <el-col :xs="24" :sm="12" :md="6">
              <div class="stat-card">
                <div class="stat-value">{{ uniqueAirlines }}</div>
                <div class="stat-label">航空公司数</div>
              </div>
            </el-col>
            <el-col :xs="24" :sm="12" :md="6">
              <div class="stat-card">
                <div class="stat-value">{{ successCount }}</div>
                <div class="stat-label">成功航班数</div>
              </div>
            </el-col>
            <el-col :xs="24" :sm="12" :md="6">
              <div class="stat-card">
                <div class="stat-value">{{ (successRate * 100).toFixed(2) }}%</div>
                <div class="stat-label">成功率</div>
              </div>
            </el-col>
          </el-row>
        </div>

        <!-- 图表区域 -->
        <el-row :gutter="20" style="margin-top: 30px">
          <el-col :xs="24" :md="12">
            <el-card class="chart-card">
              <template #header>
                <div class="chart-header">航空公司统计 (柱状图)</div>
              </template>
              <div id="chart-airline-bar" style="height: 400px"></div>
            </el-card>
          </el-col>
          <el-col :xs="24" :md="12">
            <el-card class="chart-card">
              <template #header>
                <div class="chart-header">航空公司分布 (饼图)</div>
              </template>
              <div id="chart-airline-pie" style="height: 400px"></div>
            </el-card>
          </el-col>
        </el-row>

        <el-row :gutter="20" style="margin-top: 20px">
          <el-col :xs="24">
            <el-card class="chart-card">
              <template #header>
                <div class="chart-header">时间序列趋势 (折线图)</div>
              </template>
              <div id="chart-time-line" style="height: 400px"></div>
            </el-card>
          </el-col>
        </el-row>

        <!-- 数据表格 -->
        <el-card class="box-card" style="margin-top: 20px">
          <template #header>
            <div class="card-header">
              <span class="title">📊 详细数据</span>
            </div>
          </template>
          <el-table :data="tableData" stripe border :default-sort="{ prop: 'statHour', order: 'descending' }">
            <el-table-column prop="statHour" label="统计时间" width="180" sortable></el-table-column>
            <el-table-column prop="airlineCode" label="航空公司" width="120" sortable></el-table-column>
            <el-table-column prop="successCount" label="成功数" width="100" sortable></el-table-column>
            <el-table-column prop="delayCount" label="延误数" width="100" sortable></el-table-column>
            <el-table-column prop="cancelCount" label="取消数" width="100" sortable></el-table-column>
            <el-table-column prop="totalCount" label="总数" width="100" sortable></el-table-column>
            <el-table-column label="成功率" width="100" :formatter="formatSuccessRate" sortable></el-table-column>
          </el-table>
        </el-card>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import * as echarts from 'echarts'
import { ElMessage } from 'element-plus'
import { getJobs, getJobStats } from '../api/analysis'
import { useRoute } from 'vue-router'

const route = useRoute()

const jobs = ref([])
const selectedJobId = ref(route.query.jobId || '')
const stats = ref([])
const loading = ref(false)
const filters = ref({
  airlineCode: '',
  statHour: ''
})

const tableData = computed(() => stats.value)

const totalCount = computed(() => stats.value.reduce((sum, item) => sum + (item.totalCount || 0), 0))

const successCount = computed(() => stats.value.reduce((sum, item) => sum + (item.successCount || 0), 0))

const successRate = computed(() => totalCount.value === 0 ? 0 : successCount.value / totalCount.value)

const uniqueAirlines = computed(() => new Set(stats.value.map(item => item.airlineCode)).size)

const statusMap = {
  'PENDING': '待处理',
  'RUNNING_A': '运行中',
  'RUNNING_B': '运行中',
  'IMPORTING': '导入中',
  'SUCCESS': '成功',
  'FAILED': '失败'
}

const formatStatus = (status) => statusMap[status] || status

const formatSuccessRate = (row) => {
  const rate = row.totalCount === 0 ? 0 : (row.successCount / row.totalCount) * 100
  return rate.toFixed(2) + '%'
}

const loadJobs = async () => {
  try {
    const response = await getJobs()
    jobs.value = response.data.data || []
  } catch (error) {
    ElMessage.error('加载任务失败: ' + error.message)
  }
}

const loadStats = async () => {
  if (!selectedJobId.value) {
    ElMessage.warning('请先选择任务')
    return
  }

  loading.value = true
  try {
    const params = {}
    if (filters.value.airlineCode) params.airlineCode = filters.value.airlineCode
    if (filters.value.statHour) params.statHour = filters.value.statHour

    const response = await getJobStats(selectedJobId.value, params)
    stats.value = response.data.data || []
    
    setTimeout(() => {
      renderCharts()
    }, 100)
  } catch (error) {
    ElMessage.error('加载统计数据失败: ' + error.message)
  } finally {
    loading.value = false
  }
}

const renderCharts = () => {
  renderAirlineBarChart()
  renderAirlinePieChart()
  renderTimeLineChart()
}

const renderAirlineBarChart = () => {
  const airlineData = {}
  stats.value.forEach(item => {
    if (!airlineData[item.airlineCode]) {
      airlineData[item.airlineCode] = 0
    }
    airlineData[item.airlineCode] += item.successCount || 0
  })

  const chart = echarts.init(document.getElementById('chart-airline-bar'))
  chart.setOption({
    title: { text: '' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: Object.keys(airlineData)
    },
    yAxis: { type: 'value' },
    series: [{
      data: Object.values(airlineData),
      type: 'bar',
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#83bff6' },
          { offset: 0.5, color: '#188df0' },
          { offset: 1, color: '#188df0' }
        ])
      }
    }]
  })
}

const renderAirlinePieChart = () => {
  const airlineData = {}
  stats.value.forEach(item => {
    if (!airlineData[item.airlineCode]) {
      airlineData[item.airlineCode] = 0
    }
    airlineData[item.airlineCode] += item.totalCount || 0
  })

  const pieData = Object.entries(airlineData).map(([name, value]) => ({
    name,
    value
  }))

  const chart = echarts.init(document.getElementById('chart-airline-pie'))
  chart.setOption({
    tooltip: { trigger: 'item' },
    legend: { orient: 'vertical', left: 'left' },
    series: [{
      name: '航班数量',
      type: 'pie',
      radius: '50%',
      data: pieData,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  })
}

const renderTimeLineChart = () => {
  const timeData = {}
  stats.value.forEach(item => {
    if (!timeData[item.statHour]) {
      timeData[item.statHour] = { success: 0, delay: 0, cancel: 0 }
    }
    timeData[item.statHour].success += item.successCount || 0
    timeData[item.statHour].delay += item.delayCount || 0
    timeData[item.statHour].cancel += item.cancelCount || 0
  })

  const hours = Object.keys(timeData).sort()
  const successData = hours.map(h => timeData[h].success)
  const delayData = hours.map(h => timeData[h].delay)
  const cancelData = hours.map(h => timeData[h].cancel)

  const chart = echarts.init(document.getElementById('chart-time-line'))
  chart.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['成功', '延误', '取消'] },
    xAxis: {
      type: 'category',
      data: hours
    },
    yAxis: { type: 'value' },
    series: [
      {
        name: '成功',
        data: successData,
        type: 'line',
        smooth: true,
        itemStyle: { color: '#67C23A' }
      },
      {
        name: '延误',
        data: delayData,
        type: 'line',
        smooth: true,
        itemStyle: { color: '#E6A23C' }
      },
      {
        name: '取消',
        data: cancelData,
        type: 'line',
        smooth: true,
        itemStyle: { color: '#F56C6C' }
      }
    ]
  })
}

onMounted(() => {
  loadJobs()
  if (selectedJobId.value) {
    loadStats()
  }
})
</script>

<style scoped>
.analysis-result {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.controls {
  display: flex;
  gap: 10px;
}

.empty-state {
  text-align: center;
  padding: 50px 20px;
  color: #909399;
}

.filter-section {
  padding: 15px;
  background: #f5f7fa;
  border-radius: 4px;
  margin-bottom: 20px;
}

.stats-overview {
  margin-top: 20px;
}

.stat-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
}

.chart-card {
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.chart-header {
  font-weight: bold;
  color: #333;
}

.box-card {
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

@media (max-width: 768px) {
  .card-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .controls {
    width: 100%;
    flex-direction: column;
  }
}
</style>
