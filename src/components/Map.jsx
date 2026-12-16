import React from 'react'

function Map({ zoom = 14, lat, lon }) {
  const effectiveZoom = Math.max(zoom || 14, 13)
  const src = `https://maps.google.com/maps?q=${lat},${lon}&t=k&z=${effectiveZoom}&ie=UTF8&iwloc=&output=embed`
  const externalMapUrl = `https://www.google.com/maps/@?api=1&map_action=map&center=${lat},${lon}&zoom=${effectiveZoom}&basemap=satellite`

  return (
    <div
      className="gis-map w-100"
      style={{
        borderRadius: '12px',
        overflow: 'hidden',
        backgroundColor: '#060913',
        border: '1px solid rgba(255, 255, 255, 0.18)'
      }}
    >
      <div style={{ width: '100%', height: '165px', position: 'relative' }}>
        <iframe
          title="Softkhlome Studio Satellite Map - Lilongwe, Malawi"
          width="100%"
          height="100%"
          scrolling="no"
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ display: 'block', width: '100%', height: '100%', border: 0 }}
        />
      </div>

      <div
        className="d-flex align-items-center justify-content-between px-3 py-2"
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          fontSize: '0.78rem',
          color: 'rgba(255, 255, 255, 0.82)'
        }}
      >
        <span className="d-inline-flex align-items-center gap-1">
          <i className="bi bi-globe-europe-africa" style={{ color: '#7DD3FC' }} aria-hidden="true"></i>
          <span>Satellite · Lilongwe</span>
        </span>
        <a
          href={externalMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#ff9233', fontWeight: 600, fontSize: '0.78rem' }}
        >
          Satellite View <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
        </a>
      </div>
    </div>
  )
}

export default Map