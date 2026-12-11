import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyBreadcrumbs from '../../components/academy/AcademyBreadcrumbs'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import CourseCard from '../../components/academy/CourseCard'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import { SplitDiscMatrix } from '../../components/GeometricMotif'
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
import heroImage from '../../assets/images/academy_hero_malawi_1796193950448.jpg'

function LearnHome() {
  const { state, language, updateLearnerProfile, getEarnedCertificatesCount } = useAcademy()
  const ui = getAcademyUi(language)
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
        <link rel="canonical" href="https://softkhlome.web.app/learn" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Softkhlome Academy – Bilingual Chichewa &amp; English Tech Platform" />
        <meta
          property="og:description"
          content="54+ complete courses from beginner to Senior/Expert mastery with live browser coding labs, quizzes and certificates (coming soon)."
        />
        <meta property="og:url" content="https://softkhlome.web.app/learn" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': 'https://softkhlome.web.app/learn#webpage',
                url: 'https://softkhlome.web.app/learn',
                name: 'Softkhlome Academy – Bilingual Chichewa & English Tech Platform',
                inLanguage: ['ny-MW', 'en-MW'],
                description:
                  'Complete Chichewa and English programming, web development, databases, Linux, Excel, and computer science learning platform in Malawi.'
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.web.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Learn (Academy)', item: 'https://softkhlome.web.app/learn' }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bg-canvas)' }}>
        <AcademyNavigator />

        {/* Hero Banner (.sk-page-hero: #004CF6 Light / #060913 + radial cobalt Dark) */}
        <section className="sk-page-hero py-5">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2">
              <AcademyBreadcrumbs
                items={[
                  { label: 'Home', to: '/' },
                  { label: ui.brandAcademy }
                ]}
              />
              <LanguageSwitch />
            </div>

            <div className="row g-4 align-items-center">
              <div className="col-lg-7">
                <span className="section-kicker">{ui.heroKicker}</span>
                <h1 className="section-title mb-3">
                  {ui.heroTitlePrefix}{' '}
                  <span className="highlight-white">{ui.heroTitleAccent}</span>
                </h1>
                <p className="lead mb-4" style={{ maxWidth: '58ch' }}>
                  {language === 'en'
                    ? `${ALL_COURSES.length} complete courses and ${totalLessonsCount}+ lessons ${ui.heroSubtitleSuffix}`
                    : `Maphunziro ${ALL_COURSES.length} okwanira ndi maphunziro ang’onoang’ono ${totalLessonsCount}+ ${ui.heroSubtitleSuffix}`}
                </p>

                <div className="d-flex flex-wrap gap-3 mb-4">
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
                </div>

                <div className="hero-meta-strip d-flex flex-wrap gap-4 tabular-nums" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                  <span><i className="bi bi-collection-play me-1"></i> {ALL_COURSES.length} Full Courses</span>
                  <span><i className="bi bi-journal-code me-1"></i> {totalLessonsCount}+ Bilingual Lessons</span>
                  <span><i className="bi bi-terminal me-1"></i> Interactive Code Labs</span>
                </div>
              </div>

              <div className="col-lg-5">
                <div
                  className="rounded-4 overflow-hidden"
                  style={{
                    border: '1px solid rgba(255, 255, 255, 0.22)',
                    boxShadow: 'var(--shadow-lg)'
                  }}
                >
                  <img
                    src={heroImage}
                    alt="Malawian students practicing software engineering and computer science in Lilongwe"
                    className="img-fluid w-100"
                    style={{ objectFit: 'cover', maxHeight: '320px' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Learner Dashboard Strip */}
        <section className="py-4 sk-cobalt-surface-band">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="sk-split-card overflow-hidden">
              <div className="row g-0 align-items-stretch">
                <div className="col-lg-7 p-4 d-flex flex-wrap align-items-center justify-content-between gap-3" style={{ backgroundColor: 'var(--bg-surface-elevated)' }}>
                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--bs-link-color)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      {ui.dashboardLabel}
                    </div>
                    <h2 className="mb-0" style={{ fontSize: '1.18rem', fontWeight: 800 }}>
                      {state.learner.name ? `${ui.welcomeLearner}, ${state.learner.name}` : ui.dashboardTitleDefault}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowProfileForm((prev) => !prev)}
                    className="btn btn-primary btn-sm py-1 px-3"
                    style={{ minHeight: '36px', fontSize: '0.82rem' }}
                  >
                    <i className="bi bi-person-gear"></i>
                    <span>{state.learner.name ? ui.editProfile : ui.setName}</span>
                  </button>
                </div>

                <div className="col-lg-5 sk-cobalt-woven p-3 p-lg-4 d-flex align-items-center">
                  <div className="row g-2 w-100 text-center">
                    <div className="col-4">
                      <div className="p-2 rounded-3" style={{ backgroundColor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.18)' }}>
                        <div className="tabular-nums" style={{ fontWeight: 800, fontSize: '1.2rem', color: '#FFFFFF' }}>
                          {state.enrolledCourses.length}
                        </div>
                        <div style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.86)' }}>{ui.enrolledStat}</div>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="p-2 rounded-3" style={{ backgroundColor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.18)' }}>
                        <div className="tabular-nums sk-cobalt-sky" style={{ fontWeight: 800, fontSize: '1.2rem' }}>
                          {completedLessonsTotal}
                        </div>
                        <div style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.86)' }}>{ui.completedStat}</div>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="p-2 rounded-3" style={{ backgroundColor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.18)' }}>
                        <div className="tabular-nums" style={{ fontWeight: 800, fontSize: '1.2rem', color: '#FFFFFF' }}>
                          {certsEarned}
                        </div>
                        <div style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.86)' }}>{ui.certsStat}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {showProfileForm && (
              <form
                onSubmit={handleProfileSave}
                className="mt-3 p-3 rounded-3 row g-2 align-items-end"
                style={{ backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)' }}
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
              <div className="row g-3 mt-2 pt-3 hairline-divider">
                {resumeItems.length > 0 && (
                  <div className="col-12">
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-subtle)' }} className="mb-2">
                      {ui.resumeNextBtn.toUpperCase()}
                    </div>
                    <div className="row g-2">
                      {resumeItems.map(({ course, nextLesson, completedCount, totalLessons, percent }) => (
                        <div key={course.slug} className="col-md-4">
                          <Link
                            to={`/learn/${course.slug}/${nextLesson.slug}`}
                            className="p-3 rounded-3 d-block text-decoration-none h-100"
                            style={{
                              backgroundColor: 'var(--bg-surface-soft)',
                              border: '1px solid var(--border-subtle)'
                            }}
                          >
                            <div className="d-flex justify-content-between align-items-center mb-1">
                              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-main)' }}>
                                {course.title}
                              </span>
                              <span className="tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                                {percent}% ({completedCount}/{totalLessons})
                              </span>
                            </div>
                            <div className="text-truncate mb-2" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                              <i className="bi bi-play-circle-fill text-accent me-1"></i>
                              {nextLesson.title}
                            </div>
                            <div style={{ height: '4px', borderRadius: '3px', backgroundColor: 'var(--bg-surface)', overflow: 'hidden' }}>
                              <div
                                style={{
                                  width: `${percent}%`,
                                  height: '100%',
                                  backgroundColor: percent === 100 ? 'var(--color-accent)' : 'var(--color-primary)'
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
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-subtle)' }} className="mb-2">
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
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-subtle)' }} className="mb-2">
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

        {/* 5 Learning Track Categories */}
        <section className="py-5">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="mb-4">
              <span className="section-kicker">{ui.categoriesKicker}</span>
              <h2 className="section-title mb-2" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
                {ui.categoriesHeading}
              </h2>
              <p className="mb-0" style={{ color: 'var(--text-muted)', maxWidth: '64ch' }}>
                {ui.categoriesDesc}
              </p>
            </div>

            <div className="row g-3">
              {ACADEMY_CATEGORIES.map((rawCat, idx) => {
                const cat = localizeCategory(rawCat, language)
                const count = getCoursesByCategory(cat.slug).length
                return (
                  <div key={cat.slug} className="col-md-6 col-lg-4">
                    <Link to={cat.route} className="text-decoration-none">
                      <article className="card overflow-hidden h-100 d-flex flex-column justify-content-between">
                        <div>
                          <div className="sk-cobalt-woven px-4 py-2 d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center gap-2">
                              <i className={`bi ${cat.icon}`} style={{ color: '#7DD3FC', fontSize: '1.05rem' }}></i>
                              <span className="tabular-nums" style={{ fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.08em' }}>
                                TRACK 0{idx + 1}
                              </span>
                            </div>
                            <span className="tabular-nums sk-cobalt-sky" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                              {count} Courses
                            </span>
                          </div>

                          <div className="p-4">
                            <h3 className="mb-1" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
                              {language === 'en' ? cat.displayTitle : cat.chichewaTitle}
                            </h3>
                            <p className="mb-2" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--bs-link-color)' }}>
                              {cat.title}
                            </p>
                            <p className="mb-0" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                              {language === 'en' ? cat.displayDescription : cat.description}
                            </p>
                          </div>
                        </div>

                        <div className="px-4 py-3 hairline-divider d-flex align-items-center justify-content-between" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                          <span>{ui.enterTrack}</span>
                          <i className="bi bi-arrow-right"></i>
                        </div>
                      </article>
                    </Link>
                  </div>
                )
              })}

              {/* Source & Licensing Registry Card */}
              <div className="col-md-6 col-lg-4">
                <Link to="/learn/licensing" className="text-decoration-none">
                  <article className="card overflow-hidden h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div className="sk-cobalt-woven px-4 py-2 d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center gap-2">
                          <i className="bi bi-file-earmark-check" style={{ color: '#7DD3FC', fontSize: '1.05rem' }}></i>
                          <span style={{ fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.08em' }}>
                            REGISTRY
                          </span>
                        </div>
                        <span className="sk-cobalt-sky" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                          Compliance &amp; Citations
                        </span>
                      </div>

                      <div className="p-4">
                        <h3 className="mb-1" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
                          {ui.licensingTitle}
                        </h3>
                        <p className="mb-0" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                          {ui.licensingDesc}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-3 hairline-divider d-flex align-items-center justify-content-between" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                      <span>{ui.openRegistry}</span>
                      <i className="bi bi-arrow-right"></i>
                    </div>
                  </article>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Balanced Woven Cobalt + White Editorial Mastery Showcase */}
        <section className="py-5 sk-cobalt-surface-band">
          <div className="container py-2" style={{ maxWidth: '1160px' }}>
            <div className="row g-4 align-items-stretch">
              {/* Left Tall Woven Cobalt Showcase Poster */}
              <div className="col-lg-5">
                <div
                  className="sk-cobalt-woven h-100 p-4 p-md-5 d-flex flex-column justify-content-between"
                  style={{ borderRadius: '18px', boxShadow: 'var(--shadow-lg)' }}
                >
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        Softkhlome Academy
                      </span>
                      <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 600, color: '#7DD3FC' }}>
                        EN / NY
                      </span>
                    </div>

                    <h2
                      className="mb-1"
                      style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.3rem)', fontWeight: 800, lineHeight: 1.1, color: '#FFFFFF' }}
                    >
                      {language === 'en' ? 'BEGINNER TO SENIOR MASTERY' : 'KUYAMBIRA PACHIYAMBI MPAKA UKADAULO'}
                    </h2>
                    <p
                      className="mb-3"
                      style={{ fontSize: '0.88rem', fontWeight: 600, color: '#7DD3FC', letterSpacing: '0.03em' }}
                    >
                      {language === 'en'
                        ? 'Live Browser Sandboxes · Flow Diagrams · Certificates'
                        : 'Ma Code Labs · Zithunzi Zomvetsera · Ziphaso'}
                    </p>

                    <hr style={{ borderColor: 'rgba(255,255,255,0.26)', opacity: 1, margin: '0 0 1.5rem' }} />

                    <div className="mb-4">
                      <SplitDiscMatrix rows={3} cols={6} size={22} gap={11} variant="on-cobalt" />
                    </div>
                  </div>

                  <div>
                    <div className="row g-2 text-start mb-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.22)' }}>
                      <div className="col-4">
                        <span className="sk-display-light-num d-block" style={{ fontSize: '1.85rem', color: '#FFFFFF' }}>
                          {ALL_COURSES.length}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.82)' }}>Full Courses</span>
                      </div>
                      <div className="col-4">
                        <span className="sk-display-light-num d-block" style={{ fontSize: '1.85rem', color: '#7DD3FC' }}>
                          60+
                        </span>
                        <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.82)' }}>Units / Course</span>
                      </div>
                      <div className="col-4">
                        <span className="sk-display-light-num d-block" style={{ fontSize: '1.85rem', color: '#FFFFFF' }}>
                          {totalLessonsCount.toLocaleString()}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.82)' }}>Live Lessons</span>
                      </div>
                    </div>

                    <div className="d-flex flex-wrap gap-2">
                      <a href="#course-catalog" className="btn btn-accent flex-grow-1">
                        <span>{language === 'en' ? 'Browse All Courses' : 'Onani Maphunziro Onse'}</span>
                        <i className="bi bi-arrow-down-short"></i>
                      </a>
                      <Link to="/learn/python" className="btn btn-brand-outline-light">
                        <span>Python</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Two Balanced Blue/White Split Cards */}
              <div className="col-lg-7 d-flex flex-column gap-4">
                {/* Top Card: White Title Strip + Woven Cobalt 2-Column Track Directory */}
                <div className="sk-split-card">
                  <div
                    className="px-4 py-3 d-flex align-items-center justify-content-between gap-2 flex-wrap"
                    style={{ backgroundColor: 'var(--bs-body-bg)', borderBottom: '1px solid var(--bs-border-color)' }}
                  >
                    <h3 className="mb-0" style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                      {language === 'en' ? 'CURRICULUM ' : 'MAGAWO '}
                      <span className="text-primary-blue">{language === 'en' ? 'DIRECTORY' : 'A MAPHUNZIRO'}</span>
                    </h3>
                    <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--bs-secondary-color)' }}>
                      5 Tracks · 1 Registry
                    </span>
                  </div>

                  <div className="sk-cobalt-woven p-4">
                    <div className="row g-2 tabular-nums">
                      {ACADEMY_CATEGORIES.map((rawCat, idx) => {
                        const locCat = localizeCategory(rawCat, language)
                        return (
                          <div key={rawCat.slug} className="col-sm-6">
                            <Link
                              to={rawCat.route}
                              className="d-flex align-items-center justify-content-between py-2 text-decoration-none"
                              style={{
                                borderBottom: '1px solid rgba(255,255,255,0.16)',
                                color: '#FFFFFF',
                                fontSize: '0.86rem',
                                fontWeight: 600
                              }}
                            >
                              <span className="text-truncate pe-2">
                                0{idx + 1}. {language === 'en' ? locCat.displayTitle : locCat.title}
                              </span>
                              <i className="bi bi-arrow-right flex-shrink-0" style={{ color: '#7DD3FC' }}></i>
                            </Link>
                          </div>
                        )
                      })}
                      <div className="col-sm-6">
                        <Link
                          to="/learn/licensing"
                          className="d-flex align-items-center justify-content-between py-2 text-decoration-none"
                          style={{
                            borderBottom: '1px solid rgba(255,255,255,0.16)',
                            color: '#FFFFFF',
                            fontSize: '0.86rem',
                            fontWeight: 600
                          }}
                        >
                          <span className="text-truncate pe-2">06. {ui.licensingTitle}</span>
                          <i className="bi bi-arrow-right flex-shrink-0" style={{ color: '#7DD3FC' }}></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Card: Vertical Woven Cobalt Rail + 4 Interactive Tier Filter Tokens */}
                <div className="sk-split-card flex-grow-1">
                  <div className="row g-0 h-100 align-items-stretch">
                    <div className="col-sm-3 sk-cobalt-woven p-4 d-flex flex-column justify-content-between">
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.85)' }}>
                        Skill Levels
                      </span>
                      <div>
                        <span className="sk-display-light-num d-block" style={{ fontSize: '2.2rem', color: '#FFFFFF' }}>
                          04
                        </span>
                        <span style={{ fontSize: '0.75rem', color: '#7DD3FC', fontWeight: 600 }}>
                          Progressive Tiers
                        </span>
                      </div>
                    </div>

                    <div
                      className="col-sm-9 p-4 d-flex flex-column justify-content-between"
                      style={{ backgroundColor: 'var(--bs-body-bg)' }}
                    >
                      <div>
                        <h3 className="mb-1" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                          {language === 'en' ? 'FILTER BY ' : 'SANKHANI '}
                          <span className="text-primary-blue">{language === 'en' ? 'EXPERIENCE LEVEL' : 'MSINKHU'}</span>
                        </h3>
                        <p className="mb-3" style={{ fontSize: '0.84rem', color: 'var(--bs-secondary-color)' }}>
                          {language === 'en'
                            ? 'Click any stage below to jump directly to matching courses in the catalog.'
                            : 'Dinani gawo liri lonse kuti muwone maphunziro oyenerera m’munsimu.'}
                        </p>
                      </div>

                      <div className="d-flex flex-wrap align-items-center gap-3">
                        {DIFFICULTY_TIERS.map((tier, idx) => {
                          const tones = [
                            { bg: '#93B4FF', fg: '#060913' },
                            { bg: '#004CF6', fg: '#FFFFFF' },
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
                              style={{ color: 'var(--bs-body-color)' }}
                            >
                              <span
                                className="sk-token-circle"
                                style={{
                                  width: '44px',
                                  height: '44px',
                                  fontSize: '0.92rem',
                                  backgroundColor: tones.bg,
                                  color: tones.fg,
                                  border: isSelected ? '2px solid var(--brand-accent)' : '2px solid transparent'
                                }}
                              >
                                {tier.id.charAt(0)}
                              </span>
                              <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{tier.id}</span>
                            </a>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full Searchable Course Catalog */}
        <section id="course-catalog" className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="row g-3 align-items-end mb-4">
              <div className="col-lg-6">
                <span className="section-kicker-orange">{ui.catalogKicker}</span>
                <h2 className="section-title mb-1" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
                  {ui.catalogHeading} ({filteredCourses.length})
                </h2>
              </div>
              <div className="col-lg-6 d-flex flex-column align-items-lg-end gap-2">
                <LanguageSwitch compact />
                <div className="input-group">
                  <span
                    className="input-group-text"
                    style={{ backgroundColor: 'var(--bg-input)', borderColor: 'var(--border-strong)', color: 'var(--text-subtle)' }}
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
            <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
              <div className="segmented-control" role="tablist" aria-label="Filter by category">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`segmented-tab ${selectedCategory === 'all' ? 'active' : ''}`}
                >
                  {ui.allCoursesTab} ({ALL_COURSES.length})
                </button>
                {ACADEMY_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`segmented-tab ${selectedCategory === cat.slug ? 'active' : ''}`}
                  >
                    {cat.title.split(' ')[0]}
                  </button>
                ))}
              </div>

              <div className="segmented-control" role="tablist" aria-label="Filter by difficulty">
                <button
                  type="button"
                  onClick={() => setSelectedDifficulty('all')}
                  className={`segmented-tab ${selectedDifficulty === 'all' ? 'active' : ''}`}
                >
                  {ui.allLevelsTab}
                </button>
                {DIFFICULTY_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedDifficulty(tier.id)}
                    className={`segmented-tab ${selectedDifficulty === tier.id ? 'active' : ''}`}
                  >
                    {tier.id}
                  </button>
                ))}
              </div>
            </div>

            {filteredCourses.length === 0 ? (
              <div className="surface-card p-5 text-center">
                <i className="bi bi-search fs-2 mb-2 d-block" style={{ color: 'var(--text-subtle)' }}></i>
                <h3 style={{ fontWeight: 800 }}>
                  {language === 'en' ? 'No courses match your search' : 'Palibe maphunziro apezeka ndi mawu amenewo'}
                </h3>
                <p style={{ color: 'var(--text-muted)' }}>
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
