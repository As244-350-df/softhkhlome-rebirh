import React from 'react'
import { motion } from 'framer-motion'

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1]
    }
  })
}

function Points() {
  const points = [
    {
      icon: 'bi-lightning-charge-fill',
      title: 'Fast & Mobile-First',
      desc: 'Loads swiftly on mobile connections across Malawi with zero layout clutter.'
    },
    {
      icon: 'bi-shield-check',
      title: 'Clean & Dependable',
      desc: 'Production React architecture engineered for uptime, security, and maintainability.'
    },
    {
      icon: 'bi-graph-up-arrow',
      title: 'Conversion Focused',
      desc: 'Structured visual hierarchy designed to generate qualified inquiries and leads.'
    }
  ]

  return (
    <section
      aria-label="Core engineering standards"
      style={{
        backgroundColor: 'var(--bs-body-bg)',
        borderBottom: '1px solid var(--bs-border-color)'
      }}
    >
      <div className="container py-4 py-lg-5" style={{ maxWidth: '1120px' }}>
        <div className="row g-0 align-items-stretch">
          {/* Open Left Architectural Lead */}
          <div className="col-lg-3 pb-4 pb-lg-0 pe-lg-4 d-flex flex-column justify-content-between">
            <div>
              <span className="section-kicker mb-1">Core Standards</span>
              <h2
                className="mb-2"
                style={{
                  fontSize: 'clamp(1.4rem, 2.2vw, 1.7rem)',
                  fontWeight: 800,
                  lineHeight: 1.12,
                  color: 'var(--bs-body-color)'
                }}
              >
                BUILT FOR <span className="text-primary-blue">SPEED</span>
              </h2>
            </div>
            <div className="pt-3 mt-2 sk-hairline-top">
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--bs-secondary-color)' }}>
                Engineered in Lilongwe, Malawi
              </span>
            </div>
          </div>

          {/* Open Ruled 3-Column Standards Strip */}
          <div className="col-lg-9">
            <div className="row g-0 h-100">
              {points.map((pt, i) => (
                <div
                  key={pt.title}
                  className="col-md-4 sk-ruled-col d-flex flex-column justify-content-between"
                >
                  <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    custom={i}
                  >
                    <div className="mb-3">
                      <i
                        className={`bi ${pt.icon}`}
                        style={{
                          fontSize: '1.2rem',
                          color: i === 1 ? 'var(--brand-accent)' : 'var(--bs-link-color)'
                        }}
                        aria-hidden="true"
                      ></i>
                    </div>
                    <h3
                      style={{
                        fontWeight: 700,
                        fontSize: '1.06rem',
                        margin: '0 0 0.45rem',
                        color: 'var(--bs-body-color)'
                      }}
                    >
                      {pt.title}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.88rem',
                        color: 'var(--bs-secondary-color)',
                        lineHeight: 1.6
                      }}
                    >
                      {pt.desc}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Points