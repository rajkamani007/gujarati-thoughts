function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="text-center py-5" role="status" aria-live="polite">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3 text-muted mb-0">{message}</p>
    </div>
  )
}

export default LoadingSpinner
