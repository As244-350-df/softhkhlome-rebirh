import React, { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import CourseCard from '../../components/academy/CourseCard'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import { SplitDiscMatrix } from '../../components/GeometricMotif'
import AcademyHeroArtwork from '../../components/academy/AcademyHeroArtwork'
import { useAcademy } from '../../context/academyContext'
import {
  ALL_COURSES,
  ACADEMY_CATEGORIES,
  DIFFICULTY_TIERS,
  searchAcademy,
  getTotalLessonCount,
  getCoursesByCategory,
  getCourseBySlug,
  getAllCourseLessons,
  localizeCategory,
  localizeCourse,
  localizeLesson
} from '../../data/academy'
import { getAcademyUi } from '../../data/academy/uiTranslations'

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.04 }
  }
}

const heroItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
  }
}

function LearnHome() {
  const { state, language, updateLearnerProfile, getEarnedCertificatesCount, setStudyContext } = useAcademy()
  const ui = getAcademyUi(language)

  useEffect(() => {
    setStudyContext({
      pageType: 'home',
      language,
      route: '/learn',
      courseTitle: 'Softkhlome Academy Catalog',
      introduction:
        language === 'en'
          ? '54 structured courses across 5 tracks (Programming, Web Development, Databases, Computer Science, and Workplace Digital Skills).'
          : 'Maphunziro 54 m’magulu 5 kuyambira pa oyamba mpaka ukadaulo.'
    })
  }, [language, setStudyContext])
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [showProfileForm, setShowProfileForm] = useState(false)
  const [profileForm, setProfileForm] = useState(state.learner)

  const filteredCourses = useMemo(
    () => searchAcademy({ query, category: selectedCategory, difficulty: selectedDifficulty }),
    [query, selectedCategory, selectedDifficulty]
  )

  const totalLessonsCount = useMemo(() => getTotalLessonCount(), [])
  const completedLessonsTotal = Object.values(state.completedLessons).reduce((s, arr) => s + arr.length, 0)
  const certsEarned = getEarnedCertificatesCount()

  const enrolledCourseObjects = useMemo(
    () => state.enrolledCourses.map((slug) => getCourseBySlug(slug)).filter(Boolean),
    [state.enrolledCourses]
  )

  const resumeItems = useMemo(() => {
    return enrolledCourseObjects
      .map((rawCourse) => {
        const locCourse = localizeCourse(rawCourse, language)
        const lessons = getAllCourseLessons(rawCourse)
        const completed = state.completedLessons[rawCourse.slug] || []
        const nextRaw = lessons.find((l) => !completed.includes(l.slug)) || lessons[0]
        const nextLoc = nextRaw ? localizeLesson(nextRaw, language, rawCourse) : null
        const percent = lessons.length > 0 ? Math.round((completed.length / lessons.length) * 100) : 0
        return {
          course: locCourse,
          nextLesson: nextLoc,
          completedCount: completed.length,
          totalLessons: lessons.length,
          percent
        }
      })
      .filter((item) => item.nextLesson)
      .slice(0, 3)
  }, [enrolledCourseObjects, language, state.completedLessons])

  const bookmarkedCourseObjects = useMemo(
    () => state.bookmarkedCourses.map((slug) => getCourseBySlug(slug)).filter(Boolean),
    [state.bookmarkedCourses]
  )

  const handleProfileSave = (e) => {
    e.preventDefault()
    updateLearnerProfile(profileForm)
    setShowProfileForm(false)
  }

  return (
    <>
      <Helmet>
        <title>Softkhlome Academy – Programming, Excel, Linux &amp; Computer Science (Chichewa / English)</title>
        <meta
          name="description"
          content="Phunzirani Programming (Python, JavaScript, TypeScript, C++, Java), Web Development (React, Node.js), SQL Databases, Linux, Expert Excel, ndi Computer Science mu Chichewa kapena English pa SoftKhlome Academy, Malawi."
        />
        <link rel="canonical" href="https://softkhlome.vercel.app/learn" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Softkhlome Academy – Bilingual Chichewa &amp; English Tech Platform" />
        <meta
          property="og:description"
          content={`${ALL_COURSES.length} complete courses from beginner to Senior/Expert mastery with live browser coding labs, quizzes and certificates.`}
        />
        <meta property="og:url" content="https://softkhlome.vercel.app/learn" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': 'https://softkhlome.vercel.app/learn#webpage',
                url: 'https://softkhlome.vercel.app/learn',
                name: 'Softkhlome Academy – Bilingual Chichewa & English Tech Platform',
                inLanguage: ['ny-MW', 'en-MW'],
                description:
                  'Complete Chichewa and English programming, web development, databases, Linux, Excel, and computer science learning platform in Malawi.'
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.vercel.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Learn (Academy)', item: 'https://softkhlome.vercel.app/learn' }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        <AcademyNavigator />

        {/* Artistic Kinetic Academy Hero Banner (Layered Aperture + Transparent Tech Vectors) */}
        <section className="sk-page-hero py-5 overflow-hidden">
          <div className="container py-lg-2" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
              <span className="section-kicker mb-0">{ui.heroKicker}</span>
              <LanguageSwitch />
            </div>

            <div className="row g-5 align-items-center">
              <div className="col-lg-7">
                <motion.div
                  variants={heroContainerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <motion.h1
                    variants={heroItemVariants}
                    className="section-title mb-3"
                  >
                    {ui.heroTitlePrefix}{' '}
                    <span className="highlight-white">{ui.heroTitleAccent}</span>
                  </motion.h1>

                  <motion.p variants={heroItemVariants} className="lead mb-4" style={{ maxWidth: '56ch' }}>
                    {language === 'en'
                      ? `${ALL_COURSES.length} complete courses and ${totalLessonsCount}+ lessons ${ui.heroSubtitleSuffix}`
                      : `Maphunziro ${ALL_COURSES.length} okwanira ndi maphunziro ang’onoang’ono ${totalLessonsCount}+ ${ui.heroSubtitleSuffix}`}
                  </motion.p>

                  <motion.div variants={heroItemVariants} className="d-flex flex-wrap gap-3 mb-4">
                    <a href="#course-catalog" className="btn btn-accent">
                      <span>{ui.browseCoursesCta}</span>
                      <i className="bi bi-arrow-down-right"></i>
                    </a>
                    <Link to="/learn/programming" className="btn btn-brand-outline-light">
                      <i className="bi bi-code-slash"></i>
                      <span>{ui.startCodingCta}</span>
                    </Link>
                    <Link to="/learn/computer-literacy" className="btn btn-brand-outline-light">
                      <i className="bi bi-laptop"></i>
                      <span>{ui.officeSkillsCta}</span>
                    </Link>
                  </motion.div>

                  <motion.div
                    variants={heroItemVariants}
                    className="hero-meta-strip d-flex flex-wrap gap-4 tabular-nums pt-3 sk-cobalt-hairline-top"
                    style={{ fontSize: '0.88rem', fontWeight: 600 }}
                  >
                    <span><i className="bi bi-collection-play me-1"></i> {ALL_COURSES.length} Full Courses</span>
                    <span><i className="bi bi-journal-code me-1"></i> {totalLessonsCount}+ Bilingual Lessons</span>
                    <span><i className="bi bi-terminal me-1"></i> Interactive Code Labs</span>
                  </motion.div>
                </motion.div>
              </div>

              <div className="col-lg-5">
                <AcademyHeroArtwork />
              </div>
            </div>
          </div>
        </section>

        {/* Open Learner Dashboard Ribbon */}
        <section className="py-4 sk-hairline-bottom" style={{ backgroundColor: 'var(--bs-secondary-bg)' }}>
          <div className="container py-1" style={{ maxWidth: '1160px' }}>
            <div className="row g-4 align-items-center">
              <div className="col-lg-7 d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--bs-link-color)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                    {ui.dashboardLabel}
                  </div>
                  <h2 className="mb-0" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                    {state.learner.name ? `${ui.welcomeLearner}, ${state.learner.name}` : ui.dashboardTitleDefault}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setShowProfileForm((prev) => !prev)}
                  className="btn btn-brand-outline btn-sm py-1 px-3"
                  style={{ minHeight: '36px', fontSize: '0.82rem' }}
                >
                  <i className="bi bi-person-gear"></i>
                  <span>{state.learner.name ? ui.editProfile : ui.setName}</span>
                </button>
              </div>

              <div className="col-lg-5 sk-ruled-col" style={{ paddingTop: '0.5rem', paddingBottom: '0.5rem' }}>
                <div className="row g-2 text-center">
                  <div className="col-4">
                    <div className="sk-editorial-index" style={{ fontSize: '1.65rem' }}>
                      {state.enrolledCourses.length}
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--bs-secondary-color)' }}>{ui.enrolledStat}</div>
                  </div>
                  <div className="col-4">
                    <div className="sk-editorial-index" style={{ fontSize: '1.65rem', color: 'var(--brand-accent)' }}>
                      {completedLessonsTotal}
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--bs-secondary-color)' }}>{ui.completedStat}</div>
                  </div>
                  <div className="col-4">
                    <div className="sk-editorial-index" style={{ fontSize: '1.65rem' }}>
                      {certsEarned}
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--bs-secondary-color)' }}>{ui.certsStat}</div>
                  </div>
                </div>
              </div>
            </div>

            {showProfileForm && (
              <form
                onSubmit={handleProfileSave}
                className="mt-3 pt-3 sk-hairline-top row g-2 align-items-end"
              >
                <div className="col-md-4">
                  <label htmlFor="learner-name" className="form-label">
                    {language === 'en' ? 'Full Name (for Certificate)' : 'Dzina Lanu Lonse (pa Certificate)'}
                  </label>
                  <input
                    id="learner-name"
                    type="text"
                    className="form-control"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g. Kondwani Phiri"
                  />
                </div>
                <div className="col-md-3">
                  <label htmlFor="learner-loc" className="form-label">
                    {language === 'en' ? 'City / District' : 'Mzinda / Boma'}
                  </label>
                  <input
                    id="learner-loc"
                    type="text"
                    className="form-control"
                    value={profileForm.location}
                    onChange={(e) => setProfileForm((p) => ({ ...p, location: e.target.value }))}
                    placeholder="Lilongwe, Malawi"
                  />
                </div>
                <div className="col-md-3">
                  <label htmlFor="learner-email" className="form-label">Email (Optional)</label>
                  <input
                    id="learner-email"
                    type="email"
                    className="form-control"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="name@example.com"
                  />
                </div>
                <div className="col-md-2 d-flex gap-2">
                  <button type="submit" className="btn btn-brand-primary w-100">
                    {language === 'en' ? 'Save' : 'Sungani'}
                  </button>
                </div>
              </form>
            )}

            {(resumeItems.length > 0 || bookmarkedCourseObjects.length > 0 || state.learningHistory.length > 0) && (
              <div className="row g-3 mt-3 pt-3 sk-hairline-top">
                {resumeItems.length > 0 && (
                  <div className="col-12">
                    <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--bs-secondary-color)', letterSpacing: '0.06em' }} className="mb-2">
                      {ui.resumeNextBtn.toUpperCase()}
                    </div>
                    <div className="row g-3">
                      {resumeItems.map(({ course, nextLesson, completedCount, totalLessons, percent }) => (
                        <div key={course.slug} className="col-md-4">
                          <Link
                            to={`/learn/${course.slug}/${nextLesson.slug}`}
                            className="py-2 d-block text-decoration-none h-100 sk-hairline-bottom"
                          >
                            <div className="d-flex justify-content-between align-items-center mb-1">
                              <span style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                                {course.title}
                              </span>
                              <span className="tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                                {percent}% ({completedCount}/{totalLessons})
                              </span>
                            </div>
                            <div className="text-truncate mb-2" style={{ fontSize: '0.8rem', color: 'var(--bs-secondary-color)' }}>
                              <i className="bi bi-play-circle-fill text-accent me-1"></i>
                              {nextLesson.title}
                            </div>
                            <div style={{ height: '4px', borderRadius: '3px', backgroundColor: 'var(--bs-border-color)', overflow: 'hidden' }}>
                              <div
                                style={{
                                  width: `${percent}%`,
                                  height: '100%',
                                  backgroundColor: percent === 100 ? 'var(--brand-accent)' : 'var(--bs-primary)'
                                }}
                              />
                            </div>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {state.learningHistory.length > 0 && (
                  <div className="col-lg-6">
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-secondary-color)' }} className="mb-2">
                      {ui.recentHistory}
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                      {state.learningHistory.slice(0, 4).map((item) => (
                        <Link
                          key={item.id}
                          to={item.route}
                          className="btn btn-brand-outline btn-sm py-1 px-2"
                          style={{ fontSize: '0.78rem', minHeight: '32px' }}
                        >
                          <i className="bi bi-clock-history"></i>
                          <span>{item.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {bookmarkedCourseObjects.length > 0 && (
                  <div className="col-lg-6">
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-secondary-color)' }} className="mb-2">
                      {ui.savedCourses}
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                      {bookmarkedCourseObjects.slice(0, 4).map((c) => {
                        const locC = localizeCourse(c, language)
                        return (
                          <Link
                            key={c.slug}
                            to={`/learn/${c.slug}`}
                            className="btn btn-brand-outline btn-sm py-1 px-2"
                            style={{ fontSize: '0.78rem', minHeight: '32px' }}
                          >
                            <i className="bi bi-bookmark-fill text-accent"></i>
                            <span>{locC.title}</span>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 5 Learning Tracks as Expressive Editorial Directory */}
        <section className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
          <div className="container py-3" style={{ maxWidth: '1160px' }}>
            <div className="row g-4 align-items-end pb-4 mb-2">
              <div className="col-lg-7">
                <span className="section-kicker">{ui.categoriesKicker}</span>
                <h2 className="section-title mb-0" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)' }}>
                  {ui.categoriesHeading}
                </h2>
              </div>
              <div className="col-lg-5">
                <p className="mb-0" style={{ color: 'var(--bs-secondary-color)' }}>
                  {ui.categoriesDesc}
                </p>
              </div>
            </div>

            <div className="row g-4">
              {ACADEMY_CATEGORIES.map((rawCat, idx) => {
                const cat = localizeCategory(rawCat, language)
                const count = getCoursesByCategory(cat.slug).length
                return (
                  <motion.div
                    key={cat.slug}
                    className="col-md-6 col-lg-4 min-w-0"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to={cat.route}
                      className="sk-track-card-link text-decoration-none d-flex flex-column justify-content-between pt-3 pb-4 h-100"
                      style={{
                        borderTop: '2px solid var(--bs-primary)',
                        borderBottom: '1px solid var(--bs-border-color)'
                      }}
                    >
                      <div>
                        <div className="d-flex align-items-center justify-content-between mb-3">
                          <i className={`bi ${rawCat.icon}`} style={{ fontSize: '1.35rem', color: 'var(--bs-link-color)' }} aria-hidden="true"></i>
                          <span className="tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                            {count} Courses
                          </span>
                        </div>
                        <h3 className="sk-track-card-title sk-wrap-text mb-1" style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                          {language === 'en' ? cat.displayTitle : cat.chichewaTitle}
                        </h3>
                        <p className="sk-wrap-text mb-2" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--bs-link-color)', lineHeight: 1.45 }}>
                          {cat.title}
                        </p>
                        <p className="mb-3" style={{ fontSize: '0.9rem', color: 'var(--bs-secondary-color)', lineHeight: 1.6 }}>
                          {language === 'en' ? cat.displayDescription : cat.description}
                        </p>
                      </div>

                      <div className="d-inline-flex align-items-center gap-2 pt-2 sk-hairline-top" style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                        <span>{ui.enterTrack}</span>
                        <i className="bi bi-arrow-right"></i>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}

              {/* Source & Licensing Registry Entry */}
              <motion.div
                className="col-md-6 col-lg-4 min-w-0"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  to="/learn/licensing"
                  className="sk-track-card-link text-decoration-none d-flex flex-column justify-content-between pt-3 pb-4 h-100"
                  style={{
                    borderTop: '2px solid var(--brand-accent)',
                    borderBottom: '1px solid var(--bs-border-color)'
                  }}
                >
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <i className="bi bi-journal-check" style={{ fontSize: '1.35rem', color: 'var(--brand-accent)' }} aria-hidden="true"></i>
                      <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--bs-secondary-color)' }}>
                        Registry
                      </span>
                    </div>
                    <h3 className="sk-track-card-title sk-wrap-text mb-2" style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                      {ui.licensingTitle}
                    </h3>
                    <p className="mb-3" style={{ fontSize: '0.9rem', color: 'var(--bs-secondary-color)', lineHeight: 1.6 }}>
                      {ui.licensingDesc}
                    </p>
                  </div>

                  <div className="d-inline-flex align-items-center gap-2 pt-2 sk-hairline-top" style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                    <span>{ui.openRegistry}</span>
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Full-Bleed Electric Cobalt Mastery Spread (No Card Shells) */}
        <section className="py-5 sk-cobalt-band">
          <div className="container py-3" style={{ maxWidth: '1160px' }}>
            <div className="row g-5 align-items-start">
              <div className="col-lg-5">
                <div className="mb-4">
                  <SplitDiscMatrix rows={3} cols={6} size={22} gap={11} variant="on-cobalt" />
                </div>

                <span className="section-kicker">Softkhlome Academy</span>
                <h2
                  className="section-title mb-3"
                  style={{ fontSize: 'clamp(1.75rem, 2.9vw, 2.4rem)', lineHeight: 1.12 }}
                >
                  {language === 'en' ? 'BEGINNER TO SENIOR MASTERY' : 'KUYAMBIRA PACHIYAMBI MPAKA UKADAULO'}
                </h2>
                <p
                  className="mb-4"
                  style={{ fontSize: '0.95rem', color: '#7DD3FC', fontWeight: 600 }}
                >
                  {language === 'en'
                    ? 'Live Browser Sandboxes · Interactive Flow Diagrams · Certificates'
                    : 'Ma Code Labs · Zithunzi Zomvetsera · Ziphaso'}
                </p>

                <div className="row g-0 pt-3 mb-4 sk-cobalt-hairline-top">
                  <div className="col-4 sk-cobalt-ruled-col" style={{ paddingLeft: 0 }}>
                    <span className="sk-display-light-num d-block" style={{ fontSize: '2rem', color: '#FFFFFF' }}>
                      {ALL_COURSES.length}
                    </span>
                    <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.82)' }}>Full Courses</span>
                  </div>
                  <div className="col-4 sk-cobalt-ruled-col">
                    <span className="sk-display-light-num d-block" style={{ fontSize: '2rem', color: '#7DD3FC' }}>
                      60+
                    </span>
                    <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.82)' }}>Units / Course</span>
                  </div>
                  <div className="col-4 sk-cobalt-ruled-col">
                    <span className="sk-display-light-num d-block" style={{ fontSize: '2rem', color: '#FFFFFF' }}>
                      {totalLessonsCount.toLocaleString()}
                    </span>
                    <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.82)' }}>Live Lessons</span>
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-2">
                  <a href="#course-catalog" className="btn btn-accent">
                    <span>{language === 'en' ? 'Browse All Courses' : 'Onani Maphunziro Onse'}</span>
                    <i className="bi bi-arrow-down-short"></i>
                  </a>
                  <Link to="/learn/python" className="btn btn-brand-outline-light">
                    <span>Python</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Open Hairline Curriculum Directory + Experience Level Selector */}
              <div className="col-lg-7">
                <div className="mb-5">
                  <h3 className="mb-3" style={{ fontSize: '1.18rem', fontWeight: 800, color: '#FFFFFF' }}>
                    {language === 'en' ? 'CURRICULUM DIRECTORY' : 'MAGAWO A MAPHUNZIRO'}
                  </h3>

                  <div className="row gx-3 gy-1">
                    {ACADEMY_CATEGORIES.map((rawCat) => {
                      const locCat = localizeCategory(rawCat, language)
                      return (
                        <div key={rawCat.slug} className="col-sm-6 min-w-0">
                          <Link
                            to={rawCat.route}
                            className="sk-cobalt-row d-flex align-items-start justify-content-between gap-2 text-decoration-none h-100"
                            style={{ color: '#FFFFFF', fontSize: '0.88rem', fontWeight: 600 }}
                          >
                            <span className="sk-wrap-text pe-1 d-flex align-items-start gap-2" style={{ flex: '1 1 0%', lineHeight: 1.42 }}>
                              <i className={`bi ${rawCat.icon} flex-shrink-0`} style={{ color: '#7DD3FC', marginTop: '2px' }} aria-hidden="true"></i>
                              <span>{language === 'en' ? locCat.displayTitle : locCat.title}</span>
                            </span>
                            <i className="bi bi-arrow-right flex-shrink-0" style={{ color: '#7DD3FC', marginTop: '2px' }}></i>
                          </Link>
                        </div>
                      )
                    })}
                    <div className="col-sm-6 min-w-0">
                      <Link
                        to="/learn/licensing"
                        className="sk-cobalt-row d-flex align-items-start justify-content-between gap-2 text-decoration-none h-100"
                        style={{ color: '#FFFFFF', fontSize: '0.88rem', fontWeight: 600 }}
                      >
                        <span className="sk-wrap-text pe-1 d-flex align-items-start gap-2" style={{ flex: '1 1 0%', lineHeight: 1.42 }}>
                          <i className="bi bi-journal-check flex-shrink-0" style={{ color: '#7DD3FC', marginTop: '2px' }} aria-hidden="true"></i>
                          <span>{ui.licensingTitle}</span>
                        </span>
                        <i className="bi bi-arrow-right flex-shrink-0" style={{ color: '#7DD3FC', marginTop: '2px' }}></i>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="pt-4 sk-cobalt-hairline-top">
                  <h3 className="mb-1" style={{ fontSize: '1.15rem', fontWeight: 800, color: '#FFFFFF' }}>
                    {language === 'en' ? 'FILTER BY EXPERIENCE LEVEL' : 'SANKHANI MSINKHU'}
                  </h3>
                  <p className="mb-3" style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.82)' }}>
                    {language === 'en'
                      ? 'Select any stage below to jump directly to matching courses in the catalog.'
                      : 'Dinani gawo liri lonse kuti muwone maphunziro oyenerera m’munsimu.'}
                  </p>

                  <div className="d-flex flex-wrap align-items-center gap-3">
                    {DIFFICULTY_TIERS.map((tier, idx) => {
                      const tones = [
                        { bg: '#93B4FF', fg: '#060913' },
                        { bg: '#FFFFFF', fg: '#004CF6' },
                        { bg: '#7DD3FC', fg: '#060913' },
                        { bg: '#021B6B', fg: '#FFFFFF' }
                      ][idx % 4]
                      const isSelected = selectedDifficulty === tier.id
                      return (
                        <a
                          key={tier.id}
                          href="#course-catalog"
                          onClick={() => setSelectedDifficulty(tier.id)}
                          className="d-flex align-items-center gap-2 text-decoration-none"
                          style={{ color: '#FFFFFF' }}
                        >
                          <span
                            className="sk-token-circle"
                            style={{
                              width: '44px',
                              height: '44px',
                              fontSize: '0.92rem',
                              backgroundColor: tones.bg,
                              color: tones.fg,
                              border: isSelected ? '2px solid var(--brand-accent)' : '2px solid rgba(255,255,255,0.28)'
                            }}
                          >
                            {tier.id.charAt(0)}
                          </span>
                          <span style={{ fontSize: '0.86rem', fontWeight: 700 }}>{tier.id}</span>
                        </a>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full Searchable Course Catalog */}
        <section id="course-catalog" className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
          <div className="container py-2" style={{ maxWidth: '1160px' }}>
            <div className="row g-3 align-items-end pb-4 mb-4 sk-hairline-bottom">
              <div className="col-lg-6">
                <span className="section-kicker-orange">{ui.catalogKicker}</span>
                <h2 className="section-title mb-1" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
                  {ui.catalogHeading} ({filteredCourses.length})
                </h2>
              </div>
              <div className="col-lg-6">
                <div className="input-group">
                  <span
                    className="input-group-text"
                    style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-strong)', color: 'var(--bs-secondary-color)' }}
                  >
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    type="search"
                    className="form-control"
                    placeholder={ui.searchPlaceholder}
                    aria-label="Search courses"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Category & Difficulty Segmented Filter Bar */}
            <div className="d-flex flex-column flex-lg-row justify-content-between align-items-stretch align-items-lg-center gap-3 mb-4">
              <div className="segmented-control" role="tablist" aria-label="Filter by category">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`segmented-tab ${selectedCategory === 'all' ? 'active' : ''}`.trim()}
                >
                  {ui.allCoursesTab} ({ALL_COURSES.length})
                </button>
                {ACADEMY_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`segmented-tab ${selectedCategory === cat.slug ? 'active' : ''}`.trim()}
                  >
                    {cat.title.split(' ')[0]}
                  </button>
                ))}
              </div>

              <div className="segmented-control" role="tablist" aria-label="Filter by difficulty">
                <button
                  type="button"
                  onClick={() => setSelectedDifficulty('all')}
                  className={`segmented-tab ${selectedDifficulty === 'all' ? 'active' : ''}`.trim()}
                >
                  {ui.allLevelsTab}
                </button>
                {DIFFICULTY_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedDifficulty(tier.id)}
                    className={`segmented-tab ${selectedDifficulty === tier.id ? 'active' : ''}`.trim()}
                  >
                    {tier.id}
                  </button>
                ))}
              </div>
            </div>

            {filteredCourses.length === 0 ? (
              <div className="sk-lesson-section-accent text-center">
                <i className="bi bi-search fs-2 mb-2 d-block" style={{ color: 'var(--bs-secondary-color)' }}></i>
                <h3 style={{ fontWeight: 800 }}>
                  {language === 'en' ? 'No courses match your search' : 'Palibe maphunziro apezeka ndi mawu amenewo'}
                </h3>
                <p style={{ color: 'var(--bs-secondary-color)' }}>
                  {language === 'en'
                    ? 'Try clearing filters or searching terms like "TypeScript", "Excel", "Linux", or "SQL".'
                    : 'Yesani kuchotsa fyuluta kapena kusaka mawu ena monga "TypeScript", "Excel", kapena "Linux".'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setSelectedCategory('all')
                    setSelectedDifficulty('all')
                  }}
                  className="btn btn-brand-primary"
                >
                  {language === 'en' ? 'Show All Courses' : 'Onetsani Maphunziro Onse'}
                </button>
              </div>
            ) : (
              <div className="row g-4">
                {filteredCourses.map((course) => (
                  <div key={course.slug} className="col-md-6 col-lg-4">
                    <CourseCard course={course} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default LearnHome
