import React, { useState, useEffect } from 'react'
import { useAcademy } from '../../context/academyContext'
import { localizeCourse } from '../../data/academy'

function CertificateModal({ course, onClose }) {
  const { state, language, updateLearnerProfile } = useAcademy()
  const [nameInput, setNameInput] = useState(state.learner.name || '')

  useEffect(() => {
    if (!course) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [course, onClose])

  if (!course) return null
  const loc = localizeCourse(course, language)
  const isEn = language === 'en'

  const displayName = state.learner.name?.trim() || (isEn ? 'Softkhlome Academy Graduate' : 'Wophunzira wa Softkhlome Academy')
  const dateStr = new Date().toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  const certId = `SK-${course.slug.toUpperCase().slice(0, 6)}-${new Date().getFullYear()}`

  const handleSaveName = (e) => {
    e.preventDefault()
    if (nameInput.trim()) {
      updateLearnerProfile({ name: nameInput.trim() })
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
      style={{ backgroundColor: 'rgba(2, 6, 23, 0.72)', zIndex: 1090, overflowY: 'auto' }}
    >
      <div
        className="surface-card p-4 w-100"
        style={{ maxWidth: '720px', backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h2 id="certificate-modal-title" className="mb-0" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
            {isEn ? 'Certificate of Completion' : 'Chitupa Chomaliza Maphunziro'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-brand-outline btn-sm"
            style={{ minWidth: '36px', minHeight: '36px' }}
            aria-label={isEn ? 'Close certificate modal' : 'Tsekani chitupa'}
          >
            <i className="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>

        {/* Name customization form */}
        <form onSubmit={handleSaveName} className="d-flex flex-wrap gap-2 mb-3">
          <input
            type="text"
            className="form-control flex-grow-1"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder={isEn ? 'Enter your full name for this certificate...' : 'Lembani dzina lanu lonse pa Certificate...'}
            aria-label="Certificate holder name"
          />
          <button type="submit" className="btn btn-brand-primary btn-sm">
            {isEn ? 'Update Name' : 'Sinthani Dzina'}
          </button>
        </form>

        {/* Printable Certificate Card */}
        <div
          id="printable-certificate"
          className="p-4 p-md-5 text-center rounded-3 mb-3"
          style={{
            backgroundColor: 'var(--bg-surface-soft)',
            border: '2px solid var(--color-primary)'
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-accent)', letterSpacing: '0.08em' }}>
            SOFTKHLOME ACADEMY · LILONGWE, MALAWI
          </div>
          <h3 className="mt-2 mb-1" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
            {isEn ? 'Certificate of Completion' : 'Chitupa Chomizira Maphunziro'}
          </h3>
          <p className="mb-3" style={{ fontSize: '0.88rem', color: 'var(--text-subtle)' }}>
            Certificate of Completion (Bilingual Chichewa / English Technical Curriculum)
          </p>

          <p className="mb-1" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            {isEn ? 'Proudly presented to:' : 'Chitupa ichi chikuperekedwa kwa:'}
          </p>
          <div
            className="my-2"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              fontWeight: 800,
              color: 'var(--color-primary)'
            }}
          >
            {displayName}
          </div>

          <p className="mb-3" style={{ fontSize: '0.94rem', color: 'var(--text-muted)' }}>
            {isEn
              ? 'For successfully completing all lessons and assessments in:'
              : 'Chifukwa chomaliza bwino maphunziro onse okhudza:'}
          </p>
          <h4 className="mb-4" style={{ fontWeight: 800, color: 'var(--text-main)' }}>
            {loc.title} — {loc.chichewaTitle}
          </h4>

          <div
            className="d-flex flex-wrap justify-content-between pt-3"
            style={{ borderTop: '1px solid var(--border-subtle)', fontSize: '0.82rem', color: 'var(--text-subtle)' }}
          >
            <span>{isEn ? 'Issued:' : 'Tsiku:'} {dateStr}</span>
            <span>Certificate ID: {certId}</span>
            <span>{isEn ? 'Director:' : 'Mlangizi:'} Softkhlome Academy</span>
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-end gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn-brand-accent"
          >
            <i className="bi bi-printer"></i>
            <span>{isEn ? 'Print / Save as PDF' : 'Sindikizani / Sungani PDF'}</span>
          </button>
          <button type="button" onClick={onClose} className="btn btn-brand-outline">
            {isEn ? 'Close' : 'Tsekani'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CertificateModal
