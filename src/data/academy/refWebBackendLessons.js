import { createLesson } from './curriculumSchema.js'

const L = createLesson

// ==================== NODE.JS REFERRED ADDITIONS (Node.js Docs & MDN) ====================
export const NODE_TEST_RUNNER_ASSERT = L({
  slug: 'node-test-runner-assertions-mocking',
  title: 'Node.js Built-In Test Runner (node:test), Strict Assertions & Deterministic Clocks',
  titleEn: 'Node.js Built-In Test Runner (node:test), Strict Assertions & Deterministic Clocks',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction:
    'Kuyambira Node.js 20+, simufunikanso kuika frameworks zolemera kuti muyese backend APIs! Mu Node.js Docs, **`node:test`** ndi **`node:assert/strict`** zimakupatsani native test runner yothamanga, dependency mocking, ndi mock clocks zoyesera nthawi yomwe idzatha (expiry timestamps) popanda kudikira.',
  introEn:
    'Modern Node.js ships with a zero-dependency test runner (`node:test`) and strict assertion suite (`node:assert/strict`). Master organizing tests with `describe`/`it`, asserting deep equality safely, and injecting fake clocks so expiration tests run in under 1 millisecond.',
  objectives: [
    'Kumvetsa kusiyana kwa `assert.deepEqual` vs `assert.deepStrictEqual` (`node:assert/strict`).',
    'Kuyika clock dependencies (injected `nowFn`) kuti expiry tests zisadalire `Date.now()`.'
  ],
  objectivesEn: [
    'Compare loose equality pitfalls against `deepStrictEqual` in Node assertions.',
    'Inject deterministic clock functions so token/session expiry tests never flake.'
  ],
  prerequisites: ['Node.js ESM & Event Loop'],
  explanationSections: [
    {
      heading: 'Why Strict Assertions & Injected Clocks Matter',
      headingEn: 'Strict Equality & Deterministic Time in Node Tests',
      body: 'Mu `node:assert` yakale, `assert.equal("5", 5)` imadutsa (`==` coercion)! Nthawi zonse gwiritsani ntchito `node:assert/strict` kuti `"5"` ndi `5` zisakanizidwe. Ndipo mukayesa session timeout kapena coupon expiry, musagwiritse ntchito `setTimeout` yeniyeni — perekani `clock = () => Date.now()` monga parameter kuti mufulumizitse test nthawi yomweyo.',
      bodyEn:
        'Legacy `assert.equal` uses loose `==` coercion (`"5" == 5` passes silently). Always import `node:assert/strict` so type mismatches fail immediately. Similarly, inject a clock dependency (`now = Date.now`) into business logic so expiry tests jump 24 hours instantly without `setTimeout` delays.'
    }
  ],
  terminology: [
    { term: 'deepStrictEqual', english: 'Strict Structural Match', chichewa: 'Kuyerekeza ma objects kapena arrays ziwiri ndi mitundu yake yeniyeni (`===`).' }
  ],
  syntaxNotes: 'import { describe, it } from "node:test"; import assert from "node:assert/strict";',
  syntaxNotesEn: 'Run native Node tests anytime with `node --test tests/**/*.test.js`.',
  codeExample: `// Native assertion & injected-clock test pattern (Node node:test style)
function deepStrictEqual(a, b) {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    throw new Error("Assertion failed: " + JSON.stringify(a) + " !== " + JSON.stringify(b));
  }
}

function isTokenExpired(issuedAtMs, ttlMs, nowFn) {
  return nowFn() - issuedAtMs >= ttlMs;
}

// Test 1: Valid before TTL
let fakeTime = 1000000;
const clock = () => fakeTime;
deepStrictEqual(isTokenExpired(1000000, 60000, clock), false);

// Test 2: Jump clock forward 61 seconds instantaneously
fakeTime += 61000;
deepStrictEqual(isTokenExpired(1000000, 60000, clock), true);
console.log("PASS: Both injected-clock expiry tests passed in <1ms!");`,
  lineByLine: [
    { line: 'function isTokenExpired(issuedAtMs, ttlMs, nowFn)', meaning: 'Kulandira `nowFn` monga dependency kumalola kuyesa nthawi iliyonse popanda kudikira.', meaningEn: 'Dependency-injecting `nowFn` keeps time-sensitive logic 100% deterministic.' }
  ],
  expectedOutput: 'PASS: Both injected-clock expiry tests passed in <1ms!',
  practicalDemo: {
    scenarioTitle: 'Zero-Cost Retry Budget Assertion',
    scenarioTitleEn: 'Validating Exponential Backoff Cap Bounds',
    steps: ['Tsimikizirani kuti backoff cap siyipita pamwamba pa 30000ms.'],
    stepsEn: ['Verify exponential backoff clamps cleanly at maxMs boundary.'],
    code: `const backoff = (attempt, maxMs = 30000) => Math.min(maxMs, 1000 * (2 ** attempt));\nconsole.log("Attempt 1:", backoff(1), "| Attempt 6 (capped):", backoff(6));`
  },
  commonMistakes: ['Kugwiritsa ntchito `setTimeout(resolve, 2500)` mkati mwa unit tests — zimapangitsa CI pipeline kutenga mphindi 10!'],
  commonMistakesEn: ['Using real `setTimeout` delays inside unit tests instead of mock timers or injected clock providers.'],
  troubleshooting: [
    { symptom: 'Test passes on `5 == "5"` hiding string-vs-number bug', cause: 'Used non-strict `node:assert` instead of `node:assert/strict`.', fix: 'Import `assert from "node:assert/strict"` across all test files.' }
  ],
  exercises: [
    { prompt: 'Yesani `isTokenExpired(1000000, 60000, () => 1060000)` kuti muone boundary condition (`>=`).', solution: `console.log("Exact boundary expired?", isTokenExpired(1000000, 60000, () => 1060000));` }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani `node:assert/strict` ili yabwino kuposa `node:assert` yakale?',
      options: ['Imasankha CSS', 'Imagwiritsa ntchito `===` strict equality kuti `"5"` ndi `5` zisafanane mwachisawawa', 'Imaletsa arrays'],
      correctIndex: 1,
      explanation: 'Strict assertions prevent hidden JavaScript type coercion bugs from passing silently.'
    }
  ],
  assessment: { title: 'Node Test Audit', prompt: 'Fotokozani ubwino wa injected clock mu unit testing.', passingCriteria: ['Instant deterministic testing without real timer waits'] },
  furtherReading: ['Node.js Official Test Runner Documentation'],
  references: [{ label: 'Node.js node:test Docs', url: 'https://nodejs.org/api/test.html', type: 'Official Documentation' }]
})

