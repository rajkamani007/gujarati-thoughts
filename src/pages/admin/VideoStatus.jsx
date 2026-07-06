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
import { adminVideoStatusService } from '../../services/adminVideoStatusService'
import { buildFormData, extractError, extractList, parseTagsInput, STATUS_OPTIONS, tagsToInput } from '../../utils/adminHelpers'
import { useAdminList } from '../../utils/useAdminList'

const emptyForm = { category_id: '', title: '', slug: '', description: '', video_url: '', hashtags: '', status: 'active', thumbnail: null }

function AdminVideoStatus() {
  const { showToast } = useToast()
  const { items, loading, page, setPage, search, setSearch, pagination, refresh } = useAdminList(adminVideoStatusService)
  const [categories, setCategories] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    adminCategoryService.getAll({ type: 'video_status', per_page: 100 }).then((res) => setCategories(extractList(res))).catch(() => {})
  }, [])

  const handleField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }))

  const openCreate = () => { setEditing(null); setForm({ ...emptyForm, category_id: categories[0]?.id || '' }); setModalOpen(true) }
  const openEdit = (item) => {
    setEditing(item)
    setForm({
      category_id: item.category_id || item.category?.id || '',
      title: item.title || '',
      slug: item.slug || '',
      description: item.description || '',
      video_url: item.video_url || '',
      hashtags: tagsToInput(item.hashtags),
      status: item.status || 'active',
      thumbnail: null,
    })
    setModalOpen(true)
  }

  const handleSubmit = async () => {
    setSaving(true)
    try {
      const payload = buildFormData({ ...form, hashtags: parseTagsInput(form.hashtags) }, ['thumbnail'])
      if (editing) { await adminVideoStatusService.update(editing.id, payload); showToast('Video status updated') }
      else { await adminVideoStatusService.create(payload); showToast('Video status created') }
      setModalOpen(false); refresh()
    } catch (error) { showToast(extractError(error), 'error') } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminVideoStatusService.remove(deleteTarget.id)
      showToast('Video status deleted')
      setDeleteTarget(null); refresh()
    } catch (error) { showToast(extractError(error), 'error') } finally { setDeleting(false) }
  }

  return (
    <>
      <AdminPageHeader title="Video Status" subtitle="Manage WhatsApp and social video statuses" action={<button type="button" className="btn btn-primary" onClick={openCreate}><i className="bi bi-plus-lg me-1" /> Add Video</button>} />
      <div className="card admin-card border-0 shadow-sm"><div className="card-body">
        <div className="row g-2 mb-3"><div className="col-md-4"><input type="search" className="form-control" placeholder="Search..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} /></div></div>
        {loading ? <LoadingSpinner /> : (<>
          <div className="table-responsive"><table className="table table-hover align-middle"><thead><tr><th>Title</th><th>Category</th><th>Views</th><th>Status</th><th className="text-end">Actions</th></tr></thead><tbody>
            {items.map((item) => (<tr key={item.id}><td>{item.title}</td><td>{item.category?.name}</td><td>{item.views ?? 0}</td><td><StatusBadge status={item.status} /></td><td className="text-end"><button type="button" className="btn btn-sm btn-outline-primary me-2" onClick={() => openEdit(item)}>Edit</button><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setDeleteTarget(item)}>Delete</button></td></tr>))}
          </tbody></table></div>
          <AdminPagination pagination={pagination} onPageChange={setPage} />
        </>)}
      </div></div>
      <FormModal show={modalOpen} title={editing ? 'Edit Video Status' : 'Add Video Status'} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} loading={saving}>
        <div className="mb-3"><label className="form-label">Category</label><select className="form-select" value={form.category_id} onChange={(e) => handleField('category_id', e.target.value)} required>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div className="mb-3"><label className="form-label">Title</label><input className="form-control" value={form.title} onChange={(e) => handleField('title', e.target.value)} required /></div>
        <div className="mb-3"><label className="form-label">Video URL</label><input className="form-control" value={form.video_url} onChange={(e) => handleField('video_url', e.target.value)} required /></div>
        <div className="mb-3"><label className="form-label">Description</label><textarea className="form-control" rows="3" value={form.description} onChange={(e) => handleField('description', e.target.value)} /></div>
        <div className="mb-3"><label className="form-label">Hashtags</label><input className="form-control" value={form.hashtags} onChange={(e) => handleField('hashtags', e.target.value)} /></div>
        <div className="mb-3"><label className="form-label">Status</label><select className="form-select" value={form.status} onChange={(e) => handleField('status', e.target.value)}>{STATUS_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></div>
        <ImageUploadField label="Thumbnail" name="thumbnail" value={form.thumbnail} previewUrl={editing?.thumbnail} onChange={handleField} />
      </FormModal>
      <ConfirmModal show={Boolean(deleteTarget)} title="Delete Video Status" message={`Delete "${deleteTarget?.title}"?`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} loading={deleting} />
    </>
  )
}

export default AdminVideoStatus
