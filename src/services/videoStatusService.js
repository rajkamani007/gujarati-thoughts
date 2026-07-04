import api from '../api/axios'

export const videoStatusService = {
  getAll: (params = {}) => api.get('/video-status', { params }),
  getById: (id) => api.get(`/video-status/${id}`),
  getBySlug: (slug) => api.get(`/video-status/slug/${slug}`),
  getRelated: (id) => api.get(`/video-status/${id}/related`),
}
