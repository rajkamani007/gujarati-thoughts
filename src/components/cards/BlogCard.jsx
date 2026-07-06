import { Link } from 'react-router-dom'
import { formatDate, getImageUrl, getExcerpt, truncateText } from '../../utils/format'

function BlogCard({ item }) {
  const slug = item.slug || item.id
  const imageUrl = getImageUrl(item)
  const excerpt = getExcerpt(item)

  return (
    <article className="card h-100 content-card shadow-sm">
      <Link to={`/blog/${slug}`} className="text-decoration-none">
        <div className="card-img-wrapper">
          <img
            src={imageUrl}
            className="card-img-top"
            alt={item.title || 'Blog Post'}
            loading="lazy"
          />
        </div>
        <div className="card-body d-flex flex-column">
          <h2 className="card-title h6 text-dark mb-1">{item.title}</h2>
          {excerpt && (
            <p className="card-text text-muted small flex-grow-1">{truncateText(excerpt, 100)}</p>
          )}
          {item.created_at && (
            <time className="text-muted small" dateTime={item.created_at}>
              {formatDate(item.created_at)}
            </time>
          )}
        </div>
      </Link>
    </article>
  )
}

export default BlogCard
