import React, { useState, useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyBreadcrumbs from '../../components/academy/AcademyBreadcrumbs'
import CertificateModal from '../../components/academy/CertificateModal'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import { useAcademy } from '../../context/academyContext'
import {
  getCourseBySlug,
  getCategoryBySlug,
  getAllCourseLessons,
  getSourcesForCourse,
  localizeCategory,
  localizeCourse,
  localizeLesson
} from '../../data/academy'
import { getAcademyUi } from '../../data/academy/uiTranslations'

function CoursePage() {
  const { courseSlug } = useParams()
  const rawCourse = useMemo(() => getCourseBySlug(courseSlug), [courseSlug])
  const [showCert, setShowCert] = useState(false)

  const {
    state,
    language,
    enrollCourse,
    toggleBookmarkCourse,
    toggleBookmarkLesson,
    getCourseProgress,
    recordVisit
  } = useAcademy()

  const ui = getAcademyUi(language)
  const course = useMemo(() => localizeCourse(rawCourse, language), [rawCourse, language])

  const activeCourseSlug = rawCourse?.slug
  const activeCourseTitle = rawCourse?.title

  useEffect(() => {
    if (activeCourseSlug) {
      recordVisit({
        type: 'course',
        title: activeCourseTitle,
        route: `/learn/${activeCourseSlug}`
      })
    }
  }, [activeCourseSlug, activeCourseTitle, recordVisit])

  if (!rawCourse || !course) {
    return (
      <>
        <Helmet>
          <title>Course Not Found – Softkhlome Academy</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <NavBar />
        <main className="py-5" style={{ backgroundColor: 'var(--bg-canvas)', minHeight: '60vh' }}>
          <div className="container text-center" style={{ maxWidth: '580px' }}>
            <span className="section-kicker-orange">404</span>
            <h1 className="section-title mb-3">
              {language === 'en' ? 'Course Not Found' : 'Maphunziro Sanapezeke'}
            </h1>
            <p className="mb-4" style={{ color: 'var(--text-muted)' }}>
              {language === 'en'
                ? 'The course you requested was not found. Return to the Academy catalog to pick another course.'
                : 'Course yomwe mukufuna siyinapezeke. Bwererani ku Academy Catalog kuti musankhe maphunziro ena.'}
            </p>
            <Link to="/learn" className="btn btn-brand-primary">
              {language === 'en' ? 'Back to Softkhlome Academy' : 'Bwererani ku Softkhlome Academy'}
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const category = localizeCategory(getCategoryBySlug(course.category), language)
  const allLessons = getAllCourseLessons(course)
  const firstLesson = allLessons[0]
  const progress = getCourseProgress(rawCourse)
  const completedList = state.completedLessons[course.slug] || []
  const isBookmarked = state.bookmarkedCourses.includes(course.slug)
  const sources = getSourcesForCourse(course)
  const canonicalUrl = `https://softkhlome.web.app/learn/${course.slug}`

  return (
    <>
      <Helmet>
        <title>{`${course.title} – Softkhlome Academy Malawi (Chichewa / English)`}</title>
        <meta name="description" content={`${course.chichewaTitle}: ${course.description}`} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${course.chichewaTitle} – Softkhlome Academy`} />
        <meta property="og:description" content={course.description} />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Course',
                '@id': `${canonicalUrl}#course`,
                name: course.chichewaTitle || course.title,
                description: course.description,
                inLanguage: ['ny-MW', 'en-MW'],
                provider: {
                  '@type': 'Organization',
                  name: 'Softkhlome Academy',
                  sameAs: 'https://softkhlome.web.app/learn'
                }
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.web.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: 'https://softkhlome.web.app/learn' },
                  { '@type': 'ListItem', position: 3, name: category?.title || 'Category', item: `https://softkhlome.web.app${category?.route || '/learn'}` },
                  { '@type': 'ListItem', position: 4, name: course.title, item: canonicalUrl }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bg-canvas)' }}>
        {/* Header Overview */}
        <section
          className="py-5"
          style={{
            backgroundColor: 'var(--bg-surface-alt)',
            borderBottom: '1px solid var(--border-subtle)'
          }}
        >
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2">
              <AcademyBreadcrumbs
                items={[
                  { label: 'Home', to: '/' },
                  { label: 'Academy', to: '/learn' },
                  { label: category?.displayTitle || category?.title || 'Track', to: category?.route || '/learn' },
                  { label: course.title }
                ]}
              />
              <LanguageSwitch />
            </div>

            <div className="row g-4 align-items-start">
              <div className="col-lg-8">
                <div className="d-flex flex-wrap align-items-center gap-2 mb-2" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-accent)' }}>
                  <i className={`bi ${course.icon}`}></i>
                  <span>{category?.displayTitle || category?.title}</span>
                  <span>·</span>
                  <span className="tabular-nums">{course.modules.length} {ui.modulesLabel}</span>
                  <span>·</span>
                  <span className="tabular-nums">{allLessons.length} {ui.lessonsLabel}</span>
                  <span>·</span>
                  <span className="tabular-nums">{course.estimatedHours} {ui.hoursLabel}</span>
                </div>

                <h1 className="section-title mb-2">{course.chichewaTitle || course.title}</h1>
                <p className="lead mb-4">{course.description}</p>

                <div className="d-flex flex-wrap align-items-center gap-2">
                  {firstLesson && (
                    <Link
                      to={`/learn/${course.slug}/${firstLesson.slug}`}
                      onClick={() => enrollCourse(course.slug, course.title)}
                      className="btn btn-brand-accent"
                    >
                      <i className="bi bi-play-circle-fill"></i>
                      <span>{progress.completedCount > 0 ? ui.continueCourseBtn : ui.startCourseBtn}</span>
                    </Link>
                  )}

                  {!progress.isEnrolled && (
                    <button
                      type="button"
                      onClick={() => enrollCourse(course.slug, course.title)}
                      className="btn btn-brand-primary"
                    >
                      <i className="bi bi-plus-circle"></i>
                      <span>{ui.enrollBtn}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleBookmarkCourse(course.slug, course.title)}
                    className="btn btn-brand-outline"
                  >
                    <i className={`bi ${isBookmarked ? 'bi-bookmark-fill text-accent' : 'bi-bookmark'}`}></i>
                    <span>{isBookmarked ? ui.bookmarkedBtn : ui.bookmarkBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowCert(true)}
                    className="btn btn-brand-outline"
                    disabled={!progress.isCompleted}
                    title={progress.isCompleted ? ui.takeCertBtn : `${progress.percent}%`}
                  >
                    <i className="bi bi-award"></i>
                    <span>{progress.isCompleted ? ui.takeCertBtn : `Certificate (${progress.percent}%)`}</span>
                  </button>
                </div>
              </div>

              {/* Progress & Quick Info Card */}
              <div className="col-lg-4">
                <div className="surface-card p-4">
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 800 }} className="mb-3">
                    {ui.objectivesHeading}
                  </h2>
                  <ul className="d-flex flex-column gap-2 ps-3 mb-3" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    {course.objectives.map((obj, idx) => (
                      <li key={idx}>{obj}</li>
                    ))}
                  </ul>

                  <div className="pt-3 hairline-divider">
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-main)' }} className="mb-1">
                      {ui.prereqHeading}:
                    </div>
                    <p className="mb-0" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {course.prerequisites.join(', ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Senior & Expert Competency Matrix */}
        {course.localizedPillars?.length > 0 && (
          <section
            className="py-4"
            style={{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)' }}
          >
            <div className="container" style={{ maxWidth: '1160px' }}>
              <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-3">
                <div>
                  <span className="section-kicker-orange">{ui.expertMapKicker}</span>
                  <h2 className="mb-1" style={{ fontSize: '1.45rem', fontWeight: 800 }}>
                    {ui.expertMapHeading}
                  </h2>
                  <p className="mb-0" style={{ fontSize: '0.9rem', color: 'var(--text-muted)', maxWidth: '72ch' }}>
                    {ui.expertMapSub}
                  </p>
                </div>
              </div>

              <div className="row g-3">
                {course.localizedPillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className={
                      course.localizedPillars.length === 1
                        ? 'col-12'
                        : course.localizedPillars.length === 2
                        ? 'col-md-6'
                        : 'col-md-6 col-lg-4'
                    }
                  >
                    <div
                      className="p-3 rounded-3 h-100"
                      style={{ backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)' }}
                    >
                      <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--color-primary)' }} className="mb-2">
                        {pillar.title}
                      </h3>
                      <ul className="ps-3 mb-0 d-flex flex-column gap-1" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {pillar.topics.map((topic, tIdx) => (
                          <li key={tIdx}>{topic}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Progressive 4-Tier Syllabus */}
        <section className="py-5">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="row g-4">
              <div className="col-lg-8">
                <h2 className="mb-3" style={{ fontSize: '1.6rem', fontWeight: 800 }}>
                  {ui.syllabusHeading}
                </h2>

                <div className="d-flex flex-column gap-4">
                  {course.modules.map((mod) => (
                    <div key={mod.id} className="surface-card overflow-hidden">
                      <div
                        className="px-4 py-3 d-flex flex-wrap align-items-center justify-content-between gap-2"
                        style={{
                          backgroundColor: 'var(--bg-surface-soft)',
                          borderBottom: '1px solid var(--border-subtle)'
                        }}
                      >
                        <div>
                          <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                            LEVEL: {mod.tier.toUpperCase()}
                          </span>
                          <h3 className="mb-0" style={{ fontSize: '1.08rem', fontWeight: 800 }}>
                            <Link
                              to={`/learn/${course.slug}/module/${mod.id}`}
                              className="text-decoration-none"
                              style={{ color: 'var(--text-main)' }}
                            >
                              {mod.title}
                            </Link>
                          </h3>
                          {mod.summary && (
                            <p className="mb-0 mt-1" style={{ fontSize: '0.84rem', color: 'var(--text-muted)', maxWidth: '68ch' }}>
                              {mod.summary}
                            </p>
                          )}
                        </div>
                        <div className="d-flex align-items-center gap-3 flex-shrink-0">
                          <span className="tabular-nums" style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                            {(mod.lessons || []).length} Lesson{(mod.lessons || []).length !== 1 ? 's' : ''}
                          </span>
                          <Link
                            to={`/learn/${course.slug}/module/${mod.id}`}
                            className="btn btn-brand-outline btn-sm py-1 px-2"
                            style={{ minHeight: '30px', fontSize: '0.78rem' }}
                          >
                            <span>{ui.openModuleBtn}</span>
                            <i className="bi bi-arrow-right"></i>
                          </Link>
                        </div>
                      </div>

                      <div className="list-group list-group-flush">
                        {(mod.lessons || []).map((rawLesson) => {
                          const lesson = localizeLesson(rawLesson, language, rawCourse)
                          const isDone = completedList.includes(lesson.slug)
                          const lessonKey = `${course.slug}/${lesson.slug}`
                          const isLessonSaved = state.bookmarkedLessons.includes(lessonKey)
                          return (
                            <div
                              key={lesson.slug}
                              className="list-group-item px-4 py-3 d-flex flex-wrap align-items-center justify-content-between gap-2"
                            >
                              <div className="d-flex align-items-center gap-3">
                                <i
                                  className={`bi ${isDone ? 'bi-check-circle-fill' : 'bi-circle'}`}
                                  style={{
                                    color: isDone ? 'var(--color-primary)' : 'var(--text-subtle)',
                                    fontSize: '1.15rem'
                                  }}
                                ></i>
                                <div>
                                  <Link
                                    to={`/learn/${course.slug}/${lesson.slug}`}
                                    className="text-decoration-none"
                                    style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.96rem' }}
                                  >
                                    {lesson.title}
                                  </Link>
                                  <div className="tabular-nums" style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                                    {lesson.level} · {lesson.duration} · Interactive Sandbox + Quiz
                                  </div>
                                </div>
                              </div>

                              <div className="d-flex align-items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => toggleBookmarkLesson(course.slug, lesson.slug, lesson.title)}
                                  aria-label={`Bookmark ${lesson.title}`}
                                  style={{
                                    border: 'none',
                                    background: 'transparent',
                                    color: isLessonSaved ? 'var(--color-accent)' : 'var(--text-subtle)',
                                    cursor: 'pointer'
                                  }}
                                >
                                  <i className={`bi ${isLessonSaved ? 'bi-bookmark-fill' : 'bi-bookmark'}`}></i>
                                </button>
                                <Link
                                  to={`/learn/${course.slug}/${lesson.slug}`}
                                  className="btn btn-brand-outline btn-sm py-1 px-2"
                                  style={{ minHeight: '32px', fontSize: '0.8rem' }}
                                >
                                  <span>
                                    {language === 'en'
                                      ? isDone
                                        ? 'Review'
                                        : 'Start Lesson'
                                      : isDone
                                      ? 'Bwereza'
                                      : 'Phunzirani'}
                                  </span>
                                  <i className="bi bi-arrow-right"></i>
                                </Link>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Capstone Project & Sources Column */}
              <div className="col-lg-4">
                <div className="surface-card-alt p-4 mb-4">
                  <span className="section-kicker-orange mb-1">{ui.capstoneKicker}</span>
                  <h3 className="mb-2" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                    {course.capstoneProject.title}
                  </h3>
                  <p className="mb-3" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    {course.capstoneProject.scenario}
                  </p>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700 }} className="mb-1">
                    {ui.capstoneReq}
                  </div>
                  <ul className="ps-3 mb-3" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    {(course.capstoneProject.requirements || []).map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700 }} className="mb-1">
                    {ui.capstoneDeliv}
                  </div>
                  <p className="mb-0" style={{ fontSize: '0.83rem', color: 'var(--text-subtle)' }}>
                    {(course.capstoneProject.deliverables || []).join(' · ')}
                  </p>
                </div>

                {/* Citations & Related Courses */}
                <div className="surface-card p-4 mb-4">
                  <h4 style={{ fontSize: '1rem', fontWeight: 800 }} className="mb-2">
                    {ui.referencesTitle}
                  </h4>
                  <ul className="ps-3 mb-3" style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                    {sources.map((src) => (
                      <li key={src.id} className="mb-1">
                        <a href={src.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)' }}>
                          {src.title}
                        </a>{' '}
                        <span style={{ color: 'var(--text-subtle)' }}>({src.licenceName})</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/learn/licensing" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                    {ui.openRegistry} &rarr;
                  </Link>
                </div>

                {course.relatedCourses?.length > 0 && (
                  <div className="surface-card p-4">
                    <h4 style={{ fontSize: '1rem', fontWeight: 800 }} className="mb-2">
                      {ui.relatedTitle}
                    </h4>
                    <div className="d-flex flex-wrap gap-2">
                      {course.relatedCourses.map((relSlug) => {
                        const rel = localizeCourse(getCourseBySlug(relSlug), language)
                        if (!rel) return null
                        return (
                          <Link key={relSlug} to={`/learn/${rel.slug}`} className="btn btn-brand-outline btn-sm">
                            {rel.title}
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {showCert && <CertificateModal course={rawCourse} onClose={() => setShowCert(false)} />}

      <Footer />
    </>
  )
}

export default CoursePage
