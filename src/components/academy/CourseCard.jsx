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
    <article
      className="sk-course-entry h-100 d-flex flex-column justify-content-between pt-3 pb-4"
      style={{
        borderTop: '2px solid var(--bs-primary)',
        borderBottom: '1px solid var(--bs-border-color)'
      }}
    >
      <div>
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <div className="d-flex align-items-start gap-2 min-w-0" style={{ flex: '1 1 0%' }}>
            <i
              className={`bi ${course.icon || 'bi-book'} flex-shrink-0`}
              style={{ color: 'var(--bs-link-color)', fontSize: '1.15rem', marginTop: '1px' }}
              aria-hidden="true"
            ></i>
            <span
              className="sk-wrap-text"
              style={{
                fontSize: '0.73rem',
                fontWeight: 700,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                lineHeight: 1.35,
                color: 'var(--bs-link-color)'
              }}
            >
              {category?.displayTitle || category?.title}
            </span>
          </div>

          <button
            type="button"
            className="sk-course-bookmark-btn flex-shrink-0"
            onClick={() => toggleBookmarkCourse(course.slug, localizedCourse.title)}
            aria-label={isBookmarked ? `Remove ${localizedCourse.title}` : `Bookmark ${localizedCourse.title}`}
            title={isBookmarked ? ui.bookmarkedBtn : ui.bookmarkBtn}
            style={{
              background: 'transparent',
              border: '1px solid var(--bs-border-color)',
              borderRadius: '8px',
              width: '34px',
              height: '34px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isBookmarked ? 'var(--brand-accent)' : 'var(--bs-secondary-color)',
              cursor: 'pointer'
            }}
          >
            <i className={`bi ${isBookmarked ? 'bi-bookmark-fill' : 'bi-bookmark'}`}></i>
          </button>
        </div>

        <h3 className="mb-1" style={{ fontSize: '1.22rem', fontWeight: 800, color: 'var(--bs-body-color)', lineHeight: 1.28 }}>
          <Link
            to={`/learn/${course.slug}`}
            className="sk-course-card-title-link text-decoration-none"
            style={{ color: 'var(--bs-body-color)' }}
          >
            {localizedCourse.chichewaTitle || localizedCourse.title}
          </Link>
        </h3>

        <p className="mb-2 tabular-nums" style={{ fontSize: '0.8rem', color: 'var(--bs-secondary-color)', fontWeight: 600 }}>
          {localizedCourse.title} · {course.learningStages?.length || 4} {language === 'en' ? 'Stages' : 'Magawo'} · {lessons.length} {ui.lessonsLabel} · {course.estimatedHours} hrs
        </p>

        <p className="mb-3" style={{ fontSize: '0.9rem', color: 'var(--bs-secondary-color)', lineHeight: 1.62 }}>
          {localizedCourse.tagline}
        </p>
      </div>

      <div>
        {(progress.isEnrolled || progress.completedCount > 0) && (
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1" style={{ fontSize: '0.78rem' }}>
              <span style={{ color: progress.isCompleted ? 'var(--color-success)' : 'var(--bs-secondary-color)', fontWeight: progress.isCompleted ? 700 : 600 }}>
                {progress.isCompleted ? ui.finishedBadge : ui.progressLabel}
              </span>
              <span className="tabular-nums" style={{ color: progress.isCompleted ? 'var(--color-success)' : 'var(--bs-link-color)', fontWeight: 700 }}>
                {progress.percent}% ({progress.completedCount}/{progress.totalCount})
              </span>
            </div>
            <div
              style={{
                height: '4px',
                borderRadius: '4px',
                backgroundColor: 'var(--bg-surface-soft)',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  width: `${progress.percent}%`,
                  height: '100%',
                  backgroundColor: progress.isCompleted ? 'var(--color-success)' : 'var(--bs-primary)',
                  transition: 'width 240ms ease'
                }}
              />
            </div>
          </div>
        )}

        <div className="d-flex flex-wrap align-items-center justify-content-between pt-2 sk-hairline-top gap-2">
          <span style={{ fontSize: '0.78rem', color: 'var(--bs-secondary-color)' }} className="text-truncate">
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
                  className="sk-course-secondary-link text-decoration-none"
                  style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--bs-secondary-color)' }}
                >
                  {language === 'en' ? 'Syllabus' : 'Magawo'}
                </Link>
                <Link
                  to={`/learn/${course.slug}/${nextIncompleteLesson.slug}`}
                  className="sk-course-action-link d-inline-flex align-items-center gap-1 text-decoration-none"
                  style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--brand-accent)' }}
                >
                  <span>{ui.continueBtn}</span>
                  <i className="bi bi-arrow-right"></i>
                </Link>
              </>
            ) : (
              <Link
                to={`/learn/${course.slug}`}
                className="sk-course-action-link d-inline-flex align-items-center gap-1 text-decoration-none"
                style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--bs-link-color)' }}
              >
                <span>{progress.completedCount > 0 ? ui.continueBtn : ui.openBtn}</span>
                <i className="bi bi-arrow-right"></i>
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default CourseCard
