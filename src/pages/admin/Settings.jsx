import { useEffect, useState } from 'react'
import AdminPageHeader from '../../components/admin/AdminPageHeader'
import ImageUploadField from '../../components/admin/ImageUploadField'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import { useToast } from '../../contexts/ToastContext'
import { adminSettingService } from '../../services/adminSettingService'
import { buildFormData, extractData, extractError } from '../../utils/adminHelpers'

const emptyForm = {
  site_name: '',
  contact_email: '',
  contact_phone: '',
  address: '',
  facebook: '',
  instagram: '',
  youtube: '',
  whatsapp: '',
  google_adsense_code: '',
  logo: null,
  favicon: null,
}

function AdminSettings() {
  const { showToast } = useToast()
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState({ logo: '', favicon: '' })

  useEffect(() => {
    adminSettingService.get()
      .then((res) => {
        const data = extractData(res) || {}
        setForm({
          site_name: data.site_name || '',
          contact_email: data.contact_email || '',
          contact_phone: data.contact_phone || '',
          address: data.address || '',
          facebook: data.facebook || '',
          instagram: data.instagram || '',
          youtube: data.youtube || '',
          whatsapp: data.whatsapp || '',
          google_adsense_code: data.google_adsense_code || '',
          logo: null,
          favicon: null,
        })
        setPreview({ logo: data.logo || '', favicon: data.favicon || '' })
      })
      .catch((error) => showToast(extractError(error), 'error'))
      .finally(() => setLoading(false))
  }, [showToast])

  const handleField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    try {
      const payload = buildFormData(form, ['logo', 'favicon'])
      await adminSettingService.update(payload)
      showToast('Settings updated successfully')
    } catch (error) {
      showToast(extractError(error), 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <LoadingSpinner message="Loading settings..." />

  return (
    <>
      <AdminPageHeader title="Settings" subtitle="Manage site configuration and AdSense code" />
      <div className="card admin-card border-0 shadow-sm">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Site Name</label>
                <input className="form-control" value={form.site_name} onChange={(e) => handleField('site_name', e.target.value)} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Contact Email</label>
                <input type="email" className="form-control" value={form.contact_email} onChange={(e) => handleField('contact_email', e.target.value)} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Contact Phone</label>
                <input className="form-control" value={form.contact_phone} onChange={(e) => handleField('contact_phone', e.target.value)} />
              </div>
              <div className="col-md-6">
                <label className="form-label">WhatsApp</label>
                <input className="form-control" value={form.whatsapp} onChange={(e) => handleField('whatsapp', e.target.value)} />
              </div>
              <div className="col-12">
                <label className="form-label">Address</label>
                <textarea className="form-control" rows="2" value={form.address} onChange={(e) => handleField('address', e.target.value)} />
              </div>
              <div className="col-md-4">
                <label className="form-label">Facebook URL</label>
                <input className="form-control" value={form.facebook} onChange={(e) => handleField('facebook', e.target.value)} />
              </div>
              <div className="col-md-4">
                <label className="form-label">Instagram URL</label>
                <input className="form-control" value={form.instagram} onChange={(e) => handleField('instagram', e.target.value)} />
              </div>
              <div className="col-md-4">
                <label className="form-label">YouTube URL</label>
                <input className="form-control" value={form.youtube} onChange={(e) => handleField('youtube', e.target.value)} />
              </div>
              <div className="col-12">
                <label className="form-label">Google AdSense Code</label>
                <textarea className="form-control font-monospace" rows="4" value={form.google_adsense_code} onChange={(e) => handleField('google_adsense_code', e.target.value)} />
              </div>
              <div className="col-md-6">
                <ImageUploadField label="Logo" name="logo" value={form.logo} previewUrl={preview.logo} onChange={handleField} />
              </div>
              <div className="col-md-6">
                <ImageUploadField label="Favicon" name="favicon" value={form.favicon} previewUrl={preview.favicon} onChange={handleField} />
              </div>
            </div>
            <div className="mt-4">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : 'Save Settings'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default AdminSettings
