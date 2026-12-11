import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyBreadcrumbs from '../../components/academy/AcademyBreadcrumbs'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import CourseCard from '../../components/academy/CourseCard'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import { useAcademy } from '../../context/academyContext'
import {
  ACADEMY_CATEGORIES,
  getCategoryBySlug,
  getCoursesByCategory,
  getCourseBySlug,
  localizeCategory,
  localizeCourse
} from '../../data/academy'
import { getAcademyUi } from '../../data/academy/uiTranslations'
import csImage from '../../assets/images/academy_cs_systems_1796193950461.jpg'

function LearnCategory({ categorySlug }) {
  const { language } = useAcademy()
  const ui = getAcademyUi(language)
  const rawCategory = getCategoryBySlug(categorySlug)
  const category = localizeCategory(rawCategory, language)
  const [query, setQuery] = useState('')

  const courses = useMemo(() => {
    const base = getCoursesByCategory(categorySlug)
    if (!query.trim()) return base
    const q = query.trim().toLowerCase()
    return base.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (c.chichewaTitle || '').toLowerCase().includes(q) ||
        (c.en?.title || '').toLowerCase().includes(q) ||
        (c.en?.tagline || '').toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q)
    )
  }, [categorySlug, query])

  if (!category) return null

  const canonicalUrl = `https://softkhlome.web.app${category.route}`

  return (
    <>
      <Helmet>
        <title>{`${category.title} – Softkhlome Academy (Chichewa / English) available for now`}</title>
        <meta name="description" content={category.displayDescription || category.description} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${category.title} – Softkhlome Academy`} />
        <meta property="og:description" content={category.displayDescription || category.description} />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': `${canonicalUrl}#webpage`,
                url: canonicalUrl,
                name: `${category.title} – Softkhlome Academy`,
                description: category.description,
                inLanguage: ['ny-MW', 'en-MW']
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.web.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: 'https://softkhlome.web.app/learn' },
                  { '@type': 'ListItem', position: 3, name: category.title, item: canonicalUrl }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bg-canvas)' }}>
        <AcademyNavigator activeCategorySlug={categorySlug} />
        <section className="sk-page-hero py-5">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2">
              <AcademyBreadcrumbs
                items={[
                  { label: 'Home', to: '/' },
                  { label: 'Academy', to: '/learn' },
                  { label: language === 'en' ? category.displayTitle : category.title }
                ]}
              />
              <LanguageSwitch />
            </div>

            <div className="row g-4 align-items-center">
              <div className="col-lg-8">
                <span className="section-kicker">{category.title}</span>
                <h1 className="section-title mb-2">
                  {language === 'en' ? category.displayTitle : category.chichewaTitle}
                </h1>
                <p className="lead mb-3">
                  {language === 'en' ? category.displayDescription : category.description}
                </p>
                <div
                  className="hero-surface-box p-3 rounded-3 mb-4"
                  style={{ fontSize: '0.9rem' }}
                >
                  <strong style={{ color: 'var(--bs-link-color)' }}>
                    {language === 'en' ? 'Recommended Path: ' : 'Njira Yoyenera Yophunzirira: '}
                  </strong>
                  <span>
                    {language === 'en' ? category.displayPathSummary : category.learningPathSummary}
                  </span>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  <a href="#track-courses" className="btn btn-accent">
                    <span>{language === 'en' ? 'Explore Track Courses' : 'Onani Maphunziro'}</span>
                    <i className="bi bi-arrow-down-right"></i>
                  </a>
                  <Link to="/learn" className="btn btn-brand-outline-light">
                    <i className="bi bi-grid"></i>
                    <span>{language === 'en' ? 'All Tracks' : 'Magulu Onse'}</span>
                  </Link>
                </div>
              </div>

              {categorySlug === 'computer-science' && (
                <div className="col-lg-4">
                  <div className="rounded-3 overflow-hidden" style={{ border: '1px solid rgba(255, 255, 255, 0.22)' }}>
                    <img
                      src={csImage}
                      alt="Computer architecture, Linux, databases, and networks diagram"
                      className="img-fluid w-100"
                      style={{ maxHeight: '220px', objectFit: 'cover' }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Recommended Order & Course Cards */}
        <section id="track-courses" className="py-5 sk-cobalt-surface-band">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="row g-3 align-items-center justify-content-between mb-4">
              <div className="col-md-7">
                <h2 className="mb-1" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                  {language === 'en' ? `Courses in This Track (${courses.length})` : `Maphunziro M’gululi (${courses.length})`}
                </h2>
                <p className="mb-0" style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  {language === 'en'
                    ? 'Every course progresses step-by-step from Beginner to Expert with structured modules, quizzes, and interactive coding labs.'
                    : 'Phunziro lirilonse lili ndi magawo oyambira mpaka ukadaulo wapamwamba, ma quiz, ndi ma coding lab.'}
                </p>
              </div>
              <div className="col-md-5">
                <input
                  type="search"
                  className="form-control"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={language === 'en' ? `Search inside ${category.title}...` : `Fufuzani mkati mwa ${category.title}...`}
                  aria-label="Search inside track"
                />
              </div>
            </div>

            <div className="row g-4 mb-5">
              {courses.map((course) => (
                <div key={course.slug} className="col-md-6 col-lg-4">
                  <CourseCard course={course} />
                </div>
              ))}
            </div>

            {/* Balanced White-Header + Woven-Cobalt Recommended Sequence Card */}
            <div className="sk-split-card mb-4">
              <div
                className="px-4 py-3 d-flex align-items-center justify-content-between flex-wrap gap-2"
                style={{ backgroundColor: 'var(--bs-body-bg)', borderBottom: '1px solid var(--bs-border-color)' }}
              >
                <h3 className="mb-0" style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--bs-body-color)' }}>
                  {ui.recommendedOrderTitle}
                </h3>
                <span className="tabular-nums" style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--bs-secondary-color)' }}>
                  {category.recommendedOrder.length} {language === 'en' ? 'Ordered Courses' : 'Maphunziro Mwandondomeko'}
                </span>
              </div>

              <div className="sk-cobalt-woven p-4">
                <div className="row g-2 tabular-nums">
                  {category.recommendedOrder.map((slug, idx) => {
                    const target = localizeCourse(getCourseBySlug(slug), language)
                    if (!target) return null
                    return (
                      <div key={slug} className="col-sm-6 col-lg-4">
                        <Link
                          to={`/learn/${target.slug}`}
                          className="d-flex align-items-center justify-content-between py-2 text-decoration-none"
                          style={{
                            borderBottom: '1px solid rgba(255, 255, 255, 0.16)',
                            color: '#FFFFFF',
                            fontSize: '0.86rem',
                            fontWeight: 600
                          }}
                        >
                          <span className="text-truncate pe-2">
                            <span style={{ color: '#7DD3FC', fontWeight: 700, marginRight: '6px' }}>
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            {target.title}
                          </span>
                          <i className="bi bi-arrow-right flex-shrink-0" style={{ color: '#7DD3FC' }}></i>
                        </Link>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Other Categories Quick Switcher */}
            <div className="pt-3 hairline-divider">
              <h4 className="mb-3" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                {ui.otherCategoriesTitle}
              </h4>
              <div className="d-flex flex-wrap gap-2">
                {ACADEMY_CATEGORIES.filter((c) => c.slug !== categorySlug).map((c) => {
                  const locOther = localizeCategory(c, language)
                  return (
                    <Link key={c.slug} to={c.route} className="btn btn-brand-outline btn-sm">
                      <i className={`bi ${c.icon}`}></i>
                      <span>{language === 'en' ? locOther.displayTitle : c.title}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default LearnCategory
