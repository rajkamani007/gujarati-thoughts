import { useEffect, useState } from 'react'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import AdminPagination from '../../components/admin/AdminPagination'
import ConfirmModal from '../../components/admin/ConfirmModal'
import FormModal from '../../components/admin/FormModal'
import ImageUploadField from '../../components/admin/ImageUploadField'
import StatusBadge from '../../components/admin/StatusBadge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { useToast } from '../../contexts/ToastContext'
import { adminCategoryService } from '../../services/adminCategoryService'
import { adminQuoteService } from '../../services/adminQuoteService'
import {
  buildFormData,
  extractError,
  extractList,
  parseTagsInput,
  STATUS_OPTIONS,
  tagsToInput,
} from '../../utils/adminHelpers'
import { useAdminList } from '../../utils/useAdminList'

const emptyForm = {
  category_id: '',
  title: '',
  slug: '',
  quote_text: '',
  hashtags: '',
  status: 'active',
  image: null,
}

function AdminQuotes() {
  const { showToast } = useToast()
  const { items, loading, page, setPage, search, setSearch, pagination, refresh } = useAdminList(adminQuoteService)
  const [categories, setCategories] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    adminCategoryService.getAll({ type: 'quote', per_page: 100 })
      .then((res) => setCategories(extractList(res)))
      .catch(() => {})
  }, [])

  const openCreate = () => {
    setEditing(null)
    setForm({ ...emptyForm, category_id: categories[0]?.id || '' })
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditing(item)
    setForm({
      category_id: item.category_id || item.category?.id || '',
      title: item.title || '',
      slug: item.slug || '',
      quote_text: item.quote_text || '',
      hashtags: tagsToInput(item.hashtags),
      status: item.status || 'active',
      image: null,
    })
    setModalOpen(true)
  }

  const handleField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }))

  const handleSubmit = async () => {
    setSaving(true)
    try {
      const payload = buildFormData(
        { ...form, hashtags: parseTagsInput(form.hashtags) },
        ['image'],
      )
      if (editing) {
        await adminQuoteService.update(editing.id, payload)
        showToast('Quote updated successfully')
      } else {
        await adminQuoteService.create(payload)
        showToast('Quote created successfully')
      }
      setModalOpen(false)
      refresh()
    } catch (error) {
      showToast(extractError(error), 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminQuoteService.remove(deleteTarget.id)
      showToast('Quote deleted successfully')
      setDeleteTarget(null)
      refresh()
    } catch (error) {
      showToast(extractError(error), 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      <AdminPageHeader
        title="Quotes"
        subtitle="Manage Gujarati quotes and quote images"
        action={<button type="button" className="btn btn-primary" onClick={openCreate}><i className="bi bi-plus-lg me-1" /> Add Quote</button>}
      />

      <div className="card admin-card border-0 shadow-sm">
        <div className="card-body">
          <div className="row g-2 mb-3">
            <div className="col-md-4">
              <input type="search" className="form-control" placeholder="Search quotes..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} />
            </div>
          </div>

          {loading ? <LoadingSpinner message="Loading quotes..." /> : (
            <>
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Views</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.length === 0 ? (
                      <tr><td colSpan="5" className="text-center text-muted py-4">No quotes found</td></tr>
                    ) : items.map((item) => (
                      <tr key={item.id}>
                        <td>{item.title}</td>
                        <td>{item.category?.name || '-'}</td>
                        <td>{item.views ?? 0}</td>
                        <td><StatusBadge status={item.status} /></td>
                        <td className="text-end">
                          <button type="button" className="btn btn-sm btn-outline-primary me-2" onClick={() => openEdit(item)}>Edit</button>
                          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setDeleteTarget(item)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <AdminPagination pagination={pagination} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>

      <FormModal show={modalOpen} title={editing ? 'Edit Quote' : 'Add Quote'} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} loading={saving}>
        <div className="mb-3">
          <label className="form-label">Category</label>
          <select className="form-select" value={form.category_id} onChange={(e) => handleField('category_id', e.target.value)} required>
            <option value="">Select category</option>
            {categories.map((cat) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input className="form-control" value={form.title} onChange={(e) => handleField('title', e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Slug</label>
          <input className="form-control" value={form.slug} onChange={(e) => handleField('slug', e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Quote Text</label>
          <textarea className="form-control" rows="4" value={form.quote_text} onChange={(e) => handleField('quote_text', e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Hashtags (comma separated)</label>
          <input className="form-control" value={form.hashtags} onChange={(e) => handleField('hashtags', e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Status</label>
          <select className="form-select" value={form.status} onChange={(e) => handleField('status', e.target.value)}>
            {STATUS_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <ImageUploadField label="Quote Image" name="image" value={form.image} previewUrl={editing?.image} onChange={handleField} />
      </FormModal>

      <ConfirmModal show={Boolean(deleteTarget)} title="Delete Quote" message={`Delete "${deleteTarget?.title}"?`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} loading={deleting} />
    </>
  )
}

export default AdminQuotes
