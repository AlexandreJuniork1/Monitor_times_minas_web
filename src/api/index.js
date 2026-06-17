import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
})

export const teamsApi = {
  getAll: () => api.get('/teams'),
  getBySlug: (slug) => api.get(`/teams/${slug}`),
  getNews: (slug, params = {}) => api.get(`/teams/${slug}/news`, { params }),
}

export const newsApi = {
  getAll: (params = {}) => api.get('/news', { params }),
  getById: (id) => api.get(`/news/${id}`),
  create: (data) => api.post('/news', data),
  update: (id, data) => api.put(`/news/${id}`, data),
  delete: (id) => api.delete(`/news/${id}`),
}

export default api
