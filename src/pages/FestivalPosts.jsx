import { useState } from 'react'
import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'
import FestivalCard from '../components/cards/FestivalCard'
import CategoryFilter from '../components/common/CategoryFilter'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import ErrorState from '../components/common/ErrorState'
import { festivalService } from '../services/festivalService'
import { categoryService } from '../services/categoryService'
import { useFetch, extractList } from '../utils/useFetch'

function FestivalPosts() {
  const [category, setCategory] = useState('')

  const categories = useFetch(() => categoryService.getAll({ type: 'festival' }), [])
  const festivals = useFetch(
    () => festivalService.getAll({ category: category || undefined }),
    [category],
  )

  return (
    <>
      <SEOHead
        title="Festival Posts"
        description="Gujarati festival posts for Diwali, Uttarayan, Holi and more."
      />

      <div className="page-header mb-4">
        <h1 className="page-title h2">Festival Posts</h1>
        <p className="text-muted mb-0">Greeting posts for festivals and celebrations</p>
      </div>

      <CategoryFilter
        categories={extractList(categories.data)}
        activeSlug={category}
        onChange={setCategory}
        className="mb-4"
      />

      <GoogleAd slot="incontent" className="mb-4" />

      {festivals.loading ? (
        <LoadingSpinner />
      ) : festivals.error ? (
        <ErrorState message={festivals.error} onRetry={festivals.refetch} />
      ) : extractList(festivals.data).length === 0 ? (
        <EmptyState title="No festival posts found" />
      ) : (
        <div className="row g-3 g-md-4">
          {extractList(festivals.data).map((item) => (
            <div key={item.id || item.slug} className="col-6 col-md-4 col-lg-3">
              <FestivalCard item={item} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default FestivalPosts
