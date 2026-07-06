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
import { adminWallpaperService } from '../../services/adminWallpaperService'
import { buildFormData, extractError, extractList, STATUS_OPTIONS } from '../../utils/adminHelpers'
import { useAdminList } from '../../utils/useAdminList'

const emptyForm = { category_id: '', title: '', slug: '', resolution: '', status: 'active', image: null }

function AdminWallpapers() {
  const { showToast } = useToast()
  const { items, loading, page, setPage, search, setSearch, pagination, refresh } = useAdminList(adminWallpaperService)
  const [categories, setCategories] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    adminCategoryService.getAll({ type: 'wallpaper', per_page: 100 }).then((res) => setCategories(extractList(res))).catch(() => {})
  }, [])

  const handleField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }))
  const openCreate = () => { setEditing(null); setForm({ ...emptyForm, category_id: categories[0]?.id || '' }); setModalOpen(true) }
  const openEdit = (item) => {
    setEditing(item)
    setForm({
      category_id: item.category_id || item.category?.id || '',
      title: item.title || '',
      slug: item.slug || '',
      resolution: item.resolution || '',
      status: item.status || 'active',
      image: null,
    })
    setModalOpen(true)
  }

  const handleSubmit = async () => {
    setSaving(true)
    try {
      const payload = buildFormData(form, ['image'])
      if (editing) { await adminWallpaperService.update(editing.id, payload); showToast('Wallpaper updated') }
      else { await adminWallpaperService.create(payload); showToast('Wallpaper created') }
      setModalOpen(false); refresh()
    } catch (error) { showToast(extractError(error), 'error') } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try { await adminWallpaperService.remove(deleteTarget.id); showToast('Wallpaper deleted'); setDeleteTarget(null); refresh() }
    catch (error) { showToast(extractError(error), 'error') } finally { setDeleting(false) }
  }

  return (
    <>
      <AdminPageHeader title="Wallpapers" subtitle="Manage HD and mobile wallpapers" action={<button type="button" className="btn btn-primary" onClick={openCreate}><i className="bi bi-plus-lg me-1" /> Add Wallpaper</button>} />
      <div className="card admin-card border-0 shadow-sm"><div className="card-body">
        <div className="row g-2 mb-3"><div className="col-md-4"><input type="search" className="form-control" placeholder="Search..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} /></div></div>
        {loading ? <LoadingSpinner /> : (<>
          <div className="table-responsive"><table className="table table-hover align-middle"><thead><tr><th>Preview</th><th>Title</th><th>Resolution</th><th>Downloads</th><th>Status</th><th className="text-end">Actions</th></tr></thead><tbody>
            {items.map((item) => (<tr key={item.id}><td>{item.image ? <img src={item.image} alt="" className="admin-table-thumb" /> : '-'}</td><td>{item.title}</td><td>{item.resolution || '-'}</td><td>{item.downloads ?? 0}</td><td><StatusBadge status={item.status} /></td><td className="text-end"><button type="button" className="btn btn-sm btn-outline-primary me-2" onClick={() => openEdit(item)}>Edit</button><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setDeleteTarget(item)}>Delete</button></td></tr>))}
          </tbody></table></div>
          <AdminPagination pagination={pagination} onPageChange={setPage} />
        </>)}
      </div></div>
      <FormModal show={modalOpen} title={editing ? 'Edit Wallpaper' : 'Add Wallpaper'} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} loading={saving}>
        <div className="mb-3"><label className="form-label">Category</label><select className="form-select" value={form.category_id} onChange={(e) => handleField('category_id', e.target.value)} required>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div className="mb-3"><label className="form-label">Title</label><input className="form-control" value={form.title} onChange={(e) => handleField('title', e.target.value)} required /></div>
        <div className="mb-3"><label className="form-label">Resolution</label><input className="form-control" value={form.resolution} onChange={(e) => handleField('resolution', e.target.value)} placeholder="1920x1080" /></div>
        <div className="mb-3"><label className="form-label">Status</label><select className="form-select" value={form.status} onChange={(e) => handleField('status', e.target.value)}>{STATUS_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></div>
        <ImageUploadField label="Wallpaper Image" name="image" value={form.image} previewUrl={editing?.image} onChange={handleField} required={!editing} />
      </FormModal>
      <ConfirmModal show={Boolean(deleteTarget)} title="Delete Wallpaper" message={`Delete "${deleteTarget?.title}"?`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} loading={deleting} />
    </>
  )
}

export default AdminWallpapers
