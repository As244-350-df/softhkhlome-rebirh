import React, { useEffect, useState, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyBreadcrumbs from '../../components/academy/AcademyBreadcrumbs'
import CodePlayground from '../../components/academy/CodePlayground'
import QuizWidget from '../../components/academy/QuizWidget'
import BinaryVisualizer from '../../components/academy/BinaryVisualizer'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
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
  const showBinarySim =
    course.slug === 'binary-number-systems' || lesson.slug.includes('binary') || lesson.slug.includes('data-representation')

  const canonicalUrl = `https://softkhlome.web.app/learn/${course.slug}/${lesson.slug}`

  return (
    <>
      <Helmet>
        <title>{`${lesson.title} – ${course.title} | Softkhlome Academy`}</title>
        <meta name="description" content={lesson.introduction} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${lesson.title} (${course.title})`} />
        <meta property="og:description" content={lesson.introduction} />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'LearningResource',
                '@id': `${canonicalUrl}#lesson`,
                name: lesson.title,
                description: lesson.introduction,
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
                  { '@type': 'ListItem', position: 4, name: lesson.title, item: canonicalUrl }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bg-canvas)' }}>
        <div className="container py-4 py-lg-5" style={{ maxWidth: '1200px' }}>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2">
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
                { label: lesson.title }
              ]}
            />
            <LanguageSwitch />
          </div>

          <div className="row g-4 align-items-start">
            {/* Sidebar Course Outline */}
            <aside className="col-lg-3 order-2 order-lg-1">
              <div
                className="surface-card p-3"
                style={{ position: 'sticky', top: '5.5rem', maxHeight: 'calc(100vh - 6.5rem)', overflowY: 'auto' }}
              >
                <div className="d-flex align-items-center justify-content-between mb-2 pb-2 hairline-divider">
                  <Link
                    to={`/learn/${course.slug}`}
                    className="text-decoration-none"
                    style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--text-main)' }}
                  >
                    {course.title}
                  </Link>
                  <span className="tabular-nums" style={{ fontSize: '0.76rem', color: 'var(--text-subtle)' }}>
                    {completedInCourse.length}/{totalLessons}
                  </span>
                </div>

                <div className="mb-3 d-flex justify-content-between align-items-center">
                  <LanguageSwitch compact />
                </div>

                <div className="d-flex flex-column gap-3">
                  {course.modules.map((mod, mIdx) => (
                    <div key={mod.id}>
                      <Link
                        to={`/learn/${course.slug}/module/${mod.id}`}
                        className="d-block text-decoration-none px-1 mb-1 tabular-nums"
                        style={{
                          fontSize: '0.73rem',
                          fontWeight: 800,
                          color: mod.id === rawLesson.moduleId ? 'var(--color-accent)' : 'var(--text-subtle)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.02em'
                        }}
                      >
                        {ui.moduleLabel} {mIdx + 1} · {mod.tier}
                      </Link>
                      <div className="d-flex flex-column gap-1">
                        {(mod.lessons || []).map((rawItem) => {
                          const item = localizeLesson(rawItem, language, rawCourse)
                          const active = item.slug === lesson.slug
                          const done = completedInCourse.includes(item.slug)
                          const courseIndex = allLessons.findIndex((al) => al.slug === item.slug)
                          return (
                            <Link
                              key={item.slug}
                              to={`/learn/${course.slug}/${item.slug}`}
                              className="p-2 rounded-2 text-decoration-none d-flex align-items-start gap-2"
                              style={{
                                backgroundColor: active ? 'var(--bg-surface-alt)' : 'transparent',
                                border: active ? '1px solid var(--border-accent)' : '1px solid transparent',
                                color: active ? 'var(--color-primary)' : 'var(--text-muted)',
                                fontSize: '0.83rem',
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
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main 18-Element Bilingual Lesson Content */}
            <article className="col-lg-9 order-1 order-lg-2">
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
                  {lesson.title}
                </h1>

                <p className="lead mb-0">{lesson.introduction}</p>

                {language === 'en' && lesson.isFoundationalBilingualFallback && (
                  <p className="mt-3 mb-0 p-2 rounded-2" style={{ fontSize: '0.84rem', backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                    <i className="bi bi-translate me-1" style={{ color: 'var(--color-primary)' }}></i>
                    Bilingual Study Mode: English headings, objectives, terminology, and code sandboxes are active alongside the original Chichewa foundational notes below. Advanced/Senior modules contain full parallel English essays.
                  </p>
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
                        <li key={idx}>{obj}</li>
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
                        <li key={idx}>{pre}</li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>

              {/* 5. Detailed Explanation */}
              <section className="surface-card p-4 mb-4">
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }} className="mb-3">
                  {ui.detailedExplHeading}
                </h2>
                <div className="d-flex flex-column gap-3">
                  {lesson.explanationSections.map((sec, idx) => (
                    <div key={idx}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-primary)' }} className="mb-1">
                        {sec.heading}
                      </h3>
                      <p className="mb-0" style={{ color: 'var(--text-muted)' }}>
                        {sec.body}
                      </p>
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
                            <td style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{t.term}</td>
                            <td>{t.english}</td>
                            <td>{t.chichewa}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* 7. Syntax Rules & Language Notes */}
              {lesson.syntaxNotes && (
                <section className="surface-card-alt p-4 mb-4">
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 800 }} className="mb-2">
                    {ui.syntaxHeading}
                  </h2>
                  <p className="mb-0" style={{ fontFamily: 'ui-monospace, monospace', fontSize: '0.88rem', color: 'var(--text-main)' }}>
                    {lesson.syntaxNotes}
                  </p>
                </section>
              )}

              {/* Optional Interactive Binary Lab for CS lessons */}
              {showBinarySim && <BinaryVisualizer />}

              {/* 8. Code Examples + Integrated Live Sandbox */}
              {lesson.codeExample && (
                <section className="mb-4">
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }} className="mb-2">
                    {ui.sandboxSectionHeading}
                  </h2>
                  <CodePlayground
                    key={`${course.slug}-${lesson.slug}-main`}
                    initialCode={lesson.codeExample}
                    sandboxType={lesson.sandboxType || course.sandboxType}
                    title={`${language === 'en' ? 'Try Live Code' : 'Yesezani Code'}: ${lesson.title}`}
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
                              {item.meaning}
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

              {/* 11. Practical Demonstration */}
              {lesson.practicalDemo?.scenarioTitle && (
                <section className="surface-card p-4 mb-4">
                  <span className="section-kicker-orange mb-1">{ui.practicalDemoKicker}</span>
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }} className="mb-2">
                    {lesson.practicalDemo.scenarioTitle}
                  </h2>
                  {lesson.practicalDemo.steps?.length > 0 && (
                    <ol className="ps-3 mb-3" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      {lesson.practicalDemo.steps.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ol>
                  )}
                  {lesson.practicalDemo.code && (
                    <CodePlayground
                      key={`${course.slug}-${lesson.slug}-demo`}
                      initialCode={lesson.practicalDemo.code}
                      sandboxType={lesson.sandboxType || course.sandboxType}
                      title={language === 'en' ? 'Practical Sandbox Demo' : 'Yesezani Practical Demo Pano'}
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
                          <li key={idx}>{m}</li>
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
                            <div><strong style={{ color: 'var(--color-accent)' }}>{language === 'en' ? 'Issue:' : 'Vuto:'}</strong> {tr.symptom}</div>
                            <div><strong>{language === 'en' ? 'Cause:' : 'Chomwe Chayambitsa:'}</strong> {tr.cause}</div>
                            <div><strong style={{ color: 'var(--color-primary)' }}>{language === 'en' ? 'Fix:' : 'Njira Yokonza:'}</strong> {tr.fix}</div>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                )}
              </div>

              {/* 14. Practice Exercises */}
              {lesson.exercises?.length > 0 && (
                <section className="surface-card p-4 mb-4">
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
                            {language === 'en' ? 'Exercise' : 'Ntchito'} {idx + 1}: {ex.prompt}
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
              <QuizWidget key={`${course.slug}-${lesson.slug}-quiz`} courseSlug={course.slug} lessonSlug={lesson.slug} questions={lesson.quiz} />

              {/* 16. Assessment / Mini-Challenge */}
              {lesson.assessment?.title && (
                <section className="surface-card-alt p-4 mb-4">
                  <span className="section-kicker mb-1">Mini-Project Assessment</span>
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }} className="mb-2">
                    {lesson.assessment.title}
                  </h2>
                  <p className="mb-2" style={{ color: 'var(--text-muted)' }}>
                    {lesson.assessment.prompt}
                  </p>
                  {lesson.assessment.passingCriteria?.length > 0 && (
                    <ul className="ps-3 mb-0" style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                      {lesson.assessment.passingCriteria.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {/* Senior / Expert Architecture Matrix Reference Strip inside Lesson */}
              {course.localizedPillars?.length > 0 && (
                <section className="surface-card p-4 mb-4">
                  <span className="section-kicker-orange mb-1">{ui.expertMapKicker}</span>
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }} className="mb-3">
                    {ui.seniorPillarsHeading} ({course.title})
                  </h2>
                  <div className="row g-3">
                    {course.localizedPillars.map((pillar, pIdx) => (
                      <div key={pIdx} className={course.localizedPillars.length > 1 ? 'col-md-6' : 'col-12'}>
                        <div className="p-3 rounded-3 h-100" style={{ backgroundColor: 'var(--bg-surface-soft)', border: '1px solid var(--border-subtle)' }}>
                          <h3 style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--color-primary)' }} className="mb-2">
                            {pillar.title}
                          </h3>
                          <ul className="ps-3 mb-0" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                            {pillar.topics.map((t, ti) => (
                              <li key={ti}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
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
              <section className="surface-card p-4">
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
