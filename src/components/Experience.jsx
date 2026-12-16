import React from 'react'
import OfficeImg from '../images/undraw_in-the-office_e7pg.svg'
import { SplitDiscMatrix } from './GeometricMotif'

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
        <div className="row g-5 align-items-center mb-5">
          <div className="col-lg-6">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <span className="section-kicker mb-0">Track Record</span>
              <SplitDiscMatrix rows={2} cols={4} size={13} gap={5} variant="on-cobalt" />
            </div>

            <h2 className="section-title mb-3">
              Professional <span className="sk-cobalt-sky">Experience</span>
            </h2>

            <p className="sk-cobalt-woven-muted mb-4" style={{ lineHeight: 1.72, fontSize: '0.98rem' }}>
              With over three years of intensive hands-on experience in web engineering,{' '}
              {pageName === 'Profile' ? 'I have' : 'we have'} developed, deployed, and scaled custom applications that solve real operational challenges.
            </p>

            <div className="pt-3 sk-cobalt-hairline-top d-flex align-items-baseline gap-3">
              <span className="sk-display-light-num sk-cobalt-sky" style={{ fontSize: '2.5rem' }}>
                3+
              </span>
              <span className="sk-cobalt-woven-muted" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                Years of Commercial Web &amp; Software Delivery
              </span>
            </div>
          </div>

          <div className="col-lg-6 text-center">
            <div className="p-4" style={{ backgroundColor: 'rgba(255, 255, 255, 0.96)', borderRadius: '14px' }}>
              <img
                src={OfficeImg}
                alt="Professional workspace illustration"
                referrerPolicy="no-referrer"
                className="img-fluid mx-auto"
                style={{ maxHeight: '250px', width: 'auto' }}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Open 3-Column Hairline Highlights on Cobalt */}
        <div className="row g-0 sk-cobalt-hairline-top sk-cobalt-hairline-bottom">
          {highlights.map((item) => (
            <div className="col-md-4 sk-cobalt-ruled-col p-4" key={item.title}>
              <div className="mb-2">
                <i className={`bi ${item.icon}`} style={{ color: '#7DD3FC', fontSize: '1.2rem' }} aria-hidden="true"></i>
              </div>
              <h3 style={{ fontWeight: 700, fontSize: '1.1rem', color: '#FFFFFF', marginBottom: '0.45rem' }}>
                {item.title}
              </h3>
              <p className="sk-cobalt-woven-muted" style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.65 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience