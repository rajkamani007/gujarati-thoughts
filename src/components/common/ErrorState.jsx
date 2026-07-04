function ErrorState({ message = 'Something went wrong. Please try again.', onRetry }) {
  return (
    <div className="error-state text-center py-5">
      <i className="bi bi-exclamation-triangle display-4 text-danger" aria-hidden="true" />
      <h2 className="h5 mt-3">Error</h2>
      <p className="text-muted">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          <i className="bi bi-arrow-clockwise me-1" aria-hidden="true" />
          Try Again
        </button>
      )}
    </div>
  )
}

export default ErrorState
