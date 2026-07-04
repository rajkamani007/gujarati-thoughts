import SEOHead from '../components/common/SEOHead'

function Terms() {
  return (
    <>
      <SEOHead title="Terms & Conditions" description="Terms and conditions for Gujarati Content website." />

      <div className="page-header mb-4">
        <h1 className="page-title h2">Terms & Conditions</h1>
      </div>

      <div className="static-page content-card card border-0 shadow-sm p-4">
        <p>Last updated: {new Date().toLocaleDateString('en-IN')}</p>

        <h2 className="h5 mt-4">1. Use of Service</h2>
        <p>
          By using this website, you agree to these terms and conditions.
          Content on this site is for personal and non-commercial use only.
        </p>

        <h2 className="h5 mt-4">2. Content & Copyright</h2>
        <p>
          All images, videos and written content on this website belong to their respective owners.
          Commercial use without permission is prohibited.
        </p>

        <h2 className="h5 mt-4">3. Limitation of Liability</h2>
        <p>
          We do not guarantee the accuracy of website content. Use of this website
          is at your own risk.
        </p>

        <h2 className="h5 mt-4">4. Changes</h2>
        <p>
          We reserve the right to modify these terms at any time.
        </p>
      </div>
    </>
  )
}

export default Terms
