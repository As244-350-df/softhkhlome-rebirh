import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import PartnerCard from '../components/partners/PartnerCard'
import { usePartnerStatus } from '../components/partners/usePartnerStatus'
import { SplitDiscMatrix } from '../components/GeometricMotif'
import {
  getPublishedPartners,
  getPartnerCategories
} from '../data/partners'

const PARTNERSHIP_BENEFITS = [
  {
    title: 'Relevant Digital Tools',
    description:
      'Discover practical business software vetted for relevance to small service firms, growing brands, and organizations operating in Malawi and beyond.'
  },
  {
    title: 'Complementary Business Solutions',
    description:
      'Explore platforms that extend what Softkhlome builds—such as invoicing follow-up, operational workflows, and supporting infrastructure.'
  },
  {
    title: 'Informed Technology Recommendations',
    description:
      'Review clear, honest summaries of what each solution does, which tools it connects with, and who it fits best before deciding.'
  },
  {
    title: 'Transparent Relationship Labelling',
    description:
      'Every listing states the actual relationship type—affiliate links carry plain disclosures and are never misrepresented as ownership or formal endorsements.'
  }
]

function Partners() {
  const publishedPartners = useMemo(() => getPublishedPartners(), [])
  const categories = useMemo(() => getPartnerCategories(), [])
  const [activeCategory, setActiveCategory] = useState('All')
  const { statusMap } = usePartnerStatus()

  const filteredPartners = useMemo(() => {
    if (activeCategory === 'All') return publishedPartners
    return publishedPartners.filter((partner) => partner.category === activeCategory)
  }, [activeCategory, publishedPartners])

  const canonical = 'https://softkhlome.vercel.app/partners'
  const pageTitle = 'Partners & Recommended Solutions – Softkhlome'
  const pageDescription =
    'Discover vetted business software, cloud hosting, and technology solutions recommended by Softkhlome to complement our web development, design, and training.'

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="en-MW" href={canonical} />
        <link rel="alternate" hrefLang="en" href={canonical} />
        <link rel="alternate" hrefLang="x-default" href={canonical} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Softkhlome – Lilongwe, Malawi" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta property="og:image:alt" content="Softkhlome Partners & Recommended Solutions" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:url" content={canonical} />
        <meta name="twitter:image" content="https://softkhlome.vercel.app/logo(2).png" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': `${canonical}#webpage`,
                url: canonical,
                name: pageTitle,
                description: pageDescription,
                inLanguage: 'en-MW',
                isPartOf: { '@id': 'https://softkhlome.vercel.app/#website' },
                about: { '@id': 'https://softkhlome.vercel.app/#localbusiness' },
                mainEntity: { '@id': `${canonical}#partner-list` }
              },
              {
                '@type': 'ItemList',
                '@id': `${canonical}#partner-list`,
                name: 'Softkhlome Partners & Recommended Solutions',
                numberOfItems: publishedPartners.length,
                itemListElement: publishedPartners.map((p, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: p.name,
                  url: `https://softkhlome.vercel.app/partners/${p.slug}`,
                  description: p.shortDescription
                }))
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.vercel.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Partners & Solutions', item: canonical }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        {/* Hero Section */}
        <section className="sk-page-hero py-5">
          <div className="container py-4" style={{ maxWidth: '1120px' }}>
            <nav aria-label="Breadcrumb" className="hero-breadcrumbs mb-3" style={{ fontSize: '0.84rem' }}>
              <Link to="/" className="text-decoration-none">Home</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span>Partners &amp; Solutions</span>
            </nav>

            <div className="row g-4 align-items-end">
              <motion.div
                className="col-lg-8"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="section-kicker">Softkhlome Network</span>
                <h1 className="section-title mb-3">Growing Through Strategic Partnerships</h1>
                <p className="lead mb-4" style={{ maxWidth: '60ch' }}>
                  Discover the technology providers, business organisations, and digital solutions that complement Softkhlome&apos;s services. Through collaboration, we aim to connect individuals and businesses with valuable digital opportunities.
                </p>

                <div className="d-flex flex-wrap gap-3">
                  <a href="#featured-partners" className="btn btn-accent btn-lg">
                    <span>Explore Our Partners</span>
                    <i className="bi bi-arrow-down" aria-hidden="true"></i>
                  </a>
                </div>
              </motion.div>

              <div className="col-lg-4 d-none d-lg-flex justify-content-end align-items-end pb-2">
                <SplitDiscMatrix rows={3} cols={5} size={18} gap={10} variant="on-cobalt" />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Partners & Directory */}
        <section id="featured-partners" className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
          <div className="container py-4" style={{ maxWidth: '1120px' }}>
            <div className="row g-3 align-items-end mb-4 pb-3 sk-hairline-bottom">
              <div className="col-lg-7">
                <span className="section-kicker">Directory</span>
                <h2 className="section-title mb-2">Featured Partners &amp; Recommended Solutions</h2>
                <p className="mb-0" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.96rem', maxWidth: '58ch' }}>
                  Confirmed partnerships and affiliate programs published by Softkhlome. Each listing reflects its exact relationship status and remains independent of Softkhlome.
                </p>
              </div>

              {categories.length > 1 && (
                <div className="col-lg-5 d-flex justify-content-lg-end">
                  <div className="segmented-control" role="tablist" aria-label="Filter partners by category">
                    {['All', ...categories].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={activeCategory === cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`segmented-tab ${activeCategory === cat ? 'active' : ''}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {filteredPartners.length > 0 ? (
              <div className="row g-4">
                {filteredPartners.map((partner) => (
                  <div
                    key={partner.id}
                    className={filteredPartners.length === 1 ? 'col-12' : 'col-12 col-lg-6'}
                  >
                    <PartnerCard
                      partner={partner}
                      referralActive={Boolean(statusMap[partner.slug]?.referralActive)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-5 text-center sk-hairline-bottom">
                <p className="mb-3" style={{ color: 'var(--bs-secondary-color)' }}>
                  No published partners match this category yet.
                </p>
                <button
                  type="button"
                  className="btn btn-brand-outline btn-sm"
                  onClick={() => setActiveCategory('All')}
                >
                  Show All Partners
                </button>
              </div>
            )}

            <div className="mt-4 pt-3 sk-hairline-top d-flex flex-wrap align-items-start justify-content-between gap-3">
              <p className="mb-0" style={{ fontSize: '0.84rem', color: 'var(--bs-secondary-color)', maxWidth: '72ch', lineHeight: 1.6 }}>
                <strong style={{ color: 'var(--bs-body-color)' }}>Relationship &amp; Referral Transparency: </strong>
                Referral links on this page may earn Softkhlome a commission on qualifying subscriptions at no additional cost to you. External partner sites handle their own accounts, billing, support, and terms.
              </p>
            </div>
          </div>
        </section>

        {/* Partnership Benefits (Open Ruled Grid) */}
        <section className="py-5 sk-cobalt-surface-band">
          <div className="container py-4" style={{ maxWidth: '1120px' }}>
            <div className="mb-4" style={{ maxWidth: '64ch' }}>
              <span className="section-kicker">Client Value</span>
              <h2 className="section-title mb-2">How Collaborations Support Our Clients</h2>
              <p className="mb-0" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.96rem', lineHeight: 1.68 }}>
                Alongside our core web development, graphic design, and Softkhlome Academy services, curated partner recommendations help clients evaluate practical tools with clarity.
              </p>
            </div>

            <div className="row g-0 sk-hairline-top sk-hairline-bottom">
              {PARTNERSHIP_BENEFITS.map((benefit, idx) => (
                <div key={benefit.title} className="col-12 col-md-6 sk-ruled-col">
                  <span
                    className="sk-editorial-index d-block mb-2 tabular-nums"
                    style={{ fontSize: '1.85rem' }}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="mb-2" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--bs-body-color)' }}>
                    {benefit.title}
                  </h3>
                  <p className="mb-0" style={{ fontSize: '0.93rem', color: 'var(--bs-secondary-color)', lineHeight: 1.66 }}>
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 d-flex flex-wrap gap-3 align-items-center justify-content-between">
              <p className="mb-0" style={{ fontSize: '0.88rem', color: 'var(--bs-secondary-color)' }}>
                Looking for custom website design, application engineering, or digital skills training?
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Link to="/#services" className="btn btn-brand-outline btn-sm">
                  <span>View Softkhlome Services</span>
                </Link>
                <Link to="/learn" className="btn btn-brand-outline btn-sm">
                  <span>Softkhlome Academy</span>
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

export default Partners
