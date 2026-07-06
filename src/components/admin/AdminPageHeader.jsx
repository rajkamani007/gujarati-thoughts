function AdminPageHeader({ title, subtitle, action }) {
  return (
    <div className="admin-page-header d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
      <div>
        <h1 className="admin-page-title h3 mb-1">{title}</h1>
        {subtitle && <p className="text-muted mb-0">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export default AdminPageHeader
