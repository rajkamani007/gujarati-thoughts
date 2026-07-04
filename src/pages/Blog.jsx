import { useState } from 'react'
import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'
import BlogCard from '../components/cards/BlogCard'
import CategoryFilter from '../components/common/CategoryFilter'
import LoadingSpinner from '../components/common/LoadingSpinner'
import EmptyState from '../components/common/EmptyState'
import ErrorState from '../components/common/ErrorState'
import { blogService } from '../services/blogService'
import { categoryService } from '../services/categoryService'
import { useFetch, extractList } from '../utils/useFetch'

function Blog() {
  const [category, setCategory] = useState('')

  const categories = useFetch(() => categoryService.getAll({ type: 'blog' }), [])
  const blogs = useFetch(
    () => blogService.getAll({ category: category || undefined }),
    [category],
  )

  return (
    <>
      <SEOHead
        title="Blog"
        description="Gujarati blog posts on quotes, festivals and lifestyle."
      />

      <div className="page-header mb-4">
        <h1 className="page-title h2">Blog</h1>
        <p className="text-muted mb-0">Read Gujarati blog posts and articles</p>
      </div>

      <CategoryFilter
        categories={extractList(categories.data)}
        activeSlug={category}
        onChange={setCategory}
        className="mb-4"
      />

      <GoogleAd slot="incontent" className="mb-4" />

      {blogs.loading ? (
        <LoadingSpinner />
      ) : blogs.error ? (
        <ErrorState message={blogs.error} onRetry={blogs.refetch} />
      ) : extractList(blogs.data).length === 0 ? (
        <EmptyState title="No blog posts found" />
      ) : (
        <div className="row g-3 g-md-4">
          {extractList(blogs.data).map((item) => (
            <div key={item.id || item.slug} className="col-12 col-md-6 col-lg-4">
              <BlogCard item={item} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default Blog
