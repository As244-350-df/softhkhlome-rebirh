import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { SplitDiscMatrix } from './GeometricMotif'

function WhyChooseUs() {
  const [activeStage, setActiveStage] = useState(0)

  const deliverablesIndex = [
    'Speed-First React Frontend',
    'Tailored Brand & UI Systems',
    'Mobile-Network Optimization',
    'Technical Schema & Local SEO',
    'Direct Engineer Collaboration',
    'Long-Term Support & Uptime'
  ]

  const processTokens = [
    {
      icon: 'bi-compass',
      title: 'Scope & Strategy',
      detail: 'Clear business goals, fixed milestones, and sitemap before a single line of code.'
    },
    {
      icon: 'bi-layers',
      title: 'Editorial UI Craft',
      detail: 'Balanced cobalt and crisp surface hierarchy tailored for readability and trust.'
    },
    {
      icon: 'bi-code-slash',
      title: 'Clean Engineering',
      detail: 'Modular React components, fast bundles, and verified accessibility across viewports.'
    },
    {
      icon: 'bi-rocket-takeoff',
      title: 'Launch & Growth',
      detail: 'Production deployment, analytics readiness, and ongoing technical reliability.'
    }
  ]

  return (
    <section
      className="py-0"
      style={{
        backgroundColor: 'var(--bs-body-bg)',
        borderTop: '1px solid var(--bs-border-color)',
        borderBottom: '1px solid var(--bs-border-color)'
      }}
    >
      <div className="container-fluid px-0">
        <div className="row g-0 align-items-stretch">
          {/* Left Full-Bleed Architectural Woven Cobalt Composition */}
          <div className="col-lg-5 sk-cobalt-woven p-4 p-sm-5 d-flex flex-column justify-content-between">
            <motion.div
              className="mx-auto w-100 h-100 d-flex flex-column justify-content-between"
              style={{ maxWidth: '460px' }}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div>
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <span style={{ fontWeight: 700, fontSize: '0.84rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Softkhlome
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.82)' }}>
                    Lilongwe, Malawi
                  </span>
                </div>

                <h2
                  className="mb-2"
                  style={{
                    fontSize: 'clamp(1.95rem, 3.2vw, 2.75rem)',
                    fontWeight: 800,
                    lineHeight: 1.06,
                    color: '#FFFFFF'
                  }}
                >
                  DESIGN &amp; <br />
                  ENGINEERING
                </h2>
                <p
                  className="mb-4"
                  style={{
                    fontSize: '0.94rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: '#7DD3FC'
                  }}
                >
                  Built for Trust in Malawi
                </p>

                <div className="py-4 sk-cobalt-hairline-top sk-cobalt-hairline-bottom mb-4">
                  <SplitDiscMatrix rows={4} cols={6} size={22} gap={12} variant="on-cobalt" />
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#FFFFFF', marginBottom: '0.35rem' }}>
                  Direct Collaboration
                </div>
                <p className="sk-cobalt-woven-muted mb-4" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                  You work directly with the senior engineer architecting your product—zero middle layers, fast turnaround.
                </p>

                <div className="d-flex align-items-end justify-content-between gap-3 pt-3 sk-cobalt-hairline-top flex-wrap">
                  <div>
                    <span className="sk-display-light-num d-block" style={{ fontSize: '2.75rem', color: '#7DD3FC' }}>
                      3+
                    </span>
                    <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.85)' }}>Years Shipping Web Apps</span>
                  </div>

                  <a href="#contact" className="btn btn-accent">
                    <span>Start Project</span>
                    <i className="bi bi-arrow-right" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Open Editorial Canvas (No Nested Cards) */}
          <div className="col-lg-7 p-4 p-sm-5 d-flex flex-column justify-content-between sk-grid-canvas">
            <div className="mx-auto w-100 d-flex flex-column justify-content-between h-100" style={{ maxWidth: '640px' }}>
              {/* Top Open Deliverables Directory */}
              <motion.div
                className="pb-4 mb-4 sk-hairline-bottom"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
              >
                <div className="d-flex align-items-baseline justify-content-between flex-wrap gap-2 mb-3">
                  <div>
                    <span className="section-kicker mb-1">What&apos;s Included</span>
                    <h3 className="mb-0" style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                      Included in Every Build
                    </h3>
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                    Lilongwe, Blantyre &amp; Mzuzu
                  </span>
                </div>

                <div className="row g-3">
                  {deliverablesIndex.map((item) => (
                    <div key={item} className="col-sm-6">
                      <div
                        className="py-2 sk-hairline-bottom d-flex align-items-center gap-2"
                        style={{
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: 'var(--bs-body-color)'
                        }}
                      >
                        <i className="bi bi-check2" style={{ color: 'var(--bs-link-color)', fontSize: '1rem' }} aria-hidden="true"></i>
                        <span>{item}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Bottom Open Interactive 4-Step Delivery Rail */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.06 }}
              >
                <div className="d-flex align-items-baseline justify-content-between gap-2 mb-2 flex-wrap">
                  <div>
                    <span className="section-kicker mb-1">Delivery Process</span>
                    <h3 className="mb-0" style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                      How We <span className="text-primary-blue">Deliver</span>
                    </h3>
                  </div>
                  <span className="tabular-nums" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--bs-secondary-color)' }}>
                    &lt; 24h Initial Reply
                  </span>
                </div>

                <p className="mb-4" style={{ fontSize: '0.9rem', color: 'var(--bs-secondary-color)' }}>
                  Select a stage below to inspect our delivery flow from initial kickoff to production launch.
                </p>

                {/* Open Horizontal Phase Selector Strip */}
                <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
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
                        key={stage.title}
                        type="button"
                        onClick={() => setActiveStage(idx)}
                        aria-pressed={isActive}
                        aria-label={stage.title}
                        className="d-inline-flex align-items-center gap-2 border-0 bg-transparent p-0"
                        style={{ cursor: 'pointer' }}
                      >
                        <span
                          className="sk-token-circle"
                          style={{
                            border: isActive ? '2.5px solid var(--brand-accent)' : '1.5px solid rgba(77, 130, 255, 0.35)',
                            backgroundColor: toneColors.bg,
                            color: toneColors.fg,
                            boxShadow: isActive ? '0 0 0 4px rgba(var(--brand-accent-rgb), 0.22)' : 'none'
                          }}
                        >
                          <i className={`bi ${stage.icon}`} aria-hidden="true"></i>
                        </span>
                        <span
                          className="d-none d-sm-inline"
                          style={{
                            fontSize: '0.82rem',
                            fontWeight: isActive ? 700 : 500,
                            color: isActive ? 'var(--bs-link-color)' : 'var(--bs-secondary-color)'
                          }}
                        >
                          {stage.title}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Open Phase Readout separated cleanly by hairline top rule */}
                <div className="pt-3 sk-hairline-top">
                  <div className="d-flex align-items-start gap-3">
                    <div
                      className="flex-shrink-0 d-flex align-items-center justify-content-center"
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(var(--bs-primary-rgb), 0.1)',
                        color: 'var(--bs-link-color)',
                        fontSize: '1.15rem'
                      }}
                    >
                      <i className={`bi ${processTokens[activeStage].icon}`} aria-hidden="true"></i>
                    </div>
                    <div>
                      <h4 className="mb-1" style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                        {processTokens[activeStage].title}
                      </h4>
                      <p className="mb-0" style={{ fontSize: '0.92rem', color: 'var(--bs-secondary-color)', lineHeight: 1.6 }}>
                        {processTokens[activeStage].detail}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
