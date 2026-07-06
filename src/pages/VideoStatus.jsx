import { useState } from 'react'
import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'
import VideoCard from '../components/cards/VideoCard'
import CategoryFilter from '../components/common/CategoryFilter'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import ErrorState from '../components/common/ErrorState'
import { videoStatusService } from '../services/videoStatusService'
import { categoryService } from '../services/categoryService'
import { useFetch, extractList } from '../utils/useFetch'

function VideoStatus() {
  const [category, setCategory] = useState('')

  const categories = useFetch(() => categoryService.getAll({ type: 'video_status' }), [])
  const videos = useFetch(
    () => videoStatusService.getAll({ category: category || undefined }),
    [category],
  )

  return (
    <>
      <SEOHead
        title="Video Status"
        description="Download and share Gujarati video status."
      />

      <div className="page-header mb-4">
        <h1 className="page-title h2">Video Status</h1>
        <p className="text-muted mb-0">Video status for WhatsApp and social media</p>
      </div>

      <CategoryFilter
        categories={extractList(categories.data)}
        activeSlug={category}
        onChange={setCategory}
        className="mb-4"
      />

      <GoogleAd slot="incontent" className="mb-4" />

      {videos.loading ? (
        <LoadingSpinner />
      ) : videos.error ? (
        <ErrorState message={videos.error} onRetry={videos.refetch} />
      ) : extractList(videos.data).length === 0 ? (
        <EmptyState title="No videos found" />
      ) : (
        <div className="row g-3 g-md-4">
          {extractList(videos.data).map((item) => (
            <div key={item.id || item.slug} className="col-6 col-md-4 col-lg-3">
              <VideoCard item={item} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default VideoStatus
