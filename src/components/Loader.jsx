import React from 'react'
import Logo from '../assets/logo(2).png'

function Loader({ label = 'Loading experience...' }) {
  return (
    <div className="sk-loader" role="status" aria-live="polite" aria-label="Loading Softkhlome">
      <div className="sk-loader-ambient" aria-hidden="true" />

      <div className="sk-loader-card">
        <div className="sk-loader-orbit" aria-hidden="true">
          <span className="sk-loader-ring-outer" />
          <span className="sk-loader-ring-inner" />
          <div className="sk-loader-emblem">
            <img
              src={Logo}
              alt="Softkhlome"
              className="sk-loader-logo"
              loading="eager"
              decoding="sync"
            />
          </div>
        </div>

        <p className="sk-loader-brand">
          Softkhlome<span style={{ color: 'var(--color-accent)' }}>.</span>
        </p>

        <div className="sk-loader-track" aria-hidden="true">
          <span className="sk-loader-bar" />
        </div>

        <p className="sk-loader-caption">{label}</p>
      </div>
    </div>
  )
}

export default Loader