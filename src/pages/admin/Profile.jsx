import { useState } from 'react'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../../contexts/ToastContext'
import { adminUserService } from '../../services/adminUserService'
import { extractData, extractError } from '../../utils/adminHelpers'

function AdminProfile() {
  const { user, updateUser } = useAuth()
  const { showToast } = useToast()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    password_confirmation: '',
  })
  const [saving, setSaving] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    try {
      const payload = {
        name: form.name,
        email: form.email,
      }
      if (form.password) {
        payload.password = form.password
        payload.password_confirmation = form.password_confirmation
      }
      const response = await adminUserService.update(user.id, payload)
      updateUser(extractData(response))
      showToast('Profile updated successfully')
      setForm((prev) => ({ ...prev, password: '', password_confirmation: '' }))
    } catch (error) {
      showToast(extractError(error), 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <AdminPageHeader title="Profile" subtitle="Update your admin account details" />
      <div className="card admin-card border-0 shadow-sm">
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3" style={{ maxWidth: '640px' }}>
            <div className="col-12">
              <label className="form-label">Name</label>
              <input className="form-control" name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="col-12">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">New Password</label>
              <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} autoComplete="new-password" />
            </div>
            <div className="col-md-6">
              <label className="form-label">Confirm Password</label>
              <input type="password" className="form-control" name="password_confirmation" value={form.password_confirmation} onChange={handleChange} autoComplete="new-password" />
            </div>
            <div className="col-12">
              <div className="text-muted small mb-2">Role: {user?.role} | Status: {user?.status}</div>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Updating...' : 'Update Profile'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default AdminProfile
