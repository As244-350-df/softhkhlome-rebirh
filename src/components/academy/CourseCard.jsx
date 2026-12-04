import React from 'react'
import { Link } from 'react-router-dom'
import { useAcademy } from '../../context/academyContext'
import { getCategoryBySlug, getAllCourseLessons, localizeCategory, localizeCourse } from '../../data/academy'
import { getAcademyUi } from '../../data/academy/uiTranslations'

function CourseCard({ course }) {
  const { state, language, toggleBookmarkCourse, getCourseProgress } = useAcademy()
  const ui = getAcademyUi(language)
  const localizedCourse = localizeCourse(course, language)
  const category = localizeCategory(getCategoryBySlug(course.category), language)
  const lessons = getAllCourseLessons(course)
  const progress = getCourseProgress(course)
  const isBookmarked = state.bookmarkedCourses.includes(course.slug)
  const completedSlugs = state.completedLessons[course.slug] || []
  const nextIncompleteLesson = lessons.find((l) => !completedSlugs.includes(l.slug)) || lessons[0] || null

  return (
    <article className="surface-card overflow-hidden h-100 d-flex flex-column justify-content-between">
      <div
        className="sk-cobalt-woven px-4 py-2 d-flex align-items-center justify-content-between"
        style={{ fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.05em' }}
      >
        <span className="text-truncate">{category?.displayTitle || category?.title}</span>
        <span className="tabular-nums flex-shrink-0" style={{ color: '#7DD3FC' }}>
          {course.logicalModules?.length || course.modules.length} {ui.modulesLabel}
        </span>
      </div>
      <div className="p-4 flex-grow-1 d-flex flex-column justify-content-between">
      <div>
        <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
          <div
            className="d-flex align-items-center justify-content-center flex-shrink-0"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              backgroundColor: 'var(--bg-surface-soft)',
              border: '1px solid var(--border-subtle)',
              color: category?.accentVar || 'var(--color-primary)',
              fontSize: '1.25rem'
            }}
          >
            <i className={`bi ${course.icon || 'bi-book'}`}></i>
          </div>

          <button
            type="button"
            onClick={() => toggleBookmarkCourse(course.slug, localizedCourse.title)}
            aria-label={isBookmarked ? `Remove ${localizedCourse.title}` : `Bookmark ${localizedCourse.title}`}
            title={isBookmarked ? ui.bookmarkedBtn : ui.bookmarkBtn}
            style={{
              background: 'var(--bg-surface-soft)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              width: '36px',
              height: '36px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isBookmarked ? 'var(--color-accent)' : 'var(--text-subtle)',
              cursor: 'pointer'
            }}
          >
            <i className={`bi ${isBookmarked ? 'bi-bookmark-fill' : 'bi-bookmark'}`}></i>
          </button>
        </div>

        <div
          className="mb-2 tabular-nums"
          style={{ fontSize: '0.79rem', color: 'var(--text-subtle)', fontWeight: 600 }}
        >
          <span>{category?.displayTitle || category?.title}</span>
          <span> · </span>
          <span>{course.modules.length} {ui.modulesLabel}</span>
          <span> · </span>
          <span>{lessons.length} {ui.lessonsLabel}</span>
          <span> · </span>
          <span>{course.estimatedHours} {language === 'en' ? 'hrs' : 'hrs'}</span>
        </div>

        <h3 className="mb-1" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
          <Link
            to={`/learn/${course.slug}`}
            className="text-decoration-none"
            style={{ color: 'var(--text-main)' }}
          >
            {localizedCourse.chichewaTitle || localizedCourse.title}
          </Link>
        </h3>

        <p className="mb-2" style={{ fontSize: '0.82rem', color: 'var(--color-primary)', fontWeight: 600 }}>
          {localizedCourse.title} · {language === 'en' ? 'Beginner to Expert' : 'Oyamba mpaka Ukadaulo'}
        </p>

        <p className="mb-3" style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.58 }}>
          {localizedCourse.tagline}
        </p>
      </div>

      <div>
        {(progress.isEnrolled || progress.completedCount > 0) && (
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1" style={{ fontSize: '0.78rem' }}>
              <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
                {progress.isCompleted ? ui.finishedBadge : ui.progressLabel}
              </span>
              <span className="tabular-nums" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
                {progress.percent}% ({progress.completedCount}/{progress.totalCount})
              </span>
            </div>
            <div
              style={{
                height: '6px',
                borderRadius: '4px',
                backgroundColor: 'var(--bg-surface-soft)',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  width: `${progress.percent}%`,
                  height: '100%',
                  backgroundColor: progress.isCompleted ? 'var(--color-accent)' : 'var(--color-primary)',
                  transition: 'width 240ms ease'
                }}
              />
            </div>
          </div>
        )}

        <div className="d-flex align-items-center justify-content-between pt-2 hairline-divider gap-2">
          <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }} className="text-truncate">
            <i className="bi bi-terminal me-1"></i>
            {course.sandboxType === 'sql'
              ? 'SQL Query Lab'
              : ['html', 'css', 'bootstrap', 'react'].includes(course.sandboxType)
              ? 'Live Preview'
              : 'Code Lab'}
          </span>

          <div className="d-flex align-items-center gap-3 flex-shrink-0">
            {progress.completedCount > 0 && !progress.isCompleted && nextIncompleteLesson ? (
              <>
                <Link
                  to={`/learn/${course.slug}`}
                  className="text-decoration-none"
                  style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--text-subtle)' }}
                >
                  {language === 'en' ? 'Syllabus' : 'Magawo'}
                </Link>
                <Link
                  to={`/learn/${course.slug}/${nextIncompleteLesson.slug}`}
                  className="d-inline-flex align-items-center gap-1 text-decoration-none"
                  style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--color-accent)' }}
                >
                  <span>{ui.continueBtn}</span>
                  <i className="bi bi-arrow-right"></i>
                </Link>
              </>
            ) : (
              <Link
                to={`/learn/${course.slug}`}
                className="d-inline-flex align-items-center gap-1 text-decoration-none"
                style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--color-primary)' }}
              >
                <span>{progress.completedCount > 0 ? ui.continueBtn : ui.openBtn}</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
            )}
          </div>
        </div>
      </div>
      </div>
    </article>
  )
}

export default CourseCard
