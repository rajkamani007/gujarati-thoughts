import { Link } from 'react-router-dom'
import { SITE_NAME } from '../../utils/constants'
import GoogleAd from '../ads/GoogleAd'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer mt-auto">
      <div className="container py-3">
        <GoogleAd slot="footer" className="mb-4" />
      </div>

      <div className="footer-main py-4">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <h2 className="h5 text-warning mb-3">{SITE_NAME}</h2>
              <p className="text-white-50 small mb-0">
                Gujarati quotes, quote images, video status, festival posts, blog and wallpapers —
                the best content in one place.
              </p>
            </div>
            <div className="col-6 col-md-4">
              <h3 className="h6 text-warning mb-3">Links</h3>
              <ul className="list-unstyled footer-links">
                <li><Link to="/quote-images">Quote Images</Link></li>
                <li><Link to="/video-status">Video Status</Link></li>
                <li><Link to="/festival-posts">Festival Posts</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/wallpapers">Wallpapers</Link></li>
              </ul>
            </div>
            <div className="col-6 col-md-4">
              <h3 className="h6 text-warning mb-3">Info</h3>
              <ul className="list-unstyled footer-links">
                <li><Link to="/about-us">About Us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                <li><Link to="/terms-and-conditions">Terms & Conditions</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom py-3">
        <div className="container text-center">
          <p className="mb-0 small text-white-50">
            &copy; {currentYear} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
