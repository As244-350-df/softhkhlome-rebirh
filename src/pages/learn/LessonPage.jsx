import React, { useEffect, useState, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import CodePlayground from '../../components/academy/CodePlayground'
import QuizWidget from '../../components/academy/QuizWidget'
import BinaryVisualizer from '../../components/academy/BinaryVisualizer'
import { renderEducationalComponent } from '../../components/academy/educationalRenderer'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import FormattedText from '../../components/academy/FormattedText'
import { stripFormatting } from '../../utils/formatText'
import { useAcademy } from '../../context/academyContext'
import {
  getLessonBySlug,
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
    recordVisit,
    setStudyContext,
    openTutor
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

  useEffect(() => {
    if (!resolved) return
    const locCourse = localizeCourse(resolved.course, language)
    const locLesson = localizeLesson(resolved.lesson, language, resolved.course)
    const parentMod = resolved.course.modules?.find((m) => m.id === resolved.lesson.moduleId)
    const explanationSummary = (locLesson.explanationSections || [])
      .slice(0, 3)
      .map((s) => `${stripFormatting(s.heading)}: ${stripFormatting(s.body)}`)
      .join('\n')

    setStudyContext({
      pageType: 'lesson',
      language,
      route: `/learn/${resolved.course.slug}/${resolved.lesson.slug}`,
      courseTitle: locCourse.chichewaTitle || locCourse.title,
      courseSlug: resolved.course.slug,
      stageTitle: language === 'en' ? parentMod?.stageTitleEn || '' : parentMod?.stageTitle || '',
      unitTitle: language === 'en' ? parentMod?.titleEn || parentMod?.title || '' : parentMod?.title || '',
      unitTier: parentMod?.tier || locLesson.level || '',
      lessonTitle: stripFormatting(locLesson.title),
      lessonSlug: locLesson.slug,
      lessonLevel: locLesson.level || '',
      introduction: stripFormatting(locLesson.introduction || ''),
      whatIsIt: stripFormatting(locLesson.beginnerGuide?.whatIsIt || ''),
      realLifeAnalogy: stripFormatting(locLesson.beginnerGuide?.realLifeAnalogy || ''),
      explanationSummary,
      syntaxNotes: stripFormatting(locLesson.syntaxNotes || ''),
      lessonCode: locLesson.codeExample || '',
      expectedOutput: locLesson.expectedOutput || '',
      commonMistakes: (locLesson.commonMistakes || []).map((m) => stripFormatting(m)),
      sandboxType: locLesson.sandboxType || resolved.course.sandboxType || ''
    })
  }, [resolved, language, setStudyContext])

  if (!resolved) {
    return (
      <>
        <Helmet>
          <title>Lesson Not Found – Softkhlome Academy</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <NavBar />
        <main className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)', minHeight: '60vh' }}>
          <div className="container text-center" style={{ maxWidth: '580px' }}>
            <span className="section-kicker-orange">404</span>
            <h1 className="section-title mb-3">
              {language === 'en' ? 'Lesson Not Found' : 'Phunziro Silinapezeke'}
            </h1>
            <p className="mb-4" style={{ color: 'var(--bs-secondary-color)' }}>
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
    { id: 'sec-syntax', label: 'Syntax', show: Boolean(lesson.syntaxNotes) },
    { id: 'sec-codelab', label: 'Code Lab', show: Boolean(lesson.codeExample) },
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
              className="pt-3 pb-1"
              style={{
                fontSize: '0.71rem',
                fontWeight: 800,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'var(--bs-link-color)',
                borderBottom: '1px solid var(--bs-border-color)'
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
          <div className="d-flex align-items-center justify-content-between gap-1 mb-1">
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
                color: isCurrentModule ? 'var(--brand-accent)' : 'var(--bs-secondary-color)',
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
              style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--bs-link-color)', textDecoration: 'none' }}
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
                    className={`p-2 rounded-2 text-decoration-none d-flex align-items-start gap-2 ${active ? 'sk-cobalt-woven' : ''}`}
                    style={{
                      backgroundColor: active ? undefined : 'transparent',
                      color: active ? '#FFFFFF' : 'var(--bs-secondary-color)',
                      fontSize: '0.82rem',
                      fontWeight: active ? 700 : 500
                    }}
                  >
                    <i
                      className={`bi ${done ? 'bi-check-circle-fill' : 'bi-circle'}`}
                      style={{
                        color: active ? '#7DD3FC' : done ? 'var(--color-success)' : 'var(--bs-secondary-color)',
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

  const canonicalUrl = `https://softkhlome.vercel.app/learn/${course.slug}/${lesson.slug}`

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
                isPartOf: `https://softkhlome.vercel.app/learn/${course.slug}`
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.vercel.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: 'https://softkhlome.vercel.app/learn' },
                  { '@type': 'ListItem', position: 3, name: course.title, item: `https://softkhlome.vercel.app/learn/${course.slug}` },
                  { '@type': 'ListItem', position: 4, name: stripFormatting(lesson.title), item: canonicalUrl }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        <AcademyNavigator activeCategorySlug={course.category} activeCourseSlug={course.slug} />

        <div className="container py-4 py-lg-5" style={{ maxWidth: '1200px' }}>
          {/* Open Hairline Top Workspace Bar */}
          <div className="pb-3 mb-4 sk-hairline-bottom d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div className="d-flex flex-wrap align-items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileOutlineOpen(true)}
                className="btn btn-brand-outline btn-sm py-1 px-2 d-lg-none"
                style={{ minHeight: '34px', fontSize: '0.8rem' }}
              >
                <i className="bi bi-list-ul" aria-hidden="true"></i>
                <span>{ui.courseOutlineBtn}</span>
              </button>
              <Link
                to={`/learn/${course.slug}`}
                className="btn btn-brand-outline btn-sm py-1 px-2"
                style={{ minHeight: '34px', fontSize: '0.8rem' }}
              >
                <i className="bi bi-arrow-left" aria-hidden="true"></i>
                <span>{course.title}</span>
              </Link>
              <span className="tabular-nums" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--bs-secondary-color)' }}>
                {ui.lessonLabel} {lessonNumber}/{totalLessons} · {coursePercent}% {ui.completedStat}
              </span>
            </div>

            <div className="d-flex flex-wrap align-items-center gap-2">
              <LanguageSwitch compact />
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
                  backgroundColor: 'var(--bs-body-bg)',
                  borderRight: '1px solid var(--bs-border-color)',
                  overflowY: 'auto'
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="d-flex align-items-center justify-content-between pb-2 mb-2 sk-hairline-bottom">
                  <Link
                    to={`/learn/${course.slug}`}
                    onClick={() => setMobileOutlineOpen(false)}
                    className="text-decoration-none"
                    style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--bs-body-color)' }}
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
                    style={{ backgroundColor: 'var(--bg-surface-soft)', borderColor: 'var(--border-strong)', color: 'var(--bs-secondary-color)' }}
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

          <div className="row g-5 align-items-start">
            {/* Desktop Sticky Open Hairline Course Outline Sidebar */}
            <aside
              className="col-lg-3 d-none d-lg-block"
              style={{
                borderRight: '1px solid var(--bs-border-color)',
                position: 'sticky',
                top: '5.5rem',
                maxHeight: 'calc(100vh - 6.5rem)',
                overflowY: 'auto'
              }}
            >
              <div className="pb-3 mb-3 sk-hairline-bottom">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <Link
                    to={`/learn/${course.slug}`}
                    className="text-decoration-none"
                    style={{ fontWeight: 800, fontSize: '0.94rem', color: 'var(--bs-body-color)' }}
                  >
                    {course.title}
                  </Link>
                  <span className="tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                    {completedInCourse.length}/{totalLessons}
                  </span>
                </div>
                <div style={{ height: '4px', borderRadius: '3px', backgroundColor: 'var(--bg-surface-soft)', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${coursePercent}%`,
                      height: '100%',
                      backgroundColor: coursePercent === 100 ? 'var(--color-success)' : 'var(--bs-primary)'
                    }}
                  />
                </div>
              </div>

              <div className="mb-3">
                <input
                  type="search"
                  className="form-control form-control-sm"
                  value={sidebarFilter}
                  onChange={(e) => setSidebarFilter(e.target.value)}
                  placeholder={ui.filterLessonsPlaceholder}
                  aria-label={ui.filterLessonsPlaceholder}
                />
              </div>

              <div className="d-flex flex-column gap-3 pb-4">{renderSidebarModules(false)}</div>
            </aside>

            {/* Open Textbook Lesson Reading Flow */}
            <article className="col-lg-9" style={{ minWidth: 0 }}>
              {/* 1. Open Editorial Masthead */}
              <header className="pb-4 mb-2 sk-hairline-bottom">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 pb-3 mb-3 sk-hairline-bottom">
                  <div className="tabular-nums d-flex flex-wrap align-items-center gap-2" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-link-color)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    <span>
                      {ui.lessonLabel} {lessonNumber} / {totalLessons}
                    </span>
                    <span style={{ color: 'var(--bs-secondary-color)' }}>·</span>
                    <Link
                      to={`/learn/${course.slug}/module/${rawLesson.moduleId}`}
                      className="text-decoration-none"
                      style={{ color: 'var(--bs-link-color)' }}
                    >
                      {ui.moduleLabel} {rawLesson.moduleOrder || 1}
                    </Link>
                    {(rawLesson.sectionTitle || rawLesson.sectionTitleEn) && (
                      <>
                        <span style={{ color: 'var(--bs-secondary-color)' }}>·</span>
                        <span style={{ color: 'var(--bs-secondary-color)' }}>
                          {language === 'en' ? rawLesson.sectionTitleEn || rawLesson.sectionTitle : rawLesson.sectionTitle || rawLesson.sectionTitleEn}
                        </span>
                      </>
                    )}
                    <span style={{ color: 'var(--bs-secondary-color)' }}>·</span>
                    <span style={{ color: 'var(--bs-secondary-color)' }}>{lesson.level}</span>
                    <span style={{ color: 'var(--bs-secondary-color)' }}>·</span>
                    <span style={{ color: 'var(--bs-secondary-color)' }}>{lesson.duration}</span>
                  </div>

                  <div className="d-flex flex-wrap align-items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openTutor()}
                      className="btn btn-brand-outline btn-sm py-1 px-2"
                      style={{ minHeight: '32px', fontSize: '0.78rem' }}
                    >
                      <i className="bi bi-chat-square-text" style={{ color: 'var(--bs-link-color)' }}></i>
                      <span>{language === 'en' ? 'Ask Tutor' : 'Funsani Tutor'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleBookmarkLesson(course.slug, lesson.slug, lesson.title)}
                      className="btn btn-brand-outline btn-sm py-1 px-2"
                      style={{ minHeight: '32px', fontSize: '0.78rem' }}
                    >
                      <i className={`bi ${isBookmarked ? 'bi-bookmark-fill text-accent' : 'bi-bookmark'}`}></i>
                      <span>{isBookmarked ? ui.bookmarkedBtn : ui.bookmarkBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => markLessonComplete(course.slug, lesson.slug, lesson.title, !isCompleted)}
                      className="btn btn-sm py-1 px-2"
                      style={{
                        minHeight: '32px',
                        fontSize: '0.78rem',
                        backgroundColor: isCompleted ? 'var(--color-success)' : 'var(--bs-primary)',
                        borderColor: isCompleted ? 'var(--color-success)' : 'var(--bs-primary)',
                        color: '#FFFFFF',
                        fontWeight: 600
                      }}
                    >
                      <i className={`bi ${isCompleted ? 'bi-check-circle-fill' : 'bi-check-circle'}`}></i>
                      <span>{isCompleted ? ui.markedComplete : ui.markComplete}</span>
                    </button>
                  </div>
                </div>

                <h1 className="mb-3" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.15 }}>
                  <FormattedText text={lesson.title} inline />
                </h1>

                <div className="lead mb-4" style={{ maxWidth: '68ch', color: 'var(--bs-secondary-color)' }}>
                  <FormattedText text={lesson.introduction} />
                </div>

                {sectionAnchors.length > 0 && (
                  <div className="pt-3 sk-hairline-top d-flex flex-wrap align-items-center gap-1">
                    <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--bs-secondary-color)', marginRight: '0.35rem' }}>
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

              {/* 3. Objectives & 4. Prerequisites as Open Ruled Columns */}
              <div className="row g-0 py-3">
                <section className="col-md-7 sk-ruled-col" style={{ paddingLeft: 0 }}>
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--bs-link-color)' }} className="mb-2">
                    {ui.objectivesHeading}
                  </h2>
                  <ul className="ps-3 mb-0 d-flex flex-column gap-2" style={{ fontSize: '0.92rem', color: 'var(--bs-secondary-color)', lineHeight: 1.6 }}>
                    {lesson.objectives.map((obj, idx) => (
                      <li key={idx}><FormattedText text={obj} inline /></li>
                    ))}
                  </ul>
                </section>
                <section className="col-md-5 sk-ruled-col">
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 800 }} className="mb-2">
                    {ui.prereqHeading}
                  </h2>
                  <ul className="ps-3 mb-0 d-flex flex-column gap-2" style={{ fontSize: '0.92rem', color: 'var(--bs-secondary-color)', lineHeight: 1.6 }}>
                    {lesson.prerequisites.map((pre, idx) => (
                      <li key={idx}><FormattedText text={pre} inline /></li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* 4b. Simple Beginner Guide & Interactive Visual Flow Diagram */}
              {lesson.beginnerGuide && (
                <>
                  {renderEducationalComponent(
                    {
                      id: `${lesson.slug}-beginner-explanation`,
                      type: 'explanation',
                      sectionId: 'sec-visual-guide',
                      title: ui.beginnerGuideHeading,
                      whatIsIt: lesson.beginnerGuide.whatIsIt,
                      realLifeAnalogy: lesson.beginnerGuide.realLifeAnalogy,
                      steps: lesson.beginnerGuide.howItWorksSteps || []
                    },
                    { language }
                  )}
                  {lesson.beginnerGuide.diagramType &&
                    renderEducationalComponent(
                      {
                        id: `${lesson.slug}-flow-diagram`,
                        type: 'flow-diagram',
                        guide: lesson.beginnerGuide
                      },
                      { language }
                    )}
                </>
              )}

              {/* 5. Detailed Explanation Open Prose Section */}
              <section id="sec-explanation" className="sk-lesson-section">
                <span className="section-kicker-orange">{language === 'en' ? 'Deep Dive' : 'Kufotokoza Mwatsatanetsatane'}</span>
                <h2 style={{ fontSize: 'clamp(1.3rem, 2.3vw, 1.6rem)', fontWeight: 800 }} className="mb-4">
                  {ui.detailedExplHeading}
                </h2>
                <div className="d-flex flex-column gap-4" style={{ maxWidth: '72ch' }}>
                  {lesson.explanationSections.map((sec, idx) => (
                    <div key={idx}>
                      <h3 style={{ fontSize: '1.12rem', fontWeight: 700, color: 'var(--bs-link-color)' }} className="mb-2">
                        <FormattedText text={sec.heading} inline />
                      </h3>
                      <div className="mb-0" style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72, fontSize: '0.96rem' }}>
                        <FormattedText text={sec.body} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Terminology Explanations (Chichewa + English Equivalents) */}
              {lesson.terminology?.length > 0 && (
                <section className="sk-lesson-section">
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }} className="mb-3">
                    {ui.terminologyHeading}
                  </h2>
                  <div className="table-responsive">
                    <table className="table align-middle mb-0" style={{ fontSize: '0.9rem' }}>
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
                            <td style={{ fontWeight: 700, color: 'var(--bs-link-color)' }}><FormattedText text={t.term} inline /></td>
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
                <section id="sec-syntax" className="sk-lesson-section-accent my-4">
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }} className="mb-2">
                    {ui.syntaxHeading}
                  </h2>
                  <div
                    className="mb-0"
                    style={{
                      fontFamily: 'ui-monospace, monospace',
                      fontSize: '0.88rem',
                      color: 'var(--bs-body-color)',
                      overflowX: 'auto',
                      wordBreak: 'break-word'
                    }}
                  >
                    <FormattedText text={lesson.syntaxNotes} />
                  </div>
                </section>
              )}

              {/* Optional Interactive Binary Lab for CS lessons */}
              {showBinarySim && <BinaryVisualizer />}

              {/* 8. Code Examples + Integrated Live Sandbox + Line-by-Line Walkthrough */}
              {lesson.codeExample &&
                renderEducationalComponent(
                  {
                    id: `${course.slug}-${lesson.slug}-main-code`,
                    type: 'code-block',
                    sectionId: 'sec-codelab',
                    heading: ui.sandboxSectionHeading,
                    title: `${language === 'en' ? 'Try Live Code' : 'Yesezani Code'}: ${stripFormatting(lesson.title)}`,
                    code: lesson.codeExample,
                    sandboxType: lesson.sandboxType || course.sandboxType,
                    solutionCode: lesson.exercises?.[0]?.solution || '',
                    lineByLine: lesson.lineByLine || [],
                    expectedOutput: lesson.expectedOutput || '',
                    interactive: true
                  },
                  { language }
                )}

              {/* 11. Applied Practice Lab */}
              {lesson.practicalDemo?.scenarioTitle && (
                <section className="sk-lesson-section">
                  <span className="section-kicker-orange mb-1">{ui.practicalDemoKicker}</span>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }} className="mb-3">
                    <FormattedText text={lesson.practicalDemo.scenarioTitle} inline />
                  </h2>
                  {lesson.practicalDemo.steps?.length > 0 && (
                    <ol className="ps-3 mb-3" style={{ fontSize: '0.92rem', color: 'var(--bs-secondary-color)', lineHeight: 1.65 }}>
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

              {/* 12. Common Mistakes & 13. Troubleshooting Open 2-Column Split */}
              {(lesson.commonMistakes?.length > 0 || lesson.troubleshooting?.length > 0) && (
                <div className="sk-lesson-section">
                  <div className="row g-0">
                    {lesson.commonMistakes?.length > 0 && (
                      <section className="col-md-5 sk-ruled-col" style={{ paddingLeft: 0 }}>
                        <h2 style={{ fontSize: '1.12rem', fontWeight: 800 }} className="mb-3">
                          {ui.commonMistakesHeading}
                        </h2>
                        <ul className="ps-3 mb-0 d-flex flex-column gap-2" style={{ fontSize: '0.9rem', color: 'var(--bs-secondary-color)', lineHeight: 1.6 }}>
                          {lesson.commonMistakes.map((m, idx) => (
                            <li key={idx}><FormattedText text={m} inline /></li>
                          ))}
                        </ul>
                      </section>
                    )}

                    {lesson.troubleshooting?.length > 0 && (
                      <section className="col-md-7 sk-ruled-col">
                        <h2 style={{ fontSize: '1.12rem', fontWeight: 800 }} className="mb-3">
                          {ui.troubleshootingHeading}
                        </h2>
                        <div>
                          {lesson.troubleshooting.map((tr, idx) => (
                            <div
                              key={idx}
                              className="py-2"
                              style={{
                                borderTop: idx > 0 ? '1px solid var(--bs-border-color)' : 'none',
                                fontSize: '0.88rem',
                                lineHeight: 1.55
                              }}
                            >
                              <div><strong style={{ color: 'var(--color-danger)' }}>{language === 'en' ? 'Issue:' : 'Vuto:'}</strong> <FormattedText text={tr.symptom} inline /></div>
                              <div><strong>{language === 'en' ? 'Cause:' : 'Chomwe Chayambitsa:'}</strong> <FormattedText text={tr.cause} inline /></div>
                              <div><strong style={{ color: 'var(--color-success)' }}>{language === 'en' ? 'Fix:' : 'Njira Yokonza:'}</strong> <FormattedText text={tr.fix} inline /></div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>
                </div>
              )}

              {/* 14. Practice Exercises */}
              {lesson.exercises?.length > 0 && (
                <section id="sec-exercises" className="sk-lesson-section">
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }} className="mb-3">
                    {ui.exercisesHeading}
                  </h2>
                  <div>
                    {lesson.exercises.map((ex, idx) => {
                      const exKey = `${course.slug}/${lesson.slug}/${idx}`
                      const isOpen = Boolean(revealedExercises[exKey])
                      return (
                        <div
                          key={exKey}
                          className="sk-editorial-row py-3"
                        >
                          <p className="mb-2" style={{ fontWeight: 600, color: 'var(--bs-body-color)' }}>
                            <span className="tabular-nums me-2" style={{ color: 'var(--bs-link-color)' }}>
                              0{idx + 1}.
                            </span>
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
                              className="p-3 rounded-2 mt-2 mb-0"
                              style={{
                                backgroundColor: '#060913',
                                color: '#e2e8f0',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.82rem',
                                overflowX: 'auto',
                                maxWidth: '100%'
                              }}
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

              {/* 16. Assessment / Mini-Challenge Cobalt Banner */}
              {lesson.assessment?.title && (
                <section className="sk-cobalt-woven p-4 p-md-5 rounded-3 my-4">
                  <div className="d-flex align-items-center justify-content-between pb-2 mb-3 sk-cobalt-hairline-bottom">
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7DD3FC' }}>
                      Mini-Project Assessment
                    </span>
                    <i className="bi bi-award" style={{ color: '#7DD3FC', fontSize: '1.1rem' }}></i>
                  </div>
                  <h2 style={{ fontSize: '1.22rem', fontWeight: 800, color: '#FFFFFF' }} className="mb-2">
                    <FormattedText text={lesson.assessment.title} inline />
                  </h2>
                  <div className="mb-3" style={{ color: 'rgba(255,255,255,0.9)' }}>
                    <FormattedText text={lesson.assessment.prompt} />
                  </div>
                  {lesson.assessment.passingCriteria?.length > 0 && (
                    <ul className="ps-3 mb-0" style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.88)' }}>
                      {lesson.assessment.passingCriteria.map((c, idx) => (
                        <li key={idx}><FormattedText text={c} inline /></li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {/* Mark Complete & Prev / Next Lesson Controls */}
              <div className="py-4 my-3 sk-hairline-top sk-hairline-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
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
              <section id="sec-references" className="pt-3">
                <div className="row g-0">
                  {lesson.furtherReading?.length > 0 && (
                    <div className="col-md-6 sk-ruled-col" style={{ paddingLeft: 0 }}>
                      <h2 style={{ fontSize: '1.05rem', fontWeight: 800 }} className="mb-2">
                        {ui.furtherReadingHeading}
                      </h2>
                      <ul className="ps-3 mb-0" style={{ fontSize: '0.86rem', color: 'var(--bs-secondary-color)' }}>
                        {lesson.furtherReading.map((fr, idx) => (
                          <li key={idx}>{fr}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className={lesson.furtherReading?.length > 0 ? 'col-md-6 sk-ruled-col' : 'col-12 sk-ruled-col'}>
                    <h2 style={{ fontSize: '1.05rem', fontWeight: 800 }} className="mb-2">
                      {ui.citationsHeading}
                    </h2>
                    <ul className="ps-3 mb-2" style={{ fontSize: '0.86rem', color: 'var(--bs-secondary-color)' }}>
                      {(lesson.references || []).map((ref, idx) => (
                        <li key={idx}>
                          <a href={ref.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--bs-link-color)' }}>
                            {ref.label}
                          </a>{' '}
                          <span style={{ color: 'var(--bs-secondary-color)' }}>({ref.type})</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/learn/licensing" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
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
