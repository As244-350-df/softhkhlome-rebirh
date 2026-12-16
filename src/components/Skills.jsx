import React from 'react'
import { techStack } from './TechStack'

const SKILL_GROUPS = [
  {
    icon: 'bi-code-square',
    tag: 'UI / UX',
    title: 'Frontend Engineering',
    summary: 'Accessible, mobile-first interfaces built with modular React components, responsive grids, and structured CSS.',
    names: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap'],
    extra: ['TypeScript', 'Tailwind CSS', 'Responsive UX']
  },
  {
    icon: 'bi-server',
    tag: 'DATA / AUTH',
    title: 'Backend, APIs & Databases',
    summary: 'Server-rendered applications, REST endpoints, authentication workflows, and relational/document data persistence.',
    names: ['Node.js', 'Express.js', 'Python', 'MySQL', 'MongoDB', 'Firebase'],
    extra: ['REST APIs', 'Express SSR', 'Auth & Security']
  },
  {
    icon: 'bi-palette',
    tag: 'BRAND / VISUAL',
    title: 'Design & Brand Systems',
    summary: 'Editorial typography, interface prototyping, visual brand identities, and high-resolution marketing graphics.',
    names: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
    extra: ['UI Systems', 'Posters & Banners', 'Wireframing']
  },
  {
    icon: 'bi-tools',
    tag: 'OPS / CMS',
    title: 'CMS, Tooling & Deployment',
    summary: 'Version-controlled workflows, fast module bundling, technical SEO, and production hosting setup.',
    names: ['Git', 'GitHub', 'WordPress'],
    extra: ['Vite', 'Postman', 'VS Code', 'Technical SEO']
  }
]

function Skills() {
  const iconByName = new Map(techStack.map((item) => [item.name.toLowerCase(), item.icon]))

  return (
    <section className="py-5 sk-cobalt-surface-band">
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        <div className="mb-5">
          <span className="section-kicker">Technical Capabilities</span>
          <h2 className="section-title mb-2">
            Grouped Stack <span className="text-primary-blue">&amp; Tooling</span>
          </h2>
          <p className="mb-0" style={{ color: 'var(--bs-secondary-color)', maxWidth: '58ch' }}>
            Core languages, frameworks, design software, and deployment tools organized by engineering discipline.
          </p>
        </div>

        {/* Open Discipline Chapters separated by Hairlines */}
        <div className="d-flex flex-column">
          {SKILL_GROUPS.map((group) => (
            <div className="sk-editorial-row" key={group.title}>
              <div className="row g-4 align-items-start">
                <div className="col-lg-5">
                  <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                    <i className={`bi ${group.icon}`} style={{ fontSize: '1.35rem', color: 'var(--bs-link-color)' }} aria-hidden="true"></i>
                    <span style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--bs-link-color)' }}>
                      {group.tag}
                    </span>
                  </div>
                  <h3 style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--bs-body-color)', marginBottom: '0.5rem' }}>
                    {group.title}
                  </h3>
                  <p style={{ color: 'var(--bs-secondary-color)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '0.75rem' }}>
                    {group.summary}
                  </p>
                  <div style={{ fontSize: '0.82rem', color: 'var(--bs-link-color)', fontWeight: 600 }}>
                    {group.extra.join(' · ')}
                  </div>
                </div>

                <div className="col-lg-7">
                  <div className="row g-2">
                    {group.names.map((name) => {
                      const iconSrc = iconByName.get(name.toLowerCase())
                      return (
                        <div className="col-6 col-sm-4" key={name}>
                          <div
                            className="p-3 d-flex align-items-center gap-2 h-100 sk-hairline-bottom"
                            style={{
                              backgroundColor: 'var(--bs-body-bg)',
                              borderRadius: '8px'
                            }}
                          >
                            {iconSrc && (
                              <img
                                src={iconSrc}
                                alt=""
                                aria-hidden="true"
                                referrerPolicy="no-referrer"
                                style={{ width: '22px', height: '22px', flexShrink: 0 }}
                                loading="lazy"
                              />
                            )}
                            <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--bs-body-color)' }}>
                              {name}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills