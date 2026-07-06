export const extractData = (response) => response?.data?.data ?? response?.data ?? null

export const extractList = (response) => {
  if (Array.isArray(response)) return response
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

export const CATEGORY_TYPE_MAP = {
  quote: {
    cardType: 'quote',
    serviceKey: 'quote',
    detailPath: '/detail/quote',
    categoryParam: 'quote',
  },
  video_status: {
    cardType: 'video',
    serviceKey: 'video',
    detailPath: '/detail/video',
    categoryParam: 'video_status',
  },
  blog: {
    cardType: 'blog',
    serviceKey: 'blog',
    detailPath: '/blog',
    categoryParam: 'blog',
  },
  wallpaper: {
    cardType: 'wallpaper',
    serviceKey: 'wallpaper',
    detailPath: '/detail/wallpaper',
    categoryParam: 'wallpaper',
  },
}

export function filterRelatedItems(items, currentId) {
  return items.filter((item) => item.id !== currentId).slice(0, 4)
}
