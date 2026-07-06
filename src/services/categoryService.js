import api from '../api/axios'

const base = '/v1/categories'

export const categoryService = {
  getAll: (params = {}) => api.get(base, { params }),
  getBySlug: (slug) => api.get(`${base}/${slug}`),
}
