import { useEffect, useState } from 'react'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { adminBlogService } from '../../services/adminBlogService'
import { adminCategoryService } from '../../services/adminCategoryService'
import { adminContactService } from '../../services/adminContactService'
import { adminQuoteService } from '../../services/adminQuoteService'
import { adminVideoStatusService } from '../../services/adminVideoStatusService'
import { adminWallpaperService } from '../../services/adminWallpaperService'
import { extractPagination } from '../../utils/adminHelpers'

const cards = [
  { key: 'categories', label: 'Categories', icon: 'bi-folder', color: 'primary' },
  { key: 'quotes', label: 'Quotes', icon: 'bi-chat-quote', color: 'success' },
  { key: 'videos', label: 'Video Status', icon: 'bi-camera-video', color: 'info' },
  { key: 'blogs', label: 'Blogs', icon: 'bi-journal-text', color: 'danger' },
  { key: 'wallpapers', label: 'Wallpapers', icon: 'bi-image', color: 'secondary' },
  { key: 'contacts', label: 'Contacts', icon: 'bi-envelope', color: 'dark' },
]

function AdminDashboard() {
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [categories, quotes, videos, blogs, wallpapers, contacts] = await Promise.all([
          adminCategoryService.getAll({ per_page: 1 }),
          adminQuoteService.getAll({ per_page: 1 }),
          adminVideoStatusService.getAll({ per_page: 1 }),
          adminBlogService.getAll({ per_page: 1 }),
          adminWallpaperService.getAll({ per_page: 1 }),
          adminContactService.getAll({ per_page: 1 }),
        ])

        setStats({
          categories: extractPagination(categories).total,
          quotes: extractPagination(quotes).total,
          videos: extractPagination(videos).total,
          blogs: extractPagination(blogs).total,
          wallpapers: extractPagination(wallpapers).total,
          contacts: extractPagination(contacts).total,
        })
      } catch (err) {
        console.error('Failed to load dashboard stats:', err)
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        subtitle="Overview of The Gujju Kalam website"
      />

      {loading ? (
        <LoadingSpinner message="Loading dashboard..." />
      ) : (
        <div className="row g-3">
          {cards.map((card) => (
            <div key={card.key} className="col-sm-6 col-xl-3">
              <div className={`card admin-stat-card border-0 shadow-sm h-100`}>
                <div className="card-body d-flex align-items-center gap-3">
                  <div className={`admin-stat-icon bg-${card.color} bg-opacity-10 text-${card.color}`}>
                    <i className={`bi ${card.icon}`} />
                  </div>
                  <div>
                    <div className="text-muted small">{card.label}</div>
                    <div className="h4 mb-0">{stats[card.key] ?? 0}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default AdminDashboard
