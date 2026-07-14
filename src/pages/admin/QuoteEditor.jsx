import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import QuoteImagePreview from '../../components/admin/quotes/QuoteImagePreview'
import QuoteLinesEditor from '../../components/admin/quotes/QuoteLinesEditor'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { useToast } from '../../contexts/ToastContext'
import { adminCategoryService } from '../../services/adminCategoryService'
import { adminQuoteService } from '../../services/adminQuoteService'
import {
  buildFormData,
  extractData,
  extractError,
  extractList,
  parseTagsInput,
  STATUS_OPTIONS,
  tagsToInput,
} from '../../utils/adminHelpers'
import {
  generateQuoteImageBlob,
  linesFromQuote,
  QUOTE_AUTHORS,
  QUOTE_LANGUAGES,
} from '../../utils/quoteEditor'

const emptyForm = {
  category_id: '',
  author: 'Ayn Rand',
  title: '',
  linked_post: '0',
  language: 'english',
  tags: '',
  status: 'active',
}

function QuoteEditor() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [lines, setLines] = useState([''])

  useEffect(() => {
    adminCategoryService.getAll({ type: 'quote', per_page: 100 })
      .then((res) => setCategories(extractList(res)))
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!isEdit) {
      if (categories.length > 0) {
        setForm((prev) => ({ ...prev, category_id: String(categories[0].id) }))
      }
      return
    }

    setLoading(true)
    adminQuoteService.getById(id)
      .then((res) => {
        const item = extractData(res)
        setForm({
          category_id: String(item.category_id || item.category?.id || ''),
          author: item.author || 'Unknown',
          title: item.title || '',
          linked_post: String(item.linked_post ?? 0),
          language: item.language || 'english',
          tags: tagsToInput(item.hashtags),
          status: item.status || 'active',
        })
        setLines(linesFromQuote(item))
      })
      .catch((error) => showToast(extractError(error), 'error'))
      .finally(() => setLoading(false))
  }, [id, isEdit, categories, showToast])

  const handleField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }))

  const handleSubmit = async (event) => {
    event.preventDefault()

    const activeLines = lines.map((line) => line.trim()).filter(Boolean)
    if (activeLines.length === 0) {
      showToast('Please add at least one quote line', 'error')
      return
    }

    setSaving(true)
    try {
      const imageBlob = await generateQuoteImageBlob({
        lines: activeLines,
        author: form.author,
        title: form.title,
      })

      const payload = buildFormData(
        {
          category_id: form.category_id,
          author: form.author,
          title: form.title || activeLines[0],
          linked_post: form.linked_post || 0,
          language: form.language,
          quote_lines: activeLines,
          quote_text: activeLines.join('\n'),
          hashtags: parseTagsInput(form.tags),
          status: form.status,
          image: imageBlob ? new File([imageBlob], `quote-${Date.now()}.png`, { type: 'image/png' }) : null,
        },
        ['image'],
      )

      if (isEdit) {
        await adminQuoteService.update(id, payload)
        showToast('Quote updated successfully')
      } else {
        await adminQuoteService.create(payload)
        showToast('Quote created successfully')
      }

      navigate('/admin/quotes')
    } catch (error) {
      showToast(extractError(error), 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <LoadingSpinner message="Loading quote editor..." />
  }

  return (
    <div className="quote-editor-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">{isEdit ? 'Edit Quotes' : 'Add Quotes'}</h1>
        <Link to="/admin/quotes" className="btn btn-outline-secondary btn-sm">Back to list</Link>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card admin-card border-0 shadow-sm">
              <div className="card-body">
                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <select className="form-select" value={form.category_id} onChange={(e) => handleField('category_id', e.target.value)} required>
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Author</label>
                  <select className="form-select" value={form.author} onChange={(e) => handleField('author', e.target.value)}>
                    {QUOTE_AUTHORS.map((author) => (
                      <option key={author} value={author}>{author}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Title</label>
                  <input className="form-control" value={form.title} onChange={(e) => handleField('title', e.target.value)} placeholder="Quote title" />
                </div>

                <div className="mb-3">
                  <label className="form-label">Linked Post</label>
                  <input type="number" min="0" className="form-control" value={form.linked_post} onChange={(e) => handleField('linked_post', e.target.value)} />
                </div>

                <div className="mb-3">
                  <label className="form-label">Language</label>
                  <select className="form-select" value={form.language} onChange={(e) => handleField('language', e.target.value)}>
                    {QUOTE_LANGUAGES.map((lang) => (
                      <option key={lang.value} value={lang.value}>{lang.label}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Tags</label>
                  <input className="form-control" value={form.tags} onChange={(e) => handleField('tags', e.target.value)} placeholder="motivated,creative,motivational" />
                </div>

                <QuoteLinesEditor lines={lines} onChange={setLines} />

                <div className="mb-3 mt-3">
                  <label className="form-label">Status</label>
                  <select className="form-select" value={form.status} onChange={(e) => handleField('status', e.target.value)}>
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : isEdit ? 'Update Quote' : 'Create Quote'}
                </button>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card admin-card border-0 shadow-sm">
              <div className="card-body">
                <h2 className="h6 text-muted mb-3">Live Preview</h2>
                <QuoteImagePreview lines={lines} author={form.author} />
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default QuoteEditor
