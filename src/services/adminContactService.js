import { deleteResource } from '../utils/adminHelpers'
import api from '../api/axios'

const base = '/v1/admin/contacts'

export const adminContactService = {
  getAll: (params = {}) => api.get(base, { params }),
  remove: (id) => deleteResource(`${base}/${id}`),
}
