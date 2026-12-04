import React from 'react'
import { motion } from 'framer-motion'

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1]
    }
  })
}

function Points() {
  const points = [
    {
      num: '01',
      icon: 'bi-lightning-charge-fill',
      title: 'Fast & Mobile-First',
      desc: 'Loads swiftly on mobile connections across Malawi with zero layout clutter.'
    },
    {
      num: '02',
      icon: 'bi-shield-check',
      title: 'Clean & Dependable',
      desc: 'Production React architecture engineered for uptime, security, and maintainability.'
    },
    {
      num: '03',
      icon: 'bi-graph-up-arrow',
      title: 'Conversion Focused',
      desc: 'Structured visual hierarchy designed to generate qualified inquiries and leads.'
    }
  ]

  return (
    <div className="container points">
      <div
        className="card overflow-hidden"
        style={{
          borderRadius: '18px',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <div className="row g-0 align-items-stretch">
          {/* Rich Woven Cobalt Anchor Strip */}
          <div className="col-lg-3 sk-cobalt-woven p-4 d-flex flex-column justify-content-between">
            <div>
              <span
                className="d-block mb-1"
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.82)'
                }}
              >
                Core Standards
              </span>
              <h2
                className="mb-0"
                style={{
                  fontSize: '1.3rem',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  color: '#FFFFFF'
                }}
              >
                BUILT FOR <span className="sk-cobalt-sky">SPEED</span>
              </h2>
            </div>

            <div className="pt-3 mt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.22)' }}>
              <span className="sk-display-light-num d-block" style={{ fontSize: '2.1rem', color: 'rgba(255,255,255,0.9)' }}>
                01–03
              </span>
              <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.82)' }}>
                Lilongwe · Malawi
              </span>
            </div>
          </div>

          {/* Crisp White / Slate 3-Column Pillars */}
          <div className="col-lg-9">
            <div className="row g-0 h-100">
              {points.map((pt, i) => (
                <div
                  className="col-md-4"
                  key={pt.num}
                  style={{
                    borderRight: i < points.length - 1 ? '1px solid var(--bs-border-color)' : 'none'
                  }}
                >
                  <motion.div
                    className="p-4 h-100 d-flex flex-column justify-content-between"
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    custom={i}
                  >
                    <div>
                      <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                        <span
                          className="sk-token-circle"
                          style={{
                            width: '38px',
                            height: '38px',
                            fontSize: '0.84rem',
                            backgroundColor: i === 1 ? '#004CF6' : 'rgba(var(--bs-primary-rgb), 0.12)',
                            color: i === 1 ? '#FFFFFF' : 'var(--bs-link-color)'
                          }}
                        >
                          <i className={`bi ${pt.icon}`}></i>
                        </span>
                        <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                          {pt.num}
                        </span>
                      </div>
                      <h5 style={{ fontWeight: 700, fontSize: '1.02rem', margin: '0 0 0.4rem', color: 'var(--bs-body-color)' }}>
                        {pt.title}
                      </h5>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--bs-secondary-color)', lineHeight: 1.55 }}>
                      {pt.desc}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Points