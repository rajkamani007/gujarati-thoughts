import SEOHead from '../components/common/SEOHead'
import GoogleAd from '../components/ads/GoogleAd'

function About() {
  return (
    <>
      <SEOHead
        title="About Us"
        description="Gujarati Content website — your trusted source for quotes, status and wallpapers."
      />

      <div className="page-header mb-4">
        <h1 className="page-title h2">About Us</h1>
      </div>

      <div className="static-page content-card card border-0 shadow-sm p-4">
        <p className="lead">
          Welcome! We are committed to providing the best Gujarati content online.
        </p>

        <p>
          On our website you will find Gujarati quotes, quote images, video status,
          festival posts, blog articles and HD wallpapers — all in one place.
        </p>

        <GoogleAd slot="incontent" className="my-4" />

        <h2 className="h5 mt-4">Our Mission</h2>
        <p>
          To promote Gujarati language and culture through digital media and
          provide high-quality shareable content.
        </p>

        <h2 className="h5 mt-4">Why Choose Us?</h2>
        <ul>
          <li>Fresh and updated content daily</li>
          <li>Mobile-friendly and fast website</li>
          <li>Easy download and share options</li>
          <li>Special collections for festivals and celebrations</li>
        </ul>
      </div>
    </>
  )
}

export default About
