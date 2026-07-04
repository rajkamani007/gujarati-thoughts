import SEOHead from '../components/common/SEOHead'

function PrivacyPolicy() {
  return (
    <>
      <SEOHead title="Privacy Policy" description="Privacy policy for Gujarati Content website." />

      <div className="page-header mb-4">
        <h1 className="page-title h2">Privacy Policy</h1>
      </div>

      <div className="static-page content-card card border-0 shadow-sm p-4">
        <p>Last updated: {new Date().toLocaleDateString('en-IN')}</p>

        <h2 className="h5 mt-4">1. Information We Collect</h2>
        <p>
          We may collect your name, email and information submitted through the contact form.
          We may also use cookies and analytics tools.
        </p>

        <h2 className="h5 mt-4">2. How We Use Information</h2>
        <p>
          Collected information is used to improve the website, respond to your questions
          and provide our services.
        </p>

        <h2 className="h5 mt-4">3. Google AdSense</h2>
        <p>
          This website may display ads through Google AdSense. Google may use third-party
          cookies to personalize ads.
        </p>

        <h2 className="h5 mt-4">4. Contact</h2>
        <p>
          For privacy-related questions, please contact us through our Contact page.
        </p>
      </div>
    </>
  )
}

export default PrivacyPolicy
