import React from 'react'
import { motion } from 'framer-motion'
import developerImg from '../images/Polish_20250526_113040107.png'
import { Link } from 'react-router-dom'
import { SpecimenGrid2x2 } from './GeometricMotif'

function AboutUs() {
  const disciplineTiles = [
    { label: 'Web', sublabel: 'React & APIs', tone: 'deep' },
    { label: 'UI/UX', sublabel: 'Mobile-First', tone: 'soft' },
    { label: 'Brand', sublabel: 'Visual Craft', tone: 'cobalt' },
    { label: 'SEO', sublabel: 'Local Search', tone: 'sky' }
  ]

  return (
    <section className="sk-cobalt-band py-5">
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        {/* Balanced Section Header */}
        <div className="row g-3 align-items-end mb-4">
          <motion.div
            className="col-lg-7"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-kicker">03. Studio &amp; Founder</span>
            <h2 className="section-title mb-1">
              About <span className="sk-cobalt-sky">Softkhlome</span>
            </h2>
            <p className="cobalt-lead mb-0" style={{ fontSize: '0.96rem', maxWidth: '56ch' }}>
              A web development and visual design practice in Lilongwe, Malawi pairing clean engineering with modern editorial craft.
            </p>
          </motion.div>
          <div className="col-lg-5 text-lg-end">
            <span className="tabular-nums" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>
              26 Bunda Mitundu · Lilongwe, MW
            </span>
          </div>
        </div>

        {/* Main Balanced Split: Left Story + 2x2 Discipline Specimen / Right Portrait Split Card */}
        <div className="row g-4 align-items-stretch">
          <div className="col-lg-7">
            <motion.div
              className="card h-100 overflow-hidden d-flex flex-column justify-content-between"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <div className="p-4 p-md-5">
                <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                  <span className="section-kicker mb-0">Our Story</span>
                  <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-secondary-color)' }}>
                    Est. Lilongwe
                  </span>
                </div>

                <h3 style={{ fontWeight: 800, fontSize: '1.52rem', marginBottom: '0.85rem', color: 'var(--bs-body-color)' }}>
                  Helping Malawian brands stand out online with engineering rigor.
                </h3>

                <p style={{ color: 'var(--bs-secondary-color)', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  Founded by <strong style={{ color: 'var(--bs-body-color)' }}>Brian Kamwera</strong>, Softkhlome builds fast web applications, conversion-focused websites, and crisp brand systems designed to compete globally.
                </p>

                {/* Balanced 2x2 Specimen Grid */}
                <div className="mb-4">
                  <SpecimenGrid2x2 items={disciplineTiles} />
                </div>

                <div className="d-flex gap-3 flex-wrap">
                  <Link to="/about" className="btn btn-accent">
                    <span>Our Full Story</span>
                    <i className="bi bi-arrow-right"></i>
                  </Link>
                  <Link to="/developer" className="btn btn-brand-outline">
                    <span>Meet the Lead Developer</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Split Portrait Card with Cobalt Footer Strip */}
          <div className="col-lg-5">
            <motion.div
              className="card h-100 overflow-hidden d-flex flex-column"
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex-grow-1" style={{ minHeight: '290px', maxHeight: '360px', overflow: 'hidden' }}>
                <img
                  loading="lazy"
                  src={developerImg}
                  alt="Brian Kamwera - Founder of Softkhlome"
                  referrerPolicy="no-referrer"
                  className="img-fluid w-100 h-100"
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                />
              </div>

              <div className="p-4" style={{ borderTop: '1px solid var(--bs-border-color)' }}>
                <h4 style={{ margin: '0 0 2px', fontWeight: 800, fontSize: '1.15rem', color: 'var(--bs-body-color)' }}>
                  Brian Kamwera
                </h4>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--bs-link-color)', fontWeight: 700 }}>
                  Founder &amp; Lead Full-Stack Developer
                </p>
                <p style={{ margin: '8px 0 0', fontSize: '0.86rem', color: 'var(--bs-secondary-color)', lineHeight: 1.55 }}>
                  React engineer &amp; UI designer focused on resilient software and clear visual hierarchy.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Clean Mission Bar */}
        <div
          className="mt-5 pt-4 cobalt-divider"
          style={{ borderTop: '1px solid rgba(255, 255, 255, 0.22)' }}
        >
          <div className="row align-items-center g-4">
            <div className="col-lg-5">
              <span className="section-kicker">Our Mission</span>
              <h4 className="cobalt-heading" style={{ fontWeight: 800, fontSize: '1.25rem', margin: 0 }}>
                Equipping African businesses with reliable digital tools built for commercial growth.
              </h4>
            </div>
            <div className="col-lg-7">
              <div className="row g-3">
                <div className="col-sm-4">
                  <strong style={{ display: 'block', fontSize: '0.94rem', color: '#FFFFFF', marginBottom: '2px' }}>
                    Innovation First
                  </strong>
                  <span className="cobalt-lead" style={{ fontSize: '0.84rem' }}>Modern React &amp; web standards</span>
                </div>
                <div className="col-sm-4">
                  <strong style={{ display: 'block', fontSize: '0.94rem', color: '#FFFFFF', marginBottom: '2px' }}>
                    Crafted Quality
                  </strong>
                  <span className="cobalt-lead" style={{ fontSize: '0.84rem' }}>Detail across code and UI</span>
                </div>
                <div className="col-sm-4">
                  <strong style={{ display: 'block', fontSize: '0.94rem', color: '#FFFFFF', marginBottom: '2px' }}>
                    Client Partnership
                  </strong>
                  <span className="cobalt-lead" style={{ fontSize: '0.84rem' }}>Transparent delivery at each step</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs