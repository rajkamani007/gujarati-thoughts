import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import GoogleAd from '../components/ads/GoogleAd'

function AppLayout() {
  return (
    <div className="app d-flex flex-column min-vh-100">
      <Header />

      <main className="app-main flex-grow-1 py-3 py-md-4">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-9">
              <Outlet />
            </div>
            <aside className="col-lg-3 d-none d-lg-block">
              <div className="sidebar-sticky">
                <GoogleAd slot="sidebar" />
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AppLayout
