import api from '../api/axios'

export const adminAuthService = {
  login: (payload) => api.post('/v1/auth/login', payload),
  logout: () => api.post('/v1/auth/logout'),
  me: () => api.get('/v1/auth/me'),
}
