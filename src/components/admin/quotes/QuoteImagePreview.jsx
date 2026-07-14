function QuoteImagePreview({ lines, author }) {
  const activeLines = lines.filter((line) => line.trim())

  return (
    <div className="quote-image-preview">
      <div className="quote-image-preview-canvas">
        <div className="quote-image-preview-content">
          {activeLines.length === 0 ? (
            <p className="quote-image-preview-placeholder">Quote preview will appear here</p>
          ) : (
            activeLines.map((line, index) => (
              <p key={`${line}-${index}`} className="quote-image-preview-line">
                {line}
              </p>
            ))
          )}
        </div>
        {author?.trim() && (
          <div className="quote-image-preview-author">{author}</div>
        )}
      </div>
    </div>
  )
}

export default QuoteImagePreview
