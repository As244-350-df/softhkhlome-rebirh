import { PROGRAMMING_MASTERY } from './masteryProgramming.js'
import { WEBDEV_MASTERY } from './masteryWebDev.js'
import { DATABASE_MASTERY } from './masteryDatabases.js'
import { CS_MASTERY } from './masteryCS.js'
import { LITERACY_MASTERY } from './masteryLiteracy.js'
import { expandCourseModulesToMinimum } from './curriculumExpander60.js'
import { organizeCourseIntoChapters, buildLogicalModuleGroups, buildCourseLearningStages } from './courseChapterEngine.js'
import { FOUNDATIONAL_EN_PATCHES } from './foundationalEnglishPatches.js'
import { buildBeginnerGuideAndDiagram, buildEducationalBlocks } from './beginnerExplainerEngine.js'
import { TOPICS_60_PROGRAMMING } from './topics60Programming.js'
import { TOPICS_60_WEBDEV } from './topics60WebDev.js'
import { TOPICS_60_DATABASES } from './topics60Databases.js'
import { TOPICS_60_CS } from './topics60CS.js'
import { TOPICS_60_LITERACY } from './topics60Literacy.js'

export const ALL_TOPIC_PACKS_60 = {
  ...TOPICS_60_PROGRAMMING,
  ...TOPICS_60_WEBDEV,
  ...TOPICS_60_DATABASES,
  ...TOPICS_60_CS,
  ...TOPICS_60_LITERACY
}

export const MASTERY_REGISTRY = {
  ...PROGRAMMING_MASTERY,
  ...WEBDEV_MASTERY,
  ...DATABASE_MASTERY,
  ...CS_MASTERY,
  ...LITERACY_MASTERY
}

const TIER_ORDER = ['Beginner', 'Intermediate', 'Advanced', 'Professional']

const TIER_TITLES_NY = {
  Beginner: 'Gawo 1: Oyamba — Maziko ndi Kuyambira (Beginner)',
  Intermediate: 'Gawo 2: Apakati — Kugwiritsa Ntchito Bwino (Intermediate)',
  Advanced: 'Gawo 3: Apamwamba — Zida Zamphamvu (Advanced)',
  Professional: 'Gawo 4: Ukadaulo Wapamwamba (Senior & Expert Mastery)'
}

const TIER_TITLES_EN = {
  Beginner: 'Module 1: Foundations & Core Syntax (Beginner)',
  Intermediate: 'Module 2: Practical Engineering Patterns (Intermediate)',
  Advanced: 'Module 3: Deep Architecture & Internals (Advanced)',
  Professional: 'Module 4: Senior & Expert Production Mastery (Professional)'
}

const CATEGORY_EN_MAP = {
  programming: {
    title: 'Programming Languages',
    description:
      'Master software engineering from first principles through senior/staff-level runtime internals using Python, JavaScript, TypeScript, C, C++, Java, and PHP.',
    learningPathSummary: 'Start with Python or JavaScript -> Understand C/C++ memory -> Master Java/PHP -> TypeScript type systems.'
  },
  'web-development': {
    title: 'Web Development & Frontend/Backend Engineering',
    description:
      'Engineer fast, accessible, resilient web apps and APIs: HTML5, Modern CSS Grid/Container Queries, Responsive Design, Bootstrap, React, Vue, Angular, Node.js, Express, and REST APIs.',
    learningPathSummary: 'Start with HTML5 -> CSS3 -> Responsive Design -> React/Vue/Angular -> Node.js/Express -> Full-Stack Production.'
  },
  databases: {
    title: 'Databases & Data Systems',
    description:
      'Design rock-solid data architectures: Relational modeling, Window Functions & CTEs, InnoDB/PostgreSQL MVCC internals, Normalisation (BCNF), DBA PITR operations, and Row-Level Security.',
    learningPathSummary: 'Start with Fundamentals -> SQL & Window Functions -> PostgreSQL/MySQL -> Design/BCNF -> DBA & Security.'
  },
  'computer-science': {
    title: 'Computer Science & Linux Engineering',
    description:
      'Master core CS and Systems Engineering: Binary/IEEE-754, CPU Cache Architecture, Senior Linux Kernel/systemd/cgroups, Algorithms & DP, Data Structures, Networks/TLS 1.3, Cybersecurity, Git & AI.',
    learningPathSummary: 'Start with Intro CS -> Binary & Architecture -> Linux/OS -> Algorithms & DSA -> Networks, Security & AI.'
  },
  'computer-literacy': {
    title: 'Workplace Computing, Expert Excel & Power-User Skills',
    description:
      'Go from everyday computer fluency to top 1% workplace & analytical productivity: Expert Microsoft Excel (Dynamic Arrays, XLOOKUP, Power Query, DAX), OS CLI/WSL2, Word, PowerPoint, Backups & OpSec.',
    learningPathSummary: 'Start with Computer Basics -> OS/WSL2 CLI -> File Management -> Word, Expert Excel & PowerPoint -> Digital Safety.'
  }
}

