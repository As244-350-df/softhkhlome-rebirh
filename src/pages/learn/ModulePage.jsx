import React, { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyBreadcrumbs from '../../components/academy/AcademyBreadcrumbs'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import FormattedText from '../../components/academy/FormattedText'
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

function ModulePage() {
  const { courseSlug, moduleId } = useParams()
  const resolved = useMemo(() => getModuleBySlug(courseSlug, moduleId), [courseSlug, moduleId])

  const {
    state,
    language,
    enrollCourse,
    toggleBookmarkLesson,
    recordVisit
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

  if (!resolved) {
    return (
      <>
        <Helmet>
          <title>Module Not Found – Softkhlome Academy</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <NavBar />
        <main className="py-5" style={{ backgroundColor: 'var(--bg-canvas)', minHeight: '60vh' }}>
          <div className="container text-center" style={{ maxWidth: '580px' }}>
            <span className="section-kicker-orange">404</span>
            <h1 className="section-title mb-3">
              {language === 'en' ? 'Module Not Found' : 'Gawo Silinapezeke'}
            </h1>
            <p className="mb-4" style={{ color: 'var(--text-muted)' }}>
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
  const canonicalUrl = `https://softkhlome.web.app/learn/${course.slug}/module/${rawModule.id}`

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
                isPartOf: `https://softkhlome.web.app/learn/${course.slug}`
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.web.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: 'https://softkhlome.web.app/learn' },
                  { '@type': 'ListItem', position: 3, name: category?.title || 'Track', item: `https://softkhlome.web.app${category?.route || '/learn'}` },
                  { '@type': 'ListItem', position: 4, name: course.title, item: `https://softkhlome.web.app/learn/${course.slug}` },
                  { '@type': 'ListItem', position: 5, name: modTitle, item: canonicalUrl }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bg-canvas)' }}>
        <AcademyNavigator activeCategorySlug={rawCourse.category} activeCourseSlug={course.slug} />
        <section className="sk-page-hero py-5">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2">
              <AcademyBreadcrumbs
                items={[
                  { label: 'Home', to: '/' },
                  { label: 'Academy', to: '/learn' },
                  { label: category?.displayTitle || category?.title || 'Track', to: category?.route || '/learn' },
                  { label: course.title, to: `/learn/${course.slug}` },
                  { label: `${ui.moduleLabel} ${moduleNumber}` }
                ]}
              />
              <LanguageSwitch />
            </div>

            <div className="row g-4 align-items-start">
              <div className="col-lg-8">
                <div
                  className="hero-meta-strip d-flex flex-wrap align-items-center gap-2 mb-2 tabular-nums"
                  style={{ fontSize: '0.84rem', fontWeight: 700 }}
                >
                  <i className={`bi ${course.icon || 'bi-book'}`}></i>
                  <span>{course.title}</span>
                  {modSectionTitle && (
                    <>
                      <span>·</span>
                      <span>{modSectionTitle}</span>
                    </>
                  )}
                  <span>·</span>
                  <span>
                    {ui.moduleLabel} {moduleNumber} / {totalModules}
                  </span>
                  <span>·</span>
                  <span>{rawModule.tier}</span>
                  <span>·</span>
                  <span>
                    {moduleLessons.length} {ui.lessonsLabel}
                  </span>
                </div>

                <h1 className="section-title mb-2">{modTitle}</h1>
                {modSummary && (
                  <div className="lead mb-4">
                    <FormattedText text={modSummary} />
                  </div>
                )}

                <div className="d-flex flex-wrap align-items-center gap-2">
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
                </div>
              </div>

              <div className="col-lg-4">
                <div className="surface-card p-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {ui.progressLabel}
                    </span>
                    <span className="tabular-nums" style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--color-primary)' }}>
                      {modulePercent}% ({completedInModule}/{moduleLessons.length})
                    </span>
                  </div>
                  <div
                    className="mb-3"
                    style={{
                      height: '7px',
                      borderRadius: '4px',
                      backgroundColor: 'var(--bg-surface-soft)',
                      overflow: 'hidden'
                    }}
                  >
                    <div
                      style={{
                        width: `${modulePercent}%`,
                        height: '100%',
                        backgroundColor: modulePercent === 100 ? 'var(--color-accent)' : 'var(--color-primary)',
                        transition: 'width 240ms ease'
                      }}
                    />
                  </div>

                  <div className="pt-3 hairline-divider d-flex flex-column gap-1" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    <div>
                      <strong style={{ color: 'var(--text-main)' }}>Track:</strong> {category?.displayTitle || category?.title}
                    </div>
                    <div>
                      <strong style={{ color: 'var(--text-main)' }}>Tier:</strong> {rawModule.tier}
                    </div>
                    <div>
                      <strong style={{ color: 'var(--text-main)' }}>Environment:</strong>{' '}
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
          </div>
        </section>

        <section className="py-5 sk-cobalt-surface-band">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="row g-4 align-items-start">
              {/* Lessons in this Unit */}
              <div className="col-lg-8">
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

                <h2 className="mb-3" style={{ fontSize: '1.45rem', fontWeight: 800 }}>
                  {ui.moduleLessonsHeading}
                </h2>

                <div className="d-flex flex-column gap-3 mb-4">
                  {moduleLessons.map((lesson, idx) => {
                    const isDone = completedInCourse.includes(lesson.slug)
                    const lessonKey = `${course.slug}/${lesson.slug}`
                    const isSaved = state.bookmarkedLessons.includes(lessonKey)
                    return (
                      <article key={lesson.slug} className="card overflow-hidden">
                        <div className="sk-cobalt-woven px-4 py-2 d-flex flex-wrap align-items-center justify-content-between gap-2">
                          <div className="tabular-nums d-flex align-items-center gap-2" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em' }}>
                            <span>
                              {ui.lessonLabel.toUpperCase()} 0{idx + 1}
                            </span>
                            <span style={{ opacity: 0.7 }}>·</span>
                            <span className="sk-cobalt-sky">{lesson.level}</span>
                            <span style={{ opacity: 0.7 }}>·</span>
                            <span>{lesson.duration}</span>
                          </div>
                          <span style={{ fontSize: '0.73rem', fontWeight: 700, color: isDone ? '#7DD3FC' : 'rgba(255,255,255,0.86)' }}>
                            <i className={`bi ${isDone ? 'bi-check-circle-fill me-1' : 'bi-terminal me-1'}`}></i>
                            {lesson.sandboxType || course.sandboxType}
                          </span>
                        </div>

                        <div className="p-4 d-flex flex-wrap align-items-start justify-content-between gap-3">
                          <div className="d-flex align-items-start gap-3" style={{ flex: '1 1 320px' }}>
                            <i
                              className={`bi ${isDone ? 'bi-check-circle-fill' : 'bi-circle'}`}
                              style={{
                                color: isDone ? 'var(--bs-link-color)' : 'var(--text-subtle)',
                                fontSize: '1.25rem',
                                marginTop: '2px',
                                flexShrink: 0
                              }}
                            ></i>
                            <div>
                              <h3 className="mb-2" style={{ fontSize: '1.08rem', fontWeight: 800 }}>
                                <Link
                                  to={`/learn/${course.slug}/${lesson.slug}`}
                                  className="text-decoration-none"
                                  style={{ color: 'var(--text-main)' }}
                                >
                                  {lesson.title}
                                </Link>
                              </h3>
                              <div className="mb-2" style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                                <FormattedText text={lesson.introduction} />
                              </div>
                              {lesson.objectives?.length > 0 && (
                                <ul className="ps-3 mb-0" style={{ fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
                                  {lesson.objectives.slice(0, 2).map((obj, oIdx) => (
                                    <li key={oIdx}><FormattedText text={obj} inline /></li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>

                          <div className="d-flex align-items-center gap-2 flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleBookmarkLesson(course.slug, lesson.slug, lesson.title)}
                              aria-label={`Bookmark ${lesson.title}`}
                              className="btn btn-brand-outline btn-sm py-1 px-2"
                              style={{ minHeight: '34px' }}
                            >
                              <i className={`bi ${isSaved ? 'bi-bookmark-fill text-accent' : 'bi-bookmark'}`}></i>
                            </button>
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
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>

                {/* Prev / Next Module Footer Navigation */}
                <div className="surface-card p-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
                  {prevModule ? (
                    <Link to={prevModule.route} className="btn btn-brand-outline">
                      <i className="bi bi-arrow-left"></i>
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
                    <Link to={nextModule.route} className="btn btn-brand-primary">
                      <span>
                        {ui.nextModuleBtn}: {language === 'en' ? nextModule.titleEn : nextModule.title}
                      </span>
                      <i className="bi bi-arrow-right"></i>
                    </Link>
                  )}
                </div>
              </div>

              {/* All Course Modules Sidebar */}
              <aside className="col-lg-4">
                <div className="card overflow-hidden mb-4">
                  <div className="sk-cobalt-woven sk-card-cobalt-head d-flex align-items-center justify-content-between">
                    <h3 className="mb-0" style={{ fontSize: '0.96rem', fontWeight: 800, color: '#FFFFFF' }}>
                      {ui.allModulesHeading}
                    </h3>
                    <span className="sk-cobalt-sky tabular-nums" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                      {allModules.length} Units
                    </span>
                  </div>
                  <div className="p-3 d-flex flex-column gap-2" style={{ maxHeight: '620px', overflowY: 'auto' }}>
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
                                className="pt-2 pb-1 px-1"
                                style={{
                                  fontSize: '0.73rem',
                                  fontWeight: 800,
                                  color: 'var(--bs-link-color)',
                                  borderBottom: '1px solid var(--border-subtle)'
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
                            className={`p-3 rounded-3 text-decoration-none d-block ${isActive ? 'sk-cobalt-woven' : ''}`}
                            style={{
                              backgroundColor: isActive ? undefined : 'var(--bg-surface-soft)',
                              border: isActive ? '1px solid rgba(255,255,255,0.2)' : '1px solid var(--border-subtle)',
                              color: isActive ? '#FFFFFF' : 'var(--text-main)'
                            }}
                          >
                            <div
                              className="d-flex justify-content-between align-items-center mb-1 tabular-nums"
                              style={{
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                color: isActive ? '#7DD3FC' : 'var(--text-subtle)'
                              }}
                            >
                              <span>
                                {ui.moduleLabel} {modEntry.order} · {modEntry.tier}
                              </span>
                              <span>
                                {doneInMod}/{modEntry.lessonCount}
                              </span>
                            </div>
                            <div style={{ fontSize: '0.88rem', fontWeight: isActive ? 800 : 600, color: isActive ? '#FFFFFF' : 'var(--text-main)' }}>
                              {language === 'en' ? modEntry.titleEn : modEntry.title}
                            </div>
                          </Link>
                        )
                      }
                      return sidebarNodes
                    })()}
                  </div>
                </div>

                {sources.length > 0 && (
                  <div className="surface-card p-4">
                    <h4 style={{ fontSize: '0.98rem', fontWeight: 800 }} className="mb-2">
                      {ui.referencesTitle}
                    </h4>
                    <ul className="ps-3 mb-3" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {sources.slice(0, 4).map((src) => (
                        <li key={src.id} className="mb-1">
                          <a href={src.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)' }}>
                            {src.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                    <Link to="/learn/licensing" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary)' }}>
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
