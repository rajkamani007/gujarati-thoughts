import api from '../api/axios'

export const extractData = (response) => response?.data?.data ?? response?.data ?? null

export const extractList = (response) => {
  const data = extractData(response)
  return Array.isArray(data) ? data : []
}

export const extractPagination = (response) => {
  const meta = response?.data?.meta ?? {}
  return {
    currentPage: meta.current_page ?? 1,
    lastPage: meta.last_page ?? 1,
    perPage: meta.per_page ?? 15,
    total: meta.total ?? 0,
  }
}

export const extractError = (error) => {
  const data = error?.response?.data
  if (data?.errors) {
    return Object.values(data.errors).flat().join(' ')
  }
  return data?.message || error?.message || 'Something went wrong'
}

export const buildFormData = (values, fileFields = []) => {
  const formData = new FormData()

  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return

    if (fileFields.includes(key)) {
      if (value instanceof File) {
        formData.append(key, value)
      }
      return
    }

    if (Array.isArray(value)) {
      value.forEach((item) => formData.append(`${key}[]`, item))
      return
    }

    formData.append(key, value)
  })

  return formData
}

export const parseTagsInput = (value) =>
  value
    ? value
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean)
    : []

export const tagsToInput = (tags) => (Array.isArray(tags) ? tags.join(', ') : '')

export const CATEGORY_TYPES = [
  { value: 'quote', label: 'Quote' },
  { value: 'video_status', label: 'Video Status' },
  { value: 'blog', label: 'Blog' },
  { value: 'wallpaper', label: 'Wallpaper' },
]

export const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
]

export const createResource = (url, data) => api.post(url, data)

export const updateResource = (url, data) => {
  if (data instanceof FormData) {
    data.append('_method', 'PUT')
    return api.post(url, data)
  }
  return api.put(url, data)
}

export const deleteResource = (url) => api.delete(url)
