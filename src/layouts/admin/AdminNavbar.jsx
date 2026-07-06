import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import { extractError } from '../../utils/adminHelpers'

function AdminNavbar({ onToggleSidebar }) {
  const { user, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      showToast('Logged out successfully')
      navigate('/admin/login')
    } catch (error) {
      showToast(extractError(error), 'error')
    }
  }

  return (
    <header className="admin-topbar navbar navbar-expand-lg">
      <div className="container-fluid">
        <button type="button" className="btn btn-outline-secondary d-lg-none me-2" onClick={onToggleSidebar}>
          <i className="bi bi-list" />
        </button>
        <Link to="/" className="btn btn-sm btn-outline-primary">
          <i className="bi bi-box-arrow-up-right me-1" />
          View Site
        </Link>
        <div className="ms-auto d-flex align-items-center gap-3">
          <span className="text-muted small d-none d-md-inline">
            {user?.name} ({user?.role})
          </span>
          <button type="button" className="btn btn-sm btn-danger" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right me-1" />
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default AdminNavbar
