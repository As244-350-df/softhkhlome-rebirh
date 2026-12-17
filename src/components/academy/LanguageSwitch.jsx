import React from 'react'
import { useAcademy } from '../../context/academyContext'

function LanguageSwitch({ compact = false }) {
  const { language, setLanguage } = useAcademy()

  return (
    <div
      className="d-inline-flex align-items-center gap-2"
      role="group"
      aria-label="Course language switcher"
    >
      {!compact && (
        <span
          className="d-none d-sm-inline-flex align-items-center gap-1 hero-lang-label"
          style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--bs-secondary-color)' }}
        >
          <i className="bi bi-translate" style={{ color: 'var(--bs-link-color)' }}></i>
          <span>{language === 'ny' ? 'Chilankhulo:' : 'Language:'}</span>
        </span>
      )}

      <div className="segmented-control" style={{ padding: '0.2rem' }}>
        <button
          type="button"
          onClick={() => setLanguage('ny')}
          aria-pressed={language === 'ny'}
          className={`segmented-tab ${language === 'ny' ? 'active' : ''}`.trim()}
          style={{
            padding: compact ? '0.32rem 0.65rem' : '0.4rem 0.85rem',
            fontSize: compact ? '0.78rem' : '0.82rem'
          }}
        >
          Chichewa
        </button>
        <button
          type="button"
          onClick={() => setLanguage('en')}
          aria-pressed={language === 'en'}
          className={`segmented-tab ${language === 'en' ? 'active' : ''}`.trim()}
          style={{
            padding: compact ? '0.32rem 0.65rem' : '0.4rem 0.85rem',
            fontSize: compact ? '0.78rem' : '0.82rem'
          }}
        >
          English
        </button>
      </div>
    </div>
  )
}

export default LanguageSwitch
