import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from './NavBar'
import Footer from './Footer'

const TERMS_ACCEPT_STORAGE_KEY = 'softkhlome_terms_accepted'

const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    title: 'Acceptance & Responsible Use',
    body: 'By using Softkhlome, you agree that you have read, understood, and accepted these Terms and Conditions, including our Privacy Policy and any other policies published on the site. You agree to use the service responsibly and lawfully, to avoid any action that could harm the website, interfere with other users, or violate applicable regulations. Softkhlome retains the right to update, modify, or discontinue any part of the service at any time without notice. Continued access after such changes constitutes your acceptance of the revised terms.'
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property & Account Responsibility',
    body: 'You acknowledge that all content, text, images, logos, trademarks, and software presented on Softkhlome are owned by Softkhlome or its licensors. These materials are provided for your personal, non-commercial use only. Reproduction, distribution, adaptation, or republication without express written permission is prohibited. You are responsible for maintaining the confidentiality of your account credentials and for all activity occurring under your account.'
  },
  {
    id: 'warranties-liability',
    title: 'Warranties & Limitation of Liability',
    body: 'Softkhlome makes no warranty that the service will be uninterrupted, error-free, or secure. We are not liable for any direct, indirect, incidental, special, or consequential damages that may arise from your use of the website, to the extent permitted by law. You agree that any disputes will be governed by applicable law and that our liability is limited to the fullest extent allowed.'
  },
  {
    id: 'legal-inquiries',
    title: 'General Scope & Inquiries',
    body: 'This section describes our general terms and is not a substitute for legal advice. If you have any questions or require clarification, please contact us before accepting. Acceptance indicates your consent to these terms and your agreement to abide by the policies and guidelines described here.'
  }
]

