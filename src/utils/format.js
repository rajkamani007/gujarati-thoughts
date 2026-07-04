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

export function getImageUrl(item, fallback = '/placeholder.jpg') {
  return item?.image || item?.thumbnail || item?.image_url || fallback
}
