import { useNavigate } from 'react-router-dom'

function SearchBar({ placeholder = 'Search...', className = '' }) {
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const query = e.target.elements.q.value.trim()
    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`)
    }
  }

  return (
    <form className={`search-bar ${className}`} role="search" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="search"
          name="q"
          className="form-control"
          placeholder={placeholder}
          aria-label="Search"
        />
        <button className="btn btn-primary" type="submit">
          <i className="bi bi-search" aria-hidden="true" />
          <span className="visually-hidden">Search</span>
        </button>
      </div>
    </form>
  )
}

export default SearchBar
