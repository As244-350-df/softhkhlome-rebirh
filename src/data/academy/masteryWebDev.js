import { createLesson } from './curriculumSchema.js'
import { WEBDEV_FRONTEND_PATCHES } from './modulesWebDevFrontend.js'
import { WEBDEV_STACK_PATCHES } from './modulesWebDevStack.js'

export const WEBDEV_MASTERY = {
  html: {
    en: {
      title: 'HTML5',
      chichewaTitle: 'HTML5: Semantic Architecture, Accessibility & Technical SEO',
      tagline: 'Master document semantics, WAI-ARIA accessibility, microdata, forms validation, and Core Web Vitals markup.',
      description: 'Complete HTML5 engineering from landmarks and forms to WCAG AA accessibility, srcset/picture optimization, CSP metadata, and Schema.org SEO.',
      objectives: ['Build screen-reader accessible landmarks and ARIA widgets.', 'Optimize media loading with fetchpriority, loading=lazy, and responsive srcset.']
    },
    expertPillars: [
      {
        pillarNy: '1. Semantic Landmarks, WCAG AA Accessibility & Performance Markup',
        pillarEn: '1. Semantic Landmarks, WCAG AA Accessibility & Performance Markup',
        topicsNy: [
          'WAI-ARIA Roles, States (`aria-expanded`, `aria-live="polite"`), ndi Keyboard Focus Management',
          'Responsive Images (`<picture>`, `srcset`, `sizes`) & Core Web Vitals (`width`/`height` kupewa CLS)',
          'Preload / Preconnect resource hints, Defer vs Async scripts, ndi Semantic Microdata / JSON-LD'
        ],
        topicsEn: [
          'WAI-ARIA Roles, Live Regions (`aria-live`), Roving Tabindex & Full Keyboard Accessibility',
          'Art Direction with `<picture>`, `srcset`/`sizes`, `fetchpriority="high"`, and Explicit Aspect Ratios (Zero CLS)',
          'Native `<dialog>`, `<template>` / Shadow DOM, Popover API, and Critical Preload Hints'
        ]
      }
    ],
    extraModules: WEBDEV_FRONTEND_PATCHES.html.extraModules,
    extraLessons: [
      createLesson({
        slug: 'html-accessibility-and-performance',
        title: 'Senior Mastery: WAI-ARIA Accessibility, Native `<dialog>` & Core Web Vitals',
        titleEn: 'Senior Mastery: WAI-ARIA Accessibility, Native `<dialog>` & Core Web Vitals',
        level: 'Professional',
        duration: '26 min',
        sandboxType: 'html',
        introduction:
          'Web developer wapamwamba samagwiritsa ntchito `<div>` ngati batani. Kugwiritsa ntchito native HTML5 landmarks, `aria-live`, ndi `width`/`height` pa zithunzi kumapangitsa tsamba kuthamanga pa 3G/4G ku Malawi ndikugwira ntchito kwa anthu onse.',
        introEn:
          'Senior frontend engineers prioritize native interactive semantics (`<button>`, `<dialog>`, `<details>`), `aria-live` status announcements, and zero-CLS media attributes to guarantee fast, accessible experiences.',
        objectives: ['Kugwiritsa ntchito `<details>` ndi `<summary>` zopanda JavaScript.', 'Kumvetsa `aria-live` ndi explicit image dimensions.'],
        objectivesEn: ['Leverage native HTML interactive disclosures cleanly.', 'Eliminate layout shifts and improve assistive screen-reader output.'],
        prerequisites: ['HTML Semantic Tags & Forms'],
        explanationSections: [{ heading: 'Zero-JS Native Patterns', body: '`<details>` ndi `<dialog>` zimagwira ntchito bwino ndi keyboard (`Enter`, `Esc`, `Tab`) popanda kuonjezera kilobyte imodzi ya JavaScript.', bodyEn: 'Native `<details>` and `<dialog>` ship built-in keyboard navigation and accessibility trees without shipping bloated JavaScript bundles.' }],
        terminology: [{ term: 'CLS (Cumulative Layout Shift)', english: 'Layout Shift Score', chichewa: 'Kulumpha kwa masamba pamene zithunzi zopanda width/height zikutseguka.' }],
        syntaxNotes: '<details><summary>Funso</summary><p>Yankho...</p></details>',
        codeExample: `<section aria-labelledby="faq-title" style="font-family:sans-serif;max-width:480px;">
  <h2 id="faq-title" style="color:#0d6efd;">Mafunso Ofunsidwa (Accessible FAQ)</h2>
  <details open style="border:1px solid #cbd5e1;padding:10px;border-radius:8px;margin-bottom:8px;">
    <summary style="font-weight:700;cursor:pointer;">Kodi HTML5 &lt;details&gt; imagwira ntchito bwanji?</summary>
    <p style="margin:8px 0 0;color:#475569;">Imatseguka ndi kutseka ndi keyboard kapena mouse popanda library ina iliyonse!</p>
  </details>
  <details style="border:1px solid #cbd5e1;padding:10px;border-radius:8px;">
    <summary style="font-weight:700;cursor:pointer;">Kodi img width/height zimathandiza bwanji?</summary>
    <p style="margin:8px 0 0;color:#475569;">Zimapewa kusuntha kwa tsamba (Layout Shift) pa network yachedwa.</p>
  </details>
</section>`,
        lineByLine: [{ line: '<section aria-labelledby="faq-title">', meaning: 'Imalumikiza chigawocho ndi mutu wake kwa screen readers.' }],
        expectedOutput: 'Interactive collapsible FAQ accordion pogwiritsa ntchito HTML yokha.',
        practicalDemo: { scenarioTitle: 'Status Live Region', steps: ['Yesani status message pa form submission.'], code: `<div role="status" aria-live="polite" style="padding:10px;background:#f0f6ff;border-radius:8px;">Uthenga wanu watumizidwa ku Lilongwe Studio!</div>` },
        commonMistakes: ['Kugwiritsa ntchito `<div onclick="...">` m’malo mwa `<button>` yomwe imathandiza Tab + Enter okha.'],
        troubleshooting: [{ symptom: 'Page ikuyenda mmwamba ndi pansi zithunzi zikatseguka', cause: 'Ma `<img>` alibe width/height attributes.', fix: 'Ikani intrinsic width ndi height pamodzi ndi `style="height:auto;max-width:100%"`.' }],
        exercises: [{ prompt: 'Onjezerani `<details>` yachitatu pa FAQ pamwambapa.', solution: `<details><summary>Funso la 3</summary><p>Yankho la 3</p></details>` }],
        quiz: [{ question: 'Chifukwa chiyani `<button>` ili bwino kuposa `<div onclick>`?', options: ['Imawononga CPU', 'Imathandiza keyboard Tab, Enter/Space, ndi screen readers zokha', 'Ndi yachifupi kulemba'], correctIndex: 1, explanation: 'Native buttons provide focusability, Space/Enter activation, and screen reader roles automatically.' }],
        assessment: { title: 'Accessibility Audit', prompt: 'Lembani HTML dialog/FAQ card yokhala ndi proper landmarks.', passingCriteria: ['Uses native interactive HTML elements and labels'] },
        furtherReading: ['MDN WAI-ARIA Basics'],
        references: [{ label: 'MDN Web Docs: Accessibility', url: 'https://developer.mozilla.org/en-US/docs/Learn/Accessibility', type: 'Technical Reference (CC BY-SA 2.5)' }]
      })
    ]
  },

  css: {
    en: {
      title: 'CSS3',
      chichewaTitle: 'CSS3: Modern Architecture, Subgrid, Cascade Layers & Design Tokens',
      tagline: 'Master Flexbox, CSS Grid, Container Queries, Custom Properties, and 60fps animations.',
      description: 'Go from selectors and Box Model mastery to CSS Grid auto-fit layouts, Container Queries, `@layer` cascade control, fluid `clamp()` typography, and GPU-composited motion.',
      objectives: ['Architect design token systems with CSS Variables.', 'Master modern Grid (`minmax`, `auto-fit`), Container Queries, and `clamp()`.']
    },
    expertPillars: [
      {
        pillarNy: '1. Modern CSS Architecture, Grid & 60fps Rendering',
        pillarEn: '1. Modern CSS Architecture, Grid & 60fps Rendering',
        topicsNy: [
          'CSS Specificity, Stacking Contexts (`z-index` traps), ndi `@layer` Cascade Management',
          'CSS Grid (`repeat(auto-fit, minmax(220px, 1fr))`), Subgrid, ndi Fluid `clamp()` spacing',
          'Container Queries (`@container`), `:has()` Relational Selector, ndi logical properties (`margin-inline`)',
          'GPU-Composited animations (`transform`, `opacity` okha) kupewa layout thrashing'
        ],
        topicsEn: [
          'Specificity Calculation, Stacking Contexts (`z-index`), and `@layer` Cascade Control',
          'CSS Grid (`minmax`, `auto-fit`), Subgrid, and Intrinsic Fluid `clamp()` Sizing',
          'Container Queries (`@container`), the `:has()` Parent Selector, and Logical Properties',
          'Compositor-Only Animations (`transform`, `opacity`) avoiding Reflow/Repaint Bottlenecks'
        ]
      }
    ],
    extraModules: WEBDEV_FRONTEND_PATCHES.css.extraModules,
    extraLessons: [
      createLesson({
        slug: 'css-modern-grid-and-tokens',
        title: 'Senior Mastery: Fluid `clamp()`, CSS Grid `auto-fit` & Design Tokens',
        titleEn: 'Senior Mastery: Fluid `clamp()`, CSS Grid `auto-fit` & Design Tokens',
        level: 'Professional',
        duration: '26 min',
        sandboxType: 'css',
        introduction:
          'M’malo mwa kulemba media queries makumi awiri pa screen iliyonse, CSS yamakono imagwiritsa ntchito `repeat(auto-fit, minmax(...))` ndi `clamp()` kuti layouts ndi typography zizisintha zokha mosalala.',
        introEn:
          'Modern CSS eliminates brittle breakpoint spam by pairing intrinsic `repeat(auto-fit, minmax(...))` grids with fluid `clamp()` sizing and CSS custom property tokens.',
        objectives: ['Kumanga intrinsic responsive grid popanda media queries.', 'Kugwiritsa ntchito `:root` custom properties.'],
        objectivesEn: ['Build self-adapting Grid cards with zero media queries.', 'Structure themeable CSS Custom Property tokens.'],
        prerequisites: ['CSS Box Model & Flexbox'],
        explanationSections: [{ heading: 'Compositor-Friendly Motion', body: 'Nthawi zonse sinthani `transform` ndi `opacity` pa hover effects m’malo mwa `width`, `top`, kapena `margin` kuti animation iziyenda pa 60fps pa mafoni otsika mtengo.', bodyEn: 'Animating `transform` and `opacity` keeps updates on the GPU compositor thread instead of triggering expensive DOM layout recalculations.' }],
        terminology: [{ term: 'CSS Grid minmax()', english: 'Intrinsic Grid Sizing', chichewa: 'Lamulo losintha chiwerengero cha ma columns okha malinga ndi kukula kwa screen.' }],
        syntaxNotes: 'grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));',
        codeExample: `:root { --primary: #0d6efd; --accent: #ff6b00; }
.box {
  font-family: system-ui, sans-serif;
  padding: clamp(16px, 3vw, 32px);
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  background: #f8fafc;
}
.box h2 { color: var(--primary); font-size: clamp(1.2rem, 2.5vw, 1.8rem); margin-top: 0; }
.btn {
  background: var(--accent); color: #fff; border: none;
  padding: 10px 18px; border-radius: 8px; font-weight: 700;
  transition: transform 180ms ease;
}
.btn:hover { transform: translateY(-2px); }`,
        lineByLine: [{ line: 'font-size: clamp(1.2rem, 2.5vw, 1.8rem);', meaning: 'Font size imakula pang’onopang’ono pakati pa 1.2rem ndi 1.8rem malinga ndi screen.' }],
        expectedOutput: 'Styled fluid card yokhala ndi hover elevation yosalala.',
        practicalDemo: { scenarioTitle: 'Grid Card Polish', steps: ['Onani momwe button ikukwerera 2px pa hover.'], code: `.box { padding: 20px; border: 2px solid #0d6efd; border-radius: 12px; } .btn { background:#0d6efd;color:#fff;padding:8px 14px;border:none;border-radius:6px; }` },
        commonMistakes: ['Kugwiritsa ntchito `!important` paliponse chifukwa chosamvetsa CSS specificity.'],
        troubleshooting: [{ symptom: 'Sticky navbar (`position: sticky`) sikugwira ntchito', cause: 'Parent element ili ndi `overflow: hidden`.', fix: 'Sinthani kukhala `overflow-x: clip` kapena chotsani overflow pa ancestor.' }],
        exercises: [{ prompt: 'Sinthani `--accent` kukhala `#091e47` pa theme ya navy.', solution: `:root { --primary: #0d6efd; --accent: #091e47; }` }],
        quiz: [{ question: 'Ndi properties ziti zomwe zimayenda bwino pa GPU (60fps) popanda kuyambitsa browser Layout recalculation?', options: ['width & height', 'transform & opacity', 'top & left'], correctIndex: 1, explanation: '`transform` and `opacity` run strictly on the compositor layer.' }],
        assessment: { title: 'Design Token Audit', prompt: 'Fotokozani mmene `@layer` imathandizira polamulira specificity.', passingCriteria: ['Explains explicit cascade layer ordering'] },
        furtherReading: ['MDN: CSS Grid Layout & Container Queries'],
        references: [{ label: 'MDN Web Docs: CSS Grid Layout', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout', type: 'Technical Reference (CC BY-SA 2.5)' }]
      })
    ]
  },

  react: {
    en: {
      title: 'React',
      chichewaTitle: 'React 19: Architecture, Reconciliation, Custom Hooks & Performance',
      tagline: 'Build scalable single-page and server-integrated web applications with confidence.',
      description: 'Master React internals: Virtual DOM Reconciliation, key identity, Custom Hooks, useMemo/useCallback hygiene, Error Boundaries, Code Splitting, and State Architecture.',
      objectives: ['Prevent stale closures, infinite useEffect loops, and wasted re-renders.', 'Architect clean Custom Hooks, Context boundaries, and lazy code-split routes.']
    },
    expertPillars: [
      {
        pillarNy: '1. React Internals, Hooks Discipline & Scale Performance',
        pillarEn: '1. React Internals, Hooks Discipline & Scale Performance',
        topicsNy: [
          'Fiber Reconciliation, Component Identity (`key` traps), ndi Immutability',
          'Derived State vs `useEffect` (Kupewa cascading renders & infinite update depth)',
          'Performance: `React.lazy`, `Suspense`, `useMemo`/`useCallback`, Virtualization',
          'Server State (TanStack Query patterns) vs UI Context splitting'
        ],
        topicsEn: [
          'Fiber Reconciliation Architecture, Key Identity Stability, and Strict Immutability',
          'Deriving Values During Render Instead of `setState` Inside `useEffect` (Preventing Render Loops)',
          'Code Splitting (`React.lazy`/`Suspense`), Transitions (`useTransition`), and Context Value Splitting',
          'Server State Caching vs Client State Separation & Custom Hook Composition'
        ]
      }
    ],
    extraModules: WEBDEV_STACK_PATCHES.react.extraModules,
    extraLessons: [
      createLesson({
        slug: 'react-performance-and-effect-hygiene',
        title: 'Senior Mastery: Derived State vs `useEffect`, Keys & Avoiding Render Loops',
        titleEn: 'Senior Mastery: Derived State vs `useEffect`, Keys & Avoiding Render Loops',
        level: 'Professional',
        duration: '30 min',
        sandboxType: 'react',
        introduction:
          'Zolakwika zazikulu mu React ndi kuyika derived state mu `useEffect` — zomwe zimayambitsa render loops (`Maximum update depth exceeded`). Senior React developer amawerengera zotsatira nthawi ya render.',
        introEn:
          'One of the biggest signs of senior React mastery is knowing when NOT to reach for `useEffect`. Computing derived state directly during render prevents double-renders and infinite `setState` loops.',
        objectives: ['Kupewa infinite loops poyika primitive dependencies m’malo mwa unstable objects.', 'Kugwiritsa ntchito `useMemo` pa derived computations.'],
        objectivesEn: ['Compute derived lists directly without extra `useEffect` + `setState`.', 'Prevent reference-churn loops in effect dependency arrays.'],
        prerequisites: ['React Components & useState'],
        explanationSections: [{ heading: 'You Might Not Need an Effect', body: 'Ngati mukufuna filter list yochokera ku `items` ndi `searchQuery`, osapanga `useState(filtered)` yokhala ndi `useEffect`! Ingowerengerani `const filtered = items.filter(...)` panthawi ya render.', bodyEn: 'If a value can be calculated from existing props or state, calculate it during render instead of mirroring it into secondary state via `useEffect`.' }],
        terminology: [{ term: 'Reconciliation', english: 'React Fiber Diffing', chichewa: 'Momwe React imafananizira UI yakale ndi yatsopano kuti isinthe zokha zofunikira.' }],
        syntaxNotes: 'const filtered = useMemo(() => items.filter(...), [items, query]);',
        codeExample: `<div style="border:1px solid #cbd5e1;border-radius:10px;padding:16px;">
  <h3 style="margin-top:0;color:#0d6efd;">React Student Progress Tracker</h3>
  <p>Completed Modules: <span id="cnt" style="font-weight:800;color:#ff6b00;">3</span> / 4</p>
  <button onclick="const el=document.getElementById('cnt');el.textContent='4';console.log('Progress -> 100%!')">Malizani Module 4</button>
</div>`,
        lineByLine: [{ line: 'Derived count update', meaning: 'UI imasintha nthawi yomweyo popanda cascading effects.' }],
        expectedOutput: 'Interactive counter component updating to 4/4.',
        practicalDemo: { scenarioTitle: 'Derived Filtering Pattern', steps: ['Onani momwe array filter imapangidwira popanda extra state.'], code: `const courses = ["TypeScript", "Linux", "Excel"];\nconsole.log("Filtered:", courses.filter(c => c.includes("Type")));` },
        commonMistakes: ['Kugwiritsa ntchito array index monga `key={idx}` pa lists zomwe zimachotsedwa kapena kusinthidwa dongosolo.'],
        troubleshooting: [{ symptom: 'Maximum update depth exceeded', cause: 'Object kapena array yatsopano ikupangidwa pa render iliyonse ndi kukhala mu `useEffect` dependency.', fix: 'Memoize object kapena ikani primitive strings (slug/id) mu dependency array.' }],
        exercises: [{ prompt: 'Tchulani chifukwa chomwe `key={item.id}` ili yabwino kuposa `key={index}`.', solution: `Id imasunga component state pamalo olondola list ikasanjidwanso.` }],
        quiz: [{ question: 'Mukafuna kusonyeza chiwerengero cha zinthu zosankhidwa kuchokera ku `items` state, njira yabwino ndi iti?', options: ['Pangani state yatsopano `count` ndikuikonza ndi `useEffect`', 'Werengerani mwachindunji nthawi ya render: `const count = items.length`', 'Gwiritsani ntchito `setInterval`'], correctIndex: 1, explanation: 'Deriving during render avoids extra render passes and state sync bugs.' }],
        assessment: { title: 'Effect Audit', prompt: 'Fotokozani zochita zitatu zotsimikizira Context provider sikuchititsa wasted re-renders.', passingCriteria: ['useMemo on value, split fast/slow contexts, useCallback handlers'] },
        furtherReading: ['React Docs: You Might Not Need an Effect'],
        references: [{ label: 'Meta React Docs: You Might Not Need an Effect', url: 'https://react.dev/learn/you-might-not-need-an-effect', type: 'Technical Reference (CC BY 4.0)' }]
      })
    ]
  },

  nodejs: {
    en: {
      title: 'Node.js',
      chichewaTitle: 'Node.js: Non-Blocking Streams, Worker Threads & Production Architecture',
      tagline: 'Scale backend JavaScript servers handling thousands of concurrent connections safely.',
      description: 'Master Node.js: Libuv event loop phases, Streams & Backpressure, Worker Threads, Buffer memory, graceful shutdowns, and production security.',
      objectives: ['Handle large files cleanly using Readable/Writable Streams and pipe/pipeline.', 'Implement graceful SIGTERM shutdowns and non-blocking event-loop monitoring.']
    },
    expertPillars: [
      {
        pillarNy: '1. Libuv Phases, Backpressure Streams & Worker Threads',
        pillarEn: '1. Libuv Phases, Backpressure Streams & Worker Threads',
        topicsNy: [
          'Libuv Event Loop Phases (Timers, Poll, Check `setImmediate`, Close) & `process.nextTick`',
          'Streams (`fs.createReadStream`), Backpressure handling (`stream.pipeline`), ndi Buffers',
          'Worker Threads (`node:worker_threads`) vs Clustering (`node:cluster`) pa multi-core CPUs',
          'Graceful Shutdown (`SIGTERM` draining HTTP keep-alive & DB pools)'
        ],
        topicsEn: [
          'Libuv Phases (Timers, I/O Poll, `setImmediate`, Close) vs `process.nextTick` Starvation Risk',
          'Zero-RAM-Spike Processing with Streams, `stream.pipeline`, and Backpressure',
          'CPU Offloading via `node:worker_threads` and Multi-Process Clustering',
          'Production Resilience: `SIGTERM` Graceful Shutdown & Structured Logging'
        ]
      }
    ],
    extraModules: WEBDEV_STACK_PATCHES.nodejs.extraModules,
    extraLessons: [
      createLesson({
        slug: 'node-streams-and-event-loop',
        title: 'Senior Mastery: Streams, Backpressure & Graceful Shutdowns',
        titleEn: 'Senior Mastery: Streams, Backpressure & Graceful Shutdowns',
        level: 'Professional',
        duration: '28 min',
        sandboxType: 'javascript',
        introduction:
          'Tikawerenga file ya 1.5GB pogwiritsa ntchito `fs.readFileSync`, seva ikhoza kufa ndi Out-Of-Memory error. Senior Node.js engineers amagwiritsa ntchito Streams kugawa detayo m’madontho aang’ono.',
        introEn:
          'Calling `fs.readFile` on huge payloads spikes server RAM and crashes processes. Production Node.js architectures stream chunks through `stream.pipeline` with built-in backpressure and clean `SIGTERM` shutdowns.',
        objectives: ['Kusiyanitsa buffered `readFile` vs streaming `pipeline`.', 'Kumvetsa chifukwa chomwe `*Sync` methods zimaletsedwa mu HTTP handlers.'],
        objectivesEn: ['Avoid blocking synchronous `fs.*Sync` calls on active request loops.', 'Use `pipeline()` for leak-free stream error propagation.'],
        prerequisites: ['JavaScript Async & Promises'],
        explanationSections: [{ heading: 'Never Block the Single Main Thread', body: 'Monga momwe `while(true)` imazimizira browser, `fs.readFileSync` kapena synchronous bcrypt mu API route imaletsa makasitomala ena onse 1,000 kupeza yankho mpaka yatha.', bodyEn: 'Running synchronous file I/O or heavy CPU hashing synchronously stalls every other concurrent HTTP request on that Node process.' }],
        terminology: [{ term: 'Backpressure', english: 'Stream Backpressure', chichewa: 'Njira yochepetsera liwiro la wowerenga ngati wolemba sakukwanitsa kutsatira.' }],
        syntaxNotes: 'await pipeline(fs.createReadStream(src), zlib.createGzip(), fs.createWriteStream(dest));',
        codeExample: `// Simulating chunked stream processing (O(chunk) RAM instead of full file RAM)
const chunks = ["Row1,Lilongwe,50000\\n", "Row2,Blantyre,82000\\n", "Row3,Mzuzu,41000\\n"];
let processedBytes = 0;
for (const chunk of chunks) {
  processedBytes += chunk.length;
}
console.log("Streamed bytes cleanly in constant RAM:", processedBytes);`,
        lineByLine: [{ line: 'for (const chunk of chunks)', meaning: 'Ikufanizira processing chunk-by-chunk popanda kusunga file yonse mu memory.' }],
        expectedOutput: `Streamed bytes cleanly in constant RAM: 58`,
        practicalDemo: { scenarioTitle: 'Graceful Shutdown Pattern', steps: ['Tsekani HTTP server isanatseke Database connections pa SIGTERM.'], code: `console.log("SIGTERM received -> stopping new requests -> closing DB pool -> exit(0)");` },
        commonMistakes: ['Kugwiritsa ntchito `.pipe()` popanda error listeners (zimapangitsa file descriptor leaks). Gwiritsani ntchito `stream.pipeline()`.'],
        troubleshooting: [{ symptom: 'Node process exiting before async cleanup finishes', cause: '`process.exit(0)` yaitanidwa mwachangu kwambiri.', fix: 'Dikirirani `server.close(() => db.end().then(() => process.exit(0)))`.' }],
        exercises: [{ prompt: 'Werengerani chunks 5 za 1024 bytes pa streaming buffer.', solution: `console.log(5 * 1024 + " bytes");` }],
        quiz: [{ question: 'Chifukwa chiyani `fs.readFileSync` siyiyenera kugwiritsidwa ntchito mkati mwa Express API route?', options: ['Imachepetsa CSS', 'Imaimitsa Event Loop kwa ogwiritsa ntchito ena onse pamene ikudikirira disk', 'Siyigwira ntchito pa Linux'], correctIndex: 1, explanation: 'Synchronous calls freeze the entire Node.js main thread.' }],
        assessment: { title: 'Worker vs Cluster Design', prompt: 'Sankhani pakati pa Worker Threads ndi Clustering pa image resizing service.', passingCriteria: ['Worker Threads for CPU-bound work within a process; Cluster for multi-core HTTP scaling'] },
        furtherReading: ['Node.js Docs: Don’t Block the Event Loop'],
        references: [{ label: 'Node.js Docs: Backpressing in Streams', url: 'https://nodejs.org/en/learn/modules/backpressuring-in-streams', type: 'Technical Reference (MIT)' }]
      })
    ]
  },

  'responsive-web-design': {
    en: {
      title: 'Responsive Web Design',
      chichewaTitle: 'Responsive Design: Mobile-First Architecture & Fluid Layouts',
      tagline: 'Deliver pixel-crisp layouts across Malawian smartphones, tablets, and 4K monitors.',
      description: 'Master Mobile-First breakpoints, fluid `clamp()`, CSS Grid/Flexbox, responsive images (`srcset`), touch-target sizing (>=44px), and reduced-motion preferences.',
      objectives: ['Design Mobile-First stylesheets scaling smoothly to large displays.', 'Implement 44px touch targets and `prefers-reduced-motion` accessibility.']
    },
    expertPillars: [{ pillarNy: '1. Mobile-First, Core Web Vitals & Device Ergonomics', pillarEn: '1. Mobile-First, Core Web Vitals & Device Ergonomics', topicsNy: ['Mobile-First `min-width` queries, `<meta name="viewport">`, & `dvh`/`svh` mobile units', 'Touch-friendly interactive spacing (44x44px minimum) & low-bandwidth font loading (`font-display: swap`)', 'Prefers-Reduced-Motion & Color-Scheme media queries'], topicsEn: ['Mobile-First `min-width` Breakpoints & Safe Dynamic Viewport Units (`dvh`/`svh`)', '44px Minimum Touch Hitboxes & Bandwidth-Aware Image/Font Loading (`font-display: swap`)', 'System Preference Adaptation (`prefers-color-scheme`, `prefers-reduced-motion`)'] }],
    extraModules: WEBDEV_FRONTEND_PATCHES['responsive-web-design'].extraModules
  },
  bootstrap: {
    en: {
      title: 'Bootstrap 5',
      chichewaTitle: 'Bootstrap 5: Grid System, Sass Theming & Component Engineering',
      tagline: 'Build responsive, dark-mode-ready administrative dashboards and client portals fast.',
      description: 'Master Bootstrap 5 12-column Flexbox Grid, Utilities API, SCSS variable overrides, accessible Modals/Offcanvas, and dark-theme CSS custom property integration.',
      objectives: ['Build complex 12-column responsive layouts with `row` and `col-*` breakpoints.', 'Customize Bootstrap via CSS variables & Sass without bloat.']
    },
    expertPillars: [{ pillarNy: '1. Grid Engineering, SCSS Customization & Tree-Shaking', pillarEn: '1. Grid Engineering, SCSS Customization & Tree-Shaking', topicsNy: ['Responsive Breakpoints (`xs`, `sm`, `md`, `lg`, `xl`, `xxl`), Gutters (`g-*`), & Utility API', 'Customizing themes via Sass variables & `[data-bs-theme="dark"]` CSS variables', 'Accessible JavaScript plugins (`Modal`, `Toast`, `Collapse`) popanda jQuery'], topicsEn: ['12-Column Responsive Breakpoints, Flex Utilities, and Gutter Scaling', 'Deep Theming via SCSS Maps and `[data-bs-theme="dark"]` CSS Custom Properties', 'Tree-Shaking Unused Bootstrap JS Plugins & SASS Partials for Tiny Bundles'] }],
    extraModules: WEBDEV_FRONTEND_PATCHES.bootstrap.extraModules
  },
  vue: {
    en: {
      title: 'Vue.js 3',
      chichewaTitle: 'Vue 3: Composition API, Reactivity Internals & Pinia State',
      tagline: 'Master Proxy-based reactivity, Single-File Components, Composables, and Pinia stores.',
      description: 'Master Vue 3 Composition API (`ref`, `reactive`, `computed`, `watchEffect`), lifecycle hooks, reusable Composables, Vue Router guards, and Pinia architecture.',
      objectives: ['Write clean `<script setup>` components and reusable Composables.', 'Manage global state predictably with Pinia stores and strict TypeScript types.']
    },
    expertPillars: [{ pillarNy: '1. Proxy Reactivity, Composables & Pinia Scale Patterns', pillarEn: '1. Proxy Reactivity, Composables & Pinia Scale Patterns', topicsNy: ['Proxy-based `ref()` vs `reactive()`, `shallowRef` pa performance, & `watch` vs `computed`', 'Extracting reusable logic mu Composables (`useFetch`, `useAuth`)', 'Pinia state management, Vue Router navigation guards, ndi `defineAsyncComponent`'], topicsEn: ['Proxy Reactivity System (`ref`, `reactive`, `shallowRef`, `computed`)', 'Composable Reuse Patterns & Memory Leak Cleanup (`onScopeDispose`)', 'Pinia Modular Stores, Route Guards, and Async Component Splitting'] }],
    extraModules: WEBDEV_STACK_PATCHES.vue.extraModules
  },
  angular: {
    en: {
      title: 'Angular',
      chichewaTitle: 'Angular: Signals, Standalone Components, RxJS & Dependency Injection',
      tagline: 'Enterprise-grade web engineering with strict TypeScript, Dependency Injection, and Signals.',
      description: 'Master Modern Angular 18+: Standalone Components, Fine-Grained Signals, RxJS switchMap/exhaustMap, Hierarchical Dependency Injection, and OnPush change detection.',
      objectives: ['Architect modular apps with Standalone Components and Angular Signals.', 'Handle async streams safely using RxJS higher-order mapping operators.']
    },
    expertPillars: [{ pillarNy: '1. Signals, RxJS Operators & Hierarchical DI', pillarEn: '1. Signals, RxJS Operators & Hierarchical DI', topicsNy: ['Fine-grained Reactivity ndi `signal()`, `computed()`, ndi `effect()`', 'RxJS Operators (`switchMap` pa search, `exhaustMap` pa login, `takeUntilDestroyed`)', 'Hierarchical Dependency Injection (`inject()`), Route Guards, ndi SSR Hydration'], topicsEn: ['Fine-Grained Angular Signals (`signal`, `computed`, `effect`) & Zoneless Change Detection', 'RxJS Higher-Order Streams (`switchMap`, `concatMap`, `exhaustMap`, `takeUntilDestroyed`)', 'Hierarchical Dependency Injection (`inject()`), Functional Interceptors, & Deferrable Views (`@defer`)'] }],
    extraModules: WEBDEV_STACK_PATCHES.angular.extraModules
  },
  expressjs: {
    en: {
      title: 'Express.js',
      chichewaTitle: 'Express.js: Middleware Pipelines, Auth, Rate Limiting & API Security',
      tagline: 'Build hardened production Node.js REST backends with structured validation and error handling.',
      description: 'Master Express middleware order, async error wrappers, Zod request validation, JWT/session authentication, Helmet headers, CORS policies, and rate limiting.',
      objectives: ['Design composable middleware pipelines and centralized error handlers.', 'Protect routes against brute-force, CORS, and injection attacks.']
    },
    expertPillars: [{ pillarNy: '1. Middleware Architecture & Security Hardening', pillarEn: '1. Middleware Architecture & Security Hardening', topicsNy: ['Middleware execution order, `(err, req, res, next)` error pipeline, & async wrappers', 'Request validation (Zod), `helmet`, strict `cors` allowlists, ndi `express-rate-limit`', 'Structured Request IDs, healthchecks (`/healthz`), ndi reverse proxy (`trust proxy`)'], topicsEn: ['Middleware Onion Execution, Async Error Forwarding, & Global Error Middleware', 'Schema Input Validation, `helmet` Security Headers, Strict `cors`, & Rate Limiting', 'Graceful Shutdown, Reverse Proxy (`trust proxy`), & Correlation ID Logging'] }],
    extraModules: WEBDEV_STACK_PATCHES.expressjs.extraModules
  },
  'rest-apis': {
    en: {
      title: 'REST APIs',
      chichewaTitle: 'REST APIs: Resource Modeling, Idempotency, Pagination & OpenAPI',
      tagline: 'Design clean, versioned HTTP APIs built to scale across mobile, web, and partner integrations.',
      description: 'Master HTTP semantics, idempotent PUT/DELETE & Idempotency-Key headers, cursor pagination, RFC 9457 Problem Details errors, ETag caching, and OpenAPI specs.',
      objectives: ['Design predictable RESTful endpoints, status codes, and error contracts.', 'Implement cursor-based pagination, rate-limit headers, and idempotent payment webhooks.']
    },
    expertPillars: [{ pillarNy: '1. Production API Contracts, Idempotency & Caching', pillarEn: '1. Production API Contracts, Idempotency & Caching', topicsNy: ['HTTP Methods & Idempotency (`Idempotency-Key` pa Airtel Money/Bank callbacks)', 'Cursor-based Pagination (`?cursor=...&limit=25`) vs Offset slowdowns', 'ETag / `Cache-Control`, RFC 9457 error shapes, & OpenAPI 3.1 contracts'], topicsEn: ['Resource Modeling, Strict HTTP Semantics, and Payment `Idempotency-Key` Enforcement', 'Keyset / Cursor Pagination Scaling vs Offset Bottlenecks', 'HTTP Caching (`ETag`, `Cache-Control`), RFC 9457 Problem Details, and OpenAPI Specs'] }],
    extraModules: WEBDEV_STACK_PATCHES['rest-apis'].extraModules
  },
  'full-stack-web-development': {
    en: {
      title: 'Full-Stack Web Development',
      chichewaTitle: 'Full-Stack Engineering: End-to-End Architecture, Auth, CI/CD & Cloud Deployment',
      tagline: 'Connect React frontends, Node/Express APIs, PostgreSQL databases, and automated CI/CD pipelines.',
      description: 'Master full-stack systems design: HTTP-only cookie JWT/session auth, RBAC, database migrations, Redis caching, Docker containers, CI/CD pipelines, and observability.',
      objectives: ['Architect secure end-to-end authentication, RBAC, and transactional backends.', 'Deploy zero-downtime containerized apps with CI checks and backups.']
    },
    expertPillars: [{ pillarNy: '1. End-to-End System Design, Auth & DevOps', pillarEn: '1. End-to-End System Design, Auth & DevOps', topicsNy: ['`HttpOnly` Secure Cookies, CSRF defense, OAuth 2.0 PKCE, ndi Role-Based Access Control', 'Schema Migrations, Redis Read-Through Caching, ndi Background Job Queues', 'Docker multi-stage builds, GitHub Actions CI/CD, Error Telemetry, & CDN edge caching'], topicsEn: ['Secure Session / `HttpOnly` Auth, OAuth 2.0 + PKCE, and Granular RBAC', 'Zero-Downtime Database Migrations, Redis Caching, and Idempotent Job Queues', 'Multi-Stage Dockerfiles, CI/CD Automated Gates, Structured Observability, and CDN Edge Rules'] }],
    extraModules: WEBDEV_STACK_PATCHES['full-stack-web-development'].extraModules
  }
}
