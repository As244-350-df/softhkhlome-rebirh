import React, { useEffect, useState, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyBreadcrumbs from '../../components/academy/AcademyBreadcrumbs'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import CodePlayground from '../../components/academy/CodePlayground'
import QuizWidget from '../../components/academy/QuizWidget'
import BinaryVisualizer from '../../components/academy/BinaryVisualizer'
import ConceptDiagram from '../../components/academy/ConceptDiagram'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import FormattedText from '../../components/academy/FormattedText'
import { stripFormatting } from '../../utils/formatText'
import { useAcademy } from '../../context/academyContext'
import {
  getCategoryBySlug,
  getLessonBySlug,
  localizeCategory,
  localizeCourse,
  localizeLesson
} from '../../data/academy'
import { getAcademyUi } from '../../data/academy/uiTranslations'

function LessonPage() {
  const { courseSlug, lessonSlug } = useParams()
  const resolved = useMemo(() => getLessonBySlug(courseSlug, lessonSlug), [courseSlug, lessonSlug])
  const [revealedExercises, setRevealedExercises] = useState({})
  const [outlineUi, setOutlineUi] = useState({
    courseSlug,
    lessonSlug,
    sidebarFilter: '',
    mobileOutlineOpen: false,
    overrides: {}
  })

  const sidebarFilter = outlineUi.courseSlug === courseSlug ? outlineUi.sidebarFilter : ''
  const mobileOutlineOpen =
    outlineUi.courseSlug === courseSlug && outlineUi.lessonSlug === lessonSlug ? outlineUi.mobileOutlineOpen : false
  const moduleOverrides = outlineUi.courseSlug === courseSlug ? outlineUi.overrides : {}

  const setSidebarFilter = (val) =>
    setOutlineUi((prev) => ({
      courseSlug,
      lessonSlug,
      sidebarFilter: val,
      mobileOutlineOpen: prev.courseSlug === courseSlug && prev.lessonSlug === lessonSlug ? prev.mobileOutlineOpen : false,
      overrides: prev.courseSlug === courseSlug ? prev.overrides : {}
    }))

  const setMobileOutlineOpen = (open) =>
    setOutlineUi((prev) => ({
      courseSlug,
      lessonSlug,
      sidebarFilter: prev.courseSlug === courseSlug ? prev.sidebarFilter : '',
      mobileOutlineOpen: open,
      overrides: prev.courseSlug === courseSlug ? prev.overrides : {}
    }))

  const {
    state,
    language,
    markLessonComplete,
    toggleBookmarkLesson,
    recordVisit
  } = useAcademy()

  const ui = getAcademyUi(language)

  const resolvedCourseSlug = resolved?.course?.slug
  const resolvedCourseTitle = resolved?.course?.title
  const resolvedLessonSlug = resolved?.lesson?.slug
  const resolvedLessonTitle = resolved?.lesson?.title

  useEffect(() => {
    if (resolvedCourseSlug && resolvedLessonSlug) {
      recordVisit({
        type: 'lesson',
        title: resolvedLessonTitle,
        courseTitle: resolvedCourseTitle,
        route: `/learn/${resolvedCourseSlug}/${resolvedLessonSlug}`
      })
    }
  }, [resolvedCourseSlug, resolvedCourseTitle, resolvedLessonSlug, resolvedLessonTitle, recordVisit])

  if (!resolved) {
    return (
      <>
        <Helmet>
          <title>Lesson Not Found – Softkhlome Academy</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <NavBar />
        <main className="py-5" style={{ backgroundColor: 'var(--bg-canvas)', minHeight: '60vh' }}>
          <div className="container text-center" style={{ maxWidth: '580px' }}>
            <span className="section-kicker-orange">404</span>
            <h1 className="section-title mb-3">
              {language === 'en' ? 'Lesson Not Found' : 'Phunziro Silinapezeke'}
            </h1>
            <p className="mb-4" style={{ color: 'var(--text-muted)' }}>
              {language === 'en'
                ? 'The lesson you requested could not be found. Return to Softkhlome Academy.'
                : 'Phunziro lomwe mukufuna silinapezeke. Bwererani ku Softkhlome Academy.'}
            </p>
            <Link to="/learn" className="btn btn-brand-primary">
              {language === 'en' ? 'Back to Academy' : 'Bwererani ku Academy'}
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const { course: rawCourse, lesson: rawLesson, prevLesson, nextLesson, allLessons, lessonNumber, totalLessons } = resolved
  const course = localizeCourse(rawCourse, language)
  const lesson = localizeLesson(rawLesson, language, rawCourse)
  const category = localizeCategory(getCategoryBySlug(course.category), language)
  const completedInCourse = state.completedLessons[course.slug] || []
  const isCompleted = completedInCourse.includes(lesson.slug)
  const isBookmarked = state.bookmarkedLessons.includes(`${course.slug}/${lesson.slug}`)
  const coursePercent = totalLessons > 0 ? Math.round((completedInCourse.length / totalLessons) * 100) : 0
  const showBinarySim =
    course.slug === 'binary-number-systems' || lesson.slug.includes('binary') || lesson.slug.includes('data-representation')

  const normalizedSidebarQuery = sidebarFilter.trim().toLowerCase()
  const sectionAnchors = [
    { id: 'sec-visual-guide', label: language === 'en' ? 'Visual Guide' : 'Chithunzi', show: Boolean(lesson.beginnerGuide) },
    { id: 'sec-explanation', label: language === 'en' ? 'Explanation' : 'Kufotokoza', show: Boolean(lesson.explanationSections?.length) },
    { id: 'sec-syntax', label: language === 'en' ? 'Syntax' : 'Syntax', show: Boolean(lesson.syntaxNotes) },
    { id: 'sec-codelab', label: language === 'en' ? 'Code Lab' : 'Code Lab', show: Boolean(lesson.codeExample) },
    { id: 'sec-exercises', label: language === 'en' ? 'Exercises' : 'Zoyeserera', show: Boolean(lesson.exercises?.length) },
    { id: 'sec-quiz', label: 'Quiz', show: Boolean(lesson.quiz?.length) },
    { id: 'sec-references', label: language === 'en' ? 'References' : 'Magwero', show: Boolean(lesson.references?.length || lesson.furtherReading?.length) }
  ].filter((a) => a.show)

  const renderSidebarModules = (closeOnSelect = false) => {
    let lastSecId = null
    const sidebarNodes = []

    course.modules.forEach((mod, mIdx) => {
      const modLessons = (mod.lessons || []).map((rawItem) => localizeLesson(rawItem, language, rawCourse))
      const visibleLessons = normalizedSidebarQuery
        ? modLessons.filter(
            (item) =>
              stripFormatting(item.title).toLowerCase().includes(normalizedSidebarQuery) ||
              item.slug.toLowerCase().includes(normalizedSidebarQuery)
          )
        : modLessons

      if (normalizedSidebarQuery && visibleLessons.length === 0) return

      const currentSecId = mod.sectionId || 'general'
      if (currentSecId !== lastSecId) {
        lastSecId = currentSecId
        const secLabel =
          language === 'en'
            ? mod.sectionTitleEn || mod.sectionTitle
            : mod.sectionTitle || mod.sectionTitleEn
        if (secLabel) {
          sidebarNodes.push(
            <div
              key={`sidebar-sec-${currentSecId}`}
              className="pt-2 pb-1 px-1"
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: 'var(--color-primary)',
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              {secLabel}
            </div>
          )
        }
      }

      const isCurrentModule = mod.id === rawLesson.moduleId
      const hasOverride = Object.prototype.hasOwnProperty.call(moduleOverrides, mod.id)
      const isExpanded = Boolean(normalizedSidebarQuery || (hasOverride ? moduleOverrides[mod.id] : isCurrentModule))
      const doneInMod = modLessons.filter((l) => completedInCourse.includes(l.slug)).length

      sidebarNodes.push(
        <div key={mod.id}>
          <div className="d-flex align-items-center justify-content-between gap-1 px-1 mb-1">
            <button
              type="button"
              onClick={() =>
                setOutlineUi((prev) => {
                  const baseOverrides = prev.courseSlug === courseSlug ? prev.overrides : {}
                  return {
                    courseSlug,
                    lessonSlug,
                    sidebarFilter: prev.courseSlug === courseSlug ? prev.sidebarFilter : '',
                    mobileOutlineOpen:
                      prev.courseSlug === courseSlug && prev.lessonSlug === lessonSlug ? prev.mobileOutlineOpen : false,
                    overrides: { ...baseOverrides, [mod.id]: !isExpanded }
                  }
                })
              }
              className="border-0 bg-transparent p-0 text-start d-flex align-items-center gap-1 tabular-nums"
              style={{
                fontSize: '0.73rem',
                fontWeight: 800,
                color: isCurrentModule ? 'var(--color-accent)' : 'var(--text-subtle)',
                textTransform: 'uppercase',
                letterSpacing: '0.02em',
                cursor: 'pointer'
              }}
            >
              <i className={`bi ${isExpanded ? 'bi-chevron-down' : 'bi-chevron-right'}`} aria-hidden="true"></i>
              <span>
                {ui.moduleLabel} {mIdx + 1} · {doneInMod}/{modLessons.length}
              </span>
            </button>
            <Link
              to={`/learn/${course.slug}/module/${mod.id}`}
              onClick={closeOnSelect ? () => setMobileOutlineOpen(false) : undefined}
              style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-primary)', textDecoration: 'none' }}
              title={mod.title}
            >
              {mod.tier}
            </Link>
          </div>

          {isExpanded && (
            <div className="d-flex flex-column gap-1">
              {visibleLessons.map((item) => {
                const active = item.slug === lesson.slug
                const done = completedInCourse.includes(item.slug)
                const courseIndex = allLessons.findIndex((al) => al.slug === item.slug)
                return (
                  <Link
                    key={item.slug}
                    to={`/learn/${course.slug}/${item.slug}`}
                    onClick={closeOnSelect ? () => setMobileOutlineOpen(false) : undefined}
                    className="p-2 rounded-2 text-decoration-none d-flex align-items-start gap-2"
                    style={{
                      backgroundColor: active ? 'var(--bg-surface-alt)' : 'transparent',
                      border: active ? '1px solid var(--border-accent)' : '1px solid transparent',
                      color: active ? 'var(--color-primary)' : 'var(--text-muted)',
                      fontSize: '0.82rem',
                      fontWeight: active ? 700 : 500
                    }}
                  >
                    <i
                      className={`bi ${done ? 'bi-check-circle-fill' : 'bi-circle'}`}
                      style={{
                        color: done ? 'var(--color-primary)' : 'var(--text-subtle)',
                        marginTop: '2px',
                        flexShrink: 0
                      }}
                    ></i>
                    <span>
                      {courseIndex + 1}. {item.title}
                    </span>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      )
    })

    return sidebarNodes
  }

  const canonicalUrl = `https://softkhlome.web.app/learn/${course.slug}/${lesson.slug}`

  return (
    <>
      <Helmet>
        <title>{`${stripFormatting(lesson.title)} – ${course.title} | Softkhlome Academy`}</title>
        <meta name="description" content={stripFormatting(lesson.introduction)} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${stripFormatting(lesson.title)} (${course.title})`} />
        <meta property="og:description" content={stripFormatting(lesson.introduction)} />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'LearningResource',
                '@id': `${canonicalUrl}#lesson`,
                name: stripFormatting(lesson.title),
                description: stripFormatting(lesson.introduction),
                educationalLevel: lesson.level,
                inLanguage: ['ny-MW', 'en-MW'],
                isPartOf: `https://softkhlome.web.app/learn/${course.slug}`
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.web.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: 'https://softkhlome.web.app/learn' },
                  { '@type': 'ListItem', position: 3, name: course.title, item: `https://softkhlome.web.app/learn/${course.slug}` },
                  { '@type': 'ListItem', position: 4, name: stripFormatting(lesson.title), item: canonicalUrl }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bg-canvas)' }}>
        <AcademyNavigator activeCategorySlug={course.category} activeCourseSlug={course.slug} />

        <div className="container py-4 py-lg-5" style={{ maxWidth: '1200px' }}>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
            <AcademyBreadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Academy', to: '/learn' },
                { label: category?.displayTitle || category?.title || 'Track', to: category?.route || '/learn' },
                { label: course.title, to: `/learn/${course.slug}` },
                {
                  label: `${ui.moduleLabel} ${rawLesson.moduleOrder || 1}`,
                  to: `/learn/${course.slug}/module/${rawLesson.moduleId}`
                },
                { label: stripFormatting(lesson.title) }
              ]}
            />
            <LanguageSwitch />
          </div>

          {/* Top Workspace Bar: Mobile Course Outline Trigger + Direct Top Prev/Next */}
          <div
            className="surface-card p-2 px-3 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2"
          >
            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileOutlineOpen(true)}
                className="btn btn-brand-outline btn-sm py-1 px-2 d-lg-none"
                style={{ minHeight: '34px', fontSize: '0.8rem' }}
              >
                <i className="bi bi-list-ul" aria-hidden="true"></i>
                <span>{ui.courseOutlineBtn}</span>
              </button>
              <span className="tabular-nums" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                {ui.lessonLabel} {lessonNumber}/{totalLessons} · {coursePercent}% {ui.completedStat}
              </span>
            </div>

            <div className="d-flex align-items-center gap-2">
              {prevLesson && (
                <Link
                  to={`/learn/${course.slug}/${prevLesson.slug}`}
                  className="btn btn-brand-outline btn-sm py-1 px-2"
                  style={{ minHeight: '34px', fontSize: '0.8rem' }}
                  title={prevLesson.title}
                >
                  <i className="bi bi-arrow-left" aria-hidden="true"></i>
                  <span>{ui.prevLesson}</span>
                </Link>
              )}
              {nextLesson ? (
                <Link
                  to={`/learn/${course.slug}/${nextLesson.slug}`}
                  className="btn btn-brand-primary btn-sm py-1 px-2"
                  style={{ minHeight: '34px', fontSize: '0.8rem' }}
                  title={nextLesson.title}
                >
                  <span>{ui.nextLesson}</span>
                  <i className="bi bi-arrow-right" aria-hidden="true"></i>
                </Link>
              ) : (
                <Link
                  to={`/learn/${course.slug}`}
                  className="btn btn-brand-accent btn-sm py-1 px-2"
                  style={{ minHeight: '34px', fontSize: '0.8rem' }}
                >
                  <i className="bi bi-award" aria-hidden="true"></i>
                  <span>{ui.certCapstoneBtn}</span>
                </Link>
              )}
            </div>
          </div>

          {/* Mobile/Tablet Slide-Over Course Outline Drawer */}
          {mobileOutlineOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={ui.courseOutlineBtn}
              className="d-lg-none position-fixed top-0 start-0 w-100 h-100 d-flex"
              style={{ zIndex: 1080, backgroundColor: 'rgba(15, 23, 42, 0.55)' }}
              onClick={() => setMobileOutlineOpen(false)}
            >
              <div
                className="h-100 p-3 d-flex flex-column"
                style={{
                  width: 'min(340px, 88vw)',
                  backgroundColor: 'var(--bg-surface)',
                  borderRight: '1px solid var(--border-subtle)',
                  overflowY: 'auto'
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="d-flex align-items-center justify-content-between pb-2 mb-2 hairline-divider">
                  <Link
                    to={`/learn/${course.slug}`}
                    onClick={() => setMobileOutlineOpen(false)}
                    className="text-decoration-none"
                    style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--text-main)' }}
                  >
                    {course.title}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOutlineOpen(false)}
                    className="btn btn-brand-outline btn-sm py-1 px-2"
                    style={{ minHeight: '30px', fontSize: '0.78rem' }}
                    aria-label={ui.closeOutlineBtn}
                  >
                    <i className="bi bi-x-lg" aria-hidden="true"></i>
                  </button>
                </div>

                <div className="input-group input-group-sm mb-3">
                  <span
                    className="input-group-text"
                    style={{ backgroundColor: 'var(--bg-surface-soft)', borderColor: 'var(--border-strong)', color: 'var(--text-subtle)' }}
                  >
                    <i className="bi bi-search" aria-hidden="true"></i>
                  </span>
                  <input
                    type="search"
                    className="form-control form-control-sm"
                    value={sidebarFilter}
                    onChange={(e) => setSidebarFilter(e.target.value)}
                    placeholder={ui.filterLessonsPlaceholder}
                    aria-label={ui.filterLessonsPlaceholder}
                  />
                </div>

                <div className="d-flex flex-column gap-3">{renderSidebarModules(true)}</div>
              </div>
            </div>
          )}

          <div className="row g-4 align-items-start">
            {/* Desktop Sticky Course Outline Sidebar */}
            <aside className="col-lg-3 d-none d-lg-block">
              <div
                className="surface-card p-3"
                style={{ position: 'sticky', top: '5.5rem', maxHeight: 'calc(100vh - 6.5rem)', overflowY: 'auto' }}
              >
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <Link
                    to={`/learn/${course.slug}`}
                    className="text-decoration-none"
                    style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-main)' }}
                  >
                    {course.title}
                  </Link>
                  <span className="tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                    {completedInCourse.length}/{totalLessons}
                  </span>
                </div>

                <div className="mb-2" style={{ height: '4px', borderRadius: '3px', backgroundColor: 'var(--bg-surface-soft)', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${coursePercent}%`,
                      height: '100%',
                      backgroundColor: coursePercent === 100 ? 'var(--color-accent)' : 'var(--color-primary)'
                    }}
                  />
                </div>

                <div className="mb-2">
                  <input
                    type="search"
                    className="form-control form-control-sm"
                    value={sidebarFilter}
                    onChange={(e) => setSidebarFilter(e.target.value)}
                    placeholder={ui.filterLessonsPlaceholder}
                    aria-label={ui.filterLessonsPlaceholder}
                  />
                </div>

                <div className="d-flex flex-column gap-3">{renderSidebarModules(false)}</div>
              </div>
            </aside>

            {/* Main 18-Element Bilingual Lesson Content */}
            <article className="col-lg-9">
              {/* 1. Title & Header Meta */}
              <header className="surface-card p-4 mb-4">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                  <div className="tabular-nums d-flex flex-wrap align-items-center gap-1" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-accent)' }}>
                    <span>
                      {ui.lessonLabel} {lessonNumber} / {totalLessons}
                    </span>
                    <span>·</span>
                    <Link
                      to={`/learn/${course.slug}/module/${rawLesson.moduleId}`}
                      className="text-decoration-none"
                      style={{ color: 'var(--color-primary)' }}
                    >
                      {ui.moduleLabel} {rawLesson.moduleOrder || 1}
                    </Link>
                    {(rawLesson.sectionTitle || rawLesson.sectionTitleEn) && (
                      <>
                        <span>·</span>
                        <span style={{ color: 'var(--text-muted)' }}>
                          {language === 'en' ? rawLesson.sectionTitleEn || rawLesson.sectionTitle : rawLesson.sectionTitle || rawLesson.sectionTitleEn}
                        </span>
                      </>
                    )}
                    <span>·</span>
                    <span>{lesson.level}</span>
                    <span>·</span>
                    <span>{lesson.duration}</span>
                  </div>
                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleBookmarkLesson(course.slug, lesson.slug, lesson.title)}
                      className="btn btn-brand-outline btn-sm py-1 px-2"
                      style={{ minHeight: '32px', fontSize: '0.8rem' }}
                    >
                      <i className={`bi ${isBookmarked ? 'bi-bookmark-fill text-accent' : 'bi-bookmark'}`}></i>
                      <span>{isBookmarked ? ui.bookmarkedBtn : ui.bookmarkBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => markLessonComplete(course.slug, lesson.slug, lesson.title, !isCompleted)}
                      className={`btn btn-sm py-1 px-2 ${isCompleted ? 'btn-brand-primary' : 'btn-brand-outline'}`}
                      style={{ minHeight: '32px', fontSize: '0.8rem' }}
                    >
                      <i className={`bi ${isCompleted ? 'bi-check-circle-fill' : 'bi-check-circle'}`}></i>
                      <span>{isCompleted ? ui.markedComplete : ui.markComplete}</span>
                    </button>
                  </div>
                </div>

                <h1 className="mb-3" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', fontWeight: 800 }}>
                  <FormattedText text={lesson.title} inline />
                </h1>

                <div className="lead mb-3">
                  <FormattedText text={lesson.introduction} />
                </div>

                {sectionAnchors.length > 0 && (
                  <div className="pt-2 hairline-divider d-flex flex-wrap align-items-center gap-1">
                    <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-subtle)', marginRight: '0.25rem' }}>
                      {ui.jumpInLessonLabel}
                    </span>
                    {sectionAnchors.map((sec) => (
                      <a key={sec.id} href={`#${sec.id}`} className="sk-jump-link">
                        {sec.label}
                      </a>
                    ))}
                  </div>
                )}
              </header>

              {/* 3. Objectives & 4. Prerequisites */}
              <div className="row g-3 mb-4">
                <div className="col-md-7">
                  <section className="surface-card p-4 h-100">
                    <h2 style={{ fontSize: '1.08rem', fontWeight: 800 }} className="mb-2">
                      {ui.objectivesHeading}
                    </h2>
                    <ul className="ps-3 mb-0 d-flex flex-column gap-1" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      {lesson.objectives.map((obj, idx) => (
                        <li key={idx}><FormattedText text={obj} inline /></li>
                      ))}
                    </ul>
                  </section>
                </div>
                <div className="col-md-5">
                  <section className="surface-card p-4 h-100">
                    <h2 style={{ fontSize: '1.08rem', fontWeight: 800 }} className="mb-2">
                      {ui.prereqHeading}
                    </h2>
                    <ul className="ps-3 mb-0 d-flex flex-column gap-1" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      {lesson.prerequisites.map((pre, idx) => (
                        <li key={idx}><FormattedText text={pre} inline /></li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>

              {/* 4b. Simple Beginner Guide & Interactive Visual Flow Diagram */}
              {lesson.beginnerGuide && (
                <section id="sec-visual-guide" className="surface-card p-4 mb-4">
                  <div className="mb-3">
                    <span className="section-kicker">{ui.visualFigureLabel}</span>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }} className="mb-0">
                      {ui.beginnerGuideHeading}
                    </h2>
                  </div>

                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <div className="p-3 rounded-3 h-100" style={{ backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)' }}>
                        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--color-primary)' }} className="mb-1">
                          {ui.whatIsItLabel}
                        </div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>
                          <FormattedText text={lesson.beginnerGuide.whatIsIt} />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-3 rounded-3 h-100" style={{ backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)' }}>
                        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--color-accent)' }} className="mb-1">
                          {ui.analogyLabel}
                        </div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>
                          <FormattedText text={lesson.beginnerGuide.realLifeAnalogy} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {lesson.beginnerGuide.howItWorksSteps?.length > 0 && (
                    <div className="mb-3">
                      <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-subtle)' }} className="mb-2">
                        {ui.howItWorksLabel}
                      </div>
                      <div className="row g-2">
                        {lesson.beginnerGuide.howItWorksSteps.map((stepText, idx) => (
                          <div key={idx} className="col-md-4">
                            <div className="p-3 rounded-3 h-100" style={{ backgroundColor: 'var(--bs-body-bg)', border: '1px solid var(--bs-border-color)' }}>
                              <div className="tabular-nums mb-1" style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                                {language === 'en' ? `STEP ${idx + 1}` : `SITEPE ${idx + 1}`}
                              </div>
                              <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                                <FormattedText text={stepText} inline />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <ConceptDiagram guide={lesson.beginnerGuide} language={language} />
                </section>
              )}

              {/* 5. Detailed Explanation */}
              <section id="sec-explanation" className="surface-card p-4 mb-4">
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }} className="mb-3">
                  {ui.detailedExplHeading}
                </h2>
                <div className="d-flex flex-column gap-3">
                  {lesson.explanationSections.map((sec, idx) => (
                    <div key={idx}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-primary)' }} className="mb-1">
                        <FormattedText text={sec.heading} inline />
                      </h3>
                      <div className="mb-0" style={{ color: 'var(--text-muted)' }}>
                        <FormattedText text={sec.body} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Terminology Explanations (Chichewa + English Equivalents) */}
              {lesson.terminology?.length > 0 && (
                <section className="surface-card p-4 mb-4">
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }} className="mb-3">
                    {ui.terminologyHeading}
                  </h2>
                  <div className="table-responsive">
                    <table className="table mb-0" style={{ fontSize: '0.9rem' }}>
                      <thead>
                        <tr>
                          <th>Term</th>
                          <th>English Equivalent</th>
                          <th>Tanthauzo mu Chichewa</th>
                        </tr>
                      </thead>
                      <tbody>
                        {lesson.terminology.map((t, idx) => (
                          <tr key={idx}>
                            <td style={{ fontWeight: 700, color: 'var(--color-primary)' }}><FormattedText text={t.term} inline /></td>
                            <td><FormattedText text={t.english} inline /></td>
                            <td><FormattedText text={t.chichewa} inline /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* 7. Syntax Rules & Language Notes */}
              {lesson.syntaxNotes && (
                <section id="sec-syntax" className="surface-card-alt p-4 mb-4">
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 800 }} className="mb-2">
                    {ui.syntaxHeading}
                  </h2>
                  <div className="mb-0" style={{ fontFamily: 'ui-monospace, monospace', fontSize: '0.88rem', color: 'var(--text-main)' }}>
                    <FormattedText text={lesson.syntaxNotes} />
                  </div>
                </section>
              )}

              {/* Optional Interactive Binary Lab for CS lessons */}
              {showBinarySim && <BinaryVisualizer />}

              {/* 8. Code Examples + Integrated Live Sandbox */}
              {lesson.codeExample && (
                <section id="sec-codelab" className="mb-4">
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }} className="mb-2">
                    {ui.sandboxSectionHeading}
                  </h2>
                  <CodePlayground
                    key={`${course.slug}-${lesson.slug}-main`}
                    initialCode={lesson.codeExample}
                    sandboxType={lesson.sandboxType || course.sandboxType}
                    title={`${language === 'en' ? 'Try Live Code' : 'Yesezani Code'}: ${stripFormatting(lesson.title)}`}
                    solutionCode={lesson.exercises?.[0]?.solution || ''}
                  />
                </section>
              )}

              {/* 9. Line-by-Line Code Explanations & 10. Expected Output */}
              <div className="row g-3 mb-4">
                {lesson.lineByLine?.length > 0 && (
                  <div className="col-lg-7">
                    <section className="surface-card p-4 h-100">
                      <h2 style={{ fontSize: '1.12rem', fontWeight: 800 }} className="mb-3">
                        {ui.lineByLineHeading}
                      </h2>
                      <div className="d-flex flex-column gap-2">
                        {lesson.lineByLine.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-2 rounded-2"
                            style={{ backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)' }}
                          >
                            <code style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.84rem' }}>
                              {item.line}
                            </code>
                            <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                              <FormattedText text={item.meaning} inline />
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                )}

                {lesson.expectedOutput && (
                  <div className="col-lg-5">
                    <section className="surface-card p-4 h-100">
                      <h2 style={{ fontSize: '1.12rem', fontWeight: 800 }} className="mb-3">
                        {ui.expectedOutputHeading}
                      </h2>
                      <pre
                        className="p-3 rounded-2 mb-0"
                        style={{
                          backgroundColor: '#070d1a',
                          color: '#e2e8f0',
                          fontSize: '0.84rem',
                          whiteSpace: 'pre-wrap'
                        }}
                      >
                        {lesson.expectedOutput}
                      </pre>
                    </section>
                  </div>
                )}
              </div>

              {/* 11. Applied Practice Lab */}
              {lesson.practicalDemo?.scenarioTitle && (
                <section className="surface-card p-4 mb-4">
                  <span className="section-kicker-orange mb-1">{ui.practicalDemoKicker}</span>
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }} className="mb-2">
                    <FormattedText text={lesson.practicalDemo.scenarioTitle} inline />
                  </h2>
                  {lesson.practicalDemo.steps?.length > 0 && (
                    <ol className="ps-3 mb-3" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      {lesson.practicalDemo.steps.map((st, idx) => (
                        <li key={idx}><FormattedText text={st} inline /></li>
                      ))}
                    </ol>
                  )}
                  {lesson.practicalDemo.code && (
                    <CodePlayground
                      key={`${course.slug}-${lesson.slug}-practice`}
                      initialCode={lesson.practicalDemo.code}
                      sandboxType={lesson.sandboxType || course.sandboxType}
                      title={language === 'en' ? 'Applied Engineering Practice' : 'Yesezani Ntchito Yeniyeni Pano'}
                    />
                  )}
                </section>
              )}

              {/* 12. Common Mistakes & 13. Troubleshooting */}
              <div className="row g-3 mb-4">
                {lesson.commonMistakes?.length > 0 && (
                  <div className="col-md-5">
                    <section className="surface-card p-4 h-100">
                      <h2 style={{ fontSize: '1.1rem', fontWeight: 800 }} className="mb-2">
                        {ui.commonMistakesHeading}
                      </h2>
                      <ul className="ps-3 mb-0 d-flex flex-column gap-2" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                        {lesson.commonMistakes.map((m, idx) => (
                          <li key={idx}><FormattedText text={m} inline /></li>
                        ))}
                      </ul>
                    </section>
                  </div>
                )}

                {lesson.troubleshooting?.length > 0 && (
                  <div className="col-md-7">
                    <section className="surface-card p-4 h-100">
                      <h2 style={{ fontSize: '1.1rem', fontWeight: 800 }} className="mb-2">
                        {ui.troubleshootingHeading}
                      </h2>
                      <div className="d-flex flex-column gap-2">
                        {lesson.troubleshooting.map((tr, idx) => (
                          <div
                            key={idx}
                            className="p-2 rounded-2"
                            style={{ backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)', fontSize: '0.86rem' }}
                          >
                            <div><strong style={{ color: 'var(--color-accent)' }}>{language === 'en' ? 'Issue:' : 'Vuto:'}</strong> <FormattedText text={tr.symptom} inline /></div>
                            <div><strong>{language === 'en' ? 'Cause:' : 'Chomwe Chayambitsa:'}</strong> <FormattedText text={tr.cause} inline /></div>
                            <div><strong style={{ color: 'var(--color-primary)' }}>{language === 'en' ? 'Fix:' : 'Njira Yokonza:'}</strong> <FormattedText text={tr.fix} inline /></div>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                )}
              </div>

              {/* 14. Practice Exercises */}
              {lesson.exercises?.length > 0 && (
                <section id="sec-exercises" className="surface-card p-4 mb-4">
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }} className="mb-3">
                    {ui.exercisesHeading}
                  </h2>
                  <div className="d-flex flex-column gap-3">
                    {lesson.exercises.map((ex, idx) => {
                      const exKey = `${course.slug}/${lesson.slug}/${idx}`
                      const isOpen = Boolean(revealedExercises[exKey])
                      return (
                        <div
                          key={exKey}
                          className="p-3 rounded-3"
                          style={{ backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)' }}
                        >
                          <p className="mb-2" style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                            {language === 'en' ? 'Exercise' : 'Ntchito'} {idx + 1}: <FormattedText text={ex.prompt} inline />
                          </p>
                          <button
                            type="button"
                            onClick={() => setRevealedExercises((p) => ({ ...p, [exKey]: !p[exKey] }))}
                            className="btn btn-brand-outline btn-sm py-1 px-2"
                            style={{ minHeight: '30px', fontSize: '0.78rem' }}
                          >
                            {isOpen ? ui.hideAnswer : ui.showAnswer}
                          </button>
                          {isOpen && ex.solution && (
                            <pre
                              className="p-2 rounded-2 mt-2 mb-0"
                              style={{ backgroundColor: '#070d1a', color: '#e2e8f0', fontSize: '0.82rem', overflowX: 'auto' }}
                            >
                              {ex.solution}
                            </pre>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </section>
              )}

              {/* 15. Interactive Quiz */}
              <div id="sec-quiz">
                <QuizWidget key={`${course.slug}-${lesson.slug}-quiz`} courseSlug={course.slug} lessonSlug={lesson.slug} questions={lesson.quiz} />
              </div>

              {/* 16. Assessment / Mini-Challenge */}
              {lesson.assessment?.title && (
                <section className="surface-card-alt p-4 mb-4">
                  <span className="section-kicker mb-1">Mini-Project Assessment</span>
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }} className="mb-2">
                    <FormattedText text={lesson.assessment.title} inline />
                  </h2>
                  <div className="mb-2" style={{ color: 'var(--text-muted)' }}>
                    <FormattedText text={lesson.assessment.prompt} />
                  </div>
                  {lesson.assessment.passingCriteria?.length > 0 && (
                    <ul className="ps-3 mb-0" style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                      {lesson.assessment.passingCriteria.map((c, idx) => (
                        <li key={idx}><FormattedText text={c} inline /></li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {/* Mark Complete & Prev / Next Lesson Controls */}
              <div className="surface-card p-4 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
                <button
                  type="button"
                  onClick={() => markLessonComplete(course.slug, lesson.slug, lesson.title, !isCompleted)}
                  className={`btn ${isCompleted ? 'btn-brand-primary' : 'btn-brand-accent'}`}
                >
                  <i className={`bi ${isCompleted ? 'bi-check-circle-fill' : 'bi-check2-all'}`}></i>
                  <span>{isCompleted ? ui.markedComplete : ui.markComplete}</span>
                </button>

                <div className="d-flex flex-wrap gap-2">
                  {prevLesson && (
                    <Link to={`/learn/${course.slug}/${prevLesson.slug}`} className="btn btn-brand-outline">
                      <i className="bi bi-arrow-left"></i>
                      <span>{ui.prevLesson}</span>
                    </Link>
                  )}
                  {nextLesson ? (
                    <Link
                      to={`/learn/${course.slug}/${nextLesson.slug}`}
                      onClick={() => markLessonComplete(course.slug, lesson.slug, lesson.title, true)}
                      className="btn btn-brand-primary"
                    >
                      <span>{ui.nextLesson}</span>
                      <i className="bi bi-arrow-right"></i>
                    </Link>
                  ) : (
                    <Link to={`/learn/${course.slug}`} className="btn btn-brand-primary">
                      <span>{ui.certCapstoneBtn}</span>
                      <i className="bi bi-award"></i>
                    </Link>
                  )}
                </div>
              </div>

              {/* 17. Further Reading & 18. Verified References / Citations */}
              <section id="sec-references" className="surface-card p-4">
                <div className="row g-3">
                  {lesson.furtherReading?.length > 0 && (
                    <div className="col-md-6">
                      <h2 style={{ fontSize: '1.02rem', fontWeight: 800 }} className="mb-2">
                        {ui.furtherReadingHeading}
                      </h2>
                      <ul className="ps-3 mb-0" style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                        {lesson.furtherReading.map((fr, idx) => (
                          <li key={idx}>{fr}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="col-md-6">
                    <h2 style={{ fontSize: '1.02rem', fontWeight: 800 }} className="mb-2">
                      {ui.citationsHeading}
                    </h2>
                    <ul className="ps-3 mb-2" style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                      {(lesson.references || []).map((ref, idx) => (
                        <li key={idx}>
                          <a href={ref.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)' }}>
                            {ref.label}
                          </a>{' '}
                          <span style={{ color: 'var(--text-subtle)' }}>({ref.type})</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/learn/licensing" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                      {ui.openRegistry} &rarr;
                    </Link>
                  </div>
                </div>
              </section>
            </article>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default LessonPage
