import React from 'react'
import OfficeImg from '../images/undraw_in-the-office_e7pg.svg'

function Experience({ pageName }) {
  const highlights = [
    {
      icon: 'bi-lightbulb',
      title: 'Technical Innovation',
      desc: 'Adopting modern React and front-end architectures tuned for real-world speed.'
    },
    {
      icon: 'bi-check2-circle',
      title: 'Engineering Rigor',
      desc: 'Clean component structure, cross-browser reliability, and WCAG AA accessibility.'
    },
    {
      icon: 'bi-people',
      title: 'Collaborative Execution',
      desc: 'Working directly with founders to ship production systems from initial wireframes.'
    }
  ]

  return (
    <section className="sk-cobalt-band py-5">
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        {/* Header */}
        <div className="text-center mb-5">
          <span className="section-kicker">Track Record</span>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            Dedicated years of full-stack development and responsive interface craft.
          </p>
        </div>

        {/* Main Experience Split */}
        <div className="row g-4 align-items-stretch mb-5">
          <div className="col-lg-6">
            <div className="sk-cobalt-glass h-100 p-4 p-md-5 d-flex flex-column justify-content-between">
              <div>
                <span className="d-inline-block mb-2" style={{ fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.06em', color: 'rgba(255, 255, 255, 0.88)' }}>
                  Milestone Journey
                </span>
                <h3 style={{ fontWeight: 800, marginBottom: '0.9rem', fontSize: '1.45rem' }}>
                  Hands-On Full-Stack &amp; UI Development
                </h3>

                <p className="cobalt-glass-muted" style={{ lineHeight: 1.7, fontSize: '0.94rem', marginBottom: '1.75rem' }}>
                  With over three years of intensive hands-on experience in web engineering,{' '}
                  {pageName === 'Profile' ? 'I have' : 'we have'} developed, deployed, and scaled custom applications that solve real operational challenges.
                </p>
              </div>

              <div className="pt-3 cobalt-divider" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.22)' }}>
                <span
                  className="stat-number d-block"
                  style={{ fontWeight: 800, fontSize: '1.75rem', color: '#FFFFFF', fontFamily: 'Manrope, sans-serif' }}
                >
                  3+ Years
                </span>
                <span className="cobalt-glass-muted" style={{ fontSize: '0.84rem' }}>
                  Commercial Web &amp; Software Delivery
                </span>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card h-100 p-4 d-flex align-items-center justify-content-center overflow-hidden">
              <img
                src={OfficeImg}
                alt="Professional workspace illustration"
                referrerPolicy="no-referrer"
                className="img-fluid mx-auto"
                style={{ maxHeight: '260px', width: 'auto' }}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Three Highlights */}
        <div className="row g-4 align-items-stretch">
          {highlights.map((item, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="card h-100 p-4">
                <div
                  className="mb-3 d-flex align-items-center justify-content-center"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(var(--bs-primary-rgb), 0.12)',
                    color: 'var(--bs-link-color)',
                    fontSize: '1.25rem'
                  }}
                >
                  <i className={`bi ${item.icon}`}></i>
                </div>
                <h5 style={{ fontWeight: 700, fontSize: '1.08rem', color: 'var(--bs-body-color)', marginBottom: '0.45rem' }}>
                  {item.title}
                </h5>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--bs-secondary-color)', lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience