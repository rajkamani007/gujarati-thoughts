function GoogleAd({ slot = 'placeholder', format = 'auto', className = '', label }) {
  const labels = {
    header: 'Header Ad',
    sidebar: 'Sidebar Ad',
    incontent: 'In-Content Ad',
    footer: 'Footer Ad',
  }

  return (
    <aside
      className={`google-ad google-ad--${slot} ${className}`}
      data-ad-slot={slot}
      data-ad-format={format}
      aria-label={label || labels[slot] || 'Advertisement'}
    >
      <div className="google-ad__placeholder">
        <span className="google-ad__label">AdSense</span>
        <span className="google-ad__slot">{labels[slot] || slot}</span>
        {/* Replace with actual AdSense script when ready:
        <ins className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-XXXXXXXX"
          data-ad-slot="XXXXXXXX"
          data-ad-format={format}
        />
        */}
      </div>
    </aside>
  )
}

export default GoogleAd
