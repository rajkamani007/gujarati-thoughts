import { Link } from 'react-router-dom'
import { getImageUrl, truncateText, getQuoteText } from '../../utils/format'

function ImageCard({ item, linkPrefix = '/detail/quote' }) {
  const slug = item.slug || item.id
  const imageUrl = getImageUrl(item)
  const quoteText = getQuoteText(item)

  return (
    <article className="card h-100 content-card shadow-sm">
      <Link to={`${linkPrefix}/${slug}`} className="text-decoration-none">
        <div className="card-img-wrapper">
          <img
            src={imageUrl}
            className="card-img-top"
            alt={item.title || 'Quote Image'}
            loading="lazy"
          />
        </div>
        <div className="card-body">
          <h2 className="card-title h6 text-dark mb-1">{item.title || 'Quote Image'}</h2>
          {quoteText && (
            <p className="card-text text-muted small mb-0">{truncateText(quoteText, 80)}</p>
          )}
        </div>
      </Link>
    </article>
  )
}

export default ImageCard
