import { useState } from 'react'
import SEOHead from '../components/common/SEOHead'
import { contactService } from '../services/contactService'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setStatus({ type: '', message: '' })

    try {
      await contactService.submit(form)
      setStatus({ type: 'success', message: 'Your message was sent successfully!' })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      setStatus({
        type: 'danger',
        message: err.response?.data?.message || 'Failed to send message. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <SEOHead title="Contact" description="Contact us for questions and suggestions." />

      <div className="page-header mb-4">
        <h1 className="page-title h2">Contact Us</h1>
        <p className="text-muted mb-0">Send us your questions and suggestions</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          {status.message && (
            <div className={`alert alert-${status.type}`} role="alert">
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="card shadow-sm border-0 p-4">
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="subject" className="form-label">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="form-control"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                id="message"
                name="message"
                className="form-control"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  <i className="bi bi-send me-1" aria-hidden="true" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Contact
