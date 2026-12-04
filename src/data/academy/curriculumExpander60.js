import { createLesson } from './curriculumSchema.js'

const CHICHEWA_TIER_META = {
  Beginner: {
    prefix: 'Oyamba',
    toneNy: 'maziko oyambira ofotokozedwa m’mawu osavuta',
    toneEn: 'foundational concepts explained step by step from scratch'
  },
  Intermediate: {
    prefix: 'Apakati',
    toneNy: 'njira zomangira mapulogalamu ogwira ntchito tsiku ndi tsiku',
    toneEn: 'practical building blocks for real everyday software'
  },
  Advanced: {
    prefix: 'Apamwamba',
    toneNy: 'mmene makina amagwirira ntchito mkati ndi kupewa zolakwika zovuta',
    toneEn: 'deeper mechanics, speed tuning, and safe edge-case handling'
  },
  Professional: {
    prefix: 'Ukadaulo',
    toneNy: 'njira za akatswiri zomanga mapulogalamu akuluakulu odalirika',
    toneEn: 'senior engineering standards for reliability, scale, and security'
  }
}

function makeDefaultCodeForSandbox(sandboxType, topicTitle, syntaxPattern, keyTerm) {
  const safeLabel = topicTitle.replace(/["'`\\]/g, '')
  const safeTerm = (keyTerm || topicTitle).replace(/["'`\\]/g, '')
  const safeSyntax = (syntaxPattern || '').replace(/["'`\\]/g, '')

  switch (sandboxType) {
    case 'python':
      return {
        code: `# ${safeLabel}
topic = "${safeTerm}"
syntax_rule = "${safeSyntax}"
steps = ["Understand what it means", "Try a small example", "Test tricky cases"]

print(f"Topic: {topic}")
print(f"Key Syntax: {syntax_rule}")
for idx, step in enumerate(steps, 1):
    print(f"  {idx}. {step}")`,
        output: `Topic: ${safeTerm}\nKey Syntax: ${safeSyntax}\n  1. Understand what it means\n  2. Try a small example\n  3. Test tricky cases`
      }
    case 'typescript':
      return {
        code: `// ${safeLabel}
interface ModuleCheckpoint {
  topic: string;
  pattern: string;
  verified: boolean;
}

const checkpoint: ModuleCheckpoint = {
  topic: "${safeTerm}",
  pattern: "${safeSyntax}",
  verified: true
};

console.log("Topic:", checkpoint.topic);
console.log("Pattern:", checkpoint.pattern);
console.log("Status:", checkpoint.verified ? "PASS" : "REVIEW");`,
        output: `Topic: ${safeTerm}\nPattern: ${safeSyntax}\nStatus: PASS`
      }
    case 'c':
      return {
        code: `#include <stdio.h>
int main() {
  int milestone = 1;
  int checksPassed = 3;
  printf("C Topic: ${safeTerm}\\n");
  printf("Step %d checks passed: %d\\n", milestone, checksPassed);
  return 0;
}`,
        output: `C Topic: ${safeTerm}\nStep 1 checks passed: 3`
      }
    case 'cpp':
      return {
        code: `int checksPassed = 4;
int latencyMs = 2;
cout << "C++ Topic: ${safeTerm}" << endl;
cout << "Checks: " << checksPassed << " | Time ms: " << latencyMs << endl;`,
        output: `C++ Topic: ${safeTerm}\nChecks: 4 | Time ms: 2`
      }
    case 'java':
      return {
        code: `public class ModuleLab {
  public static void main(String[] args) {
    String topic = "${safeTerm}";
    int checks = 3;
    System.out.println("Java Topic: " + topic);
    System.out.println("Passed Checks: " + checks);
  }
}`,
        output: `Java Topic: ${safeTerm}\nPassed Checks: 3`
      }
    case 'php':
      return {
        code: `<?php
$topic = "${safeTerm}";
$status = "Ready";
echo "PHP 8 Topic: " . $topic;
echo "Status: " . $status;
?>`,
        output: `PHP 8 Topic: ${safeTerm}\nStatus: Ready`
      }
    case 'sql':
      return {
        code: `-- Practice query for: ${safeLabel}
SELECT dzina, dera, phunziro, mphambu
FROM ophunzira
WHERE mphambu >= 75
ORDER BY mphambu DESC;`,
        output: `Rows returned from ophunzira sorted by mphambu DESC (mphambu >= 75)`
      }
    case 'css':
      return {
        code: `/* ${safeLabel} — ${safeSyntax} */
.card {
  font-family: system-ui, sans-serif;
  padding: 20px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  background: #ffffff;
  color: #0b0f19;
}
.card h2 {
  margin: 0 0 8px;
  color: #004cf6;
}
.btn {
  background: #ff5a36;
  color: #ffffff;
  border: 0;
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: 700;
}`,
        output: `Styled .card and .btn preview applying ${safeLabel}`
      }
    case 'html':
    case 'bootstrap':
      return {
        code: `<section style="font-family: system-ui, sans-serif; padding: 16px; border: 1px solid #cbd5e1; border-radius: 10px; max-width: 520px;">
  <h3 style="margin: 0 0 8px; color: #004cf6;">${safeLabel}</h3>
  <p style="margin: 0 0 8px; color: #334155;">Key Pattern: <code>${safeSyntax}</code></p>
  <button style="background: #ff5a36; color: #fff; border: 0; padding: 8px 14px; border-radius: 6px; font-weight: 600;">Inspect Preview</button>
</section>`,
        output: `Rendered interactive UI preview for ${safeLabel}`
      }
    case 'react':
      return {
        code: `function ModulePreview() {
  const [count, setCount] = React.useState(1);
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 16, border: '1px solid #93c5fd', borderRadius: 10 }}>
      <h3 style={{ margin: '0 0 6px', color: '#004cf6' }}>${safeLabel}</h3>
      <p style={{ margin: '0 0 10px' }}>Pattern: <code>${safeSyntax}</code></p>
      <button onClick={() => setCount(c => c + 1)}>Active Step: {count}</button>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<ModulePreview />);`,
        output: `Mounted interactive React component for ${safeLabel}`
      }
    default:
      return {
        code: `// ${safeLabel}
const lessonSummary = {
  concept: "${safeTerm}",
  pattern: "${safeSyntax}",
  steps: ["Understand why", "Run small test", "Check edge cases"]
};

console.log("Concept:", lessonSummary.concept);
console.log("Pattern:", lessonSummary.pattern);
console.log("Steps:", lessonSummary.steps.join(" -> "));`,
        output: `Concept: ${safeTerm}\nPattern: ${safeSyntax}\nSteps: Understand why -> Run small test -> Check edge cases`
      }
  }
}

function buildDeterministicQuiz(topicTitle, keyTerm, quizQ, quizCorrect, quizWrong1, quizWrong2, orderNum) {
  const term = keyTerm || topicTitle
  const qTextEn = quizQ || `In simple terms, what is the main job of "${term}" in ${topicTitle}?`
  const qTextNy = quizQ || `M’mawu osavuta, kodi ntchito yayikulu ya "${term}" mu ${topicTitle} ndi chiyani?`

  const correctEn = quizCorrect || `Helping you apply ${term} clearly while keeping data safe from unexpected errors`
  const correctNy = quizCorrect || `Kuthandiza kugwiritsa ntchito ${term} mwadongosolo ndi kupewa zolakwika za deta`

  const wrong1En = quizWrong1 || `Turning off error checks so mistakes happen silently`
  const wrong1Ny = quizWrong1 || `Kuletsa mayeso a zolakwika kuti pulogalamu isawonetse vuto`

  const wrong2En = quizWrong2 || `Putting all unrelated code in one huge file without structure`
  const wrong2Ny = quizWrong2 || `Kusanganiza zinthu zosagwirizana pamodzi popanda dongosolo`

  const pos = orderNum % 3
  let optionsEn
  let optionsNy
  if (pos === 0) {
    optionsEn = [correctEn, wrong1En, wrong2En]
    optionsNy = [correctNy, wrong1Ny, wrong2Ny]
  } else if (pos === 1) {
    optionsEn = [wrong1En, correctEn, wrong2En]
    optionsNy = [wrong1Ny, correctNy, wrong2Ny]
  } else {
    optionsEn = [wrong1En, wrong2En, correctEn]
    optionsNy = [wrong1Ny, wrong2Ny, correctNy]
  }

  return [
    {
      question: qTextNy,
      questionEn: qTextEn,
      options: optionsNy,
      optionsEn: optionsEn,
      correctIndex: pos,
      explanation: `${correctNy}.`,
      explanationEn: `${correctEn}.`
    }
  ]
}

export function buildExpandedModuleFromTopic(course, moduleOrderNum, spec) {
  // Compact tuple or object supported:
  // [slugSuffix, tier, titleEn, summaryEn, chichewaFocus, syntaxPattern, keyTerm, codeSnippet?, expectedOutput?, quizQ?, quizCorrect?, quizWrong1?, quizWrong2?]
  const [
    slugSuffix,
    tier = 'Intermediate',
    titleEn,
    summaryEn,
    chichewaFocus,
    syntaxPattern,
    keyTerm,
    customCode,
    customOutput,
    quizQ,
    quizCorrect,
    quizWrong1,
    quizWrong2
  ] = Array.isArray(spec)
    ? spec
    : [
        spec.slug,
        spec.tier || 'Intermediate',
        spec.titleEn,
        spec.summaryEn,
        spec.chichewaFocus,
        spec.syntaxPattern,
        spec.keyTerm,
        spec.codeSnippet,
        spec.expectedOutput,
        spec.quizQ,
        spec.quizCorrect,
        spec.quizWrong1,
        spec.quizWrong2
      ]

  const sandboxType = course.sandboxType || 'javascript'
  const modId = `${course.slug}-mod-${moduleOrderNum}-${slugSuffix}`
  const lessonSlug = `${slugSuffix}`
  const tierMeta = CHICHEWA_TIER_META[tier] || CHICHEWA_TIER_META.Intermediate

  const generatedSample = makeDefaultCodeForSandbox(sandboxType, titleEn, syntaxPattern, keyTerm)
  const finalCode = customCode || generatedSample.code
  const finalOutput = customOutput || generatedSample.output

  const titleNy = `Gawo ${moduleOrderNum}: ${titleEn} (${tierMeta.prefix})`
  const fullTitleEn = `Module ${moduleOrderNum}: ${titleEn}`
  const courseEn = course.en?.title || course.title
  const courseNy = course.chichewaTitle || course.title
  const termLabel = keyTerm || titleEn
  const focusNy = chichewaFocus || titleEn

  const lesson = createLesson({
    slug: lessonSlug,
    title: `${titleEn} (${focusNy})`,
    titleEn,
    level: tier,
    duration: tier === 'Beginner' ? '16 min' : tier === 'Intermediate' ? '22 min' : '26 min',
    sandboxType,
    introduction: `Mu phunziro lino la **${courseNy}**, tikumvetsa **${titleEn}** (${focusNy}) m’njira yosavuta. Tiyamba ndi tanthauzo lake m’mawu amasiku onse, kuwona chifukwa chake limafunika, ndi kuyesa chitsanzo choyamba chomwe mungathe kuona zotsatira zake nthawi yomweyo.`,
    introEn: `In this lesson of **${courseEn}**, we break down **${titleEn}** (${tierMeta.toneEn}). ${summaryEn} We start with a plain definition, connect it to an everyday example, and run a hands-on snippet so every line makes complete sense.`,
    objectives: [
      `Kumvetsa m’mawu osavuta zomwe \`${termLabel}\` imachita komanso pamene mumayigwiritsa ntchito.`,
      `Kuyesa chitsanzo chogwiritsa ntchito \`${syntaxPattern || titleEn}\` ndi kuwona zotsatira zake.`,
      `Kuzindikira zolakwika zomwe anthu ambiri amachita poyamba ndi mmene mungazipewere.`
    ],
    objectivesEn: [
      `Explain in plain words what **${titleEn}** (\`${termLabel}\`) is and when you actually need it.`,
      `Read and run a clear example using \`${syntaxPattern || titleEn}\` line by line.`,
      `Spot common beginner traps and test unusual or empty inputs safely.`
    ],
    prerequisites: [
      moduleOrderNum > 1
        ? `Kumvetsa maphunziro oyamba a ${course.title}`
        : `Chidwi chofuna kuphunzira ${course.title} — palibe chofunika kale`
    ],
    prerequisitesEn: [
      moduleOrderNum > 1
        ? `Previous introductory lessons in ${courseEn}`
        : `None — explained gently for beginners starting ${courseEn}`
    ],
    explanationSections: [
      {
        heading: `1. Tanthauzo Losavuta: Kodi ${titleEn} Ndi Chiyani?`,
        headingEn: `1. Plain Meaning: What Is ${titleEn}?`,
        body: `**${focusNy}**. Taganizirani kuti mukukonza ntchito m’njira yodziwika bwino: mu **${course.title}**, \`${termLabel}\` ndi njira yoyera yothandizira kompyuta kumvetsa zomwe mukufuna kuchita popanda kusokoneza deta yanu. Mukangomvetsa ntchito yake imodzi yayikulu, kugwiritsa ntchito kumakhala kosavuta.`,
        bodyEn: `${summaryEn} Think of \`${termLabel}\` as a reliable building block inside **${courseEn}**: instead of guessing or repeating fragile work by hand, it gives you a clean, predictable rule you can inspect and reuse.`
      },
      {
        heading: `2. Zofunika Kusamala Mukamapita Patsogolo`,
        headingEn: `2. Step-by-Step Habits & Preventing Surprises`,
        body: `Mukamagwiritsa ntchito \`${syntaxPattern || termLabel}\`, yesani kaye zitsanzo zing’onozing’ono musanapange zinthu zazikulu. Nthawi zonse ganizirani zomwe zingachitike ngati munthu walowetsa bokosi lopanda kanthu kapena nambala yolakwika, ndipo perekani mayina omveka kuti aliyense azitha kuwerenga ntchito yanu.`,
        bodyEn: `When working with \`${syntaxPattern || termLabel}\`, start with small inputs you can check in your head, then test edge cases like blank values or unexpected types. Naming things clearly keeps your work easy to fix later.`
      }
    ],
    terminology: [
      {
        term: termLabel,
        english: titleEn,
        chichewa: chichewaFocus || summaryEn
      }
    ],
    syntaxNotes: `${syntaxPattern || titleEn}`,
    syntaxNotesEn: `${syntaxPattern || titleEn}`,
    codeExample: finalCode,
    lineByLine: [
      {
        line: syntaxPattern || termLabel,
        meaning: `Uwu ndi mzere kapena lamulo lalikulu lomwe likuwonetsa momwe **${titleEn}** imagwirira ntchito.`,
        meaningEn: `Key syntax showing how **${titleEn}** works in practice.`
      }
    ],
    expectedOutput: finalOutput,
    practicalDemo: {
      scenarioTitle: `Kuyesa ${titleEn} M’njira Yosavuta`,
      scenarioTitleEn: `Hands-On Tryout: ${titleEn}`,
      steps: [
        `Onani bwino chitsanzo cha \`${termLabel}\` pamwambapa ndikudina batani la "Thamangitsani (Run)".`,
        `Sinthani mawu kapena nambala imodzi ndikuyesanso kuti muwone momwe zotsatira zimasinthira.`
      ],
      stepsEn: [
        `Read through \`${termLabel}\` in the sandbox above and click "Run Code" to watch it work.`,
        `Change one value or word and re-run to prove to yourself how the output responds.`
      ],
      code: finalCode
    },
    commonMistakes: [
      `Kuiwala kuyesa zotsatira ngati deta ili yopanda kanthu (empty/null) kapena yosiyana ndi zomwe mukuyembekezera.`,
      `Kuyesa kuchita zinthu zambiri pamzere umodzi m’malo mogawa masitepe osavuta kumvetsa.`
    ],
    commonMistakesEn: [
      `Forgetting to check what happens when input is blank, missing, or an unexpected data type.`,
      `Cramming too many steps onto one confusing line instead of writing clear step-by-step logic.`
    ],
    troubleshooting: [
      {
        symptom: `Zotsatira za ${titleEn} sizikutuluka monga mukufunira`,
        symptomEn: `The result of ${titleEn} looks wrong or throws an error`,
        cause: `Mwina chilembo chinalakwika kapena sitepe imodzi idadumphidwa mu \`${syntaxPattern || keyTerm}\`.`,
        causeEn: `A small typo, wrong argument order, or missing setup in \`${syntaxPattern || keyTerm}\`.`,
        fix: `Werengani mzere uliwonse kuchokera pamwamba mpaka pansi ndi kuonetsetsa kuti maina ndi mitundu ya deta zikugwirizana.`,
        fixEn: `Read from top to bottom one line at a time and check that names, brackets, and data types match.`
      }
    ],
    exercises: [
      {
        prompt: `Yesani kusintha chitsanzo pamwambapa kuti muwone zotsatira zatsopano za **${titleEn}**.`,
        promptEn: `Modify the example above to test one new case for **${titleEn}** and run it.`,
        solution: finalCode
      }
    ],
    quiz: buildDeterministicQuiz(
      titleEn,
      keyTerm,
      quizQ,
      quizCorrect,
      quizWrong1,
      quizWrong2,
      moduleOrderNum
    ),
    assessment: {
      title: `Kudziwa Ndondomeko ya ${titleEn}`,
      titleEn: `Skill Check: ${titleEn}`,
      prompt: `Fotokozani m’mawu anu osavuta ntchito ya **${titleEn}** ndi kulemba chitsanzo chaching’ono chogwira ntchito.`,
      promptEn: `Explain what **${titleEn}** does in plain words and write a small working example that handles invalid input safely.`,
      passingCriteria: [
        `Amagwiritsa ntchito \`${termLabel}\` moyenera komanso mosavuta kuwerenga.`,
        `Palibe zolakwika za syntax ndipo zotsatira zake ndi zomveka.`
      ],
      passingCriteriaEn: [
        `Uses \`${termLabel}\` accurately and clearly.`,
        `Runs cleanly without errors and handles edge cases.`
      ]
    },
    furtherReading: [`Official Reference: ${titleEn} (${courseEn})`],
    references: []
  })

  return {
    id: modId,
    tier,
    title: titleNy,
    titleEn: fullTitleEn,
    summary: chichewaFocus || summaryEn,
    summaryEn,
    lessons: [lesson],
    __generatedOrderLabel: true,
    __cleanTitleEn: titleEn,
    __tierPrefix: tierMeta.prefix
  }
}

export function expandCourseModulesToMinimum(course, currentModules, topicSpecs = [], minimumModules = 60) {
  if (!Array.isArray(topicSpecs) || topicSpecs.length === 0) {
    return currentModules
  }

  const existingModules = [...currentModules]
  const seenLessonSlugs = new Set()
  const seenModuleTitles = new Set()

  for (const mod of existingModules) {
    seenModuleTitles.add((mod.titleEn || mod.title || '').toLowerCase())
    for (const l of mod.lessons || []) {
      seenLessonSlugs.add(l.slug)
    }
  }

  let nextOrder = existingModules.length + 1
  for (const spec of topicSpecs) {
    const slugSuffix = Array.isArray(spec) ? spec[0] : spec.slug
    const titleEn = Array.isArray(spec) ? spec[2] : spec.titleEn
    if (!slugSuffix || !titleEn) continue

    if (seenLessonSlugs.has(slugSuffix)) continue
    if (seenModuleTitles.has(titleEn.toLowerCase())) continue

    const builtModule = buildExpandedModuleFromTopic(course, nextOrder, spec)
    existingModules.push(builtModule)
    seenLessonSlugs.add(slugSuffix)
    seenModuleTitles.add(titleEn.toLowerCase())
    nextOrder += 1
  }

  // Safety guarantee: should any course still fall short of minimumModules due to dedup overlaps,
  // pad only with domain-anchored capstone/lab practice sprints specific to that course's tier tracks.
  let labIndex = 1
  while (existingModules.length < minimumModules) {
    const tier =
      existingModules.length < 15
        ? 'Beginner'
        : existingModules.length < 30
        ? 'Intermediate'
        : existingModules.length < 45
        ? 'Advanced'
        : 'Professional'
    const fallbackSlug = `${course.slug}-applied-sprint-${labIndex}`
    const fallbackSpec = [
      fallbackSlug,
      tier,
      `${course.en?.title || course.title} Applied Lab Sprint ${labIndex}`,
      `Hands-on synthesis sprint combining core ${course.en?.title || course.title} skills in a realistic scenario.`,
      `Ntchito yophatikiza luso la ${course.title} (Lab ${labIndex})`,
      `${course.slug} :: lab-sprint-${labIndex}`,
      `${course.title} Lab ${labIndex}`
    ]
    existingModules.push(buildExpandedModuleFromTopic(course, existingModules.length + 1, fallbackSpec))
    labIndex += 1
  }

  // Sort progressively by tier (Beginner -> Intermediate -> Advanced -> Professional)
  // while keeping original bespoke modules first within their respective tier.
  const tierRank = { Beginner: 0, Intermediate: 1, Advanced: 2, Professional: 3 }
  const sorted = [...existingModules].sort((a, b) => {
    const ra = tierRank[a.tier] ?? 2
    const rb = tierRank[b.tier] ?? 2
    return ra - rb
  })

  return sorted.map((mod, idx) => {
    if (!mod.__generatedOrderLabel) return mod
    const num = idx + 1
    const cleanTitleEn = mod.__cleanTitleEn
    const prefix = mod.__tierPrefix
    return {
      id: mod.id,
      tier: mod.tier,
      title: `Gawo ${num}: ${cleanTitleEn} (${prefix})`,
      titleEn: `Module ${num}: ${cleanTitleEn}`,
      summary: mod.summary,
      summaryEn: mod.summaryEn,
      lessons: mod.lessons
    }
  })
}
