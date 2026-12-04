/**
 * Centralized Academy Syllabus & Route Mapping Registry
 *
 * Maps every Learning Track (Category) -> Subject (Course) -> Progressive Module -> Runnable Lesson
 * onto deterministic route URLs (`/learn/:category`, `/learn/:courseSlug`, `/learn/:courseSlug/module/:moduleId`,
 * `/learn/:courseSlug/:lessonSlug`).
 */

function normalizeRoutePath(pathname) {
  if (!pathname || typeof pathname !== 'string') return '/learn'
  const clean = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '')
  return clean || '/'
}

export function createAcademySyllabusRegistry(categories = [], courses = []) {
  const SUBJECT_SYLLABUS_MAP = {}
  const SYLLABUS_ROUTE_INDEX = {
    '/learn': {
      kind: 'home',
      route: '/learn',
      title: 'Softkhlome Academy — Maphunziro a Programming & CS mu Chichewa',
      titleEn: 'Softkhlome Academy — Programming & CS Hub'
    },
    '/learn/licensing': {
      kind: 'licensing',
      route: '/learn/licensing',
      title: 'Licensing & Sources Registry',
      titleEn: 'Source & Licensing Registry'
    }
  }

  for (const cat of categories) {
    const catRoute = normalizeRoutePath(cat.route || `/learn/${cat.slug}`)
    SYLLABUS_ROUTE_INDEX[catRoute] = {
      kind: 'category',
      route: catRoute,
      categorySlug: cat.slug,
      title: cat.chichewaTitle || cat.title,
      titleEn: cat.en?.title || cat.title
    }
  }

  for (const course of courses) {
    const courseRoute = `/learn/${course.slug}`
    const categoryRoute = `/learn/${course.category}`
    const rawModules = Array.isArray(course.modules) ? course.modules : []
    const totalModules = rawModules.length
    const totalLessons = rawModules.reduce((sum, m) => sum + (m.lessons?.length || 0), 0)

    let runningLessonOrder = 0
    const normalizedModules = rawModules.map((mod, mIdx) => {
      const moduleRoute = `${courseRoute}/module/${mod.id}`
      const rawLessons = Array.isArray(mod.lessons) ? mod.lessons : []

      const normalizedLessons = rawLessons.map((lesson, lIdx) => {
        runningLessonOrder += 1
        const lessonRoute = `${courseRoute}/${lesson.slug}`
        const lessonEntry = {
          slug: lesson.slug,
          order: lIdx + 1,
          courseOrder: runningLessonOrder,
          route: lessonRoute,
          moduleId: mod.id,
          moduleOrder: mIdx + 1,
          title: lesson.title,
          titleEn: lesson.titleEn || lesson.title,
          level: lesson.level,
          duration: lesson.duration,
          sandboxType: lesson.sandboxType || course.sandboxType
        }

        SYLLABUS_ROUTE_INDEX[lessonRoute] = {
          kind: 'lesson',
          route: lessonRoute,
          courseSlug: course.slug,
          moduleId: mod.id,
          moduleOrder: mIdx + 1,
          lessonSlug: lesson.slug,
          lessonOrder: runningLessonOrder,
          totalLessons,
          categorySlug: course.category,
          title: lesson.title,
          titleEn: lesson.titleEn || lesson.title
        }

        return lessonEntry
      })

      const moduleEntry = {
        id: mod.id,
        order: mIdx + 1,
        tier: mod.tier,
        sectionId: mod.sectionId || '',
        sectionOrder: mod.sectionOrder || 1,
        sectionTitle: mod.sectionTitle || '',
        sectionTitleEn: mod.sectionTitleEn || mod.sectionTitle || '',
        sectionDesc: mod.sectionDesc || '',
        sectionDescEn: mod.sectionDescEn || mod.sectionDesc || '',
        title: mod.title,
        titleEn: mod.titleEn || mod.title,
        summary: mod.summary || '',
        summaryEn: mod.summaryEn || mod.summary || '',
        route: moduleRoute,
        lessonCount: normalizedLessons.length,
        lessons: normalizedLessons
      }

      SYLLABUS_ROUTE_INDEX[moduleRoute] = {
        kind: 'module',
        route: moduleRoute,
        courseSlug: course.slug,
        moduleId: mod.id,
        moduleOrder: mIdx + 1,
        totalModules,
        tier: mod.tier,
        categorySlug: course.category,
        lessonCount: normalizedLessons.length,
        title: mod.title,
        titleEn: mod.titleEn || mod.title
      }

      return moduleEntry
    })

    const subjectEntry = {
      slug: course.slug,
      category: course.category,
      route: courseRoute,
      categoryRoute,
      title: course.title,
      chichewaTitle: course.chichewaTitle || course.title,
      enTitle: course.en?.title || course.title,
      estimatedHours: course.estimatedHours,
      sandboxType: course.sandboxType,
      moduleGroupCount: Array.isArray(course.logicalModules) ? course.logicalModules.length : 0,
      moduleCount: totalModules,
      lessonCount: totalLessons,
      logicalModules: (course.logicalModules || []).map((gm) => ({
        id: gm.id,
        slug: gm.slug,
        order: gm.order,
        title: gm.title,
        titleEn: gm.titleEn,
        description: gm.description,
        descriptionEn: gm.descriptionEn,
        unitCount: gm.units?.length || 0,
        lessonCount: gm.lessonCount || 0
      })),
      modules: normalizedModules
    }

    SUBJECT_SYLLABUS_MAP[course.slug] = subjectEntry

    SYLLABUS_ROUTE_INDEX[courseRoute] = {
      kind: 'course',
      route: courseRoute,
      courseSlug: course.slug,
      categorySlug: course.category,
      moduleCount: totalModules,
      lessonCount: totalLessons,
      title: course.chichewaTitle || course.title,
      titleEn: course.en?.title || course.title
    }
  }

  function getSubjectSyllabus(courseSlug) {
    return SUBJECT_SYLLABUS_MAP[courseSlug] || null
  }

  function getModuleBySlug(courseSlug, moduleId) {
    const course = courses.find((c) => c.slug === courseSlug)
    const syllabus = SUBJECT_SYLLABUS_MAP[courseSlug]
    if (!course || !syllabus) return null

    const rawModules = Array.isArray(course.modules) ? course.modules : []
    const modIndex = rawModules.findIndex((m) => m.id === moduleId)
    if (modIndex === -1) return null

    const moduleObj = rawModules[modIndex]
    const moduleEntry = syllabus.modules[modIndex]

    return {
      course,
      syllabus,
      module: moduleObj,
      moduleEntry,
      moduleNumber: modIndex + 1,
      totalModules: rawModules.length,
      prevModule: modIndex > 0 ? syllabus.modules[modIndex - 1] : null,
      nextModule: modIndex < syllabus.modules.length - 1 ? syllabus.modules[modIndex + 1] : null,
      allModules: syllabus.modules,
      lessonEntries: moduleEntry.lessons
    }
  }

  function resolveAcademyRoute(pathname) {
    const normalized = normalizeRoutePath(pathname)
    return SYLLABUS_ROUTE_INDEX[normalized] || null
  }

  function getAllSyllabusRoutes() {
    return Object.values(SYLLABUS_ROUTE_INDEX)
  }

  return {
    SUBJECT_SYLLABUS_MAP,
    SYLLABUS_ROUTE_INDEX,
    getSubjectSyllabus,
    getModuleBySlug,
    resolveAcademyRoute,
    getAllSyllabusRoutes
  }
}
