function QuoteLinesEditor({ lines, onChange }) {
  const updateLine = (index, value) => {
    const next = [...lines]
    next[index] = value
    onChange(next)
  }

  const addLine = () => onChange([...lines, ''])

  const removeLine = (index) => {
    if (lines.length === 1) {
      onChange([''])
      return
    }
    onChange(lines.filter((_, i) => i !== index))
  }

  return (
    <div className="quote-lines-editor">
      {lines.map((line, index) => (
        <div key={index} className="quote-line-row mb-2">
          <label className="form-label mb-1">Quote Line {index + 1}</label>
          <div className="d-flex gap-2">
            <input
              type="text"
              className="form-control"
              value={line}
              onChange={(e) => updateLine(index, e.target.value)}
              placeholder={`Enter quote line ${index + 1}`}
            />
            {index === lines.length - 1 ? (
              <button type="button" className="btn btn-primary quote-line-btn" onClick={addLine}>
                Add
              </button>
            ) : (
              <button type="button" className="btn btn-danger quote-line-btn" onClick={() => removeLine(index)}>
                Delete
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default QuoteLinesEditor
