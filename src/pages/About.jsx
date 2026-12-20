import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, useReducedMotion } from 'framer-motion'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import Contact from "../components/Contact"
import Services from '../components/Services.jsx'
import ProfileProjects from '../components/ProfileProjects.jsx'
import AboutPartnersSection from '../components/partners/AboutPartnersSection.jsx'
import webDevImg from "../assets/Web Development.png"
import FounderImg from "../assets/Polish_20250527_105337925.png"
import { ALL_COURSES } from '../data/academy'
import { SplitDiscMatrix } from "../components/GeometricMotif"

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1]
    }
  })
}

function About() {
  const pageName = "about"
  const shouldReduceMotion = useReducedMotion()

  return (
    <>
      <Helmet>
        <title>About Softkhlome – Web Agency in Lilongwe, Malawi</title>
        <meta name="description" content="Discover Softkhlome's origin, engineering principles, and founder Brian Kamwera. Custom web development and UI design in Lilongwe, Malawi." />
        <link rel="canonical" href="https://softkhlome.vercel.app/about" />
        <link rel="alternate" hrefLang="en-MW" href="https://softkhlome.vercel.app/about" />
        <link rel="alternate" hrefLang="en" href="https://softkhlome.vercel.app/about" />
        <link rel="alternate" hrefLang="x-default" href="https://softkhlome.vercel.app/about" />
        <meta property="og:site_name" content="Softkhlome – Lilongwe, Malawi" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:locale:alternate" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="About Softkhlome – Web Agency in Lilongwe, Malawi" />
        <meta property="og:description" content="Discover Softkhlome's story, engineering principles, and founder Brian Kamwera. Custom web development and UI design in Lilongwe, Malawi." />
        <meta property="og:image" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta property="og:image:secure_url" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="720" />
        <meta property="og:image:height" content="696" />
        <meta property="og:image:alt" content="Softkhlome Web Agency Logo" />
        <meta property="og:url" content="https://softkhlome.vercel.app/about" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:domain" content="softkhlome.vercel.app" />
        <meta name="twitter:url" content="https://softkhlome.vercel.app/about" />
        <meta name="twitter:title" content="About Softkhlome – Web Agency in Lilongwe, Malawi" />
        <meta name="twitter:description" content="Discover Softkhlome's story, engineering principles, and founder Brian Kamwera. Custom web development and UI design in Lilongwe, Malawi." />
        <meta name="twitter:image" content="https://softkhlome.vercel.app/logo(2).png" />
        <meta name="twitter:image:alt" content="Softkhlome Web Agency" />
        <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": "https://softkhlome.vercel.app/about#webpage",
              "name": "About Softkhlome – Web Agency in Lilongwe, Malawi",
              "url": "https://softkhlome.vercel.app/about",
              "description": "Discover Softkhlome's story, engineering principles, and founder Brian Kamwera. Custom web development and UI design in Lilongwe, Malawi.",
              "inLanguage": "en-MW",
              "isPartOf": { "@id": "https://softkhlome.vercel.app/#website" },
              "mainEntity": { "@id": "https://softkhlome.vercel.app/#localbusiness" }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://softkhlome.vercel.app/" },
                { "@type": "ListItem", "position": 2, "name": "About", "item": "https://softkhlome.vercel.app/about" }
              ]
            }
          ]
        })}
        </script>
      </Helmet>

      <NavBar pageName={pageName} />

      <main style={{ backgroundColor: 'var(--bs-body-bg)' }}>
        {/* Hero Section */}
        <section id="about-hero" className="sk-page-hero sk-page-hero-tall pt-5 pb-0 overflow-hidden">
          <div className="container pt-3" style={{ maxWidth: '1120px' }}>
            <div className="row align-items-end g-4 g-lg-5 my-0">
              <div className="col-lg-6 pb-4 pb-lg-5 mb-lg-3">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={fadeInUp}
                  custom={0}
                >
                  <span className="section-kicker">About Softkhlome</span>
                  <h1 className="section-title mb-3">
                    Pioneering Modern Web Engineering in Malawi
                  </h1>
                </motion.div>

                <motion.p
                  className="lead mb-4"
                  initial="hidden"
                  animate="visible"
                  variants={fadeInUp}
                  custom={1}
                >
                  Discover our founding vision, technical rigor, and three unified service pillars—web development, graphic design, and Softkhlome Academy.
                </motion.p>

                <motion.div
                  className="d-flex flex-wrap gap-3"
                  initial="hidden"
                  animate="visible"
                  variants={fadeInUp}
                  custom={2}
                >
                  <a href="#contact" className="btn btn-accent btn-lg">
                    <span>Collaborate With Us</span>
                    <i className="bi bi-arrow-right" aria-hidden="true"></i>
                  </a>
                  <Link to="/learn" className="btn btn-brand-outline-light btn-lg">
                    <span>Softkhlome Academy</span>
                  </Link>
                </motion.div>
              </div>

              {/* Seamless Blended Cutout Portrait with Entrance Transition */}
              <div className="col-lg-6 d-flex align-items-end justify-content-center">
                <motion.img
                  src="/assets/aistudio/IMG-20260820-WA0887_9ed71f28.png"
                  alt="Happy business user engaging with a responsive web experience on mobile"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, x: 0, y: 0, scale: 1 }
                      : { opacity: 0, x: 96, y: 24, scale: 0.94 }
                  }
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="img-fluid d-block"
                  style={{
                    maxHeight: '520px',
                    width: 'auto',
                    scale: 1.5,
                    objectFit: 'contain',
                    objectPosition: 'bottom center'
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Origin & Values: Open Ruled Two-Column Editorial Split */}
        <section className="py-5 sk-cobalt-surface-band">
          <div className="container py-4" style={{ maxWidth: '1120px' }}>
            <div className="row g-0 sk-hairline-top sk-hairline-bottom">
              <motion.div
                className="col-md-6 sk-ruled-col"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
              >
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <i className="bi bi-compass" style={{ fontSize: '1.35rem', color: 'var(--bs-link-color)' }} aria-hidden="true"></i>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--bs-link-color)' }}>
                    Founded 2024 · Lilongwe
                  </span>
                </div>
                <h2 style={{ fontWeight: 800, fontSize: '1.45rem', color: 'var(--bs-body-color)', marginBottom: '0.75rem' }}>
                  Our Origin
                </h2>
                <p style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72, fontSize: '0.96rem', margin: 0 }}>
                  Softkhlome was founded in 2024 by <strong style={{ color: 'var(--bs-body-color)' }}>Brian Kamwera</strong>. What began as a personal showcase of web engineering capabilities quickly evolved into a full-scale digital agency and technology company offering custom web builds, graphic design, and Softkhlome Academy throughout Malawi.
                </p>
              </motion.div>

              <motion.div
                className="col-md-6 sk-ruled-col"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 }}
              >
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <i className="bi bi-gem" style={{ fontSize: '1.35rem', color: 'var(--brand-accent)' }} aria-hidden="true"></i>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--bs-link-color)' }}>
                    Core Values
                  </span>
                </div>
                <h2 style={{ fontWeight: 800, fontSize: '1.45rem', color: 'var(--bs-body-color)', marginBottom: '0.75rem' }}>
                  What We Stand For
                </h2>
                <p style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72, fontSize: '0.96rem', margin: 0 }}>
                  Operating with a client-first philosophy, we view every project as a strategic partnership. Our core pillars—innovation, quality, and transparent communication—ensure that every web application, UI design, and technical consultation produces tangible, long-term business value.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission Section (#004CF6 Electric Cobalt Open Asymmetric Spread) */}
        <section className="sk-cobalt-band py-5">
          <div className="container py-4" style={{ maxWidth: '1120px' }}>
            <div className="row g-5 align-items-center">
              <motion.div
                className="col-lg-6"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
              >
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="section-kicker mb-0">Guiding Purpose</span>
                  <SplitDiscMatrix rows={2} cols={4} size={14} gap={6} variant="on-cobalt" />
                </div>

                <h2 className="section-title mb-3">
                  Empowering <span className="sk-cobalt-sky">African Brands</span>
                </h2>

                <p className="sk-cobalt-woven-muted mb-3" style={{ lineHeight: 1.72, fontSize: '0.98rem' }}>
                  Our mission is to empower businesses and individuals through innovative web solutions that drive growth, enhance user experiences, and foster digital transformation. We are committed to delivering high-quality, scalable applications.
                </p>
                <p className="sk-cobalt-woven-muted mb-0" style={{ lineHeight: 1.72, fontSize: '0.98rem' }}>
                  Our core values of integrity, innovation, and client partnership guide every milestone from discovery to deployment.
                </p>
              </motion.div>

              <motion.div
                className="col-lg-6"
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
              >
                <div className="sk-art-frame" style={{ aspectRatio: '16 / 10' }}>
                  <img
                    src={webDevImg}
                    alt="Web Development Mission"
                    className="w-100 h-100"
                    loading="lazy"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Leadership Section: Open Portrait + Engineering Manifesto */}
        <section className="py-5" style={{ backgroundColor: 'var(--bs-body-bg)', borderTop: '1px solid var(--bs-border-color)' }}>
          <div className="container py-4" style={{ maxWidth: '1120px' }}>
            <div className="row g-5 align-items-center">
              <motion.div
                className="col-lg-5"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
              >
                <figure className="mb-0">
                  <div className="sk-art-frame mb-3" style={{ aspectRatio: '4 / 4.2', backgroundColor: 'var(--bg-surface-soft)' }}>
                    <img
                      src={FounderImg}
                      alt="Brian Kamwera - Founder"
                      className="w-100 h-100"
                      style={{ objectFit: 'cover', objectPosition: 'center top' }}
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="pt-2 sk-hairline-top d-flex align-items-baseline justify-content-between gap-2 flex-wrap">
                    <strong style={{ fontSize: '1.15rem', color: 'var(--bs-body-color)' }}>Brian Kamwera</strong>
                    <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--bs-link-color)' }}>
                      Founder &amp; Lead Developer
                    </span>
                  </figcaption>
                </figure>
              </motion.div>

              <motion.div
                className="col-lg-7"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 }}
              >
                <span className="section-kicker">Leadership</span>
                <h2 className="section-title mb-3">
                  One Unified Company, Direct Accountability
                </h2>

                <p style={{ color: 'var(--bs-secondary-color)', lineHeight: 1.72, fontSize: '0.96rem', marginBottom: '1.5rem' }}>
                  Softkhlome operates with focused engineering discipline across client software delivery, brand identity design, and bilingual digital skills training through Softkhlome Academy. Clients collaborate directly with the founder leading technical architecture from discovery to launch.
                </p>

                <div className="d-flex flex-wrap gap-3 mb-5">
                  <Link to="/developer" className="btn btn-primary">
                    <i className="bi bi-person-badge" aria-hidden="true"></i>
                    <span>Meet the Founder</span>
                  </Link>
                  <Link to="/learn" className="btn btn-brand-outline">
                    <i className="bi bi-mortarboard" aria-hidden="true"></i>
                    <span>Explore Softkhlome Academy</span>
                  </Link>
                </div>

                <div className="row g-0 pt-4 sk-hairline-top tabular-nums">
                  <div className="col-4 sk-ruled-col py-2">
                    <span className="sk-editorial-index d-block" style={{ fontSize: '2rem' }}>
                      2024
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--bs-secondary-color)' }}>Founded in Lilongwe</span>
                  </div>
                  <div className="col-4 sk-ruled-col py-2">
                    <span className="sk-editorial-index d-block" style={{ fontSize: '2rem' }}>
                      {ALL_COURSES.length}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--bs-secondary-color)' }}>Academy Courses</span>
                  </div>
                  <div className="col-4 sk-ruled-col py-2">
                    <span className="sk-editorial-index d-block" style={{ fontSize: '2rem' }}>
                      3
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--bs-secondary-color)' }}>Unified Pillars</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <AboutPartnersSection />

        <section className="py-5 sk-cobalt-surface-band">
          <ProfileProjects />
        </section>

        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default About