import { useState } from 'react'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import AdminPagination from '../../components/admin/AdminPagination'
import ConfirmModal from '../../components/admin/ConfirmModal'
import FormModal from '../../components/admin/FormModal'
import ImageUploadField from '../../components/admin/ImageUploadField'
import StatusBadge from '../../components/admin/StatusBadge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { useToast } from '../../contexts/ToastContext'
import { adminCategoryService } from '../../services/adminCategoryService'
import {
  buildFormData,
  CATEGORY_TYPES,
  extractError,
  STATUS_OPTIONS,
} from '../../utils/adminHelpers'
import { useAdminList } from '../../utils/useAdminList'

const emptyForm = {
  name: '',
  slug: '',
  type: 'quote',
  status: 'active',
  image: null,
}

function AdminCategories() {
  const { showToast } = useToast()
  const { items, loading, page, setPage, search, setSearch, pagination, refresh } = useAdminList(adminCategoryService)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditing(item)
    setForm({
      name: item.name || '',
      slug: item.slug || '',
      type: item.type || 'quote',
      status: item.status || 'active',
      image: null,
    })
    setModalOpen(true)
  }

  const handleField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async () => {
    setSaving(true)
    try {
      const payload = buildFormData(form, ['image'])
      if (editing) {
        await adminCategoryService.update(editing.id, payload)
        showToast('Category updated successfully')
      } else {
        await adminCategoryService.create(payload)
        showToast('Category created successfully')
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
      await adminCategoryService.remove(deleteTarget.id)
      showToast('Category deleted successfully')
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
        title="Categories"
        subtitle="Manage content categories"
        action={
          <button type="button" className="btn btn-primary" onClick={openCreate}>
            <i className="bi bi-plus-lg me-1" /> Add Category
          </button>
        }
      />

      <div className="card admin-card border-0 shadow-sm">
        <div className="card-body">
          <div className="row g-2 mb-3">
            <div className="col-md-4">
              <input
                type="search"
                className="form-control"
                placeholder="Search categories..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setPage(1)
                }}
              />
            </div>
          </div>

          {loading ? (
            <LoadingSpinner message="Loading categories..." />
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Slug</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.length === 0 ? (
                      <tr><td colSpan="5" className="text-center text-muted py-4">No categories found</td></tr>
                    ) : items.map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td><code>{item.slug}</code></td>
                        <td>{item.type}</td>
                        <td><StatusBadge status={item.status} /></td>
                        <td className="text-end">
                          <button type="button" className="btn btn-sm btn-outline-primary me-2" onClick={() => openEdit(item)}>
                            Edit
                          </button>
                          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setDeleteTarget(item)}>
                            Delete
                          </button>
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

      <FormModal
        show={modalOpen}
        title={editing ? 'Edit Category' : 'Add Category'}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        loading={saving}
      >
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input className="form-control" value={form.name} onChange={(e) => handleField('name', e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Slug</label>
          <input className="form-control" value={form.slug} onChange={(e) => handleField('slug', e.target.value)} placeholder="Auto-generated if empty" />
        </div>
        <div className="mb-3">
          <label className="form-label">Type</label>
          <select className="form-select" value={form.type} onChange={(e) => handleField('type', e.target.value)} required>
            {CATEGORY_TYPES.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Status</label>
          <select className="form-select" value={form.status} onChange={(e) => handleField('status', e.target.value)}>
            {STATUS_OPTIONS.map((status) => (
              <option key={status.value} value={status.value}>{status.label}</option>
            ))}
          </select>
        </div>
        <ImageUploadField label="Image" name="image" value={form.image} previewUrl={editing?.image} onChange={handleField} />
      </FormModal>

      <ConfirmModal
        show={Boolean(deleteTarget)}
        title="Delete Category"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </>
  )
}

export default AdminCategories
