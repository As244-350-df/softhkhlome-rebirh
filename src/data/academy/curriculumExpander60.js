import { createLesson } from './curriculumSchema.js'

const CHICHEWA_TIER_META = {
  Beginner: {
    prefix: 'Oyamba',
    toneNy: 'maziko oyambira ndi kagwiritsidwe ntchito koyenera',
    toneEn: 'foundational concepts and clean everyday syntax'
  },
  Intermediate: {
    prefix: 'Apakati',
    toneNy: 'zomangamanga zolimba ndi ntchito za tsiku ndi tsiku',
    toneEn: 'structured application engineering patterns'
  },
  Advanced: {
    prefix: 'Apamwamba',
    toneNy: 'kuya kwa makina, liwiro, ndi kasamalidwe ka zolakwika',
    toneEn: 'internal mechanics, performance optimization, and edge-case safety'
  },
  Professional: {
    prefix: 'Ukadaulo',
    toneNy: 'kapangidwe ka machitidwe akulu ndi njira za akatswiri apamwamba',
    toneEn: 'production-grade architecture, scalability, and staff-level reliability'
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
steps = ["Understand concept", "Write clean code", "Verify edge cases"]

print(f"Module Focus: {topic}")
print(f"Pattern: {syntax_rule}")
for idx, step in enumerate(steps, 1):
    print(f"  {idx}. {step}")`,
        output: `Module Focus: ${safeTerm}\nPattern: ${safeSyntax}\n  1. Understand concept\n  2. Write clean code\n  3. Verify edge cases`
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

console.log("Module:", checkpoint.topic);
console.log("Pattern:", checkpoint.pattern);
console.log("Production Check:", checkpoint.verified ? "PASS" : "REVIEW");`,
        output: `Module: ${safeTerm}\nPattern: ${safeSyntax}\nProduction Check: PASS`
      }
    case 'c':
      return {
        code: `#include <stdio.h>
int main() {
  int milestone = 1;
  int checksPassed = 3;
  printf("C Systems Topic: ${safeTerm}\\n");
  printf("Milestone %d checks passed: %d\\n", milestone, checksPassed);
  return 0;
}`,
        output: `C Systems Topic: ${safeTerm}\nMilestone 1 checks passed: 3`
      }
    case 'cpp':
      return {
        code: `int checksPassed = 4;
int latencyMs = 2;
cout << "C++ Topic: ${safeTerm}" << endl;
cout << "Checks: " << checksPassed << " | Latency ms: " << latencyMs << endl;`,
        output: `C++ Topic: ${safeTerm}\nChecks: 4 | Latency ms: 2`
      }
    case 'java':
      return {
        code: `public class ModuleLab {
  public static void main(String[] args) {
    String topic = "${safeTerm}";
    int checks = 3;
    System.out.println("Java Topic: " + topic);
    System.out.println("Verified Checks: " + checks);
  }
}`,
        output: `Java Topic: ${safeTerm}\nVerified Checks: 3`
      }
    case 'php':
      return {
        code: `<?php
$topic = "${safeTerm}";
$status = "Verified";
echo "PHP 8 Module: " . $topic;
echo "Runtime Status: " . $status;
?>`,
        output: `PHP 8 Module: ${safeTerm}\nRuntime Status: Verified`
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
  color: #0f172a;
}
.card h2 {
  margin: 0 0 8px;
  color: #0d6efd;
}
.btn {
  background: #ff6b00;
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
  <h3 style="margin: 0 0 8px; color: #0d6efd;">${safeLabel}</h3>
  <p style="margin: 0 0 8px; color: #334155;">Key Pattern: <code>${safeSyntax}</code></p>
  <button style="background: #ff6b00; color: #fff; border: 0; padding: 8px 14px; border-radius: 6px; font-weight: 600;">Inspect Component</button>
</section>`,
        output: `Rendered interactive UI preview for ${safeLabel}`
      }
    case 'react':
      return {
        code: `function ModulePreview() {
  const [count, setCount] = React.useState(1);
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 16, border: '1px solid #93c5fd', borderRadius: 10 }}>
      <h3 style={{ margin: '0 0 6px', color: '#0d6efd' }}>${safeLabel}</h3>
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
const moduleSummary = {
  concept: "${safeTerm}",
  syntax: "${safeSyntax}",
  checks: ["Clarity", "Edge Cases", "Verification"]
};

console.log("Concept:", moduleSummary.concept);
console.log("Syntax:", moduleSummary.syntax);
console.log("Checks:", moduleSummary.checks.join(" -> "));`,
        output: `Concept: ${safeTerm}\nSyntax: ${safeSyntax}\nChecks: Clarity -> Edge Cases -> Verification`
      }
  }
}

function buildDeterministicQuiz(topicTitle, keyTerm, quizQ, quizCorrect, quizWrong1, quizWrong2, orderNum) {
  const qText =
    quizQ ||
    `What is the primary engineering purpose of "${keyTerm || topicTitle}" in ${topicTitle}?`
  const correct = quizCorrect || `Applying ${keyTerm || topicTitle} reliably with clear structure and edge-case validation`
  const wrong1 = quizWrong1 || `Disabling error checking and hardcoding raw assumptions into production code`
  const wrong2 = quizWrong2 || `Replacing modular architecture with a single unvalidated global script`

  const pos = orderNum % 3
  let options
  if (pos === 0) options = [correct, wrong1, wrong2]
  else if (pos === 1) options = [wrong1, correct, wrong2]
  else options = [wrong1, wrong2, correct]

  return [
    {
      question: qText,
      questionEn: qText,
      options,
      optionsEn: options,
      correctIndex: pos,
      explanation: `${correct}.`,
      explanationEn: `${correct}.`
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

  const lesson = createLesson({
    slug: lessonSlug,
    title: `${titleEn} (${chichewaFocus || tierMeta.prefix})`,
    titleEn,
    level: tier,
    duration: tier === 'Beginner' ? '18 min' : tier === 'Intermediate' ? '22 min' : '26 min',
    sandboxType,
    introduction: `Mu gawo ${moduleOrderNum} la **${course.chichewaTitle || course.title}**, tiphunzira **${titleEn}** (${chichewaFocus || tierMeta.toneNy}). Mwachindunji mudzadziwa kagwiritsidwe ntchito ka \`${keyTerm || titleEn}\`, malamulo ake oyenera, ndi mmene akatswiri ku Malawi ndi padziko lonse amaigwiritsira ntchito pa maprojekiti enieni.`,
    introEn: `In Module ${moduleOrderNum} of **${course.en?.title || course.title}**, you will master **${titleEn}** (${tierMeta.toneEn}). ${summaryEn}`,
    objectives: [
      `Kumvetsa mfundo yayikulu ya **${titleEn}** ndi ntchito ya \`${keyTerm || titleEn}\`.`,
      `Kulemba ndi kuyesa code yogwiritsa ntchito \`${syntaxPattern || titleEn}\` mosalakwitsa.`,
      `Kuzindikira ndi kukonza zolakwika zofala zokhudzana ndi **${titleEn}**.`
    ],
    objectivesEn: [
      `Understand the core architecture and use cases of **${titleEn}**.`,
      `Write, trace, and test production-ready patterns using \`${syntaxPattern || titleEn}\`.`,
      `Diagnose and prevent common pitfalls related to **${keyTerm || titleEn}**.`
    ],
    prerequisites: [
      moduleOrderNum > 1
        ? `Kumvetsa magawo oyamba a ${course.title}`
        : `Chidwi chofuna kuphunzira ${course.title}`
    ],
    prerequisitesEn: [
      moduleOrderNum > 1
        ? `Prior foundational modules in ${course.en?.title || course.title}`
        : `Curiosity to start ${course.en?.title || course.title}`
    ],
    explanationSections: [
      {
        heading: `1. Tanthauzo ndi Ntchito ya ${titleEn}`,
        headingEn: `1. Core Concept & Purpose of ${titleEn}`,
        body: `${chichewaFocus ? `${chichewaFocus}. ` : ''}Mu **${course.title}**, \`${keyTerm || titleEn}\` amatithandiza kukonza data, kulumikiza zigawo za pulogalamu, kapena kukulitsa liwiro ndi chitetezo. Ntchito yake yofunikira ndi kuonetsetsa kuti dongosolo lanu silisweka mukamasintha kapena kukula.`,
        bodyEn: `${summaryEn} When engineering real systems in ${course.en?.title || course.title}, mastering \`${keyTerm || titleEn}\` ensures clarity, maintainability, and predictable runtime behavior.`
      },
      {
        heading: `2. Mchitidwe Woyenera wa Akatswiri (Best Practices)`,
        headingEn: `2. Senior Engineering Standards & Edge Cases`,
        body: `Pogwiritsa ntchito \`${syntaxPattern || keyTerm}\`, nthawi zonse yesani zotsatira zochepa kapena zosayembekezereka (empty inputs, timeouts, type mismatches). Ikani mayeso abwino ndi mayina omveka kuti gulu lanu la software liziwerenga code mosavuta.`,
        bodyEn: `When applying \`${syntaxPattern || keyTerm}\`, always guard boundary inputs, verify assumptions with assertions or tests, and keep side effects isolated so future updates remain safe.`
      }
    ],
    terminology: [
      {
        term: keyTerm || titleEn,
        english: titleEn,
        chichewa: chichewaFocus || summaryEn
      }
    ],
    syntaxNotes: `${syntaxPattern || titleEn}`,
    syntaxNotesEn: `${syntaxPattern || titleEn}`,
    codeExample: finalCode,
    lineByLine: [
      {
        line: syntaxPattern || keyTerm || titleEn,
        meaning: `Lamulo lalikulu kapena mawonekedwe oyenera ogwiritsira ntchito **${titleEn}**.`,
        meaningEn: `Core syntax and structural pattern demonstrating **${titleEn}**.`
      }
    ],
    expectedOutput: finalOutput,
    practicalDemo: {
      scenarioTitle: `Chitsanzo cha Ntchito Yeniyeni: ${titleEn}`,
      scenarioTitleEn: `Applied Practice Scenario: ${titleEn}`,
      steps: [
        `Onani syntax ya \`${keyTerm || titleEn}\` mu code playground ili pansiyi.`,
        `Sinthani mtengo umodzi kapena vuto laling’ono kuti muwone momwe zotsatira zimasinthira.`
      ],
      stepsEn: [
        `Inspect how \`${keyTerm || titleEn}\` executes inside the live sandbox below.`,
        `Modify a parameter or edge case and re-run to verify the updated behavior.`
      ],
      code: finalCode
    },
    commonMistakes: [
      `Kugwiritsa ntchito \`${keyTerm || titleEn}\` popanda kuyesa ma edge cases (null, empty, kapena wrong types).`,
      `Kusanganiza logic yovuta mu mzere umodzi m’malo mogawa bwino zigawo.`
    ],
    commonMistakesEn: [
      `Applying \`${keyTerm || titleEn}\` without validating null, empty, or unexpected inputs.`,
      `Coupling unrelated responsibilities together instead of keeping concerns modular.`
    ],
    troubleshooting: [
      {
        symptom: `Zotsatira za ${titleEn} zikusiyana ndi zoyembekezeka`,
        symptomEn: `Unexpected behavior when executing ${titleEn}`,
        cause: `Syntax yolakwika kapena kusatsata ndondomeko ya \`${syntaxPattern || keyTerm}\`.`,
        causeEn: `Incorrect argument order, scoping issue, or missing setup for \`${syntaxPattern || keyTerm}\`.`,
        fix: `Yang’anani mzere uliwonse ndikutsimikizira kuti input types zikugwirizana.`,
        fixEn: `Trace values step-by-step and verify inputs match the documented \`${keyTerm || titleEn}\` contract.`
      }
    ],
    exercises: [
      {
        prompt: `Sinthani code pamwambapa kuti muwonjezere chitsanzo china cha **${titleEn}** ndikuthamangitsa mu lab.`,
        promptEn: `Extend the lab example to add one additional verification case for **${titleEn}** and run it.`,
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
      title: `Chiyeso cha Gawo ${moduleOrderNum}: ${titleEn}`,
      titleEn: `Module ${moduleOrderNum} Assessment: ${titleEn}`,
      prompt: `Fotokozani ndi kulemba chitsanzo cha **${titleEn}** chomwe chingagwire ntchito pa projekiti yeniyeni.`,
      promptEn: `Demonstrate a clean, edge-case-safe implementation of **${titleEn}**.`,
      passingCriteria: [
        `Imagwiritsa ntchito \`${keyTerm || titleEn}\` molondola.`,
        `Ilibe zolakwika za syntax kapena zotsatira zosakonzedwa.`
      ],
      passingCriteriaEn: [
        `Uses \`${keyTerm || titleEn}\` idiomatically and accurately.`,
        `Handles edge cases cleanly without runtime errors.`
      ]
    },
    furtherReading: [`Official Documentation: ${titleEn} (${course.en?.title || course.title})`],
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