export function enrichAllCourses(rawCourses) {
  return rawCourses.map((course) => {
    const mastery = MASTERY_REGISTRY[course.slug] || {}
    let existingModules = Array.isArray(course.modules)
      ? course.modules.map((m) => ({ ...m, lessons: [...(m.lessons || [])] }))
      : []

    let addedLessonCount = 0

    // Support full rich multi-module syllabi via mastery.extraModules
    if (Array.isArray(mastery.extraModules) && mastery.extraModules.length > 0) {
      const baseLessonsMap = new Map()
      for (const m of existingModules) {
        for (const l of m.lessons || []) {
          baseLessonsMap.set(l.slug, l)
        }
      }

      const extraLessonsMap = new Map()
      for (const l of mastery.extraLessons || []) {
        if (l && l.slug) extraLessonsMap.set(l.slug, l)
      }

      const customModules = []
      const seenSlugs = new Set()

      for (const modSpec of mastery.extraModules) {
        const modLessons = []
        for (const item of modSpec.lessons || []) {
          const resolved =
            typeof item === 'string'
              ? baseLessonsMap.get(item) || extraLessonsMap.get(item)
              : item
          if (resolved && !seenSlugs.has(resolved.slug)) {
            modLessons.push(resolved)
            seenSlugs.add(resolved.slug)
            if (!baseLessonsMap.has(resolved.slug)) addedLessonCount++
          }
        }
        if (modLessons.length > 0) {
          customModules.push({
            id: modSpec.id,
            tier: modSpec.tier || 'Intermediate',
            title: modSpec.title,
            titleEn: modSpec.titleEn || modSpec.title,
            summary: modSpec.summary || '',
            summaryEn: modSpec.summaryEn || modSpec.summary || '',
            lessons: modLessons
          })
        }
      }

      // Preserve any base or extra lessons not explicitly listed so zero existing URLs ever break
      const leftoverBase = [...baseLessonsMap.values()].filter((l) => !seenSlugs.has(l.slug))
      if (leftoverBase.length > 0 && customModules.length > 0) {
        customModules[0].lessons = [...leftoverBase, ...customModules[0].lessons]
      }
      const leftoverExtra = [...extraLessonsMap.values()].filter((l) => !seenSlugs.has(l.slug))
      if (leftoverExtra.length > 0 && customModules.length > 0) {
        customModules[customModules.length - 1].lessons.push(...leftoverExtra)
        addedLessonCount += leftoverExtra.length
      }

      if (customModules.length > 0) {
        existingModules = customModules
      }
    } else {
      const extraLessons = Array.isArray(mastery.extraLessons) ? mastery.extraLessons : []
      addedLessonCount = extraLessons.length

      if (extraLessons.length > 0) {
        const existingSlugs = new Set(existingModules.flatMap((m) => m.lessons.map((l) => l.slug)))
        for (const extra of extraLessons) {
          if (existingSlugs.has(extra.slug)) continue
          const targetTier = TIER_ORDER.includes(extra.level) ? extra.level : 'Professional'
          let targetMod = existingModules.find((m) => m.tier === targetTier)
          if (!targetMod) {
            targetMod = {
              id: `${course.slug}-${targetTier.toLowerCase()}`,
              tier: targetTier,
              title: TIER_TITLES_NY[targetTier],
              titleEn: TIER_TITLES_EN[targetTier],
              lessons: []
            }
            existingModules.push(targetMod)
          }
          targetMod.lessons.push(extra)
          existingSlugs.add(extra.slug)
        }
        existingModules.sort((a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier))
      }
    }

    // Ensure every module has a clean English title
    const normalizedModules = existingModules.map((mod) => ({
      ...mod,
      titleEn: mod.titleEn || TIER_TITLES_EN[mod.tier] || `Module: ${mod.tier}`
    }))

    // Expand every course cleanly to at least 60 progressive modules using curated domain packs
    const courseTopicPack = ALL_TOPIC_PACKS_60[course.slug] || []
    const expandedModules = expandCourseModulesToMinimum(course, normalizedModules, courseTopicPack, 60)

    const courseWithEn = {
      ...course,
      en: mastery.en || null
    }

    // Group units into logical beginner-to-senior Modules & 4-Stage Roadmap
    const chapterOrganizedModules = organizeCourseIntoChapters(courseWithEn, expandedModules)
    const logicalModules = buildLogicalModuleGroups(courseWithEn, chapterOrganizedModules)
    const learningStages = buildCourseLearningStages(courseWithEn, chapterOrganizedModules)
    const expandedAddedCount = Math.max(0, chapterOrganizedModules.length - normalizedModules.length)

    const addedHours = addedLessonCount * 2 + Math.round(expandedAddedCount * 0.4)
    const expertPillars = Array.isArray(mastery.expertPillars) ? mastery.expertPillars : []

    return {
      ...courseWithEn,
      estimatedHours: course.estimatedHours + addedHours,
      modules: chapterOrganizedModules,
      logicalModules,
      learningStages,
      expertPillars
    }
  })
}

