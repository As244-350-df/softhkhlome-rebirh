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
        {/* Open Section Header */}
        <div className="row g-3 align-items-end mb-5">
          <motion.div
            className="col-lg-7"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <span className="section-kicker">About Us</span>
            <h2 className="section-title mb-1">
              About <span className="sk-cobalt-sky">Softkhlome</span>
            </h2>
            <p className="cobalt-lead mb-0" style={{ fontSize: '0.96rem', maxWidth: '56ch' }}>
              A unified digital agency and technology company in Lilongwe, Malawi—combining web engineering, graphic design, and Softkhlome Academy.
            </p>
          </motion.div>
          <div className="col-lg-5 text-lg-end">
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>
              Lilongwe, Malawi
            </span>
          </div>
        </div>

        {/* Open Asymmetric Split directly on Cobalt (Zero Card Wrappers) */}
        <div className="row g-5 align-items-center">
          <motion.div
            className="col-lg-7"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <span className="sk-cobalt-sky d-block mb-2" style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Our Story
            </span>

            <h3 style={{ fontWeight: 800, fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)', marginBottom: '1rem', color: '#FFFFFF', lineHeight: 1.22 }}>
              Helping Malawian brands stand out online with engineering rigor.
            </h3>

            <p className="sk-cobalt-woven-muted mb-4" style={{ fontSize: '0.96rem', lineHeight: 1.72, maxWidth: '54ch' }}>
              Founded by <strong style={{ color: '#FFFFFF' }}>Brian Kamwera</strong>, Softkhlome builds fast web applications, conversion-focused websites, and crisp brand systems designed to compete globally.
            </p>

            {/* Architectural Color Specimen Grid */}
            <div className="mb-4" style={{ maxWidth: '460px' }}>
              <SpecimenGrid2x2 items={disciplineTiles} />
            </div>

            <div className="d-flex gap-3 flex-wrap pt-2">
              <Link to="/about" className="btn btn-accent">
                <span>Our Full Story</span>
                <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </Link>
              <Link to="/developer" className="btn btn-brand-outline-light">
                <span>Meet the Founder</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Borderless Portrait Cut + Hairline Caption */}
          <motion.div
            className="col-lg-5"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <figure className="mb-0">
              <div className="sk-art-frame mb-3" style={{ aspectRatio: '4 / 4.2', backgroundColor: '#001B73' }}>
                <img
                  loading="lazy"
                  src={developerImg}
                  alt="Brian Kamwera - Founder of Softkhlome"
                  referrerPolicy="no-referrer"
                  className="w-100 h-100"
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                />
              </div>
              <figcaption className="pt-2 sk-cobalt-hairline-top">
                <div className="d-flex align-items-baseline justify-content-between gap-2 flex-wrap">
                  <strong style={{ fontSize: '1.15rem', color: '#FFFFFF' }}>
                    Brian Kamwera
                  </strong>
                  <span style={{ fontSize: '0.82rem', color: '#7DD3FC', fontWeight: 700 }}>
                    Founder &amp; Lead Developer
                  </span>
                </div>
                <p className="sk-cobalt-woven-muted mb-0 mt-1" style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
                  React engineer &amp; UI designer focused on resilient software and clear visual hierarchy.
                </p>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Open Hairline Mission Bar */}
        <div className="mt-5 pt-4 sk-cobalt-hairline-top">
          <div className="row align-items-center g-4">
            <div className="col-lg-5">
              <span className="section-kicker">Our Mission</span>
              <h3 className="cobalt-heading" style={{ fontWeight: 800, fontSize: '1.25rem', margin: 0 }}>
                Equipping African businesses with reliable digital tools built for commercial growth.
              </h3>
            </div>
            <div className="col-lg-7">
              <div className="row g-0">
                <div className="col-sm-4 sk-cobalt-ruled-col py-2 px-sm-3">
                  <strong style={{ display: 'block', fontSize: '0.94rem', color: '#FFFFFF', marginBottom: '2px' }}>
                    Innovation First
                  </strong>
                  <span className="cobalt-lead" style={{ fontSize: '0.84rem' }}>Modern React &amp; web standards</span>
                </div>
                <div className="col-sm-4 sk-cobalt-ruled-col py-2 px-sm-3">
                  <strong style={{ display: 'block', fontSize: '0.94rem', color: '#FFFFFF', marginBottom: '2px' }}>
                    Crafted Quality
                  </strong>
                  <span className="cobalt-lead" style={{ fontSize: '0.84rem' }}>Detail across code and UI</span>
                </div>
                <div className="col-sm-4 sk-cobalt-ruled-col py-2 px-sm-3">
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