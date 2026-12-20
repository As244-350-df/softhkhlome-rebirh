import { createLesson } from './curriculumSchema.js'
import {
  HTML_DIALOG_INTERACTIVE,
  HTML_ACCESSIBILITY_LANDMARKS,
  CSS_FLEXBOX_DEEP_DIVE,
  CSS_GRADIENTS_TRANSFORMS_MOTION,
  RWD_LAYOUT_PATTERNS,
  RWD_CONTAINER_QUERIES_PRINT,
  BS_NAVBAR_OFFCANVAS_ACCORDION,
  BS_GRID_NESTING_RATIO
} from './refWebFrontendLessons.js'

const L = createLesson

// ==================== HTML5 EXTRA LESSONS ====================
const HTML_TEXT_LINKS_IMAGES_TABLES = L({
  slug: 'html-elements-links-images-tables',
  title: 'HTML5 Elements, Attributes, Headings, Links, Lists, Images & Semantic Tables',
  titleEn: 'HTML5 Elements, Attributes, Headings, Links, Lists, Images & Semantic Tables',
  level: 'Beginner',
  duration: '28 min',
  sandboxType: 'html',
  introduction: 'Phunzirani maziko enieni a HTML5 kuchokera ku W3Schools & MDN: ma tags, attributes (`href`, `src`, `alt`, `target`), Headings `<h1>`-`<h6>`, Links, Lists (`<ul>`, `<ol>`, `<dl>`), ndi Tables (`<thead>`, `<tbody>`, `<th>`, `scope`).',
  introEn: 'Master HTML5 core building blocks: elements vs attributes, heading hierarchy (`h1`-`h6`), absolute vs relative links, ordered/unordered/description lists, accessible images (`alt`), and structured data tables (`thead`, `tbody`, `th scope`).',
  objectives: ['Kulemba HTML yokhala ndi hierarchy yoyera (`<h1>` mpaka `<h3>`).', 'Kupanga Tables ndi Links zogwira ntchito bwino ndi screen readers.'],
  objectivesEn: ['Structure readable heading hierarchies without skipping levels.', 'Build semantic tables with `thead`, `tbody`, and `th scope="col"`.'],
  prerequisites: ['Basic Computer Literacy'],
  explanationSections: [{ heading: 'Headings, Links, Images & Tables Best Practices', headingEn: 'Semantic Markup Beyond Visual Styling', body: 'Musasankhe `<h1>` kapena `<h3>` chifukwa cha kukula kwa mawu — sankhani malinga ndi dongosolo la mutu! Ikani `alt="..."` pa chithunzi chilichonse (ngati ndi chokongoletsera chokha, ikani `alt=""`). Gwiritsani ntchito `<thead>` ndi `<th scope="col">` pa data tables.', bodyEn: 'Never pick heading levels for font size—use CSS for sizing and keep HTML headings sequential (`h1` -> `h2` -> `h3`). Always provide descriptive `alt` text for meaningful images and `<th scope="col">` in table headers.' }],
  terminology: [{ term: 'Attribute', english: 'HTML Attribute', chichewa: 'Zolemba zowonjezera mkati mwa opening tag monga `href="..."` kapena `alt="..."`.' }],
  syntaxNotes: '<a href="..." target="_blank" rel="noopener noreferrer"> | <img src="..." alt="..." width="300" height="200">',
  syntaxNotesEn: 'Always include `rel="noopener noreferrer"` when using `target="_blank"`.',
  codeExample: `<article style="font-family:sans-serif;max-width:520px;line-height:1.5;">
  <h1 style="color:#0d6efd;margin-bottom:4px;">Malawi Produce Price Board</h1>
  <p style="color:#475569;margin-top:0;">Zokolola za sabata ino kuchokera ku Lilongwe ndi Kasungu:</p>
  <ul style="padding-left:20px;">
    <li><strong>Chimanga</strong> (Maize 50kg)</li>
    <li><strong>Soya</strong> (Grade A Soya Beans)</li>
  </ul>
  <table style="width:100%;border-collapse:collapse;margin-top:10px;">
    <thead>
      <tr style="background:#091e47;color:#fff;">
        <th scope="col" style="padding:8px;text-align:left;">Mbeu</th>
        <th scope="col" style="padding:8px;text-align:right;">Mtengo (MWK)</th>
      </tr>
    </thead>
    <tbody>
      <tr style="border-bottom:1px solid #cbd5e1;">
        <td style="padding:8px;">Chimanga (50kg)</td>
        <td style="padding:8px;text-align:right;">45,000</td>
      </tr>
      <tr>
        <td style="padding:8px;">Soya (50kg)</td>
        <td style="padding:8px;text-align:right;">68,500</td>
      </tr>
    </tbody>
  </table>
</article>`,
  lineByLine: [{ line: '<th scope="col">', meaning: 'Imauza screen reader kuti mutuwu ukuyimira column yonse.', meaningEn: 'Associates the table header cell with all data cells below it.' }],
  expectedOutput: 'Structured produce list and accessible table with navy header and aligned MWK prices.',
  practicalDemo: { scenarioTitle: 'Safe External Link', scenarioTitleEn: 'Opening External Links Safely', steps: ['Onani `rel="noopener noreferrer"` ndi `alt` pa image placeholder.'], stepsEn: ['Verify secure external link attributes.'], code: `<p style="font-family:sans-serif;">Werengani zambiri pa <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer" style="color:#0d6efd;font-weight:700;">MDN Web Docs</a>.</p>` },
  commonMistakes: ['Kugwiritsa ntchito `<table>` popanga layout ya web page m’malo mwa CSS Grid kapena Flexbox.'],
  commonMistakesEn: ['Using `<table>` for visual page layout instead of CSS Grid/Flexbox.'],
  troubleshooting: [{ symptom: 'Tab-key users cannot tell table column names', cause: 'Used `<td>` inside header row instead of `<th scope="col">`.', fix: 'Wrap header cells in `<thead>` with `<th scope="col">`.' }],
  exercises: [{ prompt: 'Onjezerani mzere wachitatu wa `"Mtedza (50kg)"` wokhala ndi mtengo `72,000`.', solution: `<tr><td style="padding:8px;">Mtedza (50kg)</td><td style="padding:8px;text-align:right;">72,000</td></tr>` }],
  quiz: [{ question: 'Attribute iti ya `<img />` yomwe ndi yofunika kwambiri kwa anthu osawona komanso ngati chithunzi chikulephera kutseguka?', options: ['title', 'alt', 'align'], correctIndex: 1, explanation: '`alt` supplies fallback descriptive text for screen readers and broken images.' }],
  assessment: { title: 'Semantic HTML Check', prompt: 'Fotokozani chifukwa chomwe `target="_blank"` imafunikira `rel="noopener noreferrer"`.', passingCriteria: ['Prevents tabnabbing via window.opener'] },
  furtherReading: ['W3Schools HTML Tables & Lists', 'MDN HTML Basics'],
  references: [{ label: 'MDN HTML Elements Reference', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element', type: 'Technical Reference' }]
})

const HTML_MEDIA_GRAPHICS = L({
  slug: 'html-multimedia-svg-canvas-iframes',
  title: 'HTML5 Multimedia, Inline SVG, HTML Canvas & Sandboxed Iframes',
  titleEn: 'HTML5 Multimedia, Inline SVG, HTML Canvas & Sandboxed Iframes',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'html',
  introduction: 'Phunzirani kuwonetsa zithunzi za vector pogwiritsa ntchito `<svg>`, kujambula mwachindunji ndi `<canvas>`, `<video>`/`<audio>` controls, ndi kuteteza ma `<iframe>` ndi `sandbox`.',
  introEn: 'Master crisp resolution-independent `<svg>` graphics, `<canvas>` 2D drawing via JavaScript, native `<video>`/`<audio>` media tags with captions, and secure `<iframe>` embedding.',
  objectives: ['Kujambula crisp logos ndi icons pogwiritsa ntchito `<svg>`.', 'Kuteteza third-party embeds ndi `<iframe sandbox loading="lazy">`.'],
  objectivesEn: ['Draw resolution-independent UI vectors with `<svg>`.', 'Harden embedded frames using `sandbox` and `loading="lazy"`.'],
  prerequisites: ['HTML5 Elements & Attributes'],
  explanationSections: [{ heading: 'SVG Vectors vs Canvas Pixels', headingEn: 'When to Choose SVG vs Canvas', body: '`<svg>` ndi vector XML: mawonekedwe ake amakhala akuthwa pa screen iliyonse (logos, ma icons, ma charts) ndipo mungathe kuwasintha ndi CSS. `<canvas>` ndi bitmap raster yothandiza pa 60fps games ndi photo filters.', bodyEn: 'Use `<svg>` for sharp UI icons, logos, and interactive charts (DOM-accessible and CSS-styleable). Use `<canvas>` for pixel-level 2D games, image filters, and particle simulations.' }],
  terminology: [{ term: 'SVG', english: 'Scalable Vector Graphics', chichewa: 'Zithunzi zopangidwa ndi math vectors zomwe sizitaya ukali zikakulitsidwa.' }],
  syntaxNotes: '<svg viewBox="0 0 120 40">...</svg> | <iframe sandbox="allow-scripts" loading="lazy">',
  syntaxNotesEn: 'Always set explicit `viewBox` on inline SVGs so they scale cleanly at any DPI.',
  codeExample: `<div style="font-family:sans-serif;padding:12px;border:1px solid #cbd5e1;border-radius:10px;">
  <h3 style="margin-top:0;color:#091e47;">Scalable Vector Graphic (SVG) + Canvas Preview</h3>
  <svg width="220" height="70" viewBox="0 0 220 70" role="img" aria-label="Softkhlome Shield Badge">
    <rect x="2" y="2" width="216" height="66" rx="12" fill="#091e47" stroke="#0d6efd" stroke-width="3"/>
    <circle cx="36" cy="35" r="18" fill="#ff6b00"/>
    <text x="68" y="41" fill="#ffffff" font-size="16" font-weight="bold">SVG 100% Crisp</text>
  </svg>
  <canvas id="c" width="220" height="40" style="display:block;margin-top:8px;border:1px solid #94a3b8;border-radius:6px;"></canvas>
  <script>
    const ctx = document.getElementById("c").getContext("2d");
    ctx.fillStyle = "#0d6efd";
    ctx.fillRect(6, 8, 120, 24);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText("Canvas 2D Frame", 14, 24);
  </script>
</div>`,
  lineByLine: [{ line: 'viewBox="0 0 220 70"', meaning: 'Ikufotokoza coordinate grid ya SVG kuti ikhale yosathyoka ikakulitsidwa.', meaningEn: 'Defines the internal coordinate space so the SVG scales proportionally.' }],
  expectedOutput: 'Crisp navy/orange SVG badge alongside rendered 2D Canvas graphic.',
  practicalDemo: { scenarioTitle: 'Accessible SVG Icon Pattern', scenarioTitleEn: 'Screen-Reader Safe Inline SVG', steps: ['Ikani `aria-hidden="true"` ngati SVG ndi decorative, kapena `role="img"` + `aria-label`.'], stepsEn: ['Provide `aria-label` on informative SVGs or `aria-hidden="true"` on decorative ones.'], code: `<svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="Verified Badge"><circle cx="32" cy="32" r="28" fill="#10b981"/><path d="M20 33 L28 41 L45 24" stroke="#fff" stroke-width="5" fill="none"/></svg>` },
  commonMistakes: ['Kuyika `<video autoplay>` popanda `muted` — browsers zimaletsa autoplay yomwe ili ndi phokoso.'],
  commonMistakesEn: ['Adding `<video autoplay>` without `muted` (blocked by Chrome/Safari autoplay policies).'],
  troubleshooting: [{ symptom: 'SVG appears clipped at the edges', cause: 'Missing or mismatched `viewBox` coordinates.', fix: 'Match `viewBox="0 0 W H"` to shape coordinates inside.' }],
  exercises: [{ prompt: 'Sinthani mtundu wa circle mu SVG kukhala `#10b981`.', solution: `<circle cx="36" cy="35" r="18" fill="#10b981"/>` }],
  quiz: [{ question: 'Chida chiti chimasunga ukali wake ngakhale mutachikulitsa 10x pa 4K monitor?', options: ['JPEG', 'SVG Vector', 'Fixed Canvas PNG'], correctIndex: 1, explanation: 'SVGs render mathematical curves and shapes cleanly at any zoom factor.' }],
  assessment: { title: 'Media Audit', prompt: 'Fotokozani kusiyana kwa `<svg>` ndi `<canvas>`.', passingCriteria: ['Retained vector DOM vs immediate bitmap pixel buffer'] },
  furtherReading: ['MDN SVG & Canvas Tutorials'],
  references: [{ label: 'MDN SVG Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/SVG', type: 'Technical Reference' }]
})

const HTML_SEO_META_WEBAPIS = L({
  slug: 'html-head-seo-open-graph-forms-validation',
  title: 'HTML `<head>`, SEO Meta Tags, Open Graph, Constraint Validation & Web Storage',
  titleEn: 'HTML `<head>`, SEO Meta Tags, Open Graph, Constraint Validation & Web Storage',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'html',
  introduction: 'Phunzirani zomwe Google ikuyang’ana mu `<head>`: `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph `og:*`, Schema.org JSON-LD, ndi HTML5 native form validation (`required`, `pattern`, `minlength`, `type="email"`).',
  introEn: 'Master technical SEO inside `<head>` (`title`, `meta description`, `canonical`, Open Graph, Schema.org JSON-LD) and declarative HTML5 constraint validation (`required`, `minlength`, `pattern`, `inputmode`) with zero JavaScript.',
  objectives: ['Kulemba `<head>` metadata yokonzekera Google Search & WhatsApp previews.', 'Kugwiritsa ntchito `inputmode="numeric"` ndi `pattern` pa mafoni a ku Malawi.'],
  objectivesEn: ['Write complete SEO, canonical, and Open Graph head metadata.', 'Configure native mobile-friendly constraint validation attributes.'],
  prerequisites: ['HTML Forms & Semantic Landmarks'],
  explanationSections: [{ heading: 'Mobile-First Form Validation & Canonical URLs', headingEn: 'Technical SEO Head Tags & Constraint Validation', body: 'Nthawi zonse ikani `<link rel="canonical" href="...">` kuti Google isasokonezedwe ndi URLs zofanana. Pa fomu ya nambala ya foni, ikani `inputmode="tel"` kapena `inputmode="numeric"` kuti keyboard ya manambala itseguke yokha pa Android/iOS.', bodyEn: 'Include `<link rel="canonical">` to consolidate search indexing signals. Combine HTML5 attributes (`required`, `pattern`, `min`, `max`, `inputmode`) for instant client feedback—while always re-validating on the backend.' }],
  terminology: [{ term: 'Canonical URL', english: 'Link Rel Canonical', chichewa: 'Tag ya mu `<head>` yomwe imauza Google URL yoyenera kuika mu search index.' }],
  syntaxNotes: '<meta name="description" content="..."> | <input type="tel" pattern="0[89][0-9]{8}" required>',
  syntaxNotesEn: 'Pair `type="tel"` or `inputmode="numeric"` with `pattern` for clean Malawi phone validation.',
  codeExample: `<form onsubmit="event.preventDefault();document.getElementById('msg').textContent='Malawi Number Validated!';" style="font-family:sans-serif;max-width:400px;padding:14px;border:1px solid #cbd5e1;border-radius:10px;">
  <label for="mw-phone" style="display:block;font-weight:700;margin-bottom:6px;">Nambala ya Foni (e.g. 0999123456):</label>
  <input id="mw-phone" type="tel" inputmode="numeric" pattern="0[89][0-9]{8}" placeholder="0999123456" required style="width:100%;padding:8px;border:1px solid #94a3b8;border-radius:6px;box-sizing:border-box;" />
  <button type="submit" style="margin-top:10px;background:#0d6efd;color:#fff;border:none;padding:8px 16px;border-radius:6px;font-weight:700;cursor:pointer;">Verify Phone</button>
  <p id="msg" style="color:#10b981;font-weight:700;margin-bottom:0;"></p>
</form>`,
  lineByLine: [{ line: 'pattern="0[89][0-9]{8}"', meaning: 'Imavomereza manambala 10 a ku Malawi oyambira ndi 08 kapena 09.', meaningEn: 'Enforces 10-digit Malawian mobile numbers starting with 08 or 09 natively.' }],
  expectedOutput: 'Browser-enforced phone input blocking invalid submissions automatically before JS runs.',
  practicalDemo: { scenarioTitle: 'Open Graph Card Markup Preview', scenarioTitleEn: 'Essential Social & Search Meta Tags', steps: ['Onani mndandanda wa SEO meta tags zofunika pa tsamba lililonse.'], stepsEn: ['Inspect clean metadata fields for Google Search and link shares.'], code: `<pre style="background:#0f172a;color:#f8fafc;padding:12px;border-radius:8px;font-size:12px;">&lt;title&gt;Softkhlome Academy — Courses&lt;/title&gt;\n&lt;meta name="description" content="Learn Tech in Chichewa & English."&gt;\n&lt;link rel="canonical" href="https://softkhlome.vercel.app/learn"&gt;</pre>` },
  commonMistakes: ['Kuyiwala `<meta name="viewport" content="width=device-width, initial-scale=1.0">` zomwe zimapangitsa mobile phones kuonetsa tsamba ngati desktop yochepetsedwa.'],
  commonMistakesEn: ['Omitting `meta viewport`, forcing smartphones to render zoomed-out desktop widths.'],
  troubleshooting: [{ symptom: 'Same page indexed under 3 duplicate URLs on Google', cause: 'Missing canonical link tag.', fix: 'Add `<link rel="canonical" href="https://yourdomain.com/exact-path">`.' }],
  exercises: [{ prompt: 'Onjezerani `minlength="3"` pa `<input>` ya dzina la wophunzira.', solution: `<input type="text" minlength="3" required />` }],
  quiz: [{ question: 'Tag iti ya HTML yomwe imathandiza kupewa duplicate-page SEO penalties pa Google?', options: ['<meta charset>', '<link rel="canonical">', '<style scoped>'], correctIndex: 1, explanation: '`rel="canonical"` explicitly signals the authoritative URL to search engines.' }],
  assessment: { title: 'SEO Head Verification', prompt: 'Lembani meta tags zitatu zofunika kwambiri pa landing page iliyonse.', passingCriteria: ['title, meta description, canonical/viewport'] },
  furtherReading: ['Google Search Central SEO Starter Guide'],
  references: [{ label: 'MDN Document Metadata', url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/The_head_metadata_in_HTML', type: 'Technical Reference' }]
})

// ==================== CSS3 EXTRA LESSONS ====================
const CSS_SELECTORS_BOX_TYPOGRAPHY = L({
  slug: 'css-selectors-colors-typography-box-model',
  title: 'CSS Selectors, Cascade, Specificity, Colors, Typography & Box Model',
  titleEn: 'CSS Selectors, Cascade, Specificity, Colors, Typography & Box Model',
  level: 'Beginner',
  duration: '26 min',
  sandboxType: 'css',
  introduction: 'Phunzirani momwe CSS imasankhira ma elements (Class `.card`, ID `#hero`, Pseudo-classes `:hover`/`:focus-visible`), `box-sizing: border-box`, margin collapse, ndi typography yowerengeka.',
  introEn: 'Master CSS fundamentals cleanly: selector specificity calculation, color systems (`hex`, `hsl`, `oklch`), readable typography (`line-height`, `rem`), and the Box Model (`box-sizing: border-box`, margin/padding/border).',
  objectives: ['Kumvetsa specificity (`ID > Class > Element`).', 'Kugwiritsa ntchito `box-sizing: border-box` kupewa layout math bugs.'],
  objectivesEn: ['Calculate selector specificity and avoid `!important` hacks.', 'Standardize layouts with `box-sizing: border-box` and `rem` spacing.'],
  prerequisites: ['HTML5 Basics'],
  explanationSections: [{ heading: 'Box-Sizing Border-Box & Focus-Visible', headingEn: 'The Box Model & Keyboard Accessibility', body: 'Popanda `box-sizing: border-box`, `width: 100%` + `padding: 20px` imatuluka kunja kwa screen (horizontal overflow!). Komanso gwiritsani ntchito `:focus-visible` m’malo mochotsa outline pa keyboard navigation.', bodyEn: 'Apply `*, *::before, *::after { box-sizing: border-box; }` so padding and borders stay inside declared widths. Never suppress focus outlines without replacing them with crisp `:focus-visible` rings.' }],
  terminology: [{ term: 'Specificity', english: 'CSS Specificity Weight', chichewa: 'Mlingo wamphamvu womwe umatsimikizira lamulo liti la CSS lomwe lipambane.' }],
  syntaxNotes: '*, *::before, *::after { box-sizing: border-box; }',
  syntaxNotesEn: 'Keep selectors flat (single class `.card-title`) to keep specificity low and maintainable.',
  codeExample: `* { box-sizing: border-box; }
.card {
  max-width: 420px;
  padding: 20px;
  border: 2px solid #0d6efd;
  border-radius: 12px;
  background: #f8fafc;
  font-family: system-ui, sans-serif;
}
.title { color: #091e47; margin: 0 0 8px; font-size: 1.25rem; line-height: 1.3; }
.cta {
  display: inline-block;
  padding: 10px 16px;
  background: #0d6efd;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: 700;
}
.cta:focus-visible { outline: 3px solid #ff6b00; outline-offset: 2px; }`,
  lineByLine: [{ line: '* { box-sizing: border-box; }', meaning: 'Padding ndi border zimawerengedwa mkati mwa kukula kwa element.', meaningEn: 'Includes padding and borders inside declared width/height.' }],
  expectedOutput: 'Clean bordered card with crisp typography and visible keyboard focus ring.',
  practicalDemo: { scenarioTitle: 'Accessible Focus Ring', scenarioTitleEn: 'Keyboard Focus Visibility', steps: ['Yesani `:hover` ndi `:focus-visible` pa button.'], stepsEn: ['Inspect crisp button styling and focus states.'], code: `.cta { padding: 12px 20px; background: #091e47; color: #fff; border-radius: 8px; border: 2px solid #ff6b00; }` },
  commonMistakes: ['Kulemba `outline: none;` pa buttons ndi inputs — anthu ogwiritsa ntchito keyboard sadziwa pomwe ali!'],
  commonMistakesEn: ['Setting `outline: none` globally, breaking keyboard Tab accessibility.'],
  troubleshooting: [{ symptom: 'Two side-by-side 50% width boxes wrap onto 2 rows', cause: 'Missing `box-sizing: border-box` so padding/borders exceed 100%.', fix: 'Add `box-sizing: border-box;` globally.' }],
  exercises: [{ prompt: 'Sinthani border radius kukhala `16px` ndi background kukhala `#ffffff`.', solution: `.card { border-radius: 16px; background: #ffffff; }` }],
  quiz: [{ question: 'Selector iti ili ndi specificity yayikulu kwambiri?', options: ['.btn-primary', '#submit-btn', 'button'], correctIndex: 1, explanation: 'ID selectors (`#id`) outweigh class (`.class`) and element selectors.' }],
  assessment: { title: 'Box Model Audit', prompt: 'Fotokozani kusiyana kwa `padding` ndi `margin`.', passingCriteria: ['Inner breathing room vs outer element spacing'] },
  furtherReading: ['MDN CSS Building Blocks'],
  references: [{ label: 'MDN CSS Box Model', url: 'https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model', type: 'Technical Reference' }]
})

const CSS_POSITION_ANIMATIONS_LAYERS = L({
  slug: 'css-positioning-stacking-animations-layers',
  title: 'CSS Positioning, Sticky Stacking Contexts, Transitions, Keyframes & `@layer`',
  titleEn: 'CSS Positioning, Sticky Stacking Contexts, Transitions, Keyframes & `@layer`',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'css',
  introduction: 'Phunzirani `position: relative`, `absolute`, `fixed`, `sticky`, stacking contexts (`z-index`), CSS `@keyframes` animations, ndi `@layer` yotsogolera CSS yamakono.',
  introEn: 'Master CSS layout positioning (`relative`, `absolute`, `fixed`, `sticky`), stacking contexts (`z-index` traps), GPU-friendly `@keyframes` & transitions, and Cascade `@layer` organization.',
  objectives: ['Kugwiritsa ntchito `position: sticky` ndi `relative`/`absolute` molondola.', 'Kumvetsa zomwe zimapanga Stacking Context yatsopano.'],
  objectivesEn: ['Position badges and sticky headers without `z-index` guesswork.', 'Animate interfaces smoothly using keyframes and cascade layers.'],
  prerequisites: ['CSS Selectors & Box Model'],
  explanationSections: [{ heading: 'Relative Parent + Absolute Child & Stacking Contexts', headingEn: 'Stacking Contexts & Positioned Ancestors', body: '`position: absolute` imayang’ana ancestor yapafupi yokhala ndi `position: relative` (kapena `fixed`/`sticky`). Komanso kumbukirani: `transform`, `opacity < 1`, kapena `z-index` pa flex child zimapanga stacking context yatsopano!', bodyEn: 'An `absolute` element anchors to its nearest positioned ancestor (`relative`). Beware that `transform` or `opacity < 1` creates a new stacking context, trapping child `z-index` values inside it.' }],
  terminology: [{ term: 'Stacking Context', english: 'Z-Axis Layer Group', chichewa: 'Gulu la zigawo za 3D (z-index) zomwe zimayerekezedwa palimodzi.' }],
  syntaxNotes: '.parent { position: relative; } .badge { position: absolute; top: 8px; right: 8px; }',
  syntaxNotesEn: 'Respect user accessibility via `@media (prefers-reduced-motion: reduce)`.',
  codeExample: `@keyframes pulseGlow {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.03); }
}
.panel {
  position: relative;
  padding: 22px;
  border-radius: 12px;
  background: #091e47;
  color: #fff;
  font-family: system-ui, sans-serif;
}
.badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: #ff6b00;
  color: #fff;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 800;
  animation: pulseGlow 2.4s ease-in-out infinite;
}`,
  lineByLine: [{ line: 'position: absolute; top: 12px; right: 12px;', meaning: 'Ikuyika badge pakona yapamwamba mkati mwa `.panel` yomwe ili `relative`.', meaningEn: 'Pins the badge cleanly inside the positioned `.panel` container.' }],
  expectedOutput: 'Navy panel with top-right animated orange badge anchored via relative/absolute positioning.',
  practicalDemo: { scenarioTitle: 'Sticky Header Behavior Pattern', scenarioTitleEn: 'CSS Cascade Layer Ordering', steps: ['Onani momwe `@layer` imapewera specificity battles.'], stepsEn: ['Inspect clean cascade priority layers.'], code: `.panel { border: 2px solid #0d6efd; padding: 18px; border-radius: 10px; } .badge { background: #10b981; color: #fff; padding: 4px 8px; border-radius: 4px; }` },
  commonMistakes: ['Kulemba `z-index: 999999` pa element yopanda `position` (e.g. `position: static`) — `z-index` siigwira ntchito pa `static` elements!'],
  commonMistakesEn: ['Setting `z-index: 9999` on an element with default `position: static` (has no effect unless inside flex/grid).'],
  troubleshooting: [{ symptom: 'Absolute modal backdrop hides behind header', cause: 'Parent container had `transform` or low `z-index`, trapping modal.', fix: 'Render modals/drawers in a root portal container.' }],
  exercises: [{ prompt: 'Sinthani `.badge` kukhala pakona yakumanzere (`left: 12px`).', solution: `.badge { position: absolute; top: 12px; left: 12px; }` }],
  quiz: [{ question: 'Kuti element ya `position: absolute` izikhala mkati mwa card yake osati pa screen yonse, card ikuyenera kukhala ndi chiyani?', options: ['display: block', 'position: relative', 'float: left'], correctIndex: 1, explanation: '`position: relative` establishes the containing block for positioned children.' }],
  assessment: { title: 'Positioning Audit', prompt: 'Fotokozani kusiyana pakati pa `fixed` ndi `sticky`.', passingCriteria: ['Viewport-locked vs scroll-threshold sticky inside parent'] },
  furtherReading: ['MDN CSS Positioning & Cascade Layers'],
  references: [{ label: 'MDN CSS Position', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/position', type: 'Technical Reference' }]
})

const CSS_CONTAINERS_HAS = L({
  slug: 'css-container-queries-has-subgrid',
  title: 'Modern CSS: Container Queries (`@container`), `:has()` Relational Selector & Subgrid',
  titleEn: 'Modern CSS: Container Queries (`@container`), `:has()` Relational Selector & Subgrid',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'css',
  introduction: 'CSS yamakono yasinthiratu: `@container` imalola card kusintha layout yake malinga ndi kukula kwa parent (osati window yokha), `:has()` imasankha parent potengera ana ake, ndipo Subgrid imagwirizanitsa mizere ya cards!',
  introEn: 'Master cutting-edge CSS: `@container` queries so components adapt to their own wrapper width, the `:has()` parent/relational selector, and `grid-template-rows: subgrid` for perfectly aligned card grids.',
  objectives: ['Kupanga modular cards ndi `container-type: inline-size`.', 'Kugwiritsa ntchito `:has(input:checked)` popanga pure-CSS interactive cards.'],
  objectivesEn: ['Build context-independent components with `@container`.', 'Style parent wrappers conditionally using `:has()`.'],
  prerequisites: ['CSS Grid & Flexbox'],
  explanationSections: [{ heading: 'Component-Driven Layouts with `@container` & `:has()`', headingEn: 'Container Queries & Relational `:has()`', body: 'Kale, component yomweyi m’sidebar yaying’ono ndi m’page yayikulu inkafuna ma CSS classes awiri. Tsopano ikani `container-type: inline-size;` pa wrapper ndipo `@container (min-width: 320px)` isintha layout yokha!', bodyEn: 'Media queries check the whole browser window; Container Queries check the component wrapper width (`container-type: inline-size`). Pair with `:has()` to highlight cards automatically when inner checkboxes or inputs change.' }],
  terminology: [{ term: '@container Query', english: 'Container Size Query', chichewa: 'Lamulo la CSS lomwe limasintha mawonekedwe malinga ndi m’lifupi mwa parent container.' }],
  syntaxNotes: '.wrap { container-type: inline-size; } @container (min-width: 340px) { .card { display: flex; } }',
  syntaxNotesEn: 'Use `:has()` to replace JavaScript parent-class toggling for toggles, validation errors, and empty states.',
  codeExample: `.grid-host {
  container-type: inline-size;
  font-family: system-ui, sans-serif;
}
.feature-card {
  padding: 16px;
  border: 2px solid #cbd5e1;
  border-radius: 12px;
  background: #fff;
  display: grid;
  gap: 8px;
}
.feature-card:has(input:checked) {
  border-color: #0d6efd;
  background: #eff6ff;
}
@container (min-width: 320px) {
  .feature-card { grid-template-columns: auto 1fr; align-items: center; }
}`,
  lineByLine: [{ line: '.feature-card:has(input:checked)', meaning: 'Parent card ikusintha mtundu wa border pamene checkbox mkati mwake yasankhidwa.', meaningEn: 'Highlights the parent card solely in CSS when an inner checkbox is checked.' }],
  expectedOutput: 'Adaptive container card that switches columns automatically and highlights when checked.',
  practicalDemo: { scenarioTitle: 'CSS :has() Error Styling', scenarioTitleEn: 'Styling Form Wrappers via :has()', steps: ['Yesani kusintha border ya parent pogwiritsa ntchito `:has()`.'], stepsEn: ['Inspect container-aware styling rules cleanly.'], code: `.box:has(.tag) { border: 2px solid #ff6b00; padding: 14px; border-radius: 10px; }` },
  commonMistakes: ['Kuyiwala `container-type: inline-size` pa parent musanalembe `@container (...)`.'],
  commonMistakesEn: ['Forgetting `container-type: inline-size` on the parent wrapper before writing `@container`.'],
  troubleshooting: [{ symptom: '@container rules never match', cause: 'No ancestor declared `container-type: inline-size`.', fix: 'Add `container-type: inline-size;` on the card slot/wrapper.' }],
  exercises: [{ prompt: 'Sinthani background ya `:has(input:checked)` kukhala `#f0fdf4`.', solution: `.feature-card:has(input:checked) { border-color: #10b981; background: #f0fdf4; }` }],
  quiz: [{ question: 'Ndi property iti yomwe iyenera kuikidwa pa parent element kuti `@container` igwire ntchito?', options: ['display: grid', 'container-type: inline-size', 'overflow: scroll'], correctIndex: 1, explanation: '`container-type: inline-size` turns an element into a queryable width container.' }],
  assessment: { title: 'Modern CSS Readiness', prompt: 'Fotokozani kusiyana kwa `@media` ndi `@container`.', passingCriteria: ['Viewport width vs component parent container width'] },
  furtherReading: ['MDN CSS Container Queries & :has()'],
  references: [{ label: 'MDN Container Queries', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries', type: 'Technical Reference' }]
})

// ==================== RESPONSIVE WEB DESIGN EXTRA LESSONS ====================
const RWD_FLUID_VIEWPORT = L({
  slug: 'rwd-viewport-fluid-units-clamp',
  title: 'Responsive Viewport, Fluid Typography (`clamp()`), `dvh`/`svh` & Overflow Prevention',
  titleEn: 'Responsive Viewport, Fluid Typography (`clamp()`), `dvh`/`svh` & Overflow Prevention',
  level: 'Beginner',
  duration: '26 min',
  sandboxType: 'css',
  introduction: 'Phunzirani `<meta name="viewport">`, units zamakono (`rem`, `%`, `vw`, `dvh` kupewa Chrome address-bar jump), fluid `clamp()`, ndi kupewa horizontal scrolling pa mafoni a ku Malawi.',
  introEn: 'Master responsive foundations: viewport meta configuration, CSS fluid units (`rem`, `%`, `dvh`/`svh` avoiding mobile browser bar clipping), fluid `clamp()`, and eliminating accidental horizontal scrollbars.',
  objectives: ['Kugwiritsa ntchito `clamp(min, preferred, max)` pa spacing ndi mawu.', 'Kusiyanitsa `100vh` ndi `100dvh` pa mafoni a Android/iOS.'],
  objectivesEn: ['Write fluid typography scaling smoothly between 320px phones and 1440px desktops.', 'Avoid 100vh mobile address-bar overflow using `100dvh`.'],
  prerequisites: ['HTML & CSS Basics'],
  explanationSections: [{ heading: 'Why `100dvh` Beats `100vh` on Mobile', headingEn: 'Modern Viewport Units (`dvh`/`svh`) & Fluid `clamp()`', body: 'Pa foni ya Android kapena Safari, `height: 100vh` nthawi zina imabisira batani pansi pa address bar! `min-height: 100dvh` imasintha zokha pamene address bar ikutuluka kapena kubisala.', bodyEn: 'Classic `100vh` assumes static toolbars, clipping bottom buttons on phones. Dynamic viewport (`100dvh`) adapts smoothly as browser bars retract. Combine with `clamp(1rem, 2.5vw + 0.5rem, 2rem)` so text never needs manual breakpoints.' }],
  terminology: [{ term: 'dvh', english: 'Dynamic Viewport Height', chichewa: 'Utali wa screen womwe umasintha zokha address bar ya browser ya foni ikabisala.' }],
  syntaxNotes: 'font-size: clamp(1rem, 2.2vw + 0.5rem, 1.75rem); min-height: 100dvh;',
  syntaxNotesEn: 'Use `img { max-width: 100%; height: auto; display: block; }` globally.',
  codeExample: `.hero-fluid {
  font-family: system-ui, sans-serif;
  padding: clamp(14px, 4vw, 32px);
  background: linear-gradient(135deg, #091e47, #0d6efd);
  color: #fff;
  border-radius: 14px;
}
.hero-fluid h1 {
  margin: 0 0 8px;
  font-size: clamp(1.25rem, 3vw + 0.5rem, 2.2rem);
}
.hero-fluid p { margin: 0; font-size: clamp(0.9rem, 1.5vw + 0.4rem, 1.1rem); color: #e2e8f0; }`,
  lineByLine: [{ line: 'font-size: clamp(1.25rem, 3vw + 0.5rem, 2.2rem);', meaning: 'Ikukula pakati pa 1.25rem ndi 2.2rem popanda breakpoints.', meaningEn: 'Scales linearly across screen sizes within strict min/max bounds.' }],
  expectedOutput: 'Responsive gradient hero card whose typography scales automatically across screen widths.',
  practicalDemo: { scenarioTitle: 'Overflow-Safe Media Rule', scenarioTitleEn: 'Preventing Horizontal Scroll on Mobile', steps: ['Ikani `max-width: 100%` pa media zonse.'], stepsEn: ['Guarantee images and code blocks fit narrow 360px viewports cleanly.'], code: `pre, code, img { max-width: 100%; overflow-x: auto; } .hero-fluid { padding: 18px; border: 2px solid #ff6b00; border-radius: 10px; }` },
  commonMistakes: ['Kugwiritsa ntchito fixed `width: 900px` pa container m’malo mwa `width: 100%; max-width: 900px;`.'],
  commonMistakesEn: ['Writing `width: 900px` instead of `width: 100%; max-width: 900px;`.'],
  troubleshooting: [{ symptom: 'White strip on right side of mobile site (horizontal scroll)', cause: 'Element with fixed pixel width exceeds 360px viewport.', fix: 'Replace `width: Npx` with `max-width: Npx; width: 100%`.' }],
  exercises: [{ prompt: 'Sinthani padding ya `.hero-fluid` kukhala `clamp(16px, 5vw, 40px)`.', solution: `.hero-fluid { padding: clamp(16px, 5vw, 40px); }` }],
  quiz: [{ question: 'Lamulo liti la CSS lomwe limapewa horizontal scrollbar pa foni ya 360px pamene mukufuna max width ya 960px?', options: ['width: 960px', 'width: 100%; max-width: 960px', 'min-width: 960px'], correctIndex: 1, explanation: '`width: 100%; max-width: 960px` shrinks gracefully on small screens and caps on desktops.' }],
  assessment: { title: 'Fluid Units Check', prompt: 'Fotokozani chifukwa chomwe `100dvh` ili yabwino pa mobile kuposa `100vh`.', passingCriteria: ['Accounts for dynamic mobile browser chrome/toolbars'] },
  furtherReading: ['MDN Responsive Design & CSS Values'],
  references: [{ label: 'MDN Responsive Web Design', url: 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design', type: 'Technical Reference' }]
})

const RWD_NAVIGATION_IMAGES = L({
  slug: 'rwd-responsive-navigation-images-srcset',
  title: 'Responsive Navigation Patterns, Responsive Tables & `<picture>` / `srcset` Optimization',
  titleEn: 'Responsive Navigation Patterns, Responsive Tables & `<picture>` / `srcset` Optimization',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'html',
  introduction: 'Phunzirani kupanga navbar yabwino pa desktop ndi mobile, scrollable data tables (`overflow-x: auto`), ndi kusunga data ya ogwiritsa ntchito ku Malawi pogwiritsa ntchito `srcset`, `sizes`, ndi `<picture>` WebP/AVIF.',
  introEn: 'Master responsive navigation drawers, horizontally scrollable data tables (`overflow-x: auto`), and bandwidth-saving responsive images (`srcset`, `sizes`, `<picture>` WebP/AVIF art direction).',
  objectives: ['Kupanga mobile-safe table wrapper popanda kuswa page layout.', 'Kusankha zithunzi zopepuka pa mafoni pogwiritsa ntchito `srcset`.'],
  objectivesEn: ['Wrap wide tables in `overflow-x: auto` containers.', 'Serve mobile-appropriate image resolutions via `srcset` and `sizes`.'],
  prerequisites: ['RWD Fluid Units'],
  explanationSections: [{ heading: 'Saving Mobile Data Bundles via `srcset`', headingEn: 'Responsive Images (`srcset`/`sizes`) & Mobile Nav', body: 'Chithunzi cha 2MB chomwe chidapangidwira desktop 1920px sichiyenera kutumizidwa ku foni ya 375px pa 3G! Gwiritsani ntchito `srcset="hero-400.webp 400w, hero-1200.webp 1200w"` ndi `sizes="(max-width: 600px) 100vw, 50vw"` kuti browser isankhe chithunzi chochepa chokha.', bodyEn: 'Never ship 4K desktop images to 375px phones. Declare multiple candidates in `srcset` and layout widths in `sizes` so the browser downloads the smallest crisp asset.' }],
  terminology: [{ term: 'srcset', english: 'Responsive Image Candidate List', chichewa: 'Mndandanda wa makulidwe a chithunzi kuti browser isankhe choyenera screen.' }],
  syntaxNotes: '<div style="overflow-x:auto"><table>...</table></div> | <img srcset="sm.webp 480w, lg.webp 1200w" sizes="100vw">',
  syntaxNotesEn: 'Always test responsive navbars at 320px, 768px, and 1280px.',
  codeExample: `<div style="font-family:sans-serif;">
  <nav style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;background:#091e47;color:#fff;padding:12px 16px;border-radius:10px;">
    <strong>Softkhlome</strong>
    <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:14px;">
      <span>Courses</span><span>Tracks</span><span>Sandbox</span>
    </div>
  </nav>
  <div style="overflow-x:auto;margin-top:12px;border:1px solid #cbd5e1;border-radius:8px;">
    <table style="width:100%;min-width:480px;border-collapse:collapse;">
      <tr style="background:#f8fafc;"><th style="padding:8px;text-align:left;">District</th><th style="padding:8px;">Mobile Ping</th><th style="padding:8px;">Bundle Saved</th></tr>
      <tr><td style="padding:8px;">Lilongwe</td><td style="padding:8px;text-align:center;">32ms</td><td style="padding:8px;text-align:center;">78% (WebP)</td></tr>
    </table>
  </div>
</div>`,
  lineByLine: [{ line: 'overflow-x:auto; min-width:480px', meaning: 'Tebulo ikhoza kusuntha mbali kumbali mkati mwa box yake yokha popanda kuswa foni.', meaningEn: 'Confines horizontal scrolling safely inside the table wrapper.' }],
  expectedOutput: 'Flexible wrapping navigation bar paired with a horizontally scrollable responsive table.',
  practicalDemo: { scenarioTitle: 'Card Grid Auto-Fit Pattern', scenarioTitleEn: 'Zero-Breakpoint Card Grid', steps: ['Onani `repeat(auto-fit, minmax(150px, 1fr))` ikupanga columns zokha.'], stepsEn: ['Inspect intrinsic CSS grid cards wrapping automatically.'], code: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;font-family:sans-serif;"><div style="padding:12px;background:#eff6ff;border-radius:8px;">Card A</div><div style="padding:12px;background:#eff6ff;border-radius:8px;">Card B</div><div style="padding:12px;background:#eff6ff;border-radius:8px;">Card C</div></div>` },
  commonMistakes: ['Kuyika navbar yokhala ndi `flex-wrap: nowrap` ndi links 8 zomwe zimawoloka screen ya foni.'],
  commonMistakesEn: ['Forcing `flex-wrap: nowrap` on multi-link headers at 360px widths.'],
  troubleshooting: [{ symptom: 'Data table breaks entire page width on mobile', cause: 'No scroll container around `<table>`.', fix: 'Wrap `<table>` inside `<div style="overflow-x: auto;">`.' }],
  exercises: [{ prompt: 'Onjezerani mzere wa `"Mzuzu"` mu responsive table pamwambapa.', solution: `<tr><td style="padding:8px;">Mzuzu</td><td style="padding:8px;text-align:center;">44ms</td><td style="padding:8px;text-align:center;">81% (WebP)</td></tr>` }],
  quiz: [{ question: 'Chifukwa chiyani `srcset` ndi WebP ndizofunikira kwambiri kwa ogwiritsa ntchito a ku Malawi?', options: ['Zimasintha mtundu wa CSS', 'Zimachepetsa kukula kwa chithunzi ndi ndalama za data bundles', 'Zimachotsa JavaScript'], correctIndex: 1, explanation: 'Serving small WebP files saves bandwidth and cuts mobile load time dramatically.' }],
  assessment: { title: 'Responsive Media Audit', prompt: 'Fotokozani mmene `<picture>` imasankhira AVIF/WebP ndi PNG fallback.', passingCriteria: ['Browser picks first supported `<source type="...">` falling back to `<img>`'] },
  furtherReading: ['MDN Responsive Images Guide'],
  references: [{ label: 'MDN Responsive Images', url: 'https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images', type: 'Technical Reference' }]
})

const RWD_ACCESSIBILITY_TESTING = L({
  slug: 'rwd-touch-targets-motion-device-testing',
  title: 'Mobile Ergonomics: 44px Touch Targets, `prefers-reduced-motion`, Dark Mode & Testing',
  titleEn: 'Mobile Ergonomics: 44px Touch Targets, `prefers-reduced-motion`, Dark Mode & Testing',
  level: 'Professional',
  duration: '26 min',
  sandboxType: 'css',
  introduction: 'Phunzirani WCAG touch ergonomics (`min-height: 44px` pa mafoni), `@media (prefers-reduced-motion: reduce)`, `@media (hover: hover)` (kupewa sticky hover traps pa touchscreens), ndi Device Emulation audits.',
  introEn: 'Master mobile UX polish: WCAG 44x44px minimum touch targets, `@media (prefers-reduced-motion: reduce)`, `@media (hover: hover)` avoiding sticky touchscreen hover states, and DevTools throttling audits.',
  objectives: ['Kupanga buttons zogwira bwinobwino ndi chala (44x44px).', 'Kulemekeza user settings za motion ndi light/dark themes.'],
  objectivesEn: ['Enforce 44x44px hitboxes on interactive mobile controls.', 'Guard hover effects and animations with capability media queries.'],
  prerequisites: ['Responsive Navigation & Images'],
  explanationSections: [{ heading: 'Touch Hitboxes & Hover Capability Queries', headingEn: 'Ergonomic Tap Targets & Interaction Media Queries', body: 'Pa touchscreen, palibe mouse pointer — `hover` imamatira ukadina! Gwiritsani ntchito `@media (hover: hover)` pa hover animations ndi `min-height: 44px; min-width: 44px;` pa buttons zonse za foni.', bodyEn: 'Touch devices lack true hover cursors. Wrap desktop-only hover lift rules inside `@media (hover: hover)` and size buttons to at least `44px` tall with clear spacing so thumbs never mis-tap adjacent controls.' }],
  terminology: [{ term: 'Touch Target', english: 'Interactive Hitbox Size', chichewa: 'Kukula kwa malo ogwira ndi chala pa button kapena link (>=44x44px).' }],
  syntaxNotes: '@media (hover: hover) { .btn:hover { transform: translateY(-2px); } }',
  syntaxNotesEn: 'Always test keyboard focus, 200% browser text zoom, and 360px portrait viewports.',
  codeExample: `.touch-btn {
  min-height: 44px;
  min-width: 44px;
  padding: 10px 20px;
  border-radius: 10px;
  background: #0d6efd;
  color: #fff;
  font-weight: 700;
  border: none;
  font-family: system-ui, sans-serif;
}
@media (hover: hover) {
  .touch-btn:hover { background: #091e47; }
}
@media (prefers-reduced-motion: reduce) {
  .touch-btn { transition: none; }
}`,
  lineByLine: [{ line: 'min-height: 44px;', meaning: 'Ikutsimikizira kuti batani ndilosavuta kukanikiza ndi chala chachikulu.', meaningEn: 'Ensures WCAG-compliant mobile tap hitbox sizing.' }],
  expectedOutput: 'Ergonomic 44px button respecting hover-capable devices and reduced-motion accessibility.',
  practicalDemo: { scenarioTitle: 'Accessible Spacing Between Actions', scenarioTitleEn: 'Thumb-Friendly Button Group Gap', steps: ['Ikani `gap: 12px` pakati pa buttons kuti anthu asakanikize yolakwika.'], stepsEn: ['Verify spacing prevents accidental adjacent taps.'], code: `.actions { display: flex; gap: 12px; flex-wrap: wrap; } .touch-btn { min-height: 44px; padding: 10px 18px; background: #091e47; color: #fff; border: none; border-radius: 8px; }` },
  commonMistakes: ['Kupanga icon buttons za 20x20px zovuta kuzikanikiza pa foni yaying’ono.'],
  commonMistakesEn: ['Shipping tiny 20x20px close buttons without expanded tap padding.'],
  troubleshooting: [{ symptom: 'Hover tooltip stays stuck open after tapping on iOS/Android', cause: 'Unscoped `:hover` rule triggered on tap.', fix: 'Scope hover visual states inside `@media (hover: hover)`.' }],
  exercises: [{ prompt: 'Onjezerani `gap: 12px` pa container ya buttons ziwiri.', solution: `.btn-group { display: flex; gap: 12px; }` }],
  quiz: [{ question: 'Kukula kochepa kotetezeka kwa touch button pa foni malinga ndi WCAG ergonomics ndi chiyani?', options: ['16x16px', '44x44px', '10x10px'], correctIndex: 1, explanation: '44x44 CSS pixels minimizes accidental mis-taps on touchscreens.' }],
  assessment: { title: 'Ergonomics Sign-Off', prompt: 'Fotokozani ntchito ya `@media (prefers-reduced-motion: reduce)`.', passingCriteria: ['Disables large animations for vestibular accessibility'] },
  furtherReading: ['MDN Interaction Media Features'],
  references: [{ label: 'MDN prefers-reduced-motion', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion', type: 'Technical Reference' }]
})

// ==================== BOOTSTRAP 5 EXTRA LESSONS ====================
const BS_UTILITIES_TYPOGRAPHY = L({
  slug: 'bootstrap-utilities-spacing-colors-typography',
  title: 'Bootstrap 5 Spacing, Color Utilities, Flex Helpers & Responsive Typography',
  titleEn: 'Bootstrap 5 Spacing, Color Utilities, Flex Helpers & Responsive Typography',
  level: 'Beginner',
  duration: '26 min',
  sandboxType: 'bootstrap',
  introduction: 'Phunzirani utility classes za Bootstrap 5 zopanga UI mwachangu popanda kulemba custom CSS: `p-*`, `m-*`, `d-flex`, `justify-content-*`, `gap-*`, `bg-primary`, `text-muted`, ndi `fs-*`.',
  introEn: 'Master Bootstrap 5 utility-first workflow cleanly: directional spacing (`m-*`, `p-*`, `g-*` from 0–5), display/flex helpers (`d-flex`, `justify-content-between`, `gap-3`), semantic theme colors, and typography scales (`display-*`, `fs-*`, `fw-bold`).',
  objectives: ['Kumvetsa scaling `0–5` ya margin (`m*`) ndi padding (`p*`).', 'Kupanga layout yokhala ndi `d-flex` ndi `gap-*`.'],
  objectivesEn: ['Space cards rapidly with Bootstrap directional utilities (`mt-3`, `px-4`, `py-2`).', 'Align items cleanly with `d-flex`, `align-items-center`, and `gap-3`.'],
  prerequisites: ['HTML & CSS Basics'],
  explanationSections: [{ heading: 'Spacing Scale (`0` to `5`) & Logical Utilities', headingEn: 'Bootstrap Spacing Scale & Logical Directions', body: 'Bootstrap 5 imagwiritsa ntchito logical directions: `ms-*` (margin-start) ndi `me-*` (margin-end), komanso `p-3` (`1rem`), `p-4` (`1.5rem`), `p-5` (`3rem`). Zimateteza UI ngakhale chilankhulo chitasintha.', bodyEn: 'Bootstrap 5 uses RTL-safe logical spacing prefixes (`ms-` start, `me-` end, `px-` horizontal, `py-` vertical) on a consistent `rem` scale from `0` to `5`.' }],
  terminology: [{ term: 'Utility Class', english: 'Single-Purpose CSS Class', chichewa: 'Class imodzi yochita ntchito imodzi monga `p-3` kapena `fw-bold`.' }],
  syntaxNotes: '<div class="d-flex justify-content-between align-items-center p-3 gap-2">...</div>',
  syntaxNotesEn: 'Use `d-flex flex-wrap gap-3` so button groups wrap cleanly on narrow screens.',
  codeExample: `<div class="p-3 bg-light rounded-3 border">
  <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
    <h4 class="m-0 text-primary fw-bold">Lilongwe Hub Dashboard</h4>
    <span class="badge bg-success px-3 py-2">Active Tier</span>
  </div>
  <p class="text-secondary mb-3">Utility classes like <code>p-3</code>, <code>d-flex</code>, and <code>gap-2</code> style clean spacing instantly.</p>
  <div class="d-flex gap-2">
    <button class="btn btn-primary btn-sm fw-semibold">New Course</button>
    <button class="btn btn-outline-secondary btn-sm">Export Report</button>
  </div>
</div>`,
  lineByLine: [{ line: 'd-flex justify-content-between align-items-center', meaning: 'Ikuyika mutu kumanzere ndi badge kumanja pakatikati.', meaningEn: 'Flexbox row separating header title and status badge cleanly.' }],
  expectedOutput: 'Clean light card with primary header, green badge, and aligned Bootstrap buttons.',
  practicalDemo: { scenarioTitle: 'Flex Alert Banner', scenarioTitleEn: 'Quick Utility Status Card', steps: ['Yesani kusintha `bg-light` ndi `bg-white shadow-sm`.'], stepsEn: ['Swap elevation and color classes rapidly.'], code: `<div class="p-3 bg-white border rounded shadow-sm d-flex justify-content-between align-items-center"><span class="fw-bold text-dark">Invoices Synced</span><span class="badge bg-primary">14 Total</span></div>` },
  commonMistakes: ['Kuyesa kugwiritsa ntchito `ml-3`/`mr-3` za Bootstrap 4 m’malo mwa `ms-3`/`me-3` mu Bootstrap 5!'],
  commonMistakesEn: ['Using Bootstrap 4 `ml-*`/`mr-*` classes instead of Bootstrap 5 `ms-*`/`me-*`.'],
  troubleshooting: [{ symptom: 'Padding class `ps-3` fails to apply', cause: 'Old Bootstrap 4 CSS loaded instead of Bootstrap 5.', fix: 'Confirm Bootstrap 5 stylesheet is imported.' }],
  exercises: [{ prompt: 'Wonjezerani `shadow-sm` pa card ya pamwamba ndi kusintha badge kukhala `bg-warning text-dark`.', solution: `<span class="badge bg-warning text-dark px-3 py-2">Pending</span>` }],
  quiz: [{ question: 'Mu Bootstrap 5, class iti imayika margin-left (start) ya 1rem?', options: ['ml-3', 'ms-3', 'ps-3'], correctIndex: 1, explanation: 'Bootstrap 5 replaced `ml-*` with `ms-*` (`margin-start`).' }],
  assessment: { title: 'Bootstrap Utilities Check', prompt: 'Fotokozani kusiyana kwa `p-3` ndi `m-3`.', passingCriteria: ['Inner padding vs outer margin of 1rem'] },
  furtherReading: ['Bootstrap 5 Utilities Docs'],
  references: [{ label: 'Bootstrap 5 Spacing & Flex', url: 'https://getbootstrap.com/docs/5.3/utilities/spacing/', type: 'Technical Reference' }]
})

const BS_COMPONENTS_FORMS_MODALS = L({
  slug: 'bootstrap-forms-navbars-tables-modals',
  title: 'Bootstrap 5 Forms, Floating Labels, Responsive Navbars, Tables & Interactive Components',
  titleEn: 'Bootstrap 5 Forms, Floating Labels, Responsive Navbars, Tables & Interactive Components',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'bootstrap',
  introduction: 'Phunzirani kupanga fomu zabwino (`form-control`, `form-select`, `form-floating`, validation states `is-valid`/`is-invalid`), `table-responsive`, `navbar`, ndi interactive Modals/Accordions mu Bootstrap 5.',
  introEn: 'Master Bootstrap 5 UI components: accessible forms (`form-label`, `form-control`, `form-select`, `is-invalid`), responsive `.table-responsive` wrappers, navbars, accordions, and interactive alerts.',
  objectives: ['Kupanga forms zoyera zokhala ndi validation feedback.', 'Kuyika tables mkati mwa `.table-responsive`.'],
  objectivesEn: ['Build clean Bootstrap forms with clear validation feedback.', 'Render responsive striped tables and component cards.'],
  prerequisites: ['Bootstrap Utilities & Grid'],
  explanationSections: [{ heading: 'Bootstrap Forms & Validation States', headingEn: 'Accessible Forms & Responsive Tables', body: 'Nthawi zonse gwiritsani ntchito `.form-label` yolumikizidwa ndi `for="..."` pa `.form-control`, ndipo ikani `.invalid-feedback` pamodzi ndi `.is-invalid` kuti wogwiritsa ntchito awone chifukwa chake field yakanidwa.', bodyEn: 'Pair `.form-label` (`for=`) with `.form-control`, group inline addons via `.input-group`, and show inline `.invalid-feedback` messages cleanly when `.is-invalid` applies.' }],
  terminology: [{ term: 'form-floating', english: 'Floating Input Label', chichewa: 'Label yomwe imakhala mkati mwa input ndi kukwera mmwamba munthu akayamba kulemba.' }],
  syntaxNotes: '<div class="mb-3"><label class="form-label">Email</label><input class="form-control"></div>',
  syntaxNotesEn: 'Wrap data tables in `<div class="table-responsive"><table class="table table-hover">...</table></div>`.',
  codeExample: `<form class="p-3 bg-white border rounded-3 shadow-sm" onsubmit="event.preventDefault();">
  <h5 class="fw-bold text-dark mb-3">Student Enrollment Form</h5>
  <div class="mb-3">
    <label for="stName" class="form-label fw-semibold">Dzina Lonse (Full Name)</label>
    <input id="stName" type="text" class="form-control is-valid" value="Tadala Gondwe" />
    <div class="valid-feedback">Zikuoneka bwino!</div>
  </div>
  <div class="mb-3">
    <label for="stTrack" class="form-label fw-semibold">Course Track</label>
    <select id="stTrack" class="form-select">
      <option>Full-Stack Web Development</option>
      <option>Python Data &amp; ML</option>
    </select>
  </div>
  <button class="btn btn-primary w-100 fw-bold">Submit Enrollment</button>
</form>`,
  lineByLine: [{ line: 'class="form-control is-valid"', meaning: 'Ikusonyeza border yobiriwira ndi checkmark yotsimikizira input.', meaningEn: 'Applies Bootstrap green validation border and reveals `.valid-feedback`.' }],
  expectedOutput: 'Styled Bootstrap enrollment form with validated input, select dropdown, and full-width button.',
  practicalDemo: { scenarioTitle: 'Responsive Striped Table', scenarioTitleEn: 'Hoverable Striped Table', steps: ['Onani `.table-responsive` ikugwira table.'], stepsEn: ['Render clean striped Bootstrap table cleanly.'], code: `<div class="table-responsive"><table class="table table-striped table-bordered mb-0"><thead class="table-dark"><tr><th>Course</th><th>Modules</th></tr></thead><tbody><tr><td>Bootstrap 5</td><td>4 Modules</td></tr><tr><td>Python 3</td><td>10 Modules</td></tr></tbody></table></div>` },
  commonMistakes: ['Kugwiritsa ntchito attributes za `data-toggle="modal"` za Bootstrap 4 m’malo mwa `data-bs-toggle="modal"` mu Bootstrap 5.'],
  commonMistakesEn: ['Writing Bootstrap 4 `data-toggle` instead of Bootstrap 5 `data-bs-toggle`.'],
  troubleshooting: [{ symptom: 'Modal button does nothing when clicked', cause: 'Missing `-bs-` prefix on `data-bs-toggle` and `data-bs-target`.', fix: 'Use `data-bs-toggle="modal"` and `data-bs-target="#myModal"`.' }],
  exercises: [{ prompt: 'Sinthani `is-valid` kukhala `is-invalid` ndi kuonjezera `.invalid-feedback`.', solution: `<input class="form-control is-invalid" /><div class="invalid-feedback">Chonde lembani dzina.</div>` }],
  quiz: [{ question: 'Mu Bootstrap 5, attribute iti imatsegula modal popanda kulemba JS?', options: ['data-toggle="modal"', 'data-bs-toggle="modal"', 'bs-modal="open"'], correctIndex: 1, explanation: 'Bootstrap 5 namespaced all JS triggers with `data-bs-*`.' }],
  assessment: { title: 'Bootstrap Components Check', prompt: 'Tchulani ubwino wa `.table-responsive` pa mafoni.', passingCriteria: ['Prevents wide tables from causing full-page horizontal scroll'] },
  furtherReading: ['Bootstrap 5 Forms & Components Docs'],
  references: [{ label: 'Bootstrap 5 Forms', url: 'https://getbootstrap.com/docs/5.3/forms/overview/', type: 'Technical Reference' }]
})

const BS_THEMING_DARK_SASS = L({
  slug: 'bootstrap-sass-theming-dark-mode-optimization',
  title: 'Bootstrap 5 Customization: CSS Variables, `[data-bs-theme="dark"]`, Sass & Tree-Shaking',
  titleEn: 'Bootstrap 5 Customization: CSS Variables, `[data-bs-theme="dark"]`, Sass & Tree-Shaking',
  level: 'Professional',
  duration: '26 min',
  sandboxType: 'bootstrap',
  introduction: 'Akatswiri samagwiritsa ntchito Bootstrap yofanana ndi mawebusaiti ena onse! Phunzirani kusintha `$primary` / `--bs-primary`, kugwiritsa ntchito `[data-bs-theme="dark"]`, ndi kuchotsa ma SCSS/JS modules osafunikira kuti bundle ikhale yaying’ono.',
  introEn: 'Senior Bootstrap engineers customize themes without overriding every class with `!important`. Override CSS custom properties (`--bs-primary`), toggle built-in `[data-bs-theme="dark"]`, and import only needed SCSS partials and ES JS plugins.',
  objectives: ['Kugwiritsa ntchito `--bs-primary` ndi `[data-bs-theme="dark"]`.', 'Kudziwa mmene SCSS imports imachepetsera CSS file size.'],
  objectivesEn: ['Customize Bootstrap colors cleanly with CSS custom properties and dark mode tokens.', 'Tree-shake unused Sass partials and JS modules in Vite.'],
  prerequisites: ['Bootstrap Grid & Forms'],
  explanationSections: [{ heading: 'Native Dark Mode & Custom Property Tokens', headingEn: 'Theme Tokens & Selective Sass Imports', body: 'Bootstrap 5.3+ ili ndi native dark theme kudzera mu `data-bs-theme="dark"`. M’malo molemba CSS yowonjezera, sinthani `--bs-primary` ndi `--bs-border-radius` kapena ikani Sass variable `$primary: #091e47;` musanaitanitse `@import "bootstrap/scss/bootstrap"`.', bodyEn: 'Set `data-bs-theme="dark"` on `<html>` or specific sections to flip components automatically. For smaller production bundles, import only `functions`, `variables`, `grid`, and `buttons` rather than the entire CSS library.' }],
  terminology: [{ term: 'Tree-Shaking (Sass/JS)', english: 'Selective Module Import', chichewa: 'Kutenga mbali zokha zofunikira za Bootstrap kuti webusaiti isachedwe kutseguka.' }],
  syntaxNotes: '<div data-bs-theme="dark" style="--bs-primary: #ff6b00;">...</div>',
  syntaxNotesEn: 'Import individual JS plugins (`import Modal from "bootstrap/js/dist/modal"`) instead of the full bundle.',
  codeExample: `<div data-bs-theme="dark" class="p-3 rounded-3 bg-body text-body border" style="--bs-primary:#ff6b00;--bs-border-radius:12px;">
  <h5 class="fw-bold mb-2">Native Dark-Mode Bootstrap Container</h5>
  <p class="text-body-secondary mb-3">Built-in <code>data-bs-theme="dark"</code> switches surfaces automatically without extra overrides.</p>
  <button class="btn text-white fw-bold" style="background:var(--bs-primary);">Custom Brand Action</button>
</div>`,
  lineByLine: [{ line: 'data-bs-theme="dark"', meaning: 'Imasintha Bootstrap color tokens kukhala dark surfaces mokha.', meaningEn: 'Activates Bootstrap 5.3 dark palette variables cleanly inside this subtree.' }],
  expectedOutput: 'Dark themed Bootstrap card using adaptive `bg-body`, `text-body`, and custom brand accent.',
  practicalDemo: { scenarioTitle: 'Scoped Light Card Inside Dark Page', scenarioTitleEn: 'Nesting Light/Dark Theme Sections', steps: ['Bootstrap 5.3 imalola kusakaniza `data-bs-theme="light"` mkati mwa dark header.'], stepsEn: ['Inspect scoped theme overrides cleanly.'], code: `<div data-bs-theme="dark" class="p-3 bg-body text-body rounded border"><span class="badge bg-info text-dark">Dark Navbar Context</span></div>` },
  commonMistakes: ['Kulemba custom CSS files zambiri ndi `!important` kuti muchotse Bootstrap colors m’malo mosintha `$primary` mu SCSS.'],
  commonMistakesEn: ['Fighting Bootstrap defaults with `!important` overrides instead of Sass variables or `--bs-*` tokens.'],
  troubleshooting: [{ symptom: 'SCSS variable override `$primary: #ff6b00` has no effect', cause: 'Declared AFTER importing `bootstrap.scss`.', fix: 'Always assign custom Sass variables BEFORE `@import "bootstrap/scss/bootstrap"`.' }],
  exercises: [{ prompt: 'Sinthani `data-bs-theme="dark"` kukhala `"light"` kuti muone kusiyana.', solution: `<div data-bs-theme="light" class="p-3 bg-body text-body border">...</div>` }],
  quiz: [{ question: 'Mu Bootstrap SCSS customization, custom `$primary` variable iyenera kulembedwa liti?', options: ['Pambuyo pa @import bootstrap', 'Patsogolo pa @import bootstrap', 'Mu HTML body'], correctIndex: 1, explanation: 'Bootstrap variables use `!default`, so custom values must precede the Bootstrap Sass import.' }],
  assessment: { title: 'Theming Audit', prompt: 'Fotokozani ubwino wa selective SCSS imports pa 3G mobile networks.', passingCriteria: ['Smaller CSS bundle payload and faster First Contentful Paint'] },
  furtherReading: ['Bootstrap 5.3 Color Modes & Sass Docs'],
  references: [{ label: 'Bootstrap Color Modes', url: 'https://getbootstrap.com/docs/5.3/customize/color-modes/', type: 'Technical Reference' }]
})

export const WEBDEV_FRONTEND_PATCHES = {
  html: {
    extraModules: [
      {
        id: 'html-mod-foundations',
        tier: 'Beginner',
        title: 'Gawo 1: Maziko a HTML5 — Semantic Tags, Links, Images & Tables',
        titleEn: 'Module 1: HTML5 Foundations — Semantics, Headings, Links, Images & Tables',
        summary: 'Landmarks, headings hierarchy, links, lists, `alt` attributes & accessible data tables.',
        summaryEn: 'Semantic tags, document structure, links, images, lists, and accessible tables.',
        lessons: ['semantic-html', HTML_TEXT_LINKS_IMAGES_TABLES]
      },
      {
        id: 'html-mod-forms',
        tier: 'Intermediate',
        title: 'Gawo 2: HTML5 Forms, Inputs & Native Constraint Validation',
        titleEn: 'Module 2: Accessible Forms — Inputs, Labels & Native Validation',
        summary: 'Accessible form labels, `inputmode` keyboards & pattern validation.',
        summaryEn: 'Accessible forms, native validation rules, and mobile keyboard hints.',
        lessons: ['forms', HTML_DIALOG_INTERACTIVE]
      },
      {
        id: 'html-mod-seo-media',
        tier: 'Advanced',
        title: 'Gawo 3: `<head>` SEO Metadata, Open Graph, Inline SVG & Canvas',
        titleEn: 'Module 3: SEO & Media — Head Meta Tags, Open Graph, SVG & Canvas',
        summary: 'Canonical links, social Open Graph cards, vector SVGs & sandboxed iframes.',
        summaryEn: 'Technical SEO metadata, resolution-independent SVGs, and Canvas 2D.',
        lessons: [HTML_SEO_META_WEBAPIS, HTML_MEDIA_GRAPHICS]
      },
      {
        id: 'html-mod-a11y-perf',
        tier: 'Professional',
        title: 'Gawo 4: WAI-ARIA Accessibility, Landmarks, Native `<dialog>` & Core Web Vitals',
        titleEn: 'Module 4: Production HTML — WAI-ARIA Landmarks, Native Widgets & Zero-CLS Web Vitals',
        summary: 'Skip links, `aria-live`, keyboard trap prevention & explicit width/height media attributes.',
        summaryEn: 'Screen-reader ARIA patterns, landmarks, native modals, and zero-CLS performance.',
        lessons: ['html-accessibility-and-performance', HTML_ACCESSIBILITY_LANDMARKS]
      }
    ]
  },

  css: {
    extraModules: [
      {
        id: 'css-mod-core',
        tier: 'Beginner',
        title: 'Gawo 1: CSS Selectors, Cascade, Colors, Typography & Box Model',
        titleEn: 'Module 1: CSS Core — Selectors, Specificity, Typography & Box Model',
        summary: 'Specificity, `box-sizing: border-box`, colors, spacing & `:focus-visible`.',
        summaryEn: 'Selector weights, Box Model sizing, readable typography, and accessible focus rings.',
        lessons: [CSS_SELECTORS_BOX_TYPOGRAPHY]
      },
      {
        id: 'css-mod-layout',
        tier: 'Intermediate',
        title: 'Gawo 2: Flexbox & Two-Dimensional CSS Grid Layouts',
        titleEn: 'Module 2: Layout Systems — Flexbox Alignment & CSS Grid Tracks',
        summary: 'Responsive Flex wrapping, Grid `fr` tracks & clean `gap` alignment.',
        summaryEn: 'Single-axis Flexbox and two-axis CSS Grid templates without hacks.',
        lessons: ['flexbox-and-grid', CSS_FLEXBOX_DEEP_DIVE]
      },
      {
        id: 'css-mod-motion',
        tier: 'Advanced',
        title: 'Gawo 3: Positioning, Stacking Contexts (`z-index`), Gradients, Transforms & `@layer`',
        titleEn: 'Module 3: Positioning, Gradients & Motion — Stacking Contexts, `@keyframes` & `@layer`',
        summary: '`relative`/`absolute`/`sticky` rules, gradients, 60fps transforms & cascade layers.',
        summaryEn: 'Positioned ancestors, gradients, GPU transforms/animations, and cascade layers.',
        lessons: [CSS_POSITION_ANIMATIONS_LAYERS, CSS_GRADIENTS_TRANSFORMS_MOTION]
      },
      {
        id: 'css-mod-modern',
        tier: 'Professional',
        title: 'Gawo 4: Modern CSS — Design Tokens, `@container`, `:has()` & Subgrid',
        titleEn: 'Module 4: Modern CSS Architecture — Tokens, `@container`, `:has()` & Subgrid',
        summary: 'Component-level Container Queries, relational `:has()` & CSS tokens.',
        summaryEn: 'Intrinsic responsive sizing, Container Queries, `:has()`, and CSS custom tokens.',
        lessons: ['css-modern-grid-and-tokens', CSS_CONTAINERS_HAS]
      }
    ]
  },

  'responsive-web-design': {
    extraModules: [
      {
        id: 'rwd-mod-fluid',
        tier: 'Beginner',
        title: 'Gawo 1: Fluid Units (`rem`/`clamp`/`dvh`) & Zero Horizontal Overflow',
        titleEn: 'Module 1: Responsive Core — Fluid `clamp()`, `dvh`/`svh` & Overflow Prevention',
        summary: 'Viewport configuration, dynamic viewport units & mobile-safe width constraints.',
        summaryEn: 'Mobile-first fluid sizing, `dvh` toolbar safety, and responsive media defaults.',
        lessons: [RWD_FLUID_VIEWPORT]
      },
      {
        id: 'rwd-mod-breakpoints',
        tier: 'Intermediate',
        title: 'Gawo 2: Mobile-First Media Queries & Breakpoint Strategy',
        titleEn: 'Module 2: Mobile-First Breakpoints — `min-width` Cascade & Intrinsic Grids',
        summary: 'Progressive `min-width` rules starting cleanly from 320px phones upward.',
        summaryEn: 'Progressive enhancement with `min-width` queries and auto-fitting cards.',
        lessons: ['media-queries-mobile-first', RWD_LAYOUT_PATTERNS]
      },
      {
        id: 'rwd-mod-patterns',
        tier: 'Advanced',
        title: 'Gawo 3: Responsive Navigation, Tables, Container Queries & `@media print`',
        titleEn: 'Module 3: Adaptive UI — Navbars, Tables, `@container` Queries & Print Styles',
        summary: 'Wrapping navs, scrollable tables, component `@container` queries & `srcset` WebP images.',
        summaryEn: 'Responsive nav/tables, component container queries, print styles, and `srcset` delivery.',
        lessons: [RWD_NAVIGATION_IMAGES, RWD_CONTAINER_QUERIES_PRINT]
      },
      {
        id: 'rwd-mod-ergonomics',
        tier: 'Professional',
        title: 'Gawo 4: Touch Ergonomics (44px), `hover: hover` & Reduced-Motion Audits',
        titleEn: 'Module 4: Production Polish — 44px Touch Targets, `prefers-reduced-motion` & Testing',
        summary: 'Thumb-friendly controls, capability media queries & accessibility testing.',
        summaryEn: 'Touch hitboxes, capability queries (`hover: hover`), and mobile DevTools audits.',
        lessons: [RWD_ACCESSIBILITY_TESTING]
      }
    ]
  },

  bootstrap: {
    extraModules: [
      {
        id: 'bs-mod-utilities',
        tier: 'Beginner',
        title: 'Gawo 1: Bootstrap 5 Utilities — Spacing (`ms-*`/`p-*`), Flex & Colors',
        titleEn: 'Module 1: Utility-First Bootstrap — Spacing Scale, Flex Helpers & Typography',
        summary: 'Logical RTL-safe spacing (`ms-*`/`me-*`), Flexbox utilities & semantic typography.',
        summaryEn: 'Utility classes (`p-*`, `d-flex`, `gap-*`) and typography scales.',
        lessons: [BS_UTILITIES_TYPOGRAPHY]
      },
      {
        id: 'bs-mod-grid',
        tier: 'Intermediate',
        title: 'Gawo 2: Bootstrap 12-Column Responsive Grid & Equal-Height Cards',
        titleEn: 'Module 2: Responsive Layouts — 12-Column Grid Breakpoints & Card Grids',
        summary: 'Containers, `.row`/`.col-md-*`, gutters `g-*` & `h-100` aligned cards.',
        summaryEn: 'Responsive grid breakpoints, gutter utilities, and balanced card decks.',
        lessons: ['bootstrap-grid-cards', BS_NAVBAR_OFFCANVAS_ACCORDION]
      },
      {
        id: 'bs-mod-ui',
        tier: 'Advanced',
        title: 'Gawo 3: Forms, Validation, Grid Nesting, `.ratio` & Interactive Components',
        titleEn: 'Module 3: UI Components — Forms, Validation, Nested Grids, `.ratio` & Modals',
        summary: 'Form controls, `is-valid`/`is-invalid`, nested grids, `.ratio-16x9` & `data-bs-*` triggers.',
        summaryEn: 'Accessible forms, responsive nested grids/ratios, and Bootstrap 5 JS plugins.',
        lessons: [BS_COMPONENTS_FORMS_MODALS, BS_GRID_NESTING_RATIO]
      },
      {
        id: 'bs-mod-theming',
        tier: 'Professional',
        title: 'Gawo 4: Dark Mode (`data-bs-theme`), CSS Variables & Sass Tree-Shaking',
        titleEn: 'Module 4: Custom Theming — `[data-bs-theme="dark"]`, CSS Tokens & Sass Optimization',
        summary: 'Brand theming without `!important`, native dark mode & small production bundles.',
        summaryEn: 'Scoped dark/light modes, Sass variable overrides, and selective JS imports.',
        lessons: [BS_THEMING_DARK_SASS]
      }
    ]
  }
}
