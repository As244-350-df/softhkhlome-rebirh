import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { services } from './services.js'

function Services() {
  const [filter, setFilter] = useState('all')

  const serviceCategories = {
    0: ['Custom Web Applications', 'Mobile-Responsive UX', 'API & Database Integration', 'SEO & Performance Audit'],
    1: ['Brand Identity & Logo Design', 'Marketing Banners & Posters', 'Social Media Creative Assets', 'Vector Graphics & Illustration'],
    2: ['HTML5 & CSS3 Foundations', 'Modern JavaScript (ES6+)', 'React & Component Design', 'Real Portfolio Projects']
  }

  const filteredServices = services.filter((_, idx) => {
    if (filter === 'engineering') return idx === 0
    if (filter === 'design') return idx === 1
    if (filter === 'courses') return idx === 2
    return true
  })

  return (
    <section className="py-5 sk-cobalt-surface-band" id="services">
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        {/* Editorial Split Header + Segmented Filter */}
        <div className="row g-4 align-items-end mb-5">
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <span className="section-kicker">Our Services</span>
            <h2 className="section-title mb-2">
              Web Engineering <span className="text-primary-blue">&amp; Brand Systems</span>
            </h2>
            <p className="mb-0" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.96rem', maxWidth: '54ch' }}>
              Practical web engineering, visual identity design, and structured developer training built for measurable business growth in Malawi.
            </p>
          </motion.div>

          <div className="col-lg-6 d-flex justify-content-lg-end">
            <div className="segmented-control" role="tablist" aria-label="Filter capabilities">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`segmented-tab ${filter === 'all' ? 'active' : ''}`}
              >
                All ({services.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('engineering')}
                className={`segmented-tab ${filter === 'engineering' ? 'active' : ''}`}
              >
                Web Apps
              </button>
              <button
                type="button"
                onClick={() => setFilter('design')}
                className={`segmented-tab ${filter === 'design' ? 'active' : ''}`}
              >
                Brand Design
              </button>
              <button
                type="button"
                onClick={() => setFilter('courses')}
                className={`segmented-tab ${filter === 'courses' ? 'active' : ''}`}
              >
                Training
              </button>
            </div>
          </div>
        </div>

        {/* Open Alternating Magazine Spreads (Zero Card Wrappers) */}
        <div className="d-flex flex-column">
          {filteredServices.map((service, index) => {
            const originalIndex = services.findIndex((s) => s.name === service.name)
            const deliverables = serviceCategories[originalIndex] || []
            const isEven = index % 2 === 1

            return (
              <motion.article
                key={service.name}
                className="sk-editorial-row"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
              >
                <div className={`row g-4 g-lg-5 align-items-center ${isEven ? 'flex-lg-row-reverse' : ''}`}>
                  {/* Borderless Editorial Photography Column */}
                  <div className="col-lg-5">
                    <div className="sk-art-frame" style={{ aspectRatio: '16 / 10' }}>
                      <img
                        src={service.image}
                        className="w-100 h-100"
                        alt={service.name}
                        referrerPolicy="no-referrer"
                        style={{ objectFit: 'cover' }}
                        loading="lazy"
                      />
                    </div>
                    <div className="pt-2">
                      <span style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--bs-link-color)' }}>
                        {originalIndex === 0 ? 'Flagship Practice' : 'Studio Capability'}
                      </span>
                    </div>
                  </div>

                  {/* Open Typographic Narrative + Deliverables + Investment Line */}
                  <div className="col-lg-7">
                    <div className="mb-2">
                      <i className={`${service.icon}`} style={{ color: 'var(--bs-link-color)', fontSize: '1.45rem' }} aria-hidden="true"></i>
                    </div>

                    <h3 style={{ fontWeight: 800, fontSize: 'clamp(1.4rem, 2.3vw, 1.85rem)', marginBottom: '0.65rem', color: 'var(--bs-body-color)' }}>
                      {service.name}
                    </h3>

                    <p style={{ color: 'var(--bs-secondary-color)', fontSize: '0.96rem', lineHeight: 1.68, marginBottom: '1.35rem', maxWidth: '58ch' }}>
                      {service.description}
                    </p>

                    <div className="row g-2 mb-4">
                      {deliverables.map((item, dIdx) => (
                        <div key={dIdx} className="col-sm-6">
                          <div
                            className="py-2 d-flex align-items-center gap-2 sk-hairline-bottom"
                            style={{ fontSize: '0.87rem', color: 'var(--bs-body-color)', fontWeight: 500 }}
                          >
                            <i className="bi bi-check2" style={{ color: 'var(--bs-link-color)', fontWeight: 700, fontSize: '1rem' }} aria-hidden="true"></i>
                            <span>{item}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-2">
                      <div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--bs-secondary-color)', display: 'block' }}>
                          Estimated Investment · per {service.unit.toLowerCase()}
                        </span>
                        <span className="price-number" style={{ fontWeight: 800, color: 'var(--bs-body-color)', fontSize: '1.12rem' }}>
                          {service.priceRange}
                        </span>
                      </div>

                      <div className="d-flex align-items-center gap-2 flex-wrap">
                        {originalIndex === 2 && (
                          <Link to="/learn" className="btn btn-accent">
                            <span>Open Academy</span>
                            <i className="bi bi-journal-code" aria-hidden="true"></i>
                          </Link>
                        )}
                        <a
                          href="#contact"
                          className={`btn ${originalIndex === 0 ? 'btn-accent' : 'btn-primary'}`}
                        >
                          <span>{service.name !== "Web Development Courses" ? 'Discuss Project' : 'Learn More'}</span>
                          <i className="bi bi-arrow-right" aria-hidden="true"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Clean Unboxed Transparency Note */}
        <div
          className="mt-4 pt-2 d-flex align-items-center justify-content-center gap-2 text-center flex-wrap"
          style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}
        >
          <i className="bi bi-shield-check" style={{ color: 'var(--color-accent)', fontSize: '1rem' }} aria-hidden="true"></i>
          <span>
            <strong style={{ color: 'var(--text-main)' }}>Transparent Estimates:</strong> Agreed milestones and fixed project boundaries before kickoff—zero surprise fees.
          </span>
        </div>
      </div>
    </section>
  )
}

export default Services
