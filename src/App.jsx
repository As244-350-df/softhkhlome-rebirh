import { useEffect, Component } from "react"
import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from "react-router-dom"
import { Helmet, HelmetProvider } from 'react-helmet-async'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home'
import About from './pages/About'
import Profile from './pages/Profile'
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
        const timer = setTimeout(scrollToTarget, 120)
        return () => clearTimeout(timer)
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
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

export function AppRoutes() {
  return (
    <>
      <ScrollManager />
      <AppErrorBoundary>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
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

