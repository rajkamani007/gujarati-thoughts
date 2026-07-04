import { useParams } from 'react-router-dom'
import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorState from '../components/common/ErrorState'
import RelatedPosts from '../components/common/RelatedPosts'
import DownloadButton from '../components/common/DownloadButton'
import CopyTextButton from '../components/common/CopyTextButton'
import WhatsAppShare from '../components/common/WhatsAppShare'
import FacebookShare from '../components/common/FacebookShare'
import { quoteService } from '../services/quoteService'
import { videoStatusService } from '../services/videoStatusService'
import { festivalService } from '../services/festivalService'
import { wallpaperService } from '../services/wallpaperService'
import { useFetch, extractList } from '../utils/useFetch'
import { getImageUrl } from '../utils/format'
import { getShareUrl } from '../utils/share'

const SERVICE_MAP = {
  quote: quoteService,
  video: videoStatusService,
  festival: festivalService,
  wallpaper: wallpaperService,
}

const TYPE_LABELS = {
  quote: 'Quote Image',
  video: 'Video Status',
  festival: 'Festival Post',
  wallpaper: 'Wallpaper',
}

function Detail() {
  const { type, slug } = useParams()
  const service = SERVICE_MAP[type]

  const { data, loading, error, refetch } = useFetch(
    () => (service ? service.getBySlug(slug) : Promise.reject(new Error('Invalid content type'))),
    [type, slug],
  )

  const item = data?.data ?? data

  const related = useFetch(
    () => (item?.id && service ? service.getRelated(item.id) : Promise.resolve({ data: [] })),
    [item?.id, type],
  )

  if (!service) return <ErrorState message="Invalid content type" />
  if (loading) return <LoadingSpinner />
  if (error) return <ErrorState message={error} onRetry={refetch} />
  if (!item) return <ErrorState message="Content not found" />

  const sharePath = `/detail/${type}/${slug}`
  const shareUrl = getShareUrl(sharePath)
  const imageUrl = getImageUrl(item)
  const downloadUrl = item.download_url || item.image || item.video_url
  const shareText = item.text || item.title || TYPE_LABELS[type]

  return (
    <article className="detail-page">
      <SEOHead
        title={item.title || TYPE_LABELS[type]}
        description={item.description || item.text || shareText}
      />

      <div className="page-header mb-3">
        <span className="badge bg-primary mb-2">{TYPE_LABELS[type]}</span>
        <h1 className="page-title h2">{item.title || TYPE_LABELS[type]}</h1>
      </div>

      {type === 'video' && item.video_url ? (
        <div className="ratio ratio-16x9 mb-4 rounded overflow-hidden shadow-sm">
          <video src={item.video_url} controls poster={imageUrl} className="w-100">
            <track kind="captions" />
          </video>
        </div>
      ) : (
        <figure className="mb-4">
          <img
            src={imageUrl}
            alt={item.title || TYPE_LABELS[type]}
            className="img-fluid rounded shadow-sm w-100"
          />
        </figure>
      )}

      {item.text && (
        <blockquote className="blockquote fs-5 mb-4">
          <p>{item.text}</p>
          {item.author && <footer className="blockquote-footer">{item.author}</footer>}
        </blockquote>
      )}

      {item.description && <p className="text-muted">{item.description}</p>}

      <GoogleAd slot="incontent" className="mb-4" />

      <div className="d-flex flex-wrap gap-2 mb-4">
        {downloadUrl && (
          <DownloadButton
            url={downloadUrl}
            filename={item.title || type}
            className="btn btn-primary"
          />
        )}
        <CopyTextButton text={shareText} className="btn btn-outline-primary" />
        <WhatsAppShare text={shareText} url={shareUrl} className="btn btn-success" />
        <FacebookShare path={sharePath} className="btn btn-primary" />
      </div>

      <RelatedPosts
        title="Related Posts"
        items={extractList(related.data)}
        type={type}
      />
    </article>
  )
}

export default Detail
