import { useEffect, Component } from "react"
import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from "react-router-dom"
import { Helmet, HelmetProvider } from 'react-helmet-async'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home'
import About from './pages/About'
import Profile from './pages/Profile'
import Partners from './pages/Partners'
import PartnerDetail from './pages/PartnerDetail'
import Policy from './pages/Policy'
import TermsMod from './components/TermsMod'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import LearnHome from './pages/learn/LearnHome'
import LearnCategory from './pages/learn/LearnCategory'
import CoursePage from './pages/learn/CoursePage'
import ModulePage from './pages/learn/ModulePage'
import LessonPage from './pages/learn/LessonPage'
import LicensingRegistry from './pages/learn/LicensingRegistry'
import AcademyTutorSidebar from './components/academy/AcademyTutorSidebar'
import { ToastProvider } from './components/GlobalToast'
import { AcademyProvider } from './context/AcademyProvider'
import './index.css'
import './App.css'
import "bootstrap-icons/font/bootstrap-icons.css"

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <>
          <NavBar />
          <main
            className="py-5 d-flex align-items-center justify-content-center"
            style={{ backgroundColor: 'var(--bs-body-bg)', minHeight: '65vh' }}
          >
            <div className="container text-center" style={{ maxWidth: '540px' }}>
              <span className="section-kicker">Navigation Notice</span>
              <h1 className="section-title mb-3">Unable to Render Page</h1>
              <p className="section-subtitle mb-4">
                A temporary loading issue occurred. Reload this page or return to the Academy catalog.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined') window.location.reload()
                  }}
                  className="btn btn-primary"
                >
                  <span>Reload Page</span>
                  <i className="bi bi-arrow-clockwise"></i>
                </button>
                <a href="/learn" className="btn btn-brand-outline">
                  <span>Open Academy</span>
                </a>
              </div>
            </div>
          </main>
          <Footer />
        </>
      )
    }
    return this.props.children
  }
}

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return

    const mainPages = pathname === '/' || pathname === '/about' || pathname === '/developer' || pathname === '/policy'
    let frame
    let hashTimer

    document.body.classList.toggle('scroll-transitions-enabled', mainPages)

    if (mainPages) {
      frame = window.requestAnimationFrame(() => {
        document.querySelectorAll('.navbar-intro, main > section, main > div').forEach((section) => {
          section.classList.add('scroll-section')
        })

        const sections = document.querySelectorAll('.scroll-section')
        if ('IntersectionObserver' in window) {
          const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible')
              } else if (entry.boundingClientRect.top > 0) {
                entry.target.classList.remove('is-visible')
              }
            })
          }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' })

          sections.forEach((section) => observer.observe(section))
          window.__softkhlomeSectionObserver = observer
        } else {
          sections.forEach((section) => section.classList.add('is-visible'))
        }
      })
    }

    if (hash) {
      const targetId = hash.replace('#', '')
      const scrollToTarget = () => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return true
        }
        return false
      }

      if (!scrollToTarget()) {
        hashTimer = setTimeout(scrollToTarget, 120)
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      if (hashTimer) clearTimeout(hashTimer)
      document.body.classList.remove('scroll-transitions-enabled')
      if (window.__softkhlomeSectionObserver) {
        window.__softkhlomeSectionObserver.disconnect()
        window.__softkhlomeSectionObserver = null
      }
      document.querySelectorAll('.scroll-section').forEach((section) => {
        section.classList.remove('scroll-section', 'is-visible')
      })
    }
  }, [pathname, hash])

  return null
}

function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found – Softkhlome</title>
        <meta name="description" content="The requested page could not be found on Softkhlome." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <NavBar />
      <main
        className="py-5 d-flex align-items-center justify-content-center"
        style={{ backgroundColor: 'var(--bs-body-bg)', minHeight: '65vh' }}
      >
        <div className="container text-center" style={{ maxWidth: '540px' }}>
          <span className="section-kicker">404 Error</span>
          <h1 className="section-title mb-3">Page Not Found</h1>
          <p className="section-subtitle mb-4">
            The page you are looking for may have moved or does not exist.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link to="/" className="btn btn-primary">
              <span>Return to Home</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
            <Link to="/learn" className="btn btn-brand-outline">
              <span>Visit Academy</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

function AcademyTutorMount() {
  const { pathname } = useLocation()
  if (!pathname.startsWith('/learn')) return null
  return <AcademyTutorSidebar />
}

export function AppRoutes() {
  return (
    <>
      <ScrollManager />
      <AppErrorBoundary>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/partners/:slug" element={<PartnerDetail />} />
          <Route path="/developer" element={<Profile />} />
          <Route path="/developers" element={<Navigate to="/developer" replace />} />
          <Route path="/profile" element={<Navigate to="/developer" replace />} />
          <Route path="/Profile" element={<Navigate to="/developer" replace />} />
          <Route path="/policy" element={<Policy />} />
          <Route path="/Policy" element={<Navigate to="/policy" replace />} />
          <Route path="/terms" element={<TermsMod />} />
          <Route path="/Terms" element={<Navigate to="/terms" replace />} />

          {/* Softkhlome Chichewa Programming & Computer Science Academy Routes */}
          <Route path="/learn" element={<LearnHome />} />
          <Route path="/learn/licensing" element={<LicensingRegistry />} />
          <Route path="/learn/programming" element={<LearnCategory categorySlug="programming" />} />
          <Route path="/learn/web-development" element={<LearnCategory categorySlug="web-development" />} />
          <Route path="/learn/databases" element={<LearnCategory categorySlug="databases" />} />
          <Route path="/learn/computer-science" element={<LearnCategory categorySlug="computer-science" />} />
          <Route path="/learn/computer-literacy" element={<LearnCategory categorySlug="computer-literacy" />} />
          <Route path="/learn/:courseSlug" element={<CoursePage />} />
          <Route path="/learn/:courseSlug/module/:moduleId" element={<ModulePage />} />
          <Route path="/learn/:courseSlug/:lessonSlug" element={<LessonPage />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
        <AcademyTutorMount />
      </AppErrorBoundary>
    </>
  )
}

export function AppProviders({ children, helmetContext }) {
  return (
    <HelmetProvider context={helmetContext}>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <AcademyProvider>{children}</AcademyProvider>
        </ToastProvider>
      </MotionConfig>
    </HelmetProvider>
  )
}

function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProviders>
  )
}

export default App

