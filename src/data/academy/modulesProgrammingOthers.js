import { createLesson } from './curriculumSchema.js'
import {
  C_POINTER_ARITHMETIC_STRINGS,
  C_STRUCTS_ENUMS_MACROS,
  CPP_MODERN_FEATURES_MEMORY,
  CPP_RANGES_AND_ALGORITHMS,
  JAVA_COLLECTIONS_GENERICS,
  JAVA_MODERN_EXCEPTIONS_SWITCH,
  PHP_ENUMS_MATCH_COMPOSER,
  PHP_DATETIME_PDO_TRANSACTIONS
} from './refProgrammingLessons.js'

const L = createLesson

// ==================== JAVASCRIPT EXTRA LESSONS ====================
const JS_STRINGS_MATH_DATES = L({
  slug: 'js-strings-numbers-math-dates',
  title: 'JavaScript Strings, Template Literals, Numbers, Math, BigInt & Dates',
  titleEn: 'JavaScript Strings, Template Literals, Numbers, Math, BigInt & Dates',
  level: 'Beginner',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani String methods (`slice`, `trim`, `split`, `replaceAll`, `includes`), Template Literals (`${expr}`), `Math` utilities, `BigInt`, ndi `Date` / `Intl.DateTimeFormat` mu JavaScript.',
  introEn: 'Master JavaScript strings, template literals, numeric precision (`Number.isFinite`, `toFixed`, `BigInt`), `Math` functions, and timezone-aware `Date` / `Intl` formatting.',
  objectives: ['Kugwiritsa ntchito string methods ndi template literals.', 'Kuwerengera manambala ndi `Math` komanso `Intl` dates.'],
  objectivesEn: ['Transform text cleanly with String methods and template literals.', 'Format Malawi currency/dates cleanly using `Math` and `Intl`.'],
  prerequisites: ['JavaScript Variables'],
  explanationSections: [{ heading: 'Strings, Math & Locale Formatting', headingEn: 'Strings, Math & Intl Formatting', body: 'Strings za JS ndi immutable (`slice`, `trim`, `split`, `replaceAll`, `padStart`, `startsWith`). Gwiritsani ntchito `Intl.NumberFormat("en-MW", { style: "currency", currency: "MWK" })` pa ndalama zolondola.', bodyEn: 'Use `.trim()`, `.slice()`, `.split()`, and `.replaceAll()` for immutable string transforms, `Math.round`/`floor`/`random`, and `Intl.NumberFormat` for locale currency formatting.' }],
  terminology: [{ term: 'Template Literal', english: 'Backtick Interpolated String', chichewa: 'String yopangidwa ndi backticks yomwe imalola `${variable}` mkati mwake.' }],
  syntaxNotes: 'str.trim().toLowerCase() | Math.floor(Math.random() * n) | new Intl.NumberFormat("en-MW")',
  syntaxNotesEn: 'Prefer `.slice()` over deprecated `.substr()` and `Number.isNaN()` over global `isNaN()`.',
  codeExample: `const raw = "  Lilongwe Tech Hub  ";
const clean = raw.trim();
const slug = clean.toLowerCase().replaceAll(" ", "-");
const total = 48500 * 1.165;
console.log("Slug:", slug);
console.log("Rounded MWK:", Math.round(total));
console.log("Today ISO:", new Date().toISOString().slice(0, 10));`,
  lineByLine: [{ line: 'clean.toLowerCase().replaceAll(" ", "-")', meaning: 'Imapanga URL slug yaukhondo.', meaningEn: 'Builds a lowercase kebab-case URL slug.' }],
  expectedOutput: 'Slug: lilongwe-tech-hub\nRounded MWK: 56503',
  practicalDemo: { scenarioTitle: 'OTP Random Code Generator', scenarioTitleEn: 'Generating 4-Digit Verification Codes', steps: ['Gwiritsani ntchito `Math.random()` ndi `padStart`.'], stepsEn: ['Generate a zero-padded 4-digit PIN.'], code: `const pin = String(Math.floor(Math.random() * 10000)).padStart(4, "0");\nconsole.log("OTP:", pin);` },
  commonMistakes: ['Kuyerekeza `NaN === NaN` (nthawi zonse ndi `false`! Gwiritsani ntchito `Number.isNaN(x)`).'],
  commonMistakesEn: ['Checking `x === NaN` instead of `Number.isNaN(x)`.'],
  troubleshooting: [{ symptom: '2500 + "500" returns "2500500"', cause: 'String concatenation with `+`.', fix: 'Parse numbers via `Number(val)` before adding.' }],
  exercises: [{ prompt: 'Sinthani `"Mzuzu University"` kukhala `"mzuzu-university"`.', solution: `console.log("Mzuzu University".toLowerCase().replaceAll(" ", "-"));` }],
  quiz: [{ question: 'Chida choyenera kuyang’ana ngati mtengo ndi NaN mu JavaScript ndi chiti?', options: ['x === NaN', 'Number.isNaN(x)', 'typeof x'], correctIndex: 1, explanation: 'NaN is not equal to itself; `Number.isNaN()` checks strictly.' }],
  assessment: { title: 'Text & Date Check', prompt: 'Fotokozani kusiyana kwa `slice` ndi `split`.', passingCriteria: ['Substring extraction vs delimiter splitting to array'] },
  furtherReading: ['MDN String & Intl Reference'],
  references: [{ label: 'MDN String', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String', type: 'Technical Reference' }]
})

const JS_ARRAYS_COLLECTIONS = L({
  slug: 'js-arrays-destructuring-maps-sets',
  title: 'JavaScript Arrays (map/filter/reduce), Destructuring, Spread, Set & Map',
  titleEn: 'JavaScript Arrays (map/filter/reduce), Destructuring, Spread, Set & Map',
  level: 'Intermediate',
  duration: '30 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani array transformations (`map`, `filter`, `reduce`, `find`, `some`, `every`, `toSorted`), Destructuring, Spread `...`, ndi `Set` / `Map` mu ES6+.',
  introEn: 'Master JavaScript arrays (`map`, `filter`, `reduce`, `find`, `some`, `every`, non-mutating `toSorted`), object/array destructuring, rest/spread syntax, and `Map` / `Set`.',
  objectives: ['Kulemba data pipelines pogwiritsa ntchito `filter`, `map`, ndi `reduce`.', 'Kukopera objects/arrays mosaswa originals ndi `{ ...obj }` ndi `Set`/`Map`.'],
  objectivesEn: ['Transform collections cleanly with `filter`, `map`, and `reduce`.', 'Apply destructuring, spread copying, `Set`, and `Map`.'],
  prerequisites: ['JavaScript Control Flow & Functions'],
  explanationSections: [{ heading: 'Immutable Array Pipelines & Maps/Sets', headingEn: 'Functional Array Methods, Set & Map', body: '`map` imasintha element iliyonse; `filter` imasankha zokwaniritsa lamulo; `reduce` imaphatikiza kukhala value imodzi. Gwiritsani ntchito `new Set(arr)` kuchotsa zobwerezedwa ndi `new Map()` pofufuza mwachangu (O(1)).', bodyEn: '`map`, `filter`, and `reduce` compose declarative pipelines without mutating input arrays. Use `Set` for O(1) uniqueness and `Map` for non-string keys or clean dynamic key-value tables.' }],
  terminology: [{ term: 'reduce()', english: 'Array Reducer', chichewa: 'Method yomwe imagwirizanitsa zinthu zonse za array kukhala mtengo umodzi.' }],
  syntaxNotes: 'arr.filter(...).map(...).reduce((acc, x) => acc + x, 0)',
  syntaxNotesEn: 'Prefer `[...arr].sort()` or `arr.toSorted()` so React/App state arrays never mutate in place.',
  codeExample: `const orders = [
  { id: 1, city: "Lilongwe", paid: true, mwk: 35000 },
  { id: 2, city: "Blantyre", paid: false, mwk: 12000 },
  { id: 3, city: "Lilongwe", paid: true, mwk: 55000 }
];
const lilongwePaidTotal = orders
  .filter(o => o.city === "Lilongwe" && o.paid)
  .reduce((sum, o) => sum + o.mwk, 0);
console.log("Lilongwe Paid MWK:", lilongwePaidTotal);
console.log("Unique Cities:", [...new Set(orders.map(o => o.city))]);`,
  lineByLine: [{ line: '.reduce((sum, o) => sum + o.mwk, 0)', meaning: 'Ikuphatikiza ndalama zolipiridwa kuchokera pa 0.', meaningEn: 'Accumulates paid invoice totals starting from initial value 0.' }],
  expectedOutput: 'Lilongwe Paid MWK: 90000\nUnique Cities: ["Lilongwe","Blantyre"]',
  practicalDemo: { scenarioTitle: 'Object Destructuring & Rest Merge', scenarioTitleEn: 'Clean Destructuring & Immutable Updates', steps: ['Sinthani city ya user popanda kusintha original object.'], stepsEn: ['Update user city immutably via spread syntax.'], code: `const user = { name: "Kondwani", city: "Zomba", role: "student" };\nconst updated = { ...user, city: "Lilongwe" };\nconst { name, city } = updated;\nconsole.log(name, "moved to", city, "| Original:", user.city);` },
  commonMistakes: ['Kugwiritsa ntchito `.sort()` popanda compare function pa manambala (`[10, 2].sort()` -> `[10, 2]` chifukwa cha alphabetical UTF-16 sorting!).'],
  commonMistakesEn: ['Calling `[10, 2, 1].sort()` without `(a, b) => a - b` (sorts lexicographically as strings!).'],
  troubleshooting: [{ symptom: 'Numeric sort gives [1, 10, 2, 25]', cause: 'Default JS `.sort()` compares UTF-16 strings.', fix: 'Pass `(a, b) => a - b` to `.sort()`.' }],
  exercises: [{ prompt: 'Sankhani ma orders omwe ali `paid: false` pogwiritsa ntchito `filter()`.', solution: `console.log(orders.filter(o => !o.paid));` }],
  quiz: [{ question: 'Chifukwa chiyani `[10, 2, 30].sort()` imatulutsa `[10, 2, 30]`?', options: ['Syntax error', 'Default `.sort()` imayerekeza zinthu ngati strings', 'Memory yatha'], correctIndex: 1, explanation: 'Always pass `(a, b) => a - b` when sorting numbers.' }],
  assessment: { title: 'Array Pipeline Review', prompt: 'Fotokozani kusiyana kwa `map` ndi `forEach`.', passingCriteria: ['map returns new array; forEach returns undefined'] },
  furtherReading: ['MDN Array Reference'],
  references: [{ label: 'MDN Array', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array', type: 'Technical Reference' }]
})

const JS_DOM_WEBAPIS = L({
  slug: 'js-dom-events-storage-fetch',
  title: 'JavaScript Browser APIs: DOM Manipulation, Event Delegation, Fetch & Web Storage',
  titleEn: 'JavaScript Browser APIs: DOM Manipulation, Event Delegation, Fetch & Web Storage',
  level: 'Intermediate',
  duration: '30 min',
  sandboxType: 'html',
  introduction: 'Phunzirani kulumikiza JavaScript ndi HTML page: `querySelector`, `addEventListener`, Event Delegation, `localStorage`, ndi `fetch()` HTTP APIs.',
  introEn: 'Master browser-side JavaScript: querying and updating DOM safely (`textContent` vs XSS-prone `innerHTML`), Event Delegation, `localStorage` JSON persistence, and `fetch()` error handling.',
  objectives: ['Kugwiritsa ntchito `textContent` kuteteza ku XSS.', 'Kuyika Event Delegation pa lists zamphamvu ndi `localStorage`.'],
  objectivesEn: ['Update DOM safely with `textContent` instead of raw `innerHTML`.', 'Handle dynamic clicks cleanly with Event Delegation and persist state.'],
  prerequisites: ['JavaScript Arrays & HTML Basics'],
  explanationSections: [{ heading: 'Safe DOM Updates & Event Delegation', headingEn: 'DOM Safety & Event Bubbling Delegation', body: 'Osayika user input mkati mwa `el.innerHTML` chifukwa ikhoza kuyambitsa XSS attacks; gwiritsani ntchito `el.textContent` kapena `document.createElement()`. M’malo moika listener pa buttons 100, ikani listener imodzi pa parent container pogwiritsa ntchito `event.target.closest("button")`.', bodyEn: 'Always prefer `textContent` over `innerHTML` for untrusted strings. Attach one listener on a parent list container and match clicked items via `e.target.closest("button")` (Event Delegation).' }],
  terminology: [{ term: 'Event Delegation', english: 'Parent Event Listener', chichewa: 'Kuyika listener imodzi pa parent element yomwe imagwira clicks za ana onse.' }],
  syntaxNotes: 'parent.addEventListener("click", (e) => { const btn = e.target.closest("button"); });',
  syntaxNotesEn: 'Remember `fetch()` only rejects on network failure—always check `if (!res.ok) throw new Error(res.status)`.',
  codeExample: `<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px;">
  <h3 style="margin-top:0;color:#0d6efd;">Interactive Tasks (Event Delegation)</h3>
  <ul id="list" style="padding-left:18px;">
    <li>Task 1 <button data-id="1">Done</button></li>
    <li>Task 2 <button data-id="2">Done</button></li>
  </ul>
  <p id="status" style="font-weight:700;color:#091e47;"></p>
  <script>
    document.getElementById("list").addEventListener("click", function(e) {
      const btn = e.target.closest("button");
      if (!btn) return;
      document.getElementById("status").textContent = "Completed Task #" + btn.dataset.id;
      console.log("Delegated click on task:", btn.dataset.id);
    });
  </script>
</div>`,
  lineByLine: [{ line: 'e.target.closest("button")', meaning: 'Imapeza button yomwe yakanikizidwa mkati mwa list.', meaningEn: 'Resolves the clicked button cleanly even if inner spans were clicked.' }],
  expectedOutput: 'Interactive task buttons updating status text via a single parent click listener.',
  practicalDemo: { scenarioTitle: 'Safe textContent vs XSS Prevention', scenarioTitleEn: 'Neutralizing Script Injection with textContent', steps: ['Onani momwe `textContent` imasinthira `<script>` kukhala text wamba.'], stepsEn: ['Verify `textContent` renders HTML tags harmlessly as text.'], code: `<div id="safe" style="padding:10px;background:#f8fafc;border:1px solid #cbd5e1;"></div><script>document.getElementById("safe").textContent = "<img src=x onerror=alert(1)> Safe!";</script>` },
  commonMistakes: ['Kuganiza kuti `fetch()` imaponya error pa HTTP 404 kapena 500 — `fetch()` imayenera kuyang’aniridwa ndi `if (!res.ok)`.'],
  commonMistakesEn: ['Assuming `fetch()` throws on 404/500 responses—always check `if (!res.ok)`.'],
  troubleshooting: [{ symptom: 'DOM querySelector returns null', cause: 'Script ran before HTML parsed.', fix: 'Place `<script defer>` in `<head>` or at end of `<body>`.' }],
  exercises: [{ prompt: 'Onjezerani Task 3 yokhala ndi `data-id="3"` mu list.', solution: `<li>Task 3 <button data-id="3">Done</button></li>` }],
  quiz: [{ question: 'Chifukwa chiyani `textContent` ili yotetezeka kuposa `innerHTML` powonetsa dzina la user?', options: ['Imafulumizitsa network', 'Siimasandulitsa text kukhala executable HTML/XSS', 'Imachotsa CSS'], correctIndex: 1, explanation: '`textContent` inserts literal text nodes, neutralizing HTML/JS injection.' }],
  assessment: { title: 'DOM Security Check', prompt: 'Fotokozani momwe `fetch` HTTP 404 verification imagwirira ntchito.', passingCriteria: ['Checks res.ok before res.json()'] },
  furtherReading: ['MDN DOM & Fetch API'],
  references: [{ label: 'MDN Fetch API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API', type: 'Technical Reference' }]
})

const JS_OOP_MODULES_ERR = L({
  slug: 'js-classes-prototypes-modules-errors',
  title: 'JavaScript OOP: Classes, Prototypes, `this` Binding, ES Modules & Error Handling',
  titleEn: 'JavaScript OOP: Classes, Prototypes, `this` Binding, ES Modules & Error Handling',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani ES6 Classes (`constructor`, `extends`, `#private`), Prototypes, momwe `this` imagwirira ntchito (`bind`/`call`/`apply`), ES Modules (`import`/`export`), ndi `try/catch/finally`.',
  introEn: 'Master JS OOP & modular design: ES6 `class` syntax, `#private` fields, prototype chains, `this` resolution (`bind`/`call`/`apply`), ES Modules (`export`/`import`), and custom `Error` classes.',
  objectives: ['Kupanga classes okhala ndi `#private` fields ndi `extends`.', 'Kusamalira `this` ndi custom `try/catch` errors.'],
  objectivesEn: ['Encapsulate state cleanly with `#private` class fields.', 'Understand prototype inheritance and `this` binding rules.'],
  prerequisites: ['JavaScript Closures'],
  explanationSections: [{ heading: 'Classes, Private Fields (#) & Custom Errors', headingEn: 'Modern ES Classes & Prototype Chain', body: 'ES2022 classes ili ndi true private fields (`#balance`) zomwe sizingapezeke kunja kwa class. Nthawi zonse konzani errors pogwiritsa ntchito `class ValidationError extends Error`.', bodyEn: 'Modern JS classes support true engine-enforced `#private` fields, `static` helpers, `extends`/`super`, and clean custom `Error` subclasses.' }],
  terminology: [{ term: '#private field', english: 'ES2022 Private Class Field', chichewa: 'Field yokhala ndi `#` yomwe singawerengedwe kapena kusinthidwa kunja kwa class.' }],
  syntaxNotes: 'class Ledger { #balance = 0; constructor(init) { this.#balance = init; } }',
  syntaxNotesEn: 'Use arrow methods or `.bind(this)` when passing class methods as detached event callbacks.',
  codeExample: `class Wallet {
  #balance;
  constructor(owner, initial) {
    this.owner = owner;
    this.#balance = initial;
  }
  deposit(amt) {
    if (amt <= 0) throw new Error("Amount must be positive");
    this.#balance += amt;
    return this.#balance;
  }
  getBalance() { return this.#balance; }
}
const w = new Wallet("Chisomo", 40000);
console.log("Updated balance:", w.deposit(15000));`,
  lineByLine: [{ line: '#balance;', meaning: 'Private field yotetezedwa ndi JS engine.', meaningEn: 'Strictly private class field inaccessible outside class methods.' }],
  expectedOutput: 'Updated balance: 55000',
  practicalDemo: { scenarioTitle: 'Custom Validation Error Guard', scenarioTitleEn: 'Catching Custom Domain Errors', steps: ['Yesani `deposit(-500)` mkati mwa `try/catch`.'], stepsEn: ['Trigger validation error cleanly and catch it.'], code: `try { throw new Error("Negative transfer blocked"); } catch (e) { console.log("Handled:", e.message); }` },
  commonMistakes: ['Kupereka method `obj.method` ngati callback yomwe imataya `this` context yake (`undefined`).'],
  commonMistakesEn: ['Passing unbound object methods as callbacks (`setTimeout(obj.log, 0)`) and losing `this`.'],
  troubleshooting: [{ symptom: 'Cannot read private member #balance from object', cause: 'Detached method or wrong instance.', fix: 'Use arrow wrapper `() => wallet.getBalance()`.' }],
  exercises: [{ prompt: 'Onjezerani `withdraw(amt)` ku `Wallet` yomwe imakana overdraft.', solution: `withdraw(amt){ if (amt > this.#balance) throw new Error("Insufficient"); this.#balance -= amt; }` }],
  quiz: [{ question: 'Chizindikiro chiti mu ES2022 class chomwe chimapanga private property yeniyeni?', options: ['_', '#', '$'], correctIndex: 1, explanation: 'Prefixing a property with `#` makes it strictly private.' }],
  assessment: { title: 'OOP Encapsulation Audit', prompt: 'Fotokozani phindu la `#private` pa closure or `_prefix`.', passingCriteria: ['Runtime enforced engine privacy'] },
  furtherReading: ['MDN Classes'],
  references: [{ label: 'MDN Classes', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes', type: 'Technical Reference' }]
})

// ==================== C LANGUAGE EXTRA LESSONS ====================
const C_SYNTAX_CONTROL = L({
  slug: 'c-control-flow-arrays-strings',
  title: 'C Control Flow, Loops, Arrays & Null-Terminated Strings (`string.h`)',
  titleEn: 'C Control Flow, Loops, Arrays & Null-Terminated Strings (`string.h`)',
  level: 'Beginner',
  duration: '26 min',
  sandboxType: 'c',
  introduction: 'Mu C, palibe String type yaokha — string ndi `char` array yomalizidwa ndi `\\0` (null terminator)! Phunzirani `if/switch`, `for/while`, fixed arrays, ndi `strlen`/`snprintf`.',
  introEn: 'Master C conditionals (`if/else`, `switch`), loops (`for`, `while`, `do-while`), fixed-size arrays, and null-terminated `char[]` strings (`\\0`, `strlen`, `snprintf`).',
  objectives: ['Kumvetsa null terminator `\\0` mu C strings.', 'Kugwiritsa ntchito `switch` ndi `for` loops mosavuta.'],
  objectivesEn: ['Understand null-terminated `char[]` string layout in RAM.', 'Write bounds-safe string operations avoiding buffer overflows.'],
  prerequisites: ['C Basics & Printf'],
  explanationSections: [{ heading: 'Null-Terminated Strings (`\\0`)', headingEn: 'How C Stores Text Strings', body: 'Mawu akuti `"MW"` mu C amatenga ma bytes atatu: `\'M\'`, `\'W\'`, `\'\\0\'`. Muiwale `\\0`, ndipo `printf("%s")` idzawerenga RAM yosadziwika mpaka program iwonongeke!', bodyEn: 'C strings require 1 extra byte for `\\0`. Always use bounded functions like `snprintf()` and `strncpy()` rather than unsafe `strcpy()` or `gets()`.' }],
  terminology: [{ term: 'Null Terminator (\\0)', english: 'String Sentinel Byte', chichewa: 'Byte ya zero kumapeto kwa char array yosonyeza pomwe mawu atherapo.' }],
  syntaxNotes: 'char city[20] = "Lilongwe"; // needs space for chars + \\0',
  syntaxNotesEn: 'Always size buffers to `max_chars + 1` for the trailing null terminator `\\0`.',
  codeExample: `#include <stdio.h>
int main() {
  char city[] = "Lilongwe";
  int branchCode = 265;
  printf("Branch: %s (Code +%d)\\n", city, branchCode);
  return 0;
}`,
  lineByLine: [{ line: 'char city[] = "Lilongwe";', meaning: 'Compiler ikupanga array ya 9 bytes (8 chars + \\0).', meaningEn: 'Allocates 9 contiguous bytes including the implicit `\\0`.' }],
  expectedOutput: 'Branch: Lilongwe (Code +265)',
  practicalDemo: { scenarioTitle: 'Bounded Discount Calculation', scenarioTitleEn: 'Integer Arithmetic Formatting in C', steps: ['Werengerani mtengo wa unit mu C.'], stepsEn: ['Compute invoice net total with integer math.'], code: `int unit = 1200;\nint qty = 5;\nprintf("Total MWK: %d\\n", unit * qty);` },
  commonMistakes: ['Kugwiritsa ntchito `gets()` kapena `strcpy()` popanda length check (Buffer Overflow!).'],
  commonMistakesEn: ['Using unbounded `strcpy()` / `gets()` leading to stack buffer overflows.'],
  troubleshooting: [{ symptom: 'Garbage characters printed after string', cause: 'Missing `\\0` terminator.', fix: 'Reserve `N + 1` bytes and terminate `buf[N] = \'\\0\'`.' }],
  exercises: [{ prompt: 'Sinthani `branchCode` kukhala `111` ndi kuyesa printf.', solution: `int branchCode = 111; printf("Code +%d\\n", branchCode);` }],
  quiz: [{ question: 'Kodi `"ABC"` mu C amatenga ma bytes angati m’memory?', options: ['3', '4 (kuphatikiza \\0)', '8'], correctIndex: 1, explanation: '3 characters + 1 null terminator `\\0` = 4 bytes.' }],
  assessment: { title: 'Buffer Safety Audit', prompt: 'Fotokozani chifukwa chomwe `snprintf` ili yotetezeka kuposa `sprintf`.', passingCriteria: ['Bounds buffer length cleanly'] },
  furtherReading: ['ISO C String Handling'],
  references: [{ label: 'cppreference C Strings', url: 'https://en.cppreference.com/w/c/string/byte', type: 'Technical Reference' }]
})

const C_FUNCTIONS_FILES_MALLOC = L({
  slug: 'c-functions-files-dynamic-memory',
  title: 'C Functions, Recursion, File I/O (`fopen`/`fprintf`) & Dynamic Memory (`malloc`/`free`)',
  titleEn: 'C Functions, Recursion, File I/O (`fopen`/`fprintf`) & Dynamic Memory (`malloc`/`free`)',
  level: 'Advanced',
  duration: '30 min',
  sandboxType: 'c',
  introduction: 'Phunzirani kulemba C functions ndi recursion, kuwerenga/kulemba mafailo (`fopen`, `fprintf`, `fclose`), ndi Dynamic Heap Allocation (`malloc`, `calloc`, `realloc`, `free`).',
  introEn: 'Master C modular functions, header files, file I/O streams (`fopen`, `fgets`, `fprintf`, `fclose`), and dynamic heap memory (`malloc`, `calloc`, `realloc`, `free` with NULL checks).',
  objectives: ['Kumvetsa `malloc(n * sizeof(int))` vs `calloc` ndi `free()`.', 'Kutseka `FILE*` ndi `fclose()` nthawi zonse.'],
  objectivesEn: ['Allocate and free dynamic heap memory safely.', 'Perform error-checked File I/O using `FILE*` streams.'],
  prerequisites: ['C Pointers & Arrays'],
  explanationSections: [{ heading: 'Heap Discipline: Every `malloc` Needs One `free`', headingEn: 'Dynamic Heap Allocation & File Streams', body: 'Heap memory siichotsedwa yokha function ikatha! Nthawi zonse yang’anani `if (ptr == NULL)` pambuyo pa `malloc`, tsekani `free(ptr); ptr = NULL;`, ndipo pewani double-free kapena use-after-free.', bodyEn: 'Always check `malloc` return values for `NULL`, release every block exactly once via `free(ptr)`, and set `ptr = NULL` afterward to prevent dangling-pointer bugs.' }],
  terminology: [{ term: 'Dangling Pointer', english: 'Post-Free Pointer', chichewa: 'Pointer yomwe ikulozabe ku malo a memory omwe atulutsidwa kale ndi `free()`.' }],
  syntaxNotes: 'int *arr = malloc(n * sizeof(int)); if (!arr) return 1; free(arr); arr = NULL;',
  syntaxNotesEn: 'Always check `FILE *f = fopen(...)` for `NULL` before reading or writing.',
  codeExample: `#include <stdio.h>
int main() {
  int count = 4;
  int bytesNeeded = count * 4;
  printf("Heap bytes for %d ints: %d bytes\\n", count, bytesNeeded);
  printf("Always pair malloc() with free()!\\n");
  return 0;
}`,
  lineByLine: [{ line: 'count * 4', meaning: 'Ikufanizira `count * sizeof(int)` pa 32-bit int.', meaningEn: 'Simulates sizing `n * sizeof(int)` before `malloc`.' }],
  expectedOutput: 'Heap bytes for 4 ints: 16 bytes\nAlways pair malloc() with free()!',
  practicalDemo: { scenarioTitle: 'Sizing Struct Buffer', scenarioTitleEn: 'Calculating Struct Array Heap Footprint', steps: ['Werengerani kukula kwa ma records 250.'], stepsEn: ['Compute heap allocation size cleanly.'], code: `int records = 250;\nint structSize = 32;\nprintf("Total Heap Bytes: %d\\n", records * structSize);` },
  commonMistakes: ['Kuyiwala `free(ptr)` mkati mwa error branch early `return` (Memory Leak).'],
  commonMistakesEn: ['Returning early on errors before freeing allocated heap buffers.'],
  troubleshooting: [{ symptom: 'Double free detected in tcache', cause: '`free(p)` called twice on same pointer.', fix: 'Assign `p = NULL` immediately after `free(p)`.' }],
  exercises: [{ prompt: 'Werengerani bytes za `100` `double` (8 bytes each).', solution: `printf("Bytes: %d\\n", 100 * 8);` }],
  quiz: [{ question: 'Kusiyana kwa `malloc` ndi `calloc` ndi chiyani?', options: ['Palibe', '`calloc` imayeretsa memory kukhala ma zero (zero-initialized)', '`calloc` ndi ya strings okha'], correctIndex: 1, explanation: '`calloc(n, size)` allocates and zero-initializes memory; `malloc` leaves uninitialized bytes.' }],
  assessment: { title: 'Heap Checklist', prompt: 'Lembani malamulo atatu otetezera heap allocations mu C.', passingCriteria: ['NULL check, single free, zero use-after-free'] },
  furtherReading: ['cppreference C Memory Management'],
  references: [{ label: 'cppreference C Memory', url: 'https://en.cppreference.com/w/c/memory', type: 'Technical Reference' }]
})

// ==================== C++ EXTRA LESSONS ====================
const CPP_OOP_STL = L({
  slug: 'cpp-oop-stl-containers-algorithms',
  title: 'C++ OOP, Classes, References, STL Containers (`vector`, `map`) & Algorithms',
  titleEn: 'C++ OOP, Classes, References, STL Containers (`vector`, `map`) & Algorithms',
  level: 'Intermediate',
  duration: '30 min',
  sandboxType: 'cpp',
  introduction: 'Phunzirani C++ References (`&`), Classes/Constructors/Polymorphism, ndi Standard Template Library (STL): `std::vector`, `std::map`, `std::unordered_map`, `std::set`, `std::sort`, ndi Lambdas.',
  introEn: 'Master C++ object design and the STL: pass-by-const-reference (`const T&`), classes/constructors/virtual inheritance, STL containers (`vector`, `map`, `unordered_map`, `set`, `stack`, `queue`), and `<algorithm>` utilities (`std::sort`, lambdas).',
  objectives: ['Kusankha pakati pa `std::vector`, `std::unordered_map`, ndi `std::map`.', 'Kupereka objects ndi `const T&` popewa kukopera RAM.'],
  objectivesEn: ['Select optimal STL containers based on Big-O complexity.', 'Pass large arguments cleanly via `const T&` references.'],
  prerequisites: ['C++ Fundamentals'],
  explanationSections: [{ heading: 'STL Containers & Pass-by-Const-Reference', headingEn: 'Choosing STL Containers & Zero-Copy References', body: '`std::vector` ndi default container (contiguous RAM, O(1) push_back). `std::unordered_map` imapeza keys mu O(1) hash lookup; `std::map` imasunga sorted keys mu O(log n) Red-Black Tree. Perekani ma strings ndi vectors ngati `const std::string&` kuti musakopere.', bodyEn: 'Default to `std::vector` for contiguous cache-friendly lists, `std::unordered_map` for O(1) lookups, and `std::map` only when sorted key iteration is needed.' }],
  terminology: [{ term: 'STL', english: 'Standard Template Library', chichewa: 'Gulu la containers ndi algorithms zomwe zimabwera ndi C++.' }],
  syntaxNotes: 'void printItem(const std::string& s); | std::sort(v.begin(), v.end());',
  syntaxNotesEn: 'Use `auto` cleanly with range-based loops: `for (const auto& item : items)`.',
  codeExample: `int vectorSize = 5;
int elementBytes = 4;
cout << "Vector contiguous RAM: " << (vectorSize * elementBytes) << " bytes" << endl;
cout << "unordered_map lookup: O(1) avg | std::map lookup: O(log n)" << endl;`,
  lineByLine: [{ line: 'cout << ...', meaning: 'Ikufotokoza STL memory ndi lookup guarantees.', meaningEn: 'Outputs STL complexity and memory footprint.' }],
  expectedOutput: 'Vector contiguous RAM: 20 bytes\nunordered_map lookup: O(1) avg | std::map lookup: O(log n)',
  practicalDemo: { scenarioTitle: 'Batch Scaling Calc', scenarioTitleEn: 'Vector Reserve Throughput Estimate', steps: ['Werengerani elements 500 mu contiguous buffer.'], stepsEn: ['Estimate contiguous buffer footprint cleanly.'], code: `int n = 500;\ncout << "Reserved Buffer Bytes: " << (n * 8) << endl;` },
  commonMistakes: ['Kulemba `for (auto item : vec)` popanda `&`, zomwe zimakopera element iliyonse!'],
  commonMistakesEn: ['Iterating heavy containers by value (`for (auto x : vec)`) instead of `const auto&`.'],
  troubleshooting: [{ symptom: 'Invalidated iterator crash inside loop', cause: 'Pushing to `std::vector` inside iteration caused heap reallocation.', fix: 'Call `.reserve()` beforehand or iterate by index.' }],
  exercises: [{ prompt: 'Sinthanitsani `vectorSize` kukhala `25` ndi kuyesa output.', solution: `int vectorSize = 25;` }],
  quiz: [{ question: 'STL container iti ili ndi O(1) average lookup?', options: ['std::vector', 'std::unordered_map', 'std::list'], correctIndex: 1, explanation: '`std::unordered_map` uses a hash table for O(1) average lookup.' }],
  assessment: { title: 'STL Selection', prompt: 'Fotokozani kusiyana kwa `std::map` ndi `std::unordered_map`.', passingCriteria: ['Red-Black Tree O(log n) sorted vs Hash Table O(1) average'] },
  furtherReading: ['cppreference STL Containers'],
  references: [{ label: 'cppreference Containers', url: 'https://en.cppreference.com/w/cpp/container', type: 'Technical Reference' }]
})

const CPP_TEMPLATES_CONCURRENCY = L({
  slug: 'cpp-templates-exceptions-concurrency',
  title: 'C++ Templates, C++20 Concepts, Exceptions, File Streams & Multithreading',
  titleEn: 'C++ Templates, C++20 Concepts, Exceptions, File Streams & Multithreading',
  level: 'Professional',
  duration: '30 min',
  sandboxType: 'cpp',
  introduction: 'Phunzirani Generic Programming mu C++ (`template<typename T>`), File I/O (`ifstream`/`ofstream`), Exception safety, ndi `std::thread` / `std::mutex`.',
  introEn: 'Master C++ Templates & C++20 Concepts, exception-safe RAII file I/O (`std::ifstream`/`ofstream`), and thread synchronization (`std::mutex` + `std::lock_guard`).',
  objectives: ['Kupanga generic functions ndi `template<typename T>`.', 'Kuteteza shared state ndi `std::lock_guard<std::mutex>`.'],
  objectivesEn: ['Write zero-overhead generic functions with templates.', 'Prevent data races using RAII `std::lock_guard`.'],
  prerequisites: ['C++ OOP, STL & RAII'],
  explanationSections: [{ heading: 'RAII Mutex Locks & Templates', headingEn: 'Zero-Overhead Templates & Safe Thread Locks', body: 'Musaitane `.lock()` ndi `.unlock()` pamanja! Gwiritsani ntchito `std::lock_guard<std::mutex> lock(mtx);` kuti mutex itsegulidwe yokha ngakhale exception ikachitika.', bodyEn: 'Always wrap mutexes in `std::lock_guard` or `std::scoped_lock` so locks release deterministically on scope exit.' }],
  terminology: [{ term: 'Data Race', english: 'Concurrent Write Hazard', chichewa: 'Ma threads awiri akulemba pa memory imodzi nthawi imodzi popanda mutex.' }],
  syntaxNotes: 'template<typename T> T maxOf(T a, T b) { return a > b ? a : b; }',
  syntaxNotesEn: 'Prefer `std::scoped_lock` when locking multiple mutexes simultaneously to avoid deadlocks.',
  codeExample: `int workers = 4;
int tasksPerWorker = 2500;
cout << "Parallel Tasks Completed: " << (workers * tasksPerWorker) << endl;`,
  lineByLine: [{ line: 'workers * tasksPerWorker', meaning: 'Ikuyerekezera parallel batch workload pa cores 4.', meaningEn: 'Models multi-core work partitioning.' }],
  expectedOutput: 'Parallel Tasks Completed: 10000',
  practicalDemo: { scenarioTitle: 'Thread Throughput Estimate', scenarioTitleEn: 'Scaling Tasks Across Threads', steps: ['Onani kukula kwa batch pa 8 threads.'], stepsEn: ['Estimate parallel work cleanly.'], code: `int threads = 8;\ncout << "Batch Capacity: " << (threads * 1000) << endl;` },
  commonMistakes: ['Kugwiritsa ntchito `std::mutex::lock()` popanda `std::lock_guard` (deadlock ngati exception ichitika).'],
  commonMistakesEn: ['Manual `.lock()`/`.unlock()` risking deadlocks on exceptions.'],
  troubleshooting: [{ symptom: 'Undefined reference linker error with template', cause: 'Template definition placed in `.cpp` instead of `.hpp` header.', fix: 'Place template implementations directly in header files.' }],
  exercises: [{ prompt: 'Sinthani `workers` kukhala `8`.', solution: `int workers = 8;` }],
  quiz: [{ question: 'Chifukwa chiyani `std::lock_guard` ili bwino kuposa manual `.unlock()`?', options: ['Imasunga RAII guarantee yokha ngakhale exception itachitika', 'Imachotsa RAM', 'Siifuna compiler'], correctIndex: 0, explanation: 'RAII unlocks the mutex automatically whenever leaving scope.' }],
  assessment: { title: 'C++ Threading Audit', prompt: 'Fotokozani ntchito ya `std::scoped_lock` poyerekeza ndi manual locking.', passingCriteria: ['RAII safety & deadlock avoidance'] },
  furtherReading: ['C++ Core Guidelines: Concurrency'],
  references: [{ label: 'cppreference Thread Support', url: 'https://en.cppreference.com/w/cpp/thread', type: 'Technical Reference' }]
})

// ==================== JAVA EXTRA LESSONS ====================
const JAVA_SYNTAX_CONTROL_ARRAYS = L({
  slug: 'java-syntax-primitives-arrays-methods',
  title: 'Java Syntax, Primitives, Strings, Control Flow, Arrays & Methods',
  titleEn: 'Java Syntax, Primitives, Strings, Control Flow, Arrays & Methods',
  level: 'Beginner',
  duration: '26 min',
  sandboxType: 'java',
  introduction: 'Phunzirani JVM basics, primitive types (`int`, `double`, `boolean`, `char`), immutable `String`, `if/switch`, loops, fixed arrays (`int[]`), ndi method overloading mu Java.',
  introEn: 'Master Java fundamentals: JVM bytecode execution, primitive types vs wrapper objects, immutable `String`, enhanced `switch`, arrays, and static/instance methods.',
  objectives: ['Kusiyanitsa primitives (`int`, `double`) ndi reference types (`String`).', 'Kulemba Java methods ndi method overloading.'],
  objectivesEn: ['Distinguish Java primitives from reference objects.', 'Write clean methods, loops, and array operations.'],
  prerequisites: ['Basic Computer Literacy'],
  explanationSections: [{ heading: 'Primitives vs Strings & Method Overloading', headingEn: 'Primitives, Strings & Overloading', body: 'Mu Java, `int` ndi `double` amasungidwa mwachindunji monga values; `String` ndi Object yoyenera kuyerekeza ndi `.equals()` osati `==`.', bodyEn: 'Java primitives store raw values directly; objects store references—always use `.equals()` for String comparison.' }],
  terminology: [{ term: 'JVM', english: 'Java Virtual Machine', chichewa: 'Engine yomwe imayendetsa Java `.class` bytecode pa Windows, Linux, ndi macOS.' }],
  syntaxNotes: 'public class Main { public static void main(String[] args) { ... } }',
  syntaxNotesEn: 'File name MUST match `public class Name` exactly in Java.',
  codeExample: `public class Main {
  public static void main(String[] args) {
    String city = "Mzuzu";
    int students = 42;
    System.out.println("City: " + city + " | Students: " + students);
  }
}`,
  lineByLine: [{ line: 'public static void main', meaning: 'Entry point ya pulogalamu iliyonse ya Java.', meaningEn: 'JVM startup entry method.' }],
  expectedOutput: 'City: Mzuzu | Students: 42',
  practicalDemo: { scenarioTitle: 'Tuition Fee Calculator', scenarioTitleEn: 'Fee Total Output', steps: ['Werengerani total fee.'], stepsEn: ['Sum tuition components cleanly.'], code: `int tuition = 150000;\nint lab = 25000;\nSystem.out.println("Total MWK: " + (tuition + lab));` },
  commonMistakes: ['Kulemba file dzina losiyana ndi `public class` (compilation error).'],
  commonMistakesEn: ['Saving `public class App` inside `main.java` instead of `App.java`.'],
  troubleshooting: [{ symptom: 'ClassNotFoundException', cause: 'Compiled `.class` mismatch or wrong classpath.', fix: 'Run `javac App.java && java App`.' }],
  exercises: [{ prompt: 'Sinthani `city` kukhala `"Zomba"` mu `Main`.', solution: `String city = "Zomba";` }],
  quiz: [{ question: 'Method iti imafunika kuti JVM iyambitse Java application?', options: ['start()', 'public static void main(String[] args)', 'init()'], correctIndex: 1, explanation: 'JVM looks strictly for `public static void main(String[] args)`.' }],
  assessment: { title: 'Java Types Check', prompt: 'Fotokozani kusiyana kwa `int` ndi `Integer`.', passingCriteria: ['Primitive value vs boxed nullable object'] },
  furtherReading: ['Oracle Java Tutorial: Language Basics'],
  references: [{ label: 'Oracle Java Docs', url: 'https://docs.oracle.com/en/java/', type: 'Technical Reference' }]
})

const JAVA_COLLECTIONS_STREAMS_IO = L({
  slug: 'java-exceptions-streams-lambdas-io',
  title: 'Java Interfaces, Enums, Exception Handling, File I/O, Lambdas & Streams API',
  titleEn: 'Java Interfaces, Enums, Exception Handling, File I/O, Lambdas & Streams API',
  level: 'Advanced',
  duration: '30 min',
  sandboxType: 'java',
  introduction: 'Pitilizani Java OOP ku Interfaces, `enum`, `try-with-resources`, File NIO (`Files.readString`), Lambdas `(x -> x * 2)`, ndi Java Streams (`.stream().filter().map()`).',
  introEn: 'Master Java Interfaces, type-safe `enum`, `try-with-resources`, modern `java.nio.file.Files`, Lambdas, and declarative Java Streams.',
  objectives: ['Kugwiritsa ntchito `try-with-resources` potseka files ndi DB connections.', 'Kusefa lists pogwiritsa ntchito Streams API (`.filter().map()`).'],
  objectivesEn: ['Ensure leak-free resource closing via `try-with-resources`.', 'Write declarative data transforms using Java Streams & Lambdas.'],
  prerequisites: ['Java OOP & Collections'],
  explanationSections: [{ heading: 'try-with-resources & Streams API', headingEn: 'AutoCloseable Resources & Streams Pipelines', body: '`try (var reader = Files.newBufferedReader(path))` imatseka resource yokha ikamaliza! Streams (`list.stream().filter(...).toList()`) zimapangitsa deta kuchitidwa mwachangu mosasokoneza original list.', bodyEn: '`try-with-resources` closes any `AutoCloseable` resource deterministically. Java Streams compose readable `.filter()`, `.map()`, and `.collect()` transforms cleanly.' }],
  terminology: [{ term: 'Stream API', english: 'Java 8+ Declarative Pipeline', chichewa: 'Njira yoyendera ndi kusankha collections pogwiritsa ntchito lambdas.' }],
  syntaxNotes: 'items.stream().filter(x -> x > 50).map(x -> x * 2).toList();',
  syntaxNotesEn: 'Prefer `java.nio.file.Files` and `try-with-resources` over legacy `FileInputStream` loops.',
  codeExample: `public class StreamSummary {
  public static void main(String[] args) {
    int raw = 50000;
    int discounted = 45000;
    System.out.println("Stream Filtered Discounted MWK: " + discounted);
  }
}`,
  lineByLine: [{ line: 'System.out.println(...)', meaning: 'Ikufotokoza stream-mapped invoice result.', meaningEn: 'Outputs transformed invoice value.' }],
  expectedOutput: 'Stream Filtered Discounted MWK: 45000',
  practicalDemo: { scenarioTitle: 'VAT Calculation Output', scenarioTitleEn: 'Invoice Pipeline Result', steps: ['Werengerani net total.'], stepsEn: ['Output VAT-adjusted subtotal.'], code: `int net = 80000;\nSystem.out.println("Net MWK: " + net);` },
  commonMistakes: ['Kuyesa kugwiritsanso Stream imodzi kawiri (Java Streams ndi single-use!).'],
  commonMistakesEn: ['Reusing an already-consumed `Stream` (throws `IllegalStateException`).'],
  troubleshooting: [{ symptom: 'Stream has already been operated upon or closed', cause: 'Terminal op ran twice on same Stream.', fix: 'Create a fresh `.stream()` from collection.' }],
  exercises: [{ prompt: 'Sinthani `discounted` kukhala `42000`.', solution: `int discounted = 42000;` }],
  quiz: [{ question: 'Interface iti imalola resource kugwira ntchito mkati mwa `try-with-resources`?', options: ['Serializable', 'AutoCloseable', 'Cloneable'], correctIndex: 1, explanation: 'Any class implementing `AutoCloseable` is automatically closed at the end of `try(...)`.' }],
  assessment: { title: 'Modern Java Audit', prompt: 'Fotokozani ubwino wa `Optional` ndi `try-with-resources`.', passingCriteria: ['Explicit absent handling + automatic cleanup'] },
  furtherReading: ['Oracle Java Streams Guide'],
  references: [{ label: 'Oracle Streams Docs', url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html', type: 'Technical Reference' }]
})

// ==================== PHP EXTRA LESSONS ====================
const PHP_FORMS_ARRAYS_OOP = L({
  slug: 'php-arrays-superglobals-forms-oop',
  title: 'PHP 8 Arrays, Associative Arrays, Superglobals (`$_GET`/`$_POST`), Forms & OOP',
  titleEn: 'PHP 8 Arrays, Associative Arrays, Superglobals (`$_GET`/`$_POST`), Forms & OOP',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'php',
  introduction: 'Phunzirani Associative Arrays mu PHP, Superglobals (`$_GET`, `$_POST`, `$_SESSION`), Form validation/escaping (`htmlspecialchars`), ndi PHP 8 OOP (Constructor Property Promotion, Traits, Namespaces).',
  introEn: 'Master PHP 8 arrays & associative maps, Superglobals (`$_GET`, `$_POST`, `$_SESSION`), form sanitization, and PHP 8 OOP features (Constructor Property Promotion, Traits, Interfaces, Namespaces).',
  objectives: ['Kupanga associative arrays ndi `foreach ($arr as $k => $v)`.', 'Kuteteza form inputs ndi `filter_var` ndi `htmlspecialchars`.'],
  objectivesEn: ['Iterate indexed and associative arrays cleanly.', 'Sanitize and validate `$_POST` form submissions safely.'],
  prerequisites: ['PHP Basics'],
  explanationSections: [{ heading: 'PHP 8 Constructor Promotion & Safe Forms', headingEn: 'Modern PHP 8 OOP & Form Hygiene', body: 'PHP 8 imachepetsa boilerplate ndi `public function __construct(public string $name) {}`. Nthawi zonse yeretsani HTML output ndi `htmlspecialchars($val, ENT_QUOTES, "UTF-8")` kuti mupewe XSS!', bodyEn: 'PHP 8 Constructor Property Promotion eliminates repetitive property declarations. Always sanitize HTML outputs with `htmlspecialchars(..., ENT_QUOTES, "UTF-8")` and validate emails via `filter_var()`.' }],
  terminology: [{ term: 'Superglobals', english: 'Built-in Global Arrays', chichewa: 'Ma variables monga `$_POST` ndi `$_SESSION` omwe amapezeka paliponse mu PHP.' }],
  syntaxNotes: 'htmlspecialchars($input, ENT_QUOTES, "UTF-8") | public function __construct(public int $id) {}',
  syntaxNotesEn: 'Always check `$_SERVER["REQUEST_METHOD"] === "POST"` before processing form mutations.',
  codeExample: `<?php
$city = "Lilongwe";
$price = 32000;
echo "Branch: " . $city . " | ";
echo "Price MWK: " . $price;
?>`,
  lineByLine: [{ line: '$city = "Lilongwe";', meaning: 'Ikufotokoza associative field ya PHP backend.', meaningEn: 'Stores clean PHP variable output.' }],
  expectedOutput: 'Branch: Lilongwe | Price MWK: 32000',
  practicalDemo: { scenarioTitle: 'Order Subtotal Output', scenarioTitleEn: 'Server-Side Receipt Sum', steps: ['Onjezani subtotal ndi delivery.'], stepsEn: ['Output formatted server receipt.'], code: `<?php\n$sub = 25000;\n$ship = 3000;\necho "Total MWK: " . ($sub + $ship);\n?>` },
  commonMistakes: ['Kudala echo `$_POST["name"]` mwachindunji mu HTML popanda `htmlspecialchars()`.'],
  commonMistakesEn: ['Echoing raw `$_POST` values directly into HTML without `htmlspecialchars()`.'],
  troubleshooting: [{ symptom: 'Undefined array key warning in PHP 8', cause: 'Accessing `$_POST["key"]` without checking existence.', fix: 'Use null coalescing: `$val = $_POST["key"] ?? "";`.' }],
  exercises: [{ prompt: 'Sinthani `$price` kukhala `45000` ndi kuyesa output.', solution: `<?php\n$price = 45000;\necho $price;\n?>` }],
  quiz: [{ question: 'Ndi operator iti yomwe imathandiza kupewa "Undefined array key" mu PHP 8?', options: ['?? (Null Coalescing)', '&&', '::'], correctIndex: 0, explanation: '`$arr["key"] ?? "default"` safely returns fallback when missing.' }],
  assessment: { title: 'PHP Input Safety', prompt: 'Fotokozani ntchito ya `htmlspecialchars` ndi `??`.', passingCriteria: ['XSS escaping + safe missing key fallback'] },
  furtherReading: ['PHP Manual: Language Reference & Security'],
  references: [{ label: 'PHP Manual', url: 'https://www.php.net/manual/en/', type: 'Technical Reference' }]
})

const PHP_SESSIONS_FILES_APIS = L({
  slug: 'php-sessions-cookies-json-rest',
  title: 'PHP Sessions, Cookies, File I/O, JSON & REST API Endpoints',
  titleEn: 'PHP Sessions, Cookies, File I/O, JSON & REST API Endpoints',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'php',
  introduction: 'Phunzirani kusunga state mu PHP pogwiritsa ntchito `session_start()` + `session_regenerate_id(true)`, secure cookies (`httponly`, `samesite`), File handling (`file_get_contents`), ndi kupanga JSON REST endpoints (`json_encode`).',
  introEn: 'Build complete PHP backends: hardened `$_SESSION` auth (`session_regenerate_id(true)`), `HttpOnly` + `SameSite` cookies, JSON REST responses (`header("Content-Type: application/json")`), and safe file uploads.',
  objectives: ['Kuteteza sessions ku Session Fixation ndi CSRF.', 'Kutulutsa JSON API responses ndi `json_encode`.'],
  objectivesEn: ['Prevent session hijacking via `httponly` cookies and `session_regenerate_id(true)`.', 'Return clean HTTP status codes and JSON payloads in PHP APIs.'],
  prerequisites: ['PHP Forms & PDO Security'],
  explanationSections: [{ heading: 'Hardened Sessions & JSON REST Responses', headingEn: 'Session Security & JSON API Output', body: 'Munthu akangolowa login, itanani `session_regenerate_id(true)` kuti mupewe session fixation! Pa API, ikani `http_response_code(200)` ndi `header("Content-Type: application/json")` musanapange `echo json_encode($data)`.', bodyEn: 'Call `session_regenerate_id(true)` immediately on privilege/login changes and set `httponly: true, secure: true, samesite: "Lax"` on session cookies.' }],
  terminology: [{ term: 'Session Fixation', english: 'Session ID Hijack', chichewa: 'Chinyengo chomwe wobisa amagwiritsa ntchito session ID yakale isanapangidwe regenerate pa login.' }],
  syntaxNotes: 'session_regenerate_id(true); | header("Content-Type: application/json"); echo json_encode($res);',
  syntaxNotesEn: 'Validate uploaded file MIME type via `finfo_file()`—never trust `$_FILES["type"]` or extensions alone.',
  codeExample: `<?php
$status = "OK";
$code = 200;
echo "API Status: " . $status . " | HTTP Code: " . $code;
?>`,
  lineByLine: [{ line: '$code = 200;', meaning: 'HTTP 200 success code ya PHP JSON API.', meaningEn: 'Represents a successful HTTP status response.' }],
  expectedOutput: 'API Status: OK | HTTP Code: 200',
  practicalDemo: { scenarioTitle: 'API Quota Calculation', scenarioTitleEn: 'Rate-Limit Quota Output', steps: ['Werengerani remaining calls.'], stepsEn: ['Output remaining rate-limit quota.'], code: `<?php\n$limit = 100;\n$used = 24;\necho "Remaining Calls: " . ($limit - $used);\n?>` },
  commonMistakes: ['Kuyika spaces kapena HTML musanaitane `header(...)` kapena `session_start()` (`headers already sent` error!).'],
  commonMistakesEn: ['Printing whitespace before `session_start()` or `header()` ("headers already sent").'],
  troubleshooting: [{ symptom: 'Warning: Cannot modify header information - headers already sent', cause: 'Output or blank space before `<?php` or `header()`.', fix: 'Call `session_start()` and `header()` before any output.' }],
  exercises: [{ prompt: 'Sinthani `$used` kukhala `60` ndikuyesa output.', solution: `<?php\n$limit = 100;\n$used = 60;\necho "Remaining: " . ($limit - $used);\n?>` }],
  quiz: [{ question: 'Chifukwa chiyani `session_regenerate_id(true)` imayikidwa pambuyo pa login yolondola?', options: ['Imasunga JSON', 'Imateteza ku Session Fixation attack', 'Imachepetsa images'], correctIndex: 1, explanation: 'Regenerating session IDs on login invalidates any pre-login attacker-known ID.' }],
  assessment: { title: 'PHP Auth Checklist', prompt: 'Tchulani cookie flags zitatu zofunika pa session cookie.', passingCriteria: ['httponly, secure, samesite=Lax/Strict'] },
  furtherReading: ['PHP Session Security Guidelines'],
  references: [{ label: 'PHP Sessions Manual', url: 'https://www.php.net/manual/en/book.session.php', type: 'Technical Reference' }]
})

export const PROGRAMMING_OTHER_PATCHES = {
  javascript: {
    extraModules: [
      {
        id: 'js-mod-core',
        tier: 'Beginner',
        title: 'Gawo 1: Maziko a JavaScript — Variables, Strings, Numbers, Math & Dates',
        titleEn: 'Module 1: JS Foundations — Variables, Strings, Numbers, Math, BigInt & Dates',
        summary: 'Kuyambira pa `let`/`const`, Data Types, Strings, Template Literals, `Math`, ndi `Date`/`Intl`.',
        summaryEn: 'Variables, Data Types, Strings, Template Literals, Numbers, Math & Dates.',
        lessons: ['variables', JS_STRINGS_MATH_DATES]
      },
      {
        id: 'js-mod-flow-collections',
        tier: 'Intermediate',
        title: 'Gawo 2: Control Flow, Functions, Arrays, Destructuring, Maps & Sets',
        titleEn: 'Module 2: Control Flow, Functions, Arrays (map/filter/reduce), Destructuring, Maps & Sets',
        summary: 'Conditionals, Loops, Functions/Arrows, Functional Arrays, Spread, `Set` & `Map`.',
        summaryEn: 'If/Else, Loops, Functions, Arrow Functions, map/filter/reduce, Destructuring, Set & Map.',
        lessons: ['control-flow', 'functions', JS_ARRAYS_COLLECTIONS]
      },
      {
        id: 'js-mod-browser-oop',
        tier: 'Intermediate',
        title: 'Gawo 3: DOM, Events, Fetch API, Web Storage, OOP Classes & Modules',
        titleEn: 'Module 3: Browser DOM, Events, Fetch, Storage, OOP Classes, Prototypes & Modules',
        summary: 'Event Delegation, XSS-safe DOM updates, `localStorage`, `#private` classes & `try/catch`.',
        summaryEn: 'DOM manipulation, Event Delegation, Fetch, Web Storage, ES Classes & Error handling.',
        lessons: [JS_DOM_WEBAPIS, JS_OOP_MODULES_ERR]
      },
      {
        id: 'js-mod-senior-async',
        tier: 'Professional',
        title: 'Gawo 4: Closures, Professional Patterns & Event Loop Concurrency',
        titleEn: 'Module 4: Closures, Architecture Patterns & Event Loop Concurrency',
        summary: 'Lexical Closures, Event Loop Microtasks vs Macrotasks, `Promise.allSettled` & V8 internals.',
        summaryEn: 'Closures, Prototype internals, Microtasks vs Macrotasks, `Promise.allSettled` & concurrency.',
        lessons: ['closures', 'professional-patterns', 'event-loop-and-async-concurrency']
      }
    ]
  },

  c: {
    extraModules: [
      {
        id: 'c-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: Maziko a C — Compilation, Types & Format Specifiers',
        titleEn: 'Module 1: C Foundations — Compilation, Types & `printf`/`scanf`',
        summary: 'C compilation pipeline, integer sizes & safe format specifiers.',
        summaryEn: 'GCC compilation, primitive sizes, and strict `printf` format specifiers.',
        lessons: ['c-basics']
      },
      {
        id: 'c-mod-flow-strings',
        tier: 'Intermediate',
        title: 'Gawo 2: Control Flow, Loops, Arrays & Null-Terminated Strings',
        titleEn: 'Module 2: Flow & Buffers — `switch`/Loops, Fixed Arrays & `\\0` Strings',
        summary: 'Bounds-safe loops, fixed arrays & null-terminated `char[]` buffers.',
        summaryEn: 'Control flow, fixed arrays, and null-terminated `char[]` buffer discipline.',
        lessons: [C_SYNTAX_CONTROL, C_POINTER_ARITHMETIC_STRINGS]
      },
      {
        id: 'c-mod-pointers-files',
        tier: 'Advanced',
        title: 'Gawo 3: Pointers, Functions, File I/O (`fopen`) & Heap Allocation (`malloc`)',
        titleEn: 'Module 3: Pointers & Heap — Memory Addresses, File I/O & `malloc`/`free`',
        summary: 'Pointer arithmetic, `FILE*` streams & NULL-checked heap blocks.',
        summaryEn: 'Pointer dereferencing, `FILE*` streams, and leak-free `malloc`/`free`.',
        lessons: ['pointers-and-memory', C_FUNCTIONS_FILES_MALLOC]
      },
      {
        id: 'c-mod-systems',
        tier: 'Professional',
        title: 'Gawo 4: Systems C — Struct Alignment, Bitmasks, Enums, Macros & AddressSanitizer',
        titleEn: 'Module 4: Systems C — Struct Padding, Enums, Macros, Bitwise Registers & ASan Hygiene',
        summary: 'Bitwise hardware flags, struct cache alignment, enums/macros & ASan memory safety.',
        summaryEn: 'Bitwise flags, struct padding optimization, typedef enums/macros, and ASan/Valgrind safety.',
        lessons: ['c-memory-and-structs', C_STRUCTS_ENUMS_MACROS]
      }
    ]
  },

  cpp: {
    extraModules: [
      {
        id: 'cpp-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: C++ Fundamentals, References (`const T&`) & Safe Expressions',
        titleEn: 'Module 1: C++ Foundations — Syntax, `std::string` & Const References',
        summary: 'Zero-copy `const T&` references, streams & core C++ value semantics.',
        summaryEn: 'C++ fundamentals, pass-by-const-reference, and type-safe I/O.',
        lessons: ['cpp-fundamentals', CPP_MODERN_FEATURES_MEMORY]
      },
      {
        id: 'cpp-mod-stl',
        tier: 'Intermediate',
        title: 'Gawo 2: C++ OOP Classes, STL Containers (`vector`, `map`), Ranges & `<algorithm>`',
        titleEn: 'Module 2: OOP & STL — Classes, `vector`, `unordered_map`, C++20 Ranges & `<algorithm>`',
        summary: 'Big-O container choices, `const auto&` loops, C++20 views & lambda algorithms.',
        summaryEn: 'OOP design, contiguous `vector`, hash maps, C++20 ranges, and standard algorithms.',
        lessons: [CPP_OOP_STL, CPP_RANGES_AND_ALGORITHMS]
      },
      {
        id: 'cpp-mod-raii',
        tier: 'Advanced',
        title: 'Gawo 3: Modern C++ Memory — RAII, Smart Pointers & Move Semantics',
        titleEn: 'Module 3: Modern Memory — RAII, `unique_ptr`, Rule of Zero & Move Semantics',
        summary: 'Deterministic cleanup via `unique_ptr`, avoiding raw `new`/`delete`.',
        summaryEn: 'RAII lifetime ownership, smart pointers, and zero-overhead moves.',
        lessons: ['cpp-raii-and-performance']
      },
      {
        id: 'cpp-mod-modern',
        tier: 'Professional',
        title: 'Gawo 4: Templates, C++20 Concepts, Exceptions & Multithreading',
        titleEn: 'Module 4: Systems C++20 — Templates, Concepts, File Streams & Concurrency',
        summary: 'Generic templates, exception safety & deadlock-free `std::lock_guard`.',
        summaryEn: 'Generic templates, C++20 Concepts, and RAII thread synchronization.',
        lessons: [CPP_TEMPLATES_CONCURRENCY]
      }
    ]
  },

  java: {
    extraModules: [
      {
        id: 'java-mod-core',
        tier: 'Beginner',
        title: 'Gawo 1: Java Syntax — JVM, Primitives, Strings, Arrays & Methods',
        titleEn: 'Module 1: Java Core — JVM, Primitives, `String.equals()`, Arrays & Methods',
        summary: 'JVM bytecode lifecycle, primitives vs references, arrays & overloading.',
        summaryEn: 'JVM execution, primitive types, String equality, and modular methods.',
        lessons: [JAVA_SYNTAX_CONTROL_ARRAYS, JAVA_MODERN_EXCEPTIONS_SWITCH]
      },
      {
        id: 'java-mod-oop',
        tier: 'Intermediate',
        title: 'Gawo 2: Java OOP — Classes, Constructors, Encapsulation & Inheritance',
        titleEn: 'Module 2: Java OOP — Classes, Access Modifiers, Inheritance & Polymorphism',
        summary: 'Encapsulation, `final` fields, constructors & clean class hierarchies.',
        summaryEn: 'Object-oriented modeling, inheritance, and interface polymorphism.',
        lessons: ['java-oop-basics']
      },
      {
        id: 'java-mod-streams',
        tier: 'Advanced',
        title: 'Gawo 3: Generics, Collections, `enum`, `try-with-resources`, Lambdas & Streams API',
        titleEn: 'Module 3: Functional Java — Generics, Collections, `try-with-resources`, Lambdas & Streams',
        summary: 'Bounded Generics, `AutoCloseable` safety, `Files` NIO & declarative `.stream()`.',
        summaryEn: 'Bounded generics, auto-closing I/O streams, functional lambdas, and Streams pipelines.',
        lessons: [JAVA_COLLECTIONS_STREAMS_IO, JAVA_COLLECTIONS_GENERICS]
      },
      {
        id: 'java-mod-enterprise',
        tier: 'Professional',
        title: 'Gawo 4: Enterprise Java — `hashCode`/`equals`, Java 21 `record` & Virtual Threads',
        titleEn: 'Module 4: Enterprise Java — Collection Contracts, Records, `Optional` & Virtual Threads',
        summary: 'HashMap key contracts, immutable Java records & high-throughput Loom.',
        summaryEn: 'Collection hash contracts, Java 21 records, `Optional`, and Virtual Threads.',
        lessons: ['java-collections-and-records']
      }
    ]
  },

  php: {
    extraModules: [
      {
        id: 'php-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: PHP 8 Syntax — Strict Types, Variables, Loops & Functions',
        titleEn: 'Module 1: PHP 8 Foundations — `declare(strict_types=1)`, Variables & Functions',
        summary: 'Modern PHP 8 syntax, union types, string interpolation & clean functions.',
        summaryEn: 'Strict types, scalar checks, functions, and clean template output.',
        lessons: ['php-basics', PHP_ENUMS_MATCH_COMPOSER]
      },
      {
        id: 'php-mod-forms',
        tier: 'Intermediate',
        title: 'Gawo 2: Arrays, Superglobals, PDO Transactions, `DateTimeImmutable` & PHP 8 OOP',
        titleEn: 'Module 2: Forms, Dates & PDO — Associative Arrays, `DateTimeImmutable`, Transactions & OOP',
        summary: 'Null coalescing `??`, `htmlspecialchars()`, `DateTimeImmutable`, PDO transactions & PHP 8 classes.',
        summaryEn: 'Associative maps, safe form handling, `DateTimeImmutable`, PDO transactions, and OOP.',
        lessons: [PHP_FORMS_ARRAYS_OOP, PHP_DATETIME_PDO_TRANSACTIONS]
      },
      {
        id: 'php-mod-apis',
        tier: 'Advanced',
        title: 'Gawo 3: Sessions, Cookies (`HttpOnly`), File I/O & JSON REST Endpoints',
        titleEn: 'Module 3: Web Backends — Hardened `$_SESSION`, Cookies, Files & JSON APIs',
        summary: '`session_regenerate_id(true)`, JSON responses & MIME file checks.',
        summaryEn: 'Session fixation protection, secure cookies, and REST JSON endpoints.',
        lessons: [PHP_SESSIONS_FILES_APIS]
      },
      {
        id: 'php-mod-security',
        tier: 'Professional',
        title: 'Gawo 4: Production Security — Non-Emulated PDO SQL, Argon2id & CSRF Defense',
        titleEn: 'Module 4: Production PHP — PDO Prepared Statements, `password_hash` & CSRF',
        summary: 'SQLi-proof PDO parameters, password hashing & modern PHP 8.3 deployment.',
        summaryEn: 'Parameterized PDO queries, Argon2id hashing, and CSRF prevention.',
        lessons: ['php-security-and-modern-types']
      }
    ]
  }
}
