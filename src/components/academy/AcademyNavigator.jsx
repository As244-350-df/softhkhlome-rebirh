import React, { useState, useMemo, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAcademy } from '../../context/academyContext'
import {
  ACADEMY_CATEGORIES,
  ALL_COURSES,
  getAllCourseLessons,
  localizeCategory,
  localizeCourse,
  localizeLesson
} from '../../data/academy'
import { getAcademyUi } from '../../data/academy/uiTranslations'
import { stripFormatting } from '../../utils/formatText'

const SHORT_TRACK_LABELS = {
  programming: { ny: 'Programming', en: 'Programming' },
  'web-development': { ny: 'Web Dev', en: 'Web Dev' },
  databases: { ny: 'Databases', en: 'Databases' },
  'computer-science': { ny: 'CS & Linux', en: 'CS & Linux' },
  'computer-literacy': { ny: 'Office & Excel', en: 'Office & Excel' }
}

function AcademyNavigator({ activeCategorySlug = '', activeCourseSlug = '' }) {
  const { language } = useAcademy()
  const ui = getAcademyUi(language)
  const navigate = useNavigate()

  const [searchTerm, setSearchTerm] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [highlightIndex, setHighlightIndex] = useState(0)
  const containerRef = useRef(null)

  const searchIndex = useMemo(() => {
    const courseEntries = ALL_COURSES.map((raw) => {
      const loc = localizeCourse(raw, language)
      const lessons = getAllCourseLessons(raw)
      return {
        kind: 'course',
        route: `/learn/${raw.slug}`,
        slug: raw.slug,
        title: loc.title,
        subtitle: `${raw.modules.length} ${ui.modulesLabel} · ${lessons.length} ${ui.lessonsLabel}`,
        searchText: `${raw.title} ${raw.chichewaTitle || ''} ${raw.en?.title || ''} ${raw.slug}`.toLowerCase()
      }
    })

    const lessonEntries = ALL_COURSES.flatMap((raw) => {
      const locCourse = localizeCourse(raw, language)
      return getAllCourseLessons(raw).map((rawLesson) => {
        const locLesson = localizeLesson(rawLesson, language, raw)
        const cleanTitle = stripFormatting(locLesson.title)
        return {
          kind: 'lesson',
          route: `/learn/${raw.slug}/${rawLesson.slug}`,
          slug: `${raw.slug}/${rawLesson.slug}`,
          title: cleanTitle,
          subtitle: `${locCourse.title} · ${ui.moduleLabel} ${rawLesson.moduleOrder}`,
          searchText: `${cleanTitle} ${rawLesson.title} ${rawLesson.titleEn || ''} ${locCourse.title} ${raw.slug}`.toLowerCase()
        }
      })
    })

    return { courseEntries, lessonEntries }
  }, [language, ui.lessonsLabel, ui.moduleLabel, ui.modulesLabel])

  const results = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    if (!q) return []
    const matchedCourses = searchIndex.courseEntries.filter((c) => c.searchText.includes(q)).slice(0, 5)
    const matchedLessons = searchIndex.lessonEntries.filter((l) => l.searchText.includes(q)).slice(0, 6)
    return [...matchedCourses, ...matchedLessons]
  }, [searchIndex, searchTerm])

  useEffect(() => {
    const onDocClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const handleSelectResult = (item) => {
    if (!item) return
    setIsOpen(false)
    setSearchTerm('')
    navigate(item.route)
  }

  const handleKeyDown = (e) => {
    if (!isOpen || results.length === 0) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlightIndex((prev) => (prev + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlightIndex((prev) => (prev - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      handleSelectResult(results[highlightIndex] || results[0])
    } else if (e.key === 'Escape') {
      setIsOpen(false)
    }
  }

  return (
    <nav
      aria-label={language === 'en' ? 'Quick Academy Track & Course Navigation' : 'Njira Yachidule ya Maphunziro'}
      className="sk-academy-nav py-2"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-subtle)'
      }}
    >
      <div className="container" style={{ maxWidth: '1200px' }}>
        <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center justify-content-between gap-2" style={{ minWidth: 0 }}>
          {/* Track Links Strip */}
          <div
            className="sk-nav-inline-links pb-1 pb-lg-0"
            style={{ minWidth: 0, flex: '1 1 auto' }}
          >
            <Link
              to="/learn"
              className={`sk-track-link ${!activeCategorySlug && !activeCourseSlug ? 'active' : ''}`.trim()}
            >
              <i className="bi bi-grid-3x3-gap" aria-hidden="true"></i>
              <span>{ui.allTracksLabel}</span>
            </Link>

            {ACADEMY_CATEGORIES.map((rawCat) => {
              const cat = localizeCategory(rawCat, language)
              const isActive = activeCategorySlug === cat.slug
              const shortLabel = SHORT_TRACK_LABELS[cat.slug]?.[language === 'en' ? 'en' : 'ny'] || cat.title
              return (
                <Link
                  key={cat.slug}
                  to={cat.route}
                  className={`sk-track-link ${isActive ? 'active' : ''}`.trim()}
                  title={cat.displayTitle || cat.title}
                >
                  <i className={`bi ${cat.icon}`} aria-hidden="true"></i>
                  <span>{shortLabel}</span>
                </Link>
              )
            })}
          </div>

          {/* Instant Course & Lesson Quick-Jump Search */}
          <div ref={containerRef} className="position-relative" style={{ width: '100%', maxWidth: '340px', flex: '0 1 auto', minWidth: 0 }}>
            <div className="input-group input-group-sm">
              <span
                className="input-group-text"
                style={{
                  backgroundColor: 'var(--bg-surface-soft)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-subtle)'
                }}
              >
                <i className="bi bi-search" aria-hidden="true"></i>
              </span>
              <input
                type="search"
                className="form-control form-control-sm"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setIsOpen(true)
                  setHighlightIndex(0)
                }}
                onFocus={() => {
                  if (searchTerm.trim()) setIsOpen(true)
                }}
                onKeyDown={handleKeyDown}
                placeholder={ui.quickJumpPlaceholder}
                aria-label={ui.quickJumpPlaceholder}
                aria-expanded={isOpen && results.length > 0}
                autoComplete="off"
              />
            </div>

            {isOpen && searchTerm.trim().length > 0 && (
              <div
                role="listbox"
                className="position-absolute start-0 end-0 mt-1 rounded-3 overflow-hidden"
                style={{
                  zIndex: 1060,
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-accent)',
                  boxShadow: 'var(--shadow-lg)',
                  maxHeight: '360px',
                  overflowY: 'auto'
                }}
              >
                {results.length === 0 ? (
                  <div className="p-3 text-center" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    {language === 'en' ? 'No matching courses or lessons found.' : 'Palibe course kapena phunziro lapezeka.'}
                  </div>
                ) : (
                  <div className="py-1">
                    {results.map((item, idx) => {
                      const active = idx === highlightIndex
                      return (
                        <button
                          key={`${item.kind}-${item.slug}-${idx}`}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onMouseEnter={() => setHighlightIndex(idx)}
                          onClick={() => handleSelectResult(item)}
                          className="sk-search-option w-100 text-start px-3 py-2 border-0 d-flex align-items-center justify-content-between gap-2"
                          style={{
                            backgroundColor: active ? 'var(--bg-surface-alt)' : 'transparent',
                            color: 'var(--text-main)',
                            cursor: 'pointer',
                            borderBottom: idx < results.length - 1 ? '1px solid var(--border-subtle)' : 'none'
                          }}
                        >
                          <div style={{ minWidth: 0 }}>
                            <div
                              className="text-truncate"
                              style={{
                                fontSize: '0.86rem',
                                fontWeight: 700,
                                color: active ? 'var(--color-primary)' : 'var(--text-main)'
                              }}
                            >
                              <i
                                className={`bi ${item.kind === 'course' ? 'bi-book' : 'bi-file-earmark-code'} me-2`}
                                style={{ color: item.kind === 'course' ? 'var(--color-primary)' : 'var(--color-accent)' }}
                                aria-hidden="true"
                              ></i>
                              {item.title}
                            </div>
                            <div className="text-truncate" style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', paddingLeft: '1.35rem' }}>
                              {item.kind === 'course' ? (language === 'en' ? 'Course' : 'Course') : (language === 'en' ? 'Lesson' : 'Phunziro')} · {item.subtitle}
                            </div>
                          </div>
                          <i className="bi bi-arrow-return-left flex-shrink-0" style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }} aria-hidden="true"></i>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default AcademyNavigator
