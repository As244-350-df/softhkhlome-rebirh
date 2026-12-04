import React, { useState } from 'react'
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
        {/* Balanced Split Header: Editorial Display Left + Segmented Filter Right */}
        <div className="row g-4 align-items-end mb-4">
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-kicker">01. Capabilities &amp; Solutions</span>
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

        {/* Asymmetric Split Bento Grid */}
        <div className="row g-4 mt-1 align-items-stretch">
          {filteredServices.map((service, index) => {
            const originalIndex = services.findIndex((s) => s.name === service.name)
            const deliverables = serviceCategories[originalIndex] || []
            const isMarquee = filter === 'all' && originalIndex === 0

            return (
              <div
                className={isMarquee ? 'col-12' : filter === 'all' ? 'col-12 col-md-6' : 'col-12 col-lg-9 mx-auto'}
                key={service.name}
              >
                <motion.div
                  className="card h-100 overflow-hidden"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <div className={`row g-0 h-100 ${isMarquee ? 'align-items-stretch' : 'flex-column'}`}>
                    {/* Image Column or Split Visual */}
                    <div className={isMarquee ? 'col-lg-5' : 'w-100'}>
                      <div
                        className="position-relative h-100"
                        style={{
                          minHeight: isMarquee ? '270px' : '210px',
                          maxHeight: isMarquee ? '100%' : '220px',
                          overflow: 'hidden'
                        }}
                      >
                        <img
                          src={service.image}
                          className="w-100 h-100"
                          alt={service.name}
                          referrerPolicy="no-referrer"
                          style={{ objectFit: 'cover' }}
                          loading="lazy"
                        />
                        <div
                          className="position-absolute bottom-0 start-0 end-0 px-3 py-2 sk-cobalt-woven"
                          style={{ opacity: 0.96 }}
                        >
                          <div className="d-flex align-items-center justify-content-between">
                            <span style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                              {isMarquee ? 'Flagship Practice' : 'Studio Capability'}
                            </span>
                            <span className="tabular-nums sk-cobalt-sky" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                              0{originalIndex + 1} / 0{services.length}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content Column */}
                    <div className={`${isMarquee ? 'col-lg-7' : 'flex-grow-1'} d-flex flex-column justify-content-between`}>
                      <div className="p-4">
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <span
                            className="tabular-nums"
                            style={{
                              fontFamily: 'Poppins, sans-serif',
                              fontWeight: 700,
                              fontSize: '0.78rem',
                              letterSpacing: '0.06em',
                              textTransform: 'uppercase',
                              color: 'var(--bs-link-color)'
                            }}
                          >
                            0{originalIndex + 1}. Capability
                          </span>
                          <i className={`${service.icon}`} style={{ color: 'var(--bs-link-color)', fontSize: '1.15rem' }}></i>
                        </div>

                        <h3 style={{ fontWeight: 800, fontSize: isMarquee ? '1.5rem' : '1.25rem', marginBottom: '0.6rem', color: 'var(--bs-body-color)' }}>
                          {service.name}
                        </h3>
                        <p style={{ color: 'var(--bs-secondary-color)', fontSize: '0.91rem', lineHeight: 1.6, marginBottom: '1.2rem' }}>
                          {service.description}
                        </p>

                        <div className="row g-2 mb-2">
                          {deliverables.map((item, dIdx) => (
                            <div key={dIdx} className="col-sm-6">
                              <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.85rem', color: 'var(--bs-body-color)' }}>
                                <i className="bi bi-check2" style={{ color: 'var(--bs-link-color)', fontWeight: 700, fontSize: '1rem' }}></i>
                                <span>{item}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Rich Woven Cobalt Footer Strip across all Capability Cards */}
                      <div className="px-4 py-3 d-flex align-items-center justify-content-between gap-3 flex-wrap sk-cobalt-woven sk-card-cobalt-foot">
                        <div>
                          <span
                            style={{
                              fontSize: '0.74rem',
                              color: 'rgba(255,255,255,0.85)',
                              display: 'block'
                            }}
                          >
                            Estimated Investment · per {service.unit.toLowerCase()}
                          </span>
                          <span
                            className="price-number"
                            style={{
                              fontWeight: 700,
                              color: '#FFFFFF',
                              fontSize: '1.02rem'
                            }}
                          >
                            {service.priceRange}
                          </span>
                        </div>

                        <a
                          href="#contact"
                          className={`btn btn-sm ${isMarquee ? 'btn-accent' : 'btn-brand-outline-light'}`}
                        >
                          <span>Discuss Project</span>
                          <i className="bi bi-arrow-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>

        {/* Clean Unboxed Transparency Strip */}
        <div
          className="mt-4 pt-3 d-flex align-items-center justify-content-center gap-2 text-center"
          style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}
        >
          <i className="bi bi-shield-check" style={{ color: 'var(--color-accent)', fontSize: '1rem' }}></i>
          <span>
            <strong style={{ color: 'var(--text-main)' }}>Transparent Estimates:</strong> Agreed milestones and fixed project boundaries before kickoff—zero surprise fees.
          </span>
        </div>
      </div>
    </section>
  )
}

export default Services
