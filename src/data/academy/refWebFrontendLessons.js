import { createLesson } from './curriculumSchema.js'

const L = createLesson

// ==================== HTML REFERRED ADDITIONS (MDN + freeCodeCamp) ====================
export const HTML_DIALOG_INTERACTIVE = L({
  slug: 'html-native-dialog-popover-datalist',
  title: 'Modern HTML5 Interactive Elements: <dialog>, Popover API, <datalist> & <output>',
  titleEn: 'Modern HTML5 Interactive Elements: <dialog>, Popover API, <datalist> & <output>',
  level: 'Intermediate',
  duration: '24 min',
  sandboxType: 'html',
  introduction:
    'Musanatchule JavaScript libraries zazikulu, HTML5 yamakono ili ndi interactive elements zake zokonzeka ndi accessibility yabwino kwambiri kuchokera ku MDN Web Docs: **`<dialog>`** (modals okhala ndi Escape key & `::backdrop`), **Popover API** (`popover="auto"`), **`<datalist>`** (autocomplete), ndi **`<output>`**.',
  introEn:
    'Build lightweight accessible UI natively in HTML5 without third-party JS bloat per MDN Web Docs: modal `<dialog>` (`showModal()` + Escape handling + focus trapping), zero-JS Popover API (`popovertarget`), native `<datalist>` suggestions, and semantic `<output>` form calculations.',
  objectives: [
    'Kumanga accessible modal ndi `<dialog>` ndi `showModal()` / `close()`.',
    'Kupanga autocomplete dropdown yopanda libraries ndi `<input list="...">` + `<datalist>`.',
    'Kumvetsa ubwino wa Popover API (`popover`) pa tooltips ndi quick menus.'
  ],
  objectivesEn: [
    'Create keyboard-accessible modals with native `<dialog>` and `.showModal()`.',
    'Provide native input suggestions cleanly via `<datalist>`.',
    'Pair semantic `<output>` with interactive forms for real-time screen-reader announcements.'
  ],
  prerequisites: ['HTML Forms & Semantic Structure'],
  explanationSections: [
    {
      heading: 'Native `<dialog>` vs Custom `<div>` Modals',
      headingEn: 'Why Native `<dialog>` Beats DIY Div Modals',
      body: 'Kupanga modal ndi `<div>` wamba kumasiya zovuta zambiri: `z-index` wars, keyboard Tab kutuluka kuseri kwa modal, ndi Escape key kusagwira ntchito. `<dialog>.showModal()` imapanga top-layer backdrop yokha, imatseka focus mkati, ndipo Escape key imaitseka yokha!',
      bodyEn:
        'Custom `<div>` modals frequently break keyboard focus trapping and `z-index` stacking. Native `<dialog>` launched with `.showModal()` renders in the browser Top Layer above every z-index, traps Tab focus inside automatically, and handles the Escape key out of the box.'
    }
  ],
  terminology: [
    { term: '<dialog>', english: 'Native HTML Modal Element', chichewa: 'Tag ya HTML5 yomwe imapanga modal window yokhala ndi backdrop ndi Escape key support.' },
    { term: '<datalist>', english: 'Autocomplete Options List', chichewa: 'Mndandanda wa options zomwe zimatuluka pamene munthu akulemba mu `<input list="...">`.' }
  ],
  syntaxNotes: '<dialog id="m"><form method="dialog"><button>Close</button></form></dialog> | <input list="boma">',
  syntaxNotesEn: 'Use `<form method="dialog">` inside `<dialog>` so submit buttons close the dialog cleanly with zero extra JS.',
  codeExample: `<div style="font-family:sans-serif;max-width:420px;display:grid;gap:12px;">
  <label for="district"><strong>Sankhani Boma (Native &lt;datalist&gt;):</strong></label>
  <input id="district" list="malawi-boma" placeholder="Lembani L kapena B..." style="padding:8px;border:1px solid #cbd5e1;border-radius:6px;" />
  <datalist id="malawi-boma">
    <option value="Lilongwe"></option>
    <option value="Blantyre"></option>
    <option value="Mzuzu"></option>
    <option value="Zomba"></option>
    <option value="Mangochi"></option>
  </datalist>

  <button onclick="document.getElementById('infoDlg').showModal()" style="background:#0d6efd;color:#fff;border:none;padding:9px 14px;border-radius:6px;cursor:pointer;">Tsegulani Native &lt;dialog&gt;</button>
  <dialog id="infoDlg" style="border:1px solid #cbd5e1;border-radius:10px;padding:18px;max-width:320px;">
    <h3 style="margin-top:0;color:#091e47;">Moni kuchokera ku &lt;dialog&gt;!</h3>
    <p>Dinani ESC kapena batani ili kuti mutseke.</p>
    <form method="dialog">
      <button style="background:#ff6b00;color:#fff;border:none;padding:7px 14px;border-radius:6px;cursor:pointer;">Tsekani</button>
    </form>
  </dialog>
</div>`,
  lineByLine: [
    { line: '<input id="district" list="malawi-boma" />', meaning: 'Imalumikiza input ndi `<datalist id="malawi-boma">` popanga native autocomplete.', meaningEn: 'Attaches zero-JS autocomplete suggestions cleanly.' },
    { line: '<form method="dialog">', meaning: 'Button mkati mwake imatseka `<dialog>` yokha.', meaningEn: 'Submits cleanly and closes the enclosing modal dialog natively.' }
  ],
  expectedOutput: 'Interactive district autocomplete input plus native modal `<dialog>` triggered cleanly.',
  practicalDemo: {
    scenarioTitle: 'Live Tuition Estimator with `<output>`',
    scenarioTitleEn: 'Accessible Range Slider Paired with <output>',
    steps: ['Sunthani slider kuti muwone `<output>` ikutulutsa MWK nthawi yomweyo.'],
    stepsEn: ['Move the months slider to update semantic `<output>` dynamically.'],
    code: `<form oninput="out.value = Number(m.value) * 15000" style="font-family:sans-serif;">
  <label for="m">Miyezi: </label>
  <input id="m" type="range" min="1" max="12" value="3" />
  <strong> Total MWK <output name="out" for="m">45000</output></strong>
</form>`
  },
  commonMistakes: ['Kugwiritsa ntchito `dialog.show()` m’malo mwa `dialog.showModal()` — `.show()` siyitenga `::backdrop` kapena Escape key locking!'],
  commonMistakesEn: ['Calling `.show()` instead of `.showModal()`, missing the top-layer `::backdrop` and focus trap.'],
  troubleshooting: [
    {
      symptom: '`<dialog>` backdrop does not dim background',
      symptomEn: 'Modal opens without backdrop dimming',
      cause: 'Called `dlg.show()` (non-modal) instead of `dlg.showModal()`.',
      causeEn: 'Non-modal `.show()` renders inline without top-layer backdrop.',
      fix: 'Sinthani kukhala `dlg.showModal()`.',
      fixEn: 'Always call `dlg.showModal()` for true modal dialogs.'
    }
  ],
  exercises: [
    {
      prompt: 'Onjezerani `<option value="Kasungu">` mkati mwa `<datalist id="malawi-boma">`.',
      promptEn: 'Add `"Kasungu"` inside the `<datalist>`.',
      solution: `<option value="Kasungu"></option>`
    }
  ],
  quiz: [
    {
      question: 'Method iti imatsegula `<dialog>` ndi `::backdrop` komanso keyboard focus trap?',
      questionEn: 'Which JS method opens `<dialog>` as a true Top-Layer modal with `::backdrop`?',
      options: ['.open()', '.show()', '.showModal()'],
      optionsEn: ['.open()', '.show()', '.showModal()'],
      correctIndex: 2,
      explanation: '`.showModal()` puts `<dialog>` in the browser Top Layer with backdrop and Escape-key closing.',
      explanationEn: 'Unlike `.show()`, `.showModal()` creates a blocking modal layer.'
    }
  ],
  assessment: {
    title: 'Native HTML Check',
    titleEn: 'Dialog & Datalist Readiness',
    prompt: 'Fotokozani ubwino wa `<dialog>` + `method="dialog"` poyerekeza ndi `div` modal.',
    promptEn: 'Explain how `<dialog>` simplifies focus, Escape key, and z-index management.',
    passingCriteria: ['Top layer, Escape support, focus containment'],
    passingCriteriaEn: ['Covers Top Layer, Escape, and accessibility']
  },
  furtherReading: ['MDN Web Docs: The Dialog element & Popover API'],
  references: [
    { label: 'MDN <dialog> Element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog', type: 'Technical Reference (CC BY-SA 2.5)' },
    { label: 'MDN <datalist> Element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/datalist', type: 'Technical Reference (CC BY-SA 2.5)' }
  ]
})

export const HTML_ACCESSIBILITY_LANDMARKS = L({
  slug: 'html-accessibility-landmarks-and-aria-best-practices',
  title: 'HTML Accessibility Mastery: Landmarks, Heading Hierarchy, Focus Order & ARIA Rules',
  titleEn: 'HTML Accessibility Mastery: Landmarks, Heading Hierarchy, Focus Order & ARIA Rules',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'html',
  introduction:
    'Kwa anthu omwe amagwiritsa ntchito keyboard yokha kapena screen readers (NVDA/VoiceOver), webusayiti yoyera imadalira **Semantic Landmarks**, **Heading Hierarchy (`h1 -> h2 -> h3`)**, **Visible Focus Rings (`:focus-visible`)**, ndi **First Rule of ARIA**: musagwiritse ntchito ARIA pamene native `<button>` kapena `<a>` ikugwira bwino ntchito!',
  introEn:
    'Implement accessible HTML per MDN & WAI-ARIA guidelines: proper landmark regions (`<header>`, `<nav>`, `<main>`, `<footer>`), unbroken heading hierarchies, skip-to-content links, keyboard focus order (never `tabindex > 0`), and the First Rule of ARIA.',
  objectives: [
    'Kugwiritsa ntchito `<button>` pa actions ndi `<a href>` pa navigation (osati `<div onclick>`!).',
    'Kupanga "Skip to Main Content" link ndi proper `<h1> -> <h2>` nesting.',
    'Kumvetsa `aria-label`, `aria-live="polite"`, ndi `aria-expanded` moyenera.'
  ],
  objectivesEn: [
    'Use native `<button>` and `<a href>` instead of clickable `<div>` anti-patterns.',
    'Ensure clean heading outline (`<h1>` once, no skipped levels) and skip links.',
    'Apply `aria-expanded` and `aria-live="polite"` accurately for dynamic UI state.'
  ],
  prerequisites: ['HTML Semantic Structure & Forms'],
  explanationSections: [
    {
      heading: 'The First Rule of ARIA & Clickable `<div>` Traps',
      headingEn: 'Native Semantics First & Keyboard Focus Order',
      body: 'Kupanga `<div onclick="...">` sikugwira ntchito ndi keyboard `Tab` kapena `Enter` key! Native `<button type="button">` imabwera ndi keyboard focus, Space/Enter activation, ndi screen-reader role "button" mwaulere. Gwiritsani ntchito `aria-live="polite"` pa notification toasts kuti screen readers ziwerenge mwakachetechete.',
      bodyEn:
        'A clickable `<div onclick>` ignores Tab focus and Space/Enter activation unless manually wired. A native `<button type="button">` handles focus, keyboard triggers, disabled state, and assistive roles automatically. Only add ARIA (`aria-expanded`, `aria-live="polite"`) where native HTML cannot express dynamic state.'
    }
  ],
  terminology: [
    { term: 'ARIA Live Region', english: 'aria-live="polite"', chichewa: 'Attribute yomwe imawuza screen reader kuwerenga zomwe zasintha m’bokosi popanda kudodometsa munthu.' },
    { term: 'Skip Link', english: 'Skip to Main Content', chichewa: 'Link yoyamba patsamba yomwe imathandiza ogwiritsa ntchito keyboard kulumpha navigation mwachindunji ku `<main>`.' }
  ],
  syntaxNotes: '<button type="button" aria-expanded="false">Menu</button> | <div role="status" aria-live="polite">',
  syntaxNotesEn: 'Never strip `:focus-visible` outlines (`outline: none`) without providing a clear custom high-contrast ring.',
  codeExample: `<nav aria-label="Main Navigation" style="display:flex;gap:10px;align-items:center;padding:10px;background:#f1f5f9;border-radius:8px;margin-bottom:10px;">
  <a href="#main-area" style="font-size:12px;color:#0d6efd;">Skip to main content</a>
  <button id="toggleBtn" type="button" aria-expanded="false" onclick="
    const open = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!open));
    document.getElementById('statusRegion').textContent = !open ? 'Zotsatira za kalasi zaoneka.' : 'Zabisidwa.';
  " style="background:#091e47;color:#fff;border:none;padding:8px 12px;border-radius:6px;cursor:pointer;">Toggle Notice</button>
</nav>
<main id="main-area">
  <h1 style="font-size:18px;margin:0 0 6px;">Zolengeza za Sukulu</h1>
  <p id="statusRegion" aria-live="polite" style="color:#0d6efd;font-weight:600;margin:0;">Dinani batani la pamwamba (kapena Tab + Enter).</p>
</main>`,
  lineByLine: [
    { line: 'aria-expanded="false"', meaning: 'Imawuza assistive technology ngati drawer kapena menu yatsegulidwa.', meaningEn: 'Communicates expandable disclosure state clearly.' },
    { line: 'aria-live="polite"', meaning: 'Imalengeza uthenga watsopano mwaubwenzi kwa screen readers.', meaningEn: 'Announces dynamic UI status changes politely.' }
  ],
  expectedOutput: 'Accessible navigation bar with skip link, `aria-expanded` toggle button, and `aria-live` announcement area.',
  practicalDemo: {
    scenarioTitle: 'Decorative vs Informative `alt` Audit',
    scenarioTitleEn: 'Proper Image alt Text Rules',
    steps: ['Ikani `alt=""` pa zithunzi zokongoletsa zokha ndi meaningful `alt` pa informative icons.'],
    stepsEn: ['Distinguish meaningful image descriptions from `alt=""` decorative spacers.'],
    code: `<p style="font-family:sans-serif;">Icon yokongoletsa: <code>&lt;img src="sparkle.svg" alt="" /&gt;</code> | Chart yofunikira: <code>&lt;img src="yield.png" alt="Maize yield 2026 chart" /&gt;</code></p>`
  },
  commonMistakes: ['Kuchotsa CSS focus ring ndi `*:focus { outline: none; }` zomwe zimasiya keyboard users osadziwa pomwe cursor ili!'],
  commonMistakesEn: ['Disabling browser focus rings globally (`outline: none`) making keyboard navigation impossible.'],
  troubleshooting: [
    {
      symptom: 'Keyboard user cannot trigger custom dropdown item',
      symptomEn: 'Click works with mouse only, fails on Tab/Enter',
      cause: 'Mwapanga menu item pogwiritsa ntchito `<span>` kapena `<div>` m’malo mwa `<button>`.',
      causeEn: 'Non-interactive `<div>` lacks focusability and Enter/Space semantics.',
      fix: 'Sinthani onse kukhala native `<button type="button">` kapena `<a href>`.',
      fixEn: 'Replace interactive `<div>`/`<span>` controls with native `<button>` elements.'
    }
  ],
  exercises: [
    {
      prompt: 'Onjezerani `<h2>Makalasi Alipo</h2>` pansi pa `<h1>` mu code pamwambapa.',
      promptEn: 'Add a properly nested `<h2>` heading below `<h1>`.',
      solution: `<h2>Makalasi Alipo</h2>`
    }
  ],
  quiz: [
    {
      question: 'Lamulo loyamba la ARIA (First Rule of ARIA) limati chiyani?',
      questionEn: 'What does the WAI-ARIA First Rule state?',
      options: ['Ikani ARIA pa tag iliyonse', 'Gwiritsani ntchito native HTML element (`<button>`, `<nav>`) poyamba musanawonjezere ARIA', 'Musagwiritse `<main>`'],
      optionsEn: ['Add ARIA to every tag', 'Use native semantic HTML elements (`<button>`, `<a href>`, `<nav>`) before reaching for ARIA roles', 'Avoid `<main>`'],
      correctIndex: 1,
      explanation: 'Native semantic HTML provides built-in keyboard handling and assistive roles automatically.',
      explanationEn: 'Native elements outperform ARIA patches on `<div>` elements.'
    }
  ],
  assessment: {
    title: 'Accessibility Audit',
    titleEn: 'WCAG / ARIA Readiness',
    prompt: 'Fotokozani zifukwa zitatu zomwe `<button>` imaposa `<div onclick>`.',
    promptEn: 'List three accessibility advantages of `<button>` over clickable `<div>` elements.',
    passingCriteria: ['Keyboard focusable, Enter/Space support, native assistive role'],
    passingCriteriaEn: ['Tab stop, Space/Enter trigger, built-in role/disabled states']
  },
  furtherReading: ['MDN Accessibility Guide & freeCodeCamp Applied Accessibility'],
  references: [
    { label: 'MDN Accessibility Overview', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility', type: 'Technical Reference (CC BY-SA 2.5)' },
    { label: 'MDN ARIA Live Regions', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions', type: 'Technical Reference (CC BY-SA 2.5)' }
  ]
})

// ==================== CSS REFERRED ADDITIONS (MDN + freeCodeCamp) ====================
export const CSS_FLEXBOX_DEEP_DIVE = L({
  slug: 'css-flexbox-alignment-grow-shrink',
  title: 'CSS Flexbox Mastery: Main/Cross Axis, flex-grow, flex-shrink, flex-basis & gap',
  titleEn: 'CSS Flexbox Mastery: Main/Cross Axis, flex-grow, flex-shrink, flex-basis & gap',
  level: 'Beginner',
  duration: '26 min',
  sandboxType: 'html',
  introduction:
    'Flexbox ndi chida choyamba choyika buttons, navbars, ndi cards pamzere umodzi kapena mozungulira. Kuti musavutike ndi centering kapena columns zophwanyika pa mobile, phunzirani **Main Axis (`justify-content`)** vs **Cross Axis (`align-items`)**, **`gap`**, **`flex-wrap`**, ndi **`flex: 1 1 200px`**.',
  introEn:
    'Master 1-dimensional layout in CSS per MDN & freeCodeCamp: Main vs Cross Axis switching (`flex-direction: row` vs `column`), `justify-content`, `align-items`, clean `gap` gutters without margin hacks, and responsive wrapping via `flex: 1 1 180px`.',
  objectives: [
    'Kumvetsa momwe `flex-direction` imasinthira Main Axis ndi Cross Axis.',
    'Kupanga multi-line cards popanda media queries ndi `flex-wrap: wrap` ndi `flex-basis`.',
    'Kuyika `min-width: 0` pa flex children okhala ndi mawu aatali kuti asalumphe box.'
  ],
  objectivesEn: [
    'Center and distribute flex items cleanly along both Main and Cross axes.',
    'Build auto-wrapping fluid rows using `flex-wrap: wrap` and `flex: grow shrink basis`.',
    'Prevent flex overflow blowout bugs on long text/code lines with `min-width: 0`.'
  ],
  prerequisites: ['CSS Box Model'],
  explanationSections: [
    {
      heading: 'Flex Shorthand (`flex: 1 1 200px`) & `min-width: 0` Trick',
      headingEn: 'Understanding flex: grow shrink basis & min-width: 0',
      body: '`flex: 1` imatanthauza `flex: 1 1 0%` (imakula ndi kuchepa mofanana!). Koma ngati flex child ili ndi URL yayitali yopanda spaces, default `min-width: auto` imatambalala bokosi kunja kwa screen. Kuika `min-width: 0` pa flex child kumathandiza mawu kuduka bwino.',
      bodyEn:
        'Each flex item defaults to `min-width: auto`, preventing children containing long unbroken strings from shrinking below content width. Setting `min-width: 0` unlocks clean truncation and text wrapping inside responsive Flexbox panels.'
    }
  ],
  terminology: [
    { term: 'justify-content', english: 'Main Axis Alignment', chichewa: 'Imayendetsa kulinganiza zinthu motsatira Main Axis (horizontal pa `row`, vertical pa `column`).' },
    { term: 'flex-wrap', english: 'Wrapping Flex Lines', chichewa: 'Imalola items kutsika pamzere wotsatira ngati malo achepa pa mobile screen.' }
  ],
  syntaxNotes: '.row { display: flex; flex-wrap: wrap; gap: 12px; align-items: stretch; }',
  syntaxNotesEn: 'Use `gap` inside Flexbox instead of adding negative margins or `:last-child { margin-right: 0 }`.',
  codeExample: `<style>
  .flex-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    padding: 12px;
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
  }
  .flex-card {
    flex: 1 1 160px;
    min-width: 0;
    background: #ffffff;
    border-top: 3px solid #0d6efd;
    padding: 12px;
    border-radius: 8px;
    box-shadow: 0 2px 6px rgba(15,23,42,0.06);
  }
</style>
<div class="flex-row">
  <div class="flex-card"><strong>Lilongwe Hub</strong><p style="margin:4px 0 0;font-size:13px;">Flex 1 1 160px</p></div>
  <div class="flex-card"><strong>Blantyre Hub</strong><p style="margin:4px 0 0;font-size:13px;">Equal Growth</p></div>
  <div class="flex-card"><strong>Mzuzu Hub</strong><p style="margin:4px 0 0;font-size:13px;">Auto Wraps</p></div>
</div>`,
  lineByLine: [
    { line: 'flex: 1 1 160px;', meaning: 'Grow=1, Shrink=1, Base width=160px isanakulitsidwe kapena kutsika mzere wotsatira.', meaningEn: 'Fluid basis of 160px growing equally to fill available row space.' }
  ],
  expectedOutput: 'Three responsive flexbox cards sharing row width cleanly and wrapping naturally below 500px.',
  practicalDemo: {
    scenarioTitle: 'Navbar Alignment with Auto Margin (`margin-left: auto`)',
    scenarioTitleEn: 'Push Action Button to End via margin-left: auto',
    steps: ['Ikani `margin-left: auto` pa login button mkati mwa `display: flex`.'],
    stepsEn: ['Use `margin-left: auto` on the trailing flex item to push it right.'],
    code: `<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;background:#091e47;color:#fff;border-radius:8px;">
  <strong>Softkhlome</strong>
  <span>Courses</span>
  <button style="margin-left:auto;background:#ff6b00;color:#fff;border:none;padding:6px 12px;border-radius:6px;">Login</button>
</div>`
  },
  commonMistakes: ['Kugwiritsa ntchito `align-items: center` nthawi zonse posakumbukira kuti ngati `flex-direction: column`, `justify-content` ndiye imasuntha zinthu mmwamba ndi pansi!'],
  commonMistakesEn: ['Forgetting that `flex-direction: column` swaps `justify-content` (vertical) and `align-items` (horizontal).'],
  troubleshooting: [
    {
      symptom: 'Text overflowing outside flex card horizontally',
      symptomEn: 'Long string pushes flex column past screen edge',
      cause: 'Default `min-width: auto` prevents flex child compression.',
      causeEn: 'Flex items refuse to shrink below intrinsic minimum content width by default.',
      fix: 'Onjezerani `min-width: 0; overflow-wrap: anywhere;` pa flex child.',
      fixEn: 'Add `min-width: 0` on the flex item.'
    }
  ],
  exercises: [
    {
      prompt: 'Onjezerani card yachinayi ya `Zomba Hub` mkati mwa `.flex-row`.',
      promptEn: 'Add a fourth `.flex-card` for `Zomba Hub`.',
      solution: `<div class="flex-card"><strong>Zomba Hub</strong><p>Added cleanly</p></div>`
    }
  ],
  quiz: [
    {
      question: 'Ngati container ili ndi `display: flex; flex-direction: column;`, ndi property iti yomwe imalinganiza zinthu mmwamba ndi pansi (vertical)?',
      questionEn: 'When `flex-direction: column` is active, which property centers items vertically along the Main Axis?',
      options: ['align-items', 'justify-content', 'float'],
      optionsEn: ['align-items', 'justify-content', 'float'],
      correctIndex: 1,
      explanation: 'Changing `flex-direction` to `column` rotates the Main Axis vertically, controlled by `justify-content`.',
      explanationEn: '`justify-content` always controls the Main Axis.'
    }
  ],
  assessment: {
    title: 'Flexbox Alignment Check',
    titleEn: 'Flex Axis Mastery',
    prompt: 'Fotokozani tanthauzo la manambala atatu mu `flex: 1 0 220px`.',
    promptEn: 'Explain the three values inside `flex: 1 0 220px`.',
    passingCriteria: ['flex-grow: 1, flex-shrink: 0, flex-basis: 220px'],
    passingCriteriaEn: ['Grow=1, Shrink=0, Basis=220px']
  },
  furtherReading: ['MDN Web Docs: Basic concepts of Flexbox'],
  references: [
    { label: 'MDN Flexbox Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox', type: 'Technical Reference (CC BY-SA 2.5)' }
  ]
})

export const CSS_GRADIENTS_TRANSFORMS_MOTION = L({
  slug: 'css-functions-gradients-transforms-and-motion',
  title: 'Modern CSS Functions (min/max/clamp), Gradients, GPU Transforms & Reduced Motion',
  titleEn: 'Modern CSS Functions (min/max/clamp), Gradients, GPU Transforms & Reduced Motion',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'css',
  introduction:
    'Kukongoletsa mawebusayiti othamanga kumafuna kudziwa **CSS Math Functions (`min()`, `max()`, `clamp()`)**, **Gradients (`linear-gradient`, `radial-gradient`)**, **GPU-accelerated `transform` ndi `opacity`** animations, komanso kulemekeza ogwiritsa ntchito pogwiritsa ntchito `@media (prefers-reduced-motion: reduce)`.',
  introEn:
    'Craft smooth, hardware-accelerated UI per MDN Web Docs: responsive CSS math (`min()`, `max()`, `clamp()`), layered linear/radial gradients, compositor-only animations (`transform` & `opacity` instead of layout-thrashing `left`/`width`), and `@media (prefers-reduced-motion: reduce)`.',
  objectives: [
    'Kuwerengera responsive sizes pogwiritsa ntchito `min(92vw, 1100px)` ndi `clamp()`.',
    'Kupanga animations zosalema CPU pogwiritsa ntchito `transform` ndi `opacity` zokha.',
    'Kuteteza anthu odwala motion sickness ndi `@media (prefers-reduced-motion: reduce)`.'
  ],
  objectivesEn: [
    'Replace multi-breakpoint width overrides cleanly with `min()`, `max()`, and `clamp()`.',
    'Animate smoothly at 60fps using compositor-friendly `transform` and `opacity`.',
    'Disable heavy transitions automatically when `prefers-reduced-motion: reduce` matches.'
  ],
  prerequisites: ['CSS Flexbox & Custom Properties'],
  explanationSections: [
    {
      heading: '60fps Compositor Animations & `min()` Containers',
      headingEn: 'Avoiding Layout Thrashing in CSS Transitions',
      body: 'Mukasintha `margin-left` kapena `height` mu animation, browser imayenera kuwerengeranso page layout yonse frame iliyonse (jank!). Koma `transform: translateY(-4px)` ndi `opacity` zimayendera pa GPU compositor okha mwachangu kwambiri!',
      bodyEn:
        'Animating `top`, `left`, `width`, or `margin` forces expensive CPU Layout recalculations on every frame. Animating `transform` (`translate`, `scale`) and `opacity` runs cleanly on the GPU compositor thread at 60fps.'
    }
  ],
  terminology: [
    { term: 'min(92vw, 960px)', english: 'Intrinsic Container Width', chichewa: 'Imasankha kukula kochepa pakati pa 92% ya screen ndi 960px—osafunikira media queries!' }
  ],
  syntaxNotes: '.card { transition: transform 180ms ease, opacity 180ms ease; } .card:hover { transform: translateY(-4px); }',
  syntaxNotesEn: 'Pair interactive transitions with `@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }`.',
  codeExample: `.card {
  width: min(100%, 420px);
  padding: clamp(16px, 3vw, 28px);
  border-radius: 14px;
  color: #ffffff;
  background: linear-gradient(135deg, #091e47 0%, #0d6efd 100%);
  box-shadow: 0 12px 24px rgba(13, 110, 253, 0.22);
  transition: transform 0.2s ease;
}
.card:hover {
  transform: translateY(-3px);
}
.btn {
  background: #ff6b00;
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 700;
}`,
  lineByLine: [
    { line: 'background: linear-gradient(135deg, #091e47 0%, #0d6efd 100%);', meaning: 'Gradient yokhala ndi mitundu ya brand ya Softkhlome.', meaningEn: 'Clean angled two-stop linear gradient background.' }
  ],
  expectedOutput: 'Deep navy-to-royal gradient card with responsive padding and smooth GPU lift on hover.',
  practicalDemo: {
    scenarioTitle: 'Subtle Glass Accent Card',
    scenarioTitleEn: 'Styling Brand Accent Surface',
    steps: ['Yesani subtle gradient ndi `clamp()` padding.'],
    stepsEn: ['Preview responsive CSS gradient card.'],
    code: `.card { padding: clamp(14px, 3vw, 24px); background: linear-gradient(120deg, #eff6ff, #fff7ed); border: 1px solid #cbd5e1; border-radius: 12px; color: #091e47; }`
  },
  commonMistakes: ['Kugwiritsa ntchito `transition: all 0.3s;` — imayambitsa unwanted animations pa properties zilizonse; tchulani properties zenizeni monga `transition: transform 0.2s, opacity 0.2s`.'],
  commonMistakesEn: ['Writing `transition: all` instead of explicitly listing `transform, opacity, border-color`.'],
  troubleshooting: [
    {
      symptom: 'Card hover stutters on mobile devices',
      symptomEn: 'Laggy card animation',
      cause: 'Animating `width` or `box-shadow` spread repeatedly triggers Paint/Layout work.',
      causeEn: 'Non-compositor properties trigger main-thread paint work per frame.',
      fix: 'Animate `transform: translateY()` and fade pseudo-element opacity instead.',
      fixEn: 'Stick strictly to `transform` and `opacity` during transitions.'
    }
  ],
  exercises: [
    {
      prompt: 'Sinthani angle ya `linear-gradient` kuchoka pa `135deg` kupita pa `90deg`.',
      promptEn: 'Rotate the gradient angle from `135deg` to `90deg`.',
      solution: `.card { background: linear-gradient(90deg, #091e47 0%, #0d6efd 100%); }`
    }
  ],
  quiz: [
    {
      question: 'Ndi CSS properties ziwiri ziti zomwe zimayenda mwachangu pa GPU compositor popanda Layout recalculation?',
      questionEn: 'Which two CSS properties animate cleanly on the GPU compositor without triggering Layout?',
      options: ['width & margin-left', 'transform & opacity', 'padding & border-width'],
      optionsEn: ['width & margin-left', 'transform & opacity', 'padding & border-width'],
      correctIndex: 1,
      explanation: 'Only compositor-tier `transform` and `opacity` skip CPU layout and paint steps.',
      explanationEn: 'Browsers composite `transform` and `opacity` directly on GPU layers.'
    }
  ],
  assessment: {
    title: 'CSS Performance Check',
    titleEn: 'Animation & Math Functions',
    prompt: 'Fotokozani chomwe `width: min(92vw, 1080px); margin-inline: auto;` imachita.',
    promptEn: 'Explain how `min(92vw, 1080px)` centers fluid containers across phones and wide monitors.',
    passingCriteria: ['Mobile margin breathing room + capped max readable desktop width'],
    passingCriteriaEn: ['Combines fluid gutter and max container width in one line']
  },
  furtherReading: ['MDN CSS Values and Units (min/max/clamp) & Animation Performance'],
  references: [
    { label: 'MDN CSS Math Functions', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/min', type: 'Technical Reference (CC BY-SA 2.5)' },
    { label: 'MDN CSS Prefers-Reduced-Motion', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion', type: 'Technical Reference (CC BY-SA 2.5)' }
  ]
})

// ==================== RESPONSIVE WEB DESIGN REFERRED ADDITIONS ====================
export const RWD_LAYOUT_PATTERNS = L({
  slug: 'rwd-holy-grail-sidebar-and-intrinsic-layouts',
  title: 'Responsive Layout Patterns: RAM Grid (`auto-fit`), Sidebar Collapse & Sticky Footer',
  titleEn: 'Responsive Layout Patterns: RAM Grid (`auto-fit`), Sidebar Collapse & Sticky Footer',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'html',
  introduction:
    'Phunzirani layouts zazikulu za mawebusayiti amakono kuchokera ku MDN ndi freeCodeCamp Responsive Web Design: **RAM Grid** (`repeat(auto-fit, minmax(min(100%, 240px), 1fr))`), **Sidebar + Main Fluid Split** (imene imasanduka vertical stack pa mobile popanda `@media`!), ndi **Sticky App Footer** (`min-height: 100dvh`).',
  introEn:
    'Implement bulletproof responsive layout primitives without brittle breakpoint spam: intrinsic RAM CSS Grids (`minmax(min(100%, 240px), 1fr)`), self-stacking Sidebar + Content Flexbox, and full-height `100dvh` Sticky Footer shells.',
  objectives: [
    'Kuphatikiza `min(100%, 240px)` mkati mwa `minmax()` kuti mobile screen ya 280px isaphwanyike!',
    'Kupanga Sidebar layout yokhala ndi `flex-basis` ndi `flex-grow: 999`.',
    'Kusunga `<footer>` pansi pa tsamba lonse ngakhale uthenga wa mkati uli wochepa.'
  ],
  objectivesEn: [
    'Prevent sub-250px mobile grid overflow by wrapping `min(100%, ...)` inside `minmax()`.',
    'Create intrinsic self-wrapping Sidebar + Main panels.',
    'Pin footers cleanly to the viewport bottom via `min-height: 100dvh` Grid/Flex shells.'
  ],
  prerequisites: ['Mobile-First Media Queries'],
  explanationSections: [
    {
      heading: 'Why `minmax(240px, 1fr)` Alone Overflow Bugs Occur on Narrow Phones',
      headingEn: 'Fixing Narrow-Screen Grid Overflow with min(100%, X)',
      body: 'Ngati phone kapena card container ili `220px` m’lifupi ndipo munalemba `minmax(260px, 1fr)`, CSS Grid idzaika `260px` zomwe zimatuluka kunja kwa screen! Kulemba `minmax(min(100%, 260px), 1fr)` kumatsimikizira kuti ngati screen ndi yaying’ono kuposa `260px`, card ikhale `100%` yokha!',
      bodyEn:
        '`repeat(auto-fit, minmax(260px, 1fr))` overflows inside containers narrower than 260px. Using `minmax(min(100%, 260px), 1fr)` caps the minimum track width at `100%` of the parent container, eliminating horizontal overflow at every screen size.'
    }
  ],
  terminology: [
    { term: 'Intrinsic Layout', english: 'Container-Aware CSS Layout', chichewa: 'Kapangidwe ka CSS kamene kamadziyika bwino kokha malinga ndi malo omwe alipo osafuna `@media` ambiri.' }
  ],
  syntaxNotes: 'grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));',
  syntaxNotesEn: 'Use `min-height: 100dvh; display: grid; grid-template-rows: auto 1fr auto;` for guaranteed sticky footers.',
  codeExample: `<style>
  .shell { min-height: 260px; display: grid; grid-template-rows: auto 1fr auto; border: 1px solid #cbd5e1; border-radius: 10px; overflow: hidden; font-family: sans-serif; }
  .shell-head { background: #091e47; color: #fff; padding: 10px 14px; font-weight: 700; }
  .shell-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 10px; padding: 12px; }
  .tile { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px; }
  .shell-foot { background: #f1f5f9; padding: 8px 14px; font-size: 12px; color: #475569; }
</style>
<div class="shell">
  <div class="shell-head">Softkhlome Sticky-Footer Grid</div>
  <div class="shell-grid">
    <div class="tile">Lesson Card 1</div>
    <div class="tile">Lesson Card 2</div>
    <div class="tile">Lesson Card 3</div>
  </div>
  <div class="shell-foot">Footer stays anchored at bottom even on short pages.</div>
</div>`,
  lineByLine: [
    { line: 'grid-template-rows: auto 1fr auto;', meaning: 'Header ndi Footer zimatenga kukula kwake, pomwe `<main>` (`1fr`) amatambalala pakati.', meaningEn: 'Allocates natural heights to header/footer while stretching main content (`1fr`).' }
  ],
  expectedOutput: 'Responsive sticky-footer layout shell containing an overflow-proof auto-fit grid.',
  practicalDemo: {
    scenarioTitle: 'Intrinsic Sidebar + Main Split',
    scenarioTitleEn: 'Self-Stacking Flexbox Sidebar Pattern',
    steps: ['Onani `flex: 1 1 160px` sidebar yokhala ndi `flex: 999 1 280px` main panel.'],
    stepsEn: ['Verify sidebar collapses naturally onto its own row when space drops.'],
    code: `<div style="display:flex;flex-wrap:wrap;gap:10px;font-family:sans-serif;">
  <aside style="flex:1 1 140px;background:#e0f2fe;padding:12px;border-radius:8px;">Sidebar Menu</aside>
  <main style="flex:999 1 240px;background:#f8fafc;border:1px solid #cbd5e1;padding:12px;border-radius:8px;">Main Course Panel</main>
</div>`
  },
  commonMistakes: ['Kugwiritsa ntchito `100vh` pa mobile — address bar yamatilira pa phone imadula `100vh`; gwiritsani `100dvh`.'],
  commonMistakesEn: ['Setting `min-height: 100vh` on mobile instead of `100dvh`, clipping bottom buttons under browser bars.'],
  troubleshooting: [
    {
      symptom: 'Mobile screen shows unexpected horizontal scrollbar',
      symptomEn: 'Overflow on 320px viewport',
      cause: '`minmax(340px, 1fr)` fixed floor exceeds viewport width.',
      causeEn: 'Grid track minimum exceeded narrow phone width.',
      fix: 'Sinthani kukhala `minmax(min(100%, 340px), 1fr)`.',
      fixEn: 'Wrap fixed pixel floor inside `min(100%, 340px)`.'
    }
  ],
  exercises: [
    {
      prompt: 'Sinthani `.tile` count kukhala ma cards 4 mu `.shell-grid`.',
      promptEn: 'Add a 4th `.tile` inside `.shell-grid`.',
      solution: `<div class="tile">Lesson Card 4</div>`
    }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani `minmax(min(100%, 280px), 1fr)` ili yabwino kuposa `minmax(280px, 1fr)`?',
      questionEn: 'Why wrap `280px` inside `min(100%, 280px)` inside `repeat(auto-fit, minmax(...))`?',
      options: ['Imafupikitsa syntax', 'Imaletsa horizontal overflow ngati screen ili yaying’ono kuposa 280px', 'Imawonjezera margin'],
      optionsEn: ['Shorter code', 'Caps minimum width at 100% on ultra-narrow viewports so zero overflow occurs', 'Adds extra margin'],
      correctIndex: 1,
      explanation: '`min(100%, 280px)` shrinks gracefully if container width ever drops below 280px.',
      explanationEn: 'Prevents fixed track minimums from overflowing narrow screens.'
    }
  ],
  assessment: {
    title: 'Intrinsic Layout Check',
    titleEn: 'Responsive Grid Audit',
    prompt: 'Fotokozani phindu la `grid-template-rows: auto 1fr auto` mu app shells.',
    promptEn: 'Explain how `auto 1fr auto` builds zero-hack sticky footers.',
    passingCriteria: ['Stretches center 1fr region across remaining viewport height'],
    passingCriteriaEn: ['Header/footer intrinsic sizing + expanding 1fr main slot']
  },
  furtherReading: ['MDN CSS Grid Layout & Responsive Guides'],
  references: [
    { label: 'MDN Grid Auto-Fit Patterns', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Auto-placement_in_grid_layout', type: 'Technical Reference (CC BY-SA 2.5)' }
  ]
})

export const RWD_CONTAINER_QUERIES_PRINT = L({
  slug: 'rwd-container-queries-typography-and-print',
  title: 'Component Responsiveness: Container Queries (@container), Fluid Type & Print CSS',
  titleEn: 'Component Responsiveness: Container Queries (@container), Fluid Type & Print CSS',
  level: 'Professional',
  duration: '26 min',
  sandboxType: 'html',
  introduction:
    'Kuyankha kokha pa window size (`@media`) sikokwanira pamene component imodzi imakhala mu sidebar yaying’ono patsamba lina ndi mu hero waukulu patsamba lina! Phunzirani **CSS Container Queries (`@container`)**, **Fluid Readability (`65ch`)**, ndi **`@media print`** ya malipoti a sukulu kapena ma invoice.',
  introEn:
    'Upgrade to modern component-driven responsive engineering: CSS `@container` queries adapting components based on parent slot width, comfortable reading measures (`max-width: 65ch`), and clean `@media print` stylesheets for downloadable receipts and certificates.',
  objectives: [
    'Kumanga self-adapting component pogwiritsa ntchito `container-type: inline-size` ndi `@container`.',
    'Kukonza typography yoyera yokhala ndi `max-width: 65ch` ndi `line-height: 1.6`.',
    'Kulemba `@media print` kuti invoices kapena certificates zisindikizidwe bwino popanda navbars.'
  ],
  objectivesEn: [
    'Scope responsive card internals to parent container width using `@container`.',
    'Maintain optimal reading line lengths (`55ch–70ch`) across ultrawide screens.',
    'Write crisp `@media print` rules stripping chrome and saving ink on PDF exports.'
  ],
  prerequisites: ['Responsive Fluid Grids & Media Queries'],
  explanationSections: [
    {
      heading: 'Why `@container` Beats `@media` for Reusable Components',
      headingEn: 'Container Queries & Comfortable Reading Widths (`ch`)',
      body: 'Khadi ya course mu 3-column desktop grid ikhoza kukhala `280px` yokha ngakhale screen ili `1440px`! `@media (min-width: 1024px)` siidziwa izi, koma `@container (min-width: 340px)` imayang’ana malo enieni amene khadi ikukhalamo.',
      bodyEn:
        'A desktop screen at 1440px can still host a 280px sidebar card! `@media` queries only see viewport width, whereas setting `container-type: inline-size` on a wrapper lets `@container (min-width: 360px)` switch the card to horizontal layout strictly when its allocated slot has room.'
    }
  ],
  terminology: [
    { term: '@container', english: 'CSS Container Query', chichewa: 'Lamulo la CSS lomwe limasintha mawonekedwe a component potengera kukula kwa parent container yake.' },
    { term: '65ch', english: 'Character Measure Unit', chichewa: 'Kutalika kwabwino kwa chiganizo chowerengeka (pafupifupi zilembo 65 pa mzere).' }
  ],
  syntaxNotes: '.slot { container-type: inline-size; } @container (min-width: 360px) { .card { display: flex; } }',
  syntaxNotesEn: 'Avoid setting `container-type: size` unless height is explicitly constrained—use `inline-size`.',
  codeExample: `<style>
  .card-slot { container-type: inline-size; resize: horizontal; overflow: auto; border: 2px dashed #94a3b8; padding: 10px; border-radius: 10px; max-width: 100%; }
  .adaptive-card { display: grid; gap: 10px; padding: 12px; background: #f8fafc; border-radius: 8px; font-family: sans-serif; }
  .badge { width: 48px; height: 48px; background: #0d6efd; color: #fff; border-radius: 8px; display: grid; place-items: center; font-weight: 700; }
  @container (min-width: 320px) {
    .adaptive-card { grid-template-columns: 48px 1fr; align-items: center; }
  }
</style>
<div class="card-slot">
  <div class="adaptive-card">
    <div class="badge">MW</div>
    <div><strong>Container-Query Card</strong><p style="margin:2px 0 0;font-size:13px;max-width:65ch;">Imasintha yokha potengera ukulu wa .card-slot!</p></div>
  </div>
</div>`,
  lineByLine: [
    { line: 'container-type: inline-size;', meaning: 'Imalola ana kufunsa m’lifupi mwa `.card-slot`.', meaningEn: 'Enables horizontal container width queries on descendants.' },
    { line: '@container (min-width: 320px)', meaning: 'Ikakula mpaka 320px, `.adaptive-card` imasanduka 2-column horizontal.', meaningEn: 'Switches component internally at 320px slot width.' }
  ],
  expectedOutput: 'Resizable dashed container box demonstrating adaptive `@container` column switching.',
  practicalDemo: {
    scenarioTitle: 'Print Stylesheet Rule Structure',
    scenarioTitleEn: 'Clean Print & PDF Export CSS Rules',
    steps: ['Onani malamulo a `@media print` ochotsa navigation ndi kusunga black ink.'],
    stepsEn: ['Review compact `@media print` pattern hiding non-printable UI.'],
    code: `<pre style="background:#0f172a;color:#e2e8f0;padding:12px;border-radius:8px;font-size:12px;">@media print {
  nav, .no-print { display: none !important; }
  body { background: #fff; color: #000; font-size: 12pt; }
}</pre>`
  },
  commonMistakes: ['Kugwiritsa ntchito `container-type: size` m’malo mwa `inline-size` — imaphwanya vertical height ya parent mpaka 0px ngati mulibe fixed height!'],
  commonMistakesEn: ['Writing `container-type: size` instead of `inline-size`, collapsing container height to 0.'],
  troubleshooting: [
    {
      symptom: 'Container element height collapsed to 0 pixels',
      symptomEn: 'Wrapper vanished after adding container-type',
      cause: '`container-type: size` blocks height from depending on child content.',
      causeEn: 'Full `size` containment ignores intrinsic child heights.',
      fix: 'Sinthani nthawi zonse kukhala `container-type: inline-size;`.',
      fixEn: 'Always prefer `container-type: inline-size` unless height is fixed.'
    }
  ],
  exercises: [
    {
      prompt: 'Sinthani `@container (min-width: 320px)` kukhala `260px` kuti izigwira ntchito mwachangu.',
      promptEn: 'Adjust threshold from `320px` to `260px`.',
      solution: `@container (min-width: 260px)`
    }
  ],
  quiz: [
    {
      question: 'Ndi `container-type` value iti yomwe tiyenera kugwiritsa ntchito pa responsive cards kuti height isagwe ku 0?',
      questionEn: 'Which `container-type` value supports width queries safely without collapsing auto height?',
      options: ['size', 'inline-size', 'absolute'],
      optionsEn: ['size', 'inline-size', 'absolute'],
      correctIndex: 1,
      explanation: '`inline-size` isolates only horizontal width, preserving normal vertical content height.',
      explanationEn: '`inline-size` enables width container queries while allowing children to determine height naturally.'
    }
  ],
  assessment: {
    title: 'Component RWD Check',
    titleEn: 'Container Query Readiness',
    prompt: 'Fotokozani kusiyana kwa `@media (min-width)` ndi `@container (min-width)`.',
    promptEn: 'Distinguish viewport `@media` queries from parent-scoped `@container` queries.',
    passingCriteria: ['Browser window width vs enclosing container slot width'],
    passingCriteriaEn: ['Explains portability across narrow sidebars and wide grids']
  },
  furtherReading: ['MDN CSS Container Queries'],
  references: [
    { label: 'MDN CSS Container Queries', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries', type: 'Technical Reference (CC BY-SA 2.5)' }
  ]
})

// ==================== BOOTSTRAP 5 REFERRED ADDITIONS ====================
export const BS_NAVBAR_OFFCANVAS_ACCORDION = L({
  slug: 'bootstrap-navbar-offcanvas-accordion-patterns',
  title: 'Bootstrap 5 Navigation & Disclosure: Navbar, Offcanvas Drawers & Accordions',
  titleEn: 'Bootstrap 5 Navigation & Disclosure: Navbar, Offcanvas Drawers & Accordions',
  level: 'Intermediate',
  duration: '24 min',
  sandboxType: 'bootstrap',
  introduction:
    'Kuyenda pa mafoni ku Malawi kumafuna menus osavuta! Mu Bootstrap 5 Official Docs, **`Navbar`** imakhala yokonzeka ndi sticky positioning ndi collapse, **`Offcanvas`** imapanga slide-over mobile drawers, ndipo **`Accordion`** imapanga FAQ sections zogwira ntchito ndi screen readers.',
  introEn:
    'Build production navigation and disclosure UI with Bootstrap 5 official components: responsive `.navbar-expand-lg` headers, accessible `.accordion` FAQ panels, `.badge` status pills, and `.offcanvas` mobile drawers.',
  objectives: [
    'Kumanga accessible Bootstrap Accordion / List-group / Alert cards.',
    'Kugwiritsa ntchito flex helpers (`d-flex`, `justify-content-between`, `align-items-center`) mu Bootstrap navbars.',
    'Kusankha `.btn-close` ndi `aria-label="Close"` pa accessible dismissible alerts/drawers.'
  ],
  objectivesEn: [
    'Compose clean Bootstrap navigation bars with `.navbar` and utility flex classes.',
    'Build structured `.accordion` FAQ and `.list-group` notification cards.',
    'Preserve accessible keyboard controls (`aria-expanded`, `.btn-close`, `aria-label`).'
  ],
  prerequisites: ['Bootstrap Grid & Utilities'],
  explanationSections: [
    {
      heading: 'Navbars, Sticky Helpers & Accessible Accordions',
      headingEn: 'Navigation Bars & Collapsible Disclosure Patterns',
      body: 'Bootstrap `.navbar-expand-lg` imatambalala links pa desktop ndi kuika toggle button pa mobile. `sticky-top` imamatiriza header pamwamba popanda kuphwanya layout monga `position: fixed`. Gwiritsani ntchito `list-group-flush` mkati mwa `.card` popanga mndandanda waukhondo.',
      bodyEn:
        'Use `.navbar-expand-lg` with `.sticky-top` for crisp desktop-to-mobile responsive headers without manual margin offsets. Pair `.card` headers with `.list-group-flush` and `.badge rounded-pill` for structured admin dashboards.'
    }
  ],
  terminology: [
    { term: 'sticky-top', english: 'Bootstrap Sticky Utility', chichewa: 'Class yomwe imasunga navbar pamwamba pa screen mukamayenda pansi popanda kubisa mawu.' }
  ],
  syntaxNotes: '<nav class="navbar bg-dark navbar-dark px-3 rounded">...</nav>',
  syntaxNotesEn: 'Always provide explicit `aria-label="Close"` on `.btn-close` icon buttons.',
  codeExample: `<nav class="navbar navbar-dark bg-primary rounded px-3 mb-3">
  <span class="navbar-brand fw-bold">Softkhlome Portal</span>
  <span class="badge bg-warning text-dark">Form 4 Term 2</span>
</nav>
<div class="card shadow-sm">
  <div class="card-header fw-bold d-flex justify-content-between align-items-center">
    <span>Mafunso Ofala (FAQ)</span>
    <span class="badge bg-success">24/7 Active</span>
  </div>
  <ul class="list-group list-group-flush">
    <li class="list-group-item d-flex justify-content-between"><span>Zlipiro za Mobile Money?</span><span class="text-primary fw-semibold">Airtel &amp; TNM</span></li>
    <li class="list-group-item d-flex justify-content-between"><span>Zikalata za Certification?</span><span class="text-success fw-semibold">Included</span></li>
  </ul>
</div>`,
  lineByLine: [
    { line: 'd-flex justify-content-between align-items-center', meaning: 'Utility classes za Bootstrap zomwe zimalekanitsa mutu ndi badge mbali ziwiri.', meaningEn: 'Aligns title and status badge cleanly on opposite edges.' }
  ],
  expectedOutput: 'Clean blue Bootstrap navbar above an equal-aligned FAQ card with status badges.',
  practicalDemo: {
    scenarioTitle: 'Progress Indicator Bar',
    scenarioTitleEn: 'Bootstrap Progress Bar Utility',
    steps: ['Onetsani 75% course completion bar.'],
    stepsEn: ['Render accessible Bootstrap progress component.'],
    code: `<div class="p-3 border rounded"><p class="fw-bold mb-1">Course Progress: 75%</p><div class="progress"><div class="progress-bar bg-success" style="width:75%">75%</div></div></div>`
  },
  commonMistakes: ['Kuiwala kuika Bootstrap JS bundle pamene mukugwiritsa ntchito interactive `data-bs-toggle="collapse"` kapena `offcanvas` components.'],
  commonMistakesEn: ['Using `data-bs-toggle` attributes without importing Bootstrap’s JS bundle (CSS alone only styles static markup).'],
  troubleshooting: [
    {
      symptom: 'Modal or Collapse click does nothing',
      symptomEn: 'Interactive toggle unresponsive',
      cause: 'Missing `bootstrap.bundle.min.js` (CSS loaded without JS).',
      causeEn: 'Bootstrap CSS loaded without Bootstrap JS or Popper.',
      fix: 'Lowetsani `bootstrap.bundle.min.js` kapena gwiritsani ntchito React-controlled state.',
      fixEn: 'Include `bootstrap.bundle.min.js` or wire state directly in your framework.'
    }
  ],
  exercises: [
    {
      prompt: 'Onjezerani `<li class="list-group-item">` yachitatu pa FAQ list.',
      promptEn: 'Add a third `.list-group-item` row.',
      solution: `<li class="list-group-item d-flex justify-content-between"><span>Offline Sandbox?</span><span class="text-primary fw-semibold">Yes</span></li>`
    }
  ],
  quiz: [
    {
      question: 'Ndi Bootstrap class iti yomwe imakakamira navbar pamwamba mukayenda pansi popanda kuphimba zinthu zoyamba?',
      questionEn: 'Which Bootstrap helper keeps a navbar stuck to the top edge without collapsing document flow space?',
      options: ['fixed-bottom', 'sticky-top', 'd-none'],
      optionsEn: ['fixed-bottom', 'sticky-top', 'd-none'],
      correctIndex: 1,
      explanation: '`.sticky-top` uses `position: sticky; top: 0;` preserving header height in normal document flow.',
      explanationEn: 'Unlike `fixed-top`, `.sticky-top` avoids overlapping initial hero content.'
    }
  ],
  assessment: {
    title: 'Bootstrap Nav Audit',
    titleEn: 'Component Utility Check',
    prompt: 'Fotokozani kusiyana kwa `list-group-flush` mkati mwa `.card` ndi `list-group` kunja.',
    promptEn: 'Explain why `.list-group-flush` pairs cleanly inside `.card`.',
    passingCriteria: ['Removes double outer borders/rounded corners inside cards'],
    passingCriteriaEn: ['Eliminates redundant outer border overlap inside cards']
  },
  furtherReading: ['Bootstrap 5.3 Navbar, Offcanvas & List Group Docs'],
  references: [
    { label: 'Bootstrap 5 Navbar Docs', url: 'https://getbootstrap.com/docs/5.3/components/navbar/', type: 'Technical Reference (CC BY 3.0)' },
    { label: 'Bootstrap 5 List Group Docs', url: 'https://getbootstrap.com/docs/5.3/components/list-group/', type: 'Technical Reference (CC BY 3.0)' }
  ]
})

export const BS_GRID_NESTING_RATIO = L({
  slug: 'bootstrap-grid-nesting-offsets-and-ratio',
  title: 'Bootstrap 5 Advanced Layouts: Nested Grids, Column Offsets & Aspect Ratios',
  titleEn: 'Bootstrap 5 Advanced Layouts: Nested Grids, Column Offsets & Aspect Ratios',
  level: 'Intermediate',
  duration: '22 min',
  sandboxType: 'bootstrap',
  introduction:
    'Kuti mumange dashboards zovuta mu Bootstrap 5 popanda CSS yowonjezera, phunzirani **Grid Nesting** (`.row` mkati mwa `.col-*`), **Offsets (`offset-md-2`)** ndi **Order (`order-md-2`)** zomwe zimasintha malo a zithunzi ndi mawu pa mobile vs desktop, komanso **Aspect Ratio Helpers (`.ratio-16x9`)**.',
  introEn:
    'Master advanced Bootstrap 5 layout tools from the official Bootstrap Layout Guide: nested `.row` containers inside columns, centering cards via `.offset-*` or `.mx-auto`, responsive `.order-*` reordering between mobile and desktop, and responsive `.ratio-16x9` media boxes.',
  objectives: [
    'Kupanga nested grids: `.col-*` -> `.row` -> `.col-*` (yokhala ndi ma columns 12 atsopano mkati!).',
    'Kusintha dongosolo la image ndi mawu pakati pa phone ndi laptop ndi `.order-md-2`.',
    'Kuteteza CLS layout shifts ndi `.ratio .ratio-16x9` containers.'
  ],
  objectivesEn: [
    'Nest responsive 12-column grids accurately inside parent grid columns.',
    'Swap visual order across mobile and desktop screens with `.order-*` classes.',
    'Lock media proportions cleanly using `.ratio` aspect containers.'
  ],
  prerequisites: ['Bootstrap 12-Column Grid'],
  explanationSections: [
    {
      heading: 'Nested 12-Column Reset & Responsive `.order-*`',
      headingEn: 'How Nested Rows Reset to 12 Columns',
      body: 'Mkati mwa `.col-md-8`, ngati muika `<div class="row g-2">`, zigawo zamkati zimagawidwanso kukhala 12 (`col-6` + `col-6` = theka la card!). Ndipo `.order-1 .order-md-2` imayika chithunzi pamwamba pa phone koma kumanja pa laptop.',
      bodyEn:
        'Nesting a `.row` inside any `.col-*` resets the internal column count to a fresh 12-column grid relative to that column’s width. Combine `.order-1 .order-md-2` to keep DOM reading order logical while shifting visual columns across breakpoints.'
    }
  ],
  terminology: [
    { term: '.ratio-16x9', english: 'Bootstrap Aspect Ratio Utility', chichewa: 'Class yomwe imasunga kutalika ndi m’lifupi mwa video kapena map container popanda kumwazikana.' }
  ],
  syntaxNotes: '<div class="col-md-8"><div class="row g-2"><div class="col-6">...</div><div class="col-6">...</div></div></div>',
  syntaxNotesEn: 'Keep logical tab/reading order intact when applying `.order-*` classes for visual layout.',
  codeExample: `<div class="container py-2">
  <div class="row g-3">
    <div class="col-12 col-md-8">
      <div class="p-3 bg-light border rounded">
        <h6 class="fw-bold text-primary">Main Dashboard (col-md-8)</h6>
        <div class="row g-2 mt-1">
          <div class="col-6"><div class="p-2 bg-white border rounded text-center"><strong>MWK 420k</strong><div class="small text-muted">Sales</div></div></div>
          <div class="col-6"><div class="p-2 bg-white border rounded text-center"><strong>94%</strong><div class="small text-muted">Pass Rate</div></div></div>
        </div>
      </div>
    </div>
    <div class="col-12 col-md-4">
      <div class="p-3 bg-primary text-white rounded h-100">
        <h6 class="fw-bold">Sidebar (col-md-4)</h6>
        <p class="small mb-0">Equal height via h-100 utility.</p>
      </div>
    </div>
  </div>
</div>`,
  lineByLine: [
    { line: '<div class="row g-2 mt-1">', meaning: 'Nested row mkati mwa `col-md-8` yomwe ili ndi ma columns 12 ake.', meaningEn: 'Creates an inner nested 12-column grid for KPI metric tiles.' }
  ],
  expectedOutput: 'Nested KPI tiles neatly aligned inside a balanced 8/4 responsive Bootstrap grid.',
  practicalDemo: {
    scenarioTitle: 'Centered Narrow Card via Margin Auto',
    scenarioTitleEn: 'Centering Single Grid Column with mx-auto',
    steps: ['Ikani `justify-content-center` pa `.row` kapena `mx-auto` pa `.col-md-6`.'],
    stepsEn: ['Center a single 6-column card on wide screens cleanly.'],
    code: `<div class="row justify-content-center"><div class="col-10 col-md-6"><div class="card p-3 text-center border-success">Centered Payment Confirmation</div></div></div>`
  },
  commonMistakes: ['Kuyika `.col-*` mwachindunji mkati mwa `.col-*` popanda `.row` pakati!'],
  commonMistakesEn: ['Nesting `.col-*` directly inside `.col-*` without an intermediate `.row` wrapper (breaks gutters!).'],
  troubleshooting: [
    {
      symptom: 'Nested columns stack weirdly or lose padding symmetry',
      symptomEn: 'Broken nested column alignment',
      cause: 'Omitted `.row` container around inner `.col-*` children.',
      causeEn: 'Grid padding requires `.row` negative margins around nested `.col-*` items.',
      fix: 'Mangani inner `.col-*` mkati mwa `<div class="row g-2">`.',
      fixEn: 'Always wrap nested columns inside `<div class="row">`.'
    }
  ],
  exercises: [
    {
      prompt: 'Sinthani inner nested KPI tiles ziwiri kukhala zitatu (`col-4`).',
      promptEn: 'Convert the two `col-6` inner tiles into three `col-4` KPI tiles.',
      solution: `<div class="col-4">KPI 1</div><div class="col-4">KPI 2</div><div class="col-4">KPI 3</div>`
    }
  ],
  quiz: [
    {
      question: 'Kuti mupange nested columns mkati mwa `.col-md-8`, kodi muyenera kuyika class iti poyamba?',
      questionEn: 'What wrapper element class must wrap inner `.col-*` items inside an existing `.col-md-8`?',
      options: ['.container', '.row', '.card-body'],
      optionsEn: ['.container', '.row', '.card-body'],
      correctIndex: 1,
      explanation: 'Every tier of `.col-*` children must live directly inside a `.row` parent.',
      explanationEn: '`.row` resets the flex layout and 12-column math for inner `.col-*` items.'
    }
  ],
  assessment: {
    title: 'Nested Grid Audit',
    titleEn: 'Grid Nesting & Ratio',
    prompt: 'Fotokozani ntchito ya `.h-100` pa `.card` zomwe zili mu `.row`.',
    promptEn: 'Explain why `.h-100` makes side-by-side Bootstrap cards match heights cleanly.',
    passingCriteria: ['Row stretches columns; h-100 stretches card to fill column height'],
    passingCriteriaEn: ['Row stretch + child 100% height alignment']
  },
  furtherReading: ['Bootstrap 5.3 Grid Nesting & Helpers Docs'],
  references: [
    { label: 'Bootstrap 5 Grid Nesting', url: 'https://getbootstrap.com/docs/5.3/layout/grid/#nesting', type: 'Technical Reference (CC BY 3.0)' },
    { label: 'Bootstrap 5 Aspect Ratios', url: 'https://getbootstrap.com/docs/5.3/helpers/ratio/', type: 'Technical Reference (CC BY 3.0)' }
  ]
})
