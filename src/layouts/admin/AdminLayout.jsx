import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminNavbar from './AdminNavbar'
import AdminSidebar from './AdminSidebar'

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="admin-layout">
      <AdminSidebar collapsed={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && <div className="admin-sidebar-backdrop d-lg-none" onClick={() => setSidebarOpen(false)} />}
      <div className="admin-main">
        <AdminNavbar onToggleSidebar={() => setSidebarOpen(true)} />
        <main className="admin-content container-fluid py-4">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
