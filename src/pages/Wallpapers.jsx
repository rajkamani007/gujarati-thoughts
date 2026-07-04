import { useState } from 'react'
import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'
import WallpaperCard from '../components/cards/WallpaperCard'
import CategoryFilter from '../components/common/CategoryFilter'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import ErrorState from '../components/common/ErrorState'
import { wallpaperService } from '../services/wallpaperService'
import { categoryService } from '../services/categoryService'
import { useFetch, extractList } from '../utils/useFetch'

function Wallpapers() {
  const [category, setCategory] = useState('')

  const categories = useFetch(() => categoryService.getAll({ type: 'wallpaper' }), [])
  const wallpapers = useFetch(
    () => wallpaperService.getAll({ category: category || undefined }),
    [category],
  )

  return (
    <>
      <SEOHead
        title="Wallpapers"
        description="Download Gujarati and HD wallpapers for mobile and desktop."
      />

      <div className="page-header mb-4">
        <h1 className="page-title h2">Wallpapers</h1>
        <p className="text-muted mb-0">Download HD wallpaper collection</p>
      </div>

      <CategoryFilter
        categories={extractList(categories.data)}
        activeSlug={category}
        onChange={setCategory}
        className="mb-4"
      />

      <GoogleAd slot="incontent" className="mb-4" />

      {wallpapers.loading ? (
        <LoadingSpinner />
      ) : wallpapers.error ? (
        <ErrorState message={wallpapers.error} onRetry={wallpapers.refetch} />
      ) : extractList(wallpapers.data).length === 0 ? (
        <EmptyState title="No wallpapers found" />
      ) : (
        <div className="row g-3 g-md-4">
          {extractList(wallpapers.data).map((item) => (
            <div key={item.id || item.slug} className="col-6 col-md-4 col-lg-3">
              <WallpaperCard item={item} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default Wallpapers
