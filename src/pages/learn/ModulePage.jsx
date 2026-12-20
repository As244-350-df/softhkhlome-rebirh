import React, { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import FormattedText from '../../components/academy/FormattedText'
import { CourseOrbitMotif } from '../../components/TechArtShowcase'
import { renderEducationalComponent } from '../../components/academy/educationalRenderer'
import { stripFormatting } from '../../utils/formatText'
import { useAcademy } from '../../context/academyContext'
import {
  getCategoryBySlug,
  getModuleBySlug,
  getSourcesForCourse,
  localizeCategory,
  localizeCourse,
  localizeLesson
} from '../../data/academy'
import { getAcademyUi } from '../../data/academy/uiTranslations'

const modHeroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.03 }
  }
}

const modHeroItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] }
  }
}

function ModulePage() {
  const { courseSlug, moduleId } = useParams()
  const resolved = useMemo(() => getModuleBySlug(courseSlug, moduleId), [courseSlug, moduleId])

  const {
    state,
    language,
    enrollCourse,
    toggleBookmarkLesson,
    recordVisit,
    setStudyContext
  } = useAcademy()

  const ui = getAcademyUi(language)

  const activeCourseSlug = resolved?.course?.slug
  const activeModuleId = resolved?.module?.id
  const activeModuleTitle = resolved?.module?.title

  useEffect(() => {
    if (activeCourseSlug && activeModuleId) {
      recordVisit({
        type: 'module',
        title: activeModuleTitle || activeModuleId,
        route: `/learn/${activeCourseSlug}/module/${activeModuleId}`
      })
    }
  }, [activeCourseSlug, activeModuleId, activeModuleTitle, recordVisit])

  useEffect(() => {
    if (!resolved) return
    const locCourse = localizeCourse(resolved.course, language)
    const m = resolved.module
    setStudyContext({
      pageType: 'module',
      language,
      route: `/learn/${resolved.course.slug}/module/${m.id}`,
      courseTitle: locCourse.chichewaTitle || locCourse.title,
      courseSlug: resolved.course.slug,
      stageTitle: language === 'en' ? m.stageTitleEn || '' : m.stageTitle || '',
      unitTitle: language === 'en' ? m.titleEn || m.title : m.title,
      unitTier: m.tier || '',
      introduction: stripFormatting(
        (language === 'en' ? m.summaryEn || m.summary : m.summary || m.summaryEn) || ''
      ),
      sandboxType: resolved.course.sandboxType || ''
    })
  }, [resolved, language, setStudyContext])

  if (!resolved) {
    return (
      <>
        <Helmet>
          <title>Module Not Found – Softkhlome Academy</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <NavBar />
        <main className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)', minHeight: '60vh' }}>
          <div className="container text-center" style={{ maxWidth: '580px' }}>
            <span className="section-kicker-orange">404</span>
            <h1 className="section-title mb-3">
              {language === 'en' ? 'Module Not Found' : 'Gawo Silinapezeke'}
            </h1>
            <p className="mb-4" style={{ color: 'var(--bs-secondary-color)' }}>
              {language === 'en'
                ? 'The syllabus module you requested could not be found. Return to the Academy to browse all courses and modules.'
                : 'Gawo la maphunziro lomwe mukufuna silinapezeke. Bwererani ku Softkhlome Academy kuti musankhe maphunziro ena.'}
            </p>
            <Link to={courseSlug ? `/learn/${courseSlug}` : '/learn'} className="btn btn-brand-primary">
              {language === 'en' ? 'Return to Course Syllabus' : 'Bwererani ku Ndondomeko ya Course'}
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const {
    course: rawCourse,
    module: rawModule,
    moduleNumber,
    totalModules,
    prevModule,
    nextModule,
    allModules
  } = resolved

  const course = localizeCourse(rawCourse, language)
  const category = localizeCategory(getCategoryBySlug(rawCourse.category), language)
  const modTitle = language === 'en' ? rawModule.titleEn || rawModule.title : rawModule.title
  const modSummary = language === 'en' ? rawModule.summaryEn || rawModule.summary : rawModule.summary || rawModule.summaryEn
  const modSectionTitle =
    language === 'en'
      ? rawModule.sectionTitleEn || rawModule.sectionTitle
      : rawModule.sectionTitle || rawModule.sectionTitleEn
  const moduleLessons = (rawModule.lessons || []).map((l) => localizeLesson(l, language, rawCourse))

  const completedInCourse = state.completedLessons[course.slug] || []
  const completedInModule = moduleLessons.filter((l) => completedInCourse.includes(l.slug)).length
  const modulePercent =
    moduleLessons.length > 0 ? Math.round((completedInModule / moduleLessons.length) * 100) : 0

  const firstPendingLesson =
    moduleLessons.find((l) => !completedInCourse.includes(l.slug)) || moduleLessons[0] || null
  const sources = getSourcesForCourse(rawCourse)
  const canonicalUrl = `https://softkhlome.vercel.app/learn/${course.slug}/module/${rawModule.id}`

  return (
    <>
      <Helmet>
        <title>{`${modTitle} – ${course.title} | Softkhlome Academy`}</title>
        <meta name="description" content={stripFormatting(modSummary || course.description)} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${modTitle} (${course.title})`} />
        <meta property="og:description" content={stripFormatting(modSummary || course.description)} />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'LearningResource',
                '@id': `${canonicalUrl}#module`,
                name: modTitle,
                description: stripFormatting(modSummary || course.description),
                educationalLevel: rawModule.tier,
                inLanguage: ['ny-MW', 'en-MW'],
                isPartOf: `https://softkhlome.vercel.app/learn/${course.slug}`
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.vercel.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: 'https://softkhlome.vercel.app/learn' },
                  { '@type': 'ListItem', position: 3, name: category?.title || 'Track', item: `https://softkhlome.vercel.app${category?.route || '/learn'}` },
                  { '@type': 'ListItem', position: 4, name: course.title, item: `https://softkhlome.vercel.app/learn/${course.slug}` },
                  { '@type': 'ListItem', position: 5, name: modTitle, item: canonicalUrl }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        <AcademyNavigator activeCategorySlug={rawCourse.category} activeCourseSlug={course.slug} />

        {/* Artistic Kinetic Module Hero */}
        <section className="sk-page-hero py-5 overflow-hidden">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
              <div
                className="hero-meta-strip sk-wrap-text d-flex flex-wrap align-items-center gap-2 tabular-nums min-w-0"
                style={{ fontSize: '0.82rem', fontWeight: 700 }}
              >
                <i className={`bi ${course.icon || 'bi-book'}`} style={{ color: '#7DD3FC' }}></i>
                <span className="sk-wrap-text">{course.title}</span>
                {modSectionTitle && (
                  <>
                    <span>·</span>
                    <span className="sk-wrap-text">{modSectionTitle}</span>
                  </>
                )}
                <span>·</span>
                <span>
                  {ui.moduleLabel} {moduleNumber} / {totalModules}
                </span>
                <span>·</span>
                <span>{rawModule.tier}</span>
              </div>
              <LanguageSwitch />
            </div>

            <div className="row g-5 align-items-center">
              <div className="col-lg-8 min-w-0">
                <motion.div variants={modHeroContainer} initial="hidden" animate="visible">
                  <motion.h1 variants={modHeroItem} className="section-title sk-wrap-text mb-2">
                    {modTitle}
                  </motion.h1>
                  {modSummary && (
                    <motion.div variants={modHeroItem} className="lead mb-4">
                      <FormattedText text={modSummary} />
                    </motion.div>
                  )}

                  <motion.div variants={modHeroItem} className="d-flex flex-wrap align-items-center gap-2">
                    {firstPendingLesson && (
                      <Link
                        to={`/learn/${course.slug}/${firstPendingLesson.slug}`}
                        onClick={() => enrollCourse(course.slug, course.title)}
                        className="btn btn-accent"
                      >
                        <i className="bi bi-play-circle-fill"></i>
                        <span>
                          {completedInModule > 0
                            ? ui.continueBtn
                            : language === 'en'
                            ? 'Start Module Lesson'
                            : 'Yambani Gawoli'}
                        </span>
                      </Link>
                    )}

                    <Link to={`/learn/${course.slug}`} className="btn btn-brand-outline-light">
                      <i className="bi bi-arrow-left"></i>
                      <span>{ui.backToCourseBtn}</span>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>

              {/* Open White-on-Cobalt Unit Progress Ring + Details */}
              <div className="col-lg-4 sk-cobalt-ruled-col min-w-0">
                <div className="mb-3">
                  <CourseOrbitMotif
                    percent={modulePercent}
                    label={`${ui.moduleLabel} ${moduleNumber} / ${totalModules}`}
                    sublabel={`${completedInModule}/${moduleLessons.length} ${ui.lessonsLabel}`}
                  />
                </div>

                <div className="pt-3 sk-cobalt-hairline-top d-flex flex-column gap-1" style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.86)' }}>
                  <div className="sk-wrap-text">
                    <strong style={{ color: '#FFFFFF' }}>Track:</strong> {category?.displayTitle || category?.title}
                  </div>
                  <div>
                    <strong style={{ color: '#FFFFFF' }}>Tier:</strong> {rawModule.tier}
                  </div>
                  <div>
                    <strong style={{ color: '#FFFFFF' }}>Environment:</strong>{' '}
                    {course.sandboxType === 'sql'
                      ? 'Relational SQL Query Engine'
                      : ['html', 'css', 'bootstrap', 'react'].includes(course.sandboxType)
                      ? 'Live Browser Preview'
                      : `${course.sandboxType} Runtime`}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Expressive Open Module Lessons & Sidebar */}
        <section className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
          <div className="container py-2" style={{ maxWidth: '1160px' }}>
            <div className="row g-5 align-items-start">
              {/* Lessons in this Unit */}
              <div className="col-lg-8" style={{ minWidth: 0 }}>
                {firstPendingLesson?.beginnerGuide && (
                  <div className="mb-4">
                    {renderEducationalComponent(
                      {
                        id: `mod-preview-${rawModule.id}`,
                        type: 'explanation',
                        title:
                          language === 'en'
                            ? `Unit Overview: ${firstPendingLesson.title}`
                            : `Chithunzithunzi cha Mutuwu: ${firstPendingLesson.title}`,
                        whatIsIt: firstPendingLesson.beginnerGuide.whatIsIt,
                        realLifeAnalogy: firstPendingLesson.beginnerGuide.realLifeAnalogy,
                        steps: firstPendingLesson.beginnerGuide.howItWorksSteps || []
                      },
                      { language }
                    )}
                    {firstPendingLesson.beginnerGuide.diagramType &&
                      renderEducationalComponent(
                        {
                          id: `mod-diagram-${rawModule.id}`,
                          type: 'flow-diagram',
                          guide: firstPendingLesson.beginnerGuide
                        },
                        { language }
                      )}
                  </div>
                )}

                <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 pb-3 mb-1">
                  <div>
                    <span className="section-kicker-orange">{ui.moduleLabel} {moduleNumber}</span>
                    <h2 className="mb-0" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                      {ui.moduleLessonsHeading}
                    </h2>
                  </div>
                  <span className="tabular-nums" style={{ fontSize: '0.84rem', color: 'var(--bs-secondary-color)', fontWeight: 600 }}>
                    {moduleLessons.length} {ui.lessonsLabel}
                  </span>
                </div>

                <div className="mb-4">
                  {moduleLessons.map((lesson, idx) => {
                    const isDone = completedInCourse.includes(lesson.slug)
                    const lessonKey = `${course.slug}/${lesson.slug}`
                    const isSaved = state.bookmarkedLessons.includes(lessonKey)
                    return (
                      <article key={lesson.slug} className="sk-editorial-row">
                        <div className="row g-3 align-items-start">
                          <div className="col-auto">
                            <span className="sk-editorial-index" style={{ fontSize: '1.75rem' }}>
                              {idx + 1}.
                            </span>
                          </div>
                          <div className="col" style={{ minWidth: 0 }}>
                            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
                              <span
                                className="tabular-nums"
                                style={{
                                  fontSize: '0.74rem',
                                  fontWeight: 700,
                                  letterSpacing: '0.06em',
                                  textTransform: 'uppercase',
                                  color: isDone ? 'var(--color-success)' : 'var(--bs-link-color)'
                                }}
                              >
                                {isDone ? '✓ Completed · ' : ''}
                                {lesson.level} · {lesson.duration} · {lesson.sandboxType || course.sandboxType}
                              </span>
                            </div>

                            <h3 className="mb-2" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                              <Link
                                to={`/learn/${course.slug}/${lesson.slug}`}
                                className="text-decoration-none"
                                style={{ color: 'var(--bs-body-color)' }}
                              >
                                {lesson.title}
                              </Link>
                            </h3>
                            <div className="mb-2" style={{ fontSize: '0.9rem', color: 'var(--bs-secondary-color)', lineHeight: 1.6 }}>
                              <FormattedText text={lesson.introduction} />
                            </div>
                            {lesson.objectives?.length > 0 && (
                              <ul className="ps-3 mb-3" style={{ fontSize: '0.83rem', color: 'var(--bs-secondary-color)' }}>
                                {lesson.objectives.slice(0, 2).map((obj, oIdx) => (
                                  <li key={oIdx}><FormattedText text={obj} inline /></li>
                                ))}
                              </ul>
                            )}

                            <div className="d-flex flex-wrap align-items-center gap-2">
                              <Link
                                to={`/learn/${course.slug}/${lesson.slug}`}
                                onClick={() => enrollCourse(course.slug, course.title)}
                                className={`btn btn-sm ${isDone ? 'btn-brand-outline' : 'btn-primary'}`}
                                style={{ minHeight: '34px', fontSize: '0.84rem' }}
                              >
                                <span>
                                  {language === 'en'
                                    ? isDone
                                      ? 'Review Lesson'
                                      : 'Open Lesson'
                                    : isDone
                                    ? 'Bwereza'
                                    : 'Phunzirani'}
                                </span>
                                <i className="bi bi-arrow-right"></i>
                              </Link>
                              <button
                                type="button"
                                onClick={() => toggleBookmarkLesson(course.slug, lesson.slug, lesson.title)}
                                aria-label={`Bookmark ${lesson.title}`}
                                aria-pressed={isSaved}
                                className="btn btn-brand-outline btn-sm py-1 px-2"
                                style={{ minWidth: '36px', minHeight: '34px' }}
                              >
                                <i className={`bi ${isSaved ? 'bi-bookmark-fill text-accent' : 'bi-bookmark'}`} aria-hidden="true"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>

                {/* Prev / Next Module Footer Navigation (Wrap Safely on 320px) */}
                <div className="pt-4 sk-hairline-top d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-between gap-2">
                  {prevModule ? (
                    <Link
                      to={prevModule.route}
                      className="btn btn-brand-outline text-start"
                      style={{ maxWidth: '100%', whiteSpace: 'normal', minWidth: 0 }}
                    >
                      <i className="bi bi-arrow-left flex-shrink-0"></i>
                      <span>
                        {ui.prevModuleBtn}: {language === 'en' ? prevModule.titleEn : prevModule.title}
                      </span>
                    </Link>
                  ) : (
                    <Link to={`/learn/${course.slug}`} className="btn btn-brand-outline">
                      <i className="bi bi-grid"></i>
                      <span>{ui.backToCourseBtn}</span>
                    </Link>
                  )}

                  {nextModule && (
                    <Link
                      to={nextModule.route}
                      className="btn btn-brand-primary text-start"
                      style={{ maxWidth: '100%', whiteSpace: 'normal', minWidth: 0 }}
                    >
                      <span>
                        {ui.nextModuleBtn}: {language === 'en' ? nextModule.titleEn : nextModule.title}
                      </span>
                      <i className="bi bi-arrow-right flex-shrink-0"></i>
                    </Link>
                  )}
                </div>
              </div>

              {/* Open All Course Modules Sidebar */}
              <aside className="col-lg-4 sk-ruled-col" style={{ paddingTop: 0 }}>
                <div className="d-flex align-items-center justify-content-between pb-2 mb-3 sk-hairline-bottom">
                  <h3 className="mb-0" style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                    {ui.allModulesHeading}
                  </h3>
                  <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                    {allModules.length} Units
                  </span>
                </div>

                <div className="d-flex flex-column gap-1 mb-4" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                  {(() => {
                    let lastSecId = null
                    const sidebarNodes = []
                    for (const modEntry of allModules) {
                      const secId = modEntry.sectionId || 'general'
                      if (secId !== lastSecId) {
                        lastSecId = secId
                        const secHeading =
                          language === 'en'
                            ? modEntry.sectionTitleEn || modEntry.sectionTitle
                            : modEntry.sectionTitle || modEntry.sectionTitleEn
                        if (secHeading) {
                          sidebarNodes.push(
                            <div
                              key={`sec-${secId}`}
                              className="pt-3 pb-1"
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 800,
                                letterSpacing: '0.05em',
                                textTransform: 'uppercase',
                                color: 'var(--bs-link-color)',
                                borderBottom: '1px solid var(--bs-border-color)'
                              }}
                            >
                              {secHeading}
                            </div>
                          )
                        }
                      }

                      const isActive = modEntry.id === rawModule.id
                      const doneInMod = modEntry.lessons.filter((l) => completedInCourse.includes(l.slug)).length
                      sidebarNodes.push(
                        <Link
                          key={modEntry.id}
                          to={modEntry.route}
                          className={`p-2 px-3 rounded-2 text-decoration-none d-block ${isActive ? 'sk-cobalt-woven' : ''}`}
                          style={{
                            backgroundColor: isActive ? undefined : 'transparent',
                            borderBottom: isActive ? 'none' : '1px solid var(--bs-border-color)',
                            color: isActive ? '#FFFFFF' : 'var(--bs-body-color)'
                          }}
                        >
                          <div
                            className="d-flex justify-content-between align-items-center mb-1 tabular-nums"
                            style={{
                              fontSize: '0.73rem',
                              fontWeight: 700,
                              color: isActive ? '#7DD3FC' : 'var(--bs-secondary-color)'
                            }}
                          >
                            <span>
                              {ui.moduleLabel} {modEntry.order} · {modEntry.tier}
                            </span>
                            <span>
                              {doneInMod}/{modEntry.lessonCount}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.88rem', fontWeight: isActive ? 800 : 600, color: isActive ? '#FFFFFF' : 'var(--bs-body-color)' }}>
                            {language === 'en' ? modEntry.titleEn : modEntry.title}
                          </div>
                        </Link>
                      )
                    }
                    return sidebarNodes
                  })()}
                </div>

                {sources.length > 0 && (
                  <div className="pt-4 sk-hairline-top">
                    <h3 style={{ fontSize: '0.98rem', fontWeight: 800 }} className="mb-2">
                      {ui.referencesTitle}
                    </h3>
                    <ul className="ps-3 mb-3" style={{ fontSize: '0.82rem', color: 'var(--bs-secondary-color)' }}>
                      {sources.slice(0, 4).map((src) => (
                        <li key={src.id} className="mb-1">
                          <a href={src.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--bs-link-color)' }}>
                            {src.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                    <Link to="/learn/licensing" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                      {ui.openRegistry} &rarr;
                    </Link>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default ModulePage
