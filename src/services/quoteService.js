import api from '../api/axios'

export const quoteService = {
  getAll: (params = {}) => api.get('/quotes', { params }),
  getById: (id) => api.get(`/quotes/${id}`),
  getBySlug: (slug) => api.get(`/quotes/slug/${slug}`),
  getRelated: (id) => api.get(`/quotes/${id}/related`),
}
