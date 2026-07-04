import { useState, useCallback } from 'react'
import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'
import ImageCard from '../components/cards/ImageCard'
import CategoryFilter from '../components/common/CategoryFilter'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import ErrorState from '../components/common/ErrorState'
import { quoteService } from '../services/quoteService'
import { categoryService } from '../services/categoryService'
import { useFetch, extractList } from '../utils/useFetch'

function QuoteImages() {
  const [category, setCategory] = useState('')

  const categories = useFetch(() => categoryService.getAll({ type: 'quote' }), [])
  const quotes = useFetch(
    () => quoteService.getAll({ category: category || undefined }),
    [category],
  )

  const handleCategoryChange = useCallback((slug) => setCategory(slug), [])

  return (
    <>
      <SEOHead
        title="Quote Images"
        description="Download Gujarati quote images and share on WhatsApp."
      />

      <div className="page-header mb-4">
        <h1 className="page-title h2">Quote Images</h1>
        <p className="text-muted mb-0">Gujarati quotes and quote image collection</p>
      </div>

      <CategoryFilter
        categories={extractList(categories.data)}
        activeSlug={category}
        onChange={handleCategoryChange}
        className="mb-4"
      />

      <GoogleAd slot="incontent" className="mb-4" />

      {quotes.loading ? (
        <LoadingSpinner />
      ) : quotes.error ? (
        <ErrorState message={quotes.error} onRetry={quotes.refetch} />
      ) : extractList(quotes.data).length === 0 ? (
        <EmptyState title="No quote images found" />
      ) : (
        <div className="row g-3 g-md-4">
          {extractList(quotes.data).map((item) => (
            <div key={item.id || item.slug} className="col-6 col-md-4 col-lg-3">
              <ImageCard item={item} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default QuoteImages
