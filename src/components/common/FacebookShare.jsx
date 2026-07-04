import { getShareUrl } from '../../utils/share'

function FacebookShare({ url, path, label = 'Facebook', className = 'btn btn-primary btn-sm' }) {
  const shareUrl = url || getShareUrl(path)

  const handleShare = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <button type="button" className={className} onClick={handleShare}>
      <i className="bi bi-facebook me-1" aria-hidden="true" />
      {label}
    </button>
  )
}

export default FacebookShare
