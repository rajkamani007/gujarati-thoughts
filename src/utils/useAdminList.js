import { useCallback, useEffect, useState } from 'react'
import { extractError, extractList, extractPagination } from './adminHelpers'

const EMPTY_PARAMS = {}

export function useAdminList(service, options = {}) {
  const { perPage = 10, extraParams } = options
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [pagination, setPagination] = useState({ currentPage: 1, lastPage: 1, total: 0 })

  // Stable key so inline extraParams objects don't cause infinite re-fetches
  const extraParamsKey = JSON.stringify(extraParams ?? null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params = extraParamsKey === 'null' ? EMPTY_PARAMS : JSON.parse(extraParamsKey)
      const response = await service.getAll({
        page,
        per_page: perPage,
        search: search || undefined,
        ...params,
      })
      setItems(extractList(response))
      setPagination(extractPagination(response))
    } catch (error) {
      console.error('Failed to load admin list:', error)
    } finally {
      setLoading(false)
    }
  }, [service, page, perPage, search, extraParamsKey])

  useEffect(() => {
    load()
  }, [load])

  const refresh = useCallback(() => load(), [load])

  return {
    items,
    loading,
    page,
    setPage,
    search,
    setSearch,
    pagination,
    refresh,
  }
}

export { extractError }