export const NODE_EVENTEMITTER_TRANSFORM_CLI = L({
  slug: 'node-eventemitter-streams-cli-args',
  title: 'Node.js EventEmitter Patterns, CLI Flag Parsing & Memory-Safe Stream Pipelines',
  titleEn: 'Node.js EventEmitter Patterns, CLI Flag Parsing & Memory-Safe Stream Pipelines',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction:
    'Kodi Node.js imathandiza bwanji ma events nthawi yomweyo? Phunzirani **`EventEmitter`** architecture (ndipo chifukwa chake kuyiwala `.off()` kumabweretsa memory leaks), kuwerenga CLI arguments ndi **`util.parseArgs`**, komanso kupanga clean backpressure transforms.',
  introEn:
    'Understand Node’s foundational event architecture: build custom pub/sub pipelines with `EventEmitter`, avoid listener memory leaks cleanly with `.once()` / unsubscribe handles, parse CLI flags safely, and transform streams without loading huge files into RAM.',
  objectives: [
    'Kumanga EventEmitter yokhala ndi listener limits ndi cleanup.',
    'Kupanga pure CLI flag parser ya `--port` ndi `--env`.'
  ],
  objectivesEn: [
    'Build memory-safe pub/sub dispatchers with explicit unsubscribe cleanups.',
    'Parse CLI arguments (`--flag=value` vs positional args) cleanly without fragile regexes.'
  ],
  prerequisites: ['Node.js Async & File I/O'],
  explanationSections: [
    {
      heading: 'Preventing EventEmitter Memory Leaks (`MaxListenersExceededWarning`)',
      headingEn: 'Listener Lifecycle & EventEmitter Leak Prevention',
      body: 'Mu Node.js, HTTP `Server`, `Stream`, ndi `Process` onse amachokera ku `EventEmitter`. Ngati muwonjezera listener `.on("data", fn)` mkati mwa HTTP request iliyonse popanda kuchotsa ndi `.off()`, RAM idzadzaza! Nthawi zonse gwiritsani ntchito `.once()` kwa single-shot events kapena bwezani cleanup function.',
      bodyEn:
        'Almost every core Node API extends `EventEmitter`. Attaching a fresh `.on()` listener per incoming HTTP request without detaching it leaks closures indefinitely (`MaxListenersExceededWarning`). Use `.once()` for single-fire hooks or always deregister listeners when jobs complete.'
    }
  ],
  terminology: [
    { term: 'EventEmitter', english: 'Node Observer Pattern', chichewa: 'Class ya Node yomwe imatumiza ma events (`.emit()`) kwa omwe analembetsa (`.on()`).' }
  ],
  syntaxNotes: 'emitter.once("done", handler) | emitter.off("data", handler)',
  syntaxNotesEn: 'Use `node:util` `parseArgs` instead of manually slicing `process.argv` indices.',
  codeExample: `class MiniEmitter {
  constructor() { this.listeners = new Map(); }
  on(evt, fn) {
    const list = this.listeners.get(evt) || [];
    list.push(fn);
    this.listeners.set(evt, list);
    return () => this.listeners.set(evt, (this.listeners.get(evt) || []).filter(f => f !== fn));
  }
  emit(evt, payload) {
    for (const fn of this.listeners.get(evt) || []) fn(payload);
  }
}

const bus = new MiniEmitter();
const unsub = bus.on("invoice:paid", (d) => console.log("Send SMS receipt ->", d.phone));
bus.emit("invoice:paid", { phone: "+265999112233", mwk: 15000 });
unsub(); // Prevents listener memory leaks!
bus.emit("invoice:paid", { phone: "+265888000111", mwk: 9000 });`,
  lineByLine: [
    { line: 'return () => this.listeners.set(...)', meaning: 'Kubweza unsubscribe handle kumapangitsa cleanup kukhala kosavuta.', meaningEn: 'Returning a clean teardown callback stops forgotten listener leaks.' }
  ],
  expectedOutput: 'Send SMS receipt -> +265999112233',
  practicalDemo: {
    scenarioTitle: 'Safe CLI Flag Parser (`--port=3000`)',
    scenarioTitleEn: 'Parsing CLI Options Cleanly',
    steps: ['Sinthani CLI flags kukhala structured config object.'],
    stepsEn: ['Convert `--key=value` CLI arguments safely into defaults + overrides.'],
    code: `function parseFlags(argv) {\n  const cfg = { port: 3000, env: "development" };\n  for (const arg of argv) {\n    if (arg.startsWith("--port=")) cfg.port = Number(arg.slice(7));\n    if (arg.startsWith("--env=")) cfg.env = arg.slice(6);\n  }\n  return cfg;\n}\nconsole.log(parseFlags(["--port=8080", "--env=production"]));`
  },
  commonMistakes: ['Kukweza `emitter.setMaxListeners(1000)` kubisa memory leak m’malo mochotsa listeners omwe sakugwiritsidwanso ntchito!'],
  commonMistakesEn: ['Silencing `MaxListenersExceededWarning` with `setMaxListeners(Infinity)` instead of fixing unremoved listeners.'],
  troubleshooting: [
    { symptom: 'MaxListenersExceededWarning after 11 requests', cause: 'Registered `.on()` inside per-request handler without `.off()` cleanup.', fix: 'Register shared listeners once at startup or use `.once()` / `finally { off() }`.' }
  ],
  exercises: [
    { prompt: 'Onjezerani flag `--workers=4` ku `parseFlags`.', solution: `if (arg.startsWith("--workers=")) cfg.workers = Number(arg.slice(10));` }
  ],
  quiz: [
    {
      question: 'Mukasowa `MaxListenersExceededWarning` pa `EventEmitter`, choyenera kuchita ndi chiyani?',
      options: ['Kuwonjezera RAM okha', 'Kuyang’ana pamene listener ikulembetsedwa mobwerezabwereza popanda `.off()` kapena `.once()`', 'Kusintha Node kukhala HTML'],
      correctIndex: 1,
      explanation: 'Repeated `.on()` registrations without matching removals almost always indicate a memory leak.'
    }
  ],
  assessment: { title: 'Node Events Audit', prompt: 'Fotokozani kusiyana kwa `.on()` ndi `.once()`.', passingCriteria: ['Persistent vs auto-removed after first invocation'] },
  furtherReading: ['Node.js Events & CLI Docs'],
  references: [{ label: 'Node.js Events Documentation', url: 'https://nodejs.org/api/events.html', type: 'Official Documentation' }]
})

