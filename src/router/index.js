import { createRouter, createWebHistory } from 'vue-router'
import JobManagement from '../pages/JobManagement.vue'
import AnalysisResult from '../pages/AnalysisResult.vue'
import Report from '../pages/Report.vue'

const routes = [
  {
    path: '/',
    component: JobManagement,
    meta: { title: '任务管理' }
  },
  {
    path: '/analysis',
    component: AnalysisResult,
    meta: { title: '分析结果' }
  },
  {
    path: '/report',
    component: Report,
    meta: { title: '实验报告' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
