import { useParams } from 'react-router-dom'
import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'
import ImageCard from '../components/cards/ImageCard'
import VideoCard from '../components/cards/VideoCard'
import FestivalCard from '../components/cards/FestivalCard'
import BlogCard from '../components/cards/BlogCard'
import WallpaperCard from '../components/cards/WallpaperCard'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import ErrorState from '../components/common/ErrorState'
import { categoryService } from '../services/categoryService'
import { useFetch, extractList } from '../utils/useFetch'

const CARD_MAP = {
  quote: ImageCard,
  video: VideoCard,
  festival: FestivalCard,
  blog: BlogCard,
  wallpaper: WallpaperCard,
}

function Category() {
  const { slug } = useParams()

  const category = useFetch(() => categoryService.getBySlug(slug), [slug])
  const posts = useFetch(() => categoryService.getPosts(slug), [slug])

  const cat = category.data?.data ?? category.data
  const items = extractList(posts.data)
  const type = cat?.type || items[0]?.type || 'quote'
  const CardComponent = CARD_MAP[type] || ImageCard

  if (category.loading || posts.loading) return <LoadingSpinner />
  if (category.error) return <ErrorState message={category.error} onRetry={category.refetch} />
  if (posts.error) return <ErrorState message={posts.error} onRetry={posts.refetch} />

  return (
    <>
      <SEOHead
        title={cat?.name || slug}
        description={cat?.description || `${cat?.name || slug} category`}
      />

      <div className="page-header mb-4">
        <h1 className="page-title h2">{cat?.name || slug}</h1>
        {cat?.description && <p className="text-muted mb-0">{cat.description}</p>}
      </div>

      <GoogleAd slot="incontent" className="mb-4" />

      {items.length === 0 ? (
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
