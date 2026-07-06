export function formatDate(dateString) {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function truncateText(text, maxLength = 120) {
  if (!text || text.length <= maxLength) return text || ''
  return `${text.slice(0, maxLength).trim()}...`
}

export function getQuoteText(item) {
  return item?.quote_text || item?.text || item?.quote || ''
}

export function getExcerpt(item) {
  return item?.short_description || item?.excerpt || item?.description || ''
}

export function getImageUrl(item, fallback = 'https://placehold.co/600x600/e2e8f0/64748b?text=Gujarati+Content') {
  const url = item?.image || item?.thumbnail || item?.image_url
  if (!url) return fallback
  if (url.startsWith('http') || url.startsWith('data:')) return url

  const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/api\/?$/, '')

  if (url.startsWith('/uploads/') || url.startsWith('uploads/')) {
    const path = url.startsWith('/') ? url : `/${url}`
    return `${apiBase}${path}`
  }
  if (url.startsWith('/storage/')) {
    return `${apiBase}${url}`
  }
  if (url.startsWith('/')) return url

  return `${apiBase}/storage/${url}`
}
