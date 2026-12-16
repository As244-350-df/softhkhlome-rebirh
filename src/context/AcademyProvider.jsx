import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { AcademyContext } from './academyContext'
import { useToast } from './toastContext'

function getAllCourseLessons(course) {
  if (!course || !Array.isArray(course.modules)) return []
  return course.modules.flatMap((module) => module.lessons || [])
}

const STORAGE_KEY = 'softkhlome_academy_v1'

const DEFAULT_STATE = {
  language: 'ny',
  learner: {
    name: '',
    location: 'Lilongwe, Malawi',
    email: ''
  },
  enrolledCourses: [],
  bookmarkedCourses: [],
  bookmarkedLessons: [],
  completedLessons: {},
  quizScores: {},
  learningHistory: []
}

function loadSavedState() {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    return DEFAULT_STATE
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw)
    return {
      language: parsed.language === 'en' ? 'en' : 'ny',
      learner: { ...DEFAULT_STATE.learner, ...(parsed.learner || {}) },
      enrolledCourses: Array.isArray(parsed.enrolledCourses) ? parsed.enrolledCourses : [],
      bookmarkedCourses: Array.isArray(parsed.bookmarkedCourses) ? parsed.bookmarkedCourses : [],
      bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
      completedLessons: parsed.completedLessons && typeof parsed.completedLessons === 'object' ? parsed.completedLessons : {},
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      learningHistory: Array.isArray(parsed.learningHistory) ? parsed.learningHistory : []
    }
  } catch {
    return DEFAULT_STATE
  }
}

