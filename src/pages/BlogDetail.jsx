import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorState from '../components/common/ErrorState'
import RelatedPosts from '../components/common/RelatedPosts'
import CopyTextButton from '../components/common/CopyTextButton'
import WhatsAppShare from '../components/common/WhatsAppShare'
import FacebookShare from '../components/common/FacebookShare'
import { blogService } from '../services/blogService'
import { useFetch } from '../utils/useFetch'
import { filterRelatedItems } from '../utils/apiHelpers'
import { formatDate, getImageUrl, getExcerpt } from '../utils/format'
import { getShareUrl } from '../utils/share'

function BlogDetail() {
  const { slug } = useParams()
  const [relatedItems, setRelatedItems] = useState([])

  const { data: post, loading, error, refetch } = useFetch(
    () => blogService.getBySlug(slug),
    [slug],
  )

  useEffect(() => {
    if (!post?.id) return

    blogService
      .getRelated(post)
      .then((response) => {
        const items = response?.data?.data ?? []
        setRelatedItems(filterRelatedItems(items, post.id))
      })
      .catch(() => setRelatedItems([]))
  }, [post])

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorState message={error} onRetry={refetch} />
  if (!post) return <ErrorState message="Blog post not found" />

  const sharePath = `/blog/${slug}`
  const shareUrl = getShareUrl(sharePath)
  const excerpt = getExcerpt(post)

  return (
    <article className="blog-detail">
      <SEOHead
        title={post.title}
        description={excerpt || post.seo?.description}
        keywords={post.tags?.join(', ')}
      />

      <header className="mb-4">
        <h1 className="page-title h2">{post.title}</h1>
        {post.created_at && (
          <time className="text-muted" dateTime={post.created_at}>
            {formatDate(post.created_at)}
          </time>
        )}
      </header>

      {post.image && (
        <figure className="mb-4">
          <img
            src={getImageUrl(post)}
            alt={post.title}
            className="img-fluid rounded shadow-sm w-100"
          />
        </figure>
      )}

      <GoogleAd slot="incontent" className="mb-4" />

      <div className="blog-content">
        {(post.description || post.content || post.body || '')
          .split('\n\n')
          .filter(Boolean)
          .map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
      </div>

      <div className="d-flex flex-wrap gap-2 mt-4">
        <CopyTextButton text={`${post.title}\n${shareUrl}`} />
        <WhatsAppShare text={post.title} url={shareUrl} />
        <FacebookShare path={sharePath} />
      </div>

      <RelatedPosts title="Related Blog Posts" items={relatedItems} type="blog" />
    </article>
  )
}

export default BlogDetail
