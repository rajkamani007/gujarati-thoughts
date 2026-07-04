function CategoryFilter({ categories = [], activeSlug, onChange, className = '' }) {
  if (!categories.length) return null

  return (
    <div className={`category-filter ${className}`}>
      <div className="d-flex flex-wrap gap-2">
        <button
          type="button"
          className={`btn btn-sm ${!activeSlug ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => onChange?.('')}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id || cat.slug}
            type="button"
            className={`btn btn-sm ${activeSlug === cat.slug ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => onChange?.(cat.slug)}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  )
}

export default CategoryFilter