// ==================== EXPRESS.JS REFERRED ADDITIONS (Express Guide & MDN) ====================
export const EXPRESS_STATIC_PARAMS_ROUTERS = L({
  slug: 'express-route-params-static-caching-routers',
  title: 'Express.js Routing Depth: Route Params, Query Allowlists & Static Caching Headers',
  titleEn: 'Express.js Routing Depth: Route Params, Query Allowlists & Static Caching Headers',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction:
    'Phunzirani zinsinsi za **Express.js Routing**: momwe **specific routes** (`/courses/popular`) ziyenera kulembedwa PATSOGOLO pa parameterized routes (`/courses/:id`), momwe `express.static` imasungira `maxAge` ya 1 year pa hashed assets, ndi kugawa routes m’mafayilo ang’ono pogwiritsa ntchito `express.Router()`.',
  introEn:
    'Go beyond simple `app.get` handlers using Express official routing best practices: route declaration ordering (`/popular` before `/:id`), `req.params` integer/UUID validation, modular `Router({ mergeParams: true })`, and `express.static` immutable caching.',
  objectives: [
    'Kupewa route-shadowing bugs pamene `:id` imatenga paths za `/stats` kapena `/new`.',
    'Kukonza `express.static` cache headers zoyenera hashed assets vs HTML.'
  ],
  objectivesEn: [
    'Avoid route shadowing where greedy `/:id` params intercept named static subpaths.',
    'Configure nested `Router({ mergeParams: true })` and production `Cache-Control` policies.'
  ],
  prerequisites: ['Express Middleware & Validation'],
  explanationSections: [
    {
      heading: 'Route Order Matters: Specific Before Dynamic `:id`',
      headingEn: 'Express Route Matching Precedence & Nested Routers',
      body: 'Express imayesa routes kuchokera pamwamba mpaka pansi. Ngati mulemba `router.get("/:id", ...)` pamwamba pa `router.get("/popular", ...)`, pempho la `/courses/popular` lidzagwidwa ngati `id = "popular"` ndikubweza Error 400! Ikani static paths pamwamba nthawi zonse.',
      bodyEn:
        'Express evaluates routes strictly in registration order. Registering `GET /:id` before `GET /popular` traps `/popular` as `req.params.id = "popular"`. Always mount specific literal paths above parameterized wildcards, and validate `req.params.id` formats before querying SQL.'
    }
  ],
  terminology: [
    { term: 'mergeParams: true', english: 'Sub-Router Param Inheritance', chichewa: 'Option ya Express Router yolola child router kuwerenga `:courseId` kuchokera ku parent URL.' }
  ],
  syntaxNotes: 'router.get("/featured", fn); router.get("/:id", validateId, fn);',
  syntaxNotesEn: 'Use `express.Router({ mergeParams: true })` when mounting `/courses/:courseId/lessons`.',
  codeExample: `// Simulating Express route ordering & validation
const routes = [
  { pattern: "/courses/featured", handler: () => ({ route: "featured_list" }) },
  { pattern: "/courses/:id", handler: (id) => (/^\\d+$/.test(id) ? { courseId: Number(id) } : { status: 400, error: "Invalid ID" }) }
];

function matchExpressRoute(path) {
  if (path === "/courses/featured") return routes[0].handler();
  if (path.startsWith("/courses/")) return routes[1].handler(path.slice(9));
  return { status: 404 };
}

console.log("/courses/featured ->", matchExpressRoute("/courses/featured"));
console.log("/courses/42       ->", matchExpressRoute("/courses/42"));
console.log("/courses/abc      ->", matchExpressRoute("/courses/abc"));`,
  lineByLine: [
    { line: 'if (path === "/courses/featured")', meaning: 'Literal path ikuyesedwa poyamba isanafike ku dynamic `:id`.', meaningEn: 'Literal route checked before dynamic `:id` prevents param shadowing.' }
  ],
  expectedOutput: '/courses/featured -> {"route":"featured_list"}\n/courses/42 -> {"courseId":42}\n/courses/abc -> {"status":400,"error":"Invalid ID"}',
  practicalDemo: {
    scenarioTitle: 'Static Asset Cache Policy Builder',
    scenarioTitleEn: 'Differentiating Hashed Bundles vs Entry HTML',
    steps: ['Onani `Cache-Control` yomwe Express `setHeaders` imapereka.'],
    stepsEn: ['Compute cache directives based on file path cleanly.'],
    code: `const staticCache = (file) => file.endsWith(".html") ? "no-cache" : "public, max-age=31536000, immutable";\nconsole.log("index.html:", staticCache("index.html"), "| app.a8f2.js:", staticCache("app.a8f2.js"));`
  },
  commonMistakes: ['Kuyiwala `{ mergeParams: true }` pa nested Express router — zimapangitsa `req.params.courseId` kukhala `undefined`!'],
  commonMistakesEn: ['Forgetting `{ mergeParams: true }` on mounted sub-routers, causing parent URL parameters to read as `undefined`.'],
  troubleshooting: [
    { symptom: 'GET /api/courses/summary throws "invalid input syntax for integer: summary"', cause: 'Dynamic `/:id` route was declared above `/summary`.', fix: 'Move `/summary` route definition above `/:id` and add regex/Zod param guard.' }
  ],
  exercises: [
    { prompt: 'Onjezerani route `/courses/new` pamwamba pa `:id`.', solution: `if (path === "/courses/new") return { route: "create_form" };` }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani `app.get("/users/me")` iyenera kukhala PAMWAMBA pa `app.get("/users/:id")` mu Express?',
      options: ['Chifukwa Express imayang’ana kuchokera pamwamba mpaka pansi, motero `:id` ikhoza kumeza `"me"`', 'Chifukwa CSS imafuna', 'Palibe kusiyana'],
      correctIndex: 0,
      explanation: 'Express matches routes top-down; greedy `/:id` captures `"me"` if defined first.'
    }
  ],
  assessment: { title: 'Express Router Audit', prompt: 'Fotokozani ntchito ya `{ mergeParams: true }`.', passingCriteria: ['Allows nested child Router to read parent URL parameters'] },
  furtherReading: ['Express 5 Routing Guide'],
  references: [{ label: 'Express Official Routing Guide', url: 'https://expressjs.com/en/guide/routing.html', type: 'Official Documentation' }]
})

export const EXPRESS_FILTERING_UPLOADS_COMPRESSION = L({
  slug: 'express-multipart-pagination-filtering',
  title: 'Safe Query Filtering, Sort Allowlists & Upload Guards in Express APIs',
  titleEn: 'Safe Query Filtering, Sort Allowlists & Upload Guards in Express APIs',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction:
    'Ngati Express endpoint ilola `?sort=password_hash` kapena `?limit=1000000`, server yanu ikhoza kuwonongedwa! Phunzirani kupanga **strict sort-column allowlists**, **bounded pagination caps**, ndi **file upload magic-byte/size checks** musanalowe ku disk kapena object storage.',
  introEn:
    'Never trust `req.query` directly inside SQL `ORDER BY` or `LIMIT` clauses, and never trust browser-supplied `Content-Type` headers on uploaded files. Enforce strict sort/filter allowlists, cap page sizes cleanly, and validate upload sizes & extensions.',
  objectives: [
    'Kumanga allowlist ya `sort` ndi `order` parameters yolondola popanda SQL injection.',
    'Kuika `limit` bounds ndi max file size guards pa Express endpoints.'
  ],
  objectivesEn: [
    'Whitelist sortable SQL columns and directions via `Map`/`Set` lookups.',
    'Clamp query limits and validate upload byte sizes & MIME allowlists safely.'
  ],
  prerequisites: ['Express Validation & Error Handling'],
  explanationSections: [
    {
      heading: 'Why SQL Parameters Cannot Bind Column Names (`ORDER BY`)',
      headingEn: 'Sort Column Whitelisting & Bounded Pagination',
      body: 'Prepared statements (`$1`) zimateteza VALUES (`WHERE city = $1`), koma SIZIKUGWIRA NTCHITO pa table kapena column names monga `ORDER BY $1`! Chifukwa chake Express APIs ziyenera kusintha `?sort=price` kudzera mu `SORT_MAP.get(req.query.sort)` — zonse zina zikanidwe kapena zigwiritse default safe column.',
      bodyEn:
        'SQL bind parameters protect values, not identifiers (`ORDER BY` columns). Always map client sort keys through an explicit server-side dictionary (`new Map([["price", "price_mwk"]])`) rather than interpolating `req.query.sort` into SQL strings.'
    }
  ],
  terminology: [
    { term: 'Sort Allowlist', english: 'Column Mapping Whitelist', chichewa: 'Mndandanda wa ma columns ovomerezeka okha omwe client ingathe kusortira.' }
  ],
  syntaxNotes: 'const safeCol = ALLOWED_SORTS.get(req.query.sort) ?? "created_at";',
  syntaxNotesEn: 'Clamp `limit` with `Math.min(Math.max(1, Number(q.limit) || 20), 100)`.',
  codeExample: `const ALLOWED_SORTS = new Map([
  ["price", "mtengo_mwk"],
  ["score", "mphambu"],
  ["name", "dzina"]
]);

function buildSafeListQuery(query) {
  const sortCol = ALLOWED_SORTS.get(query.sort) || "mphambu";
  const dir = query.dir === "asc" ? "ASC" : "DESC";
  const limit = Math.min(Math.max(1, Number(query.limit) || 20), 100);
  return { sqlOrder: "ORDER BY " + sortCol + " " + dir, safeLimit: limit };
}

console.log("Valid :", buildSafeListQuery({ sort: "price", dir: "asc", limit: "15" }));
console.log("Attack:", buildSafeListQuery({ sort: "id; DROP TABLE users--", limit: "999999" }));`,
  lineByLine: [
    { line: 'ALLOWED_SORTS.get(query.sort) || "mphambu"', meaning: 'Attack payload imanyalanyazidwa nthawi yomweyo ndi kusinthidwa ndi safe column.', meaningEn: 'Rejects unapproved column strings with a deterministic safe fallback.' }
  ],
  expectedOutput: 'Valid : {"sqlOrder":"ORDER BY mtengo_mwk ASC","safeLimit":15}\nAttack: {"sqlOrder":"ORDER BY mphambu DESC","safeLimit":100}',
  practicalDemo: {
    scenarioTitle: 'Upload Guard (Size + MIME)',
    scenarioTitleEn: 'Validating Avatar Upload Constraints',
    steps: ['Onani ngati 5MB limit ndi PNG/JPEG allowlist zikukana `.exe` kapena `12MB`.'],
    stepsEn: ['Check upload byte cap and MIME allowlist before disk write.'],
    code: `const checkUpload = (mime, bytes) => (mime === "image/png" || mime === "image/jpeg") && bytes <= 2 * 1024 * 1024;\nconsole.log("Valid PNG:", checkUpload("image/png", 450000), "| Huge/EXE:", checkUpload("application/x-msdownload", 9000000));`
  },
  commonMistakes: ['Kulemba `` `ORDER BY ${req.query.sort}` `` mu Express SQL query — njira yosavuta ya SQL Injection!'],
  commonMistakesEn: ['Interpolating `req.query.sort` directly into `ORDER BY ${req.query.sort}` templates.'],
  troubleshooting: [
    { symptom: 'Client passes `?limit=10000000` crashing Express Node heap memory', cause: 'Missing upper bound cap on pagination `limit`.', fix: 'Clamp `limit` to a strict server max (e.g. `100`).' }
  ],
  exercises: [
    { prompt: 'Onjezerani `"date": "dziko_tsiku"` ku `ALLOWED_SORTS`.', solution: `ALLOWED_SORTS.set("date", "dziko_tsiku");` }
  ],
  quiz: [
    {
      question: 'Kuti mupewe SQL Injection mu dynamic `ORDER BY` pa Express, njira yolondola ndi iti?',
      options: ['Gwiritsani ntchito `req.query.sort` mwachindunji', 'Mapiritsani input kudzera mu explicit server-side allowlist `Map`', 'Ikani try/catch okha'],
      correctIndex: 1,
      explanation: 'Only explicit allowlist lookups safely select SQL identifiers such as column names and directions.'
    }
  ],
  assessment: { title: 'API Filter Security', prompt: 'Tchulani zinthu ziwiri zoyenera kuletsa pa file upload endpoint.', passingCriteria: ['Max byte cap + verified MIME/file extension'] },
  furtherReading: ['OWASP Query Parameterization Cheat Sheet'],
  references: [{ label: 'Express Production Best Practices', url: 'https://expressjs.com/en/advanced/best-practice-security.html', type: 'Official Documentation' }]
})

// ==================== REST APIS REFERRED ADDITIONS (MDN HTTP & IETF Specs) ====================
export const REST_FILTERING_BULK_GRAPHQL = L({
  slug: 'rest-filtering-sorting-fields-partial-updates',
  title: 'REST API Ergonomics: Sparse Fieldsets, JSON Merge Patch (PATCH) & Clean Bulk Actions',
  titleEn: 'REST API Ergonomics: Sparse Fieldsets, JSON Merge Patch (PATCH) & Clean Bulk Actions',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction:
    'Kwa ogwiritsa ntchito mafoni ku Malawi omwe akufuna kusunga data bundles, musatumize JSON ya 80KB ngati app ikufuna `title` ndi `slug` okha! Phunzirani **Sparse Fieldsets** (`?fields=`), **JSON Merge Patch (`PATCH`, RFC 7396)** vs `PUT`, ndi **Partial-Success Bulk Results (`207 Multi-Status` / per-item summary)**.',
  introEn:
    'Optimize bandwidth and developer ergonomics in REST APIs: Sparse Fieldsets (`?fields=`) for lean mobile payloads, RFC 7396 JSON Merge Patch semantics for partial `PATCH` updates vs full `PUT` replacement, and clear per-item batch error reporting.',
  objectives: [
    'Kupanga field projection (`?fields=id,title`) yochepetsa payload size pa mobile 3G/4G.',
    'Kusiyanitsa `PUT` (full replace) vs `PATCH` (partial merge omitting untouched fields).'
  ],
  objectivesEn: [
    'Project allowed response fields via `?fields=` sparse fieldsets cleanly.',
    'Implement safe `PATCH` merge semantics vs full-resource `PUT` replacement.'
  ],
  prerequisites: ['HTTP Methods & Pagination'],
  explanationSections: [
    {
      heading: 'JSON Merge Patch (PATCH) Rules',
      headingEn: 'RFC 7396 JSON Merge Patch vs Full PUT',
      body: 'Mu `PATCH /api/v1/courses/python`, ngati client itumiza `{ "priceMwk": 25000 }`, seva imasintha `priceMwk` yokha ndikusunga fields zina zonse! Ngati field itumizidwa ndi `null`, ikuchotsedwa; ngati sinatumizidwe (`undefined`), sikugwiridwa.',
      bodyEn:
        'Under RFC 7396 Merge Patch, omitted keys stay untouched, scalar values overwrite cleanly, and explicit `null` clears optional nullable attributes—unlike `PUT`, which requires the complete resource representation.'
    }
  ],
  terminology: [
    { term: 'Sparse Fieldsets', english: 'Client-Requested Field Projection', chichewa: 'Kulola client kupempha fields zofunikira zokha (`?fields=id,title`) kuchepetsa MBs.' }
  ],
  syntaxNotes: 'GET /api/v1/courses?fields=slug,title | PATCH /api/v1/users/42 { "city": "Mzuzu" }',
  syntaxNotesEn: 'Always intersect `?fields=` against a safe public field allowlist so hidden columns cannot leak.',
  codeExample: `const PUBLIC_FIELDS = new Set(["id", "slug", "title", "hours"]);

function projectCourse(course, fieldsQuery) {
  if (!fieldsQuery) return course;
  const requested = fieldsQuery.split(",").filter(f => PUBLIC_FIELDS.has(f.trim()));
  const out = {};
  for (const k of requested) out[k] = course[k];
  return out;
}

const fullRecord = { id: 7, slug: "python", title: "Python Mastery", hours: 40, internalCost: 999 };
console.log("Mobile lean payload:", projectCourse(fullRecord, "slug,title,internalCost"));`,
  lineByLine: [
    { line: 'filter(f => PUBLIC_FIELDS.has(f.trim()))', meaning: 'Imakana fields zobisika monga `internalCost` ngakhale client itapempha.', meaningEn: 'Prevents unauthorized property disclosure via `?fields=` allowlisting.' }
  ],
  expectedOutput: 'Mobile lean payload: {"slug":"python","title":"Python Mastery"}',
  practicalDemo: {
    scenarioTitle: 'RFC 7396 PATCH Merge',
    scenarioTitleEn: 'Applying Partial PATCH Update Safely',
    steps: ['Sinthani `city` yokha popanda kufufuta `name` kapena `role`.'],
    stepsEn: ['Merge only provided patch fields cleanly onto existing user state.'],
    code: `const user = { id: 1, name: "Tiwonge", city: "Lilongwe", role: "student" };\nconst patch = { city: "Blantyre" };\nconsole.log("Patched:", { ...user, ...patch });`
  },
  commonMistakes: ['Kupanga `PUT` yomwe imachita partial patch — kapena kupanga `PATCH` yomwe imafufuta fields zomwe sizinatumizidwe!'],
  commonMistakesEn: ['Wiping out omitted fields during a `PATCH` request, or allowing sensitive `role`/`passwordHash` keys into `?fields=`.'],
  troubleshooting: [
    { symptom: 'Sensitive internal fields exposed via `?fields=passwordHash`', cause: 'Projector copied raw requested keys without an explicit public field allowlist.', fix: 'Restrict `?fields=` exclusively to a `Set` of approved public attributes.' }
  ],
  exercises: [
    { prompt: 'Pemphani `slug,hours` pa `projectCourse`.', solution: `console.log(projectCourse(fullRecord, "slug,hours"));` }
  ],
  quiz: [
    {
      question: 'Ndi HTTP method iti yomwe yapangidwira kusintha gawo limodzi lokha la resource (monga phone number yokha)?',
      options: ['DELETE', 'PATCH', 'GET'],
      correctIndex: 1,
      explanation: 'PATCH applies partial updates without requiring the entire resource representation.'
    }
  ],
  assessment: { title: 'REST Payload Design', prompt: 'Fotokozani ubwino wa Sparse Fieldsets pa 3G mobile apps.', passingCriteria: ['Smaller JSON payloads, faster parsing, and lower user data cost'] },
  furtherReading: ['RFC 7396 JSON Merge Patch'],
  references: [{ label: 'MDN HTTP PATCH Reference', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/PATCH', type: 'Technical Reference' }]
})

export const REST_HATEOAS_SECURITY_GATES = L({
  slug: 'rest-content-negotiation-etag-preconditions',
  title: 'HTTP Concurrency Control: Optimistic Locking (`If-Match` / `412`), `Accept` Negotiation & CORS',
  titleEn: 'HTTP Concurrency Control: Optimistic Locking (`If-Match` / `412`), `Accept` Negotiation & CORS',
  level: 'Professional',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction:
    'Kodi chimachitika ndi chiyani pamene ma admins awiri atsegula record imodzi nthawi yomweyo ndikufuna kusintha zinthu zosiyana? Womaliza amafufuta ntchito ya woyamba ("Lost Update")! Phunzirani kugwiritsa ntchito **HTTP `ETag` + `If-Match` (`412 Precondition Failed`)**, **Content Negotiation (`Accept`)**, ndi **CORS Preflight caching**.',
  introEn:
    'Prevent silent Lost Updates across concurrent API editors using HTTP Optimistic Concurrency Control (`ETag` + `If-Match` -> `412 Precondition Failed`), enforce strict `Accept` / `Content-Type` negotiation (`406`/`415`), and tune CORS `Access-Control-Max-Age`.',
  objectives: [
    'Kuletsa lost updates pa concurrent `PUT`/`PATCH` ndi `If-Match` + `412 Precondition Failed`.',
    'Kubweza `415 Unsupported Media Type` pamene payload si `application/json`.'
  ],
  objectivesEn: [
    'Implement HTTP ETag optimistic locking (`If-Match`) returning `412 Precondition Failed` on stale writes.',
    'Enforce strict `Content-Type` (`415`) and `Accept` (`406`) HTTP negotiation.'
  ],
  prerequisites: ['REST Caching & ETag'],
  explanationSections: [
    {
      heading: 'Optimistic Concurrency with `ETag` + `If-Match`',
      headingEn: 'Stopping Lost Updates via `If-Match` & `412`',
      body: 'Client ikatenga resource `GET /courses/1`, imalandira header `ETag: "v3"`. Ikafuna kusintha ndi `PATCH`, imatumiza `If-Match: "v3"`. Ngati wina wasintha kale kukhala `"v4"`, seva imakana nthawi yomweyo ndi **`412 Precondition Failed`** m’malo mowononga zosintha za mnzake!',
      bodyEn:
        'Include an opaque version `ETag` on `GET` responses and require `If-Match` on `PUT`/`PATCH`/`DELETE`. If another writer incremented the version first, reject the stale mutation cleanly with `412 Precondition Failed`.'
    }
  ],
  terminology: [
    { term: '412 Precondition Failed', english: 'Stale Write Rejection', chichewa: 'Status code yomwe seva imabweza ngati `If-Match` ETag sakugwirizana ndi version yamakono.' }
  ],
  syntaxNotes: 'If-Match: "v3" -> matches current "v3" -> 200 OK ("v4") | mismatch -> 412 Precondition Failed',
  syntaxNotesEn: 'Pair `415 Unsupported Media Type` whenever non-JSON payloads hit JSON-only API endpoints.',
  codeExample: `const courseRow = { id: 1, title: "SQL Mastery", etag: '"v3"' };

function patchCourseWithIfMatch(ifMatchHeader, newTitle) {
  if (!ifMatchHeader) return { status: 428, error: "Precondition Required (send If-Match header)" };
  if (ifMatchHeader !== courseRow.etag) {
    return { status: 412, error: "Precondition Failed: resource updated by another editor", currentEtag: courseRow.etag };
  }
  courseRow.title = newTitle;
  courseRow.etag = '"v4"';
  return { status: 200, etag: courseRow.etag, data: courseRow };
}

console.log("Stale client:", patchCourseWithIfMatch('"v2"', "Hacked Title"));
console.log("Fresh client:", patchCourseWithIfMatch('"v3"', "SQL Mastery 2026"));`,
  lineByLine: [
    { line: 'if (ifMatchHeader !== courseRow.etag)', meaning: 'Ikayang’ana ngati version ya client ikugwirizanabe ndi ya seva.', meaningEn: 'Rejects conflicting concurrent updates cleanly before touching stored rows.' }
  ],
  expectedOutput: 'Stale client: 412 Precondition Failed\nFresh client: 200 OK ("v4")',
  practicalDemo: {
    scenarioTitle: 'HTTP Content-Type Gate (415)',
    scenarioTitleEn: 'Rejecting Non-JSON Content-Type Cleanly',
    steps: ['Tsimikizirani kuti API ikulola `application/json` yokha.'],
    stepsEn: ['Check request `Content-Type` before parsing JSON body.'],
    code: `const checkMedia = (ct) => ct.startsWith("application/json") ? 200 : 415;\nconsole.log("JSON:", checkMedia("application/json; charset=utf-8"), "| Text:", checkMedia("text/plain"));`
  },
  commonMistakes: ['Kunyanyalaza concurrent writes ndi kulola aliyense kufufuta zosintha za mnzake mwakachetechete.'],
  commonMistakesEn: ['Allowing blind overwrites on shared editable records without `If-Match` or row-version checks.'],
  troubleshooting: [
    { symptom: 'Browser fires slow `OPTIONS` preflight before every single API call', cause: 'Missing `Access-Control-Max-Age` header on CORS preflight responses.', fix: 'Return `Access-Control-Max-Age: 3600` (or up to browser cap) on preflight `OPTIONS`.' }
  ],
  exercises: [
    { prompt: 'Yesani kuitananso `patchCourseWithIfMatch(\'"v3"\', "Retry")` pambuyo pa `"v4"`.', solution: `console.log(patchCourseWithIfMatch('"v3"', "Retry"));` }
  ],
  quiz: [
    {
      question: 'Ngati client itumiza stale `If-Match` ETag header pa `PATCH` request, HTTP status code yolondola ndi iti?',
      options: ['200 OK', '412 Precondition Failed', '301 Moved Permanently'],
      correctIndex: 1,
      explanation: '412 Precondition Failed signals the client holds an outdated resource version.'
    }
  ],
  assessment: { title: 'API Concurrency Audit', prompt: 'Fotokozani kusiyana kwa `415` ndi `412`.', passingCriteria: ['415 = wrong request Media Type; 412 = stale ETag precondition'] },
  furtherReading: ['MDN HTTP Conditional Requests'],
  references: [{ label: 'MDN Conditional Requests & ETag', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests', type: 'Technical Reference' }]
})

// ==================== FULL-STACK REFERRED ADDITIONS (The Odin Project & Production Practices) ====================
export const FULLSTACK_ENV_SECRETS_OBSERVABILITY = L({
  slug: 'fullstack-env-validation-healthchecks-logging',
  title: 'Full-Stack Production Ops: Fail-Fast Env Validation, `/readyz` Probes & PII-Safe Logs',
  titleEn: 'Full-Stack Production Ops: Fail-Fast Env Validation, `/readyz` Probes & PII-Safe Logs',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction:
    'App ikagwa chifukwa chakuti `.env` ilibe `JWT_SECRET` pakapita maola 3 kuchokera pa deploy, nthawi zambiri ndi mochedwa kale! Phunzirani **Fail-Fast Env Validation** poyambira server, kusiyanitsa `/healthz` (liveness) vs `/readyz` (DB connectivity readiness), ndi **PII-Redacting Structured Logs**.',
  introEn:
    'Ship predictable full-stack deployments: validate every required environment variable synchronously at startup before listening, expose separate `/healthz` (liveness) vs `/readyz` (dependency readiness) probes, and redact secrets/PII from JSON application logs.',
  objectives: [
    'Kulemba fail-fast startup env check yomwe imatchula missing keys popanda kuonetsa secret values.',
    'Kuyeretsa passwords, tokens, ndi PINs mkati mwa structured JSON logs.'
  ],
  objectivesEn: [
    'Validate required runtime environment configuration cleanly on startup.',
    'Redact sensitive fields (`password`, `token`, `authorization`) automatically in log sanitizers.'
  ],
  prerequisites: ['Full-Stack Architecture & Express'],
  explanationSections: [
    {
      heading: 'Liveness (`/healthz`) vs Readiness (`/readyz`)',
      headingEn: 'Separating Liveness from Dependency Readiness & Log Redaction',
      body: 'Load balancer kapena Kubernetes ikafunsa `/healthz`, ikungofuna kudziwa ngati Node process ikuyenda (`200`). Koma `/readyz` imayesa ngati PostgreSQL ndi Redis zikupezeka — ngati DB ikuyambiranso, `/readyz` imabweza `503` kuti traffic yatsopano ipite ku instances zina popanda kupha container!',
      bodyEn:
        'Keep `/healthz` lightweight so orchestrators don’t kill healthy processes during transient DB restarts. Use `/readyz` (`503` when DB/Redis fail) to remove unready pods from traffic rotation gracefully, and scrub PII/tokens out of logs automatically.'
    }
  ],
  terminology: [
    { term: 'Log Redaction', english: 'Sensitive Field Masking', chichewa: 'Kuwoloka kapena kubisa ma passwords ndi tokens m’ma logs asanalembedwe.' }
  ],
  syntaxNotes: 'Startup -> Validate process.env -> Connect DB Pool -> Start app.listen()',
  syntaxNotesEn: 'Never log raw `req.headers.authorization` or `req.body.password` during error dumps.',
  codeExample: `const SENSITIVE_KEYS = new Set(["password", "token", "authorization", "pin", "secret"]);

function sanitizeLog(obj) {
  const clean = {};
  for (const [k, v] of Object.entries(obj)) {
    clean[k] = SENSITIVE_KEYS.has(k.toLowerCase()) ? "[REDACTED]" : v;
  }
  return clean;
}

const rawAuthEvent = { event: "LOGIN_FAIL", email: "banda@mw.edu", password: "MySecretPassword!", ip: "197.234.1.5" };
console.log("Safe JSON Log:", JSON.stringify(sanitizeLog(rawAuthEvent)));`,
  lineByLine: [
    { line: 'SENSITIVE_KEYS.has(k.toLowerCase())', meaning: 'Ikuwoloka key iliyonse ya chinsinsi kukhala `[REDACTED]` isanafike ku log file.', meaningEn: 'Automatically redacts sensitive properties case-insensitively before log emission.' }
  ],
  expectedOutput: 'Safe JSON Log: {"event":"LOGIN_FAIL","email":"banda@mw.edu","password":"[REDACTED]","ip":"197.234.1.5"}',
  practicalDemo: {
    scenarioTitle: 'Fail-Fast Config Validator',
    scenarioTitleEn: 'Validating Startup Environment Keys',
    steps: ['Onani startup check ikakana `DATABASE_URL` yosowa msanga.'],
    stepsEn: ['Catch missing environment variables immediately before booting server.'],
    code: `function checkEnv(env, required) {\n  const missing = required.filter(k => !env[k]);\n  return missing.length ? { ok: false, missing } : { ok: true };\n}\nconsole.log(checkEnv({ PORT: "3000" }, ["PORT", "DATABASE_URL", "JWT_SECRET"]));`
  },
  commonMistakes: ['Kulemba `console.log("Body:", req.body)` pa `/login` kapena `/register` — zimasunga passwords za anthu mu plain text logs!'],
  commonMistakesEn: ['Dumping full `req.body` or `req.headers` during request error logging, leaking user passwords and bearer tokens.'],
  troubleshooting: [
    { symptom: 'Production server crashes randomly 2 hours after deploy when first user triggers reset email', cause: 'Missing `SMTP_PASS` was only checked lazily inside the reset handler instead of on startup.', fix: 'Validate all required env variables synchronously at process startup.' }
  ],
  exercises: [
    { prompt: 'Onjezerani `"apiKey"` ku `SENSITIVE_KEYS` ndiyeno yesani `sanitizeLog({ apiKey: "sk-live-123" })`.', solution: `SENSITIVE_KEYS.add("apikey"); console.log(sanitizeLog({ apiKey: "sk-live-123" }));` }
  ],
  quiz: [
    {
      question: 'Ndi probe iti yomwe imauza Load Balancer kuti isatumize traffic yatsopano chifukwa Database ikuyambanso, popanda kuchita restart container?',
      options: ['CSS Grid', '`/readyz` (Readiness Probe)', '`/favicon.ico`'],
      correctIndex: 1,
      explanation: 'Readiness probes (`503`) pause incoming traffic routing until downstream dependencies recover.'
    }
  ],
  assessment: { title: 'Production Ops Audit', prompt: 'Fotokozani kusiyana kwa `/healthz` ndi `/readyz`.', passingCriteria: ['Liveness confirms process alive; Readiness checks DB/cache dependencies'] },
  furtherReading: ['12-Factor App Config & Logs'],
  references: [{ label: 'The Twelve-Factor App Methodology', url: 'https://12factor.net/', type: 'Technical Reference' }]
})

export const FULLSTACK_REALTIME_PWA_OFFLINE = L({
  slug: 'fullstack-offline-first-sync-conflict-resolution',
  title: 'Resilient Offline-First Full-Stack Apps: Sync Queues, Optimistic UI & Conflict Resolution',
  titleEn: 'Resilient Offline-First Full-Stack Apps: Sync Queues, Optimistic UI & Conflict Resolution',
  level: 'Professional',
  duration: '30 min',
  sandboxType: 'javascript',
  introduction:
    'Ku Malawi, intaneti ya pa foni ikhoza kuzima mukukwera basi kapena kumidzi! Phunzirani kumanga **Offline-First Sync Queues** pogwiritsa ntchito `clientMutationId`, **Optimistic UI** (yomwe imabwerera m’mbuyo ngati server ikana), ndi **Version-Checked Conflict Resolution** pamene deta yasinthidwa pa zipangizo ziwiri.',
  introEn:
    'Design resilient full-stack software built for intermittent mobile connectivity: queue mutations locally with unique `clientMutationId` keys for idempotent sync, apply Optimistic UI with automatic rollback on rejection, and resolve concurrent offline edits via version numbers.',
  objectives: [
    'Kumvetsa idempotent offline mutation queues ndi rollback pa server error.',
    'Kuthetsa sync conflicts pogwiritsa ntchito monotonic `version` numbers m’malo mwa blind overwrite.'
  ],
  objectivesEn: [
    'Model idempotent client mutation queues with optimistic rollback support.',
    'Detect concurrent edit conflicts cleanly using monotonic version checks.'
  ],
  prerequisites: ['Full-Stack Async Jobs & Storage'],
  explanationSections: [
    {
      heading: 'Why `clientMutationId` + `baseVersion` Beat Blind Overwrites',
      headingEn: 'Idempotent Sync Queues & Optimistic Version Checks',
      body: 'Ngati wophunzira asunga note pa foni popanda data, app imayika mutation `{ mutId: "m1", baseVersion: 3, text: "..." }` mu queue (IndexedDB). Network ikabwera, seva imayang’ana: (1) Kodi `m1` yachitika kale? (Idempotency) (2) Kodi `baseVersion === db.version`? Ngati ayi (`409 Conflict`), app imasonyeza kusiyana kwa versions ziwirizo!',
      bodyEn:
        'Attach a UUID `clientMutationId` to every offline action so flaky retries never duplicate rows, plus `baseVersion` so the server flags conflicting concurrent edits (`409 Conflict`) cleanly rather than silently discarding another device’s changes.'
    }
  ],
  terminology: [
    { term: 'Optimistic UI', english: 'Instant Local Update + Rollback', chichewa: 'Kusonyeza kusintha kwa user nthawi yomweyo pa screen ndikukonza ngati server ikana.' }
  ],
  syntaxNotes: 'if (seenMutations.has(mutId)) return cached; if (baseVersion !== row.version) return 409;',
  syntaxNotesEn: 'Flush queued mutations in FIFO order so create operations complete before subsequent edits.',
  codeExample: `const serverRow = { id: 10, note: "Maize price MK 850", version: 2 };
const processedMutations = new Set();

function syncMutation({ mutId, baseVersion, newNote }) {
  if (processedMutations.has(mutId)) return { status: 200, deduped: true, row: serverRow };
  if (baseVersion !== serverRow.version) {
    return { status: 409, error: "Conflict: edit based on stale v" + baseVersion + ", server at v" + serverRow.version };
  }
  processedMutations.add(mutId);
  serverRow.note = newNote;
  serverRow.version += 1;
  return { status: 200, deduped: false, row: serverRow };
}

console.log("Valid Sync :", syncMutation({ mutId: "m1", baseVersion: 2, newNote: "Maize price MK 900" }));
console.log("Retry Safe :", syncMutation({ mutId: "m1", baseVersion: 2, newNote: "Maize price MK 900" }));
console.log("Stale Edit :", syncMutation({ mutId: "m2", baseVersion: 1, newNote: "Old offline note" }));`,
  lineByLine: [
    { line: 'if (processedMutations.has(mutId))', meaning: 'Ngati foni idatumiza kachiwiri chifukwa cha weak signal, siibwerezanso update.', meaningEn: 'Deduplicates flaky network retries cleanly via `clientMutationId`.' }
  ],
  expectedOutput: 'Valid Sync : v3 | Retry Safe : deduped: true | Stale Edit : 409 Conflict',
  practicalDemo: {
    scenarioTitle: 'Optimistic UI Rollback Simulation',
    scenarioTitleEn: 'Rolling Back Failed Optimistic Update',
    steps: ['Onani UI ikubwerera ku `prev` state pamene API ibweza error.'],
    stepsEn: ['Restore snapshot safely whenever an optimistic write fails.'],
    code: `const prev = ["Lesson 1"]; const optimistic = [...prev, "Lesson 2"];\nconst apiOk = false;\nconst uiState = apiOk ? optimistic : prev;\nconsole.log("UI State after rollback:", uiState);`
  },
  commonMistakes: ['Kugwiritsa ntchito `localStorage` yokha pa large binary/structured offline datasets — `IndexedDB` ndiyo yoyenera mbiri yayikulu ndi async storage.'],
  commonMistakesEn: ['Storing large offline sync queues in synchronous 5MB `localStorage` instead of `IndexedDB`.'],
  troubleshooting: [
    { symptom: 'Offline edits duplicate items when mobile network reconnects twice', cause: 'Mutations lacked client-generated idempotency keys (`clientMutationId`).', fix: 'Generate a stable UUID once at queue creation and deduplicate on the backend.' }
  ],
  exercises: [
    { prompt: 'Tumizani sync yolondola ya `baseVersion: 3` ndi `mutId: "m3"`.', solution: `console.log(syncMutation({ mutId: "m3", baseVersion: 3, newNote: "Maize price MK 950" }));` }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani mutation iliyonse mu offline queue iyenera kukhala ndi `clientMutationId` yapadera?',
      options: ['Kuti CSS iziwala', 'Kuti seva idziwe retry ya network yofooka ndipo isachite duplicate write', 'Kuchotsa JSON'],
      correctIndex: 1,
      explanation: 'Stable client UUIDs enable safe idempotent retries across intermittent mobile connections.'
    }
  ],
  assessment: { title: 'Offline-First Design', prompt: 'Fotokozani workflow ya Optimistic UI + Rollback.', passingCriteria: ['Snapshot old state, render immediately, revert and alert cleanly on server rejection'] },
  furtherReading: ['MDN IndexedDB & Offline Web Apps'],
  references: [{ label: 'MDN Offline & Background Sync', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API', type: 'Technical Reference' }]
})