function TermsMod() {
  const [accepted, setAccepted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        if (localStorage.getItem(TERMS_ACCEPT_STORAGE_KEY) === 'true') {
          setAccepted(true)
        }
      } catch {
        // Ignore storage errors
      }
    }, 0)
    return () => clearTimeout(timer)
  }, [])

  const handleAccept = () => {
    setAccepted(true)
    try {
      localStorage.setItem(TERMS_ACCEPT_STORAGE_KEY, 'true')
    } catch {
      // Ignore storage errors
    }
  }

  const handleReset = () => {
    setAccepted(false)
    try {
      localStorage.removeItem(TERMS_ACCEPT_STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <>
      <Helmet>
        <title>Terms of Service – Softkhlome Web Studio Malawi</title>
        <meta name="description" content="Review Softkhlome's Terms of Service outlining project engagement guidelines, intellectual property, and service policies in Malawi." />
        <link rel="canonical" href="https://softkhlome.vercel.app/terms" />
        <link rel="alternate" hrefLang="en-MW" href="https://softkhlome.vercel.app/terms" />
        <link rel="alternate" hrefLang="en" href="https://softkhlome.vercel.app/terms" />
        <link rel="alternate" hrefLang="x-default" href="https://softkhlome.vercel.app/terms" />
        <meta property="og:site_name" content="Softkhlome – Lilongwe, Malawi" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:locale:alternate" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Terms of Service – Softkhlome Web Studio Malawi" />
        <meta property="og:description" content="Review Softkhlome's Terms of Service outlining project engagement guidelines, intellectual property, and service policies in Malawi." />
        <meta property="og:image" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta property="og:image:secure_url" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="720" />
        <meta property="og:image:height" content="696" />
        <meta property="og:image:alt" content="Softkhlome – Web Design &amp; Software Development Studio Logo" />
        <meta property="og:url" content="https://softkhlome.vercel.app/terms" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:domain" content="softkhlome.vercel.app" />
        <meta name="twitter:url" content="https://softkhlome.vercel.app/terms" />
        <meta name="twitter:title" content="Terms of Service – Softkhlome Web Studio Malawi" />
        <meta name="twitter:description" content="Review Softkhlome's Terms of Service outlining project engagement guidelines, intellectual property, and service policies in Malawi." />
        <meta name="twitter:image" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta name="twitter:image:alt" content="Softkhlome – Terms of Service" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": "https://softkhlome.vercel.app/terms#webpage",
              "name": "Terms of Service – Softkhlome Web Studio Malawi",
              "url": "https://softkhlome.vercel.app/terms",
              "description": "Review Softkhlome's Terms of Service outlining project engagement guidelines, intellectual property, and service policies in Malawi.",
              "inLanguage": "en-MW",
              "isPartOf": { "@id": "https://softkhlome.vercel.app/#website" },
              "publisher": { "@id": "https://softkhlome.vercel.app/#localbusiness" }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://softkhlome.vercel.app/" },
                { "@type": "ListItem", "position": 2, "name": "Terms of Service", "item": "https://softkhlome.vercel.app/terms" }
              ]
            }
          ]
        })}</script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bs-body-bg)', minHeight: '80vh' }}>
        <section className="sk-page-hero py-5">
          <div className="container py-2 text-center" style={{ maxWidth: '880px' }}>
            <span className="section-kicker">Service Agreement</span>
            <h1 className="section-title mb-3">Terms and Conditions</h1>
            <p className="section-subtitle mb-4">
              Review Softkhlome&apos;s operational and service agreement covering our agency services and Softkhlome Academy platform.
            </p>
            <div className="d-flex justify-content-center flex-wrap gap-3">
              <a href="#terms-sections" className="btn btn-accent">
                <span>Read All Terms</span>
                <i className="bi bi-arrow-down-short" aria-hidden="true"></i>
              </a>
              <Link to="/policy" className="btn btn-brand-outline-light">
                <i className="bi bi-shield-check" aria-hidden="true"></i>
                <span>Privacy Policy</span>
              </Link>
            </div>
          </div>
        </section>

        <section id="terms-sections" className="py-5">
          <div className="container" style={{ maxWidth: '860px' }}>
            <div className="d-flex flex-column mb-5">
              {TERMS_SECTIONS.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="sk-editorial-row"
                >
                  <div className="row g-3 align-items-baseline">
                    <div className="col-md-4">
                      <h2 className="h5 mb-0" style={{ fontWeight: 800, color: 'var(--bs-body-color)' }}>
                        {section.title}
                      </h2>
                    </div>
                    <div className="col-md-8">
                      <p className="mb-0" style={{ lineHeight: 1.78, color: 'var(--bs-secondary-color)' }}>
                        {section.body}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="sk-lesson-section-accent text-center">
              <h2 className="h4 fw-bold mb-2" style={{ color: 'var(--bs-body-color)' }}>
                Agreement Acknowledgment
              </h2>
              <p className="mb-4 mx-auto" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.95rem', maxWidth: '58ch' }}>
                Confirm below to record your acknowledgment in this browser, or contact our Lilongwe studio if you need clarification before engaging our services.
              </p>

              <div className="d-flex justify-content-center gap-3 flex-wrap mb-3">
                <button
                  type="button"
                  className="btn btn-accent btn-lg"
                  onClick={handleAccept}
                  disabled={accepted}
                >
                  <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
                  <span>{accepted ? 'Terms Accepted' : 'Accept Terms'}</span>
                </button>
                {accepted && (
                  <button
                    type="button"
                    className="btn btn-brand-outline btn-lg"
                    onClick={handleReset}
                  >
                    Reset Acceptance
                  </button>
                )}
              </div>

              {accepted ? (
                <p role="status" className="mb-0" style={{ color: 'var(--bs-link-color)', fontWeight: 600, fontSize: '0.9rem' }}>
                  <i className="bi bi-check-circle-fill me-2" aria-hidden="true"></i>
                  Thank you. Your acknowledgment of Softkhlome&apos;s Terms of Service is saved in this browser.
                </p>
              ) : (
                <p role="status" className="mb-0" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.88rem' }}>
                  Questions about a project contract or Academy licensing? Reach us at{' '}
                  <a href="mailto:softkhlome@gmail.com" style={{ color: 'var(--bs-link-color)', fontWeight: 600 }}>
                    softkhlome@gmail.com
                  </a>{' '}
                  or inspect our{' '}
                  <Link to="/learn/licensing" style={{ color: 'var(--bs-link-color)', fontWeight: 600 }}>
                    Sources &amp; Licensing Registry
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default TermsMod