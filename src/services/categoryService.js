import api from '../api/axios'

export const categoryService = {
  getAll: (params = {}) => api.get('/categories', { params }),
  getBySlug: (slug, params = {}) => api.get(`/categories/${slug}`, { params }),
  getPosts: (slug, params = {}) => api.get(`/categories/${slug}/posts`, { params }),
}
