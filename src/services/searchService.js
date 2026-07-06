import api from '../api/axios'
import { extractList } from '../utils/apiHelpers'

const SEARCH_RESOURCES = [
  { type: 'quote', path: '/v1/quotes' },
  { type: 'video', path: '/v1/video-statuses' },
  { type: 'blog', path: '/v1/blogs' },
  { type: 'wallpaper', path: '/v1/wallpapers' },
]

export const searchService = {
  search: async (q) => {
    const results = await Promise.allSettled(
      SEARCH_RESOURCES.map(async ({ type, path }) => {
        const response = await api.get(path, { params: { q, per_page: 5 } })
        return extractList(response).map((item) => ({ ...item, type }))
      }),
    )

    return results
      .filter((result) => result.status === 'fulfilled')
      .flatMap((result) => result.value)
  },
}
