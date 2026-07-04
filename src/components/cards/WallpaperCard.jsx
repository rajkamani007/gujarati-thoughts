import { Link } from 'react-router-dom'
import { getImageUrl } from '../../utils/format'

function WallpaperCard({ item }) {
  const slug = item.slug || item.id
  const imageUrl = getImageUrl(item)

  return (
    <article className="card h-100 content-card shadow-sm">
      <Link to={`/detail/wallpaper/${slug}`} className="text-decoration-none">
        <div className="card-img-wrapper wallpaper-img-wrapper">
          <img
            src={imageUrl}
            className="card-img-top"
            alt={item.title || 'Wallpaper'}
            loading="lazy"
          />
        </div>
        <div className="card-body py-2">
          <h2 className="card-title h6 text-dark mb-0">{item.title || 'Wallpaper'}</h2>
        </div>
      </Link>
    </article>
  )
}

export default WallpaperCard
