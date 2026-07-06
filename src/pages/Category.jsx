import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'
import ImageCard from '../components/cards/ImageCard'
import VideoCard from '../components/cards/VideoCard'
import BlogCard from '../components/cards/BlogCard'
import WallpaperCard from '../components/cards/WallpaperCard'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import ErrorState from '../components/common/ErrorState'
import { categoryService } from '../services/categoryService'
import { quoteService } from '../services/quoteService'
import { videoStatusService } from '../services/videoStatusService'
import { blogService } from '../services/blogService'
import { wallpaperService } from '../services/wallpaperService'
import { useFetch } from '../utils/useFetch'
import { CATEGORY_TYPE_MAP } from '../utils/apiHelpers'

const CARD_MAP = {
  quote: ImageCard,
  video: VideoCard,
  blog: BlogCard,
  wallpaper: WallpaperCard,
}

const SERVICE_MAP = {
  quote: quoteService,
  video: videoStatusService,
  blog: blogService,
  wallpaper: wallpaperService,
}

function Category() {
  const { slug } = useParams()
  const category = useFetch(() => categoryService.getBySlug(slug), [slug])
  const [items, setItems] = useState([])
  const [postsLoading, setPostsLoading] = useState(true)
  const [postsError, setPostsError] = useState(null)

  const cat = category.data
  const typeConfig = CATEGORY_TYPE_MAP[cat?.type] || CATEGORY_TYPE_MAP.quote
  const CardComponent = CARD_MAP[typeConfig.cardType] || ImageCard

  useEffect(() => {
    if (!slug || !cat?.type) return

    const service = SERVICE_MAP[typeConfig.cardType]
    if (!service) return

    setPostsLoading(true)
    setPostsError(null)

    service
      .getAll({ category: slug, per_page: 24 })
      .then((response) => {
        const list = response?.data?.data ?? []
        setItems(Array.isArray(list) ? list : [])
      })
      .catch((err) => {
        setPostsError(err.response?.data?.message || err.message || 'Failed to load posts')
      })
      .finally(() => setPostsLoading(false))
  }, [slug, cat?.type, typeConfig.cardType])

  if (category.loading) return <LoadingSpinner />
  if (category.error) return <ErrorState message={category.error} onRetry={category.refetch} />

  return (
    <>
      <SEOHead
        title={cat?.name || slug}
        description={cat?.seo?.description || `${cat?.name || slug} category`}
      />

      <div className="page-header mb-4">
        <h1 className="page-title h2">{cat?.name || slug}</h1>
        {cat?.seo?.description && <p className="text-muted mb-0">{cat.seo.description}</p>}
      </div>

      <GoogleAd slot="incontent" className="mb-4" />

      {postsLoading ? (
        <LoadingSpinner />
      ) : postsError ? (
        <ErrorState message={postsError} />
      ) : items.length === 0 ? (
        <EmptyState title="No posts in this category" />
      ) : (
        <div className="row g-3 g-md-4">
          {items.map((item) => (
            <div key={item.id || item.slug} className="col-6 col-md-4 col-lg-3">
              <CardComponent item={item} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default Category
