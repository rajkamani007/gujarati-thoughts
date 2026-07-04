import api from '../api/axios'

export const festivalService = {
  getAll: (params = {}) => api.get('/festivals', { params }),
  getById: (id) => api.get(`/festivals/${id}`),
  getBySlug: (slug) => api.get(`/festivals/slug/${slug}`),
  getRelated: (id) => api.get(`/festivals/${id}/related`),
}
