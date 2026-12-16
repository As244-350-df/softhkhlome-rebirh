import React from 'react'
import { Link } from 'react-router-dom'
import { projects } from './projects'

function ProfileProjects() {
  return (
    <div className="container py-4" style={{ maxWidth: '1120px' }}>
      <div className="row justify-content-between align-items-end mb-4">
        <div className="col-lg-8">
          <span className="section-kicker">Portfolio &amp; Prototypes</span>
          <h2 className="section-title mb-2">Selected Work &amp; Technical Demos</h2>
          <p className="mb-0" style={{ color: 'var(--bs-secondary-color)', maxWidth: '58ch' }}>
            Live platforms, client redesign prototypes, and active web applications engineered at Softkhlome.
          </p>
        </div>
      </div>

      {/* Alternating Open Magazine Project Spreads */}
      <div className="d-flex flex-column mb-5">
        {projects.map((project, index) => {
          const isReversed = index % 2 === 1
          return (
            <article key={project.name} className="sk-editorial-row">
              <div className={`row g-4 g-lg-5 align-items-center ${isReversed ? 'flex-lg-row-reverse' : ''}`}>
                <div className="col-lg-6">
                  <div className="sk-art-frame" style={{ aspectRatio: '16 / 10', backgroundColor: 'var(--bg-surface-soft)' }}>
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
                    <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--bs-link-color)' }}>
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

                  <h3 style={{ fontWeight: 800, fontSize: 'clamp(1.3rem, 2.2vw, 1.7rem)', color: 'var(--bs-body-color)', marginBottom: '0.55rem' }}>
                    {project.name}
                  </h3>

                  {project.stack && project.stack.length > 0 && (
                    <div className="mb-3" style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--bs-link-color)' }}>
                      {project.stack.join(' · ')}
                    </div>
                  )}

                  <p style={{ color: 'var(--bs-secondary-color)', fontSize: '0.94rem', lineHeight: 1.68, marginBottom: '1.35rem', maxWidth: '52ch' }}>
                    {project.description}
                  </p>

                  {project.isInternal ? (
                    <Link to={project.link} className="btn btn-accent">
                      <span>{project.ctaLabel || 'Explore Project'}</span>
                      <i className="bi bi-arrow-right" aria-hidden="true"></i>
                    </Link>
                  ) : project.link && project.link.startsWith('http') ? (
                    <a
                      href={project.link}
                      className="btn btn-primary"
                      target="_blank"
                      rel="noopener noreferrer"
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
            </article>
          )
        })}
      </div>

      {/* Open Cobalt Statement Banner */}
      <div className="sk-cobalt-woven p-4 p-md-5 text-center" style={{ borderRadius: '14px' }}>
        <span className="sk-cobalt-sky d-block mb-1" style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Custom Engineering
        </span>
        <h3 style={{ fontWeight: 800, color: '#FFFFFF', marginBottom: '0.5rem', fontSize: '1.5rem' }}>
          Need a <span className="sk-cobalt-sky">Custom Solution</span> Built?
        </h3>
        <p className="sk-cobalt-woven-muted" style={{ fontSize: '0.94rem', maxWidth: '560px', margin: '0 auto 1.5rem' }}>
          Whether you need an e-commerce platform, a corporate website, or an interactive web app, Softkhlome provides end-to-end implementation.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <a href="#contact" className="btn btn-accent">
            <i className="bi bi-envelope me-1" aria-hidden="true"></i>
            <span>Inquire About Your Project</span>
          </a>
          <a
            href="https://github.com/As244-350-df"
            className="btn btn-brand-outline-light"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-github me-1" aria-hidden="true"></i>
            <span>GitHub Repositories</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default ProfileProjects