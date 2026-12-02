import { createCourse, createLesson } from './curriculumSchema.js'

export const WEBDEV_COURSES = [
  // 1. HTML
  createCourse({
    slug: 'html',
    category: 'web-development',
    title: 'HTML5',
    chichewaTitle: 'HTML5: Maziko a Masamba a Pa Intaneti',
    tagline: 'Mmene mawebusayiti onse amamangidwira kuchokera ku Semantic Tags mpaka Forms & Accessibility.',
    description:
      'Phunzirani HTML5 kuyambira headings ndi links mpaka tables, HTML forms ndi validation, SEO meta tags, ndi accessibility (ARIA).',
    icon: 'bi-filetype-html',
    sandboxType: 'html',
    estimatedHours: 24,
    prerequisites: ['Basic Computer Literacy'],
    objectives: [
      'Kumvetsa DOM structure: <!DOCTYPE html>, <head>, ndi <body>.',
      'Kugwiritsa ntchito semantic elements monga <header>, <nav>, <main>, <article>, ndi <footer>.',
      'Kupanga forms zotetezedwa ndi native validation attributes.'
    ],
    relatedCourses: ['css', 'responsive-web-design', 'javascript', 'react'],
    sourceIds: ['mdn', 'freecodecamp', 'w3schools'],
    capstoneProject: {
      title: 'Webusayiti ya Community Health & School Info ku Mitundu',
      scenario: 'Mangani multi-section semantic HTML5 page yokhala ndi registration form ya ophunzira ndi timetable.',
      requirements: ['Semantic landmarks (<header>, <main>, <footer>)', 'Accessible form with <label for=...>', 'Data table with <thead> and <tbody>'],
      deliverables: ['index.html', 'registration.html']
    },
    modules: [
      {
        id: 'html-beginner',
        tier: 'Beginner',
        title: 'Gawo 1: Oyamba — Semantic Structure & Elements',
        lessons: [
          createLesson({
            slug: 'semantic-html',
            title: 'HTML Structure ndi Semantic Tags (<header>, <main>, <footer>)',
            level: 'Beginner',
            duration: '20 min',
            sandboxType: 'html',
            introduction:
              'HTML (HyperText Markup Language) ndi mafupa a webusayiti iliyonse. Semantic HTML imatanthauza kugwiritsa ntchito tags zomwe zimafotokoza tanthauzo la zinthu (monga <header>, <main>, <article>) kwa Google Search ndi screen readers za anthu osaona.',
            objectives: ['Kumvetsa kusiyana kwa <div> ndi semantic tags.', 'Kulemba headings zoyenera (<h1> mpaka <h3>).'],
            prerequisites: ['Palibe'],
            explanationSections: [
              { heading: 'Chifukwa chiyani Semantic HTML ili yofunika pa SEO?', body: 'Google Search ndi screen readers amayang’ana <main>, <h1>, ndi <article> kuti adziwe mutu weniweni wa tsamba lanu. Kugwiritsa ntchito <div> yokha kumabisa tanthauzo.' }
            ],
            terminology: [
              { term: 'Semantic Tag', english: 'Semantic HTML Element', chichewa: 'Tag yomwe dzina lake limafotokoza ntchito ya mkati mwake (monga <nav>, <footer>).' },
              { term: 'Attribute', english: 'HTML Attribute', chichewa: 'Chizindikiro chowonjezera chomwe chimapatsa tag mphamvu (monga href, alt, required).' }
            ],
            syntaxNotes: '<main><h1>Mutu</h1><p>Mawu</p></main>',
            codeExample: `<header style="background:#0d6efd;color:#fff;padding:14px;border-radius:8px;">
  <h1 style="margin:0;font-size:20px;">Sukulu ya Mitundu Secondary</h1>
  <p style="margin:4px 0 0;">Lilongwe, Malawi</p>
</header>

<main style="margin-top:14px;">
  <h2>Zolengeza za Term Yatsopano</h2>
  <p>Ophunzira onse akupemphedwa kulembetsa <strong>msanga</strong> ku ofesi ya sukulu.</p>
  <a href="#lembetsa">Dinani apa kuti mulembetse</a>
</main>`,
            lineByLine: [
              { line: '<header ...>', meaning: 'Chigawo chapamwamba cha tsamba chokhala ndi mutu wa sukulu.' },
              { line: '<h1 ...>', meaning: 'Mutu waukulu wokhawo wa tsamba (<h1>).' },
              { line: '<main ...>', meaning: 'Chigawo chachikulu cha uthenga wa tsamba.' }
            ],
            expectedOutput: 'Chiwonetsero chokhala ndi blue header card ndi zolengeza za sukulu pansi pake.',
            practicalDemo: { scenarioTitle: 'Mndandanda wa Mitengo ya Sitolo', steps: ['Gwiritsani ntchito <ul> ndi <li>.'], code: `<h3>Katundu Alipo</h3><ul><li>Chimanga — MWK 45,000</li><li>Shuga — MWK 3,200</li></ul>` },
            commonMistakes: ['Kugwiritsa ntchito <h1> zochuluka pa tsamba limodzi.', 'Kuiwala alt attribute pa <img>.'],
            troubleshooting: [{ symptom: 'Link silikugwira ntchito', cause: 'Mwayiwala href attribute kapena https://.', fix: 'Onetsetsani <a href="https://...">.' }],
            exercises: [{ prompt: 'Onjezerani <footer> yokhala ndi copyright ya 2026.', solution: `<footer><p>&copy; 2026 Softkhlome Malawi</p></footer>` }],
            quiz: [{ question: 'Ndi tag iti yomwe tiyenera kugwiritsa ntchito kuwonetsa navigation links zazikulu?', options: ['<div class="top">', '<nav>', '<section>'], correctIndex: 1, explanation: '<nav> imauza browser ndi screen readers kuti ndi malo a navigation.' }],
            assessment: { title: 'Semantic Page Audit', prompt: 'Lembani tsamba lokhala ndi header, nav, main, article, ndi footer.', passingCriteria: ['Uses proper landmarks without div-soup'] },
            furtherReading: ['MDN: HTML Elements Reference'],
            references: [{ label: 'MDN Web Docs: Semantic HTML', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Semantics#semantics_in_html', type: 'Technical Reference (CC BY-SA 2.5)' }]
          })
        ]
      },
      {
        id: 'html-intermediate',
        tier: 'Intermediate',
        title: 'Gawo 2–4: Forms, Validation, Accessibility & SEO',
        lessons: [
          createLesson({
            slug: 'forms',
            title: 'HTML Forms, Inputs & Native Validation',
            level: 'Intermediate',
            duration: '25 min',
            sandboxType: 'html',
            introduction: 'Forms ndi njira yomwe ogwiritsa ntchito amatumizira deta monga kulembetsa pa webusayiti, kutumiza uthenga, kapena kufunsira ntchito.',
            objectives: ['Kulumikiza <label> ndi <input> pogwiritsa ntchito for ndi id.', 'Kugwiritsa ntchito type="email", required, ndi minlength.'],
            prerequisites: ['HTML Structure'],
            explanationSections: [{ heading: 'Accessibility mu Forms', body: 'Nthawi zonse ikani <label for="id"> pafupi ndi <input id="id"> kuti munthu akadina pa dzina la box, cursor ilowe mkati.' }],
            terminology: [{ term: 'Validation', english: 'Form Validation', chichewa: 'Kutsimikizira kuti fomu yalembedwa moyenera isanatumizidwe.' }],
            syntaxNotes: '<label for="email">Imelo:</label><input id="email" type="email" required />',
            codeExample: `<form style="display:flex;flex-direction:column;gap:10px;max-width:340px;">
  <label for="dzina"><strong>Dzina Lanu Lonse</strong></label>
  <input id="dzina" type="text" placeholder="Mwachitsanzo: Brian Kamwera" required style="padding:8px;border:1px solid #cbd5e1;border-radius:6px;" />

  <label for="mzinda"><strong>Mzinda</strong></label>
  <select id="mzinda" style="padding:8px;border:1px solid #cbd5e1;border-radius:6px;">
    <option>Lilongwe</option>
    <option>Blantyre</option>
    <option>Mzuzu</option>
  </select>

  <button type="submit" style="background:#ff6b00;color:#fff;border:none;padding:10px;border-radius:6px;font-weight:bold;">Tumizani Fomu</button>
</form>`,
            lineByLine: [
              { line: '<label for="dzina">', meaning: 'Imalumikiza chizindikiro ndi box la id="dzina".' },
              { line: 'required', meaning: 'Imaletsa fomu kutumizidwa ngati malo ali opanda kanthu.' }
            ],
            expectedOutput: 'Fomu yokhala ndi input ya dzina, select ya mzinda, ndi batani la orange.',
            practicalDemo: { scenarioTitle: 'Fomu ya Kulembetsa Kalasi', steps: ['Onani input ya type="tel" ndi button.'], code: `<form><input type="tel" placeholder="+265 88..." required /><button>Lembetsani</button></form>` },
            commonMistakes: ['Kugwiritsa ntchito placeholder m’malo mwa <label>.'],
            troubleshooting: [{ symptom: 'Form ikugwira refresh tsamba mukadina button', cause: 'Default behavior ya submit.', fix: 'Gwiritsani ntchito e.preventDefault() mu JavaScript.' }],
            exercises: [{ prompt: 'Onjezerani email input yokhala ndi type="email" ndi required.', solution: `<label for="mail">Imelo</label><input id="mail" type="email" required />` }],
            quiz: [{ question: 'Ndi attribute iti yomwe imalumikiza <label> ku <input>?', options: ['name', 'for (matching input id)', 'placeholder'], correctIndex: 1, explanation: 'for pa label iyenera kufanana ndi id pa input.' }],
            assessment: { title: 'Registration Form', prompt: 'Pangani fomu yokhala ndi Name, Email, District select, ndi Submit.', passingCriteria: ['All inputs properly labeled'] },
            furtherReading: ['MDN: Your first form'],
            references: [{ label: 'MDN Web Docs: HTML Forms Guide', url: 'https://developer.mozilla.org/en-US/docs/Learn/Forms', type: 'Technical Reference' }]
          })
        ]
      }
    ]
  }),

  // 2. CSS
  createCourse({
    slug: 'css',
    category: 'web-development',
    title: 'CSS3',
    chichewaTitle: 'CSS3: Kukongoletsa, Flexbox & CSS Grid',
    tagline: 'Kuchokera pa Box Model ndi mitundu mpaka Flexbox, Grid, ndi CSS Variables.',
    description: 'Phunzirani CSS3 kuyambira selectors ndi specificity mpaka Flexbox, CSS Grid, transitions, ndi dark mode variables.',
    icon: 'bi-filetype-css',
    sandboxType: 'css',
    estimatedHours: 28,
    prerequisites: ['HTML5 Basics'],
    objectives: ['Kumvetsa Box Model (margin, border, padding).', 'Kumanga layouts ndi Flexbox ndi CSS Grid.', 'Kugwiritsa ntchito CSS Custom Properties (--color-primary).'],
    relatedCourses: ['html', 'responsive-web-design', 'bootstrap'],
    sourceIds: ['mdn', 'freecodecamp', 'w3schools'],
    capstoneProject: {
      title: 'Dashboard Layout ya Chikhalidwe pogwiritsa ntchito CSS Grid & Variables',
      scenario: 'Konzekerani pricing & portfolio layout yogwira ntchito pa phone ndi desktop popanda Bootstrap.',
      requirements: ['CSS Grid 3-column desktop / 1-column mobile', 'Custom properties palette'],
      deliverables: ['styles.css']
    },
    modules: [
      {
        id: 'css-all',
        tier: 'Beginner',
        title: 'Gawo 1–4: Box Model, Flexbox, Grid & Variables',
        lessons: [
          createLesson({
            slug: 'flexbox-and-grid',
            title: 'CSS Box Model, Flexbox & Modern Layout',
            level: 'Beginner',
            duration: '25 min',
            sandboxType: 'css',
            introduction: 'CSS (Cascading Style Sheets) imapereka mawonekedwe, mitundu, malo opumira, ndi kapangidwe ka tsamba. Flexbox ndi CSS Grid ndi zida ziwiri zamakono zogawa malo mosavuta.',
            objectives: ['Kumvetsa padding vs margin.', 'Kuyika zinthu mwadongosolo ndi display: flex.'],
            prerequisites: ['HTML5'],
            explanationSections: [{ heading: 'Box Model', body: 'Chinthu chilichonse pa webusayiti ndi bokosi lokhala ndi Content, Padding (malo amkati), Border (malire), ndi Margin (malo akunja).' }],
            terminology: [{ term: 'Flexbox', english: 'Flexible Box Layout', chichewa: 'Njira yoyikira zinthu pamzere umodzi kapena mozungulira mosavuta.' }],
            syntaxNotes: '.card { padding: 20px; border-radius: 12px; }',
            codeExample: `.card {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  padding: 20px;
  max-width: 380px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
}
.card h2 {
  color: #0d6efd;
  margin-top: 0;
}
.btn {
  background: #ff6b00;
  color: #ffffff;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
}`,
            lineByLine: [{ line: 'padding: 20px;', meaning: 'Imawonjezera malo a 20px mkati mwa malire a card.' }],
            expectedOutput: 'Khadi yoyera yokhala ndi mutu wabuluu ndi batani la orange.',
            practicalDemo: { scenarioTitle: 'Kukongoletsa Khadi ya Chitsimikizo', steps: ['Sinthani background ndi padding.'], code: `.card { background: #f0f6ff; border: 2px solid #0d6efd; padding: 24px; border-radius: 12px; }` },
            commonMistakes: ['Kugwiritsa ntchito fixed width: 800px zomwe zimadula screen ya phone.'],
            troubleshooting: [{ symptom: 'Padding ikukulitsa width ya bokosi', cause: 'box-sizing si border-box.', fix: 'Ikani * { box-sizing: border-box; }.' }],
            exercises: [{ prompt: 'Sinthani mtundu wa .btn kukhala #0d6efd ndipo border-radius 12px.', solution: `.btn { background: #0d6efd; color: #fff; border: none; padding: 10px 18px; border-radius: 12px; }` }],
            quiz: [{ question: 'Kodi padding imasiyana bwanji ndi margin?', options: ['Padding ili mkati mwa border; margin ili kunja kwa border', 'Margin ili mkati', 'Zofanana'], correctIndex: 0, explanation: 'Padding ndi malo amkati; margin ndi malo akunja.' }],
            assessment: { title: 'Flex Navigation', prompt: 'Lembani CSS ya navbar yokhala ndi display: flex ndi justify-content: space-between.', passingCriteria: ['Clean horizontal alignment'] },
            furtherReading: ['MDN: Basic concepts of flexbox'],
            references: [{ label: 'MDN Web Docs: CSS Layout', url: 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout', type: 'Technical Reference (CC BY-SA 2.5)' }]
          })
        ]
      }
    ]
  }),

  // 3. RESPONSIVE WEB DESIGN
  createCourse({
    slug: 'responsive-web-design',
    category: 'web-development',
    title: 'Responsive Web Design',
    chichewaTitle: 'Responsive Design: Mafoni, Ma Tablet ndi Makompyuta',
    tagline: 'Kupanga mawebusayiti ogwira ntchito bwino pa smartphone iliyonse ku Malawi.',
    description: 'Phunzirani mobile-first CSS, media queries, fluid typography (clamp), ndi responsive images.',
    icon: 'bi-phone',
    sandboxType: 'html',
    estimatedHours: 20,
    prerequisites: ['HTML5 & CSS3'],
    objectives: ['Kulemba @media queries ndi clamp().', 'Kuyesa mobile views popanda horizontal scroll.'],
    relatedCourses: ['css', 'bootstrap', 'html'],
    sourceIds: ['freecodecamp', 'mdn'],
    capstoneProject: {
      title: 'Mobile-First Weather & News Portal ya Malawi',
      scenario: 'Pangani portal yowerengera nyengo ya Lilongwe, Blantyre, ndi Mzuzu yomwe imasintha kuchokera pa 1-column pa phone kufika 3-column pa laptop.',
      requirements: ['Viewport meta tag', '@media (min-width: 768px)', 'Zero horizontal overflow'],
      deliverables: ['responsive-weather.html']
    },
    modules: [
      {
        id: 'rwd-all',
        tier: 'Intermediate',
        title: 'Gawo 1–4: Mobile-First Breakpoints & Fluid Grids',
        lessons: [
          createLesson({
            slug: 'media-queries-mobile-first',
            title: 'Mobile-First Media Queries & Fluid Cards',
            level: 'Intermediate',
            duration: '22 min',
            sandboxType: 'html',
            introduction: 'Anthu ambiri ku Malawi amagwiritsa ntchito mafoni a m’manja polowa pa intaneti. Mobile-First Design imatanthauza kuyamba kupanga mawonekedwe a foni poyamba, kenako nkuwonjezera ma columns a tablet ndi laptop pogwiritsa ntchito @media (min-width: ...).',
            objectives: ['Kulemba CSS Grid yokhala ndi auto-fit ndi minmax().', 'Kugwiritsa ntchito clamp() pa mawu oyenerera screen iliyonse.'],
            prerequisites: ['CSS Box Model'],
            explanationSections: [{ heading: 'Auto-fit Grid popanda Media Queries zambiri', body: 'grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)) imasinthiratu ma columns okha screen ikakula kapena kuchepa.' }],
            terminology: [{ term: 'Breakpoint', english: 'Media Query Breakpoint', chichewa: 'Kukula kwa screen komwe layout imasinthira (mwachitsanzo 768px).' }],
            syntaxNotes: 'grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));',
            codeExample: `<style>
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
  .city { padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; background: #f8fafc; }
</style>
<div class="grid">
  <div class="city"><strong>Lilongwe</strong><br/>26°C · Dzuwa</div>
  <div class="city"><strong>Blantyre</strong><br/>28°C · Mphepo</div>
  <div class="city"><strong>Mzuzu</strong><br/>21°C · Mitambo</div>
</div>`,
            lineByLine: [{ line: 'repeat(auto-fit, minmax(180px, 1fr))', meaning: 'Imasunga bokosi lililonse osachepera 180px ndi kugawa malo moyenera.' }],
            expectedOutput: 'Makadi atatu a nyengo omwe amadzigawanitsa bwino pa desktop kapena kutsatana pa foni.',
            practicalDemo: { scenarioTitle: 'Yesani Viewport pa Mobile vs Desktop', steps: ['Onani momwe grid ikugwirira ntchito mukusintha ukulu wa preview.'], code: `<div style="display:flex;flex-wrap:wrap;gap:10px;"><div style="flex:1 1 200px;background:#e0f2fe;padding:12px;border-radius:8px;">Box 1</div><div style="flex:1 1 200px;background:#ffedd5;padding:12px;border-radius:8px;">Box 2</div></div>` },
            commonMistakes: ['Kuiwala <meta name="viewport" content="width=device-width, initial-scale=1.0">.'],
            troubleshooting: [{ symptom: 'Tsamba likuyenda kumbali (horizontal scroll)', cause: 'Chinthu chachikulu kuposa 100% width.', fix: 'Ikani max-width: 100% pa images ndi containers.' }],
            exercises: [{ prompt: 'Onjezerani mzinda wachinayi wa Zomba mu grid.', solution: `<div class="city"><strong>Zomba</strong><br/>22°C · Chisanu</div>` }],
            quiz: [{ question: 'Kodi viewport meta tag imachita chiyani?', options: ['Imalemba SQL', 'Imawuza mobile browser kugwiritsa ntchito ukulu weniweni wa screen', 'Imawonjezera images'], correctIndex: 1, explanation: 'Popanda viewport meta tag, mafoni amachepetsa tsamba ngati desktop.' }],
            assessment: { title: 'Fluid Card Audit', prompt: 'Sinthanitsani fixed 900px width ndi fluid max-width.', passingCriteria: ['Zero horizontal scroll at 375px'] },
            furtherReading: ['MDN: Responsive Design'],
            references: [{ label: 'MDN Web Docs: Responsive Design', url: 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design', type: 'Technical Reference' }]
          })
        ]
      }
    ]
  }),

  // 4. BOOTSTRAP
  createCourse({
    slug: 'bootstrap',
    category: 'web-development',
    title: 'Bootstrap 5',
    chichewaTitle: 'Bootstrap 5: 12-Column Grid & UI Components',
    tagline: 'Kupanga mawebusayiti okonzeka mwachangu pogwiritsa ntchito Bootstrap 5 classes.',
    description: 'Phunzirani 12-column grid (row, col-md-6), spacing utilities (p-4, mb-3), navbars, cards, ndi modals.',
    icon: 'bi-bootstrap',
    sandboxType: 'bootstrap',
    estimatedHours: 18,
    prerequisites: ['HTML5 & CSS3'],
    objectives: ['Kugwiritsa ntchito container, row, ndi col-md-*.', 'Kumanga cards ndi forms mwachangu ndi Bootstrap 5.'],
    relatedCourses: ['css', 'responsive-web-design', 'react'],
    sourceIds: ['bootstrap-docs', 'w3schools'],
    capstoneProject: {
      title: 'Landing Page ya Bizinesi pogwiritsa ntchito Bootstrap 5',
      scenario: 'Pangani dashboard ya katundu ndi contact modal yogwira ntchito pa phone ndi PC.',
      requirements: ['container + row + g-3', 'col-12 col-md-4 cards'],
      deliverables: ['bootstrap-store.html']
    },
    modules: [
      {
        id: 'bs-all',
        tier: 'Beginner',
        title: 'Gawo 1–4: Grid System, Utilities & Components',
        lessons: [
          createLesson({
            slug: 'bootstrap-grid-cards',
            title: 'Bootstrap 5 Grid System (row, col-md-6) & Cards',
            level: 'Beginner',
            duration: '20 min',
            sandboxType: 'bootstrap',
            introduction: 'Bootstrap 5 imagawa screen iliyonse m’magawo 12 (12-column grid). Mutha kunena kuti pa foni card itenge gawo lonse (col-12) koma pa laptop itenge theka (col-md-6) kapena gawo limodzi mwa atatu (col-md-4).',
            objectives: ['Kugwiritsa ntchito container, row, g-3, ndi col-md-*.'],
            prerequisites: ['HTML5'],
            explanationSections: [{ heading: '12-Column Math', body: '6 + 6 = 12 (ma columns awiri), 4 + 4 + 4 = 12 (ma columns atatu).' }],
            terminology: [{ term: 'Utility Class', english: 'Bootstrap Utility Class', chichewa: 'Class yayifupi monga p-4 (padding) kapena mb-3 (margin-bottom).' }],
            syntaxNotes: '<div class="row g-3"><div class="col-md-6">...</div></div>',
            codeExample: `<div class="container py-3">
  <div class="row g-3">
    <div class="col-12 col-md-6">
      <div class="card p-3 border-primary">
        <h5 class="text-primary fw-bold">Web Development</h5>
        <p class="text-muted mb-2">Mawebusayiti othamanga ku Malawi.</p>
        <button class="btn btn-primary btn-sm">Lembetsani</button>
      </div>
    </div>
    <div class="col-12 col-md-6">
      <div class="card p-3">
        <h5 class="fw-bold">Graphic Design</h5>
        <p class="text-muted mb-2">Logos ndi zikwangwani za bizinesi.</p>
        <button class="btn btn-outline-primary btn-sm">Onani Zitsanzo</button>
      </div>
    </div>
  </div>
</div>`,
            lineByLine: [{ line: 'col-12 col-md-6', meaning: 'Full width pa foni, theka (6/12) pa medium/desktop screens.' }],
            expectedOutput: 'Makadi awiri ogwirizana moyenera pogwiritsa ntchito Bootstrap.',
            practicalDemo: { scenarioTitle: 'Alert ya Kutumiza', steps: ['Onani alert-success ya Bootstrap.'], code: `<div class="alert alert-success">Fomu yanu yatumizidwa bwino!</div>` },
            commonMistakes: ['Kuika col-* popanda row pakati pa container ndi col.'],
            troubleshooting: [{ symptom: 'Columns sizikupita pafupi ndi inzake', cause: 'Mwayiwala class ya row.', fix: 'Mangani col-* mkati mwa <div class="row">.' }],
            exercises: [{ prompt: 'Sinthani col-md-6 kukhala col-md-4 ndikuwonjezera khadi lachitatu.', solution: `<div class="col-12 col-md-4"><div class="card p-3">Training</div></div>` }],
            quiz: [{ question: 'Kodi Bootstrap grid ili ndi ma columns angati pamzere umodzi?', options: ['10', '12', '16'], correctIndex: 1, explanation: 'Bootstrap imagwiritsa ntchito 12-column grid.' }],
            assessment: { title: 'Grid Layout Check', prompt: 'Pangani 3-column layout yokhala ndi g-4 spacing.', passingCriteria: ['3 x col-md-4 equals 12'] },
            furtherReading: ['Bootstrap 5.3 Grid Docs'],
            references: [{ label: 'Bootstrap 5 Documentation: Grid System', url: 'https://getbootstrap.com/docs/5.3/layout/grid/', type: 'Technical Reference (CC BY 3.0)' }]
          })
        ]
      }
    ]
  }),

  // 5. REACT
  createCourse({
    slug: 'react',
    category: 'web-development',
    title: 'React',
    chichewaTitle: 'React: Modern Component UI & Hooks',
    tagline: 'Kupanga mawebusayiti amphamvu monga Softkhlome pogwiritsa ntchito Components ndi Hooks.',
    description: 'Phunzirani JSX, functional components, props, useState, useEffect, lists, Context API, ndi production optimization.',
    icon: 'bi-filetype-jsx',
    sandboxType: 'react',
    estimatedHours: 36,
    prerequisites: ['HTML5, CSS3 & JavaScript (ES6+)'],
    objectives: ['Kumanga reusable UI components.', 'Kugwiritsa ntchito useState ndi useEffect.', 'Kugwiritsa ntchito .map() ndi unique key props.'],
    relatedCourses: ['javascript', 'typescript', 'nodejs', 'full-stack-web-development'],
    sourceIds: ['react-docs', 'freecodecamp'],
    capstoneProject: {
      title: 'Task & Tuition Tracker ya Ophunzira mu React',
      scenario: 'Pangani React application yosunga ntchito za sukulu ndi kuwonjezera/kuchotsa ntchito pogwiritsa ntchito state.',
      requirements: ['Controlled input form', 'Array state updates without mutation', 'Filter tabs (All / Done)'],
      deliverables: ['TaskApp.jsx']
    },
    modules: [
      {
        id: 'react-all',
        tier: 'Intermediate',
        title: 'Gawo 1–4: Components, Props, Hooks (useState/useEffect) & Architecture',
        lessons: [
          createLesson({
            slug: 'hooks',
            title: 'React Components, Props ndi useState Hook',
            level: 'Intermediate',
            duration: '28 min',
            sandboxType: 'react',
            introduction: 'React imagawa tsamba lalikulu kukhala tinthu tating’ono todziyimira pawokha totchedwa Components (monga NavBar, CourseCard, Footer). State (pogwiritsa ntchito useState) imalola UI kusintha nthawi yomweyo deta ikasintha.',
            objectives: ['Kumvetsa JSX ndi functional components.', 'Kusunga ndi kusintha state ndi useState.'],
            prerequisites: ['JavaScript Functions & Arrays'],
            explanationSections: [{ heading: 'N’chifukwa chiyani useState ili yofunika?', body: 'Mukasintha variable wamba mu JS, screen siisinthiratu yokha. Koma mukaitana setCount(count + 1) kuchokera ku useState, React imadziwa kuti ikuyenera kukonzanso gawo la UI lomwe lasinthalo.' }],
            terminology: [
              { term: 'Component', english: 'React Component', chichewa: 'Function ya JavaScript yomwe imabweza JSX UI.' },
              { term: 'Hook (useState)', english: 'State Hook', chichewa: 'Chida chosungira memory yamkati mwa React component.' }
            ],
            syntaxNotes: 'const [count, setCount] = useState(0);',
            codeExample: `function KalasiCounter() {
  const [ophunzira, setOphunzira] = React.useState(12);

  return (
    <div style={{ padding: 16 }}>
      <h3>Ophunzira Alipo: {ophunzira}</h3>
      <button onClick={() => setOphunzira(ophunzira + 1)}>
        Onjezani Wophunzira (+1)
      </button>
    </div>
  );
}`,
            lineByLine: [
              { line: 'const [ophunzira, setOphunzira] = React.useState(12);', meaning: 'Imapanga state yoyambirira ndi 12.' },
              { line: 'onClick={() => setOphunzira(ophunzira + 1)}', meaning: 'Ikadina batani, imasintha state ndipo React imakonza screen.' }
            ],
            expectedOutput: 'Chiwonetsero chokhala ndi "Ophunzira Alipo: 12" ndi batani lomwe likukweza chiwerengero.',
            practicalDemo: { scenarioTitle: 'Props pa Khadi ya Phunziro', steps: ['Onani momwe props zimaperekedwera kwa child component.'], code: `<CourseCard title="Python mu Chichewa" hours={34} />` },
            commonMistakes: ['Kusintha array/object ya state mwachindunji (state.push(...)) m’malo mopanga copy yatsopano ([...state, item]).', 'Kuyiwala key prop mkati mwa .map().'],
            troubleshooting: [{ symptom: 'Too many re-renders', cause: 'Mwaitana setState mwachindunji mkati mwa render body m’malo mwa event handler kapena useEffect.', fix: 'Ikani () => setState(...) mkati mwa onClick kapena useEffect.' }],
            exercises: [{ prompt: 'Onjezerani batani lachiwiri lochotsa (-1) kuchokera pa ophunzira.', solution: `<button onClick={() => setOphunzira(Math.max(0, ophunzira - 1))}>Chotsani (-1)</button>` }],
            quiz: [{ question: 'Kodi hook ya React yosungira state yamkati ndi iti?', options: ['useEffect', 'useState', 'useRef'], correctIndex: 1, explanation: 'useState imasunga state ndi kukonza UI ikasinthidwa.' }],
            assessment: { title: 'React List Rendering', prompt: 'Lembani JSX .map() yokhala ndi unique key={item.id}.', passingCriteria: ['Uses immutable updates and unique key'] },
            furtherReading: ['React Docs: Managing State'],
            references: [{ label: 'Meta React Docs: Learn React', url: 'https://react.dev/learn', type: 'Technical Reference (CC BY 4.0)' }]
          })
        ]
      }
    ]
  }),

  // 6. VUE.JS
  createCourse({
    slug: 'vue',
    category: 'web-development',
    title: 'Vue.js',
    chichewaTitle: 'Vue.js 3: Composition API & Reactive Templates',
    tagline: 'Framework ya JavaScript yosavuta kuphunzira ndi yopepuka pa mawebusayiti amakono.',
    description: 'Phunzirani Vue 3 directives (v-if, v-for, v-model), Composition API (ref, computed, watch), ndi components.',
    icon: 'bi-layers',
    sandboxType: 'html',
    estimatedHours: 24,
    prerequisites: ['HTML, CSS & JavaScript'],
    objectives: ['Kumvetsa reactive ref() ndi computed().', 'Kugwiritsa ntchito v-model, v-for, ndi v-if.'],
    relatedCourses: ['react', 'angular', 'javascript'],
    sourceIds: ['vue-docs'],
    capstoneProject: {
      title: 'Kalkuleta ya Katundu ndi v-model mu Vue 3',
      scenario: 'Pangani interactive invoice editor yokhala ndi v-for ndi computed totals.',
      requirements: ['Reactive ref() state', 'Computed grand total'],
      deliverables: ['InvoiceVue.vue']
    },
    modules: [
      {
        id: 'vue-all',
        tier: 'Intermediate',
        title: 'Gawo 1–4: Directives, ref/computed & Components',
        lessons: [
          createLesson({
            slug: 'vue-composition-basics',
            title: 'Vue 3 Templates, ref() ndi Two-Way Binding (v-model)',
            level: 'Intermediate',
            duration: '22 min',
            sandboxType: 'html',
            introduction: 'Vue.js ndi framework yomwe imalumikiza HTML templates ndi reactive JavaScript data mosavuta pogwiritsa ntchito directives monga v-model, v-for, ndi @click.',
            objectives: ['Kumvetsa Single-File Components (.vue).', 'Kugwiritsa ntchito ref() ndi computed().'],
            prerequisites: ['JavaScript'],
            explanationSections: [{ heading: 'Template Directives', body: 'v-model imalumikiza input ndi variable nthawi yomweyo; v-for imabwereza HTML elements pa list.' }],
            terminology: [{ term: 'Directive (v-model)', english: 'Two-way binding directive', chichewa: 'Chizindikiro chomwe chimalumikiza input box ndi data yosinthika nthawi imodzi.' }],
            syntaxNotes: 'const dzina = ref("Brian");',
            codeExample: `<div style="border:1px solid #cbd5e1;padding:14px;border-radius:10px;">
  <h3 style="margin-top:0;color:#0d6efd;">Vue 3 Reactive Concept</h3>
  <p>Mu Vue 3: <code>&lt;input v-model="dzina" /&gt;</code> imasintha <code>{{ dzina }}</code> nthawi yomweyo.</p>
  <button onclick="this.nextElementSibling.textContent='Moni wa kuchokera ku Vue Composition API!'" style="background:#0d6efd;color:#fff;border:none;padding:8px 12px;border-radius:6px;">Yesani Interaction</button>
  <p style="margin-bottom:0;margin-top:8px;font-weight:bold;"></p>
</div>`,
            lineByLine: [{ line: 'v-model="dzina"', meaning: 'Two-way data binding mu Vue template.' }],
            expectedOutput: 'Chitsanzo cholumikiza directive ya Vue ndi batani loyeserera.',
            practicalDemo: { scenarioTitle: 'v-for pa Mizinda', steps: ['Lembani chitsanzo cha v-for.'], code: `<p><code>&lt;li v-for="m in mizinda" :key="m"&gt;{{ m }}&lt;/li&gt;</code></p>` },
            commonMistakes: ['Kuiwala .value mukasintha ref() mkati mwa <script setup>.'],
            troubleshooting: [{ symptom: 'Reactive variable siikusintha mu script', cause: 'Mwasintha variable popanda .value.', fix: 'Gwiritsani ntchito count.value++ mu script.' }],
            exercises: [{ prompt: 'Fotokozani kusiyana kwa v-if ndi v-show.', solution: 'v-if imachotsa element mu DOM; v-show imangobisa ndi display: none.' }],
            quiz: [{ question: 'Ndi directive iti ya Vue yomwe imagwira two-way binding pa form input?', options: ['v-bind', 'v-model', 'v-for'], correctIndex: 1, explanation: 'v-model imalumikiza input value ndi reactive state.' }],
            assessment: { title: 'Vue Reactive Cart', prompt: 'Lembani computed total ya array ya zinthu.', passingCriteria: ['Uses computed() correctly'] },
            furtherReading: ['Vue.js Official Guide: Reactivity Fundamentals'],
            references: [{ label: 'Vue.js Guide', url: 'https://vuejs.org/guide/', type: 'Technical Reference (MIT License)' }]
          })
        ]
      }
    ]
  }),

  // 7. ANGULAR
  createCourse({
    slug: 'angular',
    category: 'web-development',
    title: 'Angular',
    chichewaTitle: 'Angular: TypeScript Enterprise Architecture & Signals',
    tagline: 'Platform yokwanira yopangira mawebusayiti akuluakulu ndi Google TypeScript architecture.',
    description: 'Phunzirani Standalone Components, Signals, Dependency Injection, Services, ndi Routing mu Angular.',
    icon: 'bi-shield-shaded',
    sandboxType: 'typescript',
    estimatedHours: 28,
    prerequisites: ['TypeScript & HTML'],
    objectives: ['Kumvetsa @Component decorator ndi Signals.', 'Kupanga Services zotengedwa ndi Dependency Injection.'],
    relatedCourses: ['typescript', 'rest-apis', 'full-stack-web-development'],
    sourceIds: ['angular-docs', 'typescript-docs'],
    capstoneProject: {
      title: 'Enterprise HR Portal mu Angular',
      scenario: 'Pangani Angular service ndi component yokhala ndi employee filtering.',
      requirements: ['Standalone component', 'Injected service'],
      deliverables: ['employee.service.ts']
    },
    modules: [
      {
        id: 'angular-all',
        tier: 'Intermediate',
        title: 'Gawo 1–4: Components, Services, DI & Signals',
        lessons: [
          createLesson({
            slug: 'angular-components-di',
            title: 'Angular Components, Dependency Injection & Signals',
            level: 'Intermediate',
            duration: '25 min',
            sandboxType: 'typescript',
            introduction: 'Angular ndi full-featured web framework yopangidwa ndi Google pogwiritsa ntchito TypeScript. Imabwera ndi routing, HTTP client, forms, ndi Dependency Injection zokonzeka kale.',
            objectives: ['Kumvetsa @Component ndi @Injectable.', 'Kugwiritsa ntchito TypeScript services pogawa business logic.'],
            prerequisites: ['TypeScript'],
            explanationSections: [{ heading: 'Dependency Injection (DI)', body: 'DI imalola component kupempha service (monga TaxService) popanda kupanga instance yatsopano pamanja nthawi zonse.' }],
            terminology: [{ term: 'Service / DI', english: 'Dependency Injection', chichewa: 'Njira yoperekera shared logic kapena data kwa components mosavuta.' }],
            syntaxNotes: '@Injectable({ providedIn: "root" }) class DataService {}',
            codeExample: `interface FeeRule {
  level: string;
  feeMwk: number;
}

class FeeService {
  getFee(level: string): number {
    const table: Record<string, number> = { Form1: 45000, Form4: 65000 };
    return table[level] || 40000;
  }
}

const service = new FeeService();
console.log("Form 4 Tuition MWK:", service.getFee("Form4"));`,
            lineByLine: [{ line: 'class FeeService', meaning: 'Service class yosunga logic yowerengera fees.' }],
            expectedOutput: `Form 4 Tuition MWK: 65000`,
            practicalDemo: { scenarioTitle: 'Service Separation', steps: ['Onani momwe service imagawanitsa logic ndi UI.'], code: `const rate = 1750; console.log("USD 10 in MWK:", 10 * rate);` },
            commonMistakes: ['Kuiwala kuika service mu providers kapena providedIn: "root".'],
            troubleshooting: [{ symptom: 'NullInjectorError', cause: 'Service sinaperekedwe mu DI tree.', fix: 'Ikani @Injectable({ providedIn: "root" }).' }],
            exercises: [{ prompt: 'Onjezerani Form2: 50000 mu FeeService.', solution: `// Onjezani Form2: 50000 mkati mwa table object.` }],
            quiz: [{ question: 'Angular imadalira chilankhulo chiti?', options: ['PHP', 'TypeScript', 'Ruby'], correctIndex: 1, explanation: 'Angular imalembedwa mu TypeScript.' }],
            assessment: { title: 'Angular Signal Flow', prompt: 'Fotokozani ntchito ya Angular Signals pa state updates.', passingCriteria: ['Explains fine-grained reactivity'] },
            furtherReading: ['Angular Official Docs: Essentials'],
            references: [{ label: 'Google Angular Documentation', url: 'https://angular.dev/', type: 'Technical Reference (CC BY 4.0)' }]
          })
        ]
      }
    ]
  }),

  // 8. NODE.JS
  createCourse({
    slug: 'nodejs',
    category: 'web-development',
    title: 'Node.js',
    chichewaTitle: 'Node.js: Backend JavaScript, Event Loop & File System',
    tagline: 'Kuyendetsa JavaScript pa seva popanga ma API othamanga ndi machitidwe a nthawi yeniyeni.',
    description: 'Phunzirani Node.js Event Loop, Modules, fs, http server, environment variables, ndi production security.',
    icon: 'bi-hdd-network',
    sandboxType: 'javascript',
    estimatedHours: 28,
    prerequisites: ['JavaScript'],
    objectives: ['Kumvetsa non-blocking I/O ndi Event Loop.', 'Kumanga backend helpers pogwiritsa ntchito modules.'],
    relatedCourses: ['expressjs', 'rest-apis', 'javascript', 'full-stack-web-development'],
    sourceIds: ['nodejs-docs', 'odin', 'freecodecamp'],
    capstoneProject: {
      title: 'CLI & HTTP Utility Server ya Malonda',
      scenario: 'Pangani Node.js server yotumiza JSON catalog ya katundu ndi logging.',
      requirements: ['HTTP status codes (200, 404)', 'Environment variable PORT'],
      deliverables: ['server.mjs']
    },
    modules: [
      {
        id: 'node-all',
        tier: 'Intermediate',
        title: 'Gawo 1–4: Event Loop, Modules, HTTP & Production Security',
        lessons: [
          createLesson({
            slug: 'node-event-loop',
            title: 'Node.js Non-Blocking I/O & Backend Architecture',
            level: 'Intermediate',
            duration: '24 min',
            sandboxType: 'javascript',
            introduction: 'Node.js imalola JavaScript kuyenda pa seva (osati mu browser mokha). Imagwiritsa ntchito Event Loop kuti itumikire makasitomala ambiri nthawi imodzi popanda kudikirira.',
            objectives: ['Kumvetsa Event Loop vs Blocking code.', 'Kumvetsa JSON API responses pa seva.'],
            prerequisites: ['JavaScript Functions & Promises'],
            explanationSections: [{ heading: 'Non-Blocking I/O', body: 'Pamene seva ikuwerenga database, Node.js siima koma imapitiliza kuthandiza ogwiritsa ntchito ena mpaka database itabweretsa zotsatira.' }],
            terminology: [{ term: 'Event Loop', english: 'Node.js Event Loop', chichewa: 'Njira yomwe Node.js imayendetsera ntchito zambiri za asynchronous popanda kutseka seva.' }],
            syntaxNotes: 'JSON.stringify({ status: "ok", data: [...] })',
            codeExample: `// Kuyerekeza Backend Route Handler mu Node.js
function handleRequest(path) {
  if (path === "/api/services") {
    return { status: 200, body: { currency: "MWK", items: ["Web App", "SEO", "Training"] } };
  }
  return { status: 404, body: { error: "Njira iyi sinapezeke" } };
}

console.log("GET /api/services ->", JSON.stringify(handleRequest("/api/services")));
console.log("GET /unknown ->", JSON.stringify(handleRequest("/unknown")));`,
            lineByLine: [{ line: 'if (path === "/api/services")', meaning: 'Imayang’ana URL path ndi kubweza HTTP 200 JSON payload.' }],
            expectedOutput: `GET /api/services -> {"status":200,"body":{"currency":"MWK","items":["Web App","SEO","Training"]}}
GET /unknown -> {"status":404,"body":{"error":"Njira iyi sinapezeke"}}`,
            practicalDemo: { scenarioTitle: 'Environment Variables Security', steps: ['Onani chifukwa chomwe API keys zimakhala mu process.env.'], code: `const PORT = 3000;\nconsole.log("Server listening on port", PORT);` },
            commonMistakes: ['Kugwiritsa ntchito fs.readFileSync() mkati mwa API route yotanganidwa.', 'Kuika ma API secrets mkati mwa Git repository.'],
            troubleshooting: [{ symptom: 'EADDRINUSE port 3000', cause: 'Seva ina ikugwiritsa ntchito port 3000.', fix: 'Imitsani process yoyamba kapena sinthani PORT.' }],
            exercises: [{ prompt: 'Onjezerani route ya "/api/health" yomwe imabweza { status: 200, ok: true }.', solution: `// Onjezani if (path === "/api/health") return { status: 200, body: { ok: true } };` }],
            quiz: [{ question: 'Chifukwa chiyani Node.js imagwira bwino ma real-time APIs?', options: ['Imagwiritsa ntchito blocking threads zokha', 'Non-blocking event-driven I/O', 'Imayenda mu CSS'], correctIndex: 1, explanation: 'Event-driven non-blocking I/O imasamalira ma connections ambiri mwachangu.' }],
            assessment: { title: 'Node Config Check', prompt: 'Fotokozani ntchito ya .env file ndi .gitignore.', passingCriteria: ['Prevents leaking credentials'] },
            furtherReading: ['Node.js Docs: The Event Loop'],
            references: [{ label: 'OpenJS Node.js Official API Docs', url: 'https://nodejs.org/docs/latest/api/', type: 'Technical Reference (MIT License)' }]
          })
        ]
      }
    ]
  }),

  // 9. EXPRESS.JS
  createCourse({
    slug: 'expressjs',
    category: 'web-development',
    title: 'Express.js',
    chichewaTitle: 'Express.js: Routing, Middleware & API Engineering',
    tagline: 'Framework ya Node.js yopangira backend APIs mwachangu komanso mwadongosolo.',
    description: 'Phunzirani Express routing, middleware pipeline, input validation, error handling, ndi CORS.',
    icon: 'bi-diagram-3',
    sandboxType: 'javascript',
    estimatedHours: 24,
    prerequisites: ['Node.js Basics'],
    objectives: ['Kumvetsa req, res, ndi next() middleware.', 'Kulemba centralized error handlers ndi input validation.'],
    relatedCourses: ['nodejs', 'rest-apis', 'full-stack-web-development'],
    sourceIds: ['express-docs', 'nodejs-docs'],
    capstoneProject: {
      title: 'Backend API ya Registration & Invoices ku Express',
      scenario: 'Pangani REST backend yokhala ndi CRUD routes, middleware logger, ndi validation.',
      requirements: ['express.json()', 'Validation middleware', 'Error handler returning 400/404/500'],
      deliverables: ['app.js', 'routes/invoices.js']
    },
    modules: [
      {
        id: 'express-all',
        tier: 'Intermediate',
        title: 'Gawo 1–4: Routing, Middleware Pipeline & Error Handling',
        lessons: [
          createLesson({
            slug: 'express-middleware',
            title: 'Express Middleware Pipeline (req, res, next)',
            level: 'Intermediate',
            duration: '24 min',
            sandboxType: 'javascript',
            introduction: 'Middleware ndi function iliyonse yomwe imakhala pakati pa pempho (Request) ndi yankho (Response)—monga kufufuza auth token, kulemba logs, kapena kutsimikizira deta.',
            objectives: ['Kumvetsa momwe next() imagwirira ntchito.', 'Kumanga validation middleware.'],
            prerequisites: ['Node.js'],
            explanationSections: [{ heading: 'Middleware Chain', body: 'Ngati middleware ipeza vuto (monga palibe dzina mu fomu), imabweza 400 Bad Request nthawi yomweyo osapitilira ku database.' }],
            terminology: [{ term: 'Middleware', english: 'Express Middleware', chichewa: 'Function yoyendera pakati pa Request ndi Response yokhala ndi (req, res, next).' }],
            syntaxNotes: 'app.use((req, res, next) => { next(); });',
            codeExample: `// Chitsanzo cha Validation Middleware Flow
function validateOrder(req) {
  if (!req.body || !req.body.item || req.body.amount <= 0) {
    return { status: 400, error: "Chonde perekani dzina la katundu ndi mtengo weniweni." };
  }
  return { status: 201, message: "Oda ya " + req.body.item + " yalandiridwa!" };
}

console.log(validateOrder({ body: { item: "", amount: 0 } }));
console.log(validateOrder({ body: { item: "Laptop Battery", amount: 55000 } }));`,
            lineByLine: [{ line: 'if (!req.body.item || req.body.amount <= 0)', meaning: 'Validation check yoletsa deta yolakwika kulowa mu database.' }],
            expectedOutput: `{ status: 400, error: "Chonde perekani dzina la katundu ndi mtengo weniweni." }
{ status: 201, message: "Oda ya Laptop Battery yalandiridwa!" }`,
            practicalDemo: { scenarioTitle: 'Auth Guard Middleware', steps: ['Yang’anani ngati Bearer token ilipo.'], code: `const hasToken = (header) => Boolean(header && header.startsWith("Bearer "));\nconsole.log("Valid token?", hasToken("Bearer abc123"));` },
            commonMistakes: ['Kuiwala kuitana next() kapena res.send(), zomwe zimapangitsa browser kungodikira mpaka nthawi ithere.'],
            troubleshooting: [{ symptom: 'req.body is undefined', cause: 'express.json() middleware siinaikidwe.', fix: 'Ikani app.use(express.json()); pamwamba pa routes.' }],
            exercises: [{ prompt: 'Wonjezerani check yoletsa amount > 10000000 mu validateOrder.', solution: `// Check amount <= 10000000` }],
            quiz: [{ question: 'Kodi express.json() imachita chiyani?', options: ['Imasindikiza HTML', 'Imasintha JSON body kukhala req.body object', 'Imapanga SQL table'], correctIndex: 1, explanation: 'express.json() imaparse incoming JSON payloads.' }],
            assessment: { title: 'Middleware Architecture', prompt: 'Fotokozani ndondomeko ya 4-parameter Express error middleware.', passingCriteria: ['(err, req, res, next)'] },
            furtherReading: ['Express.js: Writing Middleware'],
            references: [{ label: 'Express.js Guide: Using Middleware', url: 'https://expressjs.com/en/guide/using-middleware.html', type: 'Technical Reference (CC BY-SA 3.0)' }]
          })
        ]
      }
    ]
  }),

  // 10. REST APIs
  createCourse({
    slug: 'rest-apis',
    category: 'web-development',
    title: 'REST APIs',
    chichewaTitle: 'REST APIs: HTTP Methods, Status Codes & Contracts',
    tagline: 'Kupanga ndi kugwiritsa ntchito ma API omveka pakati pa Frontend, Mobile Apps, ndi Databases.',
    description: 'Phunzirani GET/POST/PUT/DELETE, HTTP status codes (200, 201, 400, 401, 404, 500), pagination, ndi API security.',
    icon: 'bi-arrow-left-right',
    sandboxType: 'javascript',
    estimatedHours: 22,
    prerequisites: ['JavaScript & HTTP Basics'],
    objectives: ['Kusiyanitsa GET, POST, PUT/PATCH, ndi DELETE.', 'Kugwiritsa ntchito HTTP status codes moyenera.'],
    relatedCourses: ['expressjs', 'nodejs', 'internet-technologies'],
    sourceIds: ['mdn', 'freecodecamp'],
    capstoneProject: {
      title: 'OpenAPI Contract ya Agricultural Market Prices Malawi',
      scenario: 'Konzekerani REST endpoints za /api/v1/crops ndi filtering, sorting, ndi pagination.',
      requirements: ['Clean noun URIs', 'Proper HTTP codes', 'Paginated JSON metadata'],
      deliverables: ['api-spec.json']
    },
    modules: [
      {
        id: 'rest-all',
        tier: 'Intermediate',
        title: 'Gawo 1–4: Resources, HTTP Verbs, Status Codes & Security',
        lessons: [
          createLesson({
            slug: 'http-methods-status-codes',
            title: 'REST HTTP Verbs (GET, POST, PATCH, DELETE) & Status Codes',
            level: 'Intermediate',
            duration: '22 min',
            sandboxType: 'javascript',
            introduction: 'REST (Representational State Transfer) ndi ndondomeko yolankhulirana pa web pogwiritsa ntchito HTTP URLs (resources) ndi methods zomveka.',
            objectives: ['Kugwiritsa ntchito GET powerenga, POST kupanga, PATCH kusintha, ndi DELETE kuchotsa.', 'Kumvetsa 2xx, 4xx, ndi 5xx codes.'],
            prerequisites: ['JavaScript'],
            explanationSections: [{ heading: 'Status Codes Zofunika Kwambiri', body: '200 OK (Zayenda bwino), 201 Created (Chinthu chatsopano chapangidwa), 400 Bad Request (Deta yolakwika), 401 Unauthorized (Simunalowe), 404 Not Found (Sichinapezeke), 500 Server Error.' }],
            terminology: [{ term: 'Idempotency', english: 'Idempotent Method', chichewa: 'Kuyitana GET kapena DELETE mobwerezabwereza sikuyenera kusintha state mopanda malire.' }],
            syntaxNotes: 'GET /api/students | POST /api/students | DELETE /api/students/42',
            codeExample: `const statusMeanings = {
  200: "OK - Zotsatira zapezeka",
  201: "Created - Chinthu chatsopano chasungidwa",
  400: "Bad Request - Deta yotumizidwa ili ndi vuto",
  401: "Unauthorized - Login kapena token ikufunika",
  404: "Not Found - Tsamba kapena record palibe"
};

[200, 201, 404].forEach((code) => console.log(code + " -> " + statusMeanings[code]));`,
            lineByLine: [{ line: '201: "Created..."', meaning: 'Status code yoyenera pambuyo pa POST yopanga record yatsopano.' }],
            expectedOutput: `200 -> OK - Zotsatira zapezeka
201 -> Created - Chinthu chatsopano chasungidwa
404 -> Not Found - Tsamba kapena record palibe`,
            practicalDemo: { scenarioTitle: 'Pagination Helper', steps: ['Werengerani offset kuchokera pa page ndi limit.'], code: `const page = 2, limit = 10;\nconsole.log("SQL OFFSET:", (page - 1) * limit);` },
            commonMistakes: ['Kubweza 200 OK pamene pali error mu JSON m’malo mwa 400 kapena 500.'],
            troubleshooting: [{ symptom: 'CORS Error mu Browser', cause: 'Seva sinapereke Access-Control-Allow-Origin.', fix: 'Konza CORS headers pa Express backend.' }],
            exercises: [{ prompt: 'Sankhani HTTP method yoyenera: Kuchotsa wophunzira #12.', solution: `console.log("DELETE /api/students/12");` }],
            quiz: [{ question: 'Ndi HTTP status code iti yomwe imatanthauza kuti chinthu chatsopano chapangidwa bwino?', options: ['200', '201', '404'], correctIndex: 1, explanation: '201 Created imasonyeza kuti POST yakwaniritsidwa ndi record yatsopano.' }],
            assessment: { title: 'REST URI Review', prompt: 'Konza /getAllUsers kukhala RESTful URI.', passingCriteria: ['GET /api/users'] },
            furtherReading: ['MDN: HTTP Response Status Codes'],
            references: [{ label: 'MDN Web Docs: HTTP Status Codes', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status', type: 'Technical Reference' }]
          })
        ]
      }
    ]
  }),

  // 11. FULL-STACK WEB DEVELOPMENT
  createCourse({
    slug: 'full-stack-web-development',
    category: 'web-development',
    title: 'Full-Stack Web Development',
    chichewaTitle: 'Full-Stack: Frontend + API + Database + Deployment',
    tagline: 'Kuphatikiza React/HTML, Express APIs, SQL Database, Authentication, ndi Hosting.',
    description: 'Phunzirani momwe React frontend imalumikizana ndi Express API ndi PostgreSQL/MySQL mpaka deployment yotetezedwa.',
    icon: 'bi-stack',
    sandboxType: 'javascript',
    estimatedHours: 40,
    prerequisites: ['React, Node.js & SQL'],
    objectives: ['Kumanga end-to-end data flow.', 'Kugwiritsa ntchito authentication, RBAC, ndi deployment checklists.'],
    relatedCourses: ['react', 'expressjs', 'postgresql', 'cybersecurity'],
    sourceIds: ['odin', 'freecodecamp', 'owasp'],
    capstoneProject: {
      title: 'Full-Stack School & Inventory Management System ya Malawi',
      scenario: 'Mangani architecture yokwanira yokhala ndi login, role checks (Admin/Teacher), SQL tables, ndi UI.',
      requirements: ['Frontend + REST API + Relational Schema', 'Password hashing & input sanitization', 'Production hosting checklist'],
      deliverables: ['Architecture spec', 'API & Schema bundle']
    },
    modules: [
      {
        id: 'fs-all',
        tier: 'Professional',
        title: 'Gawo 1–4: System Architecture, Auth & Production Deployment',
        lessons: [
          createLesson({
            slug: 'full-stack-architecture',
            title: 'End-to-End Architecture: Client, Server & Database',
            level: 'Professional',
            duration: '30 min',
            sandboxType: 'javascript',
            introduction: 'Full-stack engineer amamvetsa njira yonse yomwe data imayendera kuchokera pamene wogwiritsa ntchito adina batani mu React mpaka pamene SQL database isunga ndikubweza zotsatira motetezeka.',
            objectives: ['Kumvetsa separation of concerns.', 'Kugwiritsa ntchito server-side authorization ndi parameterized queries.'],
            prerequisites: ['React, Express & SQL'],
            explanationSections: [{ heading: 'Security First Architecture', body: 'Musamadalire frontend validation yokha. Nthawi zonse tsimikizirani auth tokens, user roles, ndi inputs pa backend server musanasinthe database.' }],
            terminology: [{ term: 'RBAC', english: 'Role-Based Access Control', chichewa: 'Kutsimikizira zomwe munthu angathe kuchita kutengera udindo wake (Admin vs Student).' }],
            syntaxNotes: 'Client UI -> HTTPS JSON -> Auth/Validation Middleware -> Parameterized SQL',
            codeExample: `function authorizeAction(user, action) {
  const permissions = {
    admin: ["read", "create", "delete"],
    student: ["read"]
  };
  const allowed = (permissions[user.role] || []).includes(action);
  return allowed ? "200 OK: Choletsedwa palibe" : "403 Forbidden: Mulibe chilolezo";
}

console.log(authorizeAction({ role: "student" }, "delete"));
console.log(authorizeAction({ role: "admin" }, "delete"));`,
            lineByLine: [{ line: 'permissions[user.role]', meaning: 'RBAC lookup yoletsa wophunzira kuchotsa deta ya sukulu.' }],
            expectedOutput: `403 Forbidden: Mulibe chilolezo
200 OK: Choletsedwa palibe`,
            practicalDemo: { scenarioTitle: 'Production Launch Checklist', steps: ['HTTPS enabled, .env secrets hidden, error boundaries active.'], code: `const checklist = ["HTTPS", "Parameterized SQL", "Rate Limiting"];\nconsole.log("Ready:", checklist.join(" | "));` },
            commonMistakes: ['Kusunga API secret keys mu Vite client code (VITE_*).'],
            troubleshooting: [{ symptom: 'Data ikuwoneka kwa aliyense', cause: 'Palibe auth check pa backend route.', fix: 'Ikani requireAuth middleware pa private endpoints.' }],
            exercises: [{ prompt: 'Onjezerani role ya "teacher" yokhala ndi ["read", "create"] mu RBAC.', solution: `// teacher: ["read", "create"]` }],
            quiz: [{ question: 'Chitetezo cha RBAC ndi input validation chiyenera kuchitika kuti?', options: ['Mu CSS yokha', 'Pa Server/Backend (kuonjezera pa UX checks za pa frontend)', 'Mu HTML comments'], correctIndex: 1, explanation: 'Frontend checks zimathandiza UX, koma backend authorization ndi yokhayo yoteteza.' }],
            assessment: { title: 'Full-Stack Security Audit', prompt: 'Fotokozani 3 critical security controls pa full-stack app.', passingCriteria: ['Auth check, parameterized SQL, no client secrets'] },
            furtherReading: ['OWASP Top Ten Web Application Security Risks'],
            references: [{ label: 'OWASP Foundation Top 10', url: 'https://owasp.org/', type: 'Technical Reference (CC BY-SA 4.0)' }]
          })
        ]
      }
    ]
  })
]
