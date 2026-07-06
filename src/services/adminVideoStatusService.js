import { createResource, deleteResource, updateResource } from '../utils/adminHelpers'
import api from '../api/axios'

const base = '/v1/admin/video-statuses'

export const adminVideoStatusService = {
  getAll: (params = {}) => api.get(base, { params }),
  getById: (id) => api.get(`${base}/${id}`),
  create: (data) => createResource(base, data),
  update: (id, data) => updateResource(`${base}/${id}`, data),
  remove: (id) => deleteResource(`${base}/${id}`),
}
