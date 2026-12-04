import { ACADEMY_CATEGORIES, DIFFICULTY_TIERS } from './categories.js'
import { LICENSING_POLICY_SUMMARY, SOURCE_LICENSING_REGISTRY } from './licensingRegistry.js'
import { PROGRAMMING_COURSES } from './coursesProgramming.js'
import { WEBDEV_COURSES } from './coursesWebDev.js'
import { DATABASE_COURSES } from './coursesDatabases.js'
import { CS_COURSES } from './coursesCS.js'
import { LITERACY_COURSES } from './coursesLiteracy.js'
import { enrichAllCourses, localizeCategory, localizeCourse, localizeLesson } from './enrichmentEngine.js'
import { createAcademySyllabusRegistry } from './syllabusRegistry.js'

export {
  ACADEMY_CATEGORIES,
  DIFFICULTY_TIERS,
  LICENSING_POLICY_SUMMARY,
  SOURCE_LICENSING_REGISTRY,
  localizeCategory,
  localizeCourse,
  localizeLesson
}

export const ALL_COURSES = enrichAllCourses([
  ...PROGRAMMING_COURSES,
  ...WEBDEV_COURSES,
  ...DATABASE_COURSES,
  ...CS_COURSES,
  ...LITERACY_COURSES
])

export const {
  SUBJECT_SYLLABUS_MAP,
  SYLLABUS_ROUTE_INDEX,
  getSubjectSyllabus,
  getModuleBySlug,
  resolveAcademyRoute,
  getAllSyllabusRoutes
} = createAcademySyllabusRegistry(ACADEMY_CATEGORIES, ALL_COURSES)

export function getCategoryBySlug(slug) {
  return ACADEMY_CATEGORIES.find((cat) => cat.slug === slug) || null
}

export function getCoursesByCategory(categorySlug) {
  return ALL_COURSES.filter((course) => course.category === categorySlug)
}

export function getCourseBySlug(slug) {
  return ALL_COURSES.find((course) => course.slug === slug) || null
}

export function getAllCourseLessons(course) {
  if (!course || !Array.isArray(course.modules)) return []
  return course.modules.flatMap((mod, modIdx) =>
    (mod.lessons || []).map((lesson) => ({
      ...lesson,
      moduleId: mod.id,
      moduleOrder: modIdx + 1,
      moduleRoute: `/learn/${course.slug}/module/${mod.id}`,
      moduleTitle: mod.title,
      moduleTitleEn: mod.titleEn,
      moduleTier: mod.tier,
      sectionId: mod.sectionId || '',
      sectionOrder: mod.sectionOrder || 1,
      sectionTitle: mod.sectionTitle || '',
      sectionTitleEn: mod.sectionTitleEn || mod.sectionTitle || ''
    }))
  )
}

export function getLessonBySlug(courseSlug, lessonSlug) {
  const course = getCourseBySlug(courseSlug)
  if (!course) return null
  const lessons = getAllCourseLessons(course)
  const index = lessons.findIndex((l) => l.slug === lessonSlug)
  if (index === -1) return null
  return {
    course,
    lesson: lessons[index],
    prevLesson: index > 0 ? lessons[index - 1] : null,
    nextLesson: index < lessons.length - 1 ? lessons[index + 1] : null,
    allLessons: lessons,
    lessonNumber: index + 1,
    totalLessons: lessons.length
  }
}

export function getSourcesForCourse(course) {
  if (!course || !Array.isArray(course.sourceIds)) return []
  return course.sourceIds
    .map((id) => SOURCE_LICENSING_REGISTRY.find((s) => s.id === id))
    .filter(Boolean)
}

export function searchAcademy({ query = '', category = 'all', difficulty = 'all' } = {}) {
  const q = query.trim().toLowerCase()
  return ALL_COURSES.filter((course) => {
    if (category !== 'all' && course.category !== category) return false

    const lessons = getAllCourseLessons(course)
    if (difficulty !== 'all' && !lessons.some((l) => l.level === difficulty)) return false

    if (!q) return true
    const pillarTopics = (course.expertPillars || []).flatMap((p) => [
      p.pillarEn || '',
      p.pillarNy || '',
      ...(p.topicsEn || []),
      ...(p.topicsNy || [])
    ])
    const haystack = [
      course.title,
      course.chichewaTitle,
      course.tagline,
      course.description,
      course.en?.title || '',
      course.en?.tagline || '',
      course.en?.description || '',
      ...pillarTopics,
      ...lessons.map((l) => `${l.title} ${l.titleEn || ''}`)
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(q)
  })
}

export function getTotalLessonCount() {
  return ALL_COURSES.reduce((sum, c) => sum + getAllCourseLessons(c).length, 0)
}
