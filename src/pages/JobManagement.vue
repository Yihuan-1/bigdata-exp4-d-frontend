<template>
  <div class="job-management">
    <el-card class="box-card">
      <template #header>
        <div class="card-header">
          <span class="title">📋 任务管理</span>
        </div>
      </template>

      <!-- 上传区域 -->
      <div class="upload-section">
        <el-upload
          drag
          action="#"
          :auto-upload="false"
          @change="handleFileSelect"
          accept=".txt"
        >
          <el-icon class="el-icon--upload"><upload-filled /></el-icon>
          <div class="el-upload__text">
            拖拽或点击上传 GDS 日志文件 (.txt)
          </div>
        </el-upload>
        <el-button type="primary" @click="handleSubmit" :loading="submitting" style="margin-top: 15px">
          {{ submitting ? '提交中...' : '提交分析任务' }}
        </el-button>
      </div>

      <!-- 任务列表 -->
      <div class="jobs-section" style="margin-top: 30px">
        <el-button @click="loadJobs" :loading="loading" type="info" plain>
          🔄 刷新任务列表
        </el-button>

        <el-table :data="jobs" style="margin-top: 15px" stripe border>
          <el-table-column prop="id" label="任务ID" width="200" show-overflow-tooltip></el-table-column>
          <el-table-column prop="fileName" label="文件名" show-overflow-tooltip></el-table-column>
          <el-table-column prop="status" label="状态" width="120">
            <template #default="{ row }">
              <el-tag :type="getStatusType(row.status)">
                {{ formatStatus(row.status) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createdTime" label="创建时间" width="180" :formatter="formatTime"></el-table-column>
          <el-table-column label="操作" width="180" align="center">
            <template #default="{ row }">
              <el-button
                link
                type="primary"
                @click="viewJob(row.id)"
                :disabled="row.status === 'PENDING' || row.status === 'RUNNING_A' || row.status === 'RUNNING_B' || row.status === 'IMPORTING'"
              >
                查看结果
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'
import { submitJob, getJobs } from '../api/analysis'
import { useRouter } from 'vue-router'

const router = useRouter()

const jobs = ref([])
const selectedFile = ref(null)
const loading = ref(false)
const submitting = ref(false)

const statusMap = {
  'PENDING': '待处理',
  'RUNNING_A': '运行中 (A模块)',
  'RUNNING_B': '运行中 (B模块)',
  'IMPORTING': '导入中',
  'SUCCESS': '成功',
  'FAILED': '失败'
}

const statusTypeMap = {
  'PENDING': 'warning',
  'RUNNING_A': 'info',
  'RUNNING_B': 'info',
  'IMPORTING': 'info',
  'SUCCESS': 'success',
  'FAILED': 'danger'
}

const handleFileSelect = (file) => {
  selectedFile.value = file
}

const handleSubmit = async () => {
  if (!selectedFile.value) {
    ElMessage.warning('请先选择文件')
    return
  }

  submitting.value = true
  try {
    const response = await submitJob(selectedFile.value.raw)
    ElMessage.success('任务提交成功！')
    selectedFile.value = null
    await loadJobs()
  } catch (error) {
    ElMessage.error('任务提交失败: ' + error.message)
  } finally {
    submitting.value = false
  }
}

const loadJobs = async () => {
  loading.value = true
  try {
    const response = await getJobs()
    jobs.value = response.data.data || []
  } catch (error) {
    ElMessage.error('加载任务列表失败: ' + error.message)
  } finally {
    loading.value = false
  }
}

const formatStatus = (status) => {
  return statusMap[status] || status
}

const getStatusType = (status) => {
  return statusTypeMap[status] || 'info'
}

const formatTime = (row) => {
  return new Date(row.createdTime).toLocaleString('zh-CN')
}

const viewJob = (jobId) => {
  router.push(`/analysis?jobId=${jobId}`)
}

loadJobs()
</script>

<style scoped>
.job-management {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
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

.upload-section {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 6px;
  border: 2px dashed #dcdfe6;
}

.jobs-section {
  padding-top: 20px;
}

:deep(.el-upload-dragger) {
  border-color: #dcdfe6;
}

:deep(.el-upload-dragger:hover) {
  border-color: #409eff;
  background-color: #f5f7fa;
}
</style>
