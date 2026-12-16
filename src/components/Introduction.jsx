import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import heroImg1 from '../assets/hero3.jpg'
import heroImg2 from '../assets/hero2.jpg'
import heroImg3 from '../assets/campaign-creators-iEiUITs149M-unsplash.jpg'
import heroImg4 from '../assets/faizur-rehman-d7h4kZXmHhk-unsplash.jpg'
import { HeroTechSculpture } from './TechArtShowcase'
import { SplitDiscMatrix } from './GeometricMotif'

const HERO_SLIDES = [
  {
    src: heroImg1,
    alt: 'Softkhlome modern software engineering workspace',
    caption: 'Web Design & Software Engineering'
  },
  {
    src: heroImg2,
    alt: 'Responsive React web application interface development',
    caption: 'Custom React Web Applications'
  },
  {
    src: heroImg3,
    alt: 'Collaborative digital strategy and creative design session',
    caption: 'Digital Strategy & Brand Growth'
  },
  {
    src: heroImg4,
    alt: 'Clean UI/UX wireframing and frontend development',
    caption: 'Mobile-First UI/UX Systems'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      ease: [0.16, 1, 0.3, 1]
    }
  }
}

function Introduction() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isPaused || prefersReduced) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5500)

    return () => clearInterval(interval)
  }, [isPaused])

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
  }

  return (
    <div
      className="navbar-intro mb-0 pb-0"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Image Carousel */}
      <div className="hero-carousel-layer" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[currentSlide].src}
            src={HERO_SLIDES[currentSlide].src}
            alt={HERO_SLIDES[currentSlide].alt}
            referrerPolicy="no-referrer"
            className="hero-carousel-img"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.55, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          />
        </AnimatePresence>
      </div>

      {/* Electric Cobalt / Deep Obsidian Gradient Scrim */}
      <div className="hero-gradient-overlay" aria-hidden="true" />

      <div className="navbar-intro-cont">
        <section className="hero px-md-4 px-2 py-4">
          <div className="container" style={{ maxWidth: '1160px' }}>
            <div className="row g-5 align-items-center">
              {/* Left Editorial Typography & Kinetic Reveal */}
              <div className="col-12 col-lg-7">
                <motion.div
                  className="text-center text-lg-start py-2 py-lg-4"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <motion.div
                    variants={itemVariants}
                    className="d-flex align-items-center justify-content-center justify-content-lg-start gap-3 mb-3 flex-wrap"
                  >
                    <p className="hero-kicker d-inline-flex align-items-center flex-wrap gap-2 mb-0">
                      <i className="bi bi-compass d-none" style={{ color: '#7DD3FC' }} aria-hidden="true"></i>
                      <span className='d-none'>Lilongwe, Malawi</span>
                    </p>
                  </motion.div>

                  <motion.h1
                    variants={itemVariants}
                    className="mb-4 text-white mx-auto mx-lg-0"
                    style={{ maxWidth: '16ch' }}
                  >
                    Custom Web Development &amp; Design in{' '}
                    <span className="color-accent">Malawi</span>.
                  </motion.h1>

                  <motion.p
                    variants={itemVariants}
                    className="lead mb-4 mx-auto mx-lg-0"
                    style={{ maxWidth: '52ch' }}
                  >
                    Softkhlome is a Lilongwe software and website development company building fast React web apps, visual brand systems, and developer training across Malawi.
                  </motion.p>

                  <motion.div
                    variants={itemVariants}
                    className="d-flex justify-content-center justify-content-lg-start gap-3 flex-wrap pt-2"
                  >
                    <motion.a
                      href="#contact"
                      className="btn btn-accent btn-lg"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>Start Your Project</span>
                      <i className="bi bi-arrow-right"></i>
                    </motion.a>
                    <motion.a
                      href="#services"
                      className="btn btn-brand-outline-light btn-lg"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>Explore Services</span>
                    </motion.a>
                  </motion.div>

                  {/* Carousel Navigation Controls + Geometric Accent */}
                  <motion.div
                    variants={itemVariants}
                    className="d-flex align-items-center justify-content-center justify-content-lg-between gap-4 mt-5 pt-2 flex-wrap"
                    aria-label="Hero showcase slides"
                  >
                    <div className="d-flex align-items-center gap-3">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous hero slide"
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          border: '1px solid rgba(255, 255, 255, 0.38)',
                          backgroundColor: 'rgba(6, 9, 19, 0.45)',
                          color: '#FFFFFF',
                          display: 'none',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          fontSize: '0.82rem',
                          transition: 'background-color 150ms ease'
                        }}
                      >
                        <i className="bi bi-chevron-left"></i>
                      </button>

                      <div className="d-flex align-items-center gap-2">
                        {HERO_SLIDES.map((slide, idx) => {
                          const isActive = idx === currentSlide
                          return (
                            <button
                              key={slide.caption}
                              type="button"
                              onClick={() => setCurrentSlide(idx)}
                              aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                              aria-current={isActive ? 'true' : 'false'}
                              style={{
                                width: isActive ? '26px' : '8px',
                                height: '8px',
                                borderRadius: '999px',
                                border: 'none',
                                padding: 0,
                                backgroundColor: isActive ? 'var(--brand-accent)' : 'rgba(255, 255, 255, 0.42)',
                                cursor: 'pointer',
                                transition: 'width 220ms cubic-bezier(0.16, 1, 0.3, 1), background-color 220ms ease'
                              }}
                            />
                          )
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next hero slide"
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          border: '1px solid rgba(255, 255, 255, 0.38)',
                          backgroundColor: 'rgba(6, 9, 19, 0.45)',
                          color: '#FFFFFF',
                          display: 'none',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          fontSize: '0.82rem',
                          transition: 'background-color 150ms ease'
                        }}
                      >
                        <i className="bi bi-chevron-right"></i>
                      </button>
                    </div>

                    <div className="d-none d-lg-block opacity-75">
                      <SplitDiscMatrix rows={2} cols={5} size={13} gap={6} variant="on-cobalt" />
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Right Column: Background-Free Animated Isometric Tech Sculpture */}
              <div className="col-12 col-lg-5">
                <HeroTechSculpture />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Introduction
