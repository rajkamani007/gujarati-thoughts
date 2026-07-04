import { Link } from 'react-router-dom'
import { getImageUrl, truncateText } from '../../utils/format'

function FestivalCard({ item }) {
  const slug = item.slug || item.id
  const imageUrl = getImageUrl(item)

  return (
    <article className="card h-100 content-card shadow-sm">
      <Link to={`/detail/festival/${slug}`} className="text-decoration-none">
        <div className="card-img-wrapper">
          <img
            src={imageUrl}
            className="card-img-top"
            alt={item.title || 'Festival Post'}
            loading="lazy"
          />
        </div>
        <div className="card-body">
          <h2 className="card-title h6 text-dark mb-1">{item.title || 'Festival Post'}</h2>
          {item.description && (
            <p className="card-text text-muted small mb-0">{truncateText(item.description, 80)}</p>
          )}
        </div>
      </Link>
    </article>
  )
}

export default FestivalCard
