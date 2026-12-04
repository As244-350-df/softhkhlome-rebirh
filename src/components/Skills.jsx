import React from 'react'
import { techStack } from './TechStack'

function Skills() {
  const frontendSkills = ['React 19', 'JavaScript (ES6+)', 'Tailwind CSS', 'Bootstrap 5', 'HTML5 / CSS3', 'Responsive UX']
  const backendSkills = ['Node.js', 'Express', 'Python', 'Firebase', 'RESTful APIs', 'PostgreSQL', 'Auth & Security']
  const toolsList = ['Git', 'GitHub', 'VS Code', 'Postman', 'Vite', 'Figma', 'Firebase Hosting']

  return (
    <section className="py-5 sk-cobalt-surface-band">
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        {/* Header Section */}
        <div className="text-center mb-5">
          <span className="section-kicker">Core Stack</span>
          <h2 className="section-title">
            Technical Skills <span className="text-primary-blue">&amp; Tooling</span>
          </h2>
          <p className="section-subtitle">
            Technologies, frameworks, and modern workflows powering our production launches.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="row g-3 mb-5 align-items-stretch">
          {techStack.map((tech, idx) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={idx}>
              <div className="card h-100 overflow-hidden text-center">
                <div className="sk-cobalt-woven" style={{ height: '6px' }} />
                <div className="p-4">
                  <div className="mb-3 d-flex justify-content-center">
                    <img
                      src={tech.icon}
                      alt={`${tech.name} icon`}
                      referrerPolicy="no-referrer"
                      className="img-fluid"
                      style={{ height: '44px', width: '44px' }}
                      loading="lazy"
                    />
                  </div>
                  <h5 style={{ fontWeight: 700, color: 'var(--bs-body-color)', fontSize: '1.02rem', marginBottom: '0.4rem' }}>
                    {tech.name}
                  </h5>
                  <p style={{ color: 'var(--bs-secondary-color)', fontSize: '0.84rem', margin: 0, lineHeight: 1.55 }}>
                    {tech.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Summary Pillars */}
        <div className="row g-4 mb-4 align-items-stretch">
          <div className="col-md-6">
            <div className="card h-100 overflow-hidden d-flex flex-column justify-content-between">
              <div>
                <div className="sk-cobalt-woven sk-card-cobalt-head d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-code-square" style={{ color: '#7DD3FC', fontSize: '1.2rem' }}></i>
                    <h4 style={{ fontWeight: 700, margin: 0, fontSize: '1.08rem', color: '#FFFFFF' }}>
                      Frontend Engineering
                    </h4>
                  </div>
                  <span className="sk-cobalt-sky tabular-nums" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                    UI / UX
                  </span>
                </div>
                <div className="p-4">
                  <p style={{ color: 'var(--bs-secondary-color)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                    Responsive, accessible, and fast interfaces using modern React, Framer Motion, and CSS architecture.
                  </p>
                  <div
                    className="pt-3"
                    style={{ borderTop: '1px solid var(--bs-border-color)', fontSize: '0.84rem', color: 'var(--bs-link-color)', fontWeight: 600 }}
                  >
                    {frontendSkills.join(' · ')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card h-100 overflow-hidden d-flex flex-column justify-content-between">
              <div>
                <div className="sk-cobalt-woven sk-card-cobalt-head d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-server" style={{ color: '#7DD3FC', fontSize: '1.2rem' }}></i>
                    <h4 style={{ fontWeight: 700, margin: 0, fontSize: '1.08rem', color: '#FFFFFF' }}>
                      Backend &amp; APIs
                    </h4>
                  </div>
                  <span className="sk-cobalt-sky tabular-nums" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                    DATA / AUTH
                  </span>
                </div>
                <div className="p-4">
                  <p style={{ color: 'var(--bs-secondary-color)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                    Dependable server-side logic, real-time channels, and database persistence for web and mobile clients.
                  </p>
                  <div
                    className="pt-3"
                    style={{ borderTop: '1px solid var(--bs-border-color)', fontSize: '0.84rem', color: 'var(--bs-link-color)', fontWeight: 600 }}
                  >
                    {backendSkills.join(' · ')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tools & Version Control Split Strip */}
        <div className="sk-split-card overflow-hidden">
          <div className="row g-0 align-items-stretch">
            <div className="col-md-4 sk-cobalt-woven px-4 py-3 d-flex align-items-center gap-2 justify-content-center justify-content-md-start">
              <i className="bi bi-tools" style={{ color: '#7DD3FC', fontSize: '1.15rem' }}></i>
              <span style={{ fontWeight: 700, fontSize: '1rem', color: '#FFFFFF' }}>
                Workflow &amp; Toolchain
              </span>
            </div>
            <div className="col-md-8 px-4 py-3 d-flex align-items-center justify-content-center justify-content-md-end text-center text-md-end" style={{ fontSize: '0.88rem', color: 'var(--bs-secondary-color)', fontWeight: 600 }}>
              {toolsList.join(' · ')}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills