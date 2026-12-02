import { createContext, useContext } from 'react'

export const AcademyContext = createContext({
  state: {
    language: 'ny',
    learner: { name: '', location: 'Lilongwe, Malawi', email: '' },
    enrolledCourses: [],
    bookmarkedCourses: [],
    bookmarkedLessons: [],
    completedLessons: {},
    quizScores: {},
    learningHistory: []
  },
  language: 'ny',
  setLanguage: () => {},
  toggleLanguage: () => {},
  enrollCourse: () => {},
  unenrollCourse: () => {},
  toggleBookmarkCourse: () => {},
  toggleBookmarkLesson: () => {},
  markLessonComplete: () => {},
  saveQuizResult: () => {},
  recordVisit: () => {},
  updateLearnerProfile: () => {},
  getCourseProgress: () => ({ completedCount: 0, totalCount: 0, percent: 0, isCompleted: false, isEnrolled: false }),
  getEarnedCertificatesCount: () => 0,
  resetProgress: () => {}
})

export function useAcademy() {
  return useContext(AcademyContext)
}
