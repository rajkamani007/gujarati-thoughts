function WhatsAppShare({ text, url, label = 'WhatsApp', className = 'btn btn-success btn-sm' }) {
  const handleShare = () => {
    const message = url ? `${text}\n${url}` : text
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <button type="button" className={className} onClick={handleShare}>
      <i className="bi bi-whatsapp me-1" aria-hidden="true" />
      {label}
    </button>
  )
}

export default WhatsAppShare
