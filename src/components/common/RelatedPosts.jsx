import ImageCard from '../cards/ImageCard'
import VideoCard from '../cards/VideoCard'
import FestivalCard from '../cards/FestivalCard'
import BlogCard from '../cards/BlogCard'
import WallpaperCard from '../cards/WallpaperCard'

const CARD_MAP = {
  quote: ImageCard,
  video: VideoCard,
  festival: FestivalCard,
  blog: BlogCard,
  wallpaper: WallpaperCard,
}

function RelatedPosts({ title = 'Related Posts', items = [], type = 'quote' }) {
  if (!items.length) return null

  const CardComponent = CARD_MAP[type] || ImageCard

  return (
    <section className="related-posts mt-5">
      <h2 className="section-title h4 mb-4">{title}</h2>
      <div className="row g-3 g-md-4">
        {items.map((item) => (
          <div key={item.id || item.slug} className="col-6 col-md-4 col-lg-3">
            <CardComponent item={item} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default RelatedPosts
