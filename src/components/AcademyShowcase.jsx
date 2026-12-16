import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ALL_COURSES, ACADEMY_CATEGORIES, getTotalLessonCount, getCoursesByCategory } from '../data/academy'
import { SplitDiscMatrix } from './GeometricMotif'

function AcademyShowcase() {
  const totalLessons = getTotalLessonCount()

  return (
    <section className="sk-cobalt-band py-5" id="academy">
      <div className="container py-4" style={{ maxWidth: '1120px' }}>
        {/* Open Header Spread */}
        <div className="row g-3 align-items-end mb-5">
          <motion.div
            className="col-lg-8"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <span className="section-kicker">Softkhlome Academy</span>
            <h2 className="section-title mb-2">
              Computer Skills &amp; Coding Training{' '}
              <span className="sk-cobalt-sky">by Softkhlome</span>
            </h2>
            <p className="cobalt-lead mb-0" style={{ fontSize: '0.98rem', maxWidth: '60ch' }}>
              Our integrated educational division equips learners across Malawi with bilingual English and Chichewa courses, browser coding labs, quizzes, and printable certificates.
            </p>
          </motion.div>
          <div className="col-lg-4 text-lg-end">
            <Link to="/learn" className="btn btn-accent">
              <span>Explore Softkhlome Academy</span>
              <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>

        {/* Open Two-Column Composition directly on the Rich Electric Cobalt Surface */}
        <div className="row g-5 align-items-start">
          {/* Left Open Statement + Live Metrics */}
          <div className="col-lg-5">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <span className="sk-cobalt-sky" style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Bilingual Learning Platform
              </span>
              <SplitDiscMatrix rows={2} cols={4} size={13} gap={5} variant="on-cobalt" />
            </div>

            <h3 style={{ fontWeight: 800, fontSize: '1.55rem', lineHeight: 1.25, marginBottom: '0.9rem', color: '#FFFFFF' }}>
              Practical Technical Training for Beginners to Advanced Builders
            </h3>

            <p className="sk-cobalt-woven-muted mb-4" style={{ fontSize: '0.94rem', lineHeight: 1.7 }}>
              Built and maintained by the Softkhlome engineering team, Softkhlome Academy teaches programming, web engineering, databases, Linux systems, and Microsoft Office skills in accessible English and Chichewa.
            </p>

            <div className="row g-3 pt-4 sk-cobalt-hairline-top">
              <div className="col-4">
                <span className="sk-display-light-num d-block" style={{ fontSize: '2.1rem', color: '#FFFFFF' }}>
                  {ALL_COURSES.length}
                </span>
                <span className="sk-cobalt-woven-muted" style={{ fontSize: '0.78rem' }}>Structured Courses</span>
              </div>
              <div className="col-4">
                <span className="sk-display-light-num d-block sk-cobalt-sky" style={{ fontSize: '2.1rem' }}>
                  {totalLessons.toLocaleString()}+
                </span>
                <span className="sk-cobalt-woven-muted" style={{ fontSize: '0.78rem' }}>Guided Lessons</span>
              </div>
              <div className="col-4">
                <span className="sk-display-light-num d-block" style={{ fontSize: '2.1rem', color: '#FFFFFF' }}>
                  EN / NY
                </span>
                <span className="sk-cobalt-woven-muted" style={{ fontSize: '0.78rem' }}>Dual Language</span>
              </div>
            </div>
          </div>

          {/* Right Open Track Index Rows on Cobalt */}
          <div className="col-lg-7">
            <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
              <h3 className="mb-0" style={{ fontSize: '1.15rem', fontWeight: 800, color: '#FFFFFF' }}>
                Five Core Learning Tracks
              </h3>
              <span className="tabular-nums sk-cobalt-sky" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                {ACADEMY_CATEGORIES.length} Tracks
              </span>
            </div>

            <div className="d-flex flex-column">
              {ACADEMY_CATEGORIES.map((cat) => {
                const count = getCoursesByCategory(cat.slug).length
                return (
                  <Link
                    key={cat.slug}
                    to={cat.route}
                    className="sk-cobalt-row d-flex align-items-center justify-content-between gap-3 text-decoration-none"
                    style={{ color: '#FFFFFF' }}
                  >
                    <div className="d-flex align-items-center gap-3" style={{ minWidth: 0 }}>
                      <i className={`bi ${cat.icon} flex-shrink-0`} style={{ color: '#7DD3FC', fontSize: '1.2rem' }} aria-hidden="true"></i>
                      <div className="sk-wrap-text" style={{ flex: '1 1 0%' }}>
                        <div className="sk-wrap-text" style={{ fontWeight: 700, fontSize: '0.98rem', color: '#FFFFFF', lineHeight: 1.35 }}>
                          {cat.displayTitle || cat.title}
                        </div>
                        <div className="sk-wrap-text" style={{ fontSize: '0.84rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.45 }}>
                          {cat.displayPathSummary || cat.learningPathSummary}
                        </div>
                      </div>
                    </div>

                    <div className="d-flex align-items-center gap-2 flex-shrink-0">
                      <span className="tabular-nums" style={{ fontSize: '0.8rem', fontWeight: 700, color: '#7DD3FC' }}>
                        {count} courses
                      </span>
                      <i className="bi bi-arrow-right" style={{ color: '#FFFFFF' }} aria-hidden="true"></i>
                    </div>
                  </Link>
                )
              })}
            </div>

            <div className="pt-3 mt-1 d-flex flex-wrap align-items-center justify-content-between gap-2">
              <span className="sk-cobalt-woven-muted" style={{ fontSize: '0.84rem' }}>
                Includes interactive code runners, quizzes, and course completion certificates.
              </span>
              <Link to="/learn/licensing" style={{ fontSize: '0.84rem', fontWeight: 700, color: '#7DD3FC' }}>
                Sources &amp; Licensing &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AcademyShowcase
