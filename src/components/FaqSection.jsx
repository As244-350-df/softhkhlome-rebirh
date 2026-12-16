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
        <div className="row g-4 g-lg-5 align-items-start">
          {/* Left Rich Woven Cobalt Editorial Column */}
          <motion.div
            className="col-lg-4"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="sk-cobalt-woven p-4 p-md-5 d-flex flex-column justify-content-between" style={{ borderRadius: '14px' }}>
              <div>
                <div className="d-flex align-items-center justify-content-between pb-3 mb-4 sk-cobalt-hairline-bottom">
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Common Questions
                  </span>
                  <span className="sk-cobalt-sky tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                    {malawiWebFaqs.length} Answers
                  </span>
                </div>

                <h2 style={{ fontWeight: 800, fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', lineHeight: 1.12, color: '#FFFFFF', marginBottom: '0.75rem' }}>
                  CLEAR <span className="sk-cobalt-sky">ANSWERS</span> BEFORE KICKOFF
                </h2>

                <p className="sk-cobalt-woven-muted mb-4" style={{ fontSize: '0.9rem', lineHeight: 1.65 }}>
                  Straightforward details on turnaround timelines, mobile speed, technical SEO setup, and ongoing support across Malawi.
                </p>

                <div className="my-3 py-3 sk-cobalt-hairline-top sk-cobalt-hairline-bottom">
                  <SplitDiscMatrix rows={3} cols={6} size={18} gap={7} />
                </div>
              </div>

              <div className="pt-3 d-flex align-items-center justify-content-between gap-3 flex-wrap">
                <span className="sk-cobalt-sky" style={{ fontSize: '0.84rem', fontWeight: 700 }}>
                  Still have questions?
                </span>
                <a href="#contact" className="btn btn-accent btn-sm">
                  <span>Ask Directly</span>
                  <i className="bi bi-arrow-right" aria-hidden="true"></i>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Open Hairline Accordion (Zero Boxed Cards) */}
          <div className="col-lg-8">
            <div className="d-flex flex-column sk-hairline-bottom">
              {malawiWebFaqs.map((item, idx) => {
                const isOpen = openIndex === idx
                const panelId = `faq-panel-${idx}`
                const buttonId = `faq-button-${idx}`

                return (
                  <div
                    key={item.question}
                    className="sk-hairline-top"
                    style={{
                      borderTopColor: isOpen ? 'var(--bs-primary)' : undefined,
                      transition: 'border-color 180ms ease'
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 700 }}>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(idx)}
                        className="w-100 d-flex align-items-center justify-content-between gap-3 text-start"
                        style={{
                          border: 'none',
                          backgroundColor: isOpen ? 'rgba(var(--bs-primary-rgb), 0.06)' : 'transparent',
                          padding: '1.15rem 0.75rem',
                          color: isOpen ? 'var(--bs-link-color)' : 'var(--bs-body-color)',
                          fontFamily: 'Poppins, system-ui, sans-serif',
                          fontWeight: 700,
                          fontSize: '1rem',
                          cursor: 'pointer',
                          transition: 'background-color 160ms ease, color 160ms ease'
                        }}
                      >
                        <span>{item.question}</span>
                        <i
                          className={`bi ${isOpen ? 'bi-dash-lg' : 'bi-plus-lg'} flex-shrink-0`}
                          style={{
                            color: isOpen ? 'var(--brand-accent)' : 'var(--bs-link-color)',
                            fontSize: '1.05rem'
                          }}
                          aria-hidden="true"
                        ></i>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        style={{
                          padding: '0 0.75rem 1.35rem 0.75rem'
                        }}
                      >
                        <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--bs-secondary-color)', lineHeight: 1.7 }}>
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
      </div>
    </section>
  )
}

export default FaqSection
