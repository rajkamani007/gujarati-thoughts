import { Link } from 'react-router-dom'
import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'
import ImageCard from '../components/cards/ImageCard'
import VideoCard from '../components/cards/VideoCard'
import FestivalCard from '../components/cards/FestivalCard'
import BlogCard from '../components/cards/BlogCard'
import WallpaperCard from '../components/cards/WallpaperCard'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import { quoteService } from '../services/quoteService'
import { videoStatusService } from '../services/videoStatusService'
import { festivalService } from '../services/festivalService'
import { blogService } from '../services/blogService'
import { wallpaperService } from '../services/wallpaperService'
import { useFetch, extractList } from '../utils/useFetch'

function SectionGrid({ title, viewAllLink, children }) {
  return (
    <section className="home-section mb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="section-title h4 mb-0">{title}</h2>
        {viewAllLink && (
          <Link to={viewAllLink} className="btn btn-sm btn-outline-primary">
            View All <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}

function Home() {
  const quotes = useFetch(() => quoteService.getAll({ limit: 4 }), [])
  const videos = useFetch(() => videoStatusService.getAll({ limit: 4 }), [])
  const festivals = useFetch(() => festivalService.getAll({ limit: 4 }), [])
  const blogs = useFetch(() => blogService.getAll({ limit: 4 }), [])
  const wallpapers = useFetch(() => wallpaperService.getAll({ limit: 4 }), [])

  const isLoading = quotes.loading || videos.loading || festivals.loading || blogs.loading || wallpapers.loading

  return (
    <>
      <SEOHead
        title="Home"
        description="Gujarati quotes, quote images, video status, festival posts, blog and wallpapers."
      />

      <div className="page-header mb-4">
        <h1 className="page-title h2">Gujarati Content Hub</h1>
        <p className="text-muted mb-0">
          Quotes, status, festival posts and wallpapers — the best content for you
        </p>
      </div>

      <GoogleAd slot="incontent" className="mb-4" />

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          <SectionGrid title="Quote Images" viewAllLink="/quote-images">
            <div className="row g-3 g-md-4">
              {extractList(quotes.data).length ? (
                extractList(quotes.data).map((item) => (
                  <div key={item.id || item.slug} className="col-6 col-md-3">
                    <ImageCard item={item} />
                  </div>
                ))
              ) : (
                <div className="col-12"><EmptyState title="No quote images yet" /></div>
              )}
            </div>
          </SectionGrid>

          <SectionGrid title="Video Status" viewAllLink="/video-status">
            <div className="row g-3 g-md-4">
              {extractList(videos.data).length ? (
                extractList(videos.data).map((item) => (
                  <div key={item.id || item.slug} className="col-6 col-md-3">
                    <VideoCard item={item} />
                  </div>
                ))
              ) : (
                <div className="col-12"><EmptyState title="No videos yet" /></div>
              )}
            </div>
          </SectionGrid>

          <GoogleAd slot="incontent" className="mb-4" />

          <SectionGrid title="Festival Posts" viewAllLink="/festival-posts">
            <div className="row g-3 g-md-4">
              {extractList(festivals.data).length ? (
                extractList(festivals.data).map((item) => (
                  <div key={item.id || item.slug} className="col-6 col-md-3">
                    <FestivalCard item={item} />
                  </div>
                ))
              ) : (
                <div className="col-12"><EmptyState title="No festival posts yet" /></div>
              )}
            </div>
          </SectionGrid>

          <SectionGrid title="Blog" viewAllLink="/blog">
            <div className="row g-3 g-md-4">
              {extractList(blogs.data).length ? (
                extractList(blogs.data).map((item) => (
                  <div key={item.id || item.slug} className="col-6 col-md-3">
                    <BlogCard item={item} />
                  </div>
                ))
              ) : (
                <div className="col-12"><EmptyState title="No blog posts yet" /></div>
              )}
            </div>
          </SectionGrid>

          <SectionGrid title="Wallpapers" viewAllLink="/wallpapers">
            <div className="row g-3 g-md-4">
              {extractList(wallpapers.data).length ? (
                extractList(wallpapers.data).map((item) => (
                  <div key={item.id || item.slug} className="col-6 col-md-3">
                    <WallpaperCard item={item} />
                  </div>
                ))
              ) : (
                <div className="col-12"><EmptyState title="No wallpapers yet" /></div>
              )}
            </div>
          </SectionGrid>
        </>
      )}
    </>
  )
}

export default Home