export function localizeCategory(cat, language = 'ny') {
  if (!cat) return null
  if (language !== 'en') return cat
  const en = CATEGORY_EN_MAP[cat.slug]
  return {
    ...cat,
    displayTitle: en?.title || cat.title,
    displayDescription: en?.description || cat.englishSubtitle || cat.description,
    displayPathSummary: en?.learningPathSummary || cat.learningPathSummary
  }
}

export function localizeCourse(course, language = 'ny') {
  if (!course) return null
  const isEn = language === 'en'
  const enMeta = course.en || {}

  const localizedPillars = (course.expertPillars || []).map((p) => ({
    title: isEn ? p.pillarEn || p.pillarNy : p.pillarNy || p.pillarEn,
    topics: isEn ? p.topicsEn || p.topicsNy || [] : p.topicsNy || p.topicsEn || []
  }))

  const localizedModules = (course.modules || []).map((mod) => ({
    ...mod,
    title: isEn ? mod.titleEn || mod.title : mod.title,
    summary: isEn ? mod.summaryEn || mod.summary : mod.summary
  }))

  if (!isEn) {
    return {
      ...course,
      modules: localizedModules,
      localizedPillars
    }
  }

  return {
    ...course,
    title: enMeta.title || course.title,
    chichewaTitle: enMeta.chichewaTitle || course.title,
    tagline: enMeta.tagline || course.tagline,
    description: enMeta.description || course.description,
    objectives: enMeta.objectives?.length ? enMeta.objectives : course.objectives,
    prerequisites: enMeta.prerequisites?.length ? enMeta.prerequisites : course.prerequisites,
    capstoneProject: {
      ...(course.capstoneProject || {}),
      title: enMeta.capstoneTitle || course.capstoneProject?.title,
      scenario: enMeta.capstoneScenario || course.capstoneProject?.scenario,
      requirements: enMeta.capstoneRequirements || course.capstoneProject?.requirements
    },
    modules: localizedModules,
    localizedPillars
  }
}

export function localizeLesson(lesson, language = 'ny', course = null) {
  if (!lesson) return null

  if (language !== 'en') {
    const beginnerGuide = buildBeginnerGuideAndDiagram(lesson, course, 'ny')
    return {
      ...lesson,
      beginnerGuide,
      educationalBlocks: buildEducationalBlocks({ ...lesson, beginnerGuide }, course, 'ny')
    }
  }

  const patch = (course?.slug && FOUNDATIONAL_EN_PATCHES[`${course.slug}/${lesson.slug}`]) || null
  const enCourse = course?.en || {}
  const termsSummary = (lesson.terminology || [])
    .slice(0, 3)
    .map((t) => `${t.term} (${t.english})`)
    .join(', ')

  const resolvedTitle = patch?.titleEn || lesson.titleEn || lesson.title
  const resolvedIntro =
    patch?.introEn ||
    lesson.introEn ||
    `${resolvedTitle}: Understand ${enCourse.title || course?.title || 'this topic'} step by step with plain explanations, runnable examples, and clear checks.${termsSummary ? ` Key ideas: ${termsSummary}.` : ''}`

  const localizedSections = (lesson.explanationSections || []).map((sec, idx) => {
    const pSec = patch?.explanationSectionsEn?.[idx]
    const heading = pSec?.headingEn || sec.headingEn || sec.heading
    const body = pSec?.bodyEn || sec.bodyEn || sec.body
    return {
      ...sec,
      heading,
      body,
      hasChichewaParallelNote: !(pSec?.bodyEn || sec.bodyEn)
    }
  })

  const localizedObjectives =
    patch?.objectivesEn?.length > 0
      ? patch.objectivesEn
      : lesson.objectivesEn && lesson.objectivesEn.length > 0
      ? lesson.objectivesEn
      : lesson.terminology?.length > 0
      ? lesson.terminology.map((t) => `Understand and apply ${t.term} (${t.english}) clearly in practice.`)
      : enCourse.objectives?.slice(0, 3) || lesson.objectives

  const localizedLineByLine = (lesson.lineByLine || []).map((item, idx) => {
    const pLine = patch?.lineByLineEn?.[idx]
    const pMeaning = typeof pLine === 'string' ? pLine : pLine?.meaningEn
    return {
      ...item,
      meaning: pMeaning || item.meaningEn || item.meaning
    }
  })

  const localizedPracticalDemo = lesson.practicalDemo
    ? {
        ...lesson.practicalDemo,
        scenarioTitle:
          patch?.practicalDemoEn?.scenarioTitleEn ||
          lesson.practicalDemo.scenarioTitleEn ||
          lesson.practicalDemo.scenarioTitle,
        steps:
          patch?.practicalDemoEn?.stepsEn ||
          lesson.practicalDemo.stepsEn ||
          lesson.practicalDemo.steps
      }
    : undefined

  const localizedTroubleshooting = (lesson.troubleshooting || []).map((tr, idx) => {
    const pTr = patch?.troubleshootingEn?.[idx]
    return {
      ...tr,
      symptom: pTr?.symptomEn || tr.symptomEn || tr.symptom,
      cause: pTr?.causeEn || tr.causeEn || tr.cause,
      fix: pTr?.fixEn || tr.fixEn || tr.fix
    }
  })

  const localizedExercises = (lesson.exercises || []).map((ex, idx) => {
    const pEx = patch?.exercisesEn?.[idx]
    const pPrompt = typeof pEx === 'string' ? pEx : pEx?.promptEn
    return {
      ...ex,
      prompt: pPrompt || ex.promptEn || ex.prompt
    }
  })

  const localizedQuiz = (lesson.quiz || []).map((q, idx) => {
    const pQ = patch?.quizEn?.[idx]
    return {
      ...q,
      question: pQ?.questionEn || q.questionEn || q.question,
      options: pQ?.optionsEn || q.optionsEn || q.options,
      explanation: pQ?.explanationEn || q.explanationEn || q.explanation
    }
  })

  const localizedAssessment = lesson.assessment
    ? {
        ...lesson.assessment,
        title: patch?.assessmentEn?.titleEn || lesson.assessment.titleEn || lesson.assessment.title,
        prompt: patch?.assessmentEn?.promptEn || lesson.assessment.promptEn || lesson.assessment.prompt,
        passingCriteria:
          patch?.assessmentEn?.passingCriteriaEn ||
          lesson.assessment.passingCriteriaEn ||
          lesson.assessment.passingCriteria
      }
    : undefined

  const localizedLesson = {
    ...lesson,
    title: resolvedTitle,
    titleEn: resolvedTitle,
    introduction: resolvedIntro,
    objectives: localizedObjectives,
    prerequisites: patch?.prerequisitesEn || lesson.prerequisitesEn || lesson.prerequisites,
    explanationSections: localizedSections,
    syntaxNotes: patch?.syntaxNotesEn || lesson.syntaxNotesEn || lesson.syntaxNotes,
    lineByLine: localizedLineByLine,
    ...(localizedPracticalDemo ? { practicalDemo: localizedPracticalDemo } : {}),
    commonMistakes: patch?.commonMistakesEn || lesson.commonMistakesEn || lesson.commonMistakes,
    troubleshooting: localizedTroubleshooting,
    exercises: localizedExercises,
    quiz: localizedQuiz,
    ...(localizedAssessment ? { assessment: localizedAssessment } : {}),
    isFoundationalBilingualFallback: !(patch?.introEn || lesson.introEn)
  }

  const beginnerGuide = buildBeginnerGuideAndDiagram(localizedLesson, course, 'en')
  return {
    ...localizedLesson,
    beginnerGuide,
    educationalBlocks: buildEducationalBlocks({ ...localizedLesson, beginnerGuide }, course, 'en')
  }
}
