import React from 'react'
import { Link } from 'react-router-dom'
import PartnerLogo from './PartnerLogo'
import { buildPartnerOutboundPath, isValidHttpUrl } from '../../data/partners'

function PartnerCard({ partner, referralActive = false }) {
  const outboundHref = buildPartnerOutboundPath(partner.slug, { source: 'website' })
  const hasWebsite = isValidHttpUrl(partner.websiteUrl)

  return (
    <article
      className="surface-card d-flex flex-column justify-content-between h-100 p-4 p-md-5"
      style={{ borderTop: partner.featured ? '3px solid var(--bs-primary)' : undefined }}
    >
      <div>
        <div className="d-flex flex-column align-items-start gap-3 mb-4">
          <PartnerLogo partner={partner} size="md" />
          <div
            className="d-inline-flex flex-wrap align-items-center gap-2"
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              color: 'var(--bs-link-color)',
              letterSpacing: '0.02em'
            }}
          >
            {partner.featured && (
              <>
                <span style={{ color: 'var(--brand-accent)' }}>Featured</span>
                {partner.relationshipType && (
                  <span aria-hidden="true" style={{ color: 'var(--bs-secondary-color)' }}>
                    ·
                  </span>
                )}
              </>
            )}
            {partner.relationshipType && <span>{partner.relationshipType}</span>}
          </div>
        </div>

        <div
          className="mb-2 d-flex flex-wrap align-items-center gap-2"
          style={{ fontSize: '0.82rem', color: 'var(--bs-secondary-color)', fontWeight: 600 }}
        >
          <span>{partner.category}</span>
          {partner.affiliateProgram && (
            <>
              <span aria-hidden="true">·</span>
              <span>{partner.affiliateProgram}</span>
            </>
          )}
        </div>

        <h3
          className="mb-2"
          style={{
            fontSize: 'clamp(1.35rem, 2.2vw, 1.65rem)',
            fontWeight: 700,
            color: 'var(--bs-body-color)',
            lineHeight: 1.25
          }}
        >
          <Link to={`/partners/${partner.slug}`} className="text-decoration-none" style={{ color: 'inherit' }}>
            {partner.name}
          </Link>
        </h3>

        <p
          className="mb-4"
          style={{ fontSize: '0.95rem', lineHeight: 1.68, color: 'var(--bs-secondary-color)', maxWidth: '58ch' }}
        >
          {partner.shortDescription}
        </p>

        {partner.integrations?.length > 0 && (
          <div
            className="pt-3 mb-4 sk-hairline-top"
            style={{ fontSize: '0.82rem', color: 'var(--bs-secondary-color)' }}
          >
            <strong style={{ color: 'var(--bs-body-color)', fontWeight: 600 }}>Compatible with: </strong>
            <span>{partner.integrations.join(' · ')}</span>
          </div>
        )}
      </div>

      <div>
        <div className="d-flex flex-wrap align-items-center gap-2 pt-3 sk-hairline-top">
          <Link to={`/partners/${partner.slug}`} className="btn btn-primary">
            <span>View Partner Profile</span>
            <i className="bi bi-arrow-right" aria-hidden="true"></i>
          </Link>

          {referralActive ? (
            <a
              href={outboundHref}
              rel="sponsored noopener noreferrer"
              className="btn btn-accent"
            >
              <span>{partner.referralCtaText || partner.ctaText}</span>
              <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
            </a>
          ) : hasWebsite ? (
            <a
              href={partner.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-brand-outline"
            >
              <span>Official Website</span>
              <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
            </a>
          ) : null}
        </div>

        <p
          className="mb-0 mt-3"
          style={{ fontSize: '0.78rem', lineHeight: 1.5, color: 'var(--bs-secondary-color)' }}
        >
          {partner.discloseReferral && partner.affiliateDisclosure
            ? partner.affiliateDisclosure
            : 'Independent third-party provider. Accounts, billing, and support are managed directly with the partner.'}
        </p>
      </div>
    </article>
  )
}

export default PartnerCard
