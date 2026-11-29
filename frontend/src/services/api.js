const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

class ApiService {
  constructor(baseUrl = API_BASE_URL) {
    this.baseUrl = baseUrl
    this.token = localStorage.getItem('edupath_token')
  }

  setToken(token) {
    this.token = token
    if (token) {
      localStorage.setItem('edupath_token', token)
    } else {
      localStorage.removeItem('edupath_token')
    }
  }

  getToken() {
    return this.token
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`

    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    }

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    const config = {
      ...options,
      headers,
    }

    try {
      const response = await fetch(url, config)

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        const error = new Error(errorData.detail || `HTTP error! status: ${response.status}`)
        error.status = response.status
        error.data = errorData
        throw error
      }

      if (response.status === 204) {
        return undefined
      }

      return await response.json()
    } catch (error) {
      console.error(`API Error [${endpoint}]:`, error)
      throw error
    }
  }

  get(endpoint) {
    return this.request(endpoint, { method: 'GET' })
  }

  post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  patch(endpoint, data) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }

  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' })
  }

  // Auth methods
  async register(data) {
    const response = await this.post('/api/auth/register', data)
    if (response.access_token) {
      this.setToken(response.access_token)
    }
    return response
  }

  async login(data) {
    const response = await this.post('/api/auth/login', data)
    if (response.access_token) {
      this.setToken(response.access_token)
    }
    return response
  }

  async logout() {
    this.setToken(null)
  }

  async getMe() {
    return this.get('/api/auth/me')
  }

  async healthCheck() {
    return this.get('/api/status')
  }

  // Moderator methods
  async getUsers() {
    return this.get('/api/mod/users')
  }

  async updateUserStatus(userId, status) {
    return this.patch(`/api/mod/users/${userId}/status`, { status })
  }

  // Admin methods
  async updateUserRole(userId, role) {
    return this.patch(`/api/admin/users/${userId}/role`, { role })
  }

  async getAdminDashboard() {
    return this.get('/api/admin/dashboard')
  }

  // Video methods
  async getVideos(category, academicLevel) {
    const params = new URLSearchParams()
    if (category) params.append('category', category)
    if (academicLevel) params.append('academic_level', academicLevel)
    const query = params.toString()
    return this.get(`/api/videos${query ? `?${query}` : ''}`)
  }

  async getVideoMetadata() {
    return this.get('/api/videos/metadata')
  }

  async getUploadSignature() {
    return this.post('/api/videos/upload-signature', {})
  }

  async createVideo(data) {
    return this.post('/api/videos', data)
  }

  async deleteVideo(videoId) {
    return this.delete(`/api/videos/${videoId}`)
  }
}

export const api = new ApiService()
export default api