function EmptyState({ icon = 'inbox', title = 'No content found', message }) {
  return (
    <div className="empty-state text-center py-5">
      <i className={`bi bi-${icon} display-4 text-muted`} aria-hidden="true" />
      <h2 className="h5 mt-3">{title}</h2>
      {message && <p className="text-muted mb-0">{message}</p>}
    </div>
  )
}

export default EmptyState
