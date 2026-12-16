import React from 'react'
import { Link } from 'react-router-dom'
import devImg from '../images/Polish_20250526_113040107.png'

function DevDesc() {
  const pillars = [
    { icon: 'bi-code-slash', label: 'Frontend', detail: 'React & UI Systems' },
    { icon: 'bi-server', label: 'Backend', detail: 'Node.js & APIs' },
    { icon: 'bi-palette', label: 'Design', detail: 'Figma & Responsive' },
    { icon: 'bi-graph-up', label: 'SEO & Growth', detail: 'Speed & Schema' }
  ]

  return (
    <>
      {/* Sub-page Hero: Electric Cobalt (#004CF6) Light / Deep Obsidian (#060913 + radial cobalt glow) Dark */}
      <section className="sk-page-hero py-5">
        <div className="container py-3 text-center" style={{ maxWidth: '880px' }}>
          <span className="section-kicker">Softkhlome Leadership &amp; Engineering</span>
          <h1 className="section-title mb-3">Founder &amp; Lead Developer</h1>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: '60ch' }}>
            Brian Kamwera is the founder and lead engineer behind Softkhlome&apos;s client software, visual brand systems, and Softkhlome Academy curriculum in Lilongwe, Malawi.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <a href="#contact" className="btn btn-accent btn-lg">
              <span>Start a Project With Softkhlome</span>
              <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </a>
            <Link to="/about" className="btn btn-brand-outline-light btn-lg">
              <i className="bi bi-building" aria-hidden="true"></i>
              <span>About Softkhlome</span>
            </Link>
            <a
              href="https://github.com/As244-350-df"
              className="btn btn-brand-outline-light btn-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-github" aria-hidden="true"></i>
              <span>GitHub Profile</span>
            </a>
          </div>
        </div>
      </section>

      {/* Open Asymmetric Founder Spread + Hairline Capability Matrix */}
      <section className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        <div className="container py-4" style={{ maxWidth: '1120px' }}>
          <div className="row g-5 align-items-center mb-5">
            <div className="col-lg-5">
              <div className="sk-cobalt-woven p-4 p-md-5 text-center" style={{ borderRadius: '14px' }}>
                <div className="d-inline-block mb-3">
                  <img
                    className="img-fluid rounded-circle shadow-lg"
                    src={devImg}
                    alt="Brian Kamwera - Founder and Lead Full Stack Developer at Softkhlome"
                    referrerPolicy="no-referrer"
                    style={{
                      width: '210px',
                      height: '210px',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      border: '4px solid rgba(255, 255, 255, 0.9)'
                    }}
                    loading="lazy"
                  />
                </div>
                <h2 style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '1.45rem', marginBottom: '0.25rem' }}>
                  Brian Kamwera
                </h2>
                <p className="sk-cobalt-sky mb-0" style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                  Founder &amp; Lead Full-Stack Engineer · Softkhlome
                </p>
              </div>
            </div>

            <div className="col-lg-7">
              <span className="section-kicker">Role Inside Softkhlome</span>
              <h2 style={{ fontWeight: 800, color: 'var(--bs-body-color)', marginBottom: '1rem', fontSize: 'clamp(1.45rem, 2.4vw, 1.85rem)', lineHeight: 1.25 }}>
                Architecting Client Software, Design Systems &amp; Academy Curriculum
              </h2>
              <p style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72, fontSize: '0.96rem', marginBottom: '1rem' }}>
                Hello! I&apos;m <strong style={{ color: 'var(--bs-body-color)' }}>Brian Kamwera</strong>, founder and lead full-stack developer at Softkhlome in Lilongwe, Malawi. I lead technical delivery for client web builds alongside architecting the interactive sandboxes and bilingual courses inside <Link to="/learn" style={{ color: 'var(--bs-link-color)', fontWeight: 600, textDecoration: 'underline' }}>Softkhlome Academy</Link>.
              </p>
              <p style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72, fontSize: '0.96rem', marginBottom: '1.75rem' }}>
                Every build adheres to accessible WCAG standards, mobile-first ergonomics, and structured technical SEO so Malawian businesses earn measurable inbound value.
              </p>

              <div className="d-flex gap-3 justify-content-start flex-wrap">
                <a
                  href="https://github.com/As244-350-df"
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bi bi-github" aria-hidden="true"></i>
                  <span>GitHub Profile</span>
                </a>
                <a
                  href="/Brian_Kamwera_ReactJS_Developer_CV.docx"
                  download="Brian_Kamwera_ReactJS_Developer_CV.docx"
                  className="btn btn-brand-outline"
                >
                  <i className="bi bi-file-earmark-person" aria-hidden="true"></i>
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>

          {/* Open 4-Column Hairline Capability Bar */}
          <div className="row g-0 sk-hairline-top sk-hairline-bottom">
            {pillars.map((item) => (
              <div className="col-6 col-md-3 sk-ruled-col" key={item.label}>
                <div className="mb-2">
                  <i className={`bi ${item.icon}`} style={{ color: 'var(--bs-link-color)', fontSize: '1.2rem' }} aria-hidden="true"></i>
                </div>
                <h3 style={{ fontWeight: 700, margin: '0 0 2px', fontSize: '1rem', color: 'var(--bs-body-color)' }}>
                  {item.label}
                </h3>
                <p className="mb-0" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.84rem' }}>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default DevDesc