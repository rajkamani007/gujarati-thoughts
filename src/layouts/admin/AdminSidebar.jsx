import { NavLink } from 'react-router-dom'
import Logo from '../../components/common/Logo'

const menuItems = [
  { to: '/admin/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
  { to: '/admin/categories', icon: 'bi-folder', label: 'Categories' },
  { to: '/admin/quotes', icon: 'bi-chat-quote', label: 'Quotes' },
  { to: '/admin/video-status', icon: 'bi-camera-video', label: 'Video Status' },
  { to: '/admin/blogs', icon: 'bi-journal-text', label: 'Blogs' },
  { to: '/admin/wallpapers', icon: 'bi-image', label: 'Wallpapers' },
  { to: '/admin/contacts', icon: 'bi-envelope', label: 'Contacts' },
  { to: '/admin/settings', icon: 'bi-gear', label: 'Settings' },
  { to: '/admin/profile', icon: 'bi-person', label: 'Profile' },
]

function AdminSidebar({ collapsed, onClose }) {
  return (
    <aside className={`admin-sidebar ${collapsed ? 'show' : ''}`}>
      <div className="admin-sidebar-brand px-3 py-3 d-flex align-items-center justify-content-between">
        <Logo size="sm" asLink={false} lightText showText />
        <button type="button" className="btn btn-sm btn-outline-light d-lg-none ms-auto" onClick={onClose}>
          <i className="bi bi-x-lg" />
        </button>
      </div>
      <nav className="admin-sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <i className={`bi ${item.icon}`} aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default AdminSidebar
