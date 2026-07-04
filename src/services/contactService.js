import api from '../api/axios'

export const contactService = {
  submit: (data) => api.post('/contact', data),
}
