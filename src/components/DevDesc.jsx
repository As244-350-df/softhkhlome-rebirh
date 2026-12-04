import React from 'react'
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
          <span className="section-kicker">Leadership &amp; Engineering</span>
          <h1 className="section-title mb-3">Meet the Developer</h1>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: '58ch' }}>
            Brian Kamwera is the technical lead and founder driving Softkhlome&apos;s software architecture and product design in Lilongwe, Malawi.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <a href="#contact" className="btn btn-accent btn-lg">
              <span>Start a Project With Brian</span>
              <i className="bi bi-arrow-right"></i>
            </a>
            <a
              href="https://github.com/As244-350-df"
              className="btn btn-brand-outline-light btn-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-github"></i>
              <span>GitHub Profile</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        <div className="container py-3" style={{ maxWidth: '1120px' }}>
          <div className="card overflow-hidden mb-4">
            <div className="row g-0 align-items-stretch">
              <div className="col-md-5 sk-cobalt-woven p-4 p-md-5 d-flex flex-column align-items-center justify-content-center text-center">
                <div className="position-relative d-inline-block mb-3">
                  <img
                    className="img-fluid rounded-circle shadow-lg"
                    src={devImg}
                    alt="Brian Kamwera - Full Stack Developer"
                    referrerPolicy="no-referrer"
                    style={{
                      width: '205px',
                      height: '205px',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      border: '4px solid rgba(255, 255, 255, 0.9)'
                    }}
                    loading="lazy"
                  />
                </div>
                <h2 style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '1.42rem', marginBottom: '0.2rem' }}>
                  Brian Kamwera
                </h2>
                <p className="sk-cobalt-sky" style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 0 }}>
                  Founder &amp; Lead Full-Stack Engineer
                </p>
              </div>

              <div className="col-md-7 p-4 p-md-5 d-flex flex-column justify-content-center">
                <div className="mb-4">
                  <span className="section-kicker">About Brian</span>
                  <h3 style={{ fontWeight: 800, color: 'var(--bs-body-color)', marginBottom: '0.85rem', fontSize: '1.35rem' }}>
                    Designing for Speed, Clarity &amp; Local Business Growth
                  </h3>
                  <p style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.7, fontSize: '0.94rem', marginBottom: '0.9rem' }}>
                    Hello! I&apos;m <strong>Brian Kamwera</strong>, a full-stack web developer based in Lilongwe, Malawi. I architect fast, responsive web applications that pair modern UI clarity with dependable backend performance.
                  </p>
                  <p style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.7, fontSize: '0.94rem', marginBottom: 0 }}>
                    Every build adheres to accessible WCAG standards, mobile-first ergonomics, and structured SEO so businesses earn measurable inbound value.
                  </p>
                </div>

                <div className="d-flex gap-3 justify-content-start flex-wrap">
                  <a
                    href="https://github.com/As244-350-df"
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="bi bi-github"></i>
                    <span>GitHub Profile</span>
                  </a>
                  <a
                    href="/Brian_Kamwera_ReactJS_Developer_CV.docx"
                    download
                    className="btn btn-brand-outline"
                  >
                    <i className="bi bi-file-earmark-person"></i>
                    <span>Download CV</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Core Capability Pillars */}
          <div className="row g-3 align-items-stretch">
            {pillars.map((item, idx) => (
              <div className="col-6 col-md-3" key={idx}>
                <div className="card h-100 overflow-hidden text-center">
                  <div className="sk-cobalt-woven py-2 px-3 d-flex align-items-center justify-content-between">
                    <span className="tabular-nums" style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.08em' }}>
                      0{idx + 1}
                    </span>
                    <i className={`bi ${item.icon}`} style={{ color: '#7DD3FC', fontSize: '1rem' }}></i>
                  </div>
                  <div className="p-3">
                    <h6 style={{ fontWeight: 700, margin: '0 0 2px', fontSize: '0.94rem', color: 'var(--bs-body-color)' }}>
                      {item.label}
                    </h6>
                    <small style={{ color: 'var(--bs-secondary-color)', fontSize: '0.8rem' }}>{item.detail}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default DevDesc