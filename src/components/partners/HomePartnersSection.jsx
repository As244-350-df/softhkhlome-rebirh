import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getPublishedPartners, buildPartnerOutboundPath } from '../../data/partners'
import PartnerLogo from './PartnerLogo'
import { usePartnerStatus } from './usePartnerStatus'

function HomePartnersSection() {
  const partners = getPublishedPartners()
  const { statusMap } = usePartnerStatus()

  if (!partners.length) return null

  return (
    <section id="partners" className="py-5 sk-cobalt-surface-band">
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        <div className="row g-4 align-items-end mb-4">
          <motion.div
            className="col-lg-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <span className="section-kicker">Partners &amp; Solutions</span>
            <h2 className="section-title mb-2">Our Partners &amp; Technology Solutions</h2>
            <p className="mb-0" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.98rem', maxWidth: '62ch', lineHeight: 1.68 }}>
              At Softkhlome, we believe that meaningful digital solutions are strengthened through collaboration. We work with and recommend technology providers and business solutions that complement our services and create additional value for our clients.
            </p>
          </motion.div>

          <div className="col-lg-4 text-lg-end">
            <Link to="/partners" className="btn btn-brand-outline">
              <span>Explore All Partners</span>
              <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>

        <div className="d-flex flex-column">
          {partners.map((partner) => {
            const referralActive = Boolean(statusMap[partner.slug]?.referralActive)
            const outboundHref = buildPartnerOutboundPath(partner.slug, { source: 'website' })

            return (
              <motion.article
                key={partner.id}
                className="sk-editorial-row"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42 }}
              >
                <div className="row g-4 align-items-center">
                  <div className="col-md-4 col-lg-3">
                    <PartnerLogo partner={partner} size="md" />
                  </div>

                  <div className="col-md-8 col-lg-6">
                    <div
                      className="mb-1 d-flex flex-wrap align-items-center gap-2"
                      style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--bs-link-color)' }}
                    >
                      {partner.relationshipType && (
                        <>
                          <span>{partner.relationshipType}</span>
                          <span aria-hidden="true" style={{ color: 'var(--bs-secondary-color)' }}>
                            ·
                          </span>
                        </>
                      )}
                      <span style={{ color: 'var(--bs-secondary-color)' }}>{partner.category}</span>
                      {partner.featured && (
                        <>
                          <span aria-hidden="true" style={{ color: 'var(--bs-secondary-color)' }}>
                            ·
                          </span>
                          <span style={{ color: 'var(--brand-accent)' }}>Featured</span>
                        </>
                      )}
                    </div>

                    <h3 className="mb-2" style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--bs-body-color)' }}>
                      <Link
                        to={`/partners/${partner.slug}`}
                        className="text-decoration-none"
                        style={{ color: 'inherit' }}
                      >
                        {partner.name}
                      </Link>
                    </h3>

                    <p className="mb-0" style={{ fontSize: '0.93rem', lineHeight: 1.65, color: 'var(--bs-secondary-color)', maxWidth: '58ch' }}>
                      {partner.shortDescription}
                    </p>
                  </div>

                  <div className="col-lg-3 d-flex flex-wrap flex-lg-column align-items-lg-end gap-2">
                    <Link to={`/partners/${partner.slug}`} className="btn btn-primary btn-sm">
                      <span>View Profile</span>
                      <i className="bi bi-arrow-right" aria-hidden="true"></i>
                    </Link>
                    {referralActive ? (
                      <a
                        href={outboundHref}
                        rel="sponsored noopener noreferrer"
                        className="text-decoration-none d-inline-flex align-items-center gap-1"
                        style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--bs-link-color)' }}
                      >
                        <span>Visit via Referral</span>
                        <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                      </a>
                    ) : partner.websiteUrl ? (
                      <a
                        href={partner.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-decoration-none d-inline-flex align-items-center gap-1"
                        style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--bs-link-color)' }}
                      >
                        <span>Official Website</span>
                        <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HomePartnersSection
