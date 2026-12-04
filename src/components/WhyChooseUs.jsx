import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { SplitDiscMatrix } from './GeometricMotif'

function WhyChooseUs() {
  const [activeStage, setActiveStage] = useState(0)

  const deliverablesIndex = [
    '01. Speed-First React Frontend',
    '02. Tailored Brand & UI Systems',
    '03. Mobile-Network Optimization',
    '04. Technical Schema & Local SEO',
    '05. Direct Engineer Collaboration',
    '06. Long-Term Support & Uptime'
  ]

  const processTokens = [
    {
      code: '01',
      title: 'Scope & Strategy',
      detail: 'Clear business goals, fixed milestones, and sitemap before a single line of code.'
    },
    {
      code: '02',
      title: 'Editorial UI Craft',
      detail: 'Balanced cobalt and crisp surface hierarchy tailored for readability and trust.'
    },
    {
      code: '03',
      title: 'Clean Engineering',
      detail: 'Modular React components, fast bundles, and verified accessibility across viewports.'
    },
    {
      code: '04',
      title: 'Launch & Growth',
      detail: 'Production deployment, analytics readiness, and ongoing technical reliability.'
    }
  ]

  return (
    <section className="py-5" style={{ backgroundColor: 'var(--bs-secondary-bg)', borderTop: '1px solid var(--bs-border-color)', borderBottom: '1px solid var(--bs-border-color)' }}>
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        {/* Balanced Brand-Book 2-Column Editorial Grid */}
        <div className="row g-4 align-items-stretch">
          {/* Left Column: Signature Tall Rich Woven Cobalt Poster */}
          <div className="col-lg-5">
            <motion.div
              className="sk-cobalt-woven h-100 p-4 p-md-5 d-flex flex-column justify-content-between"
              style={{ borderRadius: '18px', boxShadow: 'var(--shadow-lg)' }}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <span style={{ fontWeight: 700, fontSize: '0.86rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    Softkhlome
                  </span>
                  <span className="tabular-nums" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.78)' }}>
                    02 · Standard
                  </span>
                </div>

                <h2
                  className="mb-1"
                  style={{
                    fontSize: 'clamp(1.85rem, 3vw, 2.55rem)',
                    fontWeight: 800,
                    lineHeight: 1.08,
                    color: '#FFFFFF'
                  }}
                >
                  DESIGN &amp; <br />
                  ENGINEERING
                </h2>
                <p
                  className="mb-3"
                  style={{
                    fontSize: '0.96rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: '#7DD3FC'
                  }}
                >
                  Built for Trust in Malawi
                </p>

                <hr style={{ borderColor: 'rgba(255, 255, 255, 0.28)', opacity: 1, margin: '0 0 1.75rem' }} />

                {/* Geometric Split-Disc Matrix Motif */}
                <div className="mb-4">
                  <SplitDiscMatrix rows={4} cols={6} size={22} gap={12} variant="on-cobalt" />
                </div>
              </div>

              <div>
                <div className="mb-3">
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#FFFFFF', marginBottom: '0.25rem' }}>
                    Direct Collaboration
                  </div>
                  <p className="sk-cobalt-woven-muted mb-3" style={{ fontSize: '0.86rem', lineHeight: 1.55 }}>
                    You work directly with the senior engineer architecting your product—zero middle layers, fast turnaround.
                  </p>
                </div>

                <div className="d-flex align-items-end justify-content-between gap-3 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.22)' }}>
                  <div>
                    <span className="sk-display-light-num d-block" style={{ fontSize: '2.7rem', color: 'rgba(125, 211, 252, 0.9)' }}>
                      3+
                    </span>
                    <span style={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.82)' }}>Years Shipping Web Apps</span>
                  </div>

                  <a href="#contact" className="btn btn-accent">
                    <span>Start Project</span>
                    <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Two Balanced Split Blue-and-White Editorial Cards */}
          <div className="col-lg-7 d-flex flex-column gap-4">
            {/* Top Card: White Header Strip + Rich Woven Cobalt 2-Column Directory */}
            <motion.div
              className="sk-split-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div
                className="px-4 py-3 d-flex align-items-center justify-content-between flex-wrap gap-2"
                style={{
                  backgroundColor: 'var(--bs-body-bg)',
                  borderBottom: '1px solid var(--bs-border-color)'
                }}
              >
                <h3 className="mb-0" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                  ENGINEERING <span className="text-primary-blue">PILLARS</span>
                </h3>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--bs-secondary-color)' }}>
                  Lilongwe · Blantyre · Mzuzu
                </span>
              </div>

              <div className="sk-cobalt-woven p-4">
                <div className="d-flex align-items-baseline justify-content-between gap-3 mb-3">
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, lineHeight: 1.15 }}>
                    <span style={{ color: '#7DD3FC' }}>INCLUDED IN</span>{' '}
                    <span style={{ color: '#FFFFFF' }}>EVERY BUILD</span>
                  </div>
                  <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>
                    06 Standards
                  </span>
                </div>

                <div className="row g-2 tabular-nums">
                  {deliverablesIndex.map((item) => (
                    <div key={item} className="col-sm-6">
                      <div
                        className="py-1"
                        style={{
                          fontSize: '0.86rem',
                          fontWeight: 500,
                          color: 'rgba(255, 255, 255, 0.94)',
                          borderBottom: '1px solid rgba(255, 255, 255, 0.14)'
                        }}
                      >
                        {item}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Bottom Card: Vertical Woven Cobalt Rail + White/Slate Body with 4 Interactive Step Tokens */}
            <motion.div
              className="sk-split-card flex-grow-1"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <div className="row g-0 h-100 align-items-stretch">
                {/* Narrow Vertical Cobalt Accent Rail */}
                <div className="col-sm-3 sk-cobalt-woven p-4 d-flex flex-column justify-content-between">
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.85)' }}>
                    Workflow
                  </span>
                  <div>
                    <span className="sk-display-light-num d-block" style={{ fontSize: '2.2rem', color: '#FFFFFF' }}>
                      04
                    </span>
                    <span style={{ fontSize: '0.76rem', color: '#7DD3FC', fontWeight: 600 }}>
                      Clear Phases
                    </span>
                  </div>
                </div>

                {/* Clean Content Side */}
                <div
                  className="col-sm-9 p-4 d-flex flex-column justify-content-between"
                  style={{ backgroundColor: 'var(--bs-body-bg)' }}
                >
                  <div>
                    <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                      <h3 className="mb-0" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                        HOW WE <span className="text-primary-blue">DELIVER</span>
                      </h3>
                      <span className="tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--bs-secondary-color)' }}>
                        &lt; 24h Reply
                      </span>
                    </div>

                    <p className="mb-3" style={{ fontSize: '0.86rem', color: 'var(--bs-secondary-color)' }}>
                      Select a phase below to inspect our four-step delivery flow from initial kickoff to production launch.
                    </p>

                    {/* 4 Interactive Circular Step Tokens */}
                    <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                      {processTokens.map((stage, idx) => {
                        const isActive = activeStage === idx
                        const toneColors = [
                          { bg: '#93B4FF', fg: '#060913' },
                          { bg: '#004CF6', fg: '#FFFFFF' },
                          { bg: '#7DD3FC', fg: '#060913' },
                          { bg: '#021B6B', fg: '#FFFFFF' }
                        ][idx]
                        return (
                          <button
                            key={stage.code}
                            type="button"
                            onClick={() => setActiveStage(idx)}
                            aria-pressed={isActive}
                            aria-label={`Phase ${stage.code}: ${stage.title}`}
                            className="sk-token-circle"
                            style={{
                              border: isActive ? '2px solid var(--brand-accent)' : '2px solid transparent',
                              backgroundColor: toneColors.bg,
                              color: toneColors.fg,
                              cursor: 'pointer',
                              boxShadow: isActive ? '0 0 0 3px rgba(var(--brand-accent-rgb), 0.25)' : 'none'
                            }}
                          >
                            {stage.code}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Active Phase Detail Readout */}
                  <div
                    className="p-3 rounded-3"
                    style={{
                      backgroundColor: 'var(--bs-secondary-bg)',
                      border: '1px solid var(--bs-border-color)'
                    }}
                  >
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--bs-link-color)', marginBottom: '2px' }}>
                      {processTokens[activeStage].code}. {processTokens[activeStage].title}
                    </div>
                    <p className="mb-0" style={{ fontSize: '0.84rem', color: 'var(--bs-secondary-color)', lineHeight: 1.5 }}>
                      {processTokens[activeStage].detail}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
