import { useState } from 'react'
import { Link } from 'react-router-dom'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import AdminPagination from '../../components/admin/AdminPagination'
import ConfirmModal from '../../components/admin/ConfirmModal'
import StatusBadge from '../../components/admin/StatusBadge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { useToast } from '../../contexts/ToastContext'
import { adminQuoteService } from '../../services/adminQuoteService'
import { extractError } from '../../utils/adminHelpers'
import { useAdminList } from '../../utils/useAdminList'

function AdminQuotes() {
  const { showToast } = useToast()
  const { items, loading, page, setPage, search, setSearch, pagination, refresh } = useAdminList(adminQuoteService)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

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
        subtitle="Create quote images with live preview editor"
        action={
          <Link to="/admin/quotes/create" className="btn btn-primary">
            <i className="bi bi-plus-lg me-1" /> Add Quote
          </Link>
        }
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
                      <th>Preview</th>
                      <th>Title</th>
                      <th>Author</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.length === 0 ? (
                      <tr><td colSpan="6" className="text-center text-muted py-4">No quotes found</td></tr>
                    ) : items.map((item) => (
                      <tr key={item.id}>
                        <td>
                          {item.image ? (
                            <img src={item.image} alt="" className="admin-table-thumb" />
                          ) : (
                            <span className="text-muted small">No image</span>
                          )}
                        </td>
                        <td>{item.title}</td>
                        <td>{item.author || '-'}</td>
                        <td>{item.category?.name || '-'}</td>
                        <td><StatusBadge status={item.status} /></td>
                        <td className="text-end">
                          <Link to={`/admin/quotes/${item.id}/edit`} className="btn btn-sm btn-outline-primary me-2">Edit</Link>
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

      <ConfirmModal show={Boolean(deleteTarget)} title="Delete Quote" message={`Delete "${deleteTarget?.title}"?`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} loading={deleting} />
    </>
  )
}

export default AdminQuotes
