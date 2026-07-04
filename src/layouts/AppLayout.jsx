import { Outlet } from 'react-router-dom'

function AppLayout() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <p className="app-brand">Fullstack App</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Fullstack App</p>
        </div>
      </footer>
    </div>
  )
}

export default AppLayout
