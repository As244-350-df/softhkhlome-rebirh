import React, { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import NavBar from '../../components/NavBar'
import Footer from '../../components/Footer'
import AcademyNavigator from '../../components/academy/AcademyNavigator'
import CourseCard from '../../components/academy/CourseCard'
import LanguageSwitch from '../../components/academy/LanguageSwitch'
import { TrackHeroArt } from '../../components/TechArtShowcase'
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

const trackHeroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.03 }
  }
}

const trackHeroItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] }
  }
}

function LearnCategory({ categorySlug }) {
  const { language, setStudyContext } = useAcademy()
  const ui = getAcademyUi(language)
  const rawCategory = getCategoryBySlug(categorySlug)
  const category = localizeCategory(rawCategory, language)
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!category) return
    setStudyContext({
      pageType: 'category',
      language,
      route: category.route || `/learn/${categorySlug}`,
      categoryTitle: category.displayTitle || category.title,
      introduction: category.displayDescription || category.description || ''
    })
  }, [category, categorySlug, language, setStudyContext])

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

  const canonicalUrl = `https://softkhlome.vercel.app${category.route}`

  return (
    <>
      <Helmet>
        <title>{`${category.title} – Softkhlome Academy (Chichewa / English)`}</title>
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
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://softkhlome.vercel.app/' },
                  { '@type': 'ListItem', position: 2, name: 'Academy', item: 'https://softkhlome.vercel.app/learn' },
                  { '@type': 'ListItem', position: 3, name: category.title, item: canonicalUrl }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      <NavBar />

      <main style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        <AcademyNavigator activeCategorySlug={categorySlug} />

        {/* Artistic Track Hero with Transparent Track-Specific Tech Artwork */}
        <section className="sk-page-hero py-5 overflow-hidden">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
              <span className="section-kicker sk-wrap-text mb-0">{category.title}</span>
              <LanguageSwitch />
            </div>

            <div className="row g-5 align-items-center">
              <div className="col-lg-7 min-w-0">
                <motion.div variants={trackHeroContainer} initial="hidden" animate="visible">
                  <motion.h1 variants={trackHeroItem} className="section-title sk-wrap-text mb-3">
                    {language === 'en' ? category.displayTitle : category.chichewaTitle}
                  </motion.h1>
                  <motion.p variants={trackHeroItem} className="lead mb-4" style={{ maxWidth: '58ch' }}>
                    {language === 'en' ? category.displayDescription : category.description}
                  </motion.p>
                  <motion.div variants={trackHeroItem} className="d-flex flex-wrap gap-2">
                    <a href="#track-courses" className="btn btn-accent">
                      <span>{language === 'en' ? 'Explore Track Courses' : 'Onani Maphunziro'}</span>
                      <i className="bi bi-arrow-down-right"></i>
                    </a>
                    <Link to="/learn" className="btn btn-brand-outline-light">
                      <i className="bi bi-grid"></i>
                      <span>{language === 'en' ? 'All Tracks' : 'Magulu Onse'}</span>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>

              <div className="col-lg-5">
                <TrackHeroArt trackSlug={categorySlug} />
              </div>
            </div>
          </div>
        </section>

        {/* Minimalist Unboxed Hairline Courses Catalog */}
        <section id="track-courses" className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)' }}>
          <div className="container py-2" style={{ maxWidth: '1160px' }}>
            <div className="row g-3 align-items-end justify-content-between pb-4 mb-4 sk-hairline-bottom">
              <div className="col-md-7">
                <span className="section-kicker-orange">{category.title}</span>
                <h2 className="mb-1" style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.05rem)', fontWeight: 800 }}>
                  {language === 'en' ? `Courses in This Track (${courses.length})` : `Maphunziro M’gululi (${courses.length})`}
                </h2>
                <p className="mb-0" style={{ fontSize: '0.9rem', color: 'var(--bs-secondary-color)' }}>
                  {language === 'en'
                    ? 'Every course progresses step-by-step from complete beginner to expert mastery with modules, visual diagrams, quizzes, and coding labs.'
                    : 'Phunziro lirilonse lili ndi magawo oyambira mosavuta mpaka ukadaulo wapamwamba, zithunzi zomvetsera, ma quiz, ndi ma coding lab.'}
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

            <div className="row g-4">
              {courses.map((course) => (
                <div key={course.slug} className="col-md-6 col-lg-4">
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Electric Cobalt Recommended Sequence & Other Tracks Band */}
        <section className="py-5 sk-cobalt-band">
          <div className="container py-2" style={{ maxWidth: '1160px' }}>
            <div className="row g-4 align-items-end pb-4 mb-4 sk-cobalt-hairline-bottom">
              <div className="col-md-8">
                <span className="section-kicker">{language === 'en' ? 'Curriculum Flow' : 'Ndondomeko'}</span>
                <h2 className="section-title mb-0" style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2rem)' }}>
                  {ui.recommendedOrderTitle}
                </h2>
              </div>
              <div className="col-md-4 text-md-end tabular-nums" style={{ fontSize: '0.86rem', fontWeight: 600, color: '#7DD3FC' }}>
                {category.recommendedOrder.length} {language === 'en' ? 'Ordered Courses' : 'Maphunziro Mwandondomeko'}
              </div>
            </div>

            <div className="row g-3 mb-5 tabular-nums">
              {category.recommendedOrder.map((slug, idx) => {
                const target = localizeCourse(getCourseBySlug(slug), language)
                if (!target) return null
                return (
                  <div key={slug} className="col-sm-6 col-lg-4 min-w-0">
                    <Link
                      to={`/learn/${target.slug}`}
                      className="sk-cobalt-row d-flex align-items-start justify-content-between gap-2 text-decoration-none h-100"
                      style={{ color: '#FFFFFF', fontSize: '0.92rem', fontWeight: 600 }}
                    >
                      <span className="sk-wrap-text pe-1" style={{ flex: '1 1 0%', lineHeight: 1.42 }}>
                        <span style={{ color: '#7DD3FC', fontWeight: 700, marginRight: '8px' }}>
                          {idx + 1}.
                        </span>
                        {target.title}
                      </span>
                      <i className="bi bi-arrow-right flex-shrink-0" style={{ color: '#7DD3FC', marginTop: '2px' }}></i>
                    </Link>
                  </div>
                )
              })}
            </div>

            <div className="pt-4 sk-cobalt-hairline-top">
              <h3 className="mb-3" style={{ fontSize: '0.96rem', fontWeight: 700, color: 'rgba(255,255,255,0.88)' }}>
                {ui.otherCategoriesTitle}
              </h3>
              <div className="d-flex flex-wrap gap-2">
                {ACADEMY_CATEGORIES.filter((c) => c.slug !== categorySlug).map((c) => {
                  const locOther = localizeCategory(c, language)
                  return (
                    <Link
                      key={c.slug}
                      to={c.route}
                      className="btn btn-brand-outline-light btn-sm sk-wrap-text text-start"
                      style={{ whiteSpace: 'normal', maxWidth: '100%' }}
                    >
                      <i className={`bi ${c.icon} flex-shrink-0`}></i>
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
