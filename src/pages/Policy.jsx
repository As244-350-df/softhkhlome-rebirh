import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'

const CONSENT_STORAGE_KEY = 'softkhlome_cookie_consent'

function Policy() {
  const [cookieResetDone, setCookieResetDone] = useState(false)

  const handleResetCookies = () => {
    try {
      localStorage.removeItem(CONSENT_STORAGE_KEY)
    } catch {
      // Ignore storage failures
    }
    window.dispatchEvent(new CustomEvent('softkhlome:reset-cookies'))
    setCookieResetDone(true)
  }

  return (
    <>
      <Helmet>
        <title>Privacy Policy – Softkhlome Web Studio Malawi</title>
        <meta
          name="description"
          content="Read Softkhlome's Privacy Policy to learn how we collect, safeguard, and manage your personal data and cookie preferences in Malawi."
        />
        <link rel="canonical" href="https://softkhlome.vercel.app/policy" />
        <link rel="alternate" hrefLang="en-MW" href="https://softkhlome.vercel.app/policy" />
        <link rel="alternate" hrefLang="en" href="https://softkhlome.vercel.app/policy" />
        <link rel="alternate" hrefLang="x-default" href="https://softkhlome.vercel.app/policy" />
        <meta property="og:site_name" content="Softkhlome – Lilongwe, Malawi" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:locale:alternate" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Privacy Policy – Softkhlome Web Studio Malawi" />
        <meta
          property="og:description"
          content="Read Softkhlome's Privacy Policy to learn how we collect, safeguard, and manage your personal data and cookie preferences in Malawi."
        />
        <meta property="og:image" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta property="og:image:secure_url" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="720" />
        <meta property="og:image:height" content="696" />
        <meta property="og:image:alt" content="Softkhlome – Web Design &amp; Software Development Studio Logo" />
        <meta property="og:url" content="https://softkhlome.vercel.app/policy" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:domain" content="softkhlome.vercel.app" />
        <meta name="twitter:url" content="https://softkhlome.vercel.app/policy" />
        <meta name="twitter:title" content="Privacy Policy – Softkhlome Web Studio Malawi" />
        <meta
          name="twitter:description"
          content="Read Softkhlome's Privacy Policy to learn how we collect, safeguard, and manage your personal data and cookie preferences in Malawi."
        />
        <meta name="twitter:image" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta name="twitter:image:alt" content="Softkhlome – Privacy Policy" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": "https://softkhlome.vercel.app/policy#webpage",
                "name": "Privacy Policy – Softkhlome Web Studio Malawi",
                "url": "https://softkhlome.vercel.app/policy",
                "description": "Read Softkhlome's Privacy Policy to learn how we collect, safeguard, and manage your personal data and cookie preferences in Malawi.",
                "inLanguage": "en-MW",
                "isPartOf": { "@id": "https://softkhlome.vercel.app/#website" },
                "publisher": { "@id": "https://softkhlome.vercel.app/#localbusiness" }
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://softkhlome.vercel.app/" },
                  { "@type": "ListItem", "position": 2, "name": "Privacy Policy", "item": "https://softkhlome.vercel.app/policy" }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bs-body-bg)', minHeight: '80vh' }}>
        <section className="sk-page-hero py-5">
          <div className="container py-2 text-center" style={{ maxWidth: '880px' }}>
            <span className="section-kicker">Compliance &amp; Trust</span>
            <h1 className="section-title mb-3">Privacy Policy</h1>
            <p className="section-subtitle mb-3">
              Your privacy is important to us. This policy outlines how Softkhlome collects, uses, and safeguards your data.
            </p>
            <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 hero-meta-strip mb-4" style={{ fontSize: '0.88rem' }}>
              <span>Last Updated: April 14, 2026</span>
              <span>•</span>
              <span>Lilongwe, Malawi</span>
            </div>
            <a href="#privacy-contact" className="btn btn-accent">
              <span>Contact Privacy Team</span>
              <i className="bi bi-arrow-down-short" aria-hidden="true"></i>
            </a>
          </div>
        </section>

        <div className="py-5">
          <div className="container" style={{ maxWidth: '840px' }}>
            {/* Open Long-Form Editorial Legal Sections */}
            <section className="sk-editorial-row">
              <h2 className="h4 fw-bold mb-3" style={{ color: 'var(--bs-link-color)' }}>
                Introduction
              </h2>
              <p style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.75, marginBottom: '1rem' }}>
                Welcome to Softkhlome! We are committed to protecting your privacy and ensuring the security of your personal information.
                This Privacy Policy outlines how we collect, use, disclose, and safeguard your information when you visit our website,
                use our services, or interact with us.
              </p>
              <p style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.75, margin: 0 }}>
                By using our services, you agree to the collection and use of information in accordance with this policy.
                If you do not agree with our policies and practices, please do not use our services.
              </p>
            </section>

            <section className="sk-editorial-row">
              <h2 className="h4 fw-bold mb-3" style={{ color: 'var(--bs-link-color)' }}>
                Information We Collect
              </h2>
              <p className="mb-3" style={{ color: 'var(--bs-secondary-color)' }}>
                We collect information in the following ways:
              </p>

              <div className="row g-4 mb-3">
                <div className="col-md-6">
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--bs-body-color)' }}>Personal Information</h3>
                  <ul className="mb-0 ps-3" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.75 }}>
                    <li>Name, email address, and contact information</li>
                    <li>Account credentials and profile information</li>
                    <li>Payment information for transactions</li>
                    <li>Communication preferences and feedback</li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--bs-body-color)' }}>Automatically Collected Information</h3>
                  <ul className="mb-0 ps-3" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.75 }}>
                    <li>IP address and location data</li>
                    <li>Browser type and version</li>
                    <li>Device information and screen resolution</li>
                    <li>Pages visited and time spent on our site</li>
                    <li>Referral sources and click-through data</li>
                  </ul>
                </div>
              </div>

              <h3 className="h6 fw-bold mb-2 mt-4" style={{ color: 'var(--bs-body-color)' }}>Cookies and Tracking Technologies</h3>
              <p className="mb-0" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72 }}>
                We use cookies, web beacons, and similar technologies to enhance your experience,
                analyze site usage, and assist in our marketing efforts.
              </p>
            </section>

            <section className="sk-editorial-row">
              <h2 className="h4 fw-bold mb-3" style={{ color: 'var(--bs-link-color)' }}>
                How We Use Your Information
              </h2>
              <p className="mb-4" style={{ color: 'var(--bs-secondary-color)' }}>
                We use the collected information for the following purposes:
              </p>

              <div className="row g-4">
                <div className="col-md-6">
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--bs-body-color)' }}>Service Delivery</h3>
                  <ul className="list-unstyled mb-0" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72 }}>
                    <li>• Provide and maintain our services</li>
                    <li>• Process transactions and payments</li>
                    <li>• Send service-related communications</li>
                    <li>• Respond to your inquiries and support requests</li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--bs-body-color)' }}>Improvement &amp; Analytics</h3>
                  <ul className="list-unstyled mb-0" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72 }}>
                    <li>• Analyze usage patterns and trends</li>
                    <li>• Improve our website and services</li>
                    <li>• Develop new features and products</li>
                    <li>• Conduct research and surveys</li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--bs-body-color)' }}>Marketing &amp; Communication</h3>
                  <ul className="list-unstyled mb-0" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72 }}>
                    <li>• Send promotional materials (with consent)</li>
                    <li>• Provide personalized recommendations</li>
                    <li>• Conduct marketing campaigns</li>
                    <li>• Share updates about our services</li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--bs-body-color)' }}>Legal &amp; Security</h3>
                  <ul className="list-unstyled mb-0" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72 }}>
                    <li>• Ensure legal compliance</li>
                    <li>• Protect against fraud and abuse</li>
                    <li>• Enforce our terms of service</li>
                    <li>• Respond to legal requests</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="sk-editorial-row">
              <h2 className="h4 fw-bold mb-3" style={{ color: 'var(--bs-link-color)' }}>
                Information Sharing and Disclosure
              </h2>
              <p className="mb-3" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72 }}>
                We do not sell, trade, or rent your personal information to third parties. We only share information when necessary and with appropriate safeguards in place:
              </p>

              <div className="row g-4 mt-1">
                <div className="col-md-6">
                  <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--bs-body-color)' }}>With Your Consent</h3>
                  <p className="mb-3" style={{ color: 'var(--bs-secondary-color)' }}>
                    We share information when you explicitly agree to it.
                  </p>
                  <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--bs-body-color)' }}>Service Providers</h3>
                  <p className="mb-0" style={{ color: 'var(--bs-secondary-color)' }}>
                    Trusted third-party providers such as payment processors, hosting providers, and analytics services.
                  </p>
                </div>
                <div className="col-md-6">
                  <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--bs-body-color)' }}>Legal Requirements</h3>
                  <p className="mb-3" style={{ color: 'var(--bs-secondary-color)' }}>
                    Disclosed if required by law, court order, or to protect rights, property, or user safety.
                  </p>
                  <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--bs-body-color)' }}>Business Transfers</h3>
                  <p className="mb-0" style={{ color: 'var(--bs-secondary-color)' }}>
                    In any merger or acquisition, data remains governed by the same privacy safeguards.
                  </p>
                </div>
              </div>
            </section>

            <section className="sk-editorial-row">
              <h2 className="h4 fw-bold mb-3" style={{ color: 'var(--bs-link-color)' }}>
                Data Security
              </h2>
              <p className="mb-3" style={{ color: 'var(--bs-secondary-color)' }}>
                We implement comprehensive technical and administrative safeguards, though no online storage method is 100% immune to risk:
              </p>
              <div className="row g-4">
                <div className="col-md-6">
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--bs-body-color)' }}>Technical Measures</h3>
                  <ul className="list-unstyled mb-0" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72 }}>
                    <li>• SSL/TLS encryption for data transmission</li>
                    <li>• Secure data storage and access controls</li>
                    <li>• Regular security audits and updates</li>
                    <li>• Firewalls and intrusion detection systems</li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--bs-body-color)' }}>Administrative Measures</h3>
                  <ul className="list-unstyled mb-0" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72 }}>
                    <li>• Employee training on data protection</li>
                    <li>• Access restrictions and monitoring</li>
                    <li>• Incident response procedures</li>
                    <li>• Regular backup and recovery testing</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="sk-editorial-row">
              <h2 className="h4 fw-bold mb-3" style={{ color: 'var(--bs-link-color)' }}>
                Your Rights and Choices
              </h2>
              <div className="row g-0 sk-hairline-top sk-hairline-bottom mb-3">
                <div className="col-md-6 sk-ruled-col py-3">
                  <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--bs-link-color)' }}>Access &amp; Portability</h3>
                  <p className="small mb-0" style={{ color: 'var(--bs-secondary-color)' }}>
                    Request access to your personal data and obtain a copy in a portable format.
                  </p>
                </div>
                <div className="col-md-6 sk-ruled-col py-3">
                  <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--bs-link-color)' }}>Correction &amp; Deletion</h3>
                  <p className="small mb-0" style={{ color: 'var(--bs-secondary-color)' }}>
                    Request correction of inaccurate information or deletion subject to legal obligations.
                  </p>
                </div>
              </div>
              <p className="mb-0" style={{ color: 'var(--bs-secondary-color)' }}>
                To exercise these rights, contact our Lilongwe studio below.
              </p>
            </section>

            <section className="sk-editorial-row">
              <h2 className="h4 fw-bold mb-3" style={{ color: 'var(--bs-link-color)' }}>
                Cookies and Tracking Technologies
              </h2>
              <div className="table-responsive mb-3">
                <table className="table table-striped mb-0">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Purpose</th>
                      <th>Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Essential Cookies</td>
                      <td>Enable core website functionality</td>
                      <td>Session</td>
                    </tr>
                    <tr>
                      <td>Analytics Cookies</td>
                      <td>Track usage and performance</td>
                      <td>2 years</td>
                    </tr>
                    <tr>
                      <td>Marketing Cookies</td>
                      <td>Deliver personalized ads</td>
                      <td>1 year</td>
                    </tr>
                    <tr>
                      <td>Functional Cookies</td>
                      <td>Remember your preferences</td>
                      <td>1 year</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="d-flex flex-wrap align-items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetCookies}
                  className="btn btn-brand-outline btn-sm"
                >
                  <i className="bi bi-sliders" aria-hidden="true"></i>
                  <span>Manage Cookie Preferences</span>
                </button>
                {cookieResetDone && (
                  <span role="status" style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--bs-link-color)' }}>
                    Cookie preferences panel opened below.
                  </span>
                )}
              </div>
            </section>

            <section className="sk-editorial-row">
              <h2 className="h4 fw-bold mb-3" style={{ color: 'var(--bs-link-color)' }}>
                Children&apos;s Privacy, Transfers &amp; Policy Updates
              </h2>
              <p style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72 }}>
                Our services are not intended for children under 13 years of age, and we promptly delete any inadvertently collected child data upon notice. International transfers follow applicable safeguards, and material updates appear on this page with an updated effective date.
              </p>
            </section>

            <section id="privacy-contact" className="sk-lesson-section-accent mt-3 mb-4">
              <h2 className="h4 fw-bold mb-3" style={{ color: 'var(--bs-link-color)' }}>
                Contact Privacy Team
              </h2>
              <div className="row g-4">
                <div className="col-md-6">
                  <div className="mb-3">
                    <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--bs-body-color)' }}>Email</h3>
                    <a href="mailto:softkhlome@gmail.com" className="text-decoration-none" style={{ color: 'var(--bs-link-color)', fontWeight: 600 }}>
                      softkhlome@gmail.com
                    </a>
                  </div>
                  <div className="mb-3">
                    <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--bs-body-color)' }}>Phone</h3>
                    <a href="tel:+265886522243" className="text-decoration-none tabular-nums" style={{ color: 'var(--bs-link-color)', fontWeight: 600 }}>
                      +265 886 522 243
                    </a>
                  </div>
                  <div>
                    <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--bs-body-color)' }}>Business Hours</h3>
                    <p className="mb-0" style={{ color: 'var(--bs-secondary-color)' }}>Monday - Friday: 8:00 AM - 5:00 PM CAT</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <h3 className="h6 fw-bold mb-1" style={{ color: 'var(--bs-body-color)' }}>Address</h3>
                  <address className="mb-0" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.75 }}>
                    Softkhlome<br />
                    26 Bunda Mitundu<br />
                    Lilongwe, Malawi
                  </address>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default Policy