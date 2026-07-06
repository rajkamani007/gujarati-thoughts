import { useState } from 'react'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import AdminPagination from '../../components/admin/AdminPagination'
import ConfirmModal from '../../components/admin/ConfirmModal'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { useToast } from '../../contexts/ToastContext'
import { adminContactService } from '../../services/adminContactService'
import { extractError } from '../../utils/adminHelpers'
import { useAdminList } from '../../utils/useAdminList'

function AdminContacts() {
  const { showToast } = useToast()
  const { items, loading, page, setPage, pagination, refresh } = useAdminList(adminContactService)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await adminContactService.remove(deleteTarget.id)
      showToast('Contact message deleted')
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
      <AdminPageHeader title="Contact Messages" subtitle="View messages submitted from the contact form" />
      <div className="card admin-card border-0 shadow-sm">
        <div className="card-body">
          {loading ? <LoadingSpinner message="Loading messages..." /> : (
            <>
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Subject</th>
                      <th>Message</th>
                      <th>Date</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.length === 0 ? (
                      <tr><td colSpan="6" className="text-center text-muted py-4">No messages found</td></tr>
                    ) : items.map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.subject}</td>
                        <td className="text-truncate admin-message-cell">{item.message}</td>
                        <td>{item.created_at ? new Date(item.created_at).toLocaleDateString() : '-'}</td>
                        <td className="text-end">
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
      <ConfirmModal show={Boolean(deleteTarget)} title="Delete Message" message={`Delete message from "${deleteTarget?.name}"?`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} loading={deleting} />
    </>
  )
}

export default AdminContacts
