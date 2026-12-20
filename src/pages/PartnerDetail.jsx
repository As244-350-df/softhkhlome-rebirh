import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import PartnerLogo from '../components/partners/PartnerLogo'
import { usePartnerStatus } from '../components/partners/usePartnerStatus'
import {
  getPartnerBySlug,
  buildPartnerOutboundPath,
  isValidHttpUrl
} from '../data/partners'

function PartnerDetail() {
  const { slug } = useParams()
  const partner = getPartnerBySlug(slug, { includeUnpublished: false })
  const { statusMap } = usePartnerStatus()

  if (!partner) {
    return (
      <>
        <Helmet>
          <title>Partner Not Found – Softkhlome</title>
          <meta
            name="description"
            content="The requested Softkhlome partner profile is unavailable or has not been published."
          />
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <NavBar />
        <main
          className="py-5 d-flex align-items-center justify-content-center"
          style={{ backgroundColor: 'var(--bs-body-bg)', minHeight: '65vh' }}
        >
          <div className="container text-center" style={{ maxWidth: '540px' }}>
            <span className="section-kicker">Partner Directory</span>
            <h1 className="section-title mb-3">Partner Profile Unavailable</h1>
            <p className="section-subtitle mb-4">
              This partner listing has not been published yet or may have moved. Browse our confirmed partners and recommended solutions.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-2">
              <Link to="/partners" className="btn btn-primary">
                <span>View All Partners</span>
                <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </Link>
              <Link to="/" className="btn btn-brand-outline">
                <span>Return Home</span>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const canonical = `https://softkhlome.vercel.app/partners/${partner.slug}`
  const referralActive = Boolean(statusMap[partner.slug]?.referralActive)
  const outboundHref = buildPartnerOutboundPath(partner.slug, { source: 'website' })
  const hasWebsite = isValidHttpUrl(partner.websiteUrl)
  const ogImageUrl = partner.ogImage
    ? `https://softkhlome.vercel.app${partner.ogImage}`
    : 'https://softkhlome.vercel.app/logo(2).png'
  const logoUrl =
    partner.logoApproved && partner.logoLight
      ? `https://softkhlome.vercel.app${partner.logoLight}`
      : undefined

  return (
    <>
      <Helmet>
        <title>{partner.seoTitle || `${partner.name} – Softkhlome Partner`}</title>
        <meta name="description" content={partner.seoDescription || partner.shortDescription} />
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="en-MW" href={canonical} />
        <link rel="alternate" hrefLang="en" href={canonical} />
        <link rel="alternate" hrefLang="x-default" href={canonical} />
        <meta
          name="robots"
          content={
            partner.indexable
              ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
              : 'noindex, follow'
          }
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Softkhlome – Lilongwe, Malawi" />
        <meta property="og:title" content={partner.seoTitle || `${partner.name} – Softkhlome Partner`} />
        <meta property="og:description" content={partner.seoDescription || partner.shortDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:image:alt" content={partner.relationshipType ? `${partner.name} – Softkhlome ${partner.relationshipType}` : `${partner.name} – Softkhlome Partner`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={partner.seoTitle || `${partner.name} – Softkhlome Partner`} />
        <meta name="twitter:description" content={partner.seoDescription || partner.shortDescription} />
        <meta name="twitter:url" content={canonical} />
        <meta name="twitter:image" content={ogImageUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebPage',
                '@id': `${canonical}#webpage`,
                url: canonical,
                name: partner.seoTitle || `${partner.name} – Softkhlome Partner`,
                description: partner.seoDescription || partner.shortDescription,
                inLanguage: 'en-MW',
                isPartOf: { '@id': 'https://softkhlome.vercel.app/#website' },
                primaryImageOfPage: {
                  '@type': 'ImageObject',
                  url: ogImageUrl
                },
                about: {
                  '@type': 'Organization',
                  name: partner.name,
                  ...(hasWebsite ? { url: partner.websiteUrl, sameAs: [partner.websiteUrl] } : {}),
                  ...(logoUrl ? { logo: logoUrl } : {}),
                  description: partner.fullDescription || partner.shortDescription,
                  ...(partner.productsAndServices?.length
                    ? {
                        hasOfferCatalog: {
                          '@type': 'OfferCatalog',
                          name: `${partner.name} Solutions`,
                          itemListElement: partner.productsAndServices.map((item) => ({
                            '@type': 'Offer',
                            itemOffered: {
                              '@type': 'Service',
                              name: item.title,
                              description: item.description
                            }
                          }))
                        }
                      }
                    : {})
                }
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.vercel.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Partners & Solutions', item: 'https://softkhlome.vercel.app/partners' },
                  { '@type': 'ListItem', position: 3, name: partner.name, item: canonical }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        {/* Profile Hero */}
        <section className="sk-page-hero py-5">
          <div className="container py-4" style={{ maxWidth: '1120px' }}>
            <nav aria-label="Breadcrumb" className="hero-breadcrumbs mb-4" style={{ fontSize: '0.84rem' }}>
              <Link to="/" className="text-decoration-none">Home</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <Link to="/partners" className="text-decoration-none">Partners</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span>{partner.name}</span>
            </nav>

            <div className="row g-4 align-items-center">
              <div className="col-lg-8">
                <div className="mb-3">
                  <PartnerLogo partner={partner} surface="dark" size="lg" />
                </div>
                <div
                  className="mb-2 d-flex flex-wrap align-items-center gap-2"
                  style={{ fontSize: '0.84rem', fontWeight: 700, color: '#7DD3FC', letterSpacing: '0.03em' }}
                >
                  {partner.relationshipType && (
                    <>
                      <span>{partner.relationshipType}</span>
                      <span aria-hidden="true">·</span>
                    </>
                  )}
                  <span>{partner.category}</span>
                  {partner.affiliateProgram && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{partner.affiliateProgram}</span>
                    </>
                  )}
                </div>
                <h1 className="section-title mb-3">{partner.name}</h1>
                <p className="lead mb-0" style={{ maxWidth: '60ch' }}>
                  {partner.tagline}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Profile Spread */}
        <section className="py-5">
          <div className="container py-3" style={{ maxWidth: '1120px' }}>
            <div className="row g-5 align-items-start">
              {/* Left Content Column */}
              <div className="col-lg-8">
                <div className="pb-4 mb-4 sk-hairline-bottom">
                  <span className="section-kicker">Organisation Overview</span>
                  <h2 className="mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 1.9rem)', fontWeight: 700 }}>
                    About {partner.name}
                  </h2>
                  <p className="mb-0" style={{ fontSize: '0.98rem', lineHeight: 1.75, color: 'var(--bs-secondary-color)' }}>
                    {partner.fullDescription}
                  </p>
                </div>

                {partner.productsAndServices?.length > 0 && (
                  <div className="pb-4 mb-4 sk-hairline-bottom">
                    <span className="section-kicker">Capabilities</span>
                    <h2 className="mb-3" style={{ fontSize: 'clamp(1.45rem, 2.4vw, 1.8rem)', fontWeight: 700 }}>
                      Products &amp; Core Features
                    </h2>
                    <div className="d-flex flex-column">
                      {partner.productsAndServices.map((item, idx) => (
                        <div key={item.title} className="sk-editorial-row py-3">
                          <div className="d-flex align-items-baseline gap-3">
                            <span
                              className="tabular-nums flex-shrink-0"
                              style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--bs-link-color)' }}
                            >
                              0{idx + 1}
                            </span>
                            <div>
                              <h3 className="mb-1" style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--bs-body-color)' }}>
                                {item.title}
                              </h3>
                              <p className="mb-0" style={{ fontSize: '0.93rem', color: 'var(--bs-secondary-color)', lineHeight: 1.66 }}>
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {partner.clientBenefits?.length > 0 && (
                  <div className="pb-4 mb-4 sk-hairline-bottom">
                    <span className="section-kicker">Relevance</span>
                    <h2 className="mb-3" style={{ fontSize: 'clamp(1.45rem, 2.4vw, 1.8rem)', fontWeight: 700 }}>
                      Benefits for Softkhlome Clients
                    </h2>
                    <ul className="ps-3 mb-0 d-flex flex-column gap-2" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.95rem', lineHeight: 1.68 }}>
                      {partner.clientBenefits.map((benefit) => (
                        <li key={benefit}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {partner.useCases?.length > 0 && (
                  <div className="pb-2">
                    <span className="section-kicker">Practical Fit</span>
                    <h2 className="mb-3" style={{ fontSize: 'clamp(1.45rem, 2.4vw, 1.8rem)', fontWeight: 700 }}>
                      Common Use Cases
                    </h2>
                    <div className="row g-0 sk-hairline-top sk-hairline-bottom">
                      {partner.useCases.map((uc) => (
                        <div key={uc.title} className="col-12 col-md-4 sk-ruled-col py-3">
                          <h3 className="mb-2" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--bs-body-color)' }}>
                            {uc.title}
                          </h3>
                          <p className="mb-0" style={{ fontSize: '0.88rem', color: 'var(--bs-secondary-color)', lineHeight: 1.6 }}>
                            {uc.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Action Column */}
              <aside className="col-lg-4">
                <div className="surface-card-alt p-4" style={{ position: 'sticky', top: '96px' }}>
                  <div className="pb-3 mb-3 sk-hairline-bottom">
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-link-color)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                      Relationship Details
                    </div>
                    <h3 className="mt-1 mb-0" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                      {partner.name}
                    </h3>
                  </div>

                  <dl className="mb-4" style={{ fontSize: '0.88rem' }}>
                    {partner.relationshipType && (
                      <div className="d-flex justify-content-between align-items-baseline gap-3 py-2 sk-hairline-bottom">
                        <dt className="flex-shrink-0 text-nowrap" style={{ color: 'var(--bs-secondary-color)', fontWeight: 500 }}>Relationship</dt>
                        <dd className="mb-0 text-end" style={{ color: 'var(--bs-body-color)', fontWeight: 600 }}>
                          {partner.relationshipType}
                        </dd>
                      </div>
                    )}
                    <div className="d-flex justify-content-between align-items-baseline gap-3 py-2 sk-hairline-bottom">
                      <dt className="flex-shrink-0 text-nowrap" style={{ color: 'var(--bs-secondary-color)', fontWeight: 500 }}>Category</dt>
                      <dd className="mb-0 text-end" style={{ color: 'var(--bs-body-color)', fontWeight: 600 }}>
                        {partner.category}
                      </dd>
                    </div>
                    {partner.verifiedHighlights?.map((row) => (
                      <div key={row.label} className="d-flex justify-content-between align-items-baseline gap-3 py-2 sk-hairline-bottom">
                        <dt className="flex-shrink-0 text-nowrap" style={{ color: 'var(--bs-secondary-color)', fontWeight: 500 }}>{row.label}</dt>
                        <dd className="mb-0 text-end" style={{ color: 'var(--bs-body-color)', fontWeight: 600 }}>
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="d-grid gap-2">
                    {referralActive ? (
                      <a
                        href={outboundHref}
                        rel="sponsored noopener noreferrer"
                        className="btn btn-accent"
                      >
                        <span>{partner.referralCtaText || partner.ctaText}</span>
                        <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                      </a>
                    ) : (
                      <div
                        className="p-3"
                        style={{
                          borderRadius: '8px',
                          backgroundColor: 'var(--bg-surface-soft)',
                          border: '1px solid var(--bs-border-color)',
                          fontSize: '0.83rem',
                          lineHeight: 1.55,
                          color: 'var(--bs-secondary-color)'
                        }}
                      >
                        <strong style={{ color: 'var(--bs-body-color)', display: 'block', marginBottom: '0.2rem' }}>
                          Referral Link Pending Activation
                        </strong>
                        <span>{partner.referralPendingMessage}</span>
                      </div>
                    )}

                    {hasWebsite && (
                      <a
                        href={partner.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-brand-outline"
                      >
                        <span>Visit Official Website</span>
                        <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                      </a>
                    )}
                  </div>

                  {partner.discloseReferral && partner.affiliateDisclosure && (
                    <p
                      className="mb-0 mt-3 pt-3 sk-hairline-top"
                      style={{ fontSize: '0.8rem', lineHeight: 1.55, color: 'var(--bs-secondary-color)' }}
                    >
                      <strong style={{ color: 'var(--bs-body-color)' }}>Referral Disclosure: </strong>
                      {partner.affiliateDisclosure}
                    </p>
                  )}

                  <div className="mt-3 pt-3 sk-hairline-top">
                    <Link
                      to="/partners"
                      className="text-decoration-none d-inline-flex align-items-center gap-1"
                      style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--bs-link-color)' }}
                    >
                      <i className="bi bi-arrow-left" aria-hidden="true"></i>
                      <span>Back to All Partners</span>
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Cross-Link Back to Softkhlome Services */}
        <section className="py-5 sk-cobalt-surface-band">
          <div className="container py-3" style={{ maxWidth: '1120px' }}>
            <div className="row g-4 align-items-center">
              <div className="col-lg-8">
                <h2 className="mb-2" style={{ fontSize: '1.45rem', fontWeight: 700 }}>
                  Need Help Connecting Tools to Your Website?
                </h2>
                <p className="mb-0" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.94rem', maxWidth: '60ch' }}>
                  Softkhlome designs and builds custom business websites, web applications, and digital workflows for growing organizations in Malawi and globally.
                </p>
              </div>
              <div className="col-lg-4 d-flex flex-wrap gap-2 justify-content-lg-end">
                <Link to="/#contact" className="btn btn-primary">
                  <span>Start a Project</span>
                  <i className="bi bi-arrow-right" aria-hidden="true"></i>
                </Link>
                <Link to="/partners" className="btn btn-brand-outline">
                  <span>All Partners</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default PartnerDetail
