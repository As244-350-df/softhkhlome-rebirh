import React, { useState, useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyBreadcrumbs from '../../components/academy/AcademyBreadcrumbs'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import CertificateModal from '../../components/academy/CertificateModal'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import FormattedText from '../../components/academy/FormattedText'
import { stripFormatting } from '../../utils/formatText'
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
  const [syllabusUi, setSyllabusUi] = useState({
    slug: courseSlug,
    lessonFilter: '',
    statusFilter: 'all',
    tierFilter: 'all',
    overrides: {}
  })

  const lessonFilter = syllabusUi.slug === courseSlug ? syllabusUi.lessonFilter : ''
  const statusFilter = syllabusUi.slug === courseSlug ? syllabusUi.statusFilter : 'all'
  const tierFilter = syllabusUi.slug === courseSlug ? syllabusUi.tierFilter : 'all'
  const moduleOverrides = useMemo(
    () => (syllabusUi.slug === courseSlug ? syllabusUi.overrides : {}),
    [syllabusUi, courseSlug]
  )

  const setLessonFilter = (val) =>
    setSyllabusUi((prev) => ({
      slug: courseSlug,
      lessonFilter: val,
      statusFilter: prev.slug === courseSlug ? prev.statusFilter : 'all',
      tierFilter: prev.slug === courseSlug ? prev.tierFilter : 'all',
      overrides: prev.slug === courseSlug ? prev.overrides : {}
    }))

  const setStatusFilter = (val) =>
    setSyllabusUi((prev) => ({
      slug: courseSlug,
      lessonFilter: prev.slug === courseSlug ? prev.lessonFilter : '',
      statusFilter: val,
      tierFilter: prev.slug === courseSlug ? prev.tierFilter : 'all',
      overrides: prev.slug === courseSlug ? prev.overrides : {}
    }))

  const setTierFilter = (val) =>
    setSyllabusUi((prev) => ({
      slug: courseSlug,
      lessonFilter: prev.slug === courseSlug ? prev.lessonFilter : '',
      statusFilter: prev.slug === courseSlug ? prev.statusFilter : 'all',
      tierFilter: val,
      overrides: prev.slug === courseSlug ? prev.overrides : {}
    }))

  const resetSyllabusFilters = () =>
    setSyllabusUi((prev) => ({
      slug: courseSlug,
      lessonFilter: '',
      statusFilter: 'all',
      tierFilter: 'all',
      overrides: prev.slug === courseSlug ? prev.overrides : {}
    }))

  const activeCourseSlug = rawCourse?.slug
  const activeCourseTitle = rawCourse?.title
  const completedList = useMemo(
    () => (course ? state.completedLessons[course.slug] || [] : []),
    [course, state.completedLessons]
  )
  const tierCounts = useMemo(() => {
    const counts = {
      all: course?.modules?.length || 0,
      Beginner: 0,
      Intermediate: 0,
      Advanced: 0,
      Professional: 0
    }
    for (const mod of course?.modules || []) {
      if (Object.prototype.hasOwnProperty.call(counts, mod.tier)) {
        counts[mod.tier]++
      }
    }
    return counts
  }, [course])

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
  const nextIncompleteLesson = allLessons.find((l) => !completedList.includes(l.slug)) || allLessons[0]
  const progress = getCourseProgress(rawCourse)
  const isBookmarked = state.bookmarkedCourses.includes(course.slug)
  const sources = getSourcesForCourse(course)
  const canonicalUrl = `https://softkhlome.web.app/learn/${course.slug}`

  const normalizedQuery = lessonFilter.trim().toLowerCase()
  const indexedModules = course.modules.map((mod, idx) => ({ mod, origIndex: idx }))
  const visibleIndexedModules =
    tierFilter === 'all'
      ? indexedModules
      : indexedModules.filter(({ mod }) => mod.tier === tierFilter)

  const defaultExpandedModId =
    visibleIndexedModules.length <= 3
      ? null
      : (
          visibleIndexedModules.find(({ mod }) =>
            (mod.lessons || []).some((l) => !completedList.includes(l.slug))
          ) || visibleIndexedModules[0]
        )?.mod.id

  const isModuleExpanded = (modId) => {
    if (Object.prototype.hasOwnProperty.call(moduleOverrides, modId)) {
      return moduleOverrides[modId]
    }
    if (visibleIndexedModules.length <= 3) return true
    return modId === defaultExpandedModId
  }

  const anyModuleOpen = visibleIndexedModules.some(({ mod }) => isModuleExpanded(mod.id))

  const toggleModuleAccordion = (modId) => {
    const currentlyOpen = isModuleExpanded(modId)
    setSyllabusUi((prev) => {
      const baseOverrides = prev.slug === courseSlug ? prev.overrides : {}
      return {
        slug: courseSlug,
        lessonFilter: prev.slug === courseSlug ? prev.lessonFilter : '',
        statusFilter: prev.slug === courseSlug ? prev.statusFilter : 'all',
        tierFilter: prev.slug === courseSlug ? prev.tierFilter : 'all',
        overrides: { ...baseOverrides, [modId]: !currentlyOpen }
      }
    })
  }

  const setAllModulesOpen = (open) => {
    setSyllabusUi((prev) => {
      const baseOverrides = prev.slug === courseSlug ? { ...prev.overrides } : {}
      visibleIndexedModules.forEach(({ mod }) => {
        baseOverrides[mod.id] = open
      })
      return {
        slug: courseSlug,
        lessonFilter: prev.slug === courseSlug ? prev.lessonFilter : '',
        statusFilter: prev.slug === courseSlug ? prev.statusFilter : 'all',
        tierFilter: prev.slug === courseSlug ? prev.tierFilter : 'all',
        overrides: baseOverrides
      }
    })
  }

  const jumpToModule = (modId) => {
    setSyllabusUi((prev) => {
      const baseOverrides = prev.slug === courseSlug ? prev.overrides : {}
      return {
        slug: courseSlug,
        lessonFilter: prev.slug === courseSlug ? prev.lessonFilter : '',
        statusFilter: prev.slug === courseSlug ? prev.statusFilter : 'all',
        tierFilter: prev.slug === courseSlug ? prev.tierFilter : 'all',
        overrides: { ...baseOverrides, [modId]: true }
      }
    })
    const el = document.getElementById(`module-${modId}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <Helmet>
        <title>{`${course.title} – Softkhlome Academy Malawi (Chichewa / English)`}</title>
        <meta name="description" content={stripFormatting(`${course.chichewaTitle}: ${course.description}`)} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${course.chichewaTitle} – Softkhlome Academy`} />
        <meta property="og:description" content={stripFormatting(course.description)} />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Course',
                '@id': `${canonicalUrl}#course`,
                name: course.chichewaTitle || course.title,
                description: stripFormatting(course.description),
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
        <AcademyNavigator activeCategorySlug={course.category} activeCourseSlug={course.slug} />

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
                <div className="lead mb-4"><FormattedText text={course.description} /></div>

                <div className="d-flex flex-wrap align-items-center gap-2">
                  {nextIncompleteLesson && (
                    <Link
                      to={`/learn/${course.slug}/${nextIncompleteLesson.slug}`}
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
                      <li key={idx}><FormattedText text={obj} inline /></li>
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

        {/* Progressive 4-Tier Syllabus */}
        <section className="py-5">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                  <h2 className="mb-0" style={{ fontSize: '1.55rem', fontWeight: 800 }}>
                    {ui.syllabusHeading}
                  </h2>
                  {progress.completedCount > 0 && (
                    <span className="tabular-nums" style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                      {progress.completedCount}/{allLessons.length} · {progress.percent}%
                    </span>
                  )}
                </div>

                {/* Progress Bar Strip */}
                {(progress.isEnrolled || progress.completedCount > 0) && (
                  <div className="surface-card p-3 mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-1" style={{ fontSize: '0.82rem' }}>
                      <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>{ui.progressLabel}</span>
                      <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                        {progress.completedCount}/{allLessons.length} ({progress.percent}%)
                      </span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '4px', backgroundColor: 'var(--bg-surface-soft)', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${progress.percent}%`,
                          height: '100%',
                          backgroundColor: progress.percent === 100 ? 'var(--color-accent)' : 'var(--color-primary)',
                          transition: 'width 240ms ease'
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Tier Tabs + Module Quick-Jump Rail + Lesson Filter & Accordion Controls */}
                <div className="surface-card p-3 mb-4 d-flex flex-column gap-3">
                  {course.modules.length > 3 && (
                    <div
                      className="segmented-control overflow-x-auto"
                      role="tablist"
                      aria-label="Filter syllabus modules by progression tier"
                      style={{ maxWidth: '100%' }}
                    >
                      {[
                        { key: 'all', label: ui.tierAllLabel, count: tierCounts.all },
                        { key: 'Beginner', label: ui.tierBeginnerLabel, count: tierCounts.Beginner },
                        { key: 'Intermediate', label: ui.tierIntermediateLabel, count: tierCounts.Intermediate },
                        { key: 'Advanced', label: ui.tierAdvancedLabel, count: tierCounts.Advanced },
                        { key: 'Professional', label: ui.tierProfessionalLabel, count: tierCounts.Professional }
                      ]
                        .filter((tab) => tab.key === 'all' || tab.count > 0)
                        .map((tab) => (
                          <button
                            key={tab.key}
                            type="button"
                            role="tab"
                            aria-selected={tierFilter === tab.key}
                            onClick={() => setTierFilter(tab.key)}
                            className={`segmented-tab tabular-nums ${tierFilter === tab.key ? 'active' : ''}`}
                            style={{ padding: '0.32rem 0.72rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                          >
                            {tab.label} ({tab.count})
                          </button>
                        ))}
                    </div>
                  )}

                  {visibleIndexedModules.length > 1 && (
                    <div
                      className="d-flex align-items-center gap-1 overflow-x-auto pb-1"
                      style={{ scrollbarWidth: 'thin' }}
                      aria-label="Quick-jump across modules"
                    >
                      {visibleIndexedModules.map(({ mod, origIndex }) => {
                        const modLessons = mod.lessons || []
                        const modDone = modLessons.filter((l) => completedList.includes(l.slug)).length
                        const isFullyDone = modLessons.length > 0 && modDone === modLessons.length
                        const isExpandedNow = isModuleExpanded(mod.id)
                        const compactLabel = course.modules.length > 12 ? `M${origIndex + 1}` : `${ui.moduleLabel} ${origIndex + 1}`
                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => jumpToModule(mod.id)}
                            className="sk-track-link tabular-nums"
                            style={{
                              border: `1px solid ${isExpandedNow ? 'var(--color-primary)' : 'var(--border-subtle)'}`,
                              backgroundColor: isExpandedNow ? 'var(--bg-surface-alt)' : 'var(--bg-surface-soft)',
                              color: isFullyDone ? 'var(--color-accent)' : isExpandedNow ? 'var(--color-primary)' : 'var(--text-muted)',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                              flexShrink: 0
                            }}
                            title={`${ui.moduleLabel} ${origIndex + 1} (${mod.tier}): ${mod.title}`}
                          >
                            {isFullyDone && <i className="bi bi-check-circle-fill" aria-hidden="true"></i>}
                            <span>{compactLabel}</span>
                          </button>
                        )
                      })}
                    </div>
                  )}

                  <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-between gap-2">
                    <div className="input-group input-group-sm" style={{ flex: '1 1 220px' }}>
                      <span
                        className="input-group-text"
                        style={{ backgroundColor: 'var(--bg-surface-soft)', borderColor: 'var(--border-strong)', color: 'var(--text-subtle)' }}
                      >
                        <i className="bi bi-search" aria-hidden="true"></i>
                      </span>
                      <input
                        type="search"
                        className="form-control form-control-sm"
                        value={lessonFilter}
                        onChange={(e) => setLessonFilter(e.target.value)}
                        placeholder={ui.filterLessonsPlaceholder}
                        aria-label={ui.filterLessonsPlaceholder}
                      />
                    </div>

                    <div className="d-flex flex-wrap align-items-center gap-2">
                      <div className="segmented-control" role="tablist" aria-label="Filter lessons by completion status">
                        <button
                          type="button"
                          onClick={() => setStatusFilter('all')}
                          className={`segmented-tab ${statusFilter === 'all' ? 'active' : ''}`}
                          style={{ padding: '0.28rem 0.65rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                        >
                          {ui.filterAll}
                        </button>
                        <button
                          type="button"
                          onClick={() => setStatusFilter('remaining')}
                          className={`segmented-tab ${statusFilter === 'remaining' ? 'active' : ''}`}
                          style={{ padding: '0.28rem 0.65rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                        >
                          {ui.filterRemaining}
                        </button>
                        <button
                          type="button"
                          onClick={() => setStatusFilter('done')}
                          className={`segmented-tab ${statusFilter === 'done' ? 'active' : ''}`}
                          style={{ padding: '0.28rem 0.65rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                        >
                          {ui.filterDone}
                        </button>
                      </div>

                      {visibleIndexedModules.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setAllModulesOpen(!anyModuleOpen)}
                          className="btn btn-brand-outline btn-sm py-1 px-2"
                          style={{ minHeight: '30px', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                        >
                          <i className={`bi ${anyModuleOpen ? 'bi-arrows-collapse' : 'bi-arrows-expand'}`} aria-hidden="true"></i>
                          <span>{anyModuleOpen ? ui.collapseAllBtn : ui.expandAllBtn}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="d-flex flex-column gap-3">
                  {(() => {
                    const renderedModules = visibleIndexedModules
                      .map(({ mod, origIndex }) => {
                        const modLessons = mod.lessons || []
                        const localizedLessons = modLessons.map((rawL) => localizeLesson(rawL, language, rawCourse))
                        const filteredModLessons = localizedLessons.filter((lesson) => {
                          const isDone = completedList.includes(lesson.slug)
                          if (statusFilter === 'done' && !isDone) return false
                          if (statusFilter === 'remaining' && isDone) return false
                          if (!normalizedQuery) return true
                          const titlePlain = stripFormatting(lesson.title).toLowerCase()
                          return (
                            titlePlain.includes(normalizedQuery) ||
                            lesson.slug.toLowerCase().includes(normalizedQuery) ||
                            (mod.title || '').toLowerCase().includes(normalizedQuery)
                          )
                        })

                        if ((normalizedQuery || statusFilter !== 'all') && filteredModLessons.length === 0) {
                          return null
                        }

                        const modDoneCount = modLessons.filter((l) => completedList.includes(l.slug)).length
                        const isOpen = Boolean(normalizedQuery || statusFilter !== 'all' || isModuleExpanded(mod.id))

                        return (
                          <div key={mod.id} id={`module-${mod.id}`} className="surface-card overflow-hidden">
                            <div
                              className="px-4 py-3 d-flex flex-wrap align-items-center justify-content-between gap-2"
                              style={{
                                backgroundColor: 'var(--bg-surface-soft)',
                                borderBottom: isOpen ? '1px solid var(--border-subtle)' : 'none'
                              }}
                            >
                              <div style={{ flex: '1 1 280px' }}>
                                <div className="d-flex align-items-center gap-2 tabular-nums" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                                  <span>{ui.moduleLabel} {origIndex + 1} · {mod.tier.toUpperCase()}</span>
                                  <span style={{ color: 'var(--text-subtle)' }}>·</span>
                                  <span style={{ color: modDoneCount === modLessons.length && modLessons.length > 0 ? 'var(--color-accent)' : 'var(--text-subtle)' }}>
                                    {modDoneCount}/{modLessons.length} {ui.lessonsLabel}
                                  </span>
                                </div>
                                <h3 className="mb-0" style={{ fontSize: '1.08rem', fontWeight: 800 }}>
                                  <Link
                                    to={`/learn/${course.slug}/module/${mod.id}`}
                                    className="text-decoration-none"
                                    style={{ color: 'var(--text-main)' }}
                                  >
                                    {mod.title}
                                  </Link>
                                </h3>
                                {mod.summary && isOpen && (
                                  <div className="mb-0 mt-1" style={{ fontSize: '0.84rem', color: 'var(--text-muted)', maxWidth: '68ch' }}>
                                    <FormattedText text={mod.summary} inline />
                                  </div>
                                )}
                              </div>
                              <div className="d-flex align-items-center gap-2 flex-shrink-0">
                                <Link
                                  to={`/learn/${course.slug}/module/${mod.id}`}
                                  className="btn btn-brand-outline btn-sm py-1 px-2"
                                  style={{ minHeight: '30px', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                                >
                                  <span>{ui.openModuleBtn}</span>
                                  <i className="bi bi-arrow-right"></i>
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => toggleModuleAccordion(mod.id)}
                                  aria-expanded={isOpen}
                                  aria-label={isOpen ? `Collapse ${mod.title}` : `Expand ${mod.title}`}
                                  className="btn btn-brand-outline btn-sm py-1 px-2"
                                  style={{ minHeight: '30px', fontSize: '0.78rem' }}
                                >
                                  <i className={`bi ${isOpen ? 'bi-chevron-up' : 'bi-chevron-down'}`} aria-hidden="true"></i>
                                </button>
                              </div>
                            </div>

                            {isOpen && (
                              <div className="list-group list-group-flush">
                                {filteredModLessons.map((lesson) => {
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
                                            {lesson.level} · {lesson.duration} · Interactive Code Lab + Quiz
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
                                          style={{ minHeight: '32px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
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
                            )}
                          </div>
                        )
                      })
                      .filter(Boolean)

                    if (renderedModules.length === 0) {
                      return (
                        <div className="surface-card p-4 text-center">
                          <p className="mb-3" style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                            {ui.noFilteredLessonsMsg}
                          </p>
                          <button
                            type="button"
                            onClick={resetSyllabusFilters}
                            className="btn btn-brand-outline btn-sm"
                          >
                            {ui.resetFiltersBtn}
                          </button>
                        </div>
                      )
                    }

                    return renderedModules
                  })()}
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
