import { downloadFile } from '../../utils/share'

function DownloadButton({ url, filename, label = 'Download', className = 'btn btn-primary btn-sm' }) {
  const handleDownload = () => {
    if (url) downloadFile(url, filename)
  }

  return (
    <button type="button" className={className} onClick={handleDownload} disabled={!url}>
      <i className="bi bi-download me-1" aria-hidden="true" />
      {label}
    </button>
  )
}

export default DownloadButton