export function AcademyProvider({ children }) {
  const [state, setState] = useState(DEFAULT_STATE)
  const [studyContext, setStudyContextState] = useState(null)
  const [tutorOpen, setTutorOpen] = useState(false)
  const [pendingPrompt, setPendingPrompt] = useState(null)
  const hasHydratedRef = useRef(false)
  const lastStudySigRef = useRef('')
  const { showToast } = useToast()

  useEffect(() => {
    const saved = loadSavedState()
    hasHydratedRef.current = true
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(saved)
  }, [])

  useEffect(() => {
    if (!hasHydratedRef.current) return
    if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota issues safely
    }
  }, [state])

  const setLanguage = useCallback(
    (lang) => {
      const normalized = lang === 'en' ? 'en' : 'ny'
      setState((prev) => {
        if (prev.language === normalized) return prev
        return { ...prev, language: normalized }
      })
      showToast({
        type: 'success',
        title: normalized === 'en' ? 'Language Switched to English' : 'Chilankhulo Chasinthidwa ku Chichewa',
        message:
          normalized === 'en'
            ? 'All course modules, lessons, and explanations are now shown in English.'
            : 'Magawo onse a maphunziro ndi zolemba zake tsopano zikuoneka mu Chichewa.'
      })
    },
    [showToast]
  )

  const toggleLanguage = useCallback(() => {
    setLanguage(state.language === 'en' ? 'ny' : 'en')
  }, [setLanguage, state.language])

  const enrollCourse = useCallback(
    (courseSlug, courseTitle) => {
      setState((prev) => {
        if (prev.enrolledCourses.includes(courseSlug)) return prev
        return {
          ...prev,
          enrolledCourses: [courseSlug, ...prev.enrolledCourses]
        }
      })
      showToast({
        type: 'success',
        title: 'Mwalembetsa M’maphunziro!',
        message: courseTitle ? `Mwayamba maphunziro a ${courseTitle}.` : 'Maphunziro awonjezedwa pa dashboard yanu.'
      })
    },
    [showToast]
  )

  const unenrollCourse = useCallback((courseSlug) => {
    setState((prev) => ({
      ...prev,
      enrolledCourses: prev.enrolledCourses.filter((slug) => slug !== courseSlug)
    }))
  }, [])

  const toggleBookmarkCourse = useCallback(
    (courseSlug, courseTitle) => {
      let added = false
      setState((prev) => {
        const exists = prev.bookmarkedCourses.includes(courseSlug)
        added = !exists
        return {
          ...prev,
          bookmarkedCourses: exists
            ? prev.bookmarkedCourses.filter((s) => s !== courseSlug)
            : [courseSlug, ...prev.bookmarkedCourses]
        }
      })
      showToast({
        type: 'success',
        title: added ? 'Yasungidwa (Bookmarked)' : 'Yachotsedwa pa Zosungidwa',
        message: courseTitle || courseSlug
      })
    },
    [showToast]
  )

  const toggleBookmarkLesson = useCallback(
    (courseSlug, lessonSlug, lessonTitle) => {
      const key = `${courseSlug}/${lessonSlug}`
      let added = false
      setState((prev) => {
        const exists = prev.bookmarkedLessons.includes(key)
        added = !exists
        return {
          ...prev,
          bookmarkedLessons: exists
            ? prev.bookmarkedLessons.filter((item) => item !== key)
            : [key, ...prev.bookmarkedLessons]
        }
      })
      showToast({
        type: 'success',
        title: added ? 'Phunziro Lasungidwa' : 'Phunziro Lachotsedwa pa Zosungidwa',
        message: lessonTitle || lessonSlug
      })
    },
    [showToast]
  )

  const markLessonComplete = useCallback(
    (courseSlug, lessonSlug, lessonTitle, completed = true) => {
      setState((prev) => {
        const currentList = prev.completedLessons[courseSlug] || []
        const nextList = completed
          ? Array.from(new Set([...currentList, lessonSlug]))
          : currentList.filter((s) => s !== lessonSlug)

        const enrolled =
          completed && !prev.enrolledCourses.includes(courseSlug)
            ? [courseSlug, ...prev.enrolledCourses]
            : prev.enrolledCourses

        return {
          ...prev,
          enrolledCourses: enrolled,
          completedLessons: {
            ...prev.completedLessons,
            [courseSlug]: nextList
          }
        }
      })
      if (completed) {
        showToast({
          type: 'success',
          title: 'Phunziro Lamalizidwa!',
          message: lessonTitle ? `"${lessonTitle}" yalembedwa kuti mwamaliza.` : 'Mwapita patsogolo bwino!'
        })
      }
    },
    [showToast]
  )

  const saveQuizResult = useCallback(
    (courseSlug, lessonSlug, score, total) => {
      const key = `${courseSlug}/${lessonSlug}`
      const passed = total > 0 && score / total >= 0.6
      setState((prev) => ({
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [key]: {
            score,
            total,
            passed,
            date: new Date().toISOString()
          }
        }
      }))
      showToast({
        type: passed ? 'success' : 'error',
        title: passed ? `Mwapambana Mayeso (${score}/${total})` : `Yesaninso (${score}/${total})`,
        message: passed
          ? 'Zotsatira zanu zasungidwa pa mbiri yanu ya maphunziro.'
          : 'Werenganinso zolemba za phunziro lino ndikuyesanso mayeso.'
      })
    },
    [showToast]
  )

  const recordVisit = useCallback((entry) => {
    if (!entry || !entry.route) return
    setState((prev) => {
      if (prev.learningHistory[0]?.route === entry.route) {
        return prev
      }
      const filtered = prev.learningHistory.filter((item) => item.route !== entry.route)
      const next = [
        {
          id: `${entry.type}-${entry.route}`,
          type: entry.type || 'lesson',
          title: entry.title,
          courseTitle: entry.courseTitle || '',
          route: entry.route,
          timestamp: new Date().toISOString()
        },
        ...filtered
      ].slice(0, 12)
      return { ...prev, learningHistory: next }
    })
  }, [])

  const updateLearnerProfile = useCallback(
    (profile) => {
      setState((prev) => ({
        ...prev,
        learner: { ...prev.learner, ...profile }
      }))
      showToast({
        type: 'success',
        title: 'Mbiri ya Wophunzira Yasungidwa',
        message: profile.name
          ? `Dzina lanu "${profile.name}" lidzaonekera pa ma Certificate anu.`
          : 'Zosintha zasungidwa.'
      })
    },
    [showToast]
  )

  const getCourseProgress = useCallback(
    (course) => {
      if (!course) {
        return { completedCount: 0, totalCount: 0, percent: 0, isCompleted: false, isEnrolled: false }
      }
      const allLessons = getAllCourseLessons(course)
      const totalCount = allLessons.length
      const completed = state.completedLessons[course.slug] || []
      const completedCount = allLessons.filter((l) => completed.includes(l.slug)).length
      const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
      return {
        completedCount,
        totalCount,
        percent,
        isCompleted: totalCount > 0 && completedCount === totalCount,
        isEnrolled: state.enrolledCourses.includes(course.slug)
      }
    },
    [state.completedLessons, state.enrolledCourses]
  )

  const getEarnedCertificatesCount = useCallback(() => {
    return Object.keys(state.completedLessons).length
  }, [state.completedLessons])

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE)
    showToast({
      type: 'success',
      title: 'Progress Yabwezeretsedwa',
      message: 'Mutha kuyambanso maphunziro kuyambira pachiyambi.'
    })
  }, [showToast])

  const setStudyContext = useCallback((nextCtx) => {
    if (!nextCtx) {
      if (lastStudySigRef.current === '') return
      lastStudySigRef.current = ''
      setStudyContextState(null)
      return
    }
    const sig = JSON.stringify(nextCtx)
    if (sig === lastStudySigRef.current) return
    lastStudySigRef.current = sig
    setStudyContextState((prev) => ({
      ...nextCtx,
      activeCode: prev && prev.route === nextCtx.route ? prev.activeCode : nextCtx.lessonCode || '',
      lastRunError: prev && prev.route === nextCtx.route ? prev.lastRunError : '',
      lastRunOutput: prev && prev.route === nextCtx.route ? prev.lastRunOutput : ''
    }))
  }, [])

  const updateLiveCodeContext = useCallback((patch) => {
    setStudyContextState((prev) => {
      if (!prev) return prev
      const next = {
        ...prev,
        ...(patch || {})
      }
      if (
        prev.activeCode === next.activeCode &&
        prev.lastRunError === next.lastRunError &&
        prev.lastRunOutput === next.lastRunOutput &&
        prev.sandboxType === next.sandboxType
      ) {
        return prev
      }
      return next
    })
  }, [])

  const openTutor = useCallback((promptText = '') => {
    setTutorOpen(true)
    if (typeof promptText === 'string' && promptText.trim()) {
      setPendingPrompt({ id: Date.now(), text: promptText.trim() })
    }
  }, [])

  const closeTutor = useCallback(() => {
    setTutorOpen(false)
  }, [])

  const clearPendingPrompt = useCallback(() => {
    setPendingPrompt(null)
  }, [])

  const contextValue = useMemo(
    () => ({
      state,
      language: state.language || 'ny',
      setLanguage,
      toggleLanguage,
      enrollCourse,
      unenrollCourse,
      toggleBookmarkCourse,
      toggleBookmarkLesson,
      markLessonComplete,
      saveQuizResult,
      recordVisit,
      updateLearnerProfile,
      getCourseProgress,
      getEarnedCertificatesCount,
      resetProgress,
      studyContext,
      setStudyContext,
      updateLiveCodeContext,
      tutorOpen,
      setTutorOpen,
      openTutor,
      closeTutor,
      pendingPrompt,
      clearPendingPrompt
    }),
    [
      state,
      setLanguage,
      toggleLanguage,
      enrollCourse,
      unenrollCourse,
      toggleBookmarkCourse,
      toggleBookmarkLesson,
      markLessonComplete,
      saveQuizResult,
      recordVisit,
      updateLearnerProfile,
      getCourseProgress,
      getEarnedCertificatesCount,
      resetProgress,
      studyContext,
      setStudyContext,
      updateLiveCodeContext,
      tutorOpen,
      openTutor,
      closeTutor,
      pendingPrompt,
      clearPendingPrompt
    ]
  )

  return <AcademyContext.Provider value={contextValue}>{children}</AcademyContext.Provider>
}
