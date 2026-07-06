function AdminPagination({ pagination, onPageChange }) {
  if (!pagination || pagination.lastPage <= 1) return null

  const pages = Array.from({ length: pagination.lastPage }, (_, index) => index + 1)

  return (
    <nav aria-label="Admin pagination" className="mt-3">
      <ul className="pagination pagination-sm mb-0">
        <li className={`page-item ${pagination.currentPage === 1 ? 'disabled' : ''}`}>
          <button type="button" className="page-link" onClick={() => onPageChange(pagination.currentPage - 1)}>
            Previous
          </button>
        </li>
        {pages.map((page) => (
          <li key={page} className={`page-item ${pagination.currentPage === page ? 'active' : ''}`}>
            <button type="button" className="page-link" onClick={() => onPageChange(page)}>
              {page}
            </button>
          </li>
        ))}
        <li className={`page-item ${pagination.currentPage === pagination.lastPage ? 'disabled' : ''}`}>
          <button type="button" className="page-link" onClick={() => onPageChange(pagination.currentPage + 1)}>
            Next
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default AdminPagination
