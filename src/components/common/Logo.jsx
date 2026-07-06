import { Link } from 'react-router-dom'
import { SITE_NAME } from '../../utils/constants'

const SIZES = {
  sm: { icon: 32, text: '0.95rem' },
  md: { icon: 40, text: '1.1rem' },
  lg: { icon: 52, text: '1.35rem' },
}

function LogoIcon({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="site-logo__icon"
    >
      <rect width="64" height="64" rx="14" fill="#1a3a6b" />
      <rect x="4" y="4" width="56" height="56" rx="12" stroke="#f97316" strokeWidth="2" fill="none" opacity="0.5" />
      <path
        d="M16 18c0-3.5 3-6.5 7-6.5h10c4 0 7 2.8 7 6.5v1.5c0 3.5-3 6.5-7 6.5H27l-5 4.5v-4.5h-3c-4 0-7-3-7-6.5V18z"
        fill="#f97316"
      />
      <path d="M21 17h12M21 21h9" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fill="#fff"
        fontSize="16"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        GK
      </text>
      <path d="M43 46l7 7 3.5-10.5L43 46z" fill="#f97316" />
      <path d="M43 46l3.5 3.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function Logo({ showText = true, size = 'md', className = '', asLink = true, lightText = false }) {
  const { icon, text } = SIZES[size] || SIZES.md

  const content = (
    <span className={`site-logo d-inline-flex align-items-center gap-2 ${className}`}>
      <LogoIcon size={icon} />
      {showText && (
        <span
          className={`site-logo__text fw-bold ${lightText ? 'site-logo__text--light' : ''}`}
          style={{ fontSize: text, lineHeight: 1.2 }}
        >
          {SITE_NAME}
        </span>
      )}
    </span>
  )

  if (asLink) {
    return (
      <Link to="/" className="site-logo-link text-decoration-none" aria-label={SITE_NAME}>
        {content}
      </Link>
    )
  }

  return content
}

export { LogoIcon }
export default Logo
