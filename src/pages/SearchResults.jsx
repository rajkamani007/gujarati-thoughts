import { useSearchParams, Link } from 'react-router-dom'
import SEOHead from '../components/common/SEOHead'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import ErrorState from '../components/common/ErrorState'
import { searchService } from '../services/searchService'
import { useFetch } from '../utils/useFetch'
import { getQuoteText, getExcerpt } from '../utils/format'

const TYPE_LABELS = {
  quote: 'Quote',
  video: 'Video',
  blog: 'Blog',
  wallpaper: 'Wallpaper',
}

const TYPE_PATHS = {
  quote: '/detail/quote',
  video: '/detail/video',
  blog: '/blog',
  wallpaper: '/detail/wallpaper',
}

function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const { data, loading, error, refetch } = useFetch(
    () => (query ? searchService.search(query) : Promise.resolve([])),
    [query],
  )

  const results = Array.isArray(data) ? data : []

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
            const subtitle = getExcerpt(item) || getQuoteText(item)

            return (
              <Link
                key={`${type}-${slug}`}
                to={path}
                className="list-group-item list-group-item-action"
              >
                <div className="d-flex w-100 justify-content-between align-items-start">
                  <h2 className="h6 mb-1">{item.title || getQuoteText(item)?.slice(0, 60)}</h2>
                  <span className="badge bg-primary">{TYPE_LABELS[type] || type}</span>
                </div>
                {subtitle && <p className="mb-0 small text-muted">{subtitle}</p>}
              </Link>
            )
          })}
        </div>
      )}
    </>
  )
}

export default SearchResults
