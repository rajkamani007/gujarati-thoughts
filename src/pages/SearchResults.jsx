import { useSearchParams, Link } from 'react-router-dom'
import SEOHead from '../components/common/SEOHead'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import ErrorState from '../components/common/ErrorState'
import api from '../api/axios'
import { useFetch, extractList } from '../utils/useFetch'

const TYPE_LABELS = {
  quote: 'Quote',
  video: 'Video',
  festival: 'Festival',
  blog: 'Blog',
  wallpaper: 'Wallpaper',
}

const TYPE_PATHS = {
  quote: '/detail/quote',
  video: '/detail/video',
  festival: '/detail/festival',
  blog: '/blog',
  wallpaper: '/detail/wallpaper',
}

function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const { data, loading, error, refetch } = useFetch(
    () => (query ? api.get('/search', { params: { q: query } }) : Promise.resolve({ data: [] })),
    [query],
  )

  const results = extractList(data)

  return (
    <>
      <SEOHead title={`Search: ${query}`} description={`Search results for "${query}"`} />

      <div className="page-header mb-4">
        <h1 className="page-title h2">Search Results</h1>
        {query && <p className="text-muted mb-0">{results.length} results for "{query}"</p>}
      </div>

      {!query ? (
        <EmptyState title="Enter a search term" message="Use the search bar above to find content" />
      ) : loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : results.length === 0 ? (
        <EmptyState title="No results found" message="Try a different search term" />
      ) : (
        <div className="list-group">
          {results.map((item) => {
            const type = item.type || 'quote'
            const slug = item.slug || item.id
            const path = `${TYPE_PATHS[type] || '/detail/quote'}/${slug}`

            return (
              <Link
                key={`${type}-${slug}`}
                to={path}
                className="list-group-item list-group-item-action"
              >
                <div className="d-flex w-100 justify-content-between align-items-start">
                  <h2 className="h6 mb-1">{item.title || item.text?.slice(0, 60)}</h2>
                  <span className="badge bg-primary">{TYPE_LABELS[type] || type}</span>
                </div>
                {item.excerpt && <p className="mb-0 small text-muted">{item.excerpt}</p>}
              </Link>
            )
          })}
        </div>
      )}
    </>
  )
}

export default SearchResults
