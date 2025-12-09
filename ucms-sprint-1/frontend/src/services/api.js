import axios from 'axios'

const API_BASE_URL = '/api'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth Service
export const authService = {
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password })
    return response.data
  },

  register: async (userData) => {
    const response = await api.post('/auth/register', userData)
    return response.data
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me')
    return response.data
  },
}

// Dashboard Service
export const dashboardService = {
  getOverview: async () => {
    const response = await api.get('/dashboard/overview')
    return response.data
  },

  getDepartment: async (department) => {
    const response = await api.get(`/dashboard/department?department=${department}`)
    return response.data
  },

  getMyKPI: async () => {
    const response = await api.get('/dashboard/my-kpi')
    return response.data
  },

  getMyAttendance: async () => {
    const response = await api.get('/dashboard/my-attendance')
    return response.data
  },
}

// Attendance Service
export const attendanceService = {
  getStudentToday: async () => {
    const response = await api.get('/attendance/student/today')
    return response.data
  },

  getFacultyToday: async () => {
    const response = await api.get('/attendance/faculty/today')
    return response.data
  },

  getStudentByDepartment: async (departmentId) => {
    const response = await api.get(`/attendance/student/department/${departmentId}`)
    return response.data
  },

  getFacultyByDepartment: async (departmentId) => {
    const response = await api.get(`/attendance/faculty/department/${departmentId}`)
    return response.data
  },

  getSummary: async () => {
    const response = await api.get('/attendance/summary')
    return response.data
  },
}

// Fee Service
export const feeService = {
  getSummary: async () => {
    const response = await api.get('/fees/summary')
    return response.data
  },

  getStudentFees: async (studentId) => {
    const response = await api.get(`/fees/student/${studentId}`)
    return response.data
  },

  getMonthly: async () => {
    const response = await api.get('/fees/monthly')
    return response.data
  },
}

// KPI Service
export const kpiService = {
  submit: async (kpiData) => {
    const response = await api.post('/kpi/submit', kpiData)
    return response.data
  },

  approve: async (kpiId, comments) => {
    const response = await api.post(`/kpi/approve/${kpiId}`, { comments })
    return response.data
  },

  reject: async (kpiId, comments) => {
    const response = await api.post(`/kpi/reject/${kpiId}`, { comments })
    return response.data
  },

  getFacultyKPIs: async (facultyId) => {
    const response = await api.get(`/kpi/faculty/${facultyId}`)
    return response.data
  },

  getMyKPIs: async () => {
    const response = await api.get('/kpi/my-kpi')
    return response.data
  },

  getPending: async () => {
    const response = await api.get('/kpi/pending')
    return response.data
  },

  getSummary: async () => {
    const response = await api.get('/kpi/summary')
    return response.data
  },

  getById: async (kpiId) => {
    const response = await api.get(`/kpi/${kpiId}`)
    return response.data
  },
}

// Training Material Service
export const materialService = {
  upload: async (formData) => {
    const response = await api.post('/materials/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  getAll: async () => {
    const response = await api.get('/materials/list')
    return response.data
  },

  getByCategory: async (category) => {
    const response = await api.get(`/materials/category/${category}`)
    return response.data
  },

  download: async (id) => {
    const response = await api.get(`/materials/download/${id}`, {
      responseType: 'blob',
    })
    return response.data
  },

  delete: async (id) => {
    const response = await api.delete(`/materials/${id}`)
    return response.data
  },
}

export default api