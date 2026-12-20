import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getPublishedPartners } from '../../data/partners'
import PartnerLogo from './PartnerLogo'

function AboutPartnersSection() {
  const partners = getPublishedPartners()

  return (
    <section
      id="about-partners"
      className="py-5"
      style={{
        backgroundColor: 'var(--bs-body-bg)',
        borderTop: '1px solid var(--bs-border-color)'
      }}
    >
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        <div className="row g-5 align-items-start">
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <span className="section-kicker">Collaboration</span>
            <h2 className="section-title mb-3">Building Strong Digital Partnerships</h2>
            <p className="mb-3" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.96rem', lineHeight: 1.72, maxWidth: '58ch' }}>
              At Softkhlome, we recognise that delivering meaningful digital solutions sometimes requires collaboration beyond our own services. Through our relationships with technology providers and complementary businesses, we aim to connect clients with useful tools, specialised services, and additional opportunities.
            </p>
            <p className="mb-4" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.94rem', lineHeight: 1.7, maxWidth: '58ch' }}>
              Every listed relationship is clearly labelled by its actual status—affiliate relationships are never presented as formal strategic partnerships, and partners remain independent companies outside Softkhlome.
            </p>
            <Link to="/partners" className="btn btn-primary">
              <span>Explore Partners &amp; Solutions</span>
              <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </Link>
          </motion.div>

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className="d-flex flex-column">
              {partners.map((partner) => (
                <div key={partner.id} className="sk-editorial-row py-4">
                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
                    <PartnerLogo partner={partner} size="sm" />
                    {partner.relationshipType && (
                      <span
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: 'var(--bs-link-color)'
                        }}
                      >
                        {partner.relationshipType}
                      </span>
                    )}
                  </div>
                  <p className="mb-2" style={{ fontSize: '0.92rem', color: 'var(--bs-secondary-color)', lineHeight: 1.65 }}>
                    {partner.shortDescription}
                  </p>
                  <Link
                    to={`/partners/${partner.slug}`}
                    className="d-inline-flex align-items-center gap-1 text-decoration-none"
                    style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--bs-link-color)' }}
                  >
                    <span>Read {partner.name} overview</span>
                    <i className="bi bi-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutPartnersSection
