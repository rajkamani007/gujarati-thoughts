import api from '../api/axios'

const base = '/v1/blogs'

export const blogService = {
  getAll: (params = {}) => api.get(base, { params }),
  getBySlug: (slug) => api.get(`${base}/${slug}`),
  getRelated: (item) =>
    api.get(base, {
      params: {
        category: item?.category?.slug,
        per_page: 4,
      },
    }),
}
