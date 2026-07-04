import { useParams } from 'react-router-dom'
import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorState from '../components/common/ErrorState'
import RelatedPosts from '../components/common/RelatedPosts'
import CopyTextButton from '../components/common/CopyTextButton'
import WhatsAppShare from '../components/common/WhatsAppShare'
import FacebookShare from '../components/common/FacebookShare'
import { blogService } from '../services/blogService'
import { useFetch, extractList } from '../utils/useFetch'
import { formatDate, getImageUrl } from '../utils/format'
import { getShareUrl } from '../utils/share'

function BlogDetail() {
  const { slug } = useParams()

  const { data, loading, error, refetch } = useFetch(
    () => blogService.getBySlug(slug),
    [slug],
  )

  const post = data?.data ?? data
  const related = useFetch(
    () => (post?.id ? blogService.getRelated(post.id) : Promise.resolve({ data: [] })),
    [post?.id],
  )

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorState message={error} onRetry={refetch} />
  if (!post) return <ErrorState message="Blog post not found" />

  const sharePath = `/blog/${slug}`
  const shareUrl = getShareUrl(sharePath)

  return (
    <article className="blog-detail">
      <SEOHead
        title={post.title}
        description={post.excerpt || post.meta_description}
        keywords={post.keywords}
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

      <div
        className="blog-content"
        dangerouslySetInnerHTML={{ __html: post.content || post.body || '' }}
      />

      <div className="d-flex flex-wrap gap-2 mt-4">
        <CopyTextButton text={`${post.title}\n${shareUrl}`} />
        <WhatsAppShare text={post.title} url={shareUrl} />
        <FacebookShare path={sharePath} />
      </div>

      <RelatedPosts
        title="Related Blog Posts"
        items={extractList(related.data)}
        type="blog"
      />
    </article>
  )
}

export default BlogDetail
