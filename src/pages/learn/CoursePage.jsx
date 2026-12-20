import React, { useState, useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import CertificateModal from '../../components/academy/CertificateModal'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import FormattedText from '../../components/academy/FormattedText'
import { CourseOrbitMotif } from '../../components/TechArtShowcase'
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

const courseHeroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.03 }
  }
}

const courseHeroItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] }
  }
}

const STAGE_SHORT_EN = {
  1: '1. Foundations',
  2: '2. Core Logic',
  3: '3. Applied Systems',
  4: '4. Expert Mastery'
}

const STAGE_SHORT_NY = {
  1: '1. Maziko',
  2: '2. Mfundo & Logic',
  3: '3. Ntchito Zeniyeni',
  4: '4. Ukadaulo'
}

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
    recordVisit,
    setStudyContext
  } = useAcademy()

  const ui = getAcademyUi(language)
  const course = useMemo(() => localizeCourse(rawCourse, language), [rawCourse, language])
  const [syllabusUi, setSyllabusUi] = useState({
    slug: courseSlug,
    lessonFilter: '',
    statusFilter: 'all',
    stageFilter: 'all',
    sectionFilter: 'all',
    overrides: {}
  })

  const lessonFilter = syllabusUi.slug === courseSlug ? syllabusUi.lessonFilter : ''
  const statusFilter = syllabusUi.slug === courseSlug ? syllabusUi.statusFilter : 'all'
  const stageFilter = syllabusUi.slug === courseSlug ? syllabusUi.stageFilter : 'all'
  const sectionFilter = syllabusUi.slug === courseSlug ? syllabusUi.sectionFilter : 'all'
  const moduleOverrides = useMemo(
    () => (syllabusUi.slug === courseSlug ? syllabusUi.overrides : {}),
    [syllabusUi, courseSlug]
  )

  const updateSyllabusUi = (patch) =>
    setSyllabusUi((prev) => ({
      slug: courseSlug,
      lessonFilter: prev.slug === courseSlug ? prev.lessonFilter : '',
      statusFilter: prev.slug === courseSlug ? prev.statusFilter : 'all',
      stageFilter: prev.slug === courseSlug ? prev.stageFilter : 'all',
      sectionFilter: prev.slug === courseSlug ? prev.sectionFilter : 'all',
      overrides: prev.slug === courseSlug ? prev.overrides : {},
      ...patch
    }))

  const setLessonFilter = (val) => updateSyllabusUi({ lessonFilter: val })
  const setStatusFilter = (val) => updateSyllabusUi({ statusFilter: val })
  const setStageFilter = (val) => updateSyllabusUi({ stageFilter: val, sectionFilter: 'all' })
  const setSectionFilter = (val) => updateSyllabusUi({ sectionFilter: val })

  const resetSyllabusFilters = () =>
    updateSyllabusUi({
      lessonFilter: '',
      statusFilter: 'all',
      stageFilter: 'all',
      sectionFilter: 'all'
    })

  const activeCourseSlug = rawCourse?.slug
  const activeCourseTitle = rawCourse?.title
  const completedList = useMemo(
    () => (course ? state.completedLessons[course.slug] || [] : []),
    [course, state.completedLessons]
  )

  const courseStages = useMemo(() => {
    const rawStages = course?.learningStages || []
    return rawStages.map((stage) => {
      const stageUnits = (course?.modules || []).filter((m) => (m.stageNumber || 1) === stage.stageNumber)
      const stageLessons = stageUnits.flatMap((u) => u.lessons || [])
      const doneCount = stageLessons.filter((l) => completedList.includes(l.slug)).length
      const pct = stageLessons.length > 0 ? Math.round((doneCount / stageLessons.length) * 100) : 0
      const nextLesson = stageLessons.find((l) => !completedList.includes(l.slug)) || stageLessons[0] || null
      return {
        ...stage,
        doneCount,
        percent: pct,
        isComplete: stageLessons.length > 0 && doneCount === stageLessons.length,
        nextLessonSlug: nextLesson?.slug || stage.firstLessonSlug
      }
    })
  }, [course, completedList])

  const courseSections = useMemo(() => {
    const map = new Map()
    for (const mod of course?.modules || []) {
      const id = mod.sectionId || 'general'
      const order = mod.sectionOrder || 1
      const stageNumber = mod.stageNumber || 1
      const title = language === 'en' ? mod.sectionTitleEn || mod.sectionTitle : mod.sectionTitle || mod.sectionTitleEn
      const desc = language === 'en' ? mod.sectionDescEn || mod.sectionDesc : mod.sectionDesc || mod.sectionDescEn
      if (!map.has(id)) {
        map.set(id, { id, order, stageNumber, title, desc, moduleCount: 0, lessonCount: 0, doneCount: 0 })
      }
      const entry = map.get(id)
      entry.moduleCount += 1
      const lessons = mod.lessons || []
      entry.lessonCount += lessons.length
      entry.doneCount += lessons.filter((l) => completedList.includes(l.slug)).length
    }
    return [...map.values()].sort((a, b) => a.order - b.order)
  }, [course, language, completedList])

  useEffect(() => {
    if (activeCourseSlug) {
      recordVisit({
        type: 'course',
        title: activeCourseTitle,
        route: `/learn/${activeCourseSlug}`
      })
    }
  }, [activeCourseSlug, activeCourseTitle, recordVisit])

  useEffect(() => {
    if (!rawCourse || !course) return
    const cat = localizeCategory(getCategoryBySlug(course.category), language)
    setStudyContext({
      pageType: 'course',
      language,
      route: `/learn/${course.slug}`,
      categoryTitle: cat?.displayTitle || cat?.title || '',
      courseTitle: course.chichewaTitle || course.title,
      courseSlug: course.slug,
      introduction: stripFormatting(course.description || ''),
      sandboxType: course.sandboxType || ''
    })
  }, [rawCourse, course, language, setStudyContext])

  if (!rawCourse || !course) {
    return (
      <>
        <Helmet>
          <title>Course Not Found – Softkhlome Academy</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <NavBar />
        <main className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)', minHeight: '60vh' }}>
          <div className="container text-center" style={{ maxWidth: '580px' }}>
            <span className="section-kicker-orange">404</span>
            <h1 className="section-title mb-3">
              {language === 'en' ? 'Course Not Found' : 'Maphunziro Sanapezeke'}
            </h1>
            <p className="mb-4" style={{ color: 'var(--bs-secondary-color)' }}>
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
  const nextIncompleteLocalized = nextIncompleteLesson
    ? localizeLesson(nextIncompleteLesson, language, rawCourse)
    : null
  const nextIncompleteStageNum = nextIncompleteLesson
    ? course.modules.find((m) => m.id === nextIncompleteLesson.moduleId)?.stageNumber || 1
    : 1
  const nextIncompleteStage = courseStages.find((s) => s.stageNumber === nextIncompleteStageNum) || courseStages[0]

  const progress = getCourseProgress(rawCourse)
  const isBookmarked = state.bookmarkedCourses.includes(course.slug)
  const sources = getSourcesForCourse(course)
  const canonicalUrl = `https://softkhlome.vercel.app/learn/${course.slug}`

  const normalizedQuery = lessonFilter.trim().toLowerCase()
  const indexedModules = course.modules.map((mod, idx) => ({ mod, origIndex: idx }))
  const visibleIndexedModules = indexedModules.filter(({ mod }) => {
    if (stageFilter !== 'all' && Number(mod.stageNumber || 1) !== Number(stageFilter)) return false
    if (sectionFilter !== 'all' && (mod.sectionId || 'general') !== sectionFilter) return false
    return true
  })

  const activeStageSections =
    stageFilter === 'all'
      ? []
      : courseSections.filter((sec) => Number(sec.stageNumber) === Number(stageFilter))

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
        stageFilter: prev.slug === courseSlug ? prev.stageFilter : 'all',
        sectionFilter: prev.slug === courseSlug ? prev.sectionFilter : 'all',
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
        stageFilter: prev.slug === courseSlug ? prev.stageFilter : 'all',
        sectionFilter: prev.slug === courseSlug ? prev.sectionFilter : 'all',
        overrides: baseOverrides
      }
    })
  }

  const focusStageInSyllabus = (stageNumber) => {
    const nextStage = Number(stageFilter) === Number(stageNumber) ? 'all' : stageNumber
    updateSyllabusUi({ stageFilter: nextStage, sectionFilter: 'all' })
    if (typeof document !== 'undefined') {
      const el = document.getElementById('course-syllabus')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const scrollToRoadmap = () => {
    if (typeof document !== 'undefined') {
      const el = document.getElementById('learning-roadmap')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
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
                  sameAs: 'https://softkhlome.vercel.app/learn'
                }
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.vercel.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: 'https://softkhlome.vercel.app/learn' },
                  { '@type': 'ListItem', position: 3, name: category?.title || 'Category', item: `https://softkhlome.vercel.app${category?.route || '/learn'}` },
                  { '@type': 'ListItem', position: 4, name: course.title, item: canonicalUrl }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        <AcademyNavigator activeCategorySlug={course.category} activeCourseSlug={course.slug} />

        {/* Artistic Kinetic Course Hero */}
        <section className="sk-page-hero py-5 overflow-hidden">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
              <div className="hero-meta-strip sk-wrap-text d-flex flex-wrap align-items-center gap-2 min-w-0" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                <i className={`bi ${course.icon}`} style={{ color: '#7DD3FC' }}></i>
                <span className="sk-wrap-text">{category?.displayTitle || category?.title}</span>
                <span>·</span>
                <span className="tabular-nums">
                  {courseStages.length} {language === 'en' ? 'Learning Stages' : 'Magawo'}
                </span>
                <span>·</span>
                <span className="tabular-nums">{courseSections.length} {ui.logicalModulesLabel}</span>
                <span>·</span>
                <span className="tabular-nums">{allLessons.length} {ui.lessonsLabel}</span>
                <span>·</span>
                <span className="tabular-nums">{course.estimatedHours} {ui.hoursLabel}</span>
              </div>
              <LanguageSwitch />
            </div>

            <div className="row g-5 align-items-center">
              <div className="col-lg-7 min-w-0">
                <motion.div variants={courseHeroContainer} initial="hidden" animate="visible">
                  <motion.h1 variants={courseHeroItem} className="section-title sk-wrap-text mb-3">
                    {course.chichewaTitle || course.title}
                  </motion.h1>
                  <motion.div variants={courseHeroItem} className="lead mb-4">
                    <FormattedText text={course.description} />
                  </motion.div>

                  <motion.div variants={courseHeroItem} className="d-flex flex-wrap align-items-center gap-2">
                    {nextIncompleteLesson && (
                      <Link
                        to={`/learn/${course.slug}/${nextIncompleteLesson.slug}`}
                        onClick={() => enrollCourse(course.slug, course.title)}
                        className="btn btn-accent"
                      >
                        <i className="bi bi-play-circle-fill"></i>
                        <span>{progress.completedCount > 0 ? ui.continueCourseBtn : ui.startCourseBtn}</span>
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={scrollToRoadmap}
                      className="btn btn-brand-outline-light"
                    >
                      <i className="bi bi-signpost-split"></i>
                      <span>{ui.viewRoadmapBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleBookmarkCourse(course.slug, course.title)}
                      className="btn btn-brand-outline-light"
                    >
                      <i className={`bi ${isBookmarked ? 'bi-bookmark-fill text-accent' : 'bi-bookmark'}`}></i>
                      <span>{isBookmarked ? ui.bookmarkedBtn : ui.bookmarkBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowCert(true)}
                      className="btn btn-brand-outline-light"
                      disabled={!progress.isCompleted}
                      title={progress.isCompleted ? ui.takeCertBtn : `${progress.percent}%`}
                    >
                      <i className="bi bi-award"></i>
                      <span>{progress.isCompleted ? ui.takeCertBtn : `Certificate (${progress.percent}%)`}</span>
                    </button>
                  </motion.div>
                </motion.div>
              </div>

              {/* Open White-on-Cobalt Radial Progress Ring + Objectives */}
              <div className="col-lg-5 sk-cobalt-ruled-col min-w-0">
                <div className="mb-4">
                  <CourseOrbitMotif
                    percent={progress.percent}
                    label={ui.progressLabel}
                    sublabel={`${progress.completedCount} / ${allLessons.length} ${ui.lessonsLabel}`}
                  />
                </div>

                <div className="pt-3 sk-cobalt-hairline-top">
                  <div style={{ fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7DD3FC' }} className="mb-2">
                    {ui.objectivesHeading}
                  </div>
                  <ul className="d-flex flex-column gap-2 ps-3 mb-3" style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.9)' }}>
                    {course.objectives.map((obj, idx) => (
                      <li key={idx}><FormattedText text={obj} inline /></li>
                    ))}
                  </ul>

                  <div className="pt-3 sk-cobalt-hairline-top">
                    <div style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#7DD3FC' }} className="mb-1">
                      {ui.prereqHeading}
                    </div>
                    <p className="mb-0" style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.84)' }}>
                      {course.prerequisites.join(', ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature 4-Stage Zero-to-Expert Learning Roadmap */}
        {courseStages.length > 0 && (
          <section
            id="learning-roadmap"
            className="py-5 sk-grid-canvas"
            style={{ backgroundColor: 'var(--bs-body-bg)', borderBottom: '1px solid var(--bs-border-color)' }}
          >
            <div className="container py-2" style={{ maxWidth: '1160px' }}>
              <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 pb-4 mb-4 sk-hairline-bottom">
                <div style={{ maxWidth: '68ch' }}>
                  <span className="section-kicker-orange">{ui.roadmapKicker}</span>
                  <h2 className="mb-2" style={{ fontSize: 'clamp(1.5rem, 2.7vw, 2.05rem)', fontWeight: 800 }}>
                    {ui.roadmapHeading}
                  </h2>
                  <p className="mb-0" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.96rem', lineHeight: 1.65 }}>
                    {ui.roadmapSubtitle}
                  </p>
                </div>

                {stageFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setStageFilter('all')}
                    className="btn btn-brand-outline btn-sm"
                  >
                    <i className="bi bi-grid-3x2-gap"></i>
                    <span>{ui.allStagesLabel}</span>
                  </button>
                )}
              </div>

              {/* Open 4-Column Hairline Architectural Roadmap Spread (Zero Heavy Card Boxes) */}
              <div className="row g-0 sk-hairline-bottom">
                {courseStages.map((stage) => {
                  const isFocused = Number(stageFilter) === Number(stage.stageNumber)
                  const stageTitle = language === 'en' ? stage.titleEn : stage.titleNy
                  const stageBadge = language === 'en' ? stage.badgeEn : stage.badgeNy
                  const stageGoal = language === 'en' ? stage.goalEn : stage.goalNy
                  const stagePrereq = language === 'en' ? stage.prereqEn : stage.prereqNy
                  const stageTopics = language === 'en' ? stage.sampleTopicsEn : stage.sampleTopicsNy

                  const topBarColor = stage.isComplete
                    ? 'var(--color-success)'
                    : isFocused
                    ? 'var(--bs-primary)'
                    : stage.stageNumber === 1 && progress.completedCount === 0
                    ? 'var(--bs-primary)'
                    : 'var(--border-strong)'

                  return (
                    <div
                      key={stage.id}
                      className="col-12 col-md-6 col-xl-3 sk-ruled-col d-flex flex-column justify-content-between"
                      style={{
                        borderTop: `3px solid ${topBarColor}`,
                        backgroundColor: isFocused ? 'rgba(var(--bs-primary-rgb), 0.05)' : 'transparent',
                        transition: 'background-color 180ms ease, border-color 180ms ease'
                      }}
                    >
                      <div>
                        <div className="d-flex align-items-baseline justify-content-between gap-2 mb-2">
                          <span
                            className="sk-editorial-index tabular-nums"
                            style={{
                              fontSize: '2.15rem',
                              color: stage.isComplete ? 'var(--color-success)' : 'var(--bs-link-color)'
                            }}
                          >
                            0{stage.stageNumber}
                          </span>
                          <span
                            className="tabular-nums"
                            style={{
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              color: stage.isComplete ? 'var(--color-success)' : 'var(--bs-secondary-color)'
                            }}
                          >
                            {stage.isComplete ? (
                              <>
                                <i className="bi bi-check-circle-fill me-1"></i>
                                {stage.doneCount}/{stage.lessonCount} {ui.lessonsLabel}
                              </>
                            ) : (
                              <>
                                {stage.moduleCount} {ui.logicalModulesLabel} · {stage.lessonCount} {ui.lessonsLabel}
                              </>
                            )}
                          </span>
                        </div>

                        <div
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            letterSpacing: '0.07em',
                            textTransform: 'uppercase',
                            color: stage.isComplete ? 'var(--color-success)' : 'var(--bs-link-color)'
                          }}
                          className="mb-1"
                        >
                          {stageBadge}
                        </div>

                        <h3 className="mb-2" style={{ fontSize: '1.1rem', fontWeight: 800, lineHeight: 1.3 }}>
                          {stageTitle}
                        </h3>

                        <p className="mb-2" style={{ fontSize: '0.86rem', color: 'var(--bs-secondary-color)', lineHeight: 1.58 }}>
                          {stageGoal}
                        </p>

                        <div
                          className="mb-3"
                          style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--bs-body-color)' }}
                        >
                          <i className="bi bi-arrow-return-right me-1" style={{ color: 'var(--bs-link-color)' }}></i>
                          {stagePrereq}
                        </div>

                        {stageTopics?.length > 0 && (
                          <div className="pt-2 mb-3 sk-hairline-top">
                            <div
                              className="mb-1"
                              style={{
                                fontSize: '0.7rem',
                                fontWeight: 700,
                                letterSpacing: '0.06em',
                                textTransform: 'uppercase',
                                color: 'var(--bs-secondary-color)'
                              }}
                            >
                              {language === 'en' ? 'Key Topics in Order' : 'Mitu Yoyambira M’ndondomeko'}
                            </div>
                            <ul className="ps-3 mb-0 d-flex flex-column gap-1" style={{ fontSize: '0.81rem', color: 'var(--bs-secondary-color)' }}>
                              {stageTopics.map((topic, tIdx) => (
                                <li key={tIdx}>{topic}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="pt-3 sk-hairline-top">
                        {(stage.doneCount > 0 || progress.isEnrolled) && (
                          <div className="mb-2">
                            <div className="d-flex justify-content-between tabular-nums mb-1" style={{ fontSize: '0.74rem', fontWeight: 700 }}>
                              <span style={{ color: stage.isComplete ? 'var(--color-success)' : 'var(--bs-secondary-color)' }}>
                                {stage.isComplete
                                  ? language === 'en'
                                    ? 'Stage Mastered'
                                    : 'Gawo Lamalizidwa'
                                  : language === 'en'
                                  ? 'Stage Progress'
                                  : 'Kupita Patsogolo'}
                              </span>
                              <span style={{ color: stage.isComplete ? 'var(--color-success)' : 'var(--bs-link-color)' }}>
                                {stage.percent}%
                              </span>
                            </div>
                            <div style={{ height: '4px', borderRadius: '4px', backgroundColor: 'var(--bg-surface-soft)', overflow: 'hidden' }}>
                              <div
                                style={{
                                  width: `${stage.percent}%`,
                                  height: '100%',
                                  backgroundColor: stage.isComplete ? 'var(--color-success)' : 'var(--bs-primary)',
                                  transition: 'width 240ms ease'
                                }}
                              />
                            </div>
                          </div>
                        )}

                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                          <button
                            type="button"
                            onClick={() => focusStageInSyllabus(stage.stageNumber)}
                            className={`btn btn-sm ${isFocused ? 'btn-brand-primary' : 'btn-brand-outline'}`}
                            style={{ minHeight: '32px', fontSize: '0.78rem', padding: '0.3rem 0.65rem' }}
                          >
                            {isFocused ? (
                              <>
                                <i className="bi bi-check2"></i>
                                <span>{language === 'en' ? 'Focused' : 'Zasankhidwa'}</span>
                              </>
                            ) : (
                              <>
                                <i className="bi bi-funnel"></i>
                                <span>{ui.filterByStageBtn}</span>
                              </>
                            )}
                          </button>

                          {stage.nextLessonSlug && (
                            <Link
                              to={`/learn/${course.slug}/${stage.nextLessonSlug}`}
                              onClick={() => enrollCourse(course.slug, course.title)}
                              className="text-decoration-none d-inline-flex align-items-center gap-1"
                              style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--bs-link-color)' }}
                            >
                              <span>{ui.startStageBtn}</span>
                              <i className="bi bi-arrow-right"></i>
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Recommended Next Step Spotlight Bar */}
              {nextIncompleteLocalized && (
                <div className="sk-lesson-section-accent mt-4 d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3">
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--brand-accent)'
                      }}
                      className="mb-1"
                    >
                      {progress.completedCount > 0 ? ui.spotlightContinueKicker : ui.spotlightNewKicker}
                      {nextIncompleteStage && (
                        <span style={{ color: 'var(--bs-link-color)' }}>
                          {' '}· {language === 'en' ? nextIncompleteStage.titleEn : nextIncompleteStage.titleNy}
                        </span>
                      )}
                    </div>
                    <h3 className="mb-1" style={{ fontSize: '1.16rem', fontWeight: 800 }}>
                      {nextIncompleteLocalized.title}
                    </h3>
                    <div className="tabular-nums" style={{ fontSize: '0.84rem', color: 'var(--bs-secondary-color)' }}>
                      {nextIncompleteLesson.duration} · {language === 'en'
                        ? 'Visual Beginner Guide + Interactive Lab + Mastery Check'
                        : 'Chithunzi Chophunzitsira + Malo Oyesera Code + Mayeso'}
                    </div>
                  </div>

                  <Link
                    to={`/learn/${course.slug}/${nextIncompleteLesson.slug}`}
                    onClick={() => enrollCourse(course.slug, course.title)}
                    className="btn btn-accent flex-shrink-0"
                  >
                    <i className="bi bi-play-fill"></i>
                    <span>
                      {progress.completedCount > 0
                        ? ui.continueCourseBtn
                        : language === 'en'
                        ? 'Begin Lesson 1 Now'
                        : 'Yambani Phunziro 1 Tsopano'}
                    </span>
                  </Link>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Expressive Open Textbook Syllabus & Capstone Studio */}
        <section id="course-syllabus" className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
          <div className="container py-2" style={{ maxWidth: '1160px' }}>
            <div className="row g-5">
              <div className="col-lg-8" style={{ minWidth: 0 }}>
                <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 pb-3 mb-3 sk-hairline-bottom">
                  <div>
                    <span className="section-kicker-orange">{language === 'en' ? 'Structured Curriculum' : 'Ndondomeko Yokonzedwa'}</span>
                    <h2 className="mb-0" style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)', fontWeight: 800 }}>
                      {ui.syllabusHeading}
                    </h2>
                  </div>
                  {progress.completedCount > 0 && (
                    <span
                      className="tabular-nums"
                      style={{
                        fontSize: '0.88rem',
                        fontWeight: 800,
                        color: progress.percent === 100 ? 'var(--color-success)' : 'var(--bs-link-color)'
                      }}
                    >
                      {progress.completedCount}/{allLessons.length} · {progress.percent}%
                    </span>
                  )}
                </div>

                {/* Open Hairline Progress Strip */}
                {(progress.isEnrolled || progress.completedCount > 0) && (
                  <div className="pb-3 mb-3 sk-hairline-bottom">
                    <div className="d-flex justify-content-between align-items-center mb-1" style={{ fontSize: '0.82rem' }}>
                      <span style={{ fontWeight: 700, color: 'var(--bs-body-color)' }}>{ui.progressLabel}</span>
                      <span
                        className="tabular-nums"
                        style={{
                          fontWeight: 700,
                          color: progress.percent === 100 ? 'var(--color-success)' : 'var(--bs-link-color)'
                        }}
                      >
                        {progress.completedCount}/{allLessons.length} ({progress.percent}%)
                      </span>
                    </div>
                    <div style={{ height: '5px', borderRadius: '4px', backgroundColor: 'var(--bg-surface-soft)', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${progress.percent}%`,
                          height: '100%',
                          backgroundColor: progress.percent === 100 ? 'var(--color-success)' : 'var(--bs-primary)',
                          transition: 'width 240ms ease'
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Clean Decluttered Stage Navigation + Search/Status Controls */}
                <div className="pb-4 mb-4 sk-hairline-bottom d-flex flex-column gap-3" style={{ minWidth: 0 }}>
                  {courseStages.length > 1 && (
                    <div
                      className="segmented-control overflow-x-auto"
                      role="tablist"
                      aria-label="Filter syllabus by 4 learning stages"
                      style={{ maxWidth: '100%', justifyContent: 'flex-start' }}
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={stageFilter === 'all'}
                        onClick={() => setStageFilter('all')}
                        className={`segmented-tab tabular-nums ${stageFilter === 'all' ? 'active' : ''}`}
                        style={{ padding: '0.38rem 0.82rem', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
                      >
                        {ui.allStagesLabel} ({course.modules.length})
                      </button>
                      {courseStages.map((st) => {
                        const active = Number(stageFilter) === Number(st.stageNumber)
                        const shortTitle =
                          language === 'en'
                            ? STAGE_SHORT_EN[st.stageNumber] || st.titleEn
                            : STAGE_SHORT_NY[st.stageNumber] || st.titleNy
                        return (
                          <button
                            key={st.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setStageFilter(st.stageNumber)}
                            className={`segmented-tab tabular-nums ${active ? 'active' : ''}`}
                            style={{ padding: '0.38rem 0.82rem', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
                            title={language === 'en' ? st.titleEn : st.titleNy}
                          >
                            {shortTitle} ({st.unitCount})
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {activeStageSections.length > 1 && (
                    <div className="sk-nav-inline-links pb-1" role="tablist" aria-label="Filter stage by module">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={sectionFilter === 'all'}
                        onClick={() => setSectionFilter('all')}
                        className={`sk-track-link tabular-nums ${sectionFilter === 'all' ? 'active' : ''}`}
                        style={{
                          border: `1px solid ${sectionFilter === 'all' ? 'var(--bs-primary)' : 'var(--bs-border-color)'}`,
                          backgroundColor: sectionFilter === 'all' ? '#004CF6' : 'transparent',
                          color: sectionFilter === 'all' ? '#FFFFFF' : 'var(--bs-secondary-color)',
                          cursor: 'pointer'
                        }}
                      >
                        {ui.allSectionsLabel}
                      </button>
                      {activeStageSections.map((sec) => {
                        const active = sectionFilter === sec.id
                        const shortLabel = (sec.title || '')
                          .replace(/^(Module|Gawo|Section|Chigawo)\s+\d+\s*[:—-]\s*/i, '')
                          .split('—')[0]
                          .trim()
                        return (
                          <button
                            key={sec.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setSectionFilter(sec.id)}
                            className={`sk-track-link tabular-nums ${active ? 'active' : ''}`}
                            style={{
                              border: `1px solid ${active ? 'var(--bs-primary)' : 'var(--bs-border-color)'}`,
                              backgroundColor: active ? '#004CF6' : 'transparent',
                              color: active ? '#FFFFFF' : 'var(--bs-secondary-color)',
                              cursor: 'pointer'
                            }}
                          >
                            <span>{sec.order}. {shortLabel}</span>
                            <span style={{ opacity: 0.78 }}>({sec.moduleCount})</span>
                          </button>
                        )
                      })}
                    </div>
                  )}

                  <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-between gap-2">
                    <div className="input-group input-group-sm" style={{ flex: '1 1 220px', minWidth: 0 }}>
                      <span
                        className="input-group-text"
                        style={{ backgroundColor: 'var(--bg-surface-soft)', borderColor: 'var(--border-strong)', color: 'var(--bs-secondary-color)' }}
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

                {/* Stage Headers -> Logical Module Headers -> Ordered Unit Accordions */}
                <div className="d-flex flex-column gap-4">
                  {(() => {
                    let lastRenderedStage = null
                    let lastRenderedSectionId = null
                    const renderedElements = []

                    for (const { mod, origIndex } of visibleIndexedModules) {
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
                        continue
                      }

                      const modStageNum = Number(mod.stageNumber || 1)
                      if (modStageNum !== lastRenderedStage) {
                        lastRenderedStage = modStageNum
                        const stageMeta = courseStages.find((s) => s.stageNumber === modStageNum)
                        if (stageMeta) {
                          const stageTitle = language === 'en' ? stageMeta.titleEn : stageMeta.titleNy
                          const stageBadge = language === 'en' ? stageMeta.badgeEn : stageMeta.badgeNy
                          const stageGoal = language === 'en' ? stageMeta.goalEn : stageMeta.goalNy
                          renderedElements.push(
                            <div
                              key={`stage-banner-${modStageNum}`}
                              className="pt-4 pb-3 px-3 px-md-4 rounded-3"
                              style={{
                                backgroundColor: 'var(--bg-surface-soft)',
                                borderTop: `3px solid ${stageMeta.isComplete ? 'var(--color-success)' : 'var(--bs-primary)'}`,
                                borderBottom: '1px solid var(--bs-border-color)'
                              }}
                            >
                              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
                                <span
                                  style={{
                                    fontSize: '0.73rem',
                                    fontWeight: 800,
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    color: stageMeta.isComplete ? 'var(--color-success)' : 'var(--bs-link-color)'
                                  }}
                                >
                                  {stageBadge}
                                </span>
                                <span
                                  className="tabular-nums"
                                  style={{
                                    fontSize: '0.78rem',
                                    fontWeight: 700,
                                    color: stageMeta.isComplete ? 'var(--color-success)' : 'var(--bs-secondary-color)'
                                  }}
                                >
                                  {stageMeta.doneCount}/{stageMeta.lessonCount} {ui.lessonsLabel}
                                </span>
                              </div>
                              <h3 className="mb-1" style={{ fontSize: '1.22rem', fontWeight: 800 }}>
                                {stageTitle}
                              </h3>
                              <p className="mb-0" style={{ fontSize: '0.86rem', color: 'var(--bs-secondary-color)' }}>
                                {stageGoal}
                              </p>
                            </div>
                          )
                        }
                      }

                      const currentSecId = mod.sectionId || 'general'
                      if (currentSecId !== lastRenderedSectionId) {
                        lastRenderedSectionId = currentSecId
                        const secMeta = courseSections.find((s) => s.id === currentSecId)
                        if (secMeta) {
                          const secDone = secMeta.doneCount === secMeta.lessonCount && secMeta.lessonCount > 0
                          renderedElements.push(
                            <div
                              key={`section-header-${currentSecId}`}
                              className="pt-3 pb-2 d-flex flex-wrap align-items-end justify-content-between gap-3"
                              style={{ borderBottom: '2px solid var(--bs-primary)' }}
                            >
                              <div className="d-flex align-items-end gap-3" style={{ minWidth: 0 }}>
                                <span className="sk-editorial-index flex-shrink-0" style={{ fontSize: '1.85rem' }}>
                                  {secMeta.order}
                                </span>
                                <div style={{ minWidth: 0 }}>
                                  <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--bs-link-color)' }}>
                                    {language === 'en' ? `Module ${secMeta.order}` : `Gawo ${secMeta.order}`} · {secMeta.moduleCount} {ui.modulesLabel}
                                  </span>
                                  <h4 className="mb-0" style={{ fontSize: '1.12rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                                    {secMeta.title}
                                  </h4>
                                  {secMeta.desc && (
                                    <p className="mb-0 mt-1" style={{ fontSize: '0.85rem', color: 'var(--bs-secondary-color)' }}>
                                      {secMeta.desc}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <span
                                className="tabular-nums flex-shrink-0"
                                style={{
                                  fontSize: '0.78rem',
                                  fontWeight: 700,
                                  color: secDone ? 'var(--color-success)' : 'var(--bs-secondary-color)'
                                }}
                              >
                                {secMeta.doneCount}/{secMeta.lessonCount} {ui.lessonsLabel}
                              </span>
                            </div>
                          )
                        }
                      }

                      const modDoneCount = modLessons.filter((l) => completedList.includes(l.slug)).length
                      const modIsComplete = modDoneCount === modLessons.length && modLessons.length > 0
                      const isOpen = Boolean(normalizedQuery || statusFilter !== 'all' || isModuleExpanded(mod.id))

                      renderedElements.push(
                        <div
                          key={mod.id}
                          id={`module-${mod.id}`}
                          style={{
                            borderTop: '1px solid var(--bs-border-color)',
                            borderBottom: '1px solid var(--bs-border-color)'
                          }}
                        >
                          <div
                            className={`px-3 px-md-4 py-3 d-flex flex-wrap align-items-center justify-content-between gap-2 ${
                              isOpen ? 'sk-cobalt-woven' : ''
                            }`}
                            style={{
                              backgroundColor: isOpen ? undefined : 'transparent'
                            }}
                          >
                            <div style={{ flex: '1 1 240px', minWidth: 0 }}>
                              <div
                                className="d-flex flex-wrap align-items-center gap-2 tabular-nums"
                                style={{
                                  fontSize: '0.75rem',
                                  fontWeight: 700,
                                  color: isOpen ? '#7DD3FC' : 'var(--bs-link-color)'
                                }}
                              >
                                <span>{ui.moduleLabel} {origIndex + 1} · {mod.tier.toUpperCase()}</span>
                                <span style={{ color: isOpen ? 'rgba(255,255,255,0.65)' : 'var(--bs-secondary-color)' }}>·</span>
                                <span style={{ color: isOpen ? '#FFFFFF' : modIsComplete ? 'var(--color-success)' : 'var(--bs-secondary-color)' }}>
                                  {modIsComplete && <i className="bi bi-check-circle-fill me-1" aria-hidden="true"></i>}
                                  {modDoneCount}/{modLessons.length} {ui.lessonsLabel}
                                </span>
                              </div>
                              <h5 className="mb-0" style={{ fontSize: '1.06rem', fontWeight: 800 }}>
                                <Link
                                  to={`/learn/${course.slug}/module/${mod.id}`}
                                  className="text-decoration-none"
                                  style={{ color: isOpen ? '#FFFFFF' : 'var(--bs-body-color)' }}
                                >
                                  {mod.title}
                                </Link>
                              </h5>
                              {mod.summary && isOpen && (
                                <div className="mb-0 mt-1 sk-cobalt-woven-muted" style={{ fontSize: '0.84rem', maxWidth: '68ch' }}>
                                  <FormattedText text={mod.summary} inline />
                                </div>
                              )}
                            </div>
                            <div className="d-flex align-items-center gap-2 flex-shrink-0">
                              <Link
                                to={`/learn/${course.slug}/module/${mod.id}`}
                                className={`btn btn-sm py-1 px-2 ${isOpen ? 'btn-brand-outline-light' : 'btn-brand-outline'}`}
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
                                className={`btn btn-sm py-1 px-2 ${isOpen ? 'btn-brand-outline-light' : 'btn-brand-outline'}`}
                                style={{ minHeight: '30px', fontSize: '0.78rem' }}
                              >
                                <i className={`bi ${isOpen ? 'bi-chevron-up' : 'bi-chevron-down'}`} aria-hidden="true"></i>
                              </button>
                            </div>
                          </div>

                          {isOpen && (
                            <div className="px-2 px-md-3">
                              {filteredModLessons.map((lesson) => {
                                const isDone = completedList.includes(lesson.slug)
                                const lessonKey = `${course.slug}/${lesson.slug}`
                                const isLessonSaved = state.bookmarkedLessons.includes(lessonKey)
                                return (
                                  <div
                                    key={lesson.slug}
                                    className="sk-syllabus-row flex-wrap"
                                  >
                                    <div className="d-flex align-items-center gap-3" style={{ flex: '1 1 240px', minWidth: 0 }}>
                                      <i
                                        className={`bi ${isDone ? 'bi-check-circle-fill' : 'bi-circle'} flex-shrink-0`}
                                        style={{
                                          color: isDone ? 'var(--color-success)' : 'var(--bs-secondary-color)',
                                          fontSize: '1.12rem'
                                        }}
                                      ></i>
                                      <div style={{ minWidth: 0 }}>
                                        <Link
                                          to={`/learn/${course.slug}/${lesson.slug}`}
                                          className="text-decoration-none d-block"
                                          style={{ fontWeight: 700, color: 'var(--bs-body-color)', fontSize: '0.96rem' }}
                                        >
                                          {lesson.title}
                                        </Link>
                                        <div className="tabular-nums" style={{ fontSize: '0.78rem', color: 'var(--bs-secondary-color)' }}>
                                          {lesson.level} · {lesson.duration} · Visual Guide + Code Lab + Quiz
                                        </div>
                                      </div>
                                    </div>

                                    <div className="d-flex align-items-center gap-2 flex-shrink-0">
                                      <button
                                        type="button"
                                        onClick={() => toggleBookmarkLesson(course.slug, lesson.slug, lesson.title)}
                                        aria-label={`Bookmark ${lesson.title}`}
                                        aria-pressed={isLessonSaved}
                                        className="d-inline-flex align-items-center justify-content-center rounded-2"
                                        style={{
                                          minWidth: '34px',
                                          minHeight: '34px',
                                          border: '1px solid var(--bs-border-color)',
                                          background: 'transparent',
                                          color: isLessonSaved ? 'var(--brand-accent)' : 'var(--bs-secondary-color)',
                                          cursor: 'pointer'
                                        }}
                                      >
                                        <i className={`bi ${isLessonSaved ? 'bi-bookmark-fill' : 'bi-bookmark'}`} aria-hidden="true"></i>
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
                    }

                    if (renderedElements.length === 0) {
                      return (
                        <div className="sk-lesson-section-accent text-center">
                          <p className="mb-3" style={{ color: 'var(--bs-secondary-color)', fontSize: '0.94rem' }}>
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

                    return renderedElements
                  })()}
                </div>
              </div>

              {/* Open Editorial Capstone Project & Sources Column */}
              <aside className="col-lg-4 sk-ruled-col" style={{ paddingTop: 0 }}>
                <div className="sk-cobalt-woven p-4 rounded-3 mb-4">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-2 sk-cobalt-hairline-bottom">
                    <span style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7DD3FC' }}>
                      {ui.capstoneKicker}
                    </span>
                    <i className="bi bi-trophy" style={{ color: '#7DD3FC', fontSize: '1.05rem' }}></i>
                  </div>
                  <h3 className="mb-2" style={{ fontSize: '1.18rem', fontWeight: 800, color: '#FFFFFF' }}>
                    {course.capstoneProject.title}
                  </h3>
                  <p className="mb-3" style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.88)' }}>
                    {course.capstoneProject.scenario}
                  </p>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#7DD3FC', textTransform: 'uppercase', letterSpacing: '0.05em' }} className="mb-1">
                    {ui.capstoneReq}
                  </div>
                  <ul className="ps-3 mb-3" style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.88)' }}>
                    {(course.capstoneProject.requirements || []).map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#7DD3FC', textTransform: 'uppercase', letterSpacing: '0.05em' }} className="mb-1">
                    {ui.capstoneDeliv}
                  </div>
                  <p className="mb-0" style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.82)' }}>
                    {(course.capstoneProject.deliverables || []).join(' · ')}
                  </p>
                </div>

                {/* Citations & Related Courses */}
                <div className="py-4 sk-hairline-top">
                  <h4 style={{ fontSize: '1rem', fontWeight: 800 }} className="mb-2">
                    {ui.referencesTitle}
                  </h4>
                  <ul className="ps-3 mb-3" style={{ fontSize: '0.83rem', color: 'var(--bs-secondary-color)' }}>
                    {sources.map((src) => (
                      <li key={src.id} className="mb-1">
                        <a href={src.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--bs-link-color)' }}>
                          {src.title}
                        </a>{' '}
                        <span style={{ color: 'var(--bs-secondary-color)' }}>({src.licenceName})</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/learn/licensing" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                    {ui.openRegistry} &rarr;
                  </Link>
                </div>

                {course.relatedCourses?.length > 0 && (
                  <div className="py-4 sk-hairline-top sk-hairline-bottom">
                    <h4 style={{ fontSize: '1rem', fontWeight: 800 }} className="mb-3">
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
              </aside>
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
