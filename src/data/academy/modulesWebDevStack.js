import { createLesson } from './curriculumSchema.js'
import {
  REACT_THINKING_LIFTING_STATE,
  REACT_ERROR_BOUNDARIES_LAZY,
  VUE_SLOTS_WATCHERS_CUSTOM_VMODEL,
  VUE_TESTING_PINIA_HYDRATION,
  ANGULAR_TEMPLATES_PIPES_SIGNALS,
  ANGULAR_DEFER_SSR_ZONELESS
} from './refWebFrameworksLessons.js'
import {
  NODE_TEST_RUNNER_ASSERT,
  NODE_EVENTEMITTER_TRANSFORM_CLI,
  EXPRESS_STATIC_PARAMS_ROUTERS,
  EXPRESS_FILTERING_UPLOADS_COMPRESSION,
  REST_FILTERING_BULK_GRAPHQL,
  REST_HATEOAS_SECURITY_GATES,
  FULLSTACK_ENV_SECRETS_OBSERVABILITY,
  FULLSTACK_REALTIME_PWA_OFFLINE
} from './refWebBackendLessons.js'

const L = createLesson

// ==================== REACT EXTRA LESSONS ====================
const REACT_JSX_PROPS_FORMS = L({
  slug: 'react-jsx-props-lists-controlled-forms',
  title: 'React Fundamentals: JSX, Props, List Keys, Conditional Rendering & Controlled Forms',
  titleEn: 'React Fundamentals: JSX, Props, List Keys, Conditional Rendering & Controlled Forms',
  level: 'Beginner',
  duration: '28 min',
  sandboxType: 'react',
  introduction: 'Phunzirani maziko enieni a React: momwe JSX imasandulika `React.createElement`, kutumiza data ndi immutable `props`, kusankha `key={item.id}`, ndi Controlled Inputs pogwiritsa ntchito `useState`.',
  introEn: 'Master core React foundations: JSX rules, immutable top-down props, rendering lists with stable `item.id` keys, conditional UI patterns, and controlled form inputs synchronized cleanly with `useState`.',
  objectives: ['Kupanga reusable components zokhala ndi `props`.', 'Kugwiritsa ntchito stable IDs pa `key={...}` m’malo mwa array index.'],
  objectivesEn: ['Pass immutable props cleanly between parent and child components.', 'Build controlled forms with immediate validation feedback.'],
  prerequisites: ['JavaScript ES6+ & HTML'],
  explanationSections: [{ heading: 'Never Use Array Index as Key on Dynamic Lists', headingEn: 'Stable Keys & Controlled Component Data Flow', body: 'Ngati list ikuchotsedwa kapena kusanjidwa (`sort`/`filter`), `key={index}` imasokoneza input values mkati mwa ana! Gwiritsani ntchito unique ID (`key={course.id}`) komanso perekani value + `onChange` pa inputs kuti React ikhale single source of truth.', bodyEn: 'React identifies items across renders by `key`. Dynamic reordering or deletions with `key={index}` corrupt input state and animations—always use stable database/item IDs.' }],
  terminology: [{ term: 'Controlled Input', english: 'React State-Bound Input', chichewa: 'Input element yomwe value yake imayendetsedwa ndi React `useState`.' }],
  syntaxNotes: '<input value={name} onChange={(e) => setName(e.target.value)} />',
  syntaxNotesEn: 'Prefer explicit `item.id` keys and declarative ternary rendering (`cond ? <A/> : <B/>`).',
  codeExample: `<div style="border:1px solid #cbd5e1;border-radius:10px;padding:14px;font-family:sans-serif;">
  <h3 style="margin-top:0;color:#0d6efd;">Controlled Search Filter Pattern</h3>
  <input id="q" placeholder="Sakani course (e.g. React)..." style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
  <ul id="res" style="margin-top:10px;padding-left:18px;"></ul>
  <script>
    const courses = [{id:1,name:"React 19"},{id:2,name:"TypeScript"},{id:3,name:"Python ML"}];
    const render = (val) => {
      const ul = document.getElementById("res");
      ul.innerHTML = "";
      courses.filter(c => c.name.toLowerCase().includes(val.toLowerCase())).forEach(c => {
        const li = document.createElement("li");
        li.textContent = c.name + " (key=" + c.id + ")";
        ul.appendChild(li);
      });
    };
    render("");
    document.getElementById("q").addEventListener("input", e => render(e.target.value));
  </script>
</div>`,
  lineByLine: [{ line: 'courses.filter(...)', meaning: 'Ikufanizira derived filtering panthawi ya render.', meaningEn: 'Computes filtered items dynamically without mirroring filtered results into duplicate state.' }],
  expectedOutput: 'Live controlled search filter updating matching courses immediately on keystroke.',
  practicalDemo: { scenarioTitle: 'Immutable List Update Pattern', scenarioTitleEn: 'Adding & Removing Items Without Mutating State', steps: ['Gwiritsani ntchito `[...prev, newItem]` ndi `prev.filter(...)` m’malo mwa `.push()`.'], stepsEn: ['Verify immutable array state transforms cleanly.'], code: `const prev = [{id:1, title:"HTML"}];\nconst next = [...prev, {id:2, title:"React"}];\nconsole.log("Immutable next:", next);` },
  commonMistakes: ['Kusintha state array mwachindunji (`items.push(x); setItems(items);`) — React siidzaona kusintha chifukwa reference ndi yomweyo!'],
  commonMistakesEn: ['Mutating state in place (`items.push(x); setItems(items)`) which skips re-render due to identical object reference.'],
  troubleshooting: [{ symptom: 'UI never updates after calling setState on array/object', cause: 'Mutated existing array/object reference instead of creating a shallow copy.', fix: 'Return a new reference: `setItems(prev => [...prev, newItem])`.' }],
  exercises: [{ prompt: 'Wonjezerani course ya `{id:4, name:"Node.js"}` ku array `courses` pamwambapa.', solution: `const courses = [{id:1,name:"React 19"},{id:2,name:"TypeScript"},{id:3,name:"Python ML"},{id:4,name:"Node.js"}];` }],
  quiz: [{ question: 'Chifukwa chiyani `items.push(x); setItems(items);` sikuthandiza mu React?', options: ['React siimvetsa push', 'Object reference sinasinthe choncho React imadumpa re-render', 'Ndi syntax error'], correctIndex: 1, explanation: 'React compares state references with `Object.is`; mutating in place preserves the old reference.' }],
  assessment: { title: 'React Basics Audit', prompt: 'Fotokozani kusiyana pakati pa Controlled ndi Uncontrolled inputs.', passingCriteria: ['State-driven value prop vs DOM ref value'] },
  furtherReading: ['React Docs: Describing the UI & Responding to Events'],
  references: [{ label: 'Meta React Docs', url: 'https://react.dev/learn', type: 'Technical Reference' }]
})

const REACT_CONTEXT_ROUTER_ASYNC = L({
  slug: 'react-hooks-reducer-context-router-fetching',
  title: 'React `useReducer`, `useRef`, Custom Hooks, Context Architecture & Abortable Fetching',
  titleEn: 'React `useReducer`, `useRef`, Custom Hooks, Context Architecture & Abortable Fetching',
  level: 'Advanced',
  duration: '30 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani zida zamphamvu za React: `useReducer` pa state zovuta, `useRef` pa DOM/timers popanda re-render, kupanga Custom Hooks (`useDebounce`, `useFetch`), kugawa Context (`AuthContext` vs `ThemeContext`), ndi `AbortController` mu `useEffect`.',
  introEn: 'Master intermediate-to-senior React state & async patterns: `useReducer` for predictable transitions, `useRef` for mutable non-render handles, extracting reusable Custom Hooks, Context splitting, and race-free `AbortController` cleanup.',
  objectives: ['Kulemba reducer functions zoyera za cart/checkout workflows.', 'Kuyimitsa stale fetch requests pogwiritsa ntchito `AbortController`.'],
  objectivesEn: ['Model complex multi-step state cleanly using `useReducer`.', 'Cancel in-flight HTTP requests inside `useEffect` cleanup functions.'],
  prerequisites: ['React Hooks & State'],
  explanationSections: [{ heading: 'Preventing Race Conditions in `useEffect`', headingEn: 'AbortController Cleanup & Context Splitting', body: 'Wophunzira akafufuza `"py"` kenako `"python"`, yankho la `"py"` likhoza kubwera mochedwa ndi kuphimba `"python"`! Nthawi zonse tsekani request yakale ndi `const controller = new AbortController(); return () => controller.abort();` mu `useEffect`. Komanso osayika ma values osinthasintha pa sekondi iliyonse mu Root Context imodzi.', bodyEn: 'Fast typing triggers out-of-order network responses. Always pass `{ signal: controller.signal }` to `fetch()` and abort inside the `useEffect` cleanup function. Also split fast-changing state away from static auth/theme Contexts.' }],
  terminology: [{ term: 'Custom Hook', english: 'Reusable use* Function', chichewa: 'Function yoyambira ndi `use...` yomwe imasonkhanitsa React hooks kuti zigwiritsidwe ntchito paliponse.' }],
  syntaxNotes: 'useEffect(() => { const c = new AbortController(); fetch(url, { signal: c.signal }); return () => c.abort(); }, [url]);',
  syntaxNotesEn: 'Keep reducers pure: never mutate state or trigger API calls inside a `useReducer` function.',
  codeExample: `// Pure React useReducer pattern runnable directly in JS
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return { ...state, items: [...state.items, action.item], totalMwk: state.totalMwk + action.item.price };
    case "CLEAR":
      return { items: [], totalMwk: 0 };
    default:
      return state;
  }
}

let cart = { items: [], totalMwk: 0 };
cart = cartReducer(cart, { type: "ADD", item: { name: "TypeScript Pro", price: 25000 } });
cart = cartReducer(cart, { type: "ADD", item: { name: "Linux Guide", price: 18000 } });
console.log("Cart Summary:", cart);`,
  lineByLine: [{ line: 'return { ...state, totalMwk: ... }', meaning: 'Reducer ikupanga state yatsopano yokha popanda kusintha yakale.', meaningEn: 'Returns a fresh immutable state object cleanly.' }],
  expectedOutput: 'Cart Summary: {"items":[{"name":"TypeScript Pro","price":25000},{"name":"Linux Guide","price":18000}],"totalMwk":43000}',
  practicalDemo: { scenarioTitle: 'AbortController Lifecycle Simulation', scenarioTitleEn: 'Cancelling Stale Fetches Safely', steps: ['Onani momwe `AbortController.abort()` imatsekera obsolete request.'], stepsEn: ['Simulate aborting an in-flight search request cleanly.'], code: `const ac = new AbortController();\nac.signal.addEventListener("abort", () => console.log("Stale fetch cancelled cleanly!"));\nac.abort();` },
  commonMistakes: ['Kukumbukira kusayika `return () => clearInterval(id)` mu `useEffect` (Memory Leak + timer leaks!).'],
  commonMistakesEn: ['Forgetting to return cleanup functions (`clearInterval`, `removeEventListener`, `controller.abort`) from `useEffect`.'],
  troubleshooting: [{ symptom: 'Stale search results overwrite newer typed query', cause: 'Earlier slow `fetch` resolved after newer fast `fetch`.', fix: 'Pass `AbortController.signal` and return `() => ac.abort()` in `useEffect` cleanup.' }],
  exercises: [{ prompt: 'Onjezerani action `"REMOVE_BY_NAME"` mu `cartReducer`.', solution: `case "REMOVE": return { ...state, items: state.items.filter(i => i.name !== action.name) };` }],
  quiz: [{ question: 'Chida chiti chimathetsa race condition pamene `fetch` yakale ibwera pambuyo pa `fetch` yatsopano mu React `useEffect`?', options: ['setTimeout', 'AbortController cleanup function', 'window.location.reload()'], correctIndex: 1, explanation: 'Aborting previous requests in `useEffect` cleanup prevents stale responses from updating state.' }],
  assessment: { title: 'Custom Hook Architecture', prompt: 'Fotokozani lamulo la Context splitting mu ma app akuluakulu.', passingCriteria: ['Separates infrequent auth/theme state from high-frequency state'] },
  furtherReading: ['React Docs: Escape Hatches & Scaling Up with Reducer and Context'],
  references: [{ label: 'Meta React Docs: Synchronizing with Effects', url: 'https://react.dev/learn/synchronizing-with-effects', type: 'Technical Reference' }]
})

// ==================== VUE 3 EXTRA LESSONS ====================
const VUE_DIRECTIVES_REACTIVITY = L({
  slug: 'vue-directives-ref-reactive-computed-watch',
  title: 'Vue 3 Composition API: Directives (`v-if`, `v-for`, `v-model`), `ref`, `reactive`, `computed` & `watch`',
  titleEn: 'Vue 3 Composition API: Directives (`v-if`, `v-for`, `v-model`), `ref`, `reactive`, `computed` & `watch`',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani Proxy-based reactivity system ya Vue 3: `<script setup>`, `v-if` vs `v-show`, `v-for` ndi `:key`, two-way binding `v-model`, `ref()` vs `reactive()`, cached `computed()`, ndi `watchEffect()`.',
  introEn: 'Master Vue 3 reactivity from first principles: `<script setup>` SFC ergonomics, `v-if` vs `v-show`, `v-for :key`, `v-model` modifiers, `ref()` vs `reactive()`, cached `computed()` properties, and `watch` / `watchEffect`.',
  objectives: ['Kusiyanitsa `v-if` (DOM mount/unmount) ndi `v-show` (CSS display toggle).', 'Kumvetsa chifukwa chomwe `computed()` imakhala cached kuposa methods.'],
  objectivesEn: ['Choose `ref()` vs `reactive()` without losing destructured reactivity.', 'Optimize heavy derived lists using cached `computed()` refs.'],
  prerequisites: ['JavaScript ES6+ Basics'],
  explanationSections: [{ heading: 'How Vue 3 Proxy Reactivity Tracks Dependencies', headingEn: 'Vue 3 `ref()` vs `reactive()` & `computed()`', body: 'Vue 3 imagwiritsa ntchito JS `Proxy` kuti idziwe ndendende component yomwe ikuwerenga property. Gwiritsani ntchito `ref()` nthawi zambiri (imagwira pa primitives ndi objects, sinatayike reactivity ikagawidwa!). Gwiritsani ntchito `v-show` pa tabs zomwe zimasintha pafupipafupi ndi `v-if` pa modals kapena auth-gated panels.', bodyEn: 'Prefer `ref()` as your default reactive primitive because `reactive()` loses reactivity when destructured without `toRefs()`. Always prefer `computed()` for derived values rather than template method calls.' }],
  terminology: [{ term: 'Computed Property', english: 'Cached Derived Ref', chichewa: 'Property yowerengedwa kuchokera ku data ina yomwe imasunga yankho mpaka dependencies zisinthe.' }],
  syntaxNotes: 'const count = ref(0); const doubled = computed(() => count.value * 2);',
  syntaxNotesEn: 'Remember `.value` inside `<script setup>`, while Vue auto-unwraps refs inside `<template>`.',
  codeExample: `// Simulating Vue 3 Proxy reactivity tracking in plain JavaScript
function reactiveObj(target, onUpdate) {
  return new Proxy(target, {
    set(obj, prop, val) {
      obj[prop] = val;
      onUpdate(prop, val);
      return true;
    }
  });
}
const store = reactiveObj({ tuitionMwk: 45000, discount: 5000 }, (k, v) => {
  console.log("Vue Proxy detected change:", k, "->", v);
});
store.tuitionMwk = 50000;
console.log("Computed Net MWK:", store.tuitionMwk - store.discount);`,
  lineByLine: [{ line: 'new Proxy(target, { set(...) })', meaning: 'Njira yomweyi ndi yomwe Vue 3 imagwiritsa ntchito kudziwa pamene data yasintha.', meaningEn: 'Illustrates the ES6 Proxy trap powering Vue 3 fine-grained reactivity.' }],
  expectedOutput: 'Vue Proxy detected change: tuitionMwk -> 50000\nComputed Net MWK: 45000',
  practicalDemo: { scenarioTitle: 'v-if vs v-show Tradeoff Check', scenarioTitleEn: 'Choosing Between v-if and v-show', steps: ['Onani momwe CSS display toggle imapewera re-mount cost.'], stepsEn: ['Inspect clear decision criteria cleanly.'], code: `console.log({ v_if: "Lazy DOM mount/unmount (great for rare panels)", v_show: "Always mounted, CSS display:none (great for frequent tabs)" });` },
  commonMistakes: ['Kuchita destructuring `const { user } = reactiveState;` zomwe zimachotsa reactivity (gwiritsani ntchito `toRefs()`).'],
  commonMistakesEn: ['Destructuring a `reactive()` object directly without `toRefs()`, breaking reactivity tracking.'],
  troubleshooting: [{ symptom: 'v-for and v-if used on the same element behaves unexpectedly', cause: 'In Vue 3, `v-if` has higher precedence than `v-for`, so loop variable is undefined in `v-if`!', fix: 'Filter via a `computed()` array or wrap `<template v-for>` around a child `v-if`.' }],
  exercises: [{ prompt: 'Sinthani `store.discount = 10000;` ndi kuyang’ana net output.', solution: `store.discount = 10000;\nconsole.log(store.tuitionMwk - store.discount);` }],
  quiz: [{ question: 'Mu Vue 3, ndi directive iti yomwe imakhala yabwino pa tab switcher yomwe imasinthidwa mobwerezabwereza?', options: ['v-if', 'v-show', 'v-once'], correctIndex: 1, explanation: '`v-show` toggles CSS `display` without tearing down and recreating DOM components.' }],
  assessment: { title: 'Vue Reactivity Audit', prompt: 'Fotokozani chifukwa chomwe `computed` ili bwino kuposa method mu template.', passingCriteria: ['Caches return value until reactive dependencies mutate'] },
  furtherReading: ['Vue.js 3 Guide: Reactivity Fundamentals'],
  references: [{ label: 'Vue.js Official Docs', url: 'https://vuejs.org/guide/essentials/reactivity-fundamentals.html', type: 'Technical Reference' }]
})

const VUE_COMPOSABLES_PINIA_ROUTER = L({
  slug: 'vue-composables-pinia-router-guards',
  title: 'Vue 3 Architecture: Reusable Composables, Pinia Stores, Router Guards & Async Splitting',
  titleEn: 'Vue 3 Architecture: Reusable Composables, Pinia Stores, Router Guards & Async Splitting',
  level: 'Professional',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kupanga enterprise Vue 3 apps: Reusable Composables (`useFetch`, `useAuth`), Pinia state stores (State, Getters, Actions), Vue Router `beforeEach` auth guards, ndi `defineAsyncComponent`.',
  introEn: 'Scale Vue 3 applications with clean modularity: custom Composables with `onScopeDispose`, Pinia modular setup stores, typed Vue Router navigation guards (`beforeEach`), and route-level lazy loading.',
  objectives: ['Kupanga Composable yobwerezeka popanda memory leaks.', 'Kutchinga ma admin routes pogwiritsa ntchito Vue Router `beforeEach`.'],
  objectivesEn: ['Extract cross-component logic into clean `use*` Composables.', 'Structure Pinia stores and route guards reliably.'],
  prerequisites: ['Vue 3 Composition API'],
  explanationSections: [{ heading: 'Setup Stores in Pinia & Lazy Routes', headingEn: 'Pinia Architecture & Route-Level Code Splitting', body: 'Pinia yalowa m’malo mwa Vuex (ilbe mutations zovuta!). Lembani setup stores pogwiritsa ntchito `ref`, `computed`, ndi functions. Gwiritsani ntchito `component: () => import("./views/AdminView.vue")` mu Vue Router kuti ogwiritsa ntchito a ku Malawi asatsegule JS yomwe safunikira.', bodyEn: 'Pinia setup stores mirror Composables cleanly (`ref` = state, `computed` = getters, `function` = actions). Always lazy-load secondary routes via dynamic `import()` to keep initial mobile payloads small.' }],
  terminology: [{ term: 'Pinia', english: 'Vue Official Store Library', chichewa: 'Library yamakono yosungira global state ya Vue 3 mokhala ndi TypeScript support.' }],
  syntaxNotes: 'router.beforeEach((to) => { if (to.meta.requiresAuth && !auth.isLoggedIn) return "/login"; });',
  syntaxNotesEn: 'Use `storeToRefs(store)` when destructuring reactive Pinia state or getters.',
  codeExample: `// Simulating a Pinia Setup Store & Router Auth Guard
function useCourseStore() {
  const enrolled = ["intro-cs", "python"];
  const count = () => enrolled.length;
  function enroll(slug) {
    if (!enrolled.includes(slug)) enrolled.push(slug);
  }
  return { enrolled, count, enroll };
}
function beforeEach(to, isAuthenticated) {
  if (to.requiresAuth && !isAuthenticated) return "REDIRECT -> /login";
  return "ALLOW -> " + to.path;
}
const store = useCourseStore();
store.enroll("typescript");
console.log("Enrolled:", store.enrolled, "| Guard check:", beforeEach({ path: "/admin", requiresAuth: true }, false));`,
  lineByLine: [{ line: 'beforeEach(to, isAuthenticated)', meaning: 'Navigation guard ikutchinga route yotetezedwa munthu asanalowe.', meaningEn: 'Blocks unauthenticated route access cleanly before component load.' }],
  expectedOutput: 'Enrolled: ["intro-cs","python","typescript"] | Guard check: REDIRECT -> /login',
  practicalDemo: { scenarioTitle: 'Route Lazy Split Config', scenarioTitleEn: 'Bundle Splitting Route Config', steps: ['Onani momwe dynamic import imagawira chunks.'], stepsEn: ['Verify lazy route definitions cleanly.'], code: `const routes = [{ path: "/", eager: true }, { path: "/reports", chunk: "reports.[hash].js", eager: false }];\nconsole.log(routes);` },
  commonMistakes: ['Kuchita `const { items } = useCartStore()` popanda `storeToRefs()` (items sizidzasintha UI!).'],
  commonMistakesEn: ['Destructuring state/getters directly from a Pinia store without `storeToRefs(store)`.'],
  troubleshooting: [{ symptom: 'Infinite redirect loop in router.beforeEach', cause: 'Auth guard redirected `/login` back to `/login`.', fix: 'Skip auth check when `to.name === "Login"`.' }],
  exercises: [{ prompt: 'Yesani `beforeEach({ path: "/admin", requiresAuth: true }, true)`.', solution: `console.log(beforeEach({ path: "/admin", requiresAuth: true }, true));` }],
  quiz: [{ question: 'Helper iti ya Pinia imasunga reactivity mukachita destructuring state kuchokera ku store?', options: ['toRaw()', 'storeToRefs()', 'shallowRef()'], correctIndex: 1, explanation: '`storeToRefs(store)` wraps Pinia reactive properties in refs so reactivity stays intact.' }],
  assessment: { title: 'Vue Scale Audit', prompt: 'Fotokozani kusiyana kwa Vuex ndi Pinia.', passingCriteria: ['Pinia removes verbose mutations and improves TS inference'] },
  furtherReading: ['Pinia & Vue Router Docs'],
  references: [{ label: 'Pinia Official Guide', url: 'https://pinia.vuejs.org/', type: 'Technical Reference' }]
})

// ==================== ANGULAR EXTRA LESSONS ====================
const ANGULAR_SIGNALS_FLOW = L({
  slug: 'angular-standalone-control-flow-signals',
  title: 'Modern Angular 18+: Standalone Components, `@if`/`@for` Control Flow & Fine-Grained Signals',
  titleEn: 'Modern Angular 18+: Standalone Components, `@if`/`@for` Control Flow & Fine-Grained Signals',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'typescript',
  introduction: 'Angular yasintha kwambiri: ilibe `NgModule` zochuluka! Phunzirani Standalone Components, control flow yatsopano (`@if`, `@for (item of items; track item.id)`), ndi Signals (`signal`, `computed`, `effect`).',
  introEn: 'Master modern Angular 18+: Standalone Components without `NgModule` boilerplate, built-in template control flow (`@if`, `@for ... track item.id`, `@defer`), and reactive Angular Signals (`signal`, `computed`, `effect`).',
  objectives: ['Kumvetsa Angular Signals vs Zone.js change detection.', 'Kugwiritsa ntchito `@for (...; track item.id)` ndi `@defer` lazy templates.'],
  objectivesEn: ['Model synchronous reactive state cleanly using Signals and `computed()`.', 'Use built-in `@if`/`@for ... track` and `@defer` blocks in templates.'],
  prerequisites: ['TypeScript Basics'],
  explanationSections: [{ heading: 'Why Signals & Built-in `@for` Replaced `*ngFor`', headingEn: 'Fine-Grained Signals & Built-In Control Flow', body: 'Signals zimapereka updates molunjika ku view yomwe ikufunikira popanda kusankha tree yonse ndi Zone.js. Komanso `@for` imafuna `track item.id` nthawi zonse kuti DOM isasinthidwe mosafunikira, ndipo `@defer (on viewport)` imachedwetsa heavy components mpaka munthu atafika pamenepo.', bodyEn: 'Angular Signals notify exact consumers when state updates without whole-tree dirty checking. The built-in `@for` syntax mandates `track` keys for optimal DOM diffing, while `@defer` code-splits heavy template subtrees automatically.' }],
  terminology: [{ term: 'Angular Signal', english: 'Reactive Value Container', chichewa: 'Wrapper ya value mu Angular yomwe imauza UI zokha nthawi yomwe yasinthidwa.' }],
  syntaxNotes: 'const price = signal<number>(15000); const withVat = computed(() => price() * 1.165);',
  syntaxNotesEn: 'Always provide a unique key in `@for (row of rows; track row.id)`.',
  codeExample: `// TypeScript demonstration of Angular Signals model
interface CourseSignal<T> {
  (): T;
  set(v: T): void;
}
function createSignal<T>(initial: T): CourseSignal<T> {
  let val = initial;
  const fn = (() => val) as CourseSignal<T>;
  fn.set = (next: T) => { val = next; };
  return fn;
}

const modulesDone = createSignal<number>(2);
console.log("Initial Modules:", modulesDone());
modulesDone.set(5);
console.log("Updated Modules:", modulesDone());`,
  lineByLine: [{ line: 'modulesDone.set(5)', meaning: 'Ikusintha mtengo wa Signal momveka bwino popanda mutating object.', meaningEn: 'Replaces signal state cleanly, triggering dependent computations.' }],
  expectedOutput: 'Initial Modules: 2\nUpdated Modules: 5',
  practicalDemo: { scenarioTitle: '@defer Viewport Splitting Spec', scenarioTitleEn: 'Angular @defer Lazy Loading Concept', steps: ['Onani momwe `@defer (on viewport)` imasungira initial JS bundle yaying’ono.'], stepsEn: ['Inspect Angular deferrable view lifecycle.'], code: `const templatePlan: string = "@defer (on viewport) { <analytics-chart /> } @placeholder { <div>Loading chart...</div> }";\nconsole.log(templatePlan);` },
  commonMistakes: ['Kugwiritsa ntchito `track $index` pa list yomwe ikusanjidwa kapena kuchotsedwa zinthu (gwiritsani ntchito `track item.id`).'],
  commonMistakesEn: ['Using `track $index` on dynamic mutable lists instead of unique IDs.'],
  troubleshooting: [{ symptom: 'ExpressionChangedAfterItHasBeenCheckedError in legacy component', cause: 'Mutated bound property synchronously during lifecycle check.', fix: 'Move derived state into `computed()` Signals or `OnPush` inputs.' }],
  exercises: [{ prompt: 'Pangani signal ya `studentName = createSignal<string>("Mphatso")` ndikusintha kukhala `"Tiwonge"`.', solution: `const s = createSignal("Mphatso"); s.set("Tiwonge"); console.log(s());` }],
  quiz: [{ question: 'Mu Angular 18+ `@for`, lamulo liti lomwe ndi lokakamizika kuti DOM updates zikhale zachangu?', options: ['async pipe', 'track expression (e.g. track item.id)', 'NgModule'], correctIndex: 1, explanation: 'The `track` clause is mandatory in `@for` to identify moved/updated rows cleanly.' }],
  assessment: { title: 'Angular Signals Audit', prompt: 'Fotokozani phindu la `@defer (on viewport)` ku Malawi 3G users.', passingCriteria: ['Defers heavy component JS bundles until scrolled into view'] },
  furtherReading: ['Angular.dev Signals & Control Flow'],
  references: [{ label: 'Angular Signals Guide', url: 'https://angular.dev/guide/signals', type: 'Technical Reference' }]
})

const ANGULAR_RXJS_DI_FORMS = L({
  slug: 'angular-rxjs-switchmap-di-reactive-forms',
  title: 'Enterprise Angular: Dependency Injection (`inject()`), Reactive Forms & RxJS `switchMap`/`exhaustMap`',
  titleEn: 'Enterprise Angular: Dependency Injection (`inject()`), Reactive Forms & RxJS `switchMap`/`exhaustMap`',
  level: 'Professional',
  duration: '30 min',
  sandboxType: 'typescript',
  introduction: 'Phunzirani momwe akatswiri a Angular amagwiritsira ntchito `inject()`, Strongly-Typed Reactive Forms (`FormGroup`, `Validators`), HTTP Interceptors, ndi RxJS operators (`switchMap` pa search, `exhaustMap` pa submit, `takeUntilDestroyed` kupewa memory leaks).',
  introEn: 'Master enterprise Angular patterns: functional `inject()` DI, strictly typed Reactive Forms (`FormBuilder.nonNullable`), functional HTTP auth interceptors, and leak-free RxJS (`switchMap`, `exhaustMap`, `takeUntilDestroyed`).',
  objectives: ['Kusankha `switchMap` (search autocomplete) vs `exhaustMap` (payment submit).', 'Kugwiritsa ntchito `takeUntilDestroyed()` kupewa RxJS subscription memory leaks.'],
  objectivesEn: ['Cancel superseded search streams with `switchMap` and guard payment clicks with `exhaustMap`.', 'Use Typed Reactive Forms and functional `inject()` cleanly.'],
  prerequisites: ['Angular Standalone & Signals'],
  explanationSections: [{ heading: 'RxJS Higher-Order Operators: `switchMap` vs `exhaustMap`', headingEn: 'Preventing Race Conditions & Double Payments with RxJS', body: 'Pa search bar, `switchMap` imachotsa HTTP request yakale nthawi yomweyo munthu akalemba chilembo chatsopano. Pa batani la "Pay Airtel Money", `exhaustMap` imanyalanyaza clicks zowonjezera mpaka payment request yoyamba itatha — ZERO double-charges!', bodyEn: '`switchMap` cancels prior in-flight observables (ideal for live search). `exhaustMap` ignores new clicks until the current request settles (essential for preventing double form/payment submissions).' }],
  terminology: [{ term: 'exhaustMap', english: 'RxJS Non-Overlapping Operator', chichewa: 'RxJS operator yomwe imakana ma clicks atsopanowo mpaka request yomwe ili mkati itamaliza.' }],
  syntaxNotes: 'this.search$.pipe(debounceTime(300), switchMap(q => this.api.find(q)), takeUntilDestroyed())',
  syntaxNotesEn: 'Prefer `nonNullable.group` in Reactive Forms so `.reset()` restores safe defaults instead of `null`.',
  codeExample: `interface FormFieldState<T> {
  value: T;
  valid: boolean;
  errors: string[];
}
function validateEmail(email: string): FormFieldState<string> {
  const ok = email.includes("@") && email.includes(".");
  return {
    value: email,
    valid: ok,
    errors: ok ? [] : ["Invalid email format"]
  };
}
console.log(validateEmail("banda@softkhlome.mw"));
console.log(validateEmail("invalid-email"));`,
  lineByLine: [{ line: 'validateEmail(email)', meaning: 'Ikufanizira Angular `Validators.email` pa strongly-typed FormControl.', meaningEn: 'Simulates deterministic Angular Reactive Form validation output.' }],
  expectedOutput: '{"value":"banda@softkhlome.mw","valid":true,"errors":[]}\n{"value":"invalid-email","valid":false,"errors":["Invalid email format"]}',
  practicalDemo: { scenarioTitle: 'Choosing RxJS Operators Matrix', scenarioTitleEn: 'RxJS Operator Selection Cheat Sheet', steps: ['Werengani chifukwa chomwe operator iliyonse ili ndi ntchito yake.'], stepsEn: ['Review switchMap vs exhaustMap vs concatMap cleanly.'], code: `const matrix: Record<string, string> = {\n  switchMap: "Live Search (cancels stale requests)",\n  exhaustMap: "Login / Payment Submit (blocks double-click)",\n  concatMap: "Sequential Queue (preserves order)"\n};\nconsole.log(matrix);` },
  commonMistakes: ['Kugwiritsa ntchito `subscribe()` popanda unsubscribe kapena `async` pipe / `takeUntilDestroyed()` -> Memory Leak!'],
  commonMistakesEn: ['Subscribing manually to infinite observables without `takeUntilDestroyed()` or `async` pipe.'],
  troubleshooting: [{ symptom: 'Double click on Pay button submits two orders', cause: 'Used `mergeMap` or `switchMap` instead of `exhaustMap`.', fix: 'Switch submit handler stream to `exhaustMap()`.' }],
  exercises: [{ prompt: 'Lembani rule ya `Validators.minLength(8)` mu `validatePassword(pw: string)` function.', solution: `const checkPw = (pw: string) => pw.length >= 8; console.log(checkPw("Pass1234"));` }],
  quiz: [{ question: 'RxJS operator iti ili yabwino pa "Submit Payment" button kupewa double-charging?', options: ['switchMap', 'exhaustMap', 'debounceTime(0)'], correctIndex: 1, explanation: '`exhaustMap` ignores subsequent clicks while the active payment observable is still running.' }],
  assessment: { title: 'Enterprise Angular Audit', prompt: 'Fotokozani ubwino wa `inject()` vs constructor injection.', passingCriteria: ['Works cleanly in functional guards, interceptors, and composable helpers'] },
  furtherReading: ['Angular.dev RxJS Interop & Reactive Forms'],
  references: [{ label: 'Angular Typed Forms', url: 'https://angular.dev/guide/forms/reactive-forms', type: 'Technical Reference' }]
})

// ==================== NODE.JS EXTRA LESSONS ====================
const NODE_MODULES_FS_PATH = L({
  slug: 'node-esm-fs-path-cli-env',
  title: 'Node.js Core Modules: ES Modules vs CommonJS, `node:fs/promises`, `node:path` & `.env` Config',
  titleEn: 'Node.js Core Modules: ES Modules vs CommonJS, `node:fs/promises`, `node:path` & `.env` Config',
  level: 'Beginner',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani Node.js runtime: kusiyana kwa `import` (ES Modules) vs `require()` (CommonJS), `node:fs/promises` (`readFile`, `writeFile`), cross-platform paths ndi `path.join` / `import.meta.dirname`, ndi `process.env` environment configuration.',
  introEn: 'Master core Node.js building blocks: ESM (`import`/`export`) vs CommonJS (`require`), async file I/O with `node:fs/promises`, OS-independent path joining via `node:path`, CLI flags (`process.argv`), and fail-fast `.env` validation.',
  objectives: ['Kugwiritsa ntchito `path.join` m’malo mwa slashes `/` kapena `\\` za Windows/Linux.', 'Kuwerenga mafailo ndi `await fs.readFile()` popanda kutseka Event Loop.'],
  objectivesEn: ['Build cross-platform Windows/Linux paths with `node:path`.', 'Use async `node:fs/promises` and fail-fast startup environment validation.'],
  prerequisites: ['JavaScript Async & Promises'],
  explanationSections: [{ heading: 'Cross-Platform Paths & Prefix Imports (`node:fs`)', headingEn: 'ESM Node Built-ins & Path Safety', body: 'Nthawi zonse lembani `import fs from "node:fs/promises"` ndi `path.join(dir, "data", "users.json")` kuti code yanu igwire ntchito pa Linux server ndi Windows PC popanda path errors. Osayika secrets mu git—werengani `process.env.DATABASE_URL` ndikutsimikizira poyamba server isanayambe.', bodyEn: 'Always prefix Node built-ins with `node:` (`node:fs/promises`, `node:path`, `node:crypto`). Never concatenate paths with string `+ "/"`—use `path.resolve()` or `path.join()`, and validate required env vars at process startup.' }],
  terminology: [{ term: 'ESM (ECMAScript Modules)', english: 'Standard JS Module System', chichewa: 'Njira yamakono yogawira code ndi `import`/`export` yomwe imathandiza tree-shaking.' }],
  syntaxNotes: 'import { readFile } from "node:fs/promises"; import path from "node:path";',
  syntaxNotesEn: 'Guard file reads with explicit `path.basename` / root containment checks to block Path Traversal (`../`).',
  codeExample: `// Cross-platform safe path resolution + startup env validator
function validateConfig(env) {
  const required = ["PORT", "DATABASE_URL", "JWT_SECRET"];
  const missing = required.filter(k => !env[k]);
  if (missing.length > 0) return { ok: false, missing };
  return { ok: true, port: Number(env.PORT) };
}

console.log("Missing Env Check:", validateConfig({ PORT: "3000" }));
console.log("Valid Env Check:", validateConfig({ PORT: "3000", DATABASE_URL: "postgres://...", JWT_SECRET: "secret-32-chars" }));`,
  lineByLine: [{ line: 'required.filter(k => !env[k])', meaning: 'Ikutsimikizira kuti secrets zonse zilipo seva isanayende.', meaningEn: 'Fail-fast startup check so misconfigured deploys crash immediately with clear logs.' }],
  expectedOutput: 'Missing Env Check: {"ok":false,"missing":["DATABASE_URL","JWT_SECRET"]}\nValid Env Check: {"ok":true,"port":3000}',
  practicalDemo: { scenarioTitle: 'Path Traversal Guard (`../`)', scenarioTitleEn: 'Blocking Malicious File Paths Safely', steps: ['Onani momwe timatchingira `../../etc/passwd`.'], stepsEn: ['Verify root-directory boundary checks on user-supplied filenames.'], code: `const root = "/app/uploads";\nconst candidate = "/app/uploads/../../etc/passwd";\nconsole.log("Safe?", candidate.startsWith(root + "/") && !candidate.includes(".."));` },
  commonMistakes: ['Kulemba `req.query.file` mwachindunji mkati mwa `fs.readFile("./uploads/" + file)` popanda kutchinga `../` Path Traversal!'],
  commonMistakesEn: ['Passing unvalidated user filenames directly into `fs.readFile()`, enabling `../../etc/passwd` Path Traversal attacks.'],
  troubleshooting: [{ symptom: 'ERR_MODULE_NOT_FOUND when importing local ESM file', cause: 'Missing `.js` extension in ESM import path.', fix: 'Include explicit `.js` extension or configure bundler resolution cleanly.' }],
  exercises: [{ prompt: 'Onjezerani `"REDIS_URL"` mu `required` array ya `validateConfig`.', solution: `const required = ["PORT", "DATABASE_URL", "JWT_SECRET", "REDIS_URL"];` }],
  quiz: [{ question: 'Chida chiti cha Node.js chimalola code ya file paths kugwira ntchito pa Windows (`\\`) ndi Linux (`/`) nthawi imodzi?', options: ['string + "/"', 'node:path (path.join / path.resolve)', 'window.location'], correctIndex: 1, explanation: '`node:path` adapts separators automatically to the host OS.' }],
  assessment: { title: 'Node Config Audit', prompt: 'Fotokozani chifukwa chomwe `fail-fast` env validation ili yofunika.', passingCriteria: ['Prevents silent runtime crashes later during live requests'] },
  furtherReading: ['Node.js ESM & File System Docs'],
  references: [{ label: 'Node.js File System Promises', url: 'https://nodejs.org/api/fs.html#promises-api', type: 'Technical Reference' }]
})

const NODE_HTTP_CRYPTO_WORKERS = L({
  slug: 'node-http-crypto-workers-healthchecks',
  title: 'Production Node.js: Native `http`, `node:crypto` (HMAC/TimingSafe), Worker Threads & Healthchecks',
  titleEn: 'Production Node.js: Native `http`, `node:crypto` (HMAC/TimingSafe), Worker Threads & Healthchecks',
  level: 'Advanced',
  duration: '30 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani zomwe Node.js ingachite popanda libraries zakunja: `node:http` server, `node:crypto` (HMAC webhook verification ndi `timingSafeEqual` kuteteza ku timing attacks), Worker Threads pa CPU math, ndi `/healthz` probes.',
  introEn: 'Master built-in Node.js server essentials: raw `http.createServer` headers, `node:crypto` (`randomUUID`, `scrypt`, HMAC SHA-256 verification with `timingSafeEqual`), Worker Threads for CPU isolation, and Kubernetes/Cloud Run healthchecks.',
  objectives: ['Kumvetsa timing attacks ndi `crypto.timingSafeEqual`.', 'Kutumiza CPU tasks zolemera ku `Worker` thread.'],
  objectivesEn: ['Verify webhook HMAC signatures securely in constant time.', 'Offload heavy CPU jobs cleanly off the main event loop.'],
  prerequisites: ['Node.js Core Modules'],
  explanationSections: [{ heading: 'Constant-Time Signature Checks & Main Thread Protection', headingEn: 'Timing-Safe Crypto & Offloading Heavy CPU Work', body: 'Tikayerekeza webhook signatures ndi `===`, hacker akhoza kuyeza nanoseconds kupeza key! Gwiritsani ntchito `crypto.timingSafeEqual(bufA, bufB)`. Ngati mukuchita image resizing kapena PDF generation, ikani mu `Worker` thread kuti API routes zina zisaime.', bodyEn: 'String `===` exits on the first mismatched byte, leaking timing info. Always compare HMAC digests with `crypto.timingSafeEqual()` and move CPU-intensive image/PDF/crypto loops to `node:worker_threads`.' }],
  terminology: [{ term: 'Timing Attack', english: 'Side-Channel Timing Leak', chichewa: 'Kufufuza password kapena secret key poyeza nthawi yochepa yomwe `===` imatenga.' }],
  syntaxNotes: 'crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))',
  syntaxNotesEn: 'Always check buffer lengths are identical before calling `crypto.timingSafeEqual`.',
  codeExample: `// Constant-time string/byte comparison illustration (same principle as crypto.timingSafeEqual)
function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

console.log("Valid Webhook Digest:", constantTimeEqual("a9f4c2", "a9f4c2"));
console.log("Tampered Digest:", constantTimeEqual("a9f4c2", "a9f4c3"));`,
  lineByLine: [{ line: 'diff |= a.charCodeAt(i) ^ b.charCodeAt(i);', meaning: 'Ikufufuza character iliyonse popanda kusiya mwachangu ngakhale yoyamba itasokonekera.', meaningEn: 'XOR-accumulates every byte in constant time without early exit.' }],
  expectedOutput: 'Valid Webhook Digest: true\nTampered Digest: false',
  practicalDemo: { scenarioTitle: 'Healthcheck Readiness JSON', scenarioTitleEn: 'Production /healthz Contract', steps: ['Onani zomwe `/healthz` iyenera kuyang’ana (DB ping + memory).'], stepsEn: ['Inspect clean readiness probe payload.'], code: `const health = { status: "ok", uptimeSec: 412, dbConnected: true };\nconsole.log(JSON.stringify(health));` },
  commonMistakes: ['Kugwiritsa ntchito `Math.random()` popanga API tokens m’malo mwa `crypto.randomBytes(32).toString("hex")`.'],
  commonMistakesEn: ['Generating API keys or session tokens with non-cryptographic `Math.random()` instead of `node:crypto`.'],
  troubleshooting: [{ symptom: 'crypto.timingSafeEqual throws RangeError: Input buffers must have same byte length', cause: 'Untrusted signature had different length than HMAC hex digest.', fix: 'Check `bufA.length === bufB.length` first.' }],
  exercises: [{ prompt: 'Yesani `constantTimeEqual("mw265", "mw265")`.', solution: `console.log(constantTimeEqual("mw265", "mw265"));` }],
  quiz: [{ question: 'Function iti ya Node.js yomwe imateteza API tokens popanga cryptographically secure random bytes?', options: ['Math.random()', 'crypto.randomBytes() / randomUUID()', 'Date.now()'], correctIndex: 1, explanation: '`node:crypto` uses OS CSPRNG entropy; `Math.random()` is predictable.' }],
  assessment: { title: 'Node Security Check', prompt: 'Fotokozani chifukwa chomwe timagwiritsira ntchito `timingSafeEqual` pa webhooks.', passingCriteria: ['Eliminates early-exit byte-by-byte timing side channels'] },
  furtherReading: ['Node.js Crypto & Worker Threads Docs'],
  references: [{ label: 'Node.js Crypto Docs', url: 'https://nodejs.org/api/crypto.html', type: 'Technical Reference' }]
})

// ==================== EXPRESS.JS EXTRA LESSONS ====================
const EXPRESS_ROUTING_VALIDATION = L({
  slug: 'express-routing-params-zod-async-errors',
  title: 'Express.js Routing, Query/Params, Schema Validation (`Zod`) & Centralized Error Middleware',
  titleEn: 'Express.js Routing, Query/Params, Schema Validation (`Zod`) & Centralized Error Middleware',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani Express.js moyenera: `express.Router()`, kupeza `req.params`/`req.query`/`req.body`, kutsatsa inputs ndi Zod schemas, ndi kulemba 4-argument Error Middleware `(err, req, res, next)` kuti server isaime ndi unhandled promises.',
  introEn: 'Master Express.js API foundations: modular `express.Router()`, parsing `params`/`query`/`json()` body safely, rejecting invalid payloads early with Zod validation, and catching async errors cleanly in a global `(err, req, res, next)` handler.',
  objectives: ['Kulemba modular `Router()` endpoints.', 'Kuteteza Express 4 async routes ndi `try/catch` / wrapper kupewa server hangs.'],
  objectivesEn: ['Validate incoming request bodies strictly before business logic runs.', 'Centralize HTTP error responses inside a 4-parameter Express error handler.'],
  prerequisites: ['Node.js Core Modules'],
  explanationSections: [{ heading: 'Why Centralized Validation & Error Middleware Matter', headingEn: 'Schema Validation & Global Error Pipelines', body: 'Osadalira `if (!req.body.email)` paliponse. Gwiritsani ntchito schema validator (`Zod`) pa `req.body` ndi kutumiza zolakwika ku `(err, req, res, next)` yomwe imabisa stack traces mu production (`NODE_ENV === "production"`) ndikutumiza JSON yoyera.', bodyEn: 'Validate `body`, `params`, and `query` cleanly in reusable validation middleware. Always forward uncaught async errors via `next(err)` (Express 4) or upgrade to Express 5 so clients receive clean HTTP status codes without leaking internal stack traces.' }],
  terminology: [{ term: 'Middleware', english: 'Express Request Handler', chichewa: 'Function yokhala pakati pa HTTP request ndi response yomwe imayang’ana auth, logging, kapena validation.' }],
  syntaxNotes: 'app.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.message }));',
  syntaxNotesEn: 'Always call `express.json({ limit: "100kb" })` to block giant payload memory exhaustion.',
  codeExample: `// Express-style validation & error handler simulation
function validateOrderPayload(body) {
  const errors = [];
  if (!body || typeof body.courseSlug !== "string" || body.courseSlug.length < 2) {
    errors.push("courseSlug must be a non-empty string");
  }
  if (!Number.isInteger(body?.amountMwk) || body.amountMwk <= 0) {
    errors.push("amountMwk must be a positive integer");
  }
  return errors.length ? { status: 400, error: "ValidationError", details: errors } : { status: 201, ok: true };
}

console.log("Bad Payload:", validateOrderPayload({ courseSlug: "", amountMwk: -5 }));
console.log("Valid Payload:", validateOrderPayload({ courseSlug: "python", amountMwk: 25000 }));`,
  lineByLine: [{ line: 'Number.isInteger(body?.amountMwk)', meaning: 'Ikutsimikizira kuti mtengo ndi nambala yathunthu, osati `"free"` kapena `-500`.', meaningEn: 'Strictly enforces positive integer currency amounts before hitting the database.' }],
  expectedOutput: 'Bad Payload: {"status":400,"error":"ValidationError","details":["courseSlug must be a non-empty string","amountMwk must be a positive integer"]}\nValid Payload: {"status":201,"ok":true}',
  practicalDemo: { scenarioTitle: 'Express Middleware Pipeline Order', scenarioTitleEn: 'Onion Middleware Execution Order', steps: ['Onani ndondomeko: `helmet -> cors -> json -> rateLimit -> auth -> route -> errorHandler`.'], stepsEn: ['Trace request flow through ordered Express middleware layers.'], code: `const stack = ["1. helmet()", "2. cors()", "3. express.json()", "4. authGuard", "5. routeHandler", "6. globalErrorHandler(err,req,res,next)"];\nconsole.log(stack.join(" -> "));` },
  commonMistakes: ['Kuyika `errorHandler(err, req, res, next)` PAMWAMBA pa routes m’malo mwa KUMAPETO!'],
  commonMistakesEn: ['Registering the 4-arg error middleware BEFORE routes instead of at the bottom of `app.ts`.'],
  troubleshooting: [{ symptom: 'Client hangs forever on error inside async Express 4 route', cause: 'Rejected Promise wasn’t caught and passed to `next(err)`.', fix: 'Wrap async handlers with `try { ... } catch (e) { next(e); }` or upgrade to Express 5.' }],
  exercises: [{ prompt: 'Onjezerani check ya `body.currency === "MWK"` mu `validateOrderPayload`.', solution: `if (body?.currency !== "MWK") errors.push("currency must be MWK");` }],
  quiz: [{ question: 'Error-handling middleware ya Express iyenera kukhala ndi ma parameters angati?', options: ['2 (req, res)', '3 (req, res, next)', '4 (err, req, res, next)'], correctIndex: 2, explanation: 'Express only recognizes error middleware when all 4 parameters `(err, req, res, next)` are declared.' }],
  assessment: { title: 'Express Pipeline Audit', prompt: 'Fotokozani chifukwa chomwe timaikira `{ limit: "100kb" }` mu `express.json()`.', passingCriteria: ['Prevents huge JSON bodies from exhausting server RAM (DoS)'] },
  furtherReading: ['Express.js Routing & Error Handling Docs'],
  references: [{ label: 'Express Error Handling', url: 'https://expressjs.com/en/guide/error-handling.html', type: 'Technical Reference' }]
})

const EXPRESS_AUTH_HELMET_RATE = L({
  slug: 'express-auth-jwt-rbac-helmet-ratelimit',
  title: 'Hardened Express: Auth Guards, RBAC, `helmet`, `cors` Allowlists & Rate Limiting',
  titleEn: 'Hardened Express: Auth Guards, RBAC, `helmet`, `cors` Allowlists & Rate Limiting',
  level: 'Professional',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kuteteza Express API ku attacks: JWT/Session Auth middleware, Role-Based Access Control (`requireRole("admin")`), `helmet()` headers, strict `cors({ origin })` allowlist, ndi `express-rate-limit` pa `/login`.',
  introEn: 'Harden Express APIs for production: stateless/session Auth middleware (`req.user`), granular RBAC guards, `helmet` security headers, explicit `cors` origin allowlists (no wildcard `*` with credentials), and sliding-window rate limiters.',
  objectives: ['Kulemba `requireRole(...)` RBAC middleware.', 'Kutseka brute-force pa `/api/auth/login` ndi rate limiting.'],
  objectivesEn: ['Enforce Role-Based Access Control on protected endpoints.', 'Configure strict CORS origins, Helmet headers, and login rate limiting.'],
  prerequisites: ['Express Routing & Validation'],
  explanationSections: [{ heading: 'Zero-Trust RBAC & CORS Allowlists', headingEn: 'Authorization Guards & Hardened HTTP Defaults', body: 'Authentication ("ndani uyu?") siyofanana ndi Authorization ("kodi ali ndi chilolezo?"). Nthawi zonse yang’anani `req.user.role` komanso `resource.ownerId === req.user.id` kupewa IDOR! Musayike `cors({ origin: "*", credentials: true })` — browsers zimaletsa komanso ndikotsegulira CSRF.', bodyEn: 'Never trust client-supplied `userId` in `req.body`—read identity strictly from verified session/token middleware (`req.user.id`), check ownership/role on every mutation, and restrict CORS strictly to known frontend origins.' }],
  terminology: [{ term: 'RBAC', english: 'Role-Based Access Control', chichewa: 'Kuwongolera zomwe wogwiritsa ntchito angachite potengera udindo wake (e.g. student vs instructor).' }],
  syntaxNotes: 'app.use(helmet()); app.use(cors({ origin: ["https://softkhlome.vercel.app"], credentials: true }));',
  syntaxNotesEn: 'Always pair `app.set("trust proxy", 1)` behind Nginx/Cloudflare so rate limits track real client IPs.',
  codeExample: `// RBAC & Ownership authorization middleware pattern
function requireAccess(user, requiredRole, resourceOwnerId) {
  if (!user) return { status: 401, error: "Unauthorized" };
  const isRoleOk = user.role === requiredRole || user.role === "admin";
  const isOwner = resourceOwnerId ? user.id === resourceOwnerId : true;
  if (!isRoleOk && !isOwner) return { status: 403, error: "Forbidden: Insufficient permissions" };
  return { status: 200, ok: true };
}

console.log("Student on Admin route:", requireAccess({ id: "u1", role: "student" }, "admin"));
console.log("Owner editing own note:", requireAccess({ id: "u1", role: "student" }, "admin", "u1"));
console.log("Attacker editing u1 note:", requireAccess({ id: "u2", role: "student" }, "admin", "u1"));`,
  lineByLine: [{ line: 'if (!isRoleOk && !isOwner) return { status: 403 }', meaning: 'Ikupereka 403 Forbidden ngati munthuyo si admin kapena mwini wake wa data.', meaningEn: 'Blocks IDOR cross-user access while permitting owners and admins.' }],
  expectedOutput: 'Student on Admin route: {"status":403,"error":"Forbidden: Insufficient permissions"}\nOwner editing own note: {"status":200,"ok":true}\nAttacker editing u1 note: {"status":403,"error":"Forbidden: Insufficient permissions"}',
  practicalDemo: { scenarioTitle: 'Sliding Window Rate Limiter', scenarioTitleEn: 'Brute-Force Login Rate Limit Simulation', steps: ['Onani momwe limiter imatchingira IP ikapitilira malire.'], stepsEn: ['Verify login throttling blocks excessive attempts with HTTP 429.'], code: `const hits = { "196.1.1.5": 6 };\nconst limit = 5;\nconsole.log(hits["196.1.1.5"] > limit ? "HTTP 429 Too Many Requests" : "Allowed");` },
  commonMistakes: ['Kubweza `401` ndi `403` molakwika (401 = sanadziwike / not logged in; 403 = wadziwika koma alibe chilolezo).'],
  commonMistakesEn: ['Deploying behind a reverse proxy without `app.set("trust proxy", 1)`, causing rate-limiter to ban the proxy IP for all users!'],
  troubleshooting: [{ symptom: 'Rate limiter blocks ALL users simultaneously', cause: 'Express saw load balancer IP instead of `X-Forwarded-For` real IP.', fix: 'Set `app.set("trust proxy", 1)` cleanly.' }],
  exercises: [{ prompt: 'Onani zomwe `requireAccess({ id: "u9", role: "admin" }, "instructor", "u1")` imatulutsa.', solution: `console.log(requireAccess({ id: "u9", role: "admin" }, "instructor", "u1"));` }],
  quiz: [{ question: 'HTTP status code iti iyenera kuperekedwa pamene user walowa (logged in) koma akuyesa kutsegula Admin page yoletsedwa?', options: ['401 Unauthorized', '403 Forbidden', '404 Method Not Allowed'], correctIndex: 1, explanation: '401 means unauthenticated; 403 means authenticated but lacking permission.' }],
  assessment: { title: 'Express Security Review', prompt: 'Fotokozani kusiyana kwa Authentication ndi Authorization.', passingCriteria: ['Identity verification (401) vs permission/ownership check (403)'] },
  furtherReading: ['Express Production Best Practices: Security'],
  references: [{ label: 'Express Security Best Practices', url: 'https://expressjs.com/en/advanced/best-practice-security.html', type: 'Technical Reference' }]
})

// ==================== REST APIS EXTRA LESSONS ====================
const REST_DESIGN_PAGINATION_IDEMPOTENCY = L({
  slug: 'rest-resource-pagination-idempotency-errors',
  title: 'REST Architecture: Resource Modeling, Cursor Pagination, `Idempotency-Key` & RFC 9457 Errors',
  titleEn: 'REST Architecture: Resource Modeling, Cursor Pagination, `Idempotency-Key` & RFC 9457 Errors',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kupanga REST APIs zokhazikika: Plural noun resources (`/api/v1/orders`), Cursor Pagination yomwe siichedwa pa rows 10 million, `Idempotency-Key` header pa Airtel Money/payments, ndi RFC 9457 Problem Details errors.',
  introEn: 'Design production REST contracts: clean resource URIs (`/v1/orders`), scalable cursor/keyset pagination vs `OFFSET` traps, `Idempotency-Key` headers for retry-safe mobile money/payments, and standardized RFC 9457 Problem Details errors.',
  objectives: ['Kusankha Cursor Pagination m’malo mwa `OFFSET 500000`.', 'Kugwiritsa ntchito `Idempotency-Key` kuti retry isalipiritse kawiri.'],
  objectivesEn: ['Replace slow `OFFSET` queries with indexed cursor pagination.', 'Implement `Idempotency-Key` deduplication for retry-safe POST requests.'],
  prerequisites: ['HTTP Methods & Status Codes'],
  explanationSections: [{ heading: 'Why Cursor Pagination & Idempotency Keys Save Systems', headingEn: 'Keyset Pagination & Retry-Safe Payments', body: '`GET /orders?page=10000` (OFFSET) imakakamiza SQL kuwerenga ndi kutaya rows 250,000! Cursor pagination (`?after_id=8420&limit=25`) imalumpha mwachindunji kudzera mu B-Tree index (`O(log n)`). Pa mobile networks zovuta ku Malawi, client akhoza kutumiza `POST /payments` kawiri ikachepa network—`Idempotency-Key` imatsimikizira kuti banki imachotsa ndalama KAMODZI kokha!', bodyEn: 'Keyset/cursor pagination uses indexed `WHERE id > cursor LIMIT 25` for constant performance at any depth. Pair with an `Idempotency-Key` UUID header on POST payment/order endpoints so network retries replay the cached response rather than double-charging.' }],
  terminology: [{ term: 'Idempotency', english: 'Retry-Safe Operation', chichewa: 'Chikhalidwe chomwe kutumiza request yomweyi kawiri kapena katatu sikusintha zotsatira zoposa kamodzi.' }],
  syntaxNotes: 'GET /api/v1/invoices?cursor=inv_900&limit=20 | Idempotency-Key: 550e8400-e29b...',
  syntaxNotesEn: 'Always expose consistent error envelopes (`type`, `title`, `status`, `detail`) per RFC 9457.',
  codeExample: `// Cursor pagination & Idempotency store pattern
const idempotencyCache = new Map();

function postPayment(key, amountMwk) {
  if (idempotencyCache.has(key)) {
    return { replayed: true, receipt: idempotencyCache.get(key) };
  }
  const receipt = { txId: "TX-" + Math.floor(Math.random() * 9000 + 1000), amountMwk };
  idempotencyCache.set(key, receipt);
  return { replayed: false, receipt };
}

console.log("First Call:", postPayment("req-uuid-101", 45000));
console.log("Network Retry:", postPayment("req-uuid-101", 45000));`,
  lineByLine: [{ line: 'if (idempotencyCache.has(key))', meaning: 'Ngati key yomweyi yalandiridwa kale, bwezerani receipt yakale popanda kulipiritsanso.', meaningEn: 'Returns the stored transaction receipt on duplicate retry requests.' }],
  expectedOutput: 'First Call: {"replayed":false,"receipt":{"txId":"TX-...","amountMwk":45000}}\nNetwork Retry: {"replayed":true,"receipt":{"txId":"TX-...","amountMwk":45000}}',
  practicalDemo: { scenarioTitle: 'Keyset Cursor Slice', scenarioTitleEn: 'Cursor Pagination Slicing', steps: ['Tengani items awiri pambuyo pa `cursor = 102`.'], stepsEn: ['Slice records after an indexed cursor cleanly.'], code: `const rows = [{id:101},{id:102},{id:103},{id:104},{id:105}];\nconst page = rows.filter(r => r.id > 102).slice(0, 2);\nconsole.log({ items: page, nextCursor: page.at(-1)?.id ?? null });` },
  commonMistakes: ['Kugwiritsa ntchito verbs mkati mwa URLs monga `POST /getUsers` kapena `GET /deleteUser/5` m’malo mwa HTTP methods (`GET /users`, `DELETE /users/5`).'],
  commonMistakesEn: ['Encoding RPC verbs in URLs (`GET /deleteUser/5`) or returning `200 OK` with `{ error: true }`.'],
  troubleshooting: [{ symptom: 'Client receives duplicate items between Page 1 and Page 2', cause: 'Offset pagination shifted when new row was inserted during browsing.', fix: 'Switch to cursor/keyset pagination anchored on stable `(created_at, id)`.' }],
  exercises: [{ prompt: 'Sinthani `postPayment` kuti itumizenso `status: 200` pa retry.', solution: `return { status: 200, replayed: true, receipt: idempotencyCache.get(key) };` }],
  quiz: [{ question: 'Chifukwa chiyani Cursor Pagination imakhala yabwino pa table ya ma rows 5 miliyoni kuposa `OFFSET`?', options: ['Siifuna JSON', 'Imalumpa mwachindunji pogwiritsa ntchito index popanda kuwerenga rows zakale zonse', 'Imakhala ndi HTTP 204'], correctIndex: 1, explanation: 'Keyset `WHERE id > cursor` seeks straight via index in O(log n) regardless of page depth.' }],
  assessment: { title: 'API Contract Audit', prompt: 'Fotokozani kusiyana kwa `PUT` ndi `PATCH`.', passingCriteria: ['Full resource replacement (idempotent) vs partial update'] },
  furtherReading: ['RFC 9457 Problem Details & Stripe API Design'],
  references: [{ label: 'MDN HTTP Overview', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', type: 'Technical Reference' }]
})

const REST_CACHING_OPENAPI_WEBHOOKS = L({
  slug: 'rest-http-caching-etag-openapi-webhooks',
  title: 'REST Scale: `ETag` Conditional Caching, `Cache-Control`, OpenAPI 3.1 & Verified Webhooks',
  titleEn: 'REST Scale: `ETag` Conditional Caching, `Cache-Control`, OpenAPI 3.1 & Verified Webhooks',
  level: 'Professional',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kuchepetsa server load ndi mobile data ku Malawi pogwiritsa ntchito `ETag` + `304 Not Modified`, `Cache-Control` policies, OpenAPI/Swagger documentation contracts, ndi HMAC-signed outbound webhooks.',
  introEn: 'Cut bandwidth costs and latency: implement HTTP `ETag` (`304 Not Modified`), safe `Cache-Control` headers (`private, no-store` for auth vs `public, max-age=3600` for catalog), OpenAPI 3.1 schema contracts, and replay-protected HMAC webhooks.',
  objectives: ['Kupanga `ETag` / `If-None-Match` (`304 Not Modified`) flow.', 'Kutsimikizira OpenAPI contracts ndi webhook timestamps kuteteza ku replay attacks.'],
  objectivesEn: ['Serve `304 Not Modified` responses to save client mobile data.', 'Prevent webhook replay attacks using timestamp tolerances alongside HMAC signatures.'],
  prerequisites: ['REST Pagination & Idempotency'],
  explanationSections: [{ heading: 'Bandwidth Savings via ETag & Strict Cache-Control', headingEn: 'Conditional GET (`ETag`) & Webhook Replay Defense', body: 'Ngati catalog ya zinthu sinasinthe, seva imapereka `304 Not Modified` (0 bytes body!) mukayerekeza `If-None-Match` ndi `ETag`. Koma pa `/api/me` kapena bank balance, nthawi zonse ikani `Cache-Control: no-store` kuti shared Wi-Fi proxy isasunge deta yamunthu!', bodyEn: 'Conditional `ETag` matching skips transferring large JSON payloads over slow mobile connections. Never cache private user endpoints on shared CDNs—explicitly mark them `Cache-Control: private, no-store`.' }],
  terminology: [{ term: 'ETag', english: 'Entity Tag Validator', chichewa: 'Hash ya resource yomwe imathandiza browser kufunsa ngati data yasinthidwa kapena ayi (`304`).' }],
  syntaxNotes: 'If-None-Match: "v1-a9c" -> 304 Not Modified | Cache-Control: private, no-store',
  syntaxNotesEn: 'Reject webhook events whose signature timestamp is older than 5 minutes to prevent replay attacks.',
  codeExample: `// Simulating Conditional ETag 304 vs 200 Bandwidth Optimization
function handleGetCourses(clientETag, currentETag, payloadJson) {
  if (clientETag && clientETag === currentETag) {
    return { status: 304, headers: { ETag: currentETag }, bytesSent: 0 };
  }
  return { status: 200, headers: { ETag: currentETag }, bytesSent: payloadJson.length, body: payloadJson };
}

const data = JSON.stringify({ courses: ["Python", "TypeScript", "SQL", "Linux"] });
console.log("Cold Client:", handleGetCourses(null, '"v42"', data));
console.log("Warm Client (304):", handleGetCourses('"v42"', '"v42"', data));`,
  lineByLine: [{ line: 'if (clientETag === currentETag) return { status: 304, bytesSent: 0 }', meaning: 'Browsers ndi mafoni sizikukoka data yomweyo kawiri.', meaningEn: 'Saves full payload bandwidth when server resource version matches client cache.' }],
  expectedOutput: 'Cold Client: {"status":200,"headers":{"ETag":"\\"v42\\""},"bytesSent":51,...}\nWarm Client (304): {"status":304,"headers":{"ETag":"\\"v42\\""},"bytesSent":0}',
  practicalDemo: { scenarioTitle: 'Webhook Timestamp Replay Window', scenarioTitleEn: 'Validating Webhook Freshness Window', steps: ['Tsimikizirani kuti nthawi ya webhook siyapitirira 300 seconds.'], stepsEn: ['Enforce 5-minute replay tolerance on incoming webhook events.'], code: `const nowSec = 1700000500;\nconst eventSec = 1700000410;\nconsole.log("Fresh webhook?", Math.abs(nowSec - eventSec) <= 300);` },
  commonMistakes: ['Kuyika `Cache-Control: public, max-age=3600` pa user profile endpoint zomwe zimabweretsa data leakage pa CDN!'],
  commonMistakesEn: ['Setting `public` caching on authenticated user endpoints, leaking another user response from CDN cache!'],
  troubleshooting: [{ symptom: 'Mobile app shows stale catalog prices after admin edit', cause: 'Long `max-age` cached response without `ETag` revalidation (`no-cache`) or cache busting.', fix: 'Use `Cache-Control: public, max-age=0, must-revalidate` with `ETag`.' }],
  exercises: [{ prompt: 'Yesani `handleGetCourses(\'"v41"\', \'"v42"\', data)` mu sandbox.', solution: `console.log(handleGetCourses('"v41"', '"v42"', data));` }],
  quiz: [{ question: 'HTTP status code iti imabwera `ETag` ya client ikafanana ndi ya server (0 bytes body)?', options: ['201 Created', '304 Not Modified', '412 Precondition Failed'], correctIndex: 1, explanation: '`304 Not Modified` tells the client its cached representation is still valid.' }],
  assessment: { title: 'Caching & Contracts Check', prompt: 'Fotokozani ntchito ya OpenAPI / Swagger pakati pa Frontend ndi Backend teams.', passingCriteria: ['Single source-of-truth typed API contract and generated client types'] },
  furtherReading: ['MDN HTTP Caching & OpenAPI Specification'],
  references: [{ label: 'MDN HTTP Caching', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching', type: 'Technical Reference' }]
})

// ==================== FULL-STACK EXTRA LESSONS ====================
const FULLSTACK_AUTH_SESSIONS = L({
  slug: 'fullstack-auth-sessions-httponly-csrf-rbac',
  title: 'Full-Stack Auth Architecture: `HttpOnly` Secure Cookies, Refresh Tokens, CSRF & RBAC',
  titleEn: 'Full-Stack Auth Architecture: `HttpOnly` Secure Cookies, Refresh Tokens, CSRF & RBAC',
  level: 'Intermediate',
  duration: '30 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani momwe React frontend ndi Express/API backend zimalankhulirana motetezeka: chifukwa chomwe `HttpOnly; Secure; SameSite=Lax` cookies imaposa kusunga JWT mu `localStorage`, CSRF prevention, ndi Refresh Token Rotation.',
  introEn: 'Master full-stack authentication security: why `HttpOnly; Secure; SameSite=Lax` cookies beat XSS-exposed `localStorage` tokens, Refresh Token Rotation with reuse detection, CSRF defenses, and end-to-end RBAC enforcement.',
  objectives: ['Kuteteza user session cookies ku XSS (`HttpOnly`) ndi CSRF (`SameSite`).', 'Kumvetsa Refresh Token Rotation ndi revocation.'],
  objectivesEn: ['Configure cookie security flags (`HttpOnly`, `Secure`, `SameSite`) properly.', 'Design short-lived access tokens paired with rotating refresh tokens.'],
  prerequisites: ['React + Express Basics'],
  explanationSections: [{ heading: 'Why `HttpOnly` Cookies Protect Users Better Than `localStorage`', headingEn: 'Cookie Security Flags & Token Rotation', body: 'Ngati third-party analytics script kapena XSS bug itenga JavaScript control, ikhoza kuwerenga `localStorage.getItem("token")` nthawi yomweyo. Cookie yokhala ndi `HttpOnly` siingawerengedwe ndi `document.cookie`! Phatikizani ndi `SameSite=Lax` ndi `Secure` kuti itumizidwe pa HTTPS yokha.', bodyEn: 'Any script on the page can read `localStorage`. Storing session/refresh credentials in `HttpOnly; Secure; SameSite=Lax` cookies blocks JS token theft completely while mitigating cross-site CSRF.' }],
  terminology: [{ term: 'HttpOnly Cookie', english: 'JS-Inaccessible Cookie Flag', chichewa: 'Cookie yomwe browser yokha imatumiza ku server koma JavaScript siingaone.' }],
  syntaxNotes: 'Set-Cookie: sid=abc; HttpOnly; Secure; SameSite=Lax; Path=/',
  syntaxNotesEn: 'Always hash password digests with Argon2id or bcrypt (cost >= 12) and never store raw refresh tokens in DB (store SHA-256 hashes).',
  codeExample: `// Session Cookie Security Inspector
function auditCookieFlags(flags) {
  const issues = [];
  if (!flags.httpOnly) issues.push("Missing HttpOnly (XSS can steal token)");
  if (!flags.secure) issues.push("Missing Secure (leaks over plain HTTP)");
  if (!["Lax", "Strict"].includes(flags.sameSite)) issues.push("Weak SameSite policy");
  return issues.length ? { safe: false, issues } : { safe: true, grade: "Production Ready" };
}

console.log("Weak Config:", auditCookieFlags({ httpOnly: false, secure: true, sameSite: "None" }));
console.log("Strong Config:", auditCookieFlags({ httpOnly: true, secure: true, sameSite: "Lax" }));`,
  lineByLine: [{ line: 'if (!flags.httpOnly)', meaning: 'Ikuyesa kuona ngati cookie ikubisika ku `document.cookie` scripts.', meaningEn: 'Verifies script-inaccessible protection against XSS token exfiltration.' }],
  expectedOutput: 'Weak Config: {"safe":false,"issues":["Missing HttpOnly...","Weak SameSite policy"]}\nStrong Config: {"safe":true,"grade":"Production Ready"}',
  practicalDemo: { scenarioTitle: 'Refresh Token Rotation Logic', scenarioTitleEn: 'Detecting Stolen Refresh Token Reuse', steps: ['Onani momwe token families zimatsekera account ngati token yakale ibwerezanso.'], stepsEn: ['Trace refresh token reuse detection cleanly.'], code: `const activeFamily = { currentId: "rt_2", usedIds: new Set(["rt_1"]) };\nconst presented = "rt_1";\nconsole.log(activeFamily.usedIds.has(presented) ? "REUSE ALERT: Revoke entire session family!" : "Rotate to rt_3");` },
  commonMistakes: ['Kusunga long-lived admin JWT ya masiku 30 mu `localStorage` popanda revocation mechanism.'],
  commonMistakesEn: ['Storing long-lived admin JWTs in `localStorage` without short expiry or server-side revocation.'],
  troubleshooting: [{ symptom: 'Frontend SPA cannot send cookie to API on different subdomain', cause: 'CORS missing `credentials: true` or `fetch` missing `credentials: "include"`.', fix: 'Set `credentials: "include"` on client fetches and explicit origin + `credentials: true` on backend CORS.' }],
  exercises: [{ prompt: 'Yesani `auditCookieFlags({ httpOnly: true, secure: false, sameSite: "Strict" })`.', solution: `console.log(auditCookieFlags({ httpOnly: true, secure: false, sameSite: "Strict" }));` }],
  quiz: [{ question: 'Cookie flag iti yomwe imaletsa `document.cookie` kuwerenga session ID mu JavaScript?', options: ['Secure', 'HttpOnly', 'Path=/'], correctIndex: 1, explanation: '`HttpOnly` hides the cookie completely from client-side JavaScript.' }],
  assessment: { title: 'Full-Stack Auth Audit', prompt: 'Fotokozani phindu la kusunga SHA-256 hash ya refresh token mu database m’malo mwa raw token.', passingCriteria: ['Protects active user sessions even if read-only DB backup leaks'] },
  furtherReading: ['OWASP Session Management Cheat Sheet'],
  references: [{ label: 'MDN Using HTTP Cookies', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies', type: 'Technical Reference' }]
})

const FULLSTACK_CACHING_DOCKER_CICD = L({
  slug: 'fullstack-db-pooling-redis-docker-cicd',
  title: 'Full-Stack Production: DB Connection Pooling, Redis Caching, Multi-Stage Docker & CI/CD',
  titleEn: 'Full-Stack Production: DB Connection Pooling, Redis Caching, Multi-Stage Docker & CI/CD',
  level: 'Professional',
  duration: '30 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kutumiza full-stack app mu production popanda downtime: PostgreSQL connection pools, Cache-Aside pattern ndi Redis, multi-stage `Dockerfile` yaying’ono, GitHub Actions CI/CD (lint -> test -> build), ndi zero-downtime schema migrations.',
  introEn: 'Ship resilient full-stack infrastructure: database connection pooling limits, Cache-Aside patterns with Redis TTL + invalidation, lean multi-stage Docker images, automated CI/CD pipelines (lint, typecheck, unit/E2E tests), and backward-compatible schema migrations.',
  objectives: ['Kugwiritsa ntchito Cache-Aside ndi TTL mu Redis.', 'Kumanga non-root multi-stage Docker containers ndi safe DB migrations.'],
  objectivesEn: ['Implement Cache-Aside reads with explicit invalidation on writes.', 'Design zero-downtime Expand-and-Contract schema migrations and CI pipelines.'],
  prerequisites: ['Full-Stack Auth & Node.js'],
  explanationSections: [{ heading: 'Expand-and-Contract Zero-Downtime Migrations & Cache-Aside', headingEn: 'Cache-Aside Pattern & Safe Production Deployments', body: 'Musachite `ALTER TABLE RENAME COLUMN` mwachindunji pomwe server yakale ikuyendabe — app idzagwa! Gwiritsani ntchito Expand-and-Contract: (1) Onjezerani column yatsopano; (2) Lembetsani ku zonse ziwiri; (3) Tumizani code yatsopano; (4) Chotsani column yakale. Ndiponso pa Redis Cache-Aside: fufuzani Redis poyamba; ngati yasowa (miss), werengani DB ndi kusunga ndi TTL.', bodyEn: 'Never run breaking column renames while v1 containers still handle traffic. Follow Expand-and-Contract migrations so rolling updates work smoothly. Always bound Redis caches with finite TTLs and invalidate keys on mutations.' }],
  terminology: [{ term: 'Multi-Stage Dockerfile', english: 'Layered Container Build', chichewa: 'Dockerfile yomwe imachita build mu stage imodzi kenako n’kutengera dist/ yokha ku final image yaying’ono.' }],
  syntaxNotes: 'FROM node:22-alpine AS builder -> RUN npm ci && npm run build -> FROM node:22-alpine (dist/ only)',
  syntaxNotesEn: 'Run containers as a non-root user (`USER node`) and never bake `.env` secrets into Docker layers.',
  codeExample: `// Cache-Aside Read-Through Pattern Simulation
const redis = new Map();
let dbQueries = 0;

function getCourseSummary(slug) {
  const key = "course:" + slug;
  if (redis.has(key)) return { source: "REDIS_CACHE_HIT", data: redis.get(key) };
  dbQueries++;
  const fresh = { slug, modules: 6, updated: "2026-12-02" };
  redis.set(key, fresh);
  return { source: "POSTGRES_DB_MISS", data: fresh };
}

console.log(getCourseSummary("typescript"));
console.log(getCourseSummary("typescript"));
console.log("Total DB Hits:", dbQueries);`,
  lineByLine: [{ line: 'if (redis.has(key)) return { source: "REDIS_CACHE_HIT" }', meaning: 'Request yachiwiri sifikanso ku database — imabwezeredwa mu sub-millisecond.', meaningEn: 'Serves repeat reads instantaneously from in-memory cache.' }],
  expectedOutput: '{"source":"POSTGRES_DB_MISS",...}\n{"source":"REDIS_CACHE_HIT",...}\nTotal DB Hits: 1',
  practicalDemo: { scenarioTitle: 'CI/CD Pipeline Gate Order', scenarioTitleEn: 'Automated Production CI Gate Simulation', steps: ['Onani ndondomeko ya GitHub Actions deploy isanakweze ku server.'], stepsEn: ['Trace ordered CI checks catching regressions before deployment.'], code: `const gates = ["1. npm ci", "2. eslint + tsc", "3. vitest unit tests", "4. npm run build", "5. playwright smoke", "6. zero-downtime deploy"];\nconsole.log(gates);` },
  commonMistakes: ['Kuyika `COPY .env .` mkati mwa `Dockerfile` zomwe zimaulula database passwords kwa aliyense wokhala ndi Docker image!'],
  commonMistakesEn: ['Baking `.env` secrets into a Docker image via `COPY . .` instead of injecting runtime secrets.'],
  troubleshooting: [{ symptom: 'Docker image weighs 1.4GB and deploys take 6 minutes', cause: 'Single-stage build included `devDependencies`, build caches, and full Debian base.', fix: 'Switch to multi-stage `node:22-alpine` copying only production deps and compiled `dist/`.' }],
  exercises: [{ prompt: 'Wonjezerani function `invalidateCourse(slug)` yomwe imachotsa key mu `redis`.', solution: `function invalidateCourse(slug){ redis.delete("course:" + slug); }` }],
  quiz: [{ question: 'Chifukwa chiyani multi-stage `Dockerfile` imagwiritsidwa ntchito pa TypeScript/React full-stack apps?', options: ['Imawonjezera CSS', 'Imatenga build output yokha ku final image yaying’ono komanso yotetezeka', 'Imachotsa PostgreSQL'], correctIndex: 1, explanation: 'Multi-stage builds discard dev compilers/toolchains from the final runtime container.' }],
  assessment: { title: 'Production Architecture Audit', prompt: 'Fotokozani masitepe anayi a Expand-and-Contract zero-downtime DB migration.', passingCriteria: ['Add new column -> dual-write/backfill -> deploy readers -> drop old column'] },
  furtherReading: ['Docker Multi-Stage Builds & Twelve-Factor App'],
  references: [{ label: '12-Factor App Methodology', url: 'https://12factor.net/', type: 'Technical Reference' }]
})

const VUE_SSR_TESTING_PERF = L({
  slug: 'vue-transitions-testing-ssr-performance',
  title: 'Vue 3 Production: `<Transition>`, `KeepAlive`, Component Testing & Bundle Tuning',
  titleEn: 'Vue 3 Production: `<Transition>`, `KeepAlive`, Component Testing & Bundle Tuning',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kukulitsa UI ya Vue 3 popanda kuchedwetsa mafoni: `<Transition>`, `<KeepAlive>` pa multi-step forms, Vitest component testing (`mount`), ndi `shallowRef` pa big tables.',
  introEn: 'Ship fast, resilient Vue 3 apps: `<Transition>`, `<KeepAlive>` caching for wizard tabs, Vitest `@vue/test-utils` component tests, and `shallowRef()` optimization for large read-only datasets.',
  objectives: ['Kusunga tab form inputs pogwiritsa ntchito `<KeepAlive>`.', 'Kuchepetsa Proxy overhead pa large read-only lists ndi `shallowRef()`.'],
  objectivesEn: ['Preserve inactive tab state cleanly using `<KeepAlive>` filters.', 'Eliminate deep Proxy tracking overhead with `shallowRef()` on large catalogs.'],
  prerequisites: ['Vue 3 Composition API'],
  explanationSections: [{ heading: 'When `shallowRef()` Saves Mobile Memory', headingEn: 'Vue 3 Performance Tuning (`shallowRef` & `v-memo`)', body: 'Ngati mukukoka zinthu 5,000 kuchokera ku database pa read-only report, `ref()` imayika Proxy pa property iliyonse! Gwiritsani ntchito `shallowRef(rows)` kuti Vue iyang’ane kusintha kwa array reference yokha — zero deep overhead!', bodyEn: '`shallowRef()` only tracks `.value` reassignment without deeply wrapping 5,000 immutable rows in ES Proxies. Pair with `<KeepAlive include="FilterStep">` so users never lose form progress switching tabs.' }],
  terminology: [{ term: 'shallowRef()', english: 'Shallow Reactive Ref', chichewa: 'Ref yomwe imayang’ana kusintha kwa `.value` yokha popanda kuyang’ana zinthu zakuya mkati mwa array.' }],
  syntaxNotes: 'const bigCatalog = shallowRef([]); // replace entire array: bigCatalog.value = nextRows;',
  syntaxNotesEn: 'Use `<KeepAlive :max="5">` to prevent unbounded cached component RAM growth.',
  codeExample: `// Comparing deep tracking cost vs shallowRef top-level replace pattern
const catalogRows = [
  { id: 1, topic: "Vue Transitions", sizeBytes: 120 },
  { id: 2, topic: "shallowRef Perf", sizeBytes: 120 }
];
function replaceShallowRef(refBox, nextArray) {
  refBox.value = nextArray;
  return refBox.value.length;
}
const state = { value: [] };
console.log("Shallow Catalog Updated Count:", replaceShallowRef(state, catalogRows));`,
  lineByLine: [{ line: 'refBox.value = nextArray', meaning: 'Ikusintha reference pamwamba kokha mu O(1) popanda deep traversal.', meaningEn: 'Replaces top-level `.value` cleanly in O(1) time.' }],
  expectedOutput: 'Shallow Catalog Updated Count: 2',
  practicalDemo: { scenarioTitle: 'KeepAlive Cache Bound Strategy', scenarioTitleEn: 'Bounding Cached Tab Components with :max', steps: ['Onani mmene `:max="4"` imasungira tabs zinayi zakale zokha mu RAM.'], stepsEn: ['Verify LRU component cache cap simulation cleanly.'], code: `const cache = ["TabA", "TabB", "TabC", "TabD"];\ncache.shift();\ncache.push("TabE");\nconsole.log("Bounded KeepAlive Tabs:", cache);` },
  commonMistakes: ['Kusintha `bigRef.value[0].price = 99` pamene mukugwiritsa ntchito `shallowRef` — UI siidzasintha chifukwa reference yokha ndi yomwe imayendetsedwa!'],
  commonMistakesEn: ['Mutating nested fields inside a `shallowRef()` value instead of assigning a fresh `.value` reference.'],
  troubleshooting: [{ symptom: 'Tab state resets to blank every time user switches route tabs', cause: 'Child tab unmounts cleanly by default without `<KeepAlive>`.', fix: 'Wrap dynamic tab component in `<KeepAlive :max="5">`.' }],
  exercises: [{ prompt: 'Onjezerani row yachitatu mu `catalogRows` ndi kuyesa `replaceShallowRef`.', solution: `catalogRows.push({ id: 3, topic: "KeepAlive", sizeBytes: 120 });` }],
  quiz: [{ question: 'Chida chiti cha Vue 3 chimapewa kuika deep Proxy pa array ya ma records 10,000 a read-only?', options: ['reactive()', 'shallowRef()', 'watchEffect()'], correctIndex: 1, explanation: '`shallowRef()` tracks only `.value` reassignment without wrapping nested objects.' }],
  assessment: { title: 'Vue Performance Audit', prompt: 'Fotokozani ubwino wa `<KeepAlive :max="5">` pa multi-step forms.', passingCriteria: ['Retains active DOM/state across tab switches while bounding RAM'] },
  furtherReading: ['Vue.js 3 Performance & Built-in Components Docs'],
  references: [{ label: 'Vue.js Performance Guide', url: 'https://vuejs.org/guide/best-practices/performance.html', type: 'Technical Reference' }]
})

const ANGULAR_ROUTER_INTERCEPTORS_SSR = L({
  slug: 'angular-router-guards-interceptors-ssr',
  title: 'Angular Architecture: Functional Interceptors, Route Guards (`CanActivateFn`) & Hydration',
  titleEn: 'Angular Architecture: Functional Interceptors, Route Guards (`CanActivateFn`) & Hydration',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'typescript',
  introduction: 'Phunzirani momwe Angular imagwirizanitsira security ndi liwiro: Functional HTTP Interceptors (kuyika Auth tokens), Route Guards (`CanActivateFn`), lazy-loaded `loadComponent`, ndi Incremental SSR Hydration.',
  introEn: 'Master Angular routing & transport infrastructure: functional `HttpInterceptorFn` auth injection, `CanActivateFn` guards returning `UrlTree` redirects, route `loadComponent` splitting, and SSR non-destructive hydration.',
  objectives: ['Kulemba functional `CanActivateFn` yoteteza routes.', 'Kugwiritsa ntchito `loadComponent` kuchepetsa initial bundle size.'],
  objectivesEn: ['Protect routes cleanly using functional `CanActivateFn` guards.', 'Attach auth headers centrally in functional `HttpInterceptorFn` pipelines.'],
  prerequisites: ['Angular Standalone & Signals'],
  explanationSections: [{ heading: 'Functional Interceptors Replace Verbose Classes', headingEn: 'HTTP Interceptor Pipelines & Route Security Guards', body: 'Mu Angular yamakono, HTTP interceptor ndi function yosalira `NgModule` yomwe imalandira `(req, next)` ndikuphatikiza `Authorization: Bearer ...` pa ma calls onse! Komanso `loadComponent: () => import(...)` imatsegula code ya page pamene user wakanikiza link yokha.', bodyEn: 'Functional interceptors (`HttpInterceptorFn`) let you attach auth headers, retry transient 503s cleanly, and normalize error notifications in one place without boilerplate classes.' }],
  terminology: [{ term: 'HttpInterceptorFn', english: 'Functional HTTP Middleware', chichewa: 'Function ya Angular yomwe imayang’ana kapena kusintha HTTP request iliyonse isanatumizidwe.' }],
  syntaxNotes: 'export const authGuard: CanActivateFn = () => inject(Auth).ok() || createUrlTree(["/login"]);',
  syntaxNotesEn: 'Keep guards decoupled from UI components by checking lightweight Signal-backed auth stores via `inject()`.',
  codeExample: `interface RouteCheck {
  path: string;
  authenticated: boolean;
}
function canActivateRoute(check: RouteCheck): string {
  if (!check.authenticated) return "UrlTree -> /login?redirect=" + check.path;
  return "ALLOW_ACTIVATE:" + check.path;
}
console.log(canActivateRoute({ path: "/learn/certificates", authenticated: false }));
console.log(canActivateRoute({ path: "/learn/certificates", authenticated: true }));`,
  lineByLine: [{ line: 'canActivateRoute(check: RouteCheck)', meaning: 'Ikufanizira `CanActivateFn` yomwe imatumiza URL redirect m’malo mwa component yolakwika.', meaningEn: 'Mirrors Angular functional guard returning allow boolean or redirect UrlTree.' }],
  expectedOutput: 'UrlTree -> /login?redirect=/learn/certificates\nALLOW_ACTIVATE:/learn/certificates',
  practicalDemo: { scenarioTitle: 'Lazy Component Chunk Splitting', scenarioTitleEn: 'Measuring Lazy vs Eager Bundle Impact', steps: ['Onani kukula kwa JS yotsitsidwa poyamba pamene admin modules zili lazy-loaded.'], stepsEn: ['Compute mobile download savings via lazy route splitting.'], code: `const eagerKb: number = 640;\nconst splitInitialKb: number = 185;\nconsole.log("Mobile 3G Payload Saved KB:", eagerKb - splitInitialKb);` },
  commonMistakes: ['Kugwiritsa ntchito `AuthGuard` client-side ngati chokha chotetezera admin data (backend API iyeneranso kuyang’ana JWT/session nthawi zonse!).'],
  commonMistakesEn: ['Treating Angular `CanActivateFn` route guards as real security without server-side API authorization!'],
  troubleshooting: [{ symptom: 'Authorization header added to external third-party CDN requests, causing CORS error', cause: 'Interceptor attached private Bearer token to every outbound URL blindly.', fix: 'Only clone auth headers onto requests matching your trusted API base URL prefix.' }],
  exercises: [{ prompt: 'Yesani `canActivateRoute({ path: "/admin", authenticated: false })`.', solution: `console.log(canActivateRoute({ path: "/admin", authenticated: false }));` }],
  quiz: [{ question: 'Chifukwa chiyani HTTP Auth Interceptor iyenera kuyang’ana URL domain isanaike Bearer token header?', options: ['Imawotcha RAM', 'Kupewa kutumiza secret auth token ya kampani ku third-party domains zakunja', 'Imasintha CSS'], correctIndex: 1, explanation: 'Unscoped interceptors can leak internal Bearer tokens or break CORS preflights on third-party URLs.' }],
  assessment: { title: 'Angular Routing Check', prompt: 'Fotokozani kusiyana kwa `loadComponent` ndi eager component import.', passingCriteria: ['Dynamic ES chunk loaded on navigation vs bundled into initial main.js'] },
  furtherReading: ['Angular.dev Routing Guards & HTTP Interceptors'],
  references: [{ label: 'Angular Routing Reference', url: 'https://angular.dev/guide/routing', type: 'Technical Reference' }]
})

const EXPRESS_TESTING_SHUTDOWN = L({
  slug: 'express-testing-streaming-graceful-shutdown',
  title: 'Express Operations: Supertest Integration, Request Logging & Graceful `SIGTERM` Shutdown',
  titleEn: 'Express Operations: Supertest Integration, Request Logging & Graceful `SIGTERM` Shutdown',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kulemba Express API yosalephera pa deploy: kuyesa routes ndi Supertest popanda kusokoneza DB, Structured Request IDs, ndi `SIGTERM` Graceful Shutdown yomwe imamaliza ma requests omwe ali mkati musanatseke server.',
  introEn: 'Prepare Express services for real traffic: Supertest HTTP integration testing exporting `app` cleanly separated from `listen()`, request correlation ID logging, and `SIGTERM` graceful draining of active sockets and database pools.',
  objectives: ['Kulekanitsa `app.ts` (Express instance) ndi `server.ts` (`app.listen`) pa Supertest.', 'Kumaliza active requests ndi database pool pa `SIGTERM` deploy.'],
  objectivesEn: ['Decouple Express `app` export from `.listen()` for clean integration tests.', 'Handle `SIGTERM` gracefully by closing HTTP server and SQL pools cleanly.'],
  prerequisites: ['Express Routing & Validation'],
  explanationSections: [{ heading: 'Export `app` Separately from `listen()` & Drain on `SIGTERM`', headingEn: 'Testable Express Apps & Zero-Drop Shutdowns', body: 'Mukayika `app.listen(3000)` mkati mwa `app.js` yomweyo, integration test imatenga port nthawi zonse! Gawani: `app.js` ipange `export default app`, kenako `server.js` iitane `server.listen(PORT)`. Deploy ikatumiza `SIGTERM`, yitanani `server.close(() => dbPool.end())`!', bodyEn: 'Separate Express middleware/route setup (`app.ts`) from TCP port binding (`server.ts`) so Supertest tests run directly against `app`. On `SIGTERM`, call `server.close()` first so in-flight mobile money requests finish before DB pools close.' }],
  terminology: [{ term: 'Graceful Shutdown', english: 'Zero-Drop Process Exit', chichewa: 'Kutseka server modekha pambuyo pomaliza ma requests omwe anali mkati ndi kutseka database pool.' }],
  syntaxNotes: 'process.on("SIGTERM", () => server.close(async () => { await pool.end(); process.exit(0); }));',
  syntaxNotesEn: 'Attach an HTTP timeout safeguard (`setTimeout(...).unref()`) so hung keep-alive sockets never stall deploys forever.',
  codeExample: `// Simulating Zero-Drop Graceful Drain Sequence
const shutdownLog = [];
function onSigterm(inFlightCount) {
  shutdownLog.push("1. Stop accepting new HTTP connections");
  shutdownLog.push("2. Drain " + inFlightCount + " in-flight requests cleanly");
  shutdownLog.push("3. Close Postgres/SQLite pool");
  shutdownLog.push("4. Exit cleanly (code 0)");
  return shutdownLog;
}
console.log(onSigterm(3));`,
  lineByLine: [{ line: 'Drain 3 in-flight requests', meaning: 'Ma HTTP requests omwe anali mkati amamalizidwa asanatseke DB connection.', meaningEn: 'Prevents half-written orders when Cloud Run/Docker swaps container revisions.' }],
  expectedOutput: '["1. Stop accepting new HTTP connections","2. Drain 3 in-flight requests cleanly","3. Close Postgres/SQLite pool","4. Exit cleanly (code 0)"]',
  practicalDemo: { scenarioTitle: 'Correlation Request-ID Log Envelope', scenarioTitleEn: 'Tracing Logs Across Services with Request IDs', steps: ['Onani momwe structured JSON logs zimathetsa debugging ya bugs.'], stepsEn: ['Generate structured JSON log lines with `requestId` and `durationMs`.'], code: `const entry = { ts: "2026-12-02T10:00:00Z", reqId: "req_981a", method: "POST", path: "/api/enroll", status: 201, ms: 18 };\nconsole.log(JSON.stringify(entry));` },
  commonMistakes: ['Kuitana `process.exit(0)` nthawi yomweyo pa `SIGTERM` musanamalize active SQL writes (mabwera 502 Bad Gateway!).'],
  commonMistakesEn: ['Calling `process.exit(0)` immediately on `SIGTERM` instead of waiting for `server.close()` to drain open responses.'],
  troubleshooting: [{ symptom: 'Deploy restarts trigger 502 Bad Gateway errors for 5 seconds', cause: 'Express process terminated immediately without graceful drain or pre-stop sleep.', fix: 'Stop new keep-alive requests with `server.close()`, drain DB pool, then exit 0.' }],
  exercises: [{ prompt: 'Onjezerani `userId` (safe internal ID, osati password!) ku JSON log `entry` pamwambapa.', solution: `const entry = { reqId: "req_981a", userId: "usr_44", status: 201 }; console.log(entry);` }],
  quiz: [{ question: 'Chifukwa chiyani tikulekanitsa `app.ts` ndi `server.ts` (`app.listen`) mu Express?', options: ['Kusintha CSS', 'Kuti integration tests za Supertest zitumize requests ku `app` popanda port conflict', 'Kuti Express igwire mu Python'], correctIndex: 1, explanation: 'Keeping `.listen()` in `server.ts` lets test suites import `app` cleanly.' }],
  assessment: { title: 'Express Operations Audit', prompt: 'Fotokozani ndondomeko ya `SIGTERM` graceful shutdown.', passingCriteria: ['Stop accepting new -> drain in-flight HTTP -> close DB pool -> exit(0)'] },
  furtherReading: ['Express Production Performance & Reliability'],
  references: [{ label: 'Node.js Process Signal Events', url: 'https://nodejs.org/api/process.html#signal-events', type: 'Technical Reference' }]
})

const REST_VERSIONING_RATELIMITS_OBS = L({
  slug: 'rest-versioning-rate-limits-observability',
  title: 'REST API Governance: URI Versioning (`/v1/`), Rate-Limit Headers & Traceability',
  titleEn: 'REST API Governance: URI Versioning (`/v1/`), Rate-Limit Headers & Traceability',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kusunga REST API yanu osaswa ma mobile apps akale a ogwiritsa ntchito: Backward-Compatible additive changes, `/api/v1/` -> `/v2/` sunset headers, standard `RateLimit-*` + `Retry-After` headers, ndi Correlation Trace IDs.',
  introEn: 'Evolve public and mobile REST APIs without breaking older clients: safe additive evolution vs `/v1`/`/v2` URI versioning, IETF `RateLimit-*` + `Retry-After` backoff headers, `Deprecation`/`Sunset` headers, and request trace IDs.',
  objectives: ['Kudziwa zosintha zomwe siziswa clients (additive fields) vs breaking changes (v2).', 'Kutumiza `429 Too Many Requests` yokhala ndi `Retry-After` seconds.'],
  objectivesEn: ['Distinguish non-breaking additive fields from breaking schema changes requiring `/v2`.', 'Return standard `Retry-After` and `RateLimit-Remaining` response headers.'],
  prerequisites: ['REST Pagination & Idempotency'],
  explanationSections: [{ heading: 'Additive Changes vs Breaking `/v2/` Versions', headingEn: 'Backward Compatibility & Standard Rate-Limit Headers', body: 'Simufunikira kupanga `/v2` nthawi iliyonse — kuwonjezera field yatsopano mu JSON response (e.g. `instructorBio`) **sikuphwanya** mobile apps! Koma kusintha dzina la field yakale (`price` -> `amount_mwk`) kapena type (`string` -> `number`) ndi **Breaking Change** yofuna `/api/v2/`! Nthawi zonse ikani `Retry-After` pa `429` kuti clients adziwe nthawi yoyesanso.', bodyEn: 'Additive optional JSON response fields keep older Android/iOS builds working seamlessly. Renaming keys, changing types, or making optional inputs mandatory are breaking changes requiring a new version prefix and `Deprecation` / `Sunset` headers.' }],
  terminology: [{ term: 'Breaking API Change', english: 'Backward-Incompatible Change', chichewa: 'Kusintha komwe kumapangitsa ma mobile apps kapena clients akale omwe sanasinthidwe kugwa.' }],
  syntaxNotes: 'HTTP/1.1 429 Too Many Requests | Retry-After: 30 | RateLimit-Remaining: 0',
  syntaxNotesEn: 'Publish explicit `Sunset` dates alongside `/v1` responses months before decommissioning an old API version.',
  codeExample: `function classifyApiChange(change) {
  if (change.type === "ADD_OPTIONAL_RESPONSE_FIELD") return "NON-BREAKING -> Keep /api/v1";
  if (change.type === "RENAME_KEY" || change.type === "REQUIRE_NEW_PARAM") {
    return "BREAKING -> Ship /api/v2 + Sunset header on /api/v1";
  }
  return "Review contract carefully";
}
console.log("Add field:", classifyApiChange({ type: "ADD_OPTIONAL_RESPONSE_FIELD" }));
console.log("Rename key:", classifyApiChange({ type: "RENAME_KEY" }));`,
  lineByLine: [{ line: 'ADD_OPTIONAL_RESPONSE_FIELD', meaning: 'Ma apps akale amanyalanyaza keys zatsopano zomwe sazigwiritsa ntchito.', meaningEn: 'Safe additive evolution preserves backward client compatibility.' }],
  expectedOutput: 'Add field: NON-BREAKING -> Keep /api/v1\nRename key: BREAKING -> Ship /api/v2 + Sunset header on /api/v1',
  practicalDemo: { scenarioTitle: 'Standard 429 Rate-Limit Envelope', scenarioTitleEn: 'Formatting Client-Friendly 429 Responses', steps: ['Onani headers zomwe zimathandiza mobile app kudikira modekha.'], stepsEn: ['Verify 429 RFC Problem JSON + `Retry-After` payload cleanly.'], code: `console.log({ status: 429, headers: { "Retry-After": "15", "RateLimit-Remaining": "0" }, body: { title: "Too Many Requests", retrySeconds: 15 } });` },
  commonMistakes: ['Kuchotsa kapena kusintha JSON field dzina pa live `/api/v1` endpoint pamene ma mobile apps akale akugwirabe ntchito!'],
  commonMistakesEn: ['Removing or renaming JSON response properties in place on an active `/v1` API.'],
  troubleshooting: [{ symptom: 'Client keeps retrying failed 429 immediately in tight loop', cause: 'No `Retry-After` header or exponential jitter guidance.', fix: 'Return `429` with `Retry-After: N` seconds and document exponential backoff.' }],
  exercises: [{ prompt: 'Yesani `classifyApiChange({ type: "REQUIRE_NEW_PARAM" })`.', solution: `console.log(classifyApiChange({ type: "REQUIRE_NEW_PARAM" }));` }],
  quiz: [{ question: 'Ndi kusintha kuti komwe NDI "Breaking Change" yomwe imafuna `/v2` yatsopano?', options: ['Kuwonjezera optional field mu JSON output', 'Kusintha field `total` kuchoka ku integer kupita ku formatted string `"MWK 500"`', 'Kuwonjezera endpoint yatsopano'], correctIndex: 1, explanation: 'Changing an existing property type breaks strict parsers/clients expecting a number.' }],
  assessment: { title: 'REST Governance Audit', prompt: 'Tchulani headers ziwiri zofunika pa HTTP 429 response.', passingCriteria: ['Retry-After and RateLimit-Remaining'] },
  furtherReading: ['Stripe API Versioning & RFC 9110'],
  references: [{ label: 'IETF RateLimit Header Draft', url: 'https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/', type: 'Technical Reference' }]
})

const FULLSTACK_QUEUES_WS_OBSERVABILITY = L({
  slug: 'fullstack-background-queues-websockets-observability',
  title: 'Full-Stack Async Jobs: Transactional Outbox, BullMQ Queues, WebSockets & Telemetry',
  titleEn: 'Full-Stack Async Jobs: Transactional Outbox, BullMQ Queues, WebSockets & Telemetry',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Musapangitse wogwiritsa ntchito kudikira sekondi 8 pa `/checkout` pamene mukupanga PDF receipt ndi kutumiza email! Phunzirani kutumiza background work ku Worker Queues, **Transactional Outbox** pattern, WebSockets real-time updates, ndi OpenTelemetry trace IDs.',
  introEn: 'Keep HTTP API responses under 150ms: offload slow emails, PDF invoices, and SMS alerts onto persistent Worker Queues using the Transactional Outbox pattern, push live completion updates via WebSockets/SSE, and trace flows cleanly end-to-end.',
  objectives: ['Kupewa slow synchronous SMTP/PDF waits mkati mwa HTTP POST handlers.', 'Kugwiritsa ntchito Transactional Outbox kupewa lost background events DB itagwa.'],
  objectivesEn: ['Offload slow side-effects into durable retryable job queues.', 'Eliminate dual-write database-vs-queue drift using the Transactional Outbox pattern.'],
  prerequisites: ['Full-Stack Auth & Node.js'],
  explanationSections: [{ heading: 'Never Lose Events: The Transactional Outbox Pattern', headingEn: 'Offloading Slow Side Effects & Transactional Outbox Safety', body: 'Ngati mutapanga `INSERT INTO payments` kenako n’kugwa network musanayike job mu Redis/BullMQ, kasitomala walipira koma salandira receipt! Ndi **Transactional Outbox**, mumalemba payment ndi `outbox_events` row MKATI mwa SQL Transaction imodzi — worker idzatumiza mosalephera!', bodyEn: 'Dual-writing to PostgreSQL and an external Redis queue risks half-completed crashes. Record the outbox job inside the exact same ACID database transaction (`outbox_events`), then let a worker relay pending jobs idempotently with retries and dead-letter queues.' }],
  terminology: [{ term: 'Transactional Outbox', english: 'Atomic Event Relay Table', chichewa: 'Kulemba event mu database transaction yomweyo ndi record ya business kuti ntchito yakumbuyo isatayike.' }],
  syntaxNotes: 'BEGIN; INSERT INTO orders ...; INSERT INTO outbox (event_type, payload) ...; COMMIT;',
  syntaxNotesEn: 'Design background email/SMS/webhook workers to be idempotent in case a job runs twice after transient failure.',
  codeExample: `// Simulating Transactional Outbox Atomic Commit + Worker Relay
const db = { orders: [], outbox: [] };

function placeOrderAtomic(orderId, studentEmail) {
  db.orders.push({ orderId, studentEmail, status: "PAID" });
  db.outbox.push({ id: "evt_" + orderId, type: "SEND_RECEIPT_PDF", processed: false });
  return { httpStatus: 202, message: "Order accepted; receipt arriving shortly." };
}

console.log(placeOrderAtomic(901, "phiri@mw.edu"));
console.log("Outbox Pending Jobs:", db.outbox.filter(j => !j.processed));`,
  lineByLine: [{ line: 'db.orders.push(...); db.outbox.push(...);', meaning: 'Zonse ziwiri zimalembedwa pamodzi — palibe imodzi yomwe ingapulumuke yokha.', meaningEn: 'Mirrors atomic SQL transaction committing domain row + queued outbox event together.' }],
  expectedOutput: '{"httpStatus":202,"message":"Order accepted; receipt arriving shortly."}\nOutbox Pending Jobs: [{"id":"evt_901","type":"SEND_RECEIPT_PDF","processed":false}]',
  practicalDemo: { scenarioTitle: 'Retry Backoff with Dead-Letter Queue (DLQ)', scenarioTitleEn: 'Exponential Backoff Before Moving Poison Jobs to DLQ', steps: ['Onani masekondi odikira a retry 1, 2, 3 isanapite ku Dead-Letter Queue.'], stepsEn: ['Trace exponential job retry schedule cleanly.'], code: `const backoffSeconds = [1, 2, 3].map(attempt => Math.pow(2, attempt) * 5);\nconsole.log("Worker Retry Schedule (sec):", backoffSeconds, "-> then move to DLQ");` },
  commonMistakes: ['Kuyika `await sendWelcomeEmail()` (yomwe imatenga 3 seconds pa SMTP!) mkati mwa `/api/register` HTTP response path.'],
  commonMistakesEn: ['Awaiting slow third-party SMTP/SMS webhooks inside user-facing HTTP request latency paths.'],
  troubleshooting: [{ symptom: 'User paid via Airtel Money webhook, but course activation email never triggered', cause: 'App crashed after SQL commit before pushing to separate Redis queue.', fix: 'Persist event in DB `outbox` table inside the same transaction and poll/relay safely.' }],
  exercises: [{ prompt: 'Sinthani job `"evt_901"` kukhala `processed: true` ndikuonanso pending jobs.', solution: `db.outbox[0].processed = true;\nconsole.log(db.outbox.filter(j => !j.processed));` }],
  quiz: [{ question: 'Chifukwa chiyani tikugwiritsa ntchito **Transactional Outbox** poyerekeza ndi kulemba SQL kenako Redis queue?', options: ['Imasankha CSS', 'Imateteza ku split crash (DB yapita koma queue yalephera) polemba zonse mu transaction imodzi', 'Imachotsa WebSockets'], correctIndex: 1, explanation: 'Writing domain state and outbox row inside one ACID transaction eliminates lost events.' }],
  assessment: { title: 'Async Full-Stack Audit', prompt: 'Fotokozani ntchito ya Dead-Letter Queue (DLQ).', passingCriteria: ['Holds repeatedly failing jobs safely for inspection without blocking healthy queue traffic'] },
  furtherReading: ['Microservices.io: Transactional Outbox Pattern'],
  references: [{ label: 'MDN WebSockets API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API', type: 'Technical Reference' }]
})

export const WEBDEV_STACK_PATCHES = {
  react: {
    extraModules: [
      {
        id: 'react-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: Maziko a React — JSX, Props, Stable Keys & Controlled Forms',
        titleEn: 'Module 1: React Core — JSX, Props, List Keys & Controlled Forms',
        summary: 'Component trees, `props`, `key={item.id}`, ndi two-way controlled inputs.',
        summaryEn: 'JSX rules, immutable top-down props, stable keys, and controlled form state.',
        lessons: [REACT_JSX_PROPS_FORMS]
      },
      {
        id: 'react-mod-state',
        tier: 'Intermediate',
        title: 'Gawo 2: React State & Side Effects (`useState`, `useEffect`)',
        titleEn: 'Module 2: State & Effects — Component Lifecycle, `useState` & `useEffect`',
        summary: 'Immutable updates, dependency arrays & avoiding stale closures cleanly.',
        summaryEn: 'Declarative state transitions, effect dependencies, and lifecycle synchronization.',
        lessons: ['hooks', REACT_THINKING_LIFTING_STATE]
      },
      {
        id: 'react-mod-hooks',
        tier: 'Advanced',
        title: 'Gawo 3: `useReducer`, `useRef`, Custom Hooks, Split Contexts & `AbortController`',
        titleEn: 'Module 3: Scalable React — `useReducer`, Custom Hooks & `AbortController`',
        summary: 'Predictable reducers, custom `use*` hooks, Context splitting & fetch cleanup.',
        summaryEn: 'Reducers, refs, custom hooks, split Contexts, and race-free fetch cancellation.',
        lessons: [REACT_CONTEXT_ROUTER_ASYNC]
      },
      {
        id: 'react-mod-perf',
        tier: 'Professional',
        title: 'Gawo 4: React 19 Architecture — Derived State, Error Boundaries & Zero Render Loops',
        titleEn: 'Module 4: Senior React — Derived State, Error Boundaries & Lazy Suspense',
        summary: 'Derived render values, Error Boundaries, `React.lazy`/`Suspense` & preventing `Maximum update depth`.',
        summaryEn: 'Deriving state cleanly during render, Error Boundaries, and route code splitting.',
        lessons: ['react-performance-and-effect-hygiene', REACT_ERROR_BOUNDARIES_LAZY]
      }
    ]
  },

  vue: {
    extraModules: [
      {
        id: 'vue-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: Vue 3 Composition Fundamentals & SFC Structure',
        titleEn: 'Module 1: Vue 3 Foundations — `<script setup>`, Templates & Event Binding',
        summary: 'Declarative templates, props/emits & Single-File Component fundamentals.',
        summaryEn: 'SFC structure, props/emits contracts, and reactive template bindings.',
        lessons: ['vue-composition-basics', VUE_SLOTS_WATCHERS_CUSTOM_VMODEL]
      },
      {
        id: 'vue-mod-reactivity',
        tier: 'Intermediate',
        title: 'Gawo 2: Directives (`v-if`/`v-for`/`v-model`), Proxy `ref`/`reactive` & `computed`',
        titleEn: 'Module 2: Vue Reactivity — Directives, Proxy `ref()`/`reactive()` & `computed()`',
        summary: '`v-if` vs `v-show`, `v-for :key`, `ref()` vs `reactive()` & cached `computed()`.',
        summaryEn: 'Proxy reactivity internals, two-way bindings, and derived computed refs.',
        lessons: [VUE_DIRECTIVES_REACTIVITY]
      },
      {
        id: 'vue-mod-perf',
        tier: 'Advanced',
        title: 'Gawo 3: Vue Production — `<KeepAlive>`, `shallowRef()`, Testing & Nuxt SSR Hydration',
        titleEn: 'Module 3: Vue Optimization — `<KeepAlive>`, `shallowRef()`, Testing & Hydration',
        summary: 'Preserving multi-step form state cleanly, skipping deep Proxy overhead & SSR hydration.',
        summaryEn: 'Component caching, `shallowRef()`, Vitest component checks, and hydration parity.',
        lessons: [VUE_SSR_TESTING_PERF, VUE_TESTING_PINIA_HYDRATION]
      },
      {
        id: 'vue-mod-scale',
        tier: 'Professional',
        title: 'Gawo 4: Composables, Pinia Stores, Vue Router Guards & Lazy Chunks',
        titleEn: 'Module 4: Vue Architecture — Composables, Pinia Stores & Router Auth Guards',
        summary: 'Reusable `use*` composables, Pinia `storeToRefs`, `beforeEach` guards & lazy routes.',
        summaryEn: 'Modular Composables, Pinia setup stores, route guards, and dynamic imports.',
        lessons: [VUE_COMPOSABLES_PINIA_ROUTER]
      }
    ]
  },

  angular: {
    extraModules: [
      {
        id: 'ng-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: Angular Components, Dependency Injection & Templates',
        titleEn: 'Module 1: Angular Core — Standalone Architecture, Components & DI Basics',
        summary: 'Modular component tree, TypeScript decorators & clean service injection.',
        summaryEn: 'Standalone component templates, data binding, and core Dependency Injection.',
        lessons: ['angular-components-di', ANGULAR_TEMPLATES_PIPES_SIGNALS]
      },
      {
        id: 'ng-mod-signals',
        tier: 'Intermediate',
        title: 'Gawo 2: Modern Angular 18+ — `@if`/`@for ... track`, `@defer` & Signals',
        titleEn: 'Module 2: Fine-Grained Angular — Built-In Control Flow & Reactive Signals',
        summary: '`@for (...; track item.id)`, `@defer (on viewport)`, `signal()` & `computed()`.',
        summaryEn: 'Zoneless-ready Angular Signals, built-in control flow, and `@defer` blocks.',
        lessons: [ANGULAR_SIGNALS_FLOW]
      },
      {
        id: 'ng-mod-routing',
        tier: 'Advanced',
        title: 'Gawo 3: Functional Interceptors, Route Guards, `@defer` & Zoneless Hydration',
        titleEn: 'Module 3: Angular Routing — Functional Guards, Interceptors, `@defer` & SSR',
        summary: 'Scoped Bearer header injection, `loadComponent` splitting & zoneless hydration.',
        summaryEn: 'Functional HTTP interceptors, route guards, `@defer`, and zoneless Angular.',
        lessons: [ANGULAR_ROUTER_INTERCEPTORS_SSR, ANGULAR_DEFER_SSR_ZONELESS]
      },
      {
        id: 'ng-mod-enterprise',
        tier: 'Professional',
        title: 'Gawo 4: Enterprise Angular — `inject()`, Typed Reactive Forms & RxJS',
        titleEn: 'Module 4: Enterprise Angular — Typed Forms & RxJS (`switchMap`/`exhaustMap`)',
        summary: 'Strongly-typed forms, `exhaustMap` double-pay safety & `takeUntilDestroyed`.',
        summaryEn: 'Hierarchical `inject()`, typed Reactive Forms, and leak-free RxJS streams.',
        lessons: [ANGULAR_RXJS_DI_FORMS]
      }
    ]
  },

  nodejs: {
    extraModules: [
      {
        id: 'node-mod-core',
        tier: 'Beginner',
        title: 'Gawo 1: Node.js Core — ESM, `node:fs/promises`, `node:path` & Startup Env Config',
        titleEn: 'Module 1: Node.js Foundations — ESM Modules, `fs/promises`, `path` & `.env` Guards',
        summary: 'ESM imports, non-blocking async file I/O, path traversal safety & fail-fast config.',
        summaryEn: 'Core Node built-ins, async file I/O, cross-platform paths, and startup validation.',
        lessons: [NODE_MODULES_FS_PATH]
      },
      {
        id: 'node-mod-eventloop',
        tier: 'Intermediate',
        title: 'Gawo 2: Event Loop Architecture & Non-Blocking Async I/O',
        titleEn: 'Module 2: Runtime Mechanics — Non-Blocking Event Loop & Async Queues',
        summary: 'Call stack, libuv timers/poll phases & keeping the main thread responsive.',
        summaryEn: 'Event loop phases, microtask queues, and non-blocking async orchestration.',
        lessons: ['node-event-loop', NODE_TEST_RUNNER_ASSERT]
      },
      {
        id: 'node-mod-crypto',
        tier: 'Advanced',
        title: 'Gawo 3: Native `http`, `node:crypto`, `EventEmitter`, CLI Args & Worker Threads',
        titleEn: 'Module 3: Security & CPU — `node:crypto`, `EventEmitter`, CLI Args & Workers',
        summary: 'Constant-time HMAC webhook checks, `EventEmitter` leak hygiene, CLI parsing & Workers.',
        summaryEn: 'Timing-safe crypto verification, EventEmitter hygiene, CLI flags, and worker threads.',
        lessons: [NODE_HTTP_CRYPTO_WORKERS, NODE_EVENTEMITTER_TRANSFORM_CLI]
      },
      {
        id: 'node-mod-prod',
        tier: 'Professional',
        title: 'Gawo 4: Production Streams Backpressure & Graceful `SIGTERM` Shutdown',
        titleEn: 'Module 4: Production Node.js — `stream.pipeline` Backpressure & Zero-Drop Shutdowns',
        summary: 'Memory-flat file streaming & cleanly draining sockets on deploy shutdown.',
        summaryEn: 'Streams backpressure handling and production `SIGTERM` draining.',
        lessons: ['node-streams-and-event-loop']
      }
    ]
  },

  expressjs: {
    extraModules: [
      {
        id: 'exp-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: Express Architecture — Request/Response & Middleware Stack',
        titleEn: 'Module 1: Express Core — Middleware Pipeline, Headers & JSON Routes',
        summary: 'Middleware flow `(req, res, next)`, static files & modular router mounting.',
        summaryEn: 'Request-response lifecycle, middleware composition, and JSON route handlers.',
        lessons: ['express-middleware', EXPRESS_STATIC_PARAMS_ROUTERS]
      },
      {
        id: 'exp-mod-validation',
        tier: 'Intermediate',
        title: 'Gawo 2: Modular Routers, Validation (`Zod`), Sort Allowlists & Upload Guards',
        titleEn: 'Module 2: Validation & Safety — `Router()`, Schemas, Sort Allowlists & Upload Caps',
        summary: '`express.json({limit})`, strict Zod schema checking, sort allowlists & 4-arg errors.',
        summaryEn: 'Strict payload validation, SQL sort allowlists, upload guards, and async error handling.',
        lessons: [EXPRESS_ROUTING_VALIDATION, EXPRESS_FILTERING_UPLOADS_COMPRESSION]
      },
      {
        id: 'exp-mod-ops',
        tier: 'Advanced',
        title: 'Gawo 3: Express Testing (Supertest), Request Logs & Graceful Shutdown',
        titleEn: 'Module 3: Reliability — Separating `app`/`listen`, Request IDs & `SIGTERM` Drain',
        summary: 'Clean Supertest imports, correlation ID JSON logs & zero-drop deploys.',
        summaryEn: 'Integration-testable app exports, structured request tracing, and `SIGTERM` shutdowns.',
        lessons: [EXPRESS_TESTING_SHUTDOWN]
      },
      {
        id: 'exp-mod-security',
        tier: 'Professional',
        title: 'Gawo 4: Hardened Express — Auth/RBAC Guards, `helmet`, `cors` & Rate Limiting',
        titleEn: 'Module 4: Hardened Express — RBAC Authorization, `helmet`, Strict `cors` & Rate Limits',
        summary: 'Identity + ownership checks (zero IDOR), security headers & sliding-window throttling.',
        summaryEn: 'Auth & RBAC guards, reverse-proxy trust configuration, Helmet, CORS, and rate limiting.',
        lessons: [EXPRESS_AUTH_HELMET_RATE]
      }
    ]
  },

  'rest-apis': {
    extraModules: [
      {
        id: 'rest-mod-http',
        tier: 'Beginner',
        title: 'Gawo 1: HTTP Methods, Safe Verbs & Accurate Status Codes (`200`–`429`)',
        titleEn: 'Module 1: HTTP Foundations — Methods (`GET`/`POST`/`PATCH`) & Status Semantics',
        summary: 'Noun-first resource URIs, safe vs idempotent methods & clear error codes.',
        summaryEn: 'Clean REST semantics, idempotent HTTP verbs, and exact status code selection.',
        lessons: ['http-methods-status-codes', REST_FILTERING_BULK_GRAPHQL]
      },
      {
        id: 'rest-mod-contracts',
        tier: 'Intermediate',
        title: 'Gawo 2: Resource URIs, Cursor Pagination, `Idempotency-Key` & RFC 9457',
        titleEn: 'Module 2: Scalable Contracts — Keyset Pagination, Idempotency & RFC 9457 Errors',
        summary: 'Indexed cursor paging, retry-safe payment keys & uniform error envelopes.',
        summaryEn: 'Cursor pagination avoiding `OFFSET`, payment idempotency, and RFC 9457 errors.',
        lessons: [REST_DESIGN_PAGINATION_IDEMPOTENCY]
      },
      {
        id: 'rest-mod-governance',
        tier: 'Advanced',
        title: 'Gawo 3: API Evolution (`/v1/` vs `/v2/`), `Retry-After` & `Deprecation`',
        titleEn: 'Module 3: API Governance — Non-Breaking Changes, Versioning & Rate Headers',
        summary: 'Additive fields vs breaking contracts, `Sunset` dates & `429 Retry-After` guides.',
        summaryEn: 'Backward-compatible API evolution, URI versioning, and IETF rate headers.',
        lessons: [REST_VERSIONING_RATELIMITS_OBS]
      },
      {
        id: 'rest-mod-scale',
        tier: 'Professional',
        title: 'Gawo 4: HTTP Caching (`ETag` 304), `If-Match` (`412`), OpenAPI 3.1 & Webhooks',
        titleEn: 'Module 4: API Scale — `ETag`, `If-Match` (`412`), OpenAPI 3.1 & Webhooks',
        summary: 'Bandwidth-saving `304`, optimistic `412` locks, OpenAPI specs & replay protection.',
        summaryEn: 'Conditional caching, optimistic `If-Match` concurrency, OpenAPI, and webhooks.',
        lessons: [REST_CACHING_OPENAPI_WEBHOOKS, REST_HATEOAS_SECURITY_GATES]
      }
    ]
  },

  'full-stack-web-development': {
    extraModules: [
      {
        id: 'fs-mod-arch',
        tier: 'Beginner',
        title: 'Gawo 1: Full-Stack System Blueprint — Frontend, API & Persistence',
        titleEn: 'Module 1: End-to-End Blueprint — Client, API Gateway & Database Boundaries',
        summary: 'Tracing data flow cleanly across browser SPA, validation backend, and ACID SQL.',
        summaryEn: 'Clean boundary design across SPA frontend, REST/JSON API, and database layers.',
        lessons: ['full-stack-architecture', FULLSTACK_ENV_SECRETS_OBSERVABILITY]
      },
      {
        id: 'fs-mod-auth',
        tier: 'Intermediate',
        title: 'Gawo 2: Hardened Auth — `HttpOnly` Cookies, CSRF & Refresh Token Rotation',
        titleEn: 'Module 2: Full-Stack Security — `HttpOnly` Secure Cookies, Rotation & CSRF',
        summary: 'Cookie flags beating `localStorage`, reuse-detecting refresh rotation & RBAC.',
        summaryEn: 'XSS-resistant cookie sessions, token rotation families, and CORS credentials.',
        lessons: [FULLSTACK_AUTH_SESSIONS]
      },
      {
        id: 'fs-mod-async',
        tier: 'Advanced',
        title: 'Gawo 3: Async Infrastructure — Transactional Outbox, Offline Sync & WebSockets',
        titleEn: 'Module 3: Async Infrastructure — Transactional Outbox, Offline Sync Queues & WebSockets',
        summary: 'Sub-150ms POST APIs, atomic outbox relay tables, offline-first sync & retry DLQs.',
        summaryEn: 'Durable job queues, Transactional Outbox, offline sync conflict resolution, and WebSockets.',
        lessons: [FULLSTACK_QUEUES_WS_OBSERVABILITY, FULLSTACK_REALTIME_PWA_OFFLINE]
      },
      {
        id: 'fs-mod-devops',
        tier: 'Professional',
        title: 'Gawo 4: Production Infra — DB Pooling, Redis Cache-Aside, Docker & CI/CD',
        titleEn: 'Module 4: Production Infra — Redis Cache-Aside, Zero-Downtime Migrations & CI',
        summary: 'Cache-Aside TTL, Expand-and-Contract migrations, non-root Docker & CI/CD gates.',
        summaryEn: 'Pooling, Redis caching, rolling DB migrations, multi-stage Docker, and CI pipelines.',
        lessons: [FULLSTACK_CACHING_DOCKER_CICD]
      }
    ]
  }
}
