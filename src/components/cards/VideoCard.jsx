import { Link } from 'react-router-dom'
import { getImageUrl } from '../../utils/format'

function VideoCard({ item }) {
  const slug = item.slug || item.id
  const thumbnail = getImageUrl(item)

  return (
    <article className="card h-100 content-card shadow-sm">
      <Link to={`/detail/video/${slug}`} className="text-decoration-none">
        <div className="card-img-wrapper position-relative">
          <img
            src={thumbnail}
            className="card-img-top"
            alt={item.title || 'Video Status'}
            loading="lazy"
          />
          <span className="video-play-badge">
            <i className="bi bi-play-circle-fill" aria-hidden="true" />
          </span>
        </div>
        <div className="card-body">
          <h2 className="card-title h6 text-dark mb-0">{item.title || 'Video Status'}</h2>
        </div>
      </Link>
    </article>
  )
}

export default VideoCard
