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
        {/* Section 1: Selected Work / Featured Projects (Open Alternating Magazine Spreads) */}
        <div className="row justify-content-between align-items-end mb-4">
          <motion.div
            className="col-12 col-lg-7"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <span className="section-kicker">Selected Work</span>
            <h2 className="section-title mb-2">Projects &amp; Technical Demos</h2>
            <p className="mb-0" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.96rem', maxWidth: '58ch' }}>
              Live platforms, client redesign prototypes, and active builds crafted with clean component architecture and mobile-first speed.
            </p>
          </motion.div>
          <div className="col-12 col-lg-4 text-lg-end mt-3 mt-lg-0">
            <span className="tabular-nums" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
              {projects.length} Featured Projects
            </span>
          </div>
        </div>

        <div className="d-flex flex-column mb-5">
          {projects.map((project, idx) => {
            const isReversed = idx % 2 === 1
            return (
              <motion.article
                key={project.name}
                className="sk-editorial-row"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
              >
                <div className={`row g-4 g-lg-5 align-items-center ${isReversed ? 'flex-lg-row-reverse' : ''}`}>
                  <div className="col-lg-6">
                    <div
                      className="sk-art-frame"
                      style={{ aspectRatio: '16 / 10', backgroundColor: 'var(--bg-surface-soft)' }}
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
                  </div>

                  <div className="col-lg-6">
                    <div className="d-flex align-items-baseline justify-content-between gap-2 mb-2 flex-wrap">
                      <span
                        className="tabular-nums"
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: 'var(--bs-link-color)'
                        }}
                      >
                        {project.category}
                      </span>
                      <span
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: project.statusTone === 'live' ? 'var(--brand-accent)' : 'var(--bs-link-color)'
                        }}
                      >
                        {project.status}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontWeight: 800,
                        fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)',
                        color: 'var(--bs-body-color)',
                        marginBottom: '0.65rem'
                      }}
                    >
                      {project.name}
                    </h3>

                    {project.stack && project.stack.length > 0 && (
                      <div
                        className="mb-3"
                        style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--bs-link-color)' }}
                      >
                        {project.stack.join(' · ')}
                      </div>
                    )}

                    <p
                      style={{
                        color: 'var(--bs-secondary-color)',
                        fontSize: '0.94rem',
                        lineHeight: 1.68,
                        marginBottom: '1.35rem',
                        maxWidth: '52ch'
                      }}
                    >
                      {project.description}
                    </p>

                    <div>
                      {project.isInternal ? (
                        <Link to={project.link} className="btn btn-accent">
                          <span>{project.ctaLabel || 'Explore Project'}</span>
                          <i className="bi bi-arrow-right" aria-hidden="true"></i>
                        </Link>
                      ) : project.link && project.link.startsWith('http') ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary"
                        >
                          <span>{project.ctaLabel || 'View Demo'}</span>
                          <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                        </a>
                      ) : (
                        <a href={project.link || '#contact'} className="btn btn-primary">
                          <span>Request Case Study</span>
                          <i className="bi bi-arrow-right" aria-hidden="true"></i>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Section 2: Client Testimonials (Open Hairline Editorial Pull-Quotes — Zero Boxed Cards) */}
        <div className="pt-4 mt-4 mb-5">
          <div className="row justify-content-between align-items-end mb-4">
            <div className="col-lg-7">
              <span className="section-kicker">Client Outcomes</span>
              <h3 style={{ fontWeight: 800, fontSize: 'clamp(1.55rem, 2.5vw, 2rem)', color: 'var(--bs-body-color)', marginBottom: '0.35rem' }}>
                Trusted by Businesses &amp; Teams
              </h3>
              <p className="mb-0" style={{ fontSize: '0.95rem', color: 'var(--bs-secondary-color)' }}>
                Direct feedback from founders, directors, and partners we have delivered for.
              </p>
            </div>
          </div>

          <div className="row g-0 sk-hairline-top sk-hairline-bottom">
            {testimonials.map((t, idx) => (
              <div className="col-12 col-lg-4 sk-ruled-col d-flex flex-column justify-content-between" key={idx}>
                <motion.blockquote
                  className="sk-pullquote mb-0 d-flex flex-column justify-content-between h-100"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.42, delay: idx * 0.06 }}
                >
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span className="sk-pullquote-glyph" aria-hidden="true">&ldquo;</span>
                      <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                        5.0 / 5.0
                      </span>
                    </div>

                    <p style={{ color: 'var(--bs-body-color)', fontSize: '0.94rem', lineHeight: 1.68, marginBottom: '1.5rem' }}>
                      {t.comment}
                    </p>
                  </div>

                  <footer className="d-flex align-items-center gap-3 pt-3 sk-hairline-top">
                    <div
                      className="flex-shrink-0"
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        backgroundColor: '#004CF6',
                        color: '#FFFFFF',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.82rem'
                      }}
                    >
                      {t.initials}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, color: 'var(--bs-body-color)', fontSize: '0.92rem' }}>
                        {t.name}
                      </div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--bs-secondary-color)', display: 'block' }}>
                        {t.role} · {t.location}
                      </span>
                    </div>
                  </footer>
                </motion.blockquote>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Interactive Technology Matrix (Open Cobalt Anchor + Borderless Selector Grid + Open Spec Bar) */}
        <div className="pt-4 mt-4">
          <div className="row g-4 g-lg-5 align-items-start">
            {/* Left Open Editorial Cobalt Column */}
            <div className="col-lg-4">
              <div className="sk-cobalt-woven p-4 p-md-5" style={{ borderRadius: '14px' }}>
                <div className="d-flex align-items-center justify-content-between pb-3 mb-3 sk-cobalt-hairline-bottom">
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Core Stack
                  </span>
                  <span className="sk-cobalt-sky tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
                    {techStack.length + 1} Tools
                  </span>
                </div>
                <h3 style={{ fontWeight: 800, fontSize: '1.65rem', lineHeight: 1.15, marginBottom: '0.75rem', color: '#FFFFFF' }}>
                  TOOLS <span className="sk-cobalt-sky">BEHIND</span> EVERY LAUNCH
                </h3>
                <p className="sk-cobalt-woven-muted mb-4" style={{ fontSize: '0.88rem', lineHeight: 1.65 }}>
                  Select any technology to inspect how Softkhlome architects, styles, and deploys production client applications.
                </p>

                <div className="pt-3 sk-cobalt-hairline-top d-flex align-items-center justify-content-between gap-2 flex-wrap">
                  <span className="sk-cobalt-sky" style={{ fontSize: '0.84rem', fontWeight: 700 }}>
                    Full-Stack Delivery
                  </span>
                  <Link to="/developer" className="btn btn-accent btn-sm">
                    <span>Founder &amp; Stack</span>
                    <i className="bi bi-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Open Selector Grid + Hairline Readout Strip */}
            <div className="col-lg-8">
              <div
                className="row g-2 mb-4"
                role="tablist"
                aria-label="Inspect Softkhlome engineering stack"
              >
                {techStack.map((tech, idx) => {
                  const isSelected = selectedTech?.name === tech.name
                  return (
                    <div className="col-6 col-sm-4 col-md-3" key={idx}>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedTech(tech)}
                        className="w-100 p-3 text-center d-flex flex-column align-items-center justify-content-center h-100"
                        style={{
                          cursor: 'pointer',
                          minHeight: '86px',
                          borderRadius: '10px',
                          backgroundColor: isSelected ? '#004CF6' : 'var(--bs-secondary-bg)',
                          border: isSelected ? '1px solid #004CF6' : '1px solid var(--bs-border-color)',
                          transition: 'background-color 180ms ease, border-color 180ms ease, transform 180ms ease'
                        }}
                      >
                        <div
                          className="d-flex align-items-center justify-content-center mb-2"
                          style={
                            isSelected
                              ? {
                                  width: '34px',
                                  height: '34px',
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
                            style={{ height: isSelected ? '24px' : '28px', width: isSelected ? '24px' : '28px' }}
                            loading="lazy"
                          />
                        </div>
                        <span
                          style={{
                            fontSize: '0.8rem',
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

                <div className="col-6 col-sm-4 col-md-3">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={Boolean(selectedTech?.isMore)}
                    onClick={() => setSelectedTech(MORE_SKILLS_OPTION)}
                    className="w-100 p-3 text-center d-flex flex-column align-items-center justify-content-center h-100"
                    aria-label="View more skills and technologies"
                    style={{
                      cursor: 'pointer',
                      minHeight: '86px',
                      borderRadius: '10px',
                      backgroundColor: selectedTech?.isMore ? '#004CF6' : 'transparent',
                      border: selectedTech?.isMore ? '1px solid #004CF6' : '1px dashed var(--border-accent)'
                    }}
                  >
                    <i
                      className="bi bi-plus-lg mb-2"
                      style={{
                        fontSize: '1.15rem',
                        color: selectedTech?.isMore ? '#FFFFFF' : 'var(--brand-accent)'
                      }}
                      aria-hidden="true"
                    ></i>
                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: selectedTech?.isMore ? '#FFFFFF' : 'var(--bs-body-color)'
                      }}
                    >
                      More Skills
                    </span>
                  </button>
                </div>
              </div>

              {/* Open Active Tool Specification Strip (Zero Nested Card Box) */}
              <AnimatePresence mode="wait">
                {selectedTech && (
                  <motion.div
                    key={selectedTech.name}
                    className="pt-4 sk-hairline-top"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                  >
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                      <div className="d-flex align-items-center gap-2">
                        {!selectedTech.isMore && (
                          <img
                            src={selectedTech.icon}
                            alt=""
                            aria-hidden="true"
                            referrerPolicy="no-referrer"
                            style={{ height: '22px', width: '22px' }}
                          />
                        )}
                        <h4 style={{ fontWeight: 800, fontSize: '1.15rem', margin: 0, color: 'var(--bs-body-color)' }}>
                          {selectedTech.isMore ? 'More Capabilities & Extended Stack' : `${selectedTech.name} in Production`}
                        </h4>
                      </div>
                      <span style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--bs-link-color)' }}>
                        Active Tool
                      </span>
                    </div>

                    <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--bs-secondary-color)', lineHeight: 1.68 }}>
                      {selectedTech.description}
                    </p>

                    {selectedTech.isMore && (
                      <div className="mt-3 pt-3 sk-hairline-top d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--bs-link-color)' }}>
                          {selectedTech.additionalSkills.join(' · ')}
                        </span>
                        <Link to="/developer" className="btn btn-brand-outline btn-sm">
                          <span>Explore Full Stack</span>
                          <i className="bi bi-arrow-right" aria-hidden="true"></i>
                        </Link>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjStackTest