import { createLesson } from './curriculumSchema.js'

const L = createLesson

// ==================== REACT REFERRED ADDITIONS (react.dev) ====================
export const REACT_THINKING_LIFTING_STATE = L({
  slug: 'react-thinking-in-react-and-lifting-state',
  title: 'Thinking in React: Single Source of Truth, Derived State & Controlled Forms',
  titleEn: 'Thinking in React: Single Source of Truth, Derived State & Controlled Forms',
  level: 'Beginner',
  duration: '26 min',
  sandboxType: 'react',
  introduction:
    'Mu React Official Docs (`react.dev`), phunziro loyamba la akadaulo ndi **Thinking in React**: kupeza state yochepa kwambiri, kupewa kusunga zinthu zomwe mungathe kuwerengera kuchokera ku state ilipo kale (**derived state**), ndi **lifting state up** kuti components ziwiri zigawane deta imodzi.',
  introEn:
    'Internalize Meta’s official "Thinking in React" architecture from react.dev: minimal non-redundant state, computing derived totals directly during render instead of syncing via `useEffect`, lifting shared state cleanly, and controlled inputs.',
  objectives: [
    'Kusiyanitsa state yeniyeni ndi **derived values** (monga `totalMwk`).',
    'Kukweza state mmwamba (Lifting State Up) pamene sibling components ziwiri zifuna deta imodzi.',
    'Kupanga controlled forms okhala ndi `value` + `onChange`.'
  ],
  objectivesEn: [
    'Eliminate redundant mirrored state by calculating derived totals during render.',
    'Lift shared filter/selection state cleanly to the closest common parent component.',
    'Build clean single-source-of-truth controlled inputs and lists.'
  ],
  prerequisites: ['React Components & useState'],
  explanationSections: [
    {
      heading: 'Compute Derived Values During Render — Skip Redundant `useEffect`!',
      headingEn: 'Single Source of Truth: Derived State vs Redundant State',
      body: 'Ngati muli ndi `items` mu `useState`, MUSAPANGE state ina ya `totalPrice` ndikuyisintha mkati mwa `useEffect`! Mungowonjezera `const total = items.reduce(...)` mwachindunji mu render—imakhala yolondola nthawi zonse popanda extra render cycles.',
      bodyEn:
        'A classic anti-pattern is storing `total` or `filteredList` in separate `useState` and syncing it inside `useEffect`. Whenever a value can be derived from existing props or state during render, compute it inline!'
    }
  ],
  terminology: [
    { term: 'Derived Value', english: 'Computed Render Value', chichewa: 'Mtengo womwe umawerengeredwa mwachindunji kuchokera ku state/props popanda `useState` yachiwiri.' },
    { term: 'Lifting State Up', english: 'Shared Ancestor State', chichewa: 'Kusunga state mu parent component kuti ana awiri agawane kudzera pa props.' }
  ],
  syntaxNotes: 'const totalMwk = items.reduce((s, x) => s + x.price, 0);',
  syntaxNotesEn: 'Ask: "Can I compute this from existing state or props?" If yes, it should NOT be state.',
  codeExample: `function TuitionStore() {
  const [count, setCount] = React.useState(2);
  const pricePerCourse = 15000;
  const total = count * pricePerCourse;

  return (
    <div style={{ padding: 14 }}>
      <h3>Courses Selected: <span>{count}</span></h3>
      <p>Derived Total: MWK {total}</p>
      <button onClick={() => setCount(count + 1)}>
        Onjezani Course (+1)
      </button>
    </div>
  );
}`,
  lineByLine: [
    { line: 'const total = count * pricePerCourse;', meaning: 'Derived value yowerengeredwa nthawi yomweyo popanda `useState` kapena `useEffect`.', meaningEn: 'Derived state computed directly in render from minimal `count` state.' }
  ],
  expectedOutput: 'Interactive React counter displaying minimal state (`count`) and derived MWK tuition total.',
  practicalDemo: {
    scenarioTitle: 'Live Search Filter Concept',
    scenarioTitleEn: 'Controlled Search Input Filtering List Instantly',
    steps: ['Lembani mzinda kuti list ifufuzidwe nthawi yomweyo.'],
    stepsEn: ['Type a city name to see live derived filtering without mirrored arrays.'],
    code: `<div><input id="q" placeholder="Fufuzani mzinda..." oninput="const v=this.value.toLowerCase();document.getElementById('out').textContent=['Lilongwe','Blantyre','Mzuzu','Zomba'].filter(c=>c.toLowerCase().includes(v)).join(', ')"/><p id="out" style="font-weight:700;margin-top:8px;">Lilongwe, Blantyre, Mzuzu, Zomba</p></div>`
  },
  commonMistakes: ['Kupanga state yofanana ndi props (`useState(props.name)`), yomwe siisintha pamene parent asintha `props.name`.'],
  commonMistakesEn: ['Mirroring props into initial `useState(props.value)` so parent updates are ignored silently.'],
  troubleshooting: [
    {
      symptom: 'Child component ignores updated props after initial mount',
      symptomEn: 'Stale prop copied into child state',
      cause: '`useState(props.initial)` runs only on first mount.',
      causeEn: 'Child copied prop into separate local state instead of reading prop directly.',
      fix: 'Werengani prop mwachindunji kapena perekani `key={id}` kuti ikhale resettable.',
      fixEn: 'Use prop directly as single source of truth (or reset intentionally with `key={itemId}`).'
    }
  ],
  exercises: [
    {
      prompt: 'Sinthani `pricePerCourse` kukhala `20000` mu `TuitionStore`.',
      promptEn: 'Update `pricePerCourse` to `20000`.',
      solution: `const pricePerCourse = 20000;`
    }
  ],
  quiz: [
    {
      question: 'Ngati muli ndi `items` array mu `useState`, kodi muyenera kulemba bwanji `totalCount`?',
      questionEn: 'When `items` is already in React state, how should `itemCount` be computed?',
      options: ['useState ndi useEffect zosinthira total', 'Derived constant: `const itemCount = items.length;` mkati mwa render', 'Global variable'],
      optionsEn: ['Separate useState + useEffect', 'Derived constant `const itemCount = items.length;` during render', 'Window global'],
      correctIndex: 1,
      explanation: 'Computing derived counts directly during render prevents state synchronization bugs and extra renders.',
      explanationEn: 'Never store values in state that can be computed cleanly from existing state.'
    }
  ],
  assessment: {
    title: 'React State Audit',
    titleEn: 'Single Source of Truth',
    prompt: 'Fotokozani kusiyana kwa "Lifting State Up" ndi "Prop Mirroring Anti-Pattern".',
    promptEn: 'Contrast Lifting State Up against copying props into redundant state.',
    passingCriteria: ['Shared ancestor owns state; children read props and emit callbacks'],
    passingCriteriaEn: ['Single authoritative state owner in parent']
  },
  furtherReading: ['React Docs: Thinking in React & Choosing State Structure'],
  references: [
    { label: 'React Docs: Thinking in React', url: 'https://react.dev/learn/thinking-in-react', type: 'Technical Reference (CC BY 4.0)' },
    { label: 'React Docs: You Might Not Need an Effect', url: 'https://react.dev/learn/you-might-not-need-an-effect', type: 'Technical Reference (CC BY 4.0)' }
  ]
})

export const REACT_ERROR_BOUNDARIES_LAZY = L({
  slug: 'react-error-boundaries-portals-and-code-splitting',
  title: 'Production React: Error Boundaries, React.lazy Code Splitting & Portals',
  titleEn: 'Production React: Error Boundaries, React.lazy Code Splitting & Portals',
  level: 'Professional',
  duration: '28 min',
  sandboxType: 'react',
  introduction:
    'Pa app yayikulu, simufuna ophunzira a 3G alandire 5MB bundle imodzi kapena screen yoyera ngati gawo limodzi lalikwinyika! Phunzirani **`React.lazy` + `<Suspense>`** code splitting, **Error Boundaries**, ndi **Portals**.',
  introEn:
    'Scale React cleanly to production per react.dev: route-level `React.lazy()` + `<Suspense>` bundle splitting, class Error Boundaries isolating render crashes, and `createPortal` escaping overflow-hidden containers.',
  objectives: [
    'Kupewa "White Screen of Death" pogwiritsa ntchito Error Boundaries.',
    'Kuchedwetsa loading ya heavy charts/pages pogwiritsa ntchito `React.lazy` + `<Suspense fallback={...}>`.',
    'Kugwiritsa ntchito `createPortal(ui, document.body)` pa modals zomwe zili mkati mwa `overflow: hidden`.'
  ],
  objectivesEn: [
    'Isolate runtime render errors cleanly using React Error Boundaries.',
    'Shrink initial JS payloads dramatically with route-level `React.lazy()` + `<Suspense>`.',
    'Escape `overflow: hidden` clipping for tooltips and modals using `createPortal`.'
  ],
  prerequisites: ['React Performance & Hooks'],
  explanationSections: [
    {
      heading: 'Route Code Splitting (`React.lazy`) & Error Isolation',
      headingEn: 'Lazy Bundle Splitting & Fallback Error Boundaries',
      body: 'Mukalemba `const Chart = React.lazy(() => import("./Chart"));`, bundle ya Chart siimatumizidwa mpaka munthu atadina tsambalo. Ndipo ngati network yaduka panthawi yotenga chunk, Error Boundary imawonetsa "Yesaninso (Retry)" m’malo mosokoneza tsamba lonse!',
      bodyEn:
        'Dynamic `import()` inside `React.lazy()` splits heavy routes into separate JS chunks downloaded only when visited. Wrap `<Suspense>` inside an Error Boundary so mobile network drops surface a clean Retry button instead of a blank screen.'
    }
  ],
  terminology: [
    { term: 'Error Boundary', english: 'React Render Fault Container', chichewa: 'Component yapadera yokhala ndi `getDerivedStateFromError` yomwe imagwira errors za ana popanda kupha app yonse.' }
  ],
  syntaxNotes: 'const Page = lazy(() => import("./Page")); <ErrorBoundary><Suspense fallback={<Loader/>}><Page/></Suspense></ErrorBoundary>',
  syntaxNotesEn: 'Error Boundaries catch render/lifecycle errors, NOT async event handlers—use `try/catch` inside handlers.',
  codeExample: `function SuspenseShellDemo() {
  const [loaded, setLoaded] = React.useState(0);
  return (
    <div style={{ padding: 14 }}>
      <h3>Lazy Route Chunks Loaded: <span>{loaded}</span></h3>
      <button onClick={() => setLoaded(loaded + 1)}>
        Load Next Lazy Module
      </button>
    </div>
  );
}`,
  lineByLine: [
    { line: 'React.useState(0)', meaning: 'Ikufotokoza dynamic chunk loading counter mu React component.', meaningEn: 'Tracks dynamic module load interaction cleanly.' }
  ],
  expectedOutput: 'Interactive component simulating lazy route module loading.',
  practicalDemo: {
    scenarioTitle: 'Error Boundary State Simulation',
    scenarioTitleEn: 'Resilient Fallback vs Unhandled Crash',
    steps: ['Dinani batani loona Error Boundary fallback message.'],
    stepsEn: ['Toggle fault state to observe contained fallback recovery UI.'],
    code: `<div style="font-family:sans-serif;padding:10px;border:1px solid #cbd5e1;border-radius:8px;"><button onclick="this.nextElementSibling.textContent='Error Boundary Caught Fault! App Navbar stays alive.'">Trigger Child Fault</button><p style="margin:8px 0 0;font-weight:700;color:#0d6efd;">Status: Healthy</p></div>`
  },
  commonMistakes: ['Kuganiza kuti Error Boundary imagwira `onClick` async `fetch()` errors — imangogwira render/lifecycle errors zokha!'],
  commonMistakesEn: ['Expecting Error Boundaries to catch errors thrown inside `onClick` async handlers (use `try/catch` there).'],
  troubleshooting: [
    {
      symptom: 'Modal tooltip cut off halfway inside table card',
      symptomEn: 'Overlay clipped inside parent border',
      cause: 'Parent element has `overflow: hidden` and clips child modal.',
      causeEn: 'Overflow-clipping container traps child positioning.',
      fix: 'Perekani overlay ku `document.body` pogwiritsa ntchito `ReactDOM.createPortal()`.',
      fixEn: 'Render overlay into `document.body` with `createPortal`.'
    }
  ],
  exercises: [
    {
      prompt: 'Lembani JSX tag yokhala ndi `<Suspense fallback={<p>Kukonzekera...</p>}>`.',
      promptEn: 'Write a `<Suspense>` wrapper with a Chichewa loading fallback.',
      solution: `<Suspense fallback={<p>Kukonzekera...</p>}><HeavyView /></Suspense>`
    }
  ],
  quiz: [
    {
      question: 'Nchifukwa chiyani `React.lazy()` + `<Suspense>` ndizofunika kwambiri pa mobile connections ku Malawi?',
      questionEn: 'Why do `React.lazy()` and `<Suspense>` matter most on mobile connections?',
      options: ['Zimachotsa HTML', 'Zimachepetsa initial JavaScript bundle size kuti tsamba loyamba liyambike msanga', 'Zimasintha MySQL'],
      optionsEn: ['Removes HTML', 'Shrinks initial JS bundle payload so landing pages load faster', 'Modifies MySQL'],
      correctIndex: 1,
      explanation: 'Code splitting defers non-essential route chunks until actually visited.',
      explanationEn: 'Smaller initial bundles improve Time-to-Interactive on 3G/4G networks.'
    }
  ],
  assessment: {
    title: 'Production React Check',
    titleEn: 'Resilience & Bundle Audit',
    prompt: 'Fotokozani pamene Error Boundary imagwira ntchito vs pamene `try/catch` imafunika.',
    promptEn: 'Explain what errors Error Boundaries catch vs what requires explicit `try/catch`.',
    passingCriteria: ['Render/lifecycle tree errors vs async event handler rejections'],
    passingCriteriaEn: ['Distinguishes synchronous React render tree vs async event handlers']
  },
  furtherReading: ['React Docs: Suspense, lazy & Error Boundaries'],
  references: [
    { label: 'React Docs: <Suspense>', url: 'https://react.dev/reference/react/Suspense', type: 'Technical Reference (CC BY 4.0)' },
    { label: 'React Docs: Error Boundaries', url: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary', type: 'Technical Reference (CC BY 4.0)' }
  ]
})

// ==================== VUE 3 REFERRED ADDITIONS (vuejs.org) ====================
export const VUE_SLOTS_WATCHERS_CUSTOM_VMODEL = L({
  slug: 'vue3-slots-watchers-and-defineModel',
  title: 'Vue 3 Component Mastery: Named/Scoped Slots, watchEffect & defineModel()',
  titleEn: 'Vue 3 Component Mastery: Named/Scoped Slots, watchEffect & defineModel()',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'html',
  introduction:
    'Kuchokera ku Vue.js Official Guide: kupanga UI components zosinthika kumadalira **Slots** (`<slot name="header">`), **Watchers** (`watch` vs `watchEffect`) pa side effects, ndi **Vue 3.4 `defineModel()`** ya clean custom inputs.',
  introEn:
    'Master Vue 3 component composition from vuejs.org: Default, Named, and Scoped `<slot>` APIs, `watch()` vs `watchEffect()` side-effect cleanup (`onWatcherCleanup`), and modern `defineModel()` two-way custom components.',
  objectives: [
    'Kumvetsa Named Slots (`#header`) ndi Scoped Slots (`#item="{ row }"`).',
    'Kusiyanitsa `computed` (pure derived values) ndi `watch` (async side effects).',
    'Kupewa infinite loops pogwiritsa ntchito `watch` cleanup.'
  ],
  objectivesEn: [
    'Build customizable layout shells with Named and Scoped `<slot>`s.',
    'Choose `computed()` over `watch()` for derived data and reserve `watch()` for async I/O.',
    'Bind parent-child custom inputs effortlessly with `defineModel()`.'
  ],
  prerequisites: ['Vue 3 Templates & ref/computed'],
  explanationSections: [
    {
      heading: '`computed()` vs `watch()` — Choosing the Right Primitive',
      headingEn: 'Slots Flexibility & Computed vs Watchers',
      body: 'Mukafuna mtengo wowerengeredwa kuchokera ku reactive state, nthawi zonse gwiritsani ntchito `computed()`. Gwiritsani ntchito `watch(source, async (newVal, oldVal) => ...)` pokhapokha mukafuna kutumiza API request kapena kusunga `localStorage`.',
      bodyEn:
        'Use `computed()` for pure synchronous derived values (cached automatically). Reserve `watch()` / `watchEffect()` strictly for side effects triggered by reactive mutations.'
    }
  ],
  terminology: [
    { term: 'Scoped Slot', english: 'Child-to-Parent Slot Data', chichewa: 'Slot yomwe imalola child component kupereka data kwa parent template kuti parent aikongoletsa.' }
  ],
  syntaxNotes: '<template #header>...</template> | watch(query, (val, _, onCleanup) => { ... })',
  syntaxNotesEn: 'Always register `onCleanup(() => controller.abort())` inside async search watchers to stop stale race conditions.',
  codeExample: `<div style="font-family:sans-serif;border:1px solid #cbd5e1;border-radius:10px;padding:14px;">
  <h3 style="margin-top:0;color:#059669;">Vue 3 Slots &amp; Watchers Blueprint</h3>
  <p><code>&lt;ModalCard&gt;&lt;template #header&gt;Fee Receipt&lt;/template&gt;...&lt;/ModalCard&gt;</code></p>
  <button onclick="document.getElementById('vueSlotLog').textContent='Watcher fired -> saved draft cleanly (with AbortController)'" style="background:#059669;color:#fff;border:none;padding:8px 12px;border-radius:6px;cursor:pointer;">Simulate Watcher Trigger</button>
  <p id="vueSlotLog" style="margin:8px 0 0;font-weight:700;color:#0f172a;"></p>
</div>`,
  lineByLine: [
    { line: '#header', meaning: 'Chidule cha `v-slot:header` cholowetsa template mu named slot.', meaningEn: 'Shorthand syntax passing content into the named `header` slot.' }
  ],
  expectedOutput: 'Interactive Vue 3 Named Slot & Watcher demonstration block.',
  practicalDemo: {
    scenarioTitle: 'Aborting Stale Search Watchers',
    scenarioTitleEn: 'Safe Async Debounce & Abort Concept',
    steps: ['Onani chifukwa chomwe watcher imafunikira `AbortController`.'],
    stepsEn: ['Prevent older slow API responses from overwriting newer search hits.'],
    code: `<p style="font-family:monospace;background:#f8fafc;padding:10px;border:1px solid #cbd5e1;border-radius:6px;">watch(search, (q, prev, onCleanup) =&gt; { const ctrl = new AbortController(); onCleanup(() =&gt; ctrl.abort()); fetch(...); });</p>`
  },
  commonMistakes: ['Kugwiritsa ntchito `watch` kupanga value yomwe ingathe kuwerengeredwa ndi `computed()`.'],
  commonMistakesEn: ['Rewriting simple derived values via `watch` + extra `ref` instead of `computed()`.'],
  troubleshooting: [
    {
      symptom: 'Outdated search response overwrites newer results in Vue',
      symptomEn: 'Race condition during fast typing',
      cause: 'Previous fetch resolved slower than the newest fetch.',
      causeEn: 'No cancellation hook inside `watch()`.',
      fix: 'Gwiritsani ntchito `onCleanup(() => controller.abort())` mkati mwa `watch`.',
      fixEn: 'Cancel previous requests inside Vue’s `onCleanup` callback.'
    }
  ],
  exercises: [
    {
      prompt: 'Lembani shorthand slot directive ya `<template v-slot:footer>`.',
      promptEn: 'Convert `<template v-slot:footer>` to Vue shorthand.',
      solution: `<template #footer>...</template>`
    }
  ],
  quiz: [
    {
      question: 'Ndi chida chiti cha Vue 3 choyenera kuphatikiza `firstName` ndi `lastName` kukhala `fullName`?',
      questionEn: 'Which Vue 3 primitive best derives `fullName` from `firstName` and `lastName`?',
      options: ['watchEffect()', 'computed()', 'onUnmounted()'],
      optionsEn: ['watchEffect()', 'computed()', 'onUnmounted()'],
      correctIndex: 1,
      explanation: '`computed()` declaratively tracks dependencies and memoizes pure derived values.',
      explanationEn: 'Use `computed()` for pure derived state and `watch()` strictly for side effects.'
    }
  ],
  assessment: {
    title: 'Vue Composition Audit',
    titleEn: 'Slots & Watchers Readiness',
    prompt: 'Fotokozani ntchito ya `onCleanup` mkati mwa `watch()`.',
    promptEn: 'Explain how `onCleanup` inside Vue `watch()` stops async race conditions.',
    passingCriteria: ['Aborts superseded timers/HTTP requests before next run'],
    passingCriteriaEn: ['Cancels prior pending effect cleanly']
  },
  furtherReading: ['Vue.js Official Guide: Slots & Watchers'],
  references: [
    { label: 'Vue.js Guide: Slots', url: 'https://vuejs.org/guide/components/slots.html', type: 'Technical Reference (MIT)' },
    { label: 'Vue.js Guide: Watchers', url: 'https://vuejs.org/guide/essentials/watchers.html', type: 'Technical Reference (MIT)' }
  ]
})

export const VUE_TESTING_PINIA_HYDRATION = L({
  slug: 'vue3-pinia-router-guards-and-testing',
  title: 'Vue 3 App Scale: Pinia Stores, Vue Router Navigation Guards & Vitest Testing',
  titleEn: 'Vue 3 App Scale: Pinia Stores, Vue Router Navigation Guards & Vitest Testing',
  level: 'Professional',
  duration: '26 min',
  sandboxType: 'html',
  introduction:
    'Kuti mumange mawebusayiti akuluakulu mu Vue 3 (`vuejs.org`), mumagwiritsa ntchito **Pinia** kusunga shared auth/cart stores ndi `storeToRefs()`, **Vue Router** `beforeEach` guards kuteteza admin routes, ndi **Vitest** poyesa components mwachangu.',
  introEn:
    'Architect full Vue 3 apps cleanly per official Vue ecosystem docs: Pinia Setup Stores (`storeToRefs` preserving reactivity), Vue Router `beforeEach` auth guards, and Vitest component unit tests.',
  objectives: [
    'Kumvetsa chifukwa chomwe `const { user } = useAuthStore()` imataya reactivity popanda `storeToRefs()`.',
    'Kukonza route-level lazy loading ndi `beforeEach` authentication checks.',
    'Kupanga isolated Vitest mount tests pa components.'
  ],
  objectivesEn: [
    'Use `storeToRefs(store)` when destructuring reactive Pinia state without breaking updates.',
    'Enforce route protection and chunk splitting in Vue Router.',
    'Test interactive Vue components cleanly with Vitest & Vue Test Utils.'
  ],
  prerequisites: ['Vue 3 Slots & Reactivity'],
  explanationSections: [
    {
      heading: 'The `storeToRefs()` Rule in Pinia',
      headingEn: 'Destructuring Pinia Stores Safely with storeToRefs()',
      body: 'Ngati mutalemba `const { count } = useCartStore();`, `count` imasanduka static value ndipo siisintha! Koma `const { count } = storeToRefs(useCartStore());` imasunga `Ref` yolumikizidwa. Actions okha (`addItem`) amadutsa mwachindunji.',
      bodyEn:
        'Plain destructuring on Pinia stores breaks reactivity. Wrap state/getters in `storeToRefs(store)` while destructuring actions directly.'
    }
  ],
  terminology: [
    { term: 'storeToRefs()', english: 'Pinia Reactivity Preserver', chichewa: 'Helper ya Pinia yomwe imasunga reactive connections mukamachotsa state variables kuchokera mu store.' }
  ],
  syntaxNotes: 'const store = useCartStore(); const { totalMwk } = storeToRefs(store); const { checkout } = store;',
  syntaxNotesEn: 'For SSR (Nuxt), keep shared stores inside request-scoped factories rather than module-level singletons.',
  codeExample: `<div style="font-family:sans-serif;border:1px solid #cbd5e1;border-radius:10px;padding:14px;">
  <h3 style="margin-top:0;color:#059669;">Pinia Store + Router Guard Flow</h3>
  <p><code>beforeEach((to) =&gt; to.meta.requiresAuth &amp;&amp; !auth.isLoggedIn ? "/login" : true)</code></p>
  <button onclick="document.getElementById('piniaOut').textContent='Redirected unauthenticated request -> /login'" style="background:#091e47;color:#fff;border:none;padding:8px 12px;border-radius:6px;cursor:pointer;">Test Route Guard</button>
  <p id="piniaOut" style="margin:8px 0 0;font-weight:700;color:#ff6b00;"></p>
</div>`,
  lineByLine: [
    { line: 'to.meta.requiresAuth', meaning: 'Route metadata yosonyeza kuti tsamba likufuna login.', meaningEn: 'Declarative route guard flag checked before entering component.' }
  ],
  expectedOutput: 'Interactive demonstration of Vue Router `beforeEach` auth redirect logic.',
  practicalDemo: {
    scenarioTitle: 'Pinia Destructuring Comparison',
    scenarioTitleEn: 'Safe storeToRefs vs Broken Destructure',
    steps: ['Onani kusiyana kwa `storeToRefs` ndi static destructuring.'],
    stepsEn: ['Compare reactive `storeToRefs` destructuring syntax cleanly.'],
    code: `<p style="font-family:monospace;background:#f8fafc;padding:10px;border:1px solid #cbd5e1;border-radius:6px;">// WRONG: const { count } = useStore()<br>// RIGHT: const { count } = storeToRefs(useStore())</p>`
  },
  commonMistakes: ['Destructuring Pinia state popanda `storeToRefs()` zomwe zimayimitsa UI updates!'],
  commonMistakesEn: ['Destructuring Pinia reactive getters/state directly without `storeToRefs()`.'],
  troubleshooting: [
    {
      symptom: 'Vue UI stops updating when Pinia state changes',
      symptomEn: 'UI stuck displaying initial Pinia state',
      cause: 'State property destructured directly without `storeToRefs()`.',
      causeEn: 'Lost reactive proxy link upon destructuring.',
      fix: 'Mangani destructured state/getters mkati mwa `storeToRefs(store)`.',
      fixEn: 'Use `storeToRefs(store)` for state and getters.'
    }
  ],
  exercises: [
    {
      prompt: 'Lembani mzere wa `storeToRefs` wotenga `items` kuchokera ku `cartStore`.',
      promptEn: 'Destructure `items` cleanly from `cartStore` via `storeToRefs`.',
      solution: `const { items } = storeToRefs(cartStore);`
    }
  ],
  quiz: [
    {
      question: 'Ndi function iti ya Pinia yomwe imasunga reactivity mukatenga state variables mu destructuring?',
      questionEn: 'Which Pinia utility preserves reactivity when destructuring state properties from a store?',
      options: ['defineProps()', 'storeToRefs()', 'nextTick()'],
      optionsEn: ['defineProps()', 'storeToRefs()', 'nextTick()'],
      correctIndex: 1,
      explanation: '`storeToRefs()` creates ref wrappers for every reactive state and getter property.',
      explanationEn: 'Without `storeToRefs()`, destructured primitives freeze at initial values.'
    }
  ],
  assessment: {
    title: 'Vue Scale Audit',
    titleEn: 'Pinia & Router Guard Check',
    prompt: 'Fotokozani kusiyana kwa `storeToRefs()` pa state vs actions mu Pinia.',
    promptEn: 'Explain why state uses `storeToRefs()` while actions can be destructured directly.',
    passingCriteria: ['Reactive proxies vs plain action functions'],
    passingCriteriaEn: ['State refs require proxy preservation; methods do not']
  },
  furtherReading: ['Pinia Official Docs & Vue Router Navigation Guards'],
  references: [
    { label: 'Vue.js Guide: State Management (Pinia)', url: 'https://vuejs.org/guide/scaling-up/state-management.html', type: 'Technical Reference (MIT)' },
    { label: 'Vue.js Guide: Testing', url: 'https://vuejs.org/guide/scaling-up/testing.html', type: 'Technical Reference (MIT)' }
  ]
})

// ==================== ANGULAR REFERRED ADDITIONS (angular.dev) ====================
export const ANGULAR_TEMPLATES_PIPES_SIGNALS = L({
  slug: 'angular-modern-control-flow-pipes-and-signals',
  title: 'Modern Angular (v17+): @if/@for Control Flow, Pure Pipes & Signal Inputs',
  titleEn: 'Modern Angular (v17+): @if/@for Control Flow, Pure Pipes & Signal Inputs',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'typescript',
  introduction:
    'Angular 17–19 (`angular.dev`) yabweretsa **`@if` ndi `@for (item of items; track item.id)`**, **Pure Pipes**, ndi **Signals (`signal`, `computed`, `input()`)**.',
  introEn:
    'Learn modern Angular per angular.dev: built-in `@if`/`@for` template control flow requiring mandatory `track` keys, cacheable Pure Pipes, and fine-grained Signals (`signal()`, `computed()`, `input.required<T>()`).',
  objectives: [
    'Kugwiritsa ntchito `@for (row of rows; track row.id)` popewa DOM destruction.',
    'Kumvetsa chifukwa chomwe Pure Pipes zimaposa kuyitana heavy methods mkati mwa template `{{ calc() }}`.',
    'Kugwiritsa ntchito `computed(() => ...)` mu Signal-based components.'
  ],
  objectivesEn: [
    'Use built-in `@for` with stable unique `track item.id` identifiers.',
    'Prefer Pure Pipes or `computed()` signals over uncached component method calls in templates.',
    'Author strongly typed standalone components with `input.required<T>()`.'
  ],
  prerequisites: ['Angular Components & TypeScript'],
  explanationSections: [
    {
      heading: 'Why `@for ... track item.id` & Pure Pipes Beat Template Methods',
      headingEn: 'Performance: Track Keys, Pure Pipes & Signals',
      body: 'Kuyitana `{{ computeDiscount(item) }}` mkati mwa HTML template ya Angular kumayendetsanso functionyo pa mouse move iliyonse! Gwiritsani ntchito Pure `@Pipe({ pure: true })` kapena `computed()` Signal yomwe imangowerengeranso pamene inputs zasintha.',
      bodyEn:
        'Calling arbitrary methods inside Angular templates executes them on every change-detection cycle. Pure Pipes (`pure: true`) and `computed()` Signals memoize outputs and only recompute when underlying values mutate.'
    }
  ],
  terminology: [
    { term: 'Signal', english: 'Fine-Grained Reactive Value', chichewa: 'Wrapper ya value mu Angular yomwe imadziwitsa templates ndendende pamene value yake yasintha.' }
  ],
  syntaxNotes: '@for (course of courses(); track course.slug) { ... } | const total = computed(() => qty() * price());',
  syntaxNotesEn: 'Never track `@for` loops by `$index` when items reorder, filter, or delete—always track by unique ID.',
  codeExample: `class SignalCounterMock {
  private _qty: number;
  private _price: number;
  constructor(qty: number, price: number) {
    this._qty = qty;
    this._price = price;
  }
  get total(): number {
    return this._qty * this._price;
  }
}

const cart = new SignalCounterMock(3, 18000);
console.log("Computed Signal Total MWK:", cart.total);`,
  lineByLine: [
    { line: 'get total(): number', meaning: 'Ikufanizira `computed(() => qty() * price())` yowerengera mtengo.', meaningEn: 'Mirrors memoized Angular `computed()` derived signal.' }
  ],
  expectedOutput: `Computed Signal Total MWK: 54000`,
  practicalDemo: {
    scenarioTitle: 'Pure Formatter Logic Check',
    scenarioTitleEn: 'Type-Safe Pure Pipe Formatter',
    steps: ['Pangani pure MWK formatter function.'],
    stepsEn: ['Verify deterministic pure pipe formatting logic.'],
    code: `function formatMwkPipe(val: number): string {
  return "MWK " + Math.round(val).toLocaleString("en-US");
}
console.log(formatMwkPipe(145000));`
  },
  commonMistakes: ['Kugwiritsa ntchito `track $index` pa dynamic list yomwe anthu akuchotsa kapena kukonza items.'],
  commonMistakesEn: ['Tracking dynamic `@for` lists by `$index` instead of stable `item.id`.'],
  troubleshooting: [
    {
      symptom: 'NG0956: Track expression caused wasted DOM recreation',
      symptomEn: 'Angular warns about poor @for track identity',
      cause: 'Tracked by `$index` during array replacement.',
      causeEn: 'Replacing immutable array invalidated index tracking.',
      fix: 'Sinthani kukhala `track item.id`.',
      fixEn: 'Always specify `track item.id` (or unique slug).'
    }
  ],
  exercises: [
    {
      prompt: 'Yesani `new SignalCounterMock(5, 18000)` ndi kusindikiza `.total`.',
      promptEn: 'Print `.total` for 5 items at 18,000 MWK.',
      solution: `console.log(new SignalCounterMock(5, 18000).total);`
    }
  ],
  quiz: [
    {
      question: 'Nchifukwa chiyani `@for` mu Angular 17+ imafuna `track` nthawi zonse?',
      questionEn: 'Why does Angular `@for` require an explicit `track` expression?',
      options: ['Kuonjezera CSS', 'Kuti Angular izigwiritsanso DOM nodes zomwe zinalipo m’malo mowaononga ndi kuwapanga atsopano', 'Kuchotsa TypeScript'],
      optionsEn: ['Adds CSS', 'Reuses existing DOM elements accurately instead of tearing down and rebuilding rows', 'Drops TypeScript'],
      correctIndex: 1,
      explanation: 'Tracking unique IDs lets Angular reconcile moves and updates with minimal DOM churn.',
      explanationEn: 'Stable tracking preserves focus, animations, and DOM nodes.'
    }
  ],
  assessment: {
    title: 'Angular Signals Audit',
    titleEn: 'Template Performance Check',
    prompt: 'Fotokozani chifukwa chomwe Pure Pipe kapena `computed()` imaposa template method calls.',
    promptEn: 'Explain why `computed()` signals and Pure Pipes outperform method calls in templates.',
    passingCriteria: ['Memoizes calculations instead of running on every CD cycle'],
    passingCriteriaEn: ['Recomputes strictly on dependency mutation']
  },
  furtherReading: ['Angular Official Docs: Signals & Control Flow'],
  references: [
    { label: 'Angular Docs: Signals', url: 'https://angular.dev/guide/signals', type: 'Technical Reference (CC BY 4.0)' },
    { label: 'Angular Docs: Control Flow', url: 'https://angular.dev/guide/templates/control-flow', type: 'Technical Reference (CC BY 4.0)' }
  ]
})

export const ANGULAR_DEFER_SSR_ZONELESS = L({
  slug: 'angular-deferrable-views-ssr-and-interceptors',
  title: 'Angular Architecture: @defer Lazy Views, Functional HTTP Interceptors & SSR',
  titleEn: 'Angular Architecture: @defer Lazy Views, Functional HTTP Interceptors & SSR',
  level: 'Professional',
  duration: '26 min',
  sandboxType: 'typescript',
  introduction:
    'Kwa mapulogalamu akuluakulu a enterprise mu Angular (`angular.dev`): **`@defer (on viewport)`** imachedwetsa heavy charts mpaka wogwiritsa afike pafupi, **Functional HTTP Interceptors (`HttpInterceptorFn`)** amaika auth tokens pamodzi, ndipo **SSR + Hydration** zimafulumizitsa First Contentful Paint.',
  introEn:
    'Scale Angular cleanly to enterprise production per angular.dev: built-in `@defer (on viewport)` partial bundle loading, Functional HTTP Interceptors (`withInterceptors`), and SSR-safe browser API guards (`afterNextRender`).',
  objectives: [
    'Kumanga `@defer (on viewport)` kuchepetsa initial bundle.',
    'Kupanga `HttpInterceptorFn` yoika Bearer headers ndi 401 refresh handling.',
    'Kupewa `window`/`document` direct access mu SSR pogwiritsa ntchito `afterNextRender`.'
  ],
  objectivesEn: [
    'Split heavy subtrees inline cleanly using `@defer (on viewport)` blocks.',
    'Centralize auth headers and retries with Functional HTTP Interceptors.',
    'Guard browser-only DOM code from SSR crashes via `afterNextRender`.'
  ],
  prerequisites: ['Angular Control Flow & Signals'],
  explanationSections: [
    {
      heading: 'Inline Bundle Splitting with `@defer` & SSR Guards',
      headingEn: 'Deferrable Views & SSR-Safe Browser APIs',
      body: '`@defer (on viewport)` imapanga async JS chunk yokha! Ndipo pa SSR, musakhudze `localStorage` kapena `window` mkati mwa `ngOnInit`—ikani browser code mkati mwa `afterNextRender(() => ...)`.',
      bodyEn:
        '`@defer (on viewport)` moves deferred standalone components out of the main bundle and loads them when scrolled near view. During SSR, guard DOM/Storage access inside `afterNextRender()`.'
    }
  ],
  terminology: [
    { term: '@defer', english: 'Angular Deferrable View', chichewa: 'Block ya Angular template yomwe imachedwetsa loading ya heavy component mpaka trigger (monga `on viewport`).' }
  ],
  syntaxNotes: 'afterNextRender(() => { /* safe browser DOM/canvas init */ });',
  syntaxNotesEn: 'Pair `@defer` with `@placeholder (minimum 200ms)` to prevent jarring layout flicker.',
  codeExample: `type HttpInterceptorResult = { headers: Record<string, string>; url: string };

function authInterceptor(url: string, token: string | null): HttpInterceptorResult {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = "Bearer " + token;
  return { url, headers };
}

console.log(authInterceptor("/api/students", "jwt_malawi_2026"));`,
  lineByLine: [
    { line: 'if (token) headers["Authorization"] = ...', meaning: 'Ikuyerekeza Functional `HttpInterceptorFn` yoika auth header pamapempho onse.', meaningEn: 'Attaches Bearer auth credentials centrally in functional interceptor.' }
  ],
  expectedOutput: `{"url":"/api/students","headers":{"Content-Type":"application/json","Authorization":"Bearer jwt_malawi_2026"}}`,
  practicalDemo: {
    scenarioTitle: 'SSR Platform Guard Helper',
    scenarioTitleEn: 'Safe SSR Browser Check Pattern',
    steps: ['Yang’anani ngati runtime ili browser musanagwiritse ntchito `window`.'],
    stepsEn: ['Check platform capability cleanly before calling DOM APIs.'],
    code: `function runBrowserOnly(isBrowser: boolean): string {
  return isBrowser ? "Mounted Chart safely in Browser" : "Skipped safely during Node SSR";
}
console.log(runBrowserOnly(false));`
  },
  commonMistakes: ['Kugwiritsa ntchito `localStorage.getItem()` mwachindunji mu constructor kapena `ngOnInit` pamene Angular SSR yayatsidwa.'],
  commonMistakesEn: ['Calling `localStorage` or `window` unconditionally inside SSR-rendered components.'],
  troubleshooting: [
    {
      symptom: 'ReferenceError: document is not defined during Angular SSR',
      symptomEn: 'Server render crashes referencing browser globals',
      cause: 'Browser-only DOM API ran on Node.js SSR server.',
      causeEn: 'DOM globals do not exist inside server prerendering.',
      fix: 'Ikani DOM/Storage init mkati mwa `afterNextRender()` kapena `isPlatformBrowser(platformId)`.',
      fixEn: 'Wrap browser-only logic in `afterNextRender()` or `isPlatformBrowser()`.'
    }
  ],
  exercises: [
    {
      prompt: 'Yesani `authInterceptor("/api/fees", null)` kuona output popanda token.',
      promptEn: 'Call `authInterceptor` with `null` token and inspect headers.',
      solution: `console.log(authInterceptor("/api/fees", null));`
    }
  ],
  quiz: [
    {
      question: 'Ndi Angular feature iti yomwe imachedwetsa heavy component JS chunk mpaka wogwiritsa afike pamwamba pake (`on viewport`)?',
      questionEn: 'Which Angular block splits and defers heavy child components until scrolled near the viewport?',
      options: ['@switch', '@defer (on viewport)', 'NgZone'],
      optionsEn: ['@switch', '@defer (on viewport)', 'NgZone'],
      correctIndex: 1,
      explanation: '`@defer (on viewport)` generates an automatic lazy chunk and triggers download on intersection.',
      explanationEn: 'Reduces initial JS bundle size directly inside templates.'
    }
  ],
  assessment: {
    title: 'Angular Enterprise Check',
    titleEn: 'SSR & Interceptor Audit',
    prompt: 'Fotokozani ntchito ya Functional Interceptor vs per-service manual header code.',
    promptEn: 'Explain why `HttpInterceptorFn` centralizes auth & error handling cleanly.',
    passingCriteria: ['Single central cross-cutting pipeline for all HttpClient requests'],
    passingCriteriaEn: ['DRY auth injection and global 401/retry policy']
  },
  furtherReading: ['Angular Official Docs: Deferrable Views & SSR'],
  references: [
    { label: 'Angular Docs: @defer', url: 'https://angular.dev/guide/templates/defer', type: 'Technical Reference (CC BY 4.0)' },
    { label: 'Angular Docs: HTTP Interceptors', url: 'https://angular.dev/guide/http/interceptors', type: 'Technical Reference (CC BY 4.0)' }
  ]
})
