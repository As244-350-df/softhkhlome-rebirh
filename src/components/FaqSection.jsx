import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { malawiWebFaqs } from '../data/faqData'
import { SplitDiscMatrix } from './GeometricMotif'

function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  return (
    <section className="py-5 sk-cobalt-surface-band" id="faq">
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        <div className="row g-4 align-items-stretch">
          {/* Left Rich Woven Cobalt Editorial Poster */}
          <motion.div
            className="col-lg-4"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="sk-cobalt-woven rounded-4 p-4 p-md-5 h-100 d-flex flex-column justify-content-between shadow-lg">
              <div>
                <div className="d-flex align-items-center justify-content-between pb-3 mb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    04 · Guidance
                  </span>
                  <span className="sk-cobalt-sky tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                    {malawiWebFaqs.length} FAQs
                  </span>
                </div>

                <h2 style={{ fontWeight: 800, fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', lineHeight: 1.12, color: '#FFFFFF', marginBottom: '0.75rem' }}>
                  CLEAR <span className="sk-cobalt-sky">ANSWERS</span> BEFORE KICKOFF
                </h2>

                <p className="sk-cobalt-woven-muted mb-4" style={{ fontSize: '0.9rem', lineHeight: 1.65 }}>
                  Straightforward details on turnaround timelines, mobile speed, technical SEO setup, and ongoing support across Malawi.
                </p>

                <div className="my-3 py-2" style={{ borderTop: '1px solid rgba(255,255,255,0.18)' }}>
                  <SplitDiscMatrix rows={3} cols={6} size={18} gap={7} />
                </div>
              </div>

              <div className="pt-3 mt-2 d-flex align-items-end justify-content-between gap-3" style={{ borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                <span className="sk-display-light-num sk-cobalt-sky" style={{ fontSize: '2.7rem' }}>
                  0{malawiWebFaqs.length}
                </span>
                <a href="#contact" className="btn btn-accent btn-sm">
                  <span>Ask Directly</span>
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Accordion Column */}
          <div className="col-lg-8 d-flex flex-column justify-content-center gap-3">
            {malawiWebFaqs.map((item, idx) => {
              const isOpen = openIndex === idx
              const panelId = `faq-panel-${idx}`
              const buttonId = `faq-button-${idx}`

              return (
                <div
                  key={item.question}
                  className="card overflow-hidden"
                  style={{
                    borderColor: isOpen ? 'var(--bs-primary)' : undefined
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 700 }}>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(idx)}
                      className={`w-100 d-flex align-items-center justify-content-between gap-3 text-start ${
                        isOpen ? 'sk-cobalt-woven' : ''
                      }`}
                      style={{
                        border: 'none',
                        backgroundColor: isOpen ? undefined : 'transparent',
                        padding: '1.1rem 1.35rem',
                        color: isOpen ? '#FFFFFF' : 'var(--bs-body-color)',
                        fontFamily: 'Poppins, system-ui, sans-serif',
                        fontWeight: 700,
                        fontSize: '0.98rem',
                        cursor: 'pointer'
                      }}
                    >
                      <span className="d-flex align-items-center gap-2">
                        <span
                          className="tabular-nums"
                          style={{
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            color: isOpen ? '#7DD3FC' : 'var(--bs-link-color)'
                          }}
                        >
                          0{idx + 1}
                        </span>
                        <span>{item.question}</span>
                      </span>
                      <i
                        className={`bi ${isOpen ? 'bi-dash-lg' : 'bi-plus-lg'} flex-shrink-0`}
                        style={{
                          color: isOpen ? '#FFFFFF' : 'var(--bs-link-color)',
                          fontSize: '1rem'
                        }}
                      ></i>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      style={{
                        padding: '0 1.35rem 1.25rem',
                        borderTop: '1px solid var(--bs-border-color)'
                      }}
                    >
                      <p style={{ margin: '0.9rem 0 0', fontSize: '0.93rem', color: 'var(--bs-secondary-color)', lineHeight: 1.68 }}>
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FaqSection
