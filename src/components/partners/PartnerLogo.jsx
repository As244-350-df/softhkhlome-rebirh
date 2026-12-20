import React, { useEffect, useState } from 'react'

function readCurrentTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.getAttribute('data-bs-theme') === 'dark' ||
    document.body.classList.contains('dark')
    ? 'dark'
    : 'light'
}

/**
 * Renders an approved official partner logo with light/dark variant support,
 * preserved aspect ratio, descriptive alt text, and a crisp typographic fallback
 * when trademark permission is pending or an image fails to load.
 */
function PartnerLogo({
  partner,
  surface = 'auto',
  size = 'md',
  className = ''
}) {
  const [theme, setTheme] = useState('light')
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const sync = () => setTheme(readCurrentTheme())
    sync()

    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-bs-theme']
    })
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class']
    })
    return () => observer.disconnect()
  }, [])

  const isDarkSurface = surface === 'dark' || (surface === 'auto' && theme === 'dark')
  const candidateSrc = partner?.logoApproved
    ? isDarkSurface
      ? partner.logoDark || partner.logoLight
      : partner.logoLight || partner.logoDark
    : ''

  const dimensions =
    size === 'lg'
      ? { height: '78px', minWidth: '170px', icon: '44px', font: '1.35rem', mono: '1rem' }
      : size === 'sm'
      ? { height: '48px', minWidth: '120px', icon: '32px', font: '1rem', mono: '0.82rem' }
      : { height: '62px', minWidth: '148px', icon: '38px', font: '1.15rem', mono: '0.92rem' }

  const showImage = Boolean(candidateSrc && !imgFailed)

  const hasCustomBg = Boolean(showImage && partner?.logoBg)

  const frameStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: dimensions.height,
    minWidth: dimensions.minWidth,
    maxWidth: '100%',
    padding: hasCustomBg ? '0.4rem 0.85rem' : showImage ? '0.35rem 0.7rem' : '0.45rem 0.9rem',
    borderRadius: '10px',
    backgroundColor: hasCustomBg
      ? partner.logoBg
      : isDarkSurface
      ? 'rgba(255, 255, 255, 0.08)'
      : '#FFFFFF',
    border: hasCustomBg
      ? '1px solid rgba(255, 255, 255, 0.14)'
      : isDarkSurface
      ? '1px solid rgba(255, 255, 255, 0.18)'
      : '1px solid var(--bs-border-color)'
  }

  if (showImage) {
    return (
      <div className={className} style={frameStyle}>
        <img
          src={candidateSrc}
          alt={partner.logoAlt || `${partner.name} logo`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          style={{
            height: '100%',
            maxWidth: '100%',
            width: 'auto',
            objectFit: 'contain'
          }}
        />
      </div>
    )
  }

  const monogram =
    partner?.monogram ||
    String(partner?.name || 'P')
      .split(/\s+/)
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()

  const isLongName = String(partner?.name || '').length > 16

  return (
    <div
      className={className}
      style={{
        ...frameStyle,
        height: 'auto',
        minHeight: dimensions.height,
        justifyContent: 'flex-start'
      }}
      role="img"
      aria-label={`${partner?.name || 'Partner'} typographic mark`}
    >
      <div className="d-inline-flex align-items-center gap-2" style={{ maxWidth: '100%', minWidth: 0 }}>
        <span
          aria-hidden="true"
          style={{
            width: dimensions.icon,
            height: dimensions.icon,
            borderRadius: '8px',
            backgroundColor: isDarkSurface ? '#FFFFFF' : '#004CF6',
            color: isDarkSurface ? '#004CF6' : '#FFFFFF',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: dimensions.mono,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            letterSpacing: '-0.02em'
          }}
        >
          {monogram}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: isLongName && size === 'md' ? '0.96rem' : dimensions.font,
            lineHeight: 1.18,
            color: isDarkSurface ? '#FFFFFF' : 'var(--bs-body-color)',
            letterSpacing: '-0.02em',
            minWidth: 0,
            overflowWrap: 'anywhere'
          }}
        >
          {partner?.name}
        </span>
      </div>
    </div>
  )
}

export default PartnerLogo
