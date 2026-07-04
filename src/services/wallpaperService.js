import api from '../api/axios'

export const wallpaperService = {
  getAll: (params = {}) => api.get('/wallpapers', { params }),
  getById: (id) => api.get(`/wallpapers/${id}`),
  getBySlug: (slug) => api.get(`/wallpapers/slug/${slug}`),
  getRelated: (id) => api.get(`/wallpapers/${id}/related`),
}
