import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth, extractError } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import Logo from '../../components/common/Logo'

function AdminLogin() {
  const { login, isAuthenticated, loading } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate('/admin/dashboard', { replace: true })
    }
  }, [isAuthenticated, loading, navigate])

  if (loading) return null
  if (isAuthenticated) return <Navigate to="/admin/dashboard" replace />

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      await login(form.email, form.password)
      showToast('Login successful')
      const redirectTo = location.state?.from?.pathname || '/admin/dashboard'
      navigate(redirectTo, { replace: true })
    } catch (error) {
      showToast(extractError(error), 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="admin-login-page min-vh-100 d-flex align-items-center justify-content-center">
      <div className="card admin-login-card shadow-sm border-0">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="d-flex justify-content-center mb-3">
              <Logo size="lg" asLink={false} showText />
            </div>
            <h1 className="h5 mb-1 text-muted">Admin Login</h1>
            <p className="text-muted small mb-0">Sign in to manage your content</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="username"
              />
            </div>
            <div className="mb-4">
              <label className="form-label" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                className="form-control"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
              {submitting ? 'Signing in...' : 'Login'}
            </button>
          </form>
          <div className="text-center mt-3">
            <Link to="/" className="small text-decoration-none">Back to website</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
