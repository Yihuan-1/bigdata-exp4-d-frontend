import axios from 'axios'

const API_BASE = '/api'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000
})

// 查询所有任务
export const getJobs = () => {
  return api.get('/analysis/jobs')
}

// 查询任务详情
export const getJobById = (jobId) => {
  return api.get(`/analysis/jobs/${jobId}`)
}

// 查询任务统计结果
export const getJobStats = (jobId, params = {}) => {
  return api.get(`/analysis/jobs/${jobId}/stats`, { params })
}

// 提交分析任务
export const submitJob = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/analysis/jobs', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

// 关闭运行环境
export const shutdownRuntime = () => {
  return api.delete('/analysis/runtime/bigdata')
}

export default api
