import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { techStack } from './TechStack.js'
import { testimonials } from './testimonials.js'
import { projects } from './projects.js'

const MORE_SKILLS_OPTION = {
  name: 'More Skills',
  isMore: true,
  description:
    'Beyond the core matrix above, our engineering workflow spans TypeScript, Tailwind CSS, REST & GraphQL APIs, PostgreSQL, Django/Flask services, Vite bundling, Framer Motion, technical SEO, and cloud deployments.',
  additionalSkills: [
    'TypeScript',
    'Tailwind CSS',
    'REST APIs',
    'PostgreSQL',
    'Django / Flask',
    'Vite',
    'Framer Motion',
    'Technical SEO'
  ]
}

function ProjStackTest() {
  const [selectedTech, setSelectedTech] = useState(techStack[0] || null)

  return (
    <section
      id="projects"
      className="py-5"
      style={{
        backgroundColor: 'var(--bs-body-bg)',
        borderTop: '1px solid var(--bs-border-color)',
        borderBottom: '1px solid var(--bs-border-color)'
      }}
    >
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        {/* Section 1: Selected Work / Featured Projects */}
        <div className="row justify-content-center text-center mb-5">
          <motion.div
            className="col-12 col-lg-8"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-kicker">04. Selected Work &amp; Deployments</span>
            <h2 className="section-title">Featured Client Work</h2>
            <p className="section-subtitle">
              Production web platforms built with clean component architecture and mobile-first speed.
            </p>
          </motion.div>
        </div>

        {/* Portfolio Grid (.row + .col-md-6 .col-lg-4 with --bs-secondary-bg .card on --bs-body-bg) */}
        <div className="row g-4 justify-content-center mb-5 align-items-stretch">
          {projects.map((project, idx) => (
            <div className="col-12 col-md-6 col-lg-4" key={idx}>
              <motion.div
                className="card h-100 overflow-hidden d-flex flex-column justify-content-between"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div>
                  <div
                    className="position-relative overflow-hidden"
                    style={{ height: '200px', backgroundColor: 'var(--bg-surface-soft)' }}
                  >
                    <img
                      src={project.image}
                      alt={project.name}
                      referrerPolicy="no-referrer"
                      className="w-100 h-100"
                      style={{ objectFit: 'cover' }}
                      loading="lazy"
                    />
                  </div>

                  <div className="p-4">
                    <div
                      className="d-flex align-items-center gap-2 mb-2"
                      style={{ fontSize: '0.78rem', color: 'var(--bs-secondary-color)', fontWeight: 600 }}
                    >
                      <span className="tabular-nums">0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category || 'Production Web App'}</span>
                    </div>
                    <h4 style={{ fontWeight: 700, fontSize: '1.18rem', color: 'var(--bs-body-color)', marginBottom: '0.55rem' }}>
                      {project.name}
                    </h4>
                    <p style={{ color: 'var(--bs-secondary-color)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: 0 }}>
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-3" style={{ borderTop: '1px solid var(--bs-border-color)' }}>
                  {project.link && project.link.startsWith('http') ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary w-100 btn-sm"
                    >
                      <span>Visit Live Site</span>
                      <i className="bi bi-box-arrow-up-right"></i>
                    </a>
                  ) : (
                    <a
                      href={project.link || '#contact'}
                      className="btn btn-brand-outline w-100 btn-sm"
                    >
                      <span>Request Case Study</span>
                      <i className="bi bi-arrow-right"></i>
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Section 2: Client Testimonials (Adjacent Proof) */}
        <div className="row justify-content-center text-center mt-5 mb-4 pt-3">
          <div className="col-12 col-lg-8">
            <span className="section-kicker">Client Outcomes</span>
            <h3 style={{ fontWeight: 800, fontSize: '1.85rem', color: 'var(--bs-body-color)', marginBottom: '0.5rem' }}>
              Trusted by Businesses &amp; Teams
            </h3>
            <p className="section-subtitle" style={{ fontSize: '0.96rem' }}>
              Direct feedback from founders, directors, and partners we have delivered for.
            </p>
          </div>
        </div>

        <div className="row g-4 justify-content-center mb-5 align-items-stretch">
          {testimonials.map((t, idx) => (
            <div className="col-12 col-md-6 col-lg-4" key={idx}>
              <motion.div
                className="card h-100 p-4 d-flex flex-column justify-content-between"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div
                      className="d-flex align-items-center gap-1"
                      style={{ color: 'var(--brand-accent)', fontSize: '0.88rem' }}
                      aria-label={`${t.rating || 5} out of 5 stars`}
                    >
                      {[...Array(t.rating || 5)].map((_, sIdx) => (
                        <i key={sIdx} className="bi bi-star-fill"></i>
                      ))}
                    </div>
                    <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-secondary-color)' }}>
                      5.0 / 5.0
                    </span>
                  </div>

                  <p style={{ color: 'var(--bs-body-color)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                    &ldquo;{t.comment}&rdquo;
                  </p>
                </div>

                <div className="d-flex align-items-center gap-3 pt-3" style={{ borderTop: '1px solid var(--bs-border-color)' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(var(--bs-primary-rgb), 0.12)',
                      color: 'var(--bs-link-color)',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.84rem',
                      flexShrink: 0
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <h6 style={{ margin: 0, fontWeight: 700, color: 'var(--bs-body-color)', fontSize: '0.94rem' }}>
                      {t.name}
                    </h6>
                    <span style={{ fontSize: '0.8rem', color: 'var(--bs-secondary-color)', display: 'block' }}>
                      {t.role} · {t.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Section 3: Interactive Technology Matrix */}
        <div className="row justify-content-center text-center mt-5 mb-4 pt-3">
          <div className="col-12 col-lg-8">
            <span className="section-kicker">Core Engineering Stack</span>
            <h3 style={{ fontWeight: 800, fontSize: '1.8rem', color: 'var(--bs-body-color)', marginBottom: '0.5rem' }}>
              Tools Behind Every Launch
            </h3>
            <p className="section-subtitle" style={{ fontSize: '0.95rem' }}>
              Select any technology below to inspect how we apply it in production.
            </p>
          </div>
        </div>

        <div className="row justify-content-center g-3">
          <div className="col-12 col-lg-10">
            <div className="row g-2 g-md-3 justify-content-center">
              {techStack.map((tech, idx) => {
                const isSelected = selectedTech?.name === tech.name
                return (
                  <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={idx}>
                    <button
                      type="button"
                      onClick={() => setSelectedTech(tech)}
                      className="card w-100 p-3 text-center d-flex flex-column align-items-center justify-content-center h-100"
                      style={{
                        borderColor: isSelected ? 'var(--bs-link-color)' : undefined,
                        borderWidth: isSelected ? '2px' : undefined,
                        cursor: 'pointer',
                        minHeight: '96px'
                      }}
                    >
                      <img
                        src={tech.icon}
                        alt={tech.name}
                        referrerPolicy="no-referrer"
                        style={{ height: '32px', width: '32px', marginBottom: '8px' }}
                        loading="lazy"
                      />
                      <span
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          color: isSelected ? 'var(--bs-link-color)' : 'var(--bs-body-color)'
                        }}
                      >
                        {tech.name}
                      </span>
                    </button>
                  </div>
                )
              })}

              {/* + More Skills indicator card */}
              <div className="col-6 col-sm-4 col-md-3 col-lg-2">
                <button
                  type="button"
                  onClick={() => setSelectedTech(MORE_SKILLS_OPTION)}
                  className="card w-100 p-3 text-center d-flex flex-column align-items-center justify-content-center h-100"
                  aria-label="View more skills and technologies"
                  style={{
                    borderColor: selectedTech?.isMore ? 'var(--brand-accent)' : 'var(--border-accent)',
                    borderStyle: selectedTech?.isMore ? 'solid' : 'dashed',
                    borderWidth: selectedTech?.isMore ? '2px' : '1px',
                    cursor: 'pointer',
                    minHeight: '96px'
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center mb-2"
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(var(--brand-accent-rgb), 0.12)',
                      color: 'var(--brand-accent)',
                      fontSize: '1.15rem',
                      fontWeight: 700
                    }}
                  >
                    <i className="bi bi-plus-lg" aria-hidden="true"></i>
                  </div>
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: selectedTech?.isMore ? 'var(--brand-accent)' : 'var(--bs-body-color)'
                    }}
                  >
                    More Skills
                  </span>
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {selectedTech && (
                <motion.div
                  key={selectedTech.name}
                  className="card mt-3 p-4 d-flex flex-column flex-sm-row align-items-start gap-3"
                  style={{ borderColor: 'var(--border-accent)' }}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  {selectedTech.isMore ? (
                    <div
                      className="d-flex align-items-center justify-content-center"
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(var(--brand-accent-rgb), 0.12)',
                        color: 'var(--brand-accent)',
                        fontSize: '1.25rem',
                        flexShrink: 0
                      }}
                    >
                      <i className="bi bi-plus-lg" aria-hidden="true"></i>
                    </div>
                  ) : (
                    <img
                      src={selectedTech.icon}
                      alt={selectedTech.name}
                      referrerPolicy="no-referrer"
                      style={{ height: '36px', width: '36px', flexShrink: 0 }}
                    />
                  )}
                  <div className="flex-grow-1">
                    <h6 style={{ fontWeight: 700, margin: '0 0 4px', color: 'var(--bs-body-color)' }}>
                      {selectedTech.isMore ? 'More Capabilities & Extended Stack' : `${selectedTech.name} in Production`}
                    </h6>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bs-secondary-color)', lineHeight: 1.6 }}>
                      {selectedTech.description}
                    </p>
                    {selectedTech.isMore && (
                      <div
                        className="mt-3 pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2"
                        style={{ borderTop: '1px solid var(--bs-border-color)' }}
                      >
                        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--bs-link-color)' }}>
                          {selectedTech.additionalSkills.join(' · ')}
                        </span>
                        <Link to="/developer" className="btn btn-brand-outline btn-sm">
                          <span>Explore Full Stack</span>
                          <i className="bi bi-arrow-right"></i>
                        </Link>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjStackTest