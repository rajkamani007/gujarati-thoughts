import { Link } from 'react-router-dom'
import { getQuoteText } from '../../utils/format'

function QuoteCard({ item }) {
  const slug = item.slug || item.id
  const quoteText = getQuoteText(item)

  return (
    <article className="card h-100 content-card quote-card shadow-sm">
      <div className="card-body d-flex flex-column">
        <blockquote className="blockquote mb-3 flex-grow-1">
          <p className="mb-0">{quoteText}</p>
        </blockquote>
        {item.author && (
          <footer className="blockquote-footer mb-3">{item.author}</footer>
        )}
        <Link to={`/detail/quote/${slug}`} className="btn btn-outline-primary btn-sm align-self-start">
          Read More
        </Link>
      </div>
    </article>
  )
}

export default QuoteCard
