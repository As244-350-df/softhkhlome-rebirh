import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyBreadcrumbs from '../../components/academy/AcademyBreadcrumbs'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import CourseCard from '../../components/academy/CourseCard'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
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
          content="Phunzirani Programming (Python, JavaScript, TypeScript, C++, Java), Web Development (React, Node.js), SQL Databases, Linux, Expert Excel, ndi Computer Science mu Chichewa kapena English pa Softkhlome Academy, Malawi."
        />
        <link rel="canonical" href="https://softkhlome.web.app/learn" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Softkhlome Academy – Bilingual Chichewa &amp; English Tech Platform" />
        <meta
          property="og:description"
          content="54+ complete courses from beginner to Senior/Expert mastery with live browser coding labs, quizzes, and certificates."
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
        <section className="py-4" style={{ borderBottom: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="row g-3 align-items-center justify-content-between">
              <div className="col-lg-7">
                <div className="d-flex flex-wrap align-items-center gap-3">
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 700 }}>
                      {ui.dashboardLabel}
                    </div>
                    <h2 className="mb-0" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                      {state.learner.name ? `${ui.welcomeLearner}, ${state.learner.name}` : ui.dashboardTitleDefault}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowProfileForm((prev) => !prev)}
                    className="btn btn-brand-outline btn-sm py-1 px-2"
                    style={{ minHeight: '34px', fontSize: '0.8rem' }}
                  >
                    <i className="bi bi-person-gear"></i>
                    <span>{state.learner.name ? ui.editProfile : ui.setName}</span>
                  </button>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="row g-2 text-center">
                  <div className="col-4">
                    <div className="p-2 rounded-3" style={{ backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)' }}>
                      <div className="tabular-nums" style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--color-primary)' }}>
                        {state.enrolledCourses.length}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-subtle)' }}>{ui.enrolledStat}</div>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="p-2 rounded-3" style={{ backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)' }}>
                      <div className="tabular-nums" style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--color-accent)' }}>
                        {completedLessonsTotal}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-subtle)' }}>{ui.completedStat}</div>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="p-2 rounded-3" style={{ backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)' }}>
                      <div className="tabular-nums" style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--color-primary)' }}>
                        {certsEarned}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-subtle)' }}>{ui.certsStat}</div>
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
              {ACADEMY_CATEGORIES.map((rawCat) => {
                const cat = localizeCategory(rawCat, language)
                const count = getCoursesByCategory(cat.slug).length
                return (
                  <div key={cat.slug} className="col-md-6 col-lg-4">
                    <Link to={cat.route} className="text-decoration-none">
                      <article className="surface-card p-4 h-100 d-flex flex-column justify-content-between">
                        <div>
                          <div className="d-flex align-items-center justify-content-between mb-3">
                            <div
                              className="d-flex align-items-center justify-content-center"
                              style={{
                                width: '44px',
                                height: '44px',
                                borderRadius: '10px',
                                backgroundColor: 'var(--bg-surface-soft)',
                                border: '1px solid var(--border-subtle)',
                                color: cat.accentVar,
                                fontSize: '1.3rem'
                              }}
                            >
                              <i className={`bi ${cat.icon}`}></i>
                            </div>
                            <span className="tabular-nums" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-subtle)' }}>
                              {count} Courses
                            </span>
                          </div>
                          <h3 className="mb-1" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
                            {language === 'en' ? cat.displayTitle : cat.chichewaTitle}
                          </h3>
                          <p className="mb-2" style={{ fontSize: '0.82rem', fontWeight: 600, color: cat.accentVar }}>
                            {cat.title}
                          </p>
                          <p className="mb-0" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                            {language === 'en' ? cat.displayDescription : cat.description}
                          </p>
                        </div>

                        <div className="pt-3 mt-3 hairline-divider d-flex align-items-center justify-content-between" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary)' }}>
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
                  <article className="surface-card-alt p-4 h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div
                          className="d-flex align-items-center justify-content-center"
                          style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '10px',
                            backgroundColor: 'var(--bg-surface)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--color-primary)',
                            fontSize: '1.3rem'
                          }}
                        >
                          <i className="bi bi-file-earmark-check"></i>
                        </div>
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                          Compliance &amp; Citations
                        </span>
                      </div>
                      <h3 className="mb-1" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
                        {ui.licensingTitle}
                      </h3>
                      <p className="mb-0" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                        {ui.licensingDesc}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 hairline-divider d-flex align-items-center justify-content-between" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                      <span>{ui.openRegistry}</span>
                      <i className="bi bi-arrow-right"></i>
                    </div>
                  </article>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Bleed #004CF6 Electric Cobalt Mastery Band */}
        <section className="sk-cobalt-band py-5">
          <div className="container py-2" style={{ maxWidth: '1160px' }}>
            <div className="row g-4 align-items-center justify-content-between">
              <div className="col-lg-7">
                <span className="section-kicker">
                  {language === 'en' ? 'Built for Zero-to-Senior Mastery' : 'Kuyambira Pachiyambi Mpaka Ukadaulo'}
                </span>
                <h2 className="section-title mb-2" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.3rem)' }}>
                  {language === 'en'
                    ? 'Learn Real Engineering With Live Sandboxes & Chichewa Guidance'
                    : 'Phunzirani Ukadaulo Weniweni Ndi Ma Code Labs & Chichewa'}
                </h2>
                <p className="cobalt-lead mb-0" style={{ fontSize: '0.96rem', maxWidth: '58ch' }}>
                  {language === 'en'
                    ? 'Every subject spans 60+ structured modules with in-browser code execution, SQL engines, quizzes, and printable completion certificates—zero setup required.'
                    : 'Phunziro lirilonse lili ndi ma module 60+, mabokosi oyesera ma code, mafunso, ndi ziphaso zosindikiza zomwe zimatheka pa foni kapena kompyuta.'}
                </p>
              </div>
              <div className="col-lg-5">
                <div className="sk-cobalt-glass p-4">
                  <div className="row g-3 text-center mb-3">
                    <div className="col-4">
                      <span className="stat-number d-block" style={{ fontWeight: 800, fontSize: '1.4rem', color: '#FFFFFF' }}>
                        60+
                      </span>
                      <span className="cobalt-glass-muted" style={{ fontSize: '0.76rem' }}>Modules / Course</span>
                    </div>
                    <div className="col-4">
                      <span className="stat-number d-block" style={{ fontWeight: 800, fontSize: '1.4rem', color: '#FFFFFF' }}>
                        {totalLessonsCount.toLocaleString()}
                      </span>
                      <span className="cobalt-glass-muted" style={{ fontSize: '0.76rem' }}>Live Lessons</span>
                    </div>
                    <div className="col-4">
                      <span className="stat-number d-block" style={{ fontWeight: 800, fontSize: '1.4rem', color: '#FFFFFF' }}>
                        EN / NY
                      </span>
                      <span className="cobalt-glass-muted" style={{ fontSize: '0.76rem' }}>Bilingual Switch</span>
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
