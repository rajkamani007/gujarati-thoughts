import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { NAV_LINKS, SITE_NAME, SITE_TAGLINE } from '../../utils/constants'
import SearchBar from '../common/SearchBar'
import GoogleAd from '../ads/GoogleAd'

function MobileMenu({ isOpen, onClose }) {
  return (
    <>
      <div
        className={`mobile-menu-backdrop ${isOpen ? 'show' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        className={`mobile-menu ${isOpen ? 'open' : ''}`}
        aria-label="Mobile menu"
        aria-hidden={!isOpen}
      >
        <div className="mobile-menu-header">
          <span className="fw-bold">{SITE_NAME}</span>
          <button
            type="button"
            className="btn btn-link text-dark p-0"
            onClick={onClose}
            aria-label="Close menu"
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        </div>
        <ul className="mobile-menu-list">
          {NAV_LINKS.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} onClick={onClose} className="mobile-menu-link">
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mobile-menu-search px-3 pb-3">
          <SearchBar />
        </div>
      </nav>
    </>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header sticky-top">
      <div className="header-top py-2 d-none d-lg-block">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <small className="text-white-50">{SITE_TAGLINE}</small>
            <div className="header-search-wrap">
              <SearchBar className="header-search" />
            </div>
          </div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg navbar-dark bg-primary-custom py-2">
        <div className="container">
          <Link to="/" className="navbar-brand fw-bold d-flex align-items-center gap-2">
            <i className="bi bi-chat-quote-fill text-warning" aria-hidden="true" />
            <span>{SITE_NAME}</span>
          </Link>

          <button
            type="button"
            className="navbar-toggler border-0 d-lg-none"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <i className="bi bi-list fs-3" aria-hidden="true" />
          </button>

          <div className="collapse navbar-collapse d-none d-lg-flex">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {NAV_LINKS.map((link) => (
                <li className="nav-item" key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      `nav-link${isActive ? ' active' : ''}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      <div className="container py-2 d-none d-md-block">
        <GoogleAd slot="header" />
      </div>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}

export default Header
