import api from '../api/axios'

export const blogService = {
  getAll: (params = {}) => api.get('/blogs', { params }),
  getById: (id) => api.get(`/blogs/${id}`),
  getBySlug: (slug) => api.get(`/blogs/slug/${slug}`),
  getRelated: (id) => api.get(`/blogs/${id}/related`),
}
