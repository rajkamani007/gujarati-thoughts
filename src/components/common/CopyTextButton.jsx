import { useState } from 'react'
import { copyToClipboard } from '../../utils/share'

function CopyTextButton({ text, label = 'Copy Text', className = 'btn btn-outline-primary btn-sm' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const success = await copyToClipboard(text)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <button type="button" className={className} onClick={handleCopy} disabled={!text}>
      <i className={`bi bi-${copied ? 'check-lg' : 'clipboard'} me-1`} aria-hidden="true" />
      {copied ? 'Copied!' : label}
    </button>
  )
}

export default CopyTextButton
