import axios from 'axios'
import Cookies from 'js-cookie'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add token
apiClient.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('token')
      if (typeof window !== 'undefined') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

// API methods
const api = {
  get: (url, config = {}) => apiClient.get(url, config),
  post: (url, data, config = {}) => apiClient.post(url, data, config),
  put: (url, data, config = {}) => apiClient.put(url, data, config),
  patch: (url, data, config = {}) => apiClient.patch(url, data, config),
  delete: (url, config = {}) => apiClient.delete(url, config),
}

export default api

// Book-specific API functions
export const bookApi = {
  getAll: async (params = {}) => {
    const response = await api.get('/books', { params })
    return response
  },
  
  getOne: async (id) => {
    const response = await api.get(`/books/${id}`)
    return response
  },
  
  create: async (bookData) => {
    const response = await api.post('/books', bookData)
    return response
  },
  
  update: async (id, bookData) => {
    const response = await api.put(`/books/${id}`, bookData)
    return response
  },
  
  delete: async (id) => {
    const response = await api.delete(`/books/${id}`)
    return response
  },
  
  updateStatus: async (id, status) => {
    const response = await api.put(`/books/${id}`, { status })
    return response
  },
  
  getStats: async () => {
    const response = await api.get('/books/dashboard/stats')
    return response
  },
  
  getTags: async () => {
    const response = await api.get('/books/tags')
    return response
  },
}

// Auth API functions
export const authApi = {
  register: async (name, email, password) => {
    const response = await api.post('/auth/signup', { name, email, password })
    return response
  },
  
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password })
    return response
  },
  
  getMe: async () => {
    const response = await api.get('/auth/me')
    return response
  },
}
