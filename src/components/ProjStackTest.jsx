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
                  {/* Rich Woven Cobalt Architectural Header Strip */}
                  <div className="sk-cobalt-woven px-3 py-2 d-flex align-items-center justify-content-between">
                    <span className="tabular-nums" style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      CASE 0{idx + 1}
                    </span>
                    <span className="sk-cobalt-sky" style={{ fontSize: '0.74rem', fontWeight: 700 }}>
                      {project.category || 'Production App'}
                    </span>
                  </div>

                  <div
                    className="position-relative overflow-hidden"
                    style={{ height: '190px', backgroundColor: 'var(--bg-surface-soft)' }}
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
                      className="btn btn-primary w-100 btn-sm"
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
                className="card h-100 overflow-hidden d-flex flex-column justify-content-between"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className="p-4">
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
                    <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                      5.0 / 5.0
                    </span>
                  </div>

                  <p style={{ color: 'var(--bs-body-color)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: 0 }}>
                    &ldquo;{t.comment}&rdquo;
                  </p>
                </div>

                {/* Split Woven Cobalt Client Footer */}
                <div className="sk-cobalt-woven px-4 py-3 d-flex align-items-center gap-3">
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: '#FFFFFF',
                      color: '#004CF6',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.82rem',
                      flexShrink: 0
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <h6 style={{ margin: 0, fontWeight: 700, color: '#FFFFFF', fontSize: '0.92rem' }}>
                      {t.name}
                    </h6>
                    <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.85)', display: 'block' }}>
                      {t.role} · {t.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Section 3: Interactive Technology Matrix (Balanced Split Poster + Interactive Tiles) */}
        <div className="row g-4 mt-5 pt-4 align-items-stretch">
          {/* Left Rich Woven Cobalt Architectural Stack Anchor */}
          <div className="col-lg-4">
            <div className="sk-cobalt-woven rounded-4 p-4 h-100 d-flex flex-column justify-content-between shadow-sm">
              <div>
                <div className="d-flex align-items-center justify-content-between pb-3 mb-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Core Stack
                  </span>
                  <span className="sk-cobalt-sky tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                    {techStack.length + 1} Tools
                  </span>
                </div>
                <h3 style={{ fontWeight: 800, fontSize: '1.75rem', lineHeight: 1.15, marginBottom: '0.75rem', color: '#FFFFFF' }}>
                  TOOLS <span className="sk-cobalt-sky">BEHIND</span> EVERY LAUNCH
                </h3>
                <p className="sk-cobalt-woven-muted mb-0" style={{ fontSize: '0.88rem', lineHeight: 1.65 }}>
                  Select any technology card to inspect how Softkhlome architects, styles, and deploys production client applications.
                </p>
              </div>

              <div className="pt-4 mt-4 d-flex align-items-end justify-content-between" style={{ borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                <span className="sk-display-light-num sk-cobalt-sky" style={{ fontSize: '2.5rem' }}>
                  0{techStack.length}
                </span>
                <Link to="/developer" className="btn btn-accent btn-sm">
                  <span>Full Stack</span>
                  <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Interactive Tech Tiles + Inspection Split Card */}
          <div className="col-lg-8 d-flex flex-column justify-content-between">
            <div className="row g-2 g-md-3">
              {techStack.map((tech, idx) => {
                const isSelected = selectedTech?.name === tech.name
                return (
                  <div className="col-6 col-sm-4 col-md-3" key={idx}>
                    <button
                      type="button"
                      onClick={() => setSelectedTech(tech)}
                      className={`w-100 p-3 text-center d-flex flex-column align-items-center justify-content-center h-100 rounded-3 ${
                        isSelected ? 'sk-cobalt-woven border-0 shadow-sm' : 'card'
                      }`}
                      style={{
                        cursor: 'pointer',
                        minHeight: '94px'
                      }}
                    >
                      <div
                        className="d-flex align-items-center justify-content-center mb-2"
                        style={
                          isSelected
                            ? {
                                width: '38px',
                                height: '38px',
                                borderRadius: '8px',
                                backgroundColor: '#FFFFFF',
                                padding: '4px'
                              }
                            : undefined
                        }
                      >
                        <img
                          src={tech.icon}
                          alt={tech.name}
                          referrerPolicy="no-referrer"
                          style={{ height: isSelected ? '26px' : '32px', width: isSelected ? '26px' : '32px' }}
                          loading="lazy"
                        />
                      </div>
                      <span
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          color: isSelected ? '#FFFFFF' : 'var(--bs-body-color)'
                        }}
                      >
                        {tech.name}
                      </span>
                    </button>
                  </div>
                )
              })}

              {/* + More Skills indicator card */}
              <div className="col-6 col-sm-4 col-md-3">
                <button
                  type="button"
                  onClick={() => setSelectedTech(MORE_SKILLS_OPTION)}
                  className={`w-100 p-3 text-center d-flex flex-column align-items-center justify-content-center h-100 rounded-3 ${
                    selectedTech?.isMore ? 'sk-cobalt-woven border-0 shadow-sm' : 'card'
                  }`}
                  aria-label="View more skills and technologies"
                  style={{
                    borderColor: selectedTech?.isMore ? undefined : 'var(--border-accent)',
                    borderStyle: selectedTech?.isMore ? undefined : 'dashed',
                    cursor: 'pointer',
                    minHeight: '94px'
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center mb-2"
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      backgroundColor: selectedTech?.isMore ? '#FFFFFF' : 'rgba(var(--brand-accent-rgb), 0.14)',
                      color: selectedTech?.isMore ? '#004CF6' : 'var(--brand-accent)',
                      fontSize: '1.1rem',
                      fontWeight: 700
                    }}
                  >
                    <i className="bi bi-plus-lg" aria-hidden="true"></i>
                  </div>
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: selectedTech?.isMore ? '#FFFFFF' : 'var(--bs-body-color)'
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
                  className="sk-split-card mt-3 overflow-hidden"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="row g-0 align-items-stretch">
                    <div className="col-sm-3 sk-cobalt-woven p-3 p-sm-4 d-flex flex-column justify-content-between align-items-start">
                      {selectedTech.isMore ? (
                        <div
                          className="d-flex align-items-center justify-content-center"
                          style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '10px',
                            backgroundColor: 'rgba(255, 255, 255, 0.16)',
                            color: '#FFFFFF',
                            fontSize: '1.2rem'
                          }}
                        >
                          <i className="bi bi-plus-lg" aria-hidden="true"></i>
                        </div>
                      ) : (
                        <div
                          className="d-flex align-items-center justify-content-center"
                          style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '10px',
                            backgroundColor: '#FFFFFF',
                            padding: '6px'
                          }}
                        >
                          <img
                            src={selectedTech.icon}
                            alt={selectedTech.name}
                            referrerPolicy="no-referrer"
                            style={{ height: '28px', width: '28px' }}
                          />
                        </div>
                      )}
                      <div className="mt-3">
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7DD3FC', display: 'block' }}>
                          Active Tool
                        </span>
                        <strong style={{ fontSize: '0.96rem', color: '#FFFFFF' }}>
                          {selectedTech.name}
                        </strong>
                      </div>
                    </div>

                    <div className="col-sm-9 p-4 d-flex flex-column justify-content-center">
                      <h6 style={{ fontWeight: 700, margin: '0 0 6px', color: 'var(--bs-body-color)' }}>
                        {selectedTech.isMore ? 'More Capabilities & Extended Stack' : `${selectedTech.name} in Production`}
                      </h6>
                      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bs-secondary-color)', lineHeight: 1.65 }}>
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