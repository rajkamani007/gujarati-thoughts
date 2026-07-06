import { updateResource } from '../utils/adminHelpers'
import api from '../api/axios'

export const adminSettingService = {
  get: () => api.get('/v1/settings'),
  update: (data) => updateResource('/v1/admin/settings', data),
}
