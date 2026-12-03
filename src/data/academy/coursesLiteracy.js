import { createCourse, createLesson } from './curriculumSchema.js'

function buildLiteracyCourse({
  slug,
  title,
  chichewaTitle,
  tagline,
  description,
  icon,
  sandboxType = 'javascript',
  estimatedHours = 18,
  prerequisites = [],
  objectives = [],
  relatedCourses = [],
  sourceIds = ['microsoft-support'],
  capstoneTitle,
  capstoneScenario,
  capstoneRequirements = [],
  capstoneDeliverables = [],
  lessonsSpec = []
}) {
  const tiers = ['Beginner', 'Intermediate', 'Advanced', 'Professional']
  const tierTitles = {
    Beginner: 'Gawo 1: Oyamba — Zofunikira ndi Kuyambira',
    Intermediate: 'Gawo 2: Apakati — Kugwiritsa Ntchito pa Tsiku ndi Tsiku',
    Advanced: 'Gawo 3: Apamwamba — Zida Zamphamvu ndi Kusintha Zinthu',
    Professional: 'Gawo 4: Ukadaulo Wogwira Ntchito — Mabizinesi ndi Ofesi'
  }

  const modules = tiers.map((tier, idx) => {
    const spec = lessonsSpec[idx] || lessonsSpec[lessonsSpec.length - 1]
    return {
      id: `${slug}-${tier.toLowerCase()}`,
      tier,
      title: tierTitles[tier],
      lessons: [
        createLesson({
          slug: spec.slug,
          title: spec.title,
          level: tier,
          duration: spec.duration || '25 min',
          sandboxType: spec.sandboxType || sandboxType,
          introduction: spec.introduction,
          objectives: spec.objectives,
          prerequisites: spec.prerequisites,
          explanationSections: spec.explanationSections,
          terminology: spec.terminology,
          syntaxNotes: spec.syntaxNotes,
          codeExample: spec.codeExample,
          lineByLine: spec.lineByLine,
          expectedOutput: spec.expectedOutput,
          practicalDemo: spec.practicalDemo,
          commonMistakes: spec.commonMistakes,
          troubleshooting: spec.troubleshooting,
          exercises: spec.exercises,
          quiz: spec.quiz,
          assessment: spec.assessment,
          furtherReading: spec.furtherReading,
          references: spec.references
        })
      ]
    }
  })

  return createCourse({
    slug,
    category: 'computer-literacy',
    title,
    chichewaTitle,
    tagline,
    description,
    icon,
    sandboxType,
    estimatedHours,
    prerequisites,
    objectives,
    modules,
    capstoneProject: {
      title: capstoneTitle,
      scenario: capstoneScenario,
      requirements: capstoneRequirements,
      deliverables: capstoneDeliverables
    },
    relatedCourses,
    sourceIds
  })
}

export const LITERACY_COURSES = [
  // 1. COMPUTER LITERACY
  buildLiteracyCourse({
    slug: 'computer-literacy-basics',
    title: 'Computer Literacy',
    chichewaTitle: 'Luso Loyambirira la Kompyuta',
    tagline: 'Phunzirani kuyatsa, kugwiritsa ntchito keyboard, mouse, touchpad, ndi zida za kompyuta mwaufulu.',
    description:
      'Maphunziro okwanira kwa aliyense yemwe akuyamba kugwiritsa ntchito kompyuta kapena laptop ku sukulu, ofesi, kapena panyumba ku Malawi.',
    icon: 'bi-laptop',
    sandboxType: 'javascript',
    estimatedHours: 16,
    prerequisites: ['Palibe — mutha kuyamba popanda chidziwitso cha kompyuta'],
    objectives: [
      'Kudziwa ziwalo za kompyuta (monitor, keyboard, mouse, ports, ndi power button).',
      'Kulemba mwachangu ndi keyboard shortcuts monga Ctrl+C, Ctrl+V, Ctrl+Z, ndi Alt+Tab.',
      'Kuyendetsa desktop, taskbar, settings, ndi Wi-Fi kapena mobile hotspot connections.',
      'Kugwiritsa ntchito kompyuta mosatekeseka pa ntchito zamasiku onse ku Malawi.'
    ],
    relatedCourses: ['os-usage', 'file-management', 'microsoft-word'],
    sourceIds: ['microsoft-support', 'freecodecamp'],
    capstoneTitle: 'Kukonza Malo Ogwirira Ntchito a Kompyuta ya Ofesi ya ku Lilongwe',
    capstoneScenario:
      'Ofesi yatsopano yamasulira zikalata ku Area 3, Lilongwe yagula kompyuta zisanu. Mukufunika kukhazikitsa kompyuta iliyonse, kulumikiza printer ndi Wi-Fi, ndikuphunzitsa ogwira ntchito mwachidule njira za keyboard shortcuts.',
    capstoneRequirements: [
      'Tsimikizirani kuti Wi-Fi kapena Ethernet yalumikizidwa bwino ndipo time zone ili pa Africa/Blantyre (CAT UTC+2).',
      'Konzani desktop icons ndi taskbar kuti zigwirike mosavuta.',
      'Sonkhanitsani mndandanda wa 10 keyboard shortcuts zothandiza ofesi.'
    ],
    capstoneDeliverables: ['Checklist ya Setup ya Kompyuta', 'Chikalata cha Keyboard Shortcuts za Ofesi'],
    lessonsSpec: [
      {
        slug: 'computer-basics',
        title: 'Ziwalo za Kompyuta, Mouse ndi Keyboard',
        duration: '20 min',
        introduction:
          'Kompyuta ikhoza kuoneka yovuta poyamba, koma ili ndi ziwalo zingapo zosavuta kumvetsa. Tikadziwa ntchito ya mouse, keyboard, ndi screen, timatha kuyendetsa pulogalamu iliyonse.',
        objectives: [
          'Kusiyanitsa desktop PC ndi laptop.',
          'Kudziwa kugwiritsa ntchito Left-Click, Right-Click, Double-Click, ndi Scroll Wheel.',
          'Kudziwa makiyi ofunikira pa keyboard monga Enter, Backspace, Shift, Caps Lock, ndi Ctrl.'
        ],
        prerequisites: ['Palibe'],
        explanationSections: [
          {
            heading: 'Kusiyanitsa Left-Click ndi Right-Click',
            body: 'Dinani batani la kumanzere (Left-Click) kamodzi kuti musankhe chinthu, kapena kawiri mwachangu (Double-Click) kuti mutsegule folder kapena pulogalamu. Batani la kumanja (Right-Click) limatsegula menyu ya zosankha (Context Menu) monga Copy, Paste, kapena Rename.'
          },
          {
            heading: 'Makiyi Ofunika pa Keyboard',
            body: 'Spacebar imasiya mpata pakati pa mawu, Enter imatsegula kapena kupita pa mzere wotsatira, Backspace imafufuta chilembo chammbuyo, ndipo Shift ikagwiridwa limodzi ndi chilembo imapanga chilembo chachikulu (CAPITAL).'
          }
        ],
        terminology: [
          { term: 'Cursor / Pointer', english: 'Mouse Cursor', chichewa: 'Muvi waung’ono pa screen womwe umatsatira kuyenda kwa mouse.' },
          { term: 'Desktop', english: 'Desktop Screen', chichewa: 'Tsamba loyamba la kompyuta mukangoyatsa pomwe pamakhala ma icon.' },
          { term: 'Touchpad', english: 'Laptop Touchpad', chichewa: 'Bokosi lathyathyathya pansi pa keyboard ya laptop lomwe limagwira ntchito ngati mouse.' }
        ],
        syntaxNotes: 'Shortcuts: Ctrl + C (Copy), Ctrl + X (Cut), Ctrl + V (Paste), Ctrl + Z (Undo — bweza mmbuyo).',
        codeExample: `const shortcuts = [
  { key: "Ctrl + C", ntchito: "Kukopera mawu kapena file (Copy)" },
  { key: "Ctrl + V", ntchito: "Kumata zomwe mwakopera (Paste)" },
  { key: "Ctrl + Z", ntchito: "Kubwezera mmbuyo zomwe mwalakwitsa (Undo)" },
  { key: "Ctrl + S", ntchito: "Kusunga chikalata (Save)" }
];

shortcuts.forEach(s => console.log(s.key + " -> " + s.ntchito));`,
        lineByLine: [
          { line: 'const shortcuts = [...];', meaning: 'Ikupanga mndandanda wa ma keyboard shortcuts ofunika kwambiri.' },
          { line: 'shortcuts.forEach(...)', meaning: 'Ikudutsa pa shortcut iliyonse ndikutulutsa ntchito yake.' }
        ],
        expectedOutput: `Ctrl + C -> Kukopera mawu kapena file (Copy)
Ctrl + V -> Kumata zomwe mwakopera (Paste)
Ctrl + Z -> Kubwezera mmbuyo zomwe mwalakwitsa (Undo)
Ctrl + S -> Kusunga chikalata (Save)`,
        practicalDemo: {
          scenarioTitle: 'Kuyesa Liwiro la Keyboard Shortcut mu Ofesi',
          steps: [
            'Gwiritsani ntchito Ctrl + C pa mawu osankhidwa.',
            'Pitani pa malo atsopano ndipo dinani Ctrl + V.',
            'Ngati mwakopera molakwika, dinani Ctrl + Z nthawi yomweyo.'
          ],
          code: `let zolemba = "Lipoti la Mwezi wa May - Blantyre";
let clipboard = zolemba;
console.log("Chasungidwa mu clipboard:", clipboard);`
        },
        commonMistakes: [
          'Kusiya Caps Lock ili ON ndikuyesa kulemba password (ma password amasiyanitsa zilembo zazikulu ndi zazing’ono).',
          'Kuzimitsa kompyuta pokoka chingwe kapena kukanikiza power button kwa nthawi yaitali m’malo mogwiritsa ntchito Shut Down.'
        ],
        troubleshooting: [
          { symptom: 'Mouse pointer sukuyenda pa screen', cause: 'USB ya mouse sinakhale bwino kapena battery ya wireless mouse yatha.', fix: 'Chotsani ndi kuikanso USB kapena sinthani battery.' }
        ],
        exercises: [
          {
            prompt: 'Onjezani shortcut ya Alt + Tab ("Kusintha pakati pa mapulogalamu otseguka") ku array ya pamwambapa ndi kuiprinta.',
            solution: `const extra = { key: "Alt + Tab", ntchito: "Kusintha pakati pa mapulogalamu otseguka" };\nconsole.log(extra.key + " -> " + extra.ntchito);`
          }
        ],
        quiz: [
          {
            question: 'Ndi keyboard shortcut iti yomwe imabwezera mmbuyo chinthu chomwe mungochita kumene (Undo)?',
            options: ['Ctrl + C', 'Ctrl + Z', 'Ctrl + V', 'Alt + F4'],
            correctIndex: 1,
            explanation: 'Ctrl + Z imabwerera mmbuyo gawo limodzi ngati mwachotsa kapena kusintha chinthu molakwika.'
          }
        ],
        assessment: {
          title: 'Mayeso a Ziwalo ndi Shortcuts',
          prompt: 'Lembani ndandanda ya makiyi anayi omwe mungagwiritse ntchito pokopera file kuchoka ku Downloads kupita ku Documents.',
          passingCriteria: ['Tchulani Ctrl+C kapena Ctrl+X', 'Tchulani Ctrl+V', 'Fotokozani ntchito ya Backspace kapena Delete']
        },
        furtherReading: ['Microsoft Support: Windows Keyboard Shortcuts Guide'],
        references: [{ label: 'Microsoft Support: Keyboard shortcuts in Windows', url: 'https://support.microsoft.com/en-us/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec', type: 'Research Reference' }]
      },
      {
        slug: 'typing-and-navigation',
        title: 'Touch Typing, Multitasking & Display Settings',
        duration: '25 min',
        introduction:
          'Tikamvetsa momwe tingagwiritsire ntchito mapulogalamu angapo nthawi imodzi (Multitasking), kulemba mosayang’ana keyboard (Touch Typing), ndi kusintha kuwala kwa screen, ntchito imayenda mwachangu.',
        objectives: [
          'Kuyika zala pa Home Row (ASDF ndi JKL;).',
          'Kugwiritsa ntchito Alt + Tab ndi Windows Split Screen (Win + Left/Right Arrow).',
          'Kusintha Brightness, Night Light, ndi Power Saving settings.'
        ],
        prerequisites: ['Ziwalo za Kompyuta'],
        explanationSections: [
          {
            heading: 'Home Row Typing Technique',
            body: 'Kuti mulembe mwachangu popanda kutopa, ikani zala zanu za kumanzere pa A-S-D-F ndipo za kumanja pa J-K-L-;. Zala zazikulu (thumbs) zimakhala pa Spacebar.'
          }
        ],
        terminology: [
          { term: 'WPM', english: 'Words Per Minute', chichewa: 'Mlingo wowerengera liwiro la munthu polemba pa keyboard.' },
          { term: 'Split Screen / Snap', english: 'Window Snapping', chichewa: 'Kugawa screen pakati kuti muone mapulogalamu awiri nthawi imodzi.' }
        ],
        syntaxNotes: 'Home Row: [A][S][D][F] — [J][K][L][;] | Split screen: Windows Key + Left/Right Arrow.',
        codeExample: `const mawuOlembedwa = 180;
const mphindi = 4;
const wpm = Math.round(mawuOlembedwa / mphindi);
console.log("Liwiro lanu la typing:", wpm, "WPM");
console.log(wpm >= 40 ? "Bwino kwambiri pa ntchito ya ofesi!" : "Pitilizani kuyeserera tsiku ndi tsiku.");`,
        lineByLine: [{ line: 'const wpm = Math.round(mawuOlembedwa / mphindi);', meaning: 'Imawerengera mawu pa mphindi (WPM) kuchokera pa ntchito yomwe mwalemba.' }],
        expectedOutput: `Liwiro lanu la typing: 45 WPM
Bwino kwambiri pa ntchito ya ofesi!`,
        practicalDemo: {
          scenarioTitle: 'Kugawa Screen Pakati Pokopera Deta kuchoka ku PDF kupita ku Excel',
          steps: ['Tsegulani PDF yanu ndikukanikiza Win + Left Arrow.', 'Sankhani Excel kudzanja lamanja pogwiritsa ntchito Win + Right Arrow.'],
          code: `console.log("Left Half: Chikalata cha Invoice | Right Half: Excel Sheet");`
        },
        commonMistakes: ['Kulemba ndi chala chimodzi chokha (hunt-and-peck), zomwe zimachedwetsa ntchito za ofesi.'],
        troubleshooting: [{ symptom: 'Zilembo pa screen zikuoneka zing’ono kwambiri', cause: 'Display scale ili pa 100% pa high-DPI screen.', fix: 'Pitani ku Settings -> Display -> Scale ndikuyika pa 125%.' }],
        exercises: [{ prompt: 'Werengerani WPM ngati munthu walemba mawu 240 m’mphindi 5.', solution: `console.log(240 / 5 + " WPM");` }],
        quiz: [{ question: 'Kodi WPM imatanthauza chiyani?', options: ['Windows Power Mode', 'Words Per Minute', 'Web Page Manager'], correctIndex: 1, explanation: 'WPM ndi Words Per Minute — muyeso wa liwiro la typing.' }],
        assessment: { title: 'Kuyeza Liwiro ndi Split Screen', prompt: 'Fotokozani mmene Win + Arrow ikupititsira patsogolo luso la data entry.', passingCriteria: ['Kufotokoza Split Screen bwino'] },
        furtherReading: ['Home Row Typing Guide'],
        references: [{ label: 'Microsoft Windows Snap Windows Guide', url: 'https://support.microsoft.com/en-us/windows/snap-your-windows-885a9b1e-a983-a3b1-16cd-c531795e6241', type: 'Research Reference' }]
      },
      {
        slug: 'peripherals-and-networking',
        title: 'Kulumikiza Printers, Projectors, Bluetooth & Wi-Fi',
        duration: '25 min',
        introduction:
          'Ku ofesi kapena ku sukulu ya sekondale, nthawi zambiri mumafunika kulumikiza laptop ku projector, kusindikiza (print) makalata, kapena kugwiritsa ntchito Airtel/TNM router Wi-Fi.',
        objectives: ['Kusankha Duplicate vs Extend pa Projector (Win + P).', 'Kuyika ndi kugwiritsa ntchito Print Dialog (Copies, Orientation, PDF Export).', 'Kulumikiza Wi-Fi ndi kuzindikira zovuta za network.'],
        prerequisites: ['Touch Typing & Navigation'],
        explanationSections: [
          {
            heading: 'Display Projection Modes (Win + P)',
            body: 'Duplicate imasonyeza zomwe zili pa laptop yanu chimodzimodzi pa projector; Extend imakulitsa screen kuti muziwonetsa ma slides pa projector pamene inu mukuyang’ana manotsi anu pa laptop.'
          }
        ],
        terminology: [
          { term: 'HDMI / VGA', english: 'Video Cables', chichewa: 'Zingwe zolumikizira laptop ku projector kapena TV.' },
          { term: 'Driver', english: 'Device Driver', chichewa: 'Pulogalamu yothandiza Windows kapena macOS kudziwa momwe ingalankhulire ndi printer.' }
        ],
        syntaxNotes: 'Projection menu: Win + P | Print Dialog: Ctrl + P.',
        codeExample: `const printJob = {
  document: "Kalata ya Ganyu - Lilongwe",
  pages: 4,
  copies: 3,
  printToPdf: false
};
console.log("Total sheets needed:", printJob.pages * printJob.copies);`,
        lineByLine: [{ line: 'printJob.pages * printJob.copies', meaning: 'Imawerengera mapepala onse ofunikira mu printer tray.' }],
        expectedOutput: `Total sheets needed: 12`,
        practicalDemo: {
          scenarioTitle: 'Kusunga Chikalata ngati PDF ngati Printer Ilibe Ink',
          steps: ['Dinani Ctrl + P.', 'Pa Printer Name sankhani "Microsoft Print to PDF".', 'Dinani Print ndikusunga mu folder ya Documents.'],
          code: `console.log("PDF yasungidwa pa Documents/kalata.pdf");`
        },
        commonMistakes: ['Kuiwala kusintha Printer kuchoka pa "Save as PDF" kupita ku printer yeniyeni mukafuna kusindikiza mapepala.'],
        troubleshooting: [{ symptom: 'Projector ikulemba "No Signal"', cause: 'HDMI sinakhale bwino kapena source sinasankhidwe pa projector.', fix: 'Dinani Win + P ndi kusankha Duplicate, kenako dinani Source button pa projector.' }],
        exercises: [{ prompt: 'Sinthanitsani printJob kukhala copies: 5 ndi pages: 6 ndi kuona total sheets.', solution: `console.log(5 * 6);` }],
        quiz: [{ question: 'Mukafuna kuonetsa ma slides okha pa projector pamene inu mukuona zolemba zanu pa laptop, musankhe chiyani pa Win + P?', options: ['PC screen only', 'Duplicate', 'Extend'], correctIndex: 2, explanation: 'Extend imakugawirani screen kukhala ziwiri zosiyana.' }],
        assessment: { title: 'Kuwongolera Printer & Projector', prompt: 'Fotokozani njira ziwiri zosungira chikalata kukhala PDF chisanasindikizidwe.', passingCriteria: ['Export PDF kapena Ctrl+P -> Print to PDF'] },
        furtherReading: ['Windows Printing & Display Docs'],
        references: [{ label: 'Microsoft Support: Connect to a Projector', url: 'https://support.microsoft.com/en-us/windows/set-up-dual-monitors-in-windows-3d5c15dc-cc63-d850-aeb6-b41778147554', type: 'Research Reference' }]
      },
      {
        slug: 'workplace-productivity-workflow',
        title: 'Workflow ya Ofesi: Cloud Backup, Accessibility & Ergonomics',
        duration: '25 min',
        introduction:
          'Akatswiri ogwira ntchito pa kompyuta amasamala za thanzi lawo (ergonomics), amasunga mabackup a ntchito yawo pa Google Drive kapena OneDrive, ndipo amagwiritsa ntchito zida za Accessibility.',
        objectives: ['Kuzindikira ergonomic posture yopewa kupweteka msana ndi maso.', 'Kugwiritsa ntchito Cloud Sync (Google Drive / OneDrive) kupewa kutaya deta magetsi akamadzimitsa.', 'Kukonza user accounts za ofesi.'],
        prerequisites: ['Peripherals & Networking'],
        explanationSections: [
          {
            heading: 'Kusunga Deta Magetsi Akamazima (Power Cuts Resilience)',
            body: 'Ku Malawi, magetsi a ESCOM amatha kuzima mwadzidzidzi. Gwiritsani ntchito laptop yokhala ndi battery labwino kapena UPS pa desktop, ndipo ikani AutoSave pa ON kapena sungani pa Google Drive.'
          }
        ],
        terminology: [
          { term: 'Ergonomics', english: 'Workplace Ergonomics', chichewa: 'Kukonza mpando, tebulo, ndi screen kuti zisavulaze thupi kapena maso.' },
          { term: 'AutoSave / Cloud Sync', english: 'Automatic Cloud Synchronization', chichewa: 'Kusunga zikalata pa intaneti mwangwiro zikamasinthidwa.' }
        ],
        syntaxNotes: '20-20-20 Rule: Mphindi 20 zilizonse, yang’anani chinthu cha patali kwa masekondi 20.',
        codeExample: `const backupStatus = {
  localSaved: true,
  usbFlashBackup: true,
  googleDriveSync: true
};
const isSafe = backupStatus.localSaved && (backupStatus.usbFlashBackup || backupStatus.googleDriveSync);
console.log("Deta yanu ili yotetezedwa (3-2-1 readiness):", isSafe);`,
        lineByLine: [{ line: 'backupStatus.localSaved && ...', meaning: 'Ikutsimikiza kuti pali kopera ziwiri kapena zitatu pa malo osiyana.' }],
        expectedOutput: `Deta yanu ili yotetezedwa (3-2-1 readiness): true`,
        practicalDemo: {
          scenarioTitle: 'Kukhazikitsa Folder ya Auto-Backup ku Ofesi',
          steps: ['Pangani folder ya "Reports_2026" mkati mwa OneDrive kapena Google Drive.', 'Onani chizindikiro cha green tick chotsimikizira kuti yasungidwa pa cloud.'],
          code: `console.log("Backup checklist complete for Lilongwe office.");`
        },
        commonMistakes: ['Kusunga ntchito yofunika kwambiri pa USB flash imodzi yokha yomwe ikhoza kuonongeka kapena kutayika.'],
        troubleshooting: [{ symptom: 'Kompyuta ikuzizira kapena kutentha kwambiri', cause: 'Mpweya wa cooling fan watsekedwa ndi fumbi kapena matelesi.', fix: 'Ikani laptop pa tebulo lolimba, osati pa kama.' }],
        exercises: [{ prompt: 'Onjezani check kuti battery ili pamwamba pa 30% musanayambe presentation.', solution: `const battery = 65; console.log(battery > 30 ? "Ready" : "Plug charger");` }],
        quiz: [{ question: 'Chifukwa chiyani musayike laptop pa kama mukamaigwiritsa ntchito kwa nthawi yaitali?', options: ['Screen imasintha mtundu', 'Imatseka mabowo a mpweya oziziritsa CPU', 'Wi-Fi siyimayenda'], correctIndex: 1, explanation: 'Laptop imafuna mpweya wozizira pansi; nsalu imatseka cooling vents.' }],
        assessment: { title: 'Dongosolo la Backup ya Ofesi', prompt: 'Fotokozani 3-2-1 backup strategy kwa kampani yaing’ono ku Blantyre.', passingCriteria: ['Makope 3, malo osiyana 2, backup imodzi kunja kwa ofesi (cloud)'] },
        furtherReading: ['Digital Ergonomics Guide'],
        references: [{ label: 'Microsoft Windows Accessibility & Ease of Access', url: 'https://support.microsoft.com/en-us/windows/windows-accessibility-features-58325f2d-2491-45ab-9c9a-9f639f39a17f', type: 'Research Reference' }]
      }
    ]
  }),

  // 2. MICROSOFT WORD
  buildLiteracyCourse({
    slug: 'microsoft-word',
    title: 'Microsoft Word',
    chichewaTitle: 'Microsoft Word: Kulemba ndi Kukonza Zikalata',
    tagline: 'Lembani makalata a ntchito, ma CV, malipoti, ndi mabuku okhala ndi Table of Contents yokonzedwa mwaukadaulo.',
    description:
      'Phunzirani Microsoft Word kuyambira kugwiritsa ntchito fonts ndi paragraphs mpaka Styles, Mail Merge, Headers/Footers, ndi Track Changes.',
    icon: 'bi-file-earmark-word',
    sandboxType: 'html',
    estimatedHours: 20,
    prerequisites: ['Computer Literacy'],
    objectives: [
      'Kulemba ndi kukonza kalata ya ntchito, CV, ndi invoice yokhala ndi ma table okongola.',
      'Kugwiritsa ntchito Heading 1/2 Styles kupanga Automatic Table of Contents.',
      'Kugwiritsa ntchito Margins, Page Numbers, Headers, ndi Footers.',
      'Kugwira ntchito limodzi ndi anzanu pogwiritsa ntchito Comments ndi Track Changes.'
    ],
    relatedCourses: ['computer-literacy-basics', 'microsoft-excel', 'microsoft-powerpoint'],
    sourceIds: ['microsoft-support'],
    capstoneTitle: 'Lipoti la Chaka ndi Kalata Yofunsira Ntchito ku Malawi',
    capstoneScenario:
      'Mukukonzekera kulemba lipoti la NGO yokhudza madzi aukhondo m’boma la Dedza pamodzi ndi Cover Page, Table of Contents, Table ya bajeti, ndi Page Numbers.',
    capstoneRequirements: [
      'Gwiritsani ntchito Heading 1 ndi Heading 2 pa mitu yonse.',
      'Ikani Page Numbers pansi (Footer) kuyambira tsamba lachiwiri.',
      'Ikani table yosonyeza mabowo a madzi ndi ndalama za MWK.',
      'Sungani chikalatacho ngati DOCX komanso PDF.'
    ],
    capstoneDeliverables: ['NGO_Dedza_Water_Report.docx', 'NGO_Dedza_Water_Report.pdf'],
    lessonsSpec: [
      {
        slug: 'formatting-documents',
        title: 'Kukonza Mawu, Paragraphs ndi Alignment mu Word',
        duration: '25 min',
        sandboxType: 'html',
        introduction:
          'Microsoft Word ndi pulogalamu yoyamba padziko lonse yolembera zikalata. Chikalata chabwino sichingokhala ndi mawu olondola okha — chimayenera kukhala chosalala, chosavuta kuwerenga, komanso cholunjika.',
        objectives: ['Kusankha font yaukhondo (Calibri, Segoe UI, kapena Times New Roman 11–12pt).', 'Kugwiritsa ntchito Bold, Italic, Underline, Bullets, ndi Line Spacing (1.15 kapena 1.5).', 'Kusiyanitsa Left, Center, Right, ndi Justify alignment.'],
        prerequisites: ['Computer Literacy'],
        explanationSections: [
          {
            heading: 'Formatting ya Kalata ya Ntchito (Business Letter)',
            body: 'Pa makalata a ofesi ku Malawi, gwiritsani ntchito font yowerengeka ya size 11 kapena 12, line spacing ya 1.15, ndipo siyani space pakati pa ndime. Musagwiritse ntchito mitundu yambiri kapena ma font okongoletsedwa kwambiri pa kalata ya ntchito.'
          }
        ],
        terminology: [
          { term: 'Font', english: 'Typeface / Font', chichewa: 'Maonekedwe a zilembo (mwachitsanzo Calibri kapena Times New Roman).' },
          { term: 'Line Spacing', english: 'Line Spacing', chichewa: 'Mtunda pakati pa mzere umodzi ndi wotsatira.' },
          { term: 'Margins', english: 'Page Margins', chichewa: 'Mpata woyera womwe umakhala m’mbali mwa pepala.' }
        ],
        syntaxNotes: 'Word Shortcuts: Ctrl+B (Bold), Ctrl+I (Italic), Ctrl+E (Center), Ctrl+J (Justify), Ctrl+L (Left Align).',
        codeExample: `<article style="max-width:540px;font-family:Georgia,serif;padding:24px;border:1px solid #cbd5e1;line-height:1.6;">
  <p style="text-align:right;margin:0;">P.O. Box 30120<br>Lilongwe, Malawi</p>
  <h2 style="margin-top:20px;font-size:18px;text-decoration:underline;">PEMPHO LA NTCHITO YA WEB DEVELOPER</h2>
  <p style="text-align:justify;">Okondedwa Bwana kapena Mai, ndikulemba kalatayi kufunsira ntchito ku kampani yanu...</p>
</article>`,
        lineByLine: [{ line: 'text-align: justify;', meaning: 'Ikufanana ndi Justify alignment mu Word kuti mbali zonse za ndime zikhale zolunjika.' }],
        expectedOutput: `Tsamba lokonzeka la kalata yokhala ndi adiresi kudzanja lamanja, mutu wolembedwa pansi, ndi ndime yolunjika.`,
        practicalDemo: {
          scenarioTitle: 'Kukonza CV Yoyamba ya M’malawi',
          steps: ['Ikani dzina lanu pamwamba pa font size 18 Bold.', 'Gwiritsani ntchito Bullet points kufotokoza luso lanu (Skills) ndi Education.'],
          code: `<div style="font-family:sans-serif;padding:12px;">
  <h3 style="margin-bottom:4px;">Chisomo Banda</h3>
  <p style="color:#475569;margin-top:0;">Blantyre | +265 999 000 111</p>
  <strong>Luso (Skills):</strong>
  <ul><li>Microsoft Word &amp; Excel</li><li>Chichewa &amp; English Translation</li></ul>
</div>`
        },
        commonMistakes: ['Kugwiritsa ntchito Spacebar mobwerezabwereza kuyika mawu pakati pa tsamba m’malo mwa Center Align button (Ctrl + E).'],
        troubleshooting: [{ symptom: 'Mawu akusokonekera akatsegulidwa pa kompyuta ina', cause: 'Mwasunga monga .docx yokhala ndi font yapadera kapena m’kugwiritsa ntchito spaces.', fix: 'Gwiritsani ntchito standard fonts ndipo ngati mukutumiza kudzera pa email, Export as PDF.' }],
        exercises: [{ prompt: 'Sinthani mutu wa kalata pamwambapa kuti ukhale pakati (text-align: center).', solution: `<h2 style="text-align:center;">PEMPHO LA NTCHITO</h2>` }],
        quiz: [{ question: 'Ndi njira iti yoyenera yoyikira mutu wa chikalata pakati pa tsamba mu Microsoft Word?', options: ['Kanikizani Spacebar nthawi 25', 'Gwiritsani ntchito Center Align (Ctrl + E)', 'Sinthani Page Margins'], correctIndex: 1, explanation: 'Center Align (Ctrl + E) imayika mawu pakati molondola ngakhale paper size itasinthidwa.' }],
        assessment: { title: 'Kulemba Kalata ya Ntchito', prompt: 'Lembani kalata ya ntchito yokhala ndi 1-inch margins, Calibri 11pt, ndi Justify alignment.', passingCriteria: ['No manual spacing alignment'] },
        furtherReading: ['Microsoft Support: Create a Word Document'],
        references: [{ label: 'Microsoft Support: Word Basic Tasks', url: 'https://support.microsoft.com/en-us/office/basic-tasks-in-word-87b3243c-b0bf-4a29-82aa-09a681999fdc', type: 'Research Reference' }]
      },
      {
        slug: 'tables-images-and-layouts',
        title: 'Ma Tables, Zithunzi ndi Page Setup (Margins & Orientation)',
        duration: '25 min',
        sandboxType: 'html',
        introduction: 'Ma invoice, ma timetable a sukulu, ndi malipoti amafuna ma table ndi zithunzi zopangidwa bwino popanda kuphwanya mawonekedwe a tsamba.',
        objectives: ['Kupanga ndi kukonza Tables (Merge Cells, Shading, Borders).', 'Kugwiritsa ntchito Text Wrapping pa zithunzi (Square, Tight, In Line).', 'Kusintha Portrait ndi Landscape Orientation pogwiritsa ntchito Section Breaks.'],
        prerequisites: ['Word Formatting Basics'],
        explanationSections: [
          {
            heading: 'Section Breaks pa Portrait & Landscape',
            body: 'Ngati lipoti lanu lili ndi masamba a Portrait, koma mukufuna tsamba limodzi la tebulo lalikulu likhale Landscape, ikani Layout -> Breaks -> Next Page musanasinthe Orientation.'
          }
        ],
        terminology: [
          { term: 'Merge Cells', english: 'Merge Table Cells', chichewa: 'Kuphatikiza mabokosi angapo mu table kukhala bokosi limodzi.' },
          { term: 'Text Wrapping', english: 'Image Text Wrap', chichewa: 'Momwe mawu amayendera kuzungulira chithunzi.' }
        ],
        syntaxNotes: 'Insert -> Table -> Drag Rows & Columns | Picture Format -> Wrap Text -> Square.',
        codeExample: `<table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:14px;">
  <tr style="background:#0d6efd;color:#fff;">
    <th style="padding:8px;border:1px solid #cbd5e1;text-align:left;">Katundu</th>
    <th style="padding:8px;border:1px solid #cbd5e1;text-align:right;">Mtengo (MWK)</th>
  </tr>
  <tr>
    <td style="padding:8px;border:1px solid #cbd5e1;">A4 Ream Paper</td>
    <td style="padding:8px;border:1px solid #cbd5e1;text-align:right;">14,500</td>
  </tr>
</table>`,
        lineByLine: [{ line: 'border-collapse: collapse;', meaning: 'Ikufanana ndi Word Table Borders yaukhondo popanda mizere iwiri.' }],
        expectedOutput: `Table yokhala ndi header ya buluu ndi mtengo wolunjika kumanja.`,
        practicalDemo: {
          scenarioTitle: 'Kupanga Timetable ya Sukulu ya Sekondale',
          steps: ['Insert Table ya 6 Columns (Days) ndi 6 Rows (Periods).', 'Phatikizani row ya pakati kukhala "BREAK TIME".'],
          code: `<div>Monday | Tuesday | Wednesday | Thursday | Friday</div>`
        },
        commonMistakes: ['Kugwiritsa ntchito Enter mobwerezabwereza kuti mupite pa tsamba lotsatira m’malo mwa Page Break (Ctrl + Enter).'],
        troubleshooting: [{ symptom: 'Chithunzi sichikufuna kusunthika m’chikalata', cause: 'Wrap Text ili pa "In Line with Text".', fix: 'Dinani pa chithunzi -> Wrap Text -> Square.' }],
        exercises: [{ prompt: 'Onjezani row ina mu table ya pamwambapa ya "Printer Toner - MWK 85,000".', solution: `<tr><td>Printer Toner</td><td>85,000</td></tr>` }],
        quiz: [{ question: 'Kodi Ctrl + Enter mu Microsoft Word imachita chiyani?', options: ['Imaimitsa pulogalamu', 'Imapanga Page Break yoyenera', 'Imasunga PDF'], correctIndex: 1, explanation: 'Ctrl+Enter imayika Page Break yomwe simasokonezeka ngakhale mulembepo mawu ambiri.' }],
        assessment: { title: 'Invoice Table mu Word', prompt: 'Pangani table ya invoice yokhala ndi Merge Cells pamutu wake.', passingCriteria: ['Ma column olondola ndi totals'] },
        furtherReading: ['Microsoft Support: Insert a Table'],
        references: [{ label: 'Microsoft Support: Tables in Word', url: 'https://support.microsoft.com/en-us/office/insert-a-table-a138f745-73ef-4879-b99a-2f3d38be612a', type: 'Research Reference' }]
      },
      {
        slug: 'styles-toc-and-headers',
        title: 'Styles, Automatic Table of Contents ndi Page Numbers',
        duration: '25 min',
        sandboxType: 'html',
        introduction: 'Mabuku a ku college kapena malipoti akuluakulu samalemba Table of Contents ndi manja. Tikagwiritsa ntchito Heading 1 ndi Heading 2 Styles, Word imadzilembera yokha masamba onse.',
        objectives: ['Kuyika Heading 1, Heading 2, ndi Normal Styles.', 'Kuyika Automatic Table of Contents kuchokera pa References tab.', 'Kugwiritsa ntchito Different First Page pa Cover Page kuti isakhale ndi Page Number.'],
        prerequisites: ['Tables & Layouts'],
        explanationSections: [
          {
            heading: 'References -> Table of Contents',
            body: 'Mukasankha mutu wa gawo ndi kuupatsa Heading 1, pitani ku References -> Table of Contents -> Automatic Table. Ngati mwasintha tsamba, dinani Update Table -> Update entire table.'
          }
        ],
        terminology: [
          { term: 'Styles', english: 'Document Styles', chichewa: 'Zitsanzo zokonzedweratu za mitu ndi ndime zomwe zimapereka umphumphu ku chikalata.' },
          { term: 'TOC', english: 'Table of Contents', chichewa: 'Mndandanda wa mitu ndi manambala a masamba kuchiyambi kwa buku.' }
        ],
        syntaxNotes: 'Home -> Styles -> Heading 1 / Heading 2 | References -> Table of Contents.',
        codeExample: `<div style="font-family:sans-serif;border:1px solid #cbd5e1;padding:14px;">
  <h3 style="margin-top:0;">Table of Contents</h3>
  <div style="display:flex;justify-content:space-between;"><span>1. Chiyambi (Heading 1)</span><span>1</span></div>
  <div style="display:flex;justify-content:space-between;padding-left:16px;"><span>1.1 Cholinga (Heading 2)</span><span>2</span></div>
  <div style="display:flex;justify-content:space-between;"><span>2. Bajeti ya Pulojekiti (Heading 1)</span><span>4</span></div>
</div>`,
        lineByLine: [{ line: 'padding-left: 16px;', meaning: 'Ikusonyeza momwe Heading 2 imalowera mkati pansi pa Heading 1 mu Table of Contents.' }],
        expectedOutput: `Mndandanda wa mitu yolumikizidwa ndi manambala a masamba.`,
        practicalDemo: {
          scenarioTitle: 'Kuyika Header ya Dzina la Kampani ndi Page Numbers',
          steps: ['Double-click pamwamba pa tsamba kuti mutsegule Header.', 'Chongani "Different First Page" kuti Cover Page isakhale ndi nambala.'],
          code: `<header style="border-bottom:1px solid #94a3b8;padding-bottom:6px;display:flex;justify-content:space-between;"><span>Lipoti la Zaulimi 2026</span><span>Tsamba 2</span></header>`
        },
        commonMistakes: ['Kuyesa kulemba mizere ya madontho (".........") ndi manja mu Table of Contents.'],
        troubleshooting: [{ symptom: 'Word ikuti "No table of contents entries found"', cause: 'Simunagwiritse ntchito Heading 1 / Heading 2 Styles.', fix: 'Sankhani mitu yanu ndi kuyika Heading 1 kapena Heading 2.' }],
        exercises: [{ prompt: 'Onjezani mutu wina mu TOC ya pamwambapa: "3. Zotsatira ...... 6".', solution: `<div><span>3. Zotsatira</span><span>6</span></div>` }],
        quiz: [{ question: 'Kuti Microsoft Word ipange Automatic Table of Contents, muyenera kuyika chiyani pa mitu yanu?', options: ['Bold ndi Underline yokha', 'Heading Styles (Heading 1, Heading 2)', 'Text Color'], correctIndex: 1, explanation: 'Word imafufuza Heading Styles popanga Table of Contents.' }],
        assessment: { title: 'Automatic TOC Assessment', prompt: 'Fotokozani momwe mungachotsere page number pa Cover Page yokha.', passingCriteria: ['Tchulani Different First Page option'] },
        furtherReading: ['Microsoft Support: Insert a Table of Contents'],
        references: [{ label: 'Microsoft Support: Table of Contents', url: 'https://support.microsoft.com/en-us/office/insert-a-table-of-contents-882e8564-0edb-435e-84b5-1d8552ccf0c0', type: 'Research Reference' }]
      },
      {
        slug: 'mail-merge-and-review',
        title: 'Mail Merge, Track Changes ndi Ukadaulo wa Ofesi',
        duration: '25 min',
        sandboxType: 'javascript',
        introduction:
          'Pamene bungwe likufuna kutumiza makalata kapena ma certificate kwa anthu 200 osiyanasiyana, Mail Merge imakuthandizani kulemba kalata imodzi ndikuiphatikiza ndi mndandanda wa Excel.',
        objectives: ['Kumvetsa Mail Merge (Main Document + Excel Recipients List).', 'Kugwiritsa ntchito Track Changes ndi Comments pakufufuza chikalata cha gulu.', 'Kugwiritsa ntchito Spelling & Grammar ndi Word Count.'],
        prerequisites: ['Styles & Table of Contents'],
        explanationSections: [
          {
            heading: 'Ntchito ya Mail Merge ku Sukulu ndi Mabizinesi',
            body: 'Mwachitsanzo, Head Teacher akafuna kusindikiza ma report card 300 a ophunzira, amalemba template mu Word okhala ndi <<Dzina>>, <<Kalasi>>, <<Mphambu>>, ndipo Excel imapereka mayina onse nthawi imodzi.'
          }
        ],
        terminology: [
          { term: 'Mail Merge', english: 'Mail Merge', chichewa: 'Njira yophatikizira kalata ya Word ndi deta ya Excel kupanga makalata ambiri nthawi imodzi.' },
          { term: 'Track Changes', english: 'Track Changes', chichewa: 'Chida chosonyeza aliyense zomwe mwasintha kapena kuwonjezera m’chikalata.' }
        ],
        syntaxNotes: 'Mailings -> Start Mail Merge -> Select Recipients -> Insert Merge Field -> Finish & Merge.',
        codeExample: `const ophunzira = [
  { dzina: "Thandiwe Phiri", kalasi: "Form 4", mphambu: 88 },
  { dzina: "Peter Nkhoma", kalasi: "Form 4", mphambu: 79 }
];

ophunzira.forEach(o => {
  console.log(\`Kalata ya \${o.dzina} (\${o.kalasi}): Mwapambana ndi \${o.mphambu}%.\`);
});`,
        lineByLine: [{ line: 'ophunzira.forEach(...)', meaning: 'Ikufanizira mmene Mail Merge imatulutsira kalata imodzi pa munthu aliyense wa mu Excel.' }],
        expectedOutput: `Kalata ya Thandiwe Phiri (Form 4): Mwapambana ndi 88%.
Kalata ya Peter Nkhoma (Form 4): Mwapambana ndi 79%.`,
        practicalDemo: {
          scenarioTitle: 'Kufufuza Lipoti limodzi ndi Manager pogwiritsa ntchito Track Changes',
          steps: ['Pitani ku Review -> Track Changes kuti musintha zomwe zikufunika.', 'Manager amasankha Accept kapena Reject pa kusintha kulikonse.'],
          code: `console.log("Track Changes ON -> 3 edits waiting for manager approval.");`
        },
        commonMistakes: ['Kuitumiza chikalata kwa kasitomala pamene Track Changes ndi Comments zidakali zooneka (Accept All Changes musanasunge PDF).'],
        troubleshooting: [{ symptom: 'Mail Merge fields zikuonetsa <<Dzina>> m’malo mwa dzina lenileni', cause: 'Preview Results sinayatsidwe.', fix: 'Pitani ku Mailings -> Preview Results.' }],
        exercises: [{ prompt: 'Onjezani wophunzira wachitatu m’ndandanda wa Mail Merge ndikutulutsa kalata yake.', solution: `ophunzira.push({ dzina: "Dalitso Banda", kalasi: "Form 3", mphambu: 92 });` }],
        quiz: [{ question: 'Kodi Mail Merge imatenga mayina ndi ma adiresi kuchokera kuti?', options: ['Ku Paint', 'Ku Excel spreadsheet kapena Access table', 'Ku Calculator'], correctIndex: 1, explanation: 'Word Mail Merge nthawi zambiri imagwiritsa ntchito Excel spreadsheet monga Recipients List.' }],
        assessment: { title: 'Certificate Mail Merge Plan', prompt: 'Fotokozani zochita zinayi popanga ma certificate 100 pogwiritsa ntchito Mail Merge.', passingCriteria: ['Template, Excel source, Insert fields, Finish & Merge'] },
        furtherReading: ['Microsoft Support: Use Mail Merge'],
        references: [{ label: 'Microsoft Support: Mail Merge', url: 'https://support.microsoft.com/en-us/office/use-mail-merge-for-bulk-email-letters-labels-and-envelopes-f488ed5b-b849-4c11-9cff-932c49474705', type: 'Research Reference' }]
      }
    ]
  }),

  // 3. MICROSOFT EXCEL
  buildLiteracyCourse({
    slug: 'microsoft-excel',
    title: 'Microsoft Excel',
    chichewaTitle: 'Microsoft Excel: Ma Formula, Chati ndi Kusanja Deta',
    tagline: 'Werengerani ndalama za bizinesi, malipiro a antchito, ma bajeti, ndi ma VLOOKUP mu Excel mwaluso.',
    description:
      'Phunzirani Excel kuyambira ma cell references ndi SUM/AVERAGE mpaka IF, COUNTIF, VLOOKUP/XLOOKUP, Pivot Tables, ndi ma charts a ofesi.',
    icon: 'bi-file-earmark-spreadsheet',
    sandboxType: 'javascript',
    estimatedHours: 24,
    prerequisites: ['Computer Literacy'],
    objectives: [
      'Kumvetsa Rows, Columns, Cell References (A1:B10), ndi Relative vs Absolute ($B$1).',
      'Kugwiritsa ntchito ma formula: =SUM(), =AVERAGE(), =MIN(), =MAX(), =COUNTIF(), ndi =IF().',
      'Kulumikiza matebulo awiri pogwiritsa ntchito =VLOOKUP() kapena =XLOOKUP().',
      'Kupanga Charts, Conditional Formatting, ndi Pivot Tables za malonda.'
    ],
    relatedCourses: ['computer-literacy-basics', 'sql', 'database-fundamentals'],
    sourceIds: ['microsoft-support'],
    capstoneTitle: 'Excel Ledger ya Sitolo ndi Malipiro a Antchito (MWK)',
    capstoneScenario:
      'Sitolo ya hardware ku Mzuzu ikufuna Excel workbook yowerengera malonda a tsiku ndi tsiku, kuchenjeza ofiira ngati katundu watsala pang’ono (IF), ndi kupanga summary ya phindu la mwezi.',
    capstoneRequirements: [
      'Gwiritsani ntchito =SUM() pa Total Sales.',
      'Gwiritsani ntchito =IF(Stock<5, "Oda Katundu", "Okwanira") kuyang’ana katundu.',
      'Gwiritsani ntchito $A$1 absolute reference pa VAT ya 16.5%.',
      'Pangani Column Chart yosonyeza malonda a mwezi uliwonse.'
    ],
    capstoneDeliverables: ['Mzuzu_Hardware_Ledger.xlsx', 'Summary Chart Sheet'],
    lessonsSpec: [
      {
        slug: 'cells-and-basic-formulas',
        title: 'Ma Cell, Rows, Columns ndi =SUM(), =AVERAGE(), =MIN(), =MAX()',
        duration: '25 min',
        introduction:
          'Formula iliyonse mu Microsoft Excel imayamba ndi chizindikiro cha = (Equals sign). Tikaphunzira SUM ndi AVERAGE, sitizikhala tikugwiritsa ntchito calculator posunga mabuku a ndalama.',
        objectives: ['Kudziwa adiresi ya cell (monga B4 = Column B, Row 4).', 'Kulemba =SUM(B2:B6) ndi =AVERAGE(B2:B6).', 'Kukonza manambala kukhala Currency (MWK) ndi Comma style.'],
        prerequisites: ['Computer Literacy'],
        explanationSections: [
          {
            heading: 'Chifukwa chiyani = (Equals Sign) ndi Yofunikira?',
            body: 'Ngati mulemba SUM(A1:A5) opanda = patsogolo, Excel imaona ngati mawu wamba. Mukayika =SUM(A1:A5), Excel ikudziwa kuti iyenera kuwerengera nambala.'
          }
        ],
        terminology: [
          { term: 'Cell Range', english: 'Cell Range (e.g. B2:B10)', chichewa: 'Mndandanda wa mabokosi kuyambira B2 mpaka B10.' },
          { term: 'Formula Bar', english: 'Formula Bar', chichewa: 'Mzere wamwamba umene umaonetsa formula yomwe ili mkati mwa cell.' }
        ],
        syntaxNotes: '=SUM(B2:B5) | =AVERAGE(B2:B5) | =MAX(B2:B5) | =MIN(B2:B5)',
        codeExample: `// Kuyesa Excel Formulas mu JavaScript: SUM, AVERAGE, MAX, MIN
const malondaMwk = [24500, 18000, 52000, 31500, 14000]; // Cells B2:B6
const SUM = arr => arr.reduce((a, b) => a + b, 0);
const AVERAGE = arr => SUM(arr) / arr.length;

console.log("=SUM(B2:B6):", SUM(malondaMwk));
console.log("=AVERAGE(B2:B6):", AVERAGE(malondaMwk));
console.log("=MAX(B2:B6):", Math.max(...malondaMwk));
console.log("=MIN(B2:B6):", Math.min(...malondaMwk));`,
        lineByLine: [{ line: 'SUM(malondaMwk)', meaning: 'Ikufanana ndi =SUM(B2:B6) yomwe imaphatikiza ndalama zonse mu column.' }],
        expectedOutput: `=SUM(B2:B6): 140000
=AVERAGE(B2:B6): 28000
=MAX(B2:B6): 52000
=MIN(B2:B6): 14000`,
        practicalDemo: {
          scenarioTitle: 'Kuwerengera Zofunikira za Banja la Mwezi (Budget)',
          steps: ['Lembani Chakudya, Rent, Magetsi, ndi Transport mu Column A.', 'Lembani mitengo mu Column B ndikulemba =SUM(B2:B5) pansi pake.'],
          code: `const bajeti = [85000, 120000, 22000, 35000];
console.log("Bajeti yonse ya mwezi (MWK):", bajeti.reduce((a, b) => a + b, 0));`
        },
        commonMistakes: ['Kuiwala chizindikiro cha = chiyambi cha formula.', 'Kuiwala colon (:) pakati pa range (B2:B6), kulemba (B2;B6) kapena (B2-B6).'],
        troubleshooting: [{ symptom: 'Cell ikuonetsa ######', cause: 'Column ndi yopapatiza kwambiri kuti iwonetse nambala yonse.', fix: 'Double-click pamzere pakati pa ma column headers (monga pakati pa B ndi C) kuti AutoFit ichitike.' }],
        exercises: [{ prompt: 'Pezani =AVERAGE([45, 78, 82, 95]).', solution: `console.log((45+78+82+95)/4);` }],
        quiz: [{ question: 'Formula iliyonse mu Microsoft Excel iyenera kuyamba ndi chiyani?', options: ['#', '=', '$', '@'], correctIndex: 1, explanation: 'Chizindikiro cha = chimauza Excel kuti awerengere formula.' }],
        assessment: { title: 'Budget Sheet Formula Check', prompt: 'Lembani ma formula a Total, Highest Expense, ndi Average kuchokera pa cells C2:C8.', passingCriteria: ['=SUM(C2:C8), =MAX(C2:C8), =AVERAGE(C2:C8)'] },
        furtherReading: ['Microsoft Support: Overview of Formulas in Excel'],
        references: [{ label: 'Microsoft Support: Excel Formulas Overview', url: 'https://support.microsoft.com/en-us/office/overview-of-formulas-in-excel-ecfdc708-9162-49e8-b993-c311f47ca173', type: 'Research Reference' }]
      },
      {
        slug: 'if-and-conditional-logic',
        title: 'Zisankho mu Excel (=IF, =COUNTIF, =SUMIF) ndi $ Absolute Cell',
        duration: '30 min',
        introduction:
          'Tikamakhala ndi ophunzira 80 kapena katundu 200 m’sitolo, =IF() ndi =COUNTIF() zimadziperekera zokha mayankho monga "Wapambana" / "Walephera" kapena kuchuluka kwa zinthu zosowa.',
        objectives: ['Kulemba =IF(logical_test, value_if_true, value_if_false).', 'Kugwiritsa ntchito =COUNTIF() ndi =SUMIF().', 'Kumvetsa chifukwa chake timayika $A$1 tikakoka formula (AutoFill).'],
        prerequisites: ['Excel Basic Formulas'],
        explanationSections: [
          {
            heading: 'Absolute Reference ($C$1)',
            body: 'Tikakopera formula pansi pogwiritsa ntchito Fill Handle, Excel imasintha manambala a rows okha. Ngati msonkho wa 16.5% uli mu cell C1 yokha, lembani =B2*$C$1 kuti C1 isasinthe mukakoka.'
          }
        ],
        terminology: [
          { term: 'Absolute Reference', english: 'Locked Cell ($C$1)', chichewa: 'Kutchinga column kapena row ndi $ kuti isasinthe mukakopera formula.' },
          { term: 'Conditional Formatting', english: 'Conditional Formatting', chichewa: 'Kupaka mtundu wofiira kapena wobiriwira mwachangu malinga ndi mtengo wa cell.' }
        ],
        syntaxNotes: '=IF(C2>=50, "Wapambana", "Bwereza") | =COUNTIF(D2:D50, "Lilongwe")',
        codeExample: `const VAT_RATE = 0.165; // $C$1 locked
const items = [
  { dzina: "Ufa 50kg", mtengo: 48000, katundu: 12 },
  { dzina: "Mafuta 5L", mtengo: 19500, katundu: 3 }
];

const IF = (cond, yes, no) => (cond ? yes : no);

items.forEach(item => {
  const withVat = Math.round(item.mtengo * (1 + VAT_RATE));
  const alert = IF(item.katundu < 5, "ODA KATUNDU!", "Okwanira");
  console.log(\`\${item.dzina} | VAT Price: MWK \${withVat} | Status: \${alert}\`);
});`,
        lineByLine: [{ line: 'IF(item.katundu < 5, "ODA KATUNDU!", "Okwanira")', meaning: 'Ikufanana ndendende ndi Excel =IF(D2<5,"ODA KATUNDU!","Okwanira").' }],
        expectedOutput: `Ufa 50kg | VAT Price: MWK 55920 | Status: Okwanira
Mafuta 5L | VAT Price: MWK 22718 | Status: ODA KATUNDU!`,
        practicalDemo: {
          scenarioTitle: 'Kuwerengera Ophunzira Omwe Apambana ndi =COUNTIF',
          steps: ['Ikani =IF(B2>=50,"Pass","Fail") mu Column C.', 'Ikani =COUNTIF(C2:C40,"Pass") pansi pake.'],
          code: `const grades = ["Pass", "Pass", "Fail", "Pass"];
console.log("COUNTIF Pass:", grades.filter(g => g === "Pass").length);`
        },
        commonMistakes: ['Kuiwala quotes pa mawu mkati mwa =IF(B2>=50, "Pass", "Fail") zomwe zimapereka #NAME? error.'],
        troubleshooting: [{ symptom: '#NAME? error mu formula', cause: 'Dzina la function lalembedwa molakwika kapena mawu alibe quotes.', fix: 'Onani kuti mwalemba =IF ndi mawu ali mkati mwa " ".' }],
        exercises: [{ prompt: 'Lembani check ngati bonus ikufunika: ngati malonda > 100000 pereka 5000, apo ayi 0.', solution: `const bonus = (sales) => sales > 100000 ? 5000 : 0;\nconsole.log(bonus(125000));` }],
        quiz: [{ question: 'Chizindikiro cha $ mu =$C$1 tikakoka formula pansi chimachita chiyani?', options: ['Chimasandutsa ndalama kukhala USD', 'Chimatsekereza cell C1 kuti isasinthe pa AutoFill', 'Chimafufuta cell'], correctIndex: 1, explanation: '$ imatchinga Column ndi Row kukhala Absolute Reference.' }],
        assessment: { title: 'Stock Alert Formula', prompt: 'Lembani Excel formula ya =IF ndi =SUMIF pa tebulo la malonda.', passingCriteria: ['Absolute reference $C$1 ikugwira ntchito'] },
        furtherReading: ['Microsoft Support: IF function'],
        references: [{ label: 'Microsoft Support: IF function', url: 'https://support.microsoft.com/en-us/office/if-function-69aed7c9-4e8a-4755-a9bc-aa8bbff73be2', type: 'Research Reference' }]
      },
      {
        slug: 'vlookup-and-data-validation',
        title: '=VLOOKUP(), =XLOOKUP(), Sorting & Data Validation',
        duration: '30 min',
        introduction:
          'Mukamakhala ndi tebulo lalikulu la mitengo ya katundu, simuyenera kulemba mtengo nthawi zonse. Gwiritsani ntchito =VLOOKUP() kapena =XLOOKUP() kuti itenge mtengo yokha.',
        objectives: ['Kumvetsa zigawo zinayi za =VLOOKUP(lookup_value, table_array, col_index, FALSE).', 'Kupanga Dropdown list pogwiritsa ntchito Data Validation.', 'Kusanja (Sort) ndi kusefa (Filter) tebulo.'],
        prerequisites: ['IF & Absolute References'],
        explanationSections: [
          {
            heading: 'Kugwiritsa ntchito FALSE (Exact Match) mu VLOOKUP',
            body: 'Nthawi zonse ikani FALSE kapena 0 pa gawo lomaliza la =VLOOKUP(A2, Katundu!A:C, 3, FALSE) kuti Excel ifufuze dzina kapena ID yeniyeni (Exact Match), osati choyerekeza.'
          }
        ],
        terminology: [
          { term: 'VLOOKUP', english: 'Vertical Lookup', chichewa: 'Formula yofufuza mtengo mu column yoyamba ya tebulo ndikutulutsa mtengo mu column yina.' },
          { term: 'Data Validation', english: 'Dropdown Input Validation', chichewa: 'Kuletsedwa kulemba zolakwika popereka dropdown yosankha yokha.' }
        ],
        syntaxNotes: '=VLOOKUP(code, A2:C50, 2, FALSE) | =XLOOKUP(code, A2:A50, B2:B50, "Sanapezeke")',
        codeExample: `// VLOOKUP Simulation pa Price List ya ku Blantyre
const priceTable = [
  { code: "P01", dzina: "Rice 2kg", mtengo: 5800 },
  { code: "P02", dzina: "Cooking Oil 1L", mtengo: 4900 },
  { code: "P03", dzina: "Sugar 1kg", mtengo: 3100 }
];

function VLOOKUP(lookupCode, colIndex) {
  const row = priceTable.find(r => r.code === lookupCode);
  if (!row) return "#N/A";
  return colIndex === 2 ? row.dzina : row.mtengo;
}

console.log("P02 Name:", VLOOKUP("P02", 2));
console.log("P02 Price:", VLOOKUP("P02", 3));`,
        lineByLine: [{ line: 'const row = priceTable.find(...)', meaning: 'Ikufanana ndi VLOOKUP(lookupCode, table, colIndex, FALSE) yofufuza exact match.' }],
        expectedOutput: `P02 Name: Cooking Oil 1L
P02 Price: 4900`,
        practicalDemo: {
          scenarioTitle: 'Kupewa Error ya #N/A pogwiritsa ntchito =IFERROR',
          steps: ['Manga VLOOKUP mkati mwa =IFERROR(VLOOKUP(...), "Palibe Code").'],
          code: `const priceList = { P01: "Rice 2kg", P02: "Cooking Oil 1L" };
const IFERROR = (val, fallback) => (val === "#N/A" ? fallback : val);
console.log(IFERROR(priceList["P99"] || "#N/A", "Palibe Code"));`
        },
        commonMistakes: ['Kugwiritsa ntchito TRUE pa VLOOKUP pamene ma ID sanasanjidwe, zomwe zimatulutsa mitengo yolakwika.'],
        troubleshooting: [{ symptom: '#N/A error mu VLOOKUP', cause: 'Code yomwe mukufufuza ilibe mu table kapena pali space yobisika.', fix: 'Gwiritsani ntchito =TRIM() kuchotsa spaces zochuluka.' }],
        exercises: [{ prompt: 'Fufuzani mtengo wa P03 pogwiritsa ntchito VLOOKUP() pamwambapa.', solution: `console.log(VLOOKUP("P03", 3));` }],
        quiz: [{ question: 'Pa VLOOKUP, nambala yachinayi ikakhala FALSE imatanthauza chiyani?', options: ['Approximate match', 'Exact match (yofanana ndendende)', 'Sort descending'], correctIndex: 1, explanation: 'FALSE (kapena 0) imatsimikizira kuti Excel ikufufuza chinthu chofanana ndendende.' }],
        assessment: { title: 'Automated Invoice Lookup', prompt: 'Fotokozani momwe Data Validation Dropdown ndi VLOOKUP zimagwirira ntchito limodzi pa Invoice.', passingCriteria: ['Dropdown ya Product ID + VLOOKUP ya Price & Name'] },
        furtherReading: ['Microsoft Support: VLOOKUP & XLOOKUP'],
        references: [{ label: 'Microsoft Support: VLOOKUP function', url: 'https://support.microsoft.com/en-us/office/vlookup-function-0bbc5f86-1e10-4b8a-b809-858953088029', type: 'Research Reference' }]
      },
      {
        slug: 'pivot-tables-and-charts',
        title: 'Pivot Tables, Charts ndi Malipoti a Mabizinesi',
        duration: '30 min',
        sandboxType: 'javascript',
        introduction:
          'Pamene kampani ili ndi ma invoice 5,000, Pivot Table imakuthandizani kuona phindu la mzinda uliwonse (Lilongwe, Blantyre, Mzuzu, Zomba) pa masekondi atatu okha popanda kulemba formula iliyonse.',
        objectives: ['Kupanga Pivot Table pogwiritsa ntchito Rows, Columns, ndi Values.', 'Kusankha Column Chart, Line Chart (trends), kapena Pie Chart.', 'Kukonza Print Area (Fit Sheet on One Page).'],
        prerequisites: ['VLOOKUP & Filtering'],
        explanationSections: [
          {
            heading: 'Malangizo Okonza Pivot Table Yosalala',
            body: 'Onetsetsani kuti tebulo lanu lili ndi ma column headers (Dzina, Mzinda, Mtengo), palibe blank rows, ndipo sandutsani deta kukhala Excel Table (Ctrl + T) musanapange Insert -> PivotTable.'
          }
        ],
        terminology: [
          { term: 'Pivot Table', english: 'Pivot Table Summary', chichewa: 'Chida chachangu chofotokozera deta yambiri pakugawaniza ndi kuwerengera magulu.' },
          { term: 'Ctrl + T', english: 'Format as Excel Table', chichewa: 'Kusintha range kukhala Table yomwe imakula yokha.' }
        ],
        syntaxNotes: 'Ctrl + T (Make Table) -> Insert -> PivotTable -> Drag "Mzinda" to Rows & "Mtengo" to Values.',
        codeExample: `// Pivot Table Grouping: Total Sales by City
const transactions = [
  { mzinda: "Lilongwe", mtengo: 45000 },
  { mzinda: "Blantyre", mtengo: 32000 },
  { mzinda: "Lilongwe", mtengo: 55000 },
  { mzinda: "Mzuzu", mtengo: 28000 }
];

const pivotSummary = transactions.reduce((acc, row) => {
  acc[row.mzinda] = (acc[row.mzinda] || 0) + row.mtengo;
  return acc;
}, {});

console.log("Pivot Table Result:", pivotSummary);`,
        lineByLine: [{ line: 'acc[row.mzinda] = ...', meaning: 'Ikugawaniza malonda malinga ndi mzinda monga momwe Pivot Table imachitira.' }],
        expectedOutput: `Pivot Table Result: {"Lilongwe":100000,"Blantyre":32000,"Mzuzu":28000}`,
        practicalDemo: {
          scenarioTitle: 'Kupanga Pivot Chart ya Malonda a Mwezi',
          steps: ['Dinani mkati mwa Pivot Table.', 'Pitani ku PivotTable Analyze -> PivotChart -> sankhani Clustered Column.'],
          code: `console.log("Lilongwe leading with MWK 100,000");`
        },
        commonMistakes: ['Kuiwala kudina "Refresh" pa Pivot Table mutasintha manambala mu tebulo yoyambirira.'],
        troubleshooting: [{ symptom: 'Deta yatsopano sikudza mu Pivot Table', cause: 'Pivot Table sichikhala live nthawi zonse popanda Refresh.', fix: 'Right-click pa Pivot Table -> Refresh.' }],
        exercises: [{ prompt: 'Onjezani transaction ya Zomba MWK 19,000 ndi kuyesa pivotSummary.', solution: `transactions.push({ mzinda: "Zomba", mtengo: 19000 });` }],
        quiz: [{ question: 'Mukawonjezera malonda atsopano ku tebulo loyambirira, mutani kuti aoneke mu Pivot Table?', options: ['Chotsani Excel', 'Right-click pa Pivot Table ndikudina Refresh', 'Sinthani mtundu wa font'], correctIndex: 1, explanation: 'Pivot Tables amafuna Refresh (Alt + F5) kuti atenge deta yatsopano.' }],
        assessment: { title: 'Executive Sales Dashboard', prompt: 'Fotokozani zigawo za Rows, Columns, Filters, ndi Values mu Pivot Table.', passingCriteria: ['Kufotokoza bwinobwino ma Pivot quadrants'] },
        furtherReading: ['Microsoft Support: Create a PivotTable'],
        references: [{ label: 'Microsoft Support: Create a PivotTable', url: 'https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576', type: 'Research Reference' }]
      }
    ]
  }),

  // 4. MICROSOFT POWERPOINT
  buildLiteracyCourse({
    slug: 'microsoft-powerpoint',
    title: 'Microsoft PowerPoint',
    chichewaTitle: 'Microsoft PowerPoint: Kupanga Ma Presentation Okopa',
    tagline: 'Konzani ma slides omveka bwino, ma charts, Slide Master, ndi njira yolankhulira patsogolo pa anthu.',
    description:
      'Phunzirani kapangidwe ka ma slides osalala: layout, Contrast, Slide Master, SmartArt, Transitions, ndi Presenter View pa misonkhano ndi ku sukulu.',
    icon: 'bi-easel',
    sandboxType: 'html',
    estimatedHours: 14,
    prerequisites: ['Computer Literacy'],
    objectives: [
      'Kutsatira lamulo la 6x6 (mawu ochepa pa slide iliyonse, osati maparagrafu akulu).',
      'Kugwiritsa ntchito Slide Master kuti logo ya kampani izioneka pa slide iliyonse mwachangu.',
      'Kugwiritsa ntchito SmartArt, Charts, ndi Zithunzi zapamwamba.',
      'Kuyendetsa Slide Show (F5 / Shift+F5) ndi Presenter View.'
    ],
    relatedCourses: ['microsoft-word', 'microsoft-excel', 'computer-literacy-basics'],
    sourceIds: ['microsoft-support'],
    capstoneTitle: 'Pitch Deck ya Startup ya Tech ku Malawi (10-Slide Deck)',
    capstoneScenario:
      'Mukupanga presentation ya mphindi 5 yokopa othandizira (investors) ku Lilongwe Innovation Hub pazokhudza pulogalamu yanu ya mobile agriculture.',
    capstoneRequirements: [
      'Slide 1: Title Slide yokhala ndi logo ndi dzina la startup.',
      'Gwiritsani ntchito Slide Master kuti mitundu ndi footer zifanane.',
      'Osaposa bullet points 4 pa slide iliyonse.',
      'Phatikizani Excel Chart kapena SmartArt ya ndondomeko ya ntchito.'
    ],
    capstoneDeliverables: ['AgriTech_Malawi_Pitch.pptx', 'PDF Handout Version'],
    lessonsSpec: [
      {
        slug: 'slide-design-principles',
        title: 'Kapangidwe ka Ma Slides, Layouts & Contrast',
        duration: '20 min',
        sandboxType: 'html',
        introduction:
          'Slide yabwino si pepala lowerenga; ndi chithunzi chothandiza omvera kumvetsa zomwe mukulankhula. Tikalowa mawu ambiri pa slide imodzi, omvera amataya chidwi.',
        objectives: ['Kusankha Slide Layouts (Title Slide, Title and Content, Two Content).', 'Kusunga contrast ya mitundu kuti mawu awerengeke ku nsonga ya holo.', 'Kutsatira minimum font size ya 24pt.'],
        prerequisites: ['Computer Literacy'],
        explanationSections: [
          {
            heading: 'Lamulo la 10-20-30 ndi 6x6',
            body: 'Chifukwa chiyani font size iyenera kukhala >= 24pt? Chifukwa aliyense wakumbuyo m’chipinda ayenera kuwerenga mosavutikira. Pewerani kulemba ndime zazitali pa slide.'
          }
        ],
        terminology: [
          { term: 'Slide Layout', english: 'Slide Layout Template', chichewa: 'Kapangidwe ka malo a mutu, mawu, kapena chithunzi pa slide.' },
          { term: 'White Space', english: 'Whitespace / Margins', chichewa: 'Mpata wopanda kanthu womwe umathandiza slide kukhala yaukhondo.' }
        ],
        syntaxNotes: 'Ctrl + M (New Slide) | Font Size: Headings >= 36pt, Body >= 24pt | F5 (Start Slideshow).',
        codeExample: `<section style="background:#091e47;color:#ffffff;padding:28px;border-radius:12px;font-family:sans-serif;max-width:560px;">
  <span style="color:#ff6b00;font-weight:700;font-size:13px;">LILONGWE INNOVATION SUMMIT</span>
  <h2 style="margin:8px 0 14px;font-size:26px;">Digital Farming Alerts</h2>
  <ul style="font-size:17px;line-height:1.7;margin:0;padding-left:20px;">
    <li>Uthenga wa mvula mu Chichewa</li>
    <li>Mitengo ya msika tsiku ndi tsiku</li>
    <li>Olimi 12,000+ ku Central Region</li>
  </ul>
</section>`,
        lineByLine: [{ line: 'font-size: 17px (preview) / >=24pt in real deck', meaning: 'Ikusonyeza ma bullet achidule komanso kuwala kwa mawu oyera pa mdima wa buluu.' }],
        expectedOutput: `Slide yokopa yokhala ndi mutu wokulirapo komanso zipolopolo zitatu zazifupi.`,
        practicalDemo: {
          scenarioTitle: 'Kusintha Ndime Yautali Kukhala Bullet Points Ziwiri',
          steps: ['Chotsani mawu osafunikira.', 'Siyani mfundo zokha ndi nambala zomveka.'],
          code: `<div><strong>Before:</strong> 85 words paragraph -> <strong>After:</strong> 3 crisp bullets</div>`
        },
        commonMistakes: ['Kulemba mawu achikasu (yellow) pa background yoyera (contrast yochepa kwambiri).'],
        troubleshooting: [{ symptom: 'Chithunzi cha background chikuphimba mawu', cause: 'Palibe dark overlay pansi pa mawu.', fix: 'Ikani box lakuda loonetsa pang’ono (semi-transparent shape) kuseri kwa mawu.' }],
        exercises: [{ prompt: 'Onjezani bullet yachinayi yokhala ndi mawu ochepera 6.', solution: `<li>Thandizo la ulimi pa SMS</li>` }],
        quiz: [{ question: 'Kodi font size yochepa kwambiri yovomerezeka pa mawu a body mu PowerPoint slide ndi iti?', options: ['8pt', '12pt', '24pt kapena kuposerapo'], correctIndex: 2, explanation: '24pt+ imatsimikizira kuti omvera akumva ndi kuwerenga kuchokera patali.' }],
        assessment: { title: 'Clean Slide Refactor', prompt: 'Sinthanitsani chikalata cha mawu 120 kukhala slide imodzi ya 3-bullet points.', passingCriteria: ['Mawu ochepa ndi contrast yabwino'] },
        furtherReading: ['Microsoft Support: PowerPoint Best Practices'],
        references: [{ label: 'Microsoft Support: Basic tasks in PowerPoint', url: 'https://support.microsoft.com/en-us/office/basic-tasks-for-creating-a-powerpoint-presentation-efbbc1cd-c5f1-4264-b48e-c8a7b0334e36', type: 'Research Reference' }]
      },
      {
        slug: 'slide-master-and-visuals',
        title: 'Slide Master, SmartArt, Zithunzi ndi Charts',
        duration: '25 min',
        sandboxType: 'html',
        introduction: 'M’malo mwa kuyika logo ndi kusintha font pa slide iliyonse imodzi-imodzi, Slide Master imakuthandizani kukonza zinthu kamodzi ndikuchita apply ku presentation yonse.',
        objectives: ['Kuyika logo pa Slide Master (View -> Slide Master).', 'Kugwiritsa ntchito SmartArt popanga ma process diagrams.', 'Kuyika Charts kuchokera ku Excel.'],
        prerequisites: ['Slide Design Principles'],
        explanationSections: [
          {
            heading: 'Kusintha Zochuluka Pogwiritsa Ntchito Slide Master',
            body: 'Pitani ku View -> Slide Master, sankhani slide yoyamba pamwamba kwambiri, ikani logo yanu pakona, sinthani font ya mutu, kenako dinani Close Master View. Masamba onse amalandira mawonekedwewo nthawi yomweyo.'
          }
        ],
        terminology: [
          { term: 'Slide Master', english: 'Master Slide Template', chichewa: 'Slide yoyambira yomwe imalamulira ma fonts, mitundu, ndi logo pa presentation yonse.' },
          { term: 'SmartArt', english: 'SmartArt Diagrams', chichewa: 'Zithunzi zokonzedweratu zowonetsera ndondomeko kapena gulu.' }
        ],
        syntaxNotes: 'View -> Slide Master -> Edit Top Parent Slide -> Close Master View.',
        codeExample: `<div style="display:flex;gap:12px;font-family:sans-serif;">
  <div style="flex:1;padding:12px;border:2px solid #0d6efd;border-radius:8px;text-align:center;"><strong>1. Kafukufuku</strong></div>
  <div style="align-self:center;font-weight:800;">&rarr;</div>
  <div style="flex:1;padding:12px;border:2px solid #ff6b00;border-radius:8px;text-align:center;"><strong>2. Mapangidwe</strong></div>
  <div style="align-self:center;font-weight:800;">&rarr;</div>
  <div style="flex:1;padding:12px;border:2px solid #0d6efd;border-radius:8px;text-align:center;"><strong>3. Launch</strong></div>
</div>`,
        lineByLine: [{ line: 'display:flex; gap:12px;', meaning: 'Ikufanana ndi Horizontal Process SmartArt mu PowerPoint.' }],
        expectedOutput: `Process diagram ya zigawo zitatu yolunjika bwino.`,
        practicalDemo: {
          scenarioTitle: 'Kupanga Company Branding Kamodzi',
          steps: ['Tsegulani Slide Master.', 'Ikani logo ya PNG pakona ya kumanja pansi ndi Page Number kumanzere.'],
          code: `<div>Header/Logo applied globally across 15 slides!</div>`
        },
        commonMistakes: ['Kugwiritsa ntchito zithunzi za watermarked kuchokera pa Google Images zomwe zili ndi mawu obisika pamwamba pake.'],
        troubleshooting: [{ symptom: 'Sindingathe kudina kapena kusuntha logo pa slide yanga', cause: 'Logo inaikidwa mkati mwa Slide Master.', fix: 'Pitani ku View -> Slide Master kuti musinthe kapena kuchotsa.' }],
        exercises: [{ prompt: 'Onjezani gawo lachinayi ku SmartArt process pamwambapa: "4. Thandizo".', solution: `<div><strong>4. Thandizo</strong></div>` }],
        quiz: [{ question: 'Mukafuna kuti logo ya kampani ikhale pamalo amodzi pa slides zonse 20 nthawi yomweyo, mugwiritse ntchito chiyani?', options: ['Copy & Paste ma slide 20', 'View -> Slide Master', 'WordArt'], correctIndex: 1, explanation: 'Slide Master imawongolera mawonekedwe a presentation yonse.' }],
        assessment: { title: 'Master Layout Blueprint', prompt: 'Fotokozani kusiyana kwa Slide Master top parent slide ndi child layouts.', passingCriteria: ['Kumvetsa inheritance pakati pa master ndi layouts'] },
        furtherReading: ['Microsoft Support: What is a Slide Master?'],
        references: [{ label: 'Microsoft Support: Slide Master Guide', url: 'https://support.microsoft.com/en-us/office/what-is-a-slide-master-b9abb2a0-7aef-4257-a14e-4329c904da54', type: 'Research Reference' }]
      },
      {
        slug: 'animations-transitions-and-media',
        title: 'Transitions, Animations ndi Morph Effect',
        duration: '20 min',
        sandboxType: 'javascript',
        introduction:
          'Ma animation oyenera amawongolera maso a omvera pamfundoyi kapena pamfundoyo, koma animation ochuluka amasokoneza msonkhano. Gwiritsani ntchito transitions zosalala monga Fade kapena Morph.',
        objectives: ['Kusiyanitsa Slide Transitions ndi Object Animations.', 'Kugwiritsa ntchito "On Click" pa Animation kuti mawu azituluka mukalankhula.', 'Kugwiritsa ntchito Morph Transition.'],
        prerequisites: ['Slide Master & Visuals'],
        explanationSections: [
          {
            heading: 'Transitions vs Animations',
            body: 'Transition imachitika pakati pa slide imodzi ndi yotsatira (mwachitsanzo: Fade kapena Push). Animation imachitika pa chinthu chimodzi mkati mwa slide (monga bullet point kapena graph).'
          }
        ],
        terminology: [
          { term: 'Transition', english: 'Slide Transition', chichewa: 'Mmene slide yatsopano imalowera pa screen.' },
          { term: 'Morph', english: 'Morph Transition', chichewa: 'Transition yanzeru yomwe imasuntha chithunzi kuchokera pamalo ena kupita pena mosalala.' }
        ],
        syntaxNotes: 'Transitions -> Fade (Duration 0.50s) | Animations -> Appear / Fade (Start: On Click).',
        codeExample: `const presentationTiming = [
  { slide: 1, transition: "None", animationCount: 0 },
  { slide: 2, transition: "Fade (0.5s)", animationCount: 2 },
  { slide: 3, transition: "Morph (0.8s)", animationCount: 1 }
];
console.log("Total polished slides configured:", presentationTiming.length);`,
        lineByLine: [{ line: 'transition: "Fade (0.5s)"', meaning: 'Imasunga transition yachangu (osati masekondi 3 atali).' }],
        expectedOutput: `Total polished slides configured: 3`,
        practicalDemo: {
          scenarioTitle: 'Kuvumbulutsa Mafunde a Budget Pang’onopang’ono',
          steps: ['Ikani "Fade" animation pa chigawo chilichonse cha chart.', 'Sankhani "By Category" mu Effect Options.'],
          code: `console.log("Chart Bars revealing category by category on presenter click.");`
        },
        commonMistakes: ['Kugwiritsa ntchito "Bounce", "Spin", kapena mawu ouluka mochokera konsekonse pa msonkhano wa akatswiri.'],
        troubleshooting: [{ symptom: 'Animation sakuyenda mukapereka presentation', cause: 'Ma animation anaikidwa "After Previous" kapena "Start With Previous" ndi delay yaitali.', fix: 'Tsegulani Animation Pane ndikusintha kukhala On Click.' }],
        exercises: [{ prompt: 'Onjezani slide 4 mu timing check yokhala ndi Push transition.', solution: `presentationTiming.push({ slide: 4, transition: "Push (0.5s)", animationCount: 1 });` }],
        quiz: [{ question: 'Ndi transition iti yosavuta komanso yaukhondo kwa misonkhano ya akatswiri?', options: ['Origami & Airplane pa slide iliyonse', 'Fade kapena Morph', 'Random Bars okhala ndi phokoso'], correctIndex: 1, explanation: 'Fade ndi Morph sizisokoneza omvera ndipo zimawoneka zatsopano.' }],
        assessment: { title: 'Clean Motion Audit', prompt: 'Fotokozani nthawi yabwino yogwiritsira ntchito "On Click" animation.', passingCriteria: ['Pofuna kuwonetsa mfundo imodzi pa nthawi imodzi'] },
        furtherReading: ['Microsoft Support: Use the Morph transition'],
        references: [{ label: 'Microsoft Support: Add Slide Transitions', url: 'https://support.microsoft.com/en-us/office/add-change-or-remove-transitions-between-slides-3f8244bf-f893-4ffd-a462-a1ff7d8c82eb', type: 'Research Reference' }]
      },
      {
        slug: 'presenter-view-and-delivery',
        title: 'Presenter View, Speaker Notes ndi Kuwulutsa bwino',
        duration: '20 min',
        sandboxType: 'javascript',
        introduction:
          'Tsiku la msonkhano likafika, Presenter View imakupatsani chida chachinsinsi: omvera amaona slide yokha pa projector pamene inu mukuona Speaker Notes ndi slide yotsatira pa laptop yanu.',
        objectives: ['Kulemba Speaker Notes pansi pa slide.', 'Kugwiritsa ntchito F5, B (Black screen), W (White screen), ndi Ctrl+P (Laser pointer/Pen).', 'Kupanga Export as Video (.mp4) kapena PDF Handouts.'],
        prerequisites: ['Transitions & Animations'],
        explanationSections: [
          {
            heading: 'Shortcuts Zothandiza Mukamapereka Presentation',
            body: 'Dinani B pa keyboard kuti muzimitse screen kwa kanthawi omvera azimvetsera inu nokha; dinani B kachiwiri kuti mubweze slide. Dinani Ctrl+L kuti musinthe mouse kukhala Red Laser Pointer.'
          }
        ],
        terminology: [
          { term: 'Speaker Notes', english: 'Presenter Notes', chichewa: 'Zolemba zobisika zomwe zimatchedwa zokumbutsa wochita presentation pa laptop yake yokha.' },
          { term: 'Presenter View', english: 'Presenter View', chichewa: 'Screen ya wofotokoza yokhala ndi Timer, Next Slide, ndi Notes.' }
        ],
        syntaxNotes: 'F5 (Start from beginning) | Shift+F5 (Start from current slide) | B (Black Screen Toggle).',
        codeExample: `const presenterKeys = {
  "F5": "Yambani presentation kuyambira pa Slide 1",
  "Shift + F5": "Yambani pa slide yomwe mulipo",
  "B": "Pangani screen yakuda (Pause visual)",
  "Esc": "Tulukani mu Slide Show"
};
Object.entries(presenterKeys).forEach(([k, v]) => console.log(k + ": " + v));`,
        lineByLine: [{ line: 'Object.entries(presenterKeys)', meaning: 'Ikutulutsa makiyi onse ofunika panthawi ya msonkhano.' }],
        expectedOutput: `F5: Yambani presentation kuyambira pa Slide 1
Shift + F5: Yambani pa slide yomwe mulipo
B: Pangani screen yakuda (Pause visual)
Esc: Tulukani mu Slide Show`,
        practicalDemo: {
          scenarioTitle: 'Kuyesa Msonkhano ndi Rehearse Timings',
          steps: ['Pitani ku Slide Show -> Rehearse Timings.', 'Yesani kufotokoza presentation yanu yonse mkati mwa mphindi 5.'],
          code: `console.log("Presentation completed in 4m 42s — right on target!");`
        },
        commonMistakes: ['Kuwerenga zonse kuchokera pa projector ndikupereka msana kwa omvera.'],
        troubleshooting: [{ symptom: 'Omvera akuona Presenter Notes zanga pa projector', cause: 'Display ili pa Duplicate m’malo mwa Extend.', fix: 'Dinani Win+P -> Extend ndipo chongani Slide Show -> Use Presenter View.' }],
        exercises: [{ prompt: 'Lembani speaker note yachidule pa slide yoyamba yolandirira anthu.', solution: `console.log("Moni nonse, lero tikukambirana njira zatsopano za bizinesi...");` }],
        quiz: [{ question: 'Mukamapereka presentation, kiyi ya "B" pa keyboard imachita chiyani?', options: ['Imaonjezera brightness', 'Imasintha projector screen kukhala yakuda kwa kanthawi', 'Imayimba nyimbo'], correctIndex: 1, explanation: 'B imayika Black Screen kuti chidwi chibwerere pa wokamba.' }],
        assessment: { title: 'Live Delivery Checklist', prompt: 'Lembani zinthu zitatu zoyenera kuchita masekondi 60 msonkhano usanayambe.', passingCriteria: ['Extend mode, Presenter View, Backup PDF'] },
        furtherReading: ['Microsoft Support: Presenter View'],
        references: [{ label: 'Microsoft Support: Presenter View in PowerPoint', url: 'https://support.microsoft.com/en-us/office/start-the-presentation-and-see-your-notes-in-presenter-view-4de90e28-487e-435c-9401-eb49a3801257', type: 'Research Reference' }]
      }
    ]
  }),

  // 5. OPERATING SYSTEM USAGE
  buildLiteracyCourse({
    slug: 'os-usage',
    title: 'Operating System Usage',
    chichewaTitle: 'Kugwiritsa Ntchito Windows, macOS ndi Linux',
    tagline: 'Phunzirani Desktop, Task Manager, System Settings, User Accounts, ndi Updates mosavuta.',
    description:
      'Mvetsetsani momwe Operating System (Windows 11/10, Ubuntu Linux, ndi macOS) imagwirira ntchito: kuika mapulogalamu, kuchotsa mavuto ndi Task Manager, ndi kusamala battery.',
    icon: 'bi-window-desktop',
    sandboxType: 'javascript',
    estimatedHours: 16,
    prerequisites: ['Computer Literacy'],
    objectives: [
      'Kugwiritsa ntchito Start Menu, Taskbar, Control Panel / Settings, ndi System Tray.',
      'Kuyendetsa Task Manager (Ctrl + Shift + Esc) kutseka pulogalamu yomwe yama (frozen).',
      'Kuyika (Install) ndi kuchotsa (Uninstall) mapulogalamu motetezeka.',
      'Kupanga Standard User vs Administrator Accounts.'
    ],
    relatedCourses: ['computer-literacy-basics', 'file-management', 'operating-systems'],
    sourceIds: ['microsoft-support'],
    capstoneTitle: 'Kukonza Laptop Yachedwa Kukhala Yothamanga Ku Ofesi',
    capstoneScenario:
      'Laptop ya ogwira ntchito ikuyenda pang’ono chifukwa cha Startup apps zochuluka, temp files, ndi mapulogalamu osafunikira. Sinthani settings kuti izigwira ntchito mwachangu.',
    capstoneRequirements: [
      'Zimitsani Startup apps zosafunikira mu Task Manager.',
      'Chotsani mapulogalamu osagwiritsidwa ntchito kuchokera ku Installed Apps.',
      'Chitani Disk Cleanup kapena Storage Sense.',
      'Konzani Windows Update Active Hours.'
    ],
    capstoneDeliverables: ['Startup Audit Report', 'Storage Optimization Summary'],
    lessonsSpec: [
      {
        slug: 'desktop-and-settings',
        title: 'Desktop Environment, Taskbar ndi System Settings',
        duration: '20 min',
        introduction:
          'Operating System ndi pulogalamu yayikulu yomwe imayang’anira kompyuta yonse. Kudziwa malo a System Settings kumapangitsa munthu kukhala odalirika pa kompyuta iliyonse.',
        objectives: ['Kudziwa Start Menu, Search, Action Center, ndi System Tray.', 'Kusintha Date/Time (Blantyre UTC+2) ndi Display.', 'Kugwiritsa ntchito Virtual Desktops (Win + Ctrl + D).'],
        prerequisites: ['Computer Literacy'],
        explanationSections: [
          {
            heading: 'Windows Settings vs Ubuntu/macOS',
            body: 'Ngakhale Windows, macOS, ndi Linux zimaoneka mosiyana pang’ono, zonse zili ndi: Menu yoyambira apps, malo owonetsera nthawi/Wi-Fi, ndi System Settings yosinthira sound, screen, ndi accounts.'
          }
        ],
        terminology: [
          { term: 'Taskbar / Dock', english: 'Taskbar', chichewa: 'Mzere wapansi wa screen womwe umaonetsa mapulogalamu otseguka ndi wotsekedwa.' },
          { term: 'System Tray', english: 'Notification Area', chichewa: 'Kona yakumanja pansi yokhala ndi nthawi, battery, speaker, ndi Wi-Fi.' }
        ],
        syntaxNotes: 'Shortcuts: Win + I (Settings), Win + E (File Explorer), Win + D (Show Desktop).',
        codeExample: `const osShortcuts = [
  { key: "Win + I", action: "Tsegulani Windows Settings" },
  { key: "Win + E", action: "Tsegulani File Explorer" },
  { key: "Win + L", action: "Tsekani screen mukangochoka pa tebulo (Lock)" }
];
osShortcuts.forEach(s => console.log(s.key + " => " + s.action));`,
        lineByLine: [{ line: 'Win + L', meaning: 'Imateteza kompyuta yanu ndi password nthawi yomweyo mukapita ku break.' }],
        expectedOutput: `Win + I => Tsegulani Windows Settings
Win + E => Tsegulani File Explorer
Win + L => Tsekani screen mukangochoka pa tebulo (Lock)`,
        practicalDemo: {
          scenarioTitle: 'Kutseka Kompyuta Mukuchoka pa Desk (Win + L)',
          steps: ['Musasiye kompyuta ili yotseguka aliyense ali m’chipinda.', 'Dinani Windows Key + L nthawi iliyonse yomwe mukuchoka.'],
          code: `console.log("Workstation locked safely.");`
        },
        commonMistakes: ['Kuchotsa ma shortcut pa Desktop nkumaganiza kuti wachotsa pulogalamu yonse (kuchotsa icon si ku-uninstall).'],
        troubleshooting: [{ symptom: 'Kompyuta ikulakwitsa nthawi pa ma website (HTTPS errors)', cause: 'Date ndi Time ya kompyuta silondola.', fix: 'Pitani ku Settings -> Time & Language -> Set time automatically.' }],
        exercises: [{ prompt: 'Lembani phindu la Win + D pamene mwatsegula mawindo 8.', solution: `console.log("Win+D hides all windows immediately to reveal Desktop");` }],
        quiz: [{ question: 'Mukachoka pa desiki lanu kwa mphindi zisanu ku ofesi, shortcut yabwino kwambiri yotetezera kompyuta ndi iti?', options: ['Alt + F4', 'Win + L (Lock Screen)', 'F11'], correctIndex: 1, explanation: 'Win + L imatseka screen ndi password nthawi yomweyo.' }],
        assessment: { title: 'OS Control Audit', prompt: 'Fotokozani shortcuts zitatu za Windows (Win+I, Win+E, Win+L).', passingCriteria: ['Ntchito zolondola pa chilichonse'] },
        furtherReading: ['Microsoft Windows Tips'],
        references: [{ label: 'Microsoft Support: Windows Settings Guide', url: 'https://support.microsoft.com/en-us/windows', type: 'Research Reference' }]
      },
      {
        slug: 'task-manager-and-processes',
        title: 'Task Manager, Startup Apps ndi Kuchotsa Pulogalamu Yaima',
        duration: '25 min',
        introduction:
          'Nthawi zina pulogalamu imakana kugwira ntchito (Not Responding). M’malo mozimitsa kompyuta yonse, Task Manager imakuthandizani kutseka pulogalamu imodzi yokha imene yawonongeka.',
        objectives: ['Kutsegula Task Manager pogwiritsa ntchito Ctrl + Shift + Esc.', 'Kuona CPU, Memory (RAM), Disk, ndi GPU usage.', 'Kuzimitsa Startup apps zosafunikira kuti kompyuta iziyaka mwachangu.'],
        prerequisites: ['Desktop & Settings'],
        explanationSections: [
          {
            heading: 'Performance Monitoring mu Task Manager',
            body: 'Ngati RAM yanu ili pa 95%, kompyuta imachedwa kwambiri chifukwa ikufunika kusunga deta pa hard drive. Yang’anani tab ya Processes kuti muone pulogalamu yomwe ikutenga RAM yambiri.'
          }
        ],
        terminology: [
          { term: 'Task Manager', english: 'Windows Task Manager', chichewa: 'Chida choyendetsa mapulogalamu amene akuyenda ndi kuzimitsa amene aima.' },
          { term: 'End Task', english: 'Force Quit Process', chichewa: 'Kuumiriza pulogalamu yaima kuti itsekedwe.' }
        ],
        syntaxNotes: 'Ctrl + Shift + Esc -> Task Manager | Startup Apps -> Right-click -> Disable.',
        codeExample: `const ramTotalMb = 8192;
const activeApps = [
  { name: "Chrome (18 tabs)", ramMb: 3400 },
  { name: "Excel", ramMb: 650 },
  { name: "Spotify Startup", ramMb: 480 }
];
const used = activeApps.reduce((s, a) => s + a.ramMb, 0);
console.log("RAM Used:", used + "MB / " + ramTotalMb + "MB (" + Math.round((used/ramTotalMb)*100) + "%)");`,
        lineByLine: [{ line: 'used / ramTotalMb', meaning: 'Ikufanizira mmene Task Manager imawerengera Memory percentage.' }],
        expectedOutput: `RAM Used: 4530MB / 8192MB (55%)`,
        practicalDemo: {
          scenarioTitle: 'Kufulumizitsa Kuyaka kwa Laptop pogwiritsa ntchito Startup Tab',
          steps: ['Dinani Ctrl + Shift + Esc.', 'Pitani ku Startup Apps.', 'Zimitsani mapulogalamu omwe simuwagwiritsa ntchito tsiku ndi tsiku.'],
          code: `console.log("Disabled 4 unnecessary startup apps -> boot time improved by 18s.");`
        },
        commonMistakes: ['Kukanikiza End Task pa system processes monga "Windows Explorer" kapena "System" m’malo mwa pulogalamu yanu yokha.'],
        troubleshooting: [{ symptom: 'Browser ikukana kutsekedwa', cause: 'Javascript page kapena download yayimitsa tab.', fix: 'Tsegulani Task Manager -> Sankhani Browser -> Dinani End Task.' }],
        exercises: [{ prompt: 'Werengerani percentage ngati RAM yogwiritsidwa ntchito ndi 6144MB pa 8192MB.', solution: `console.log(Math.round((6144/8192)*100) + "%");` }],
        quiz: [{ question: 'Shortcut yachangu yotsegulira Task Manager mwachindunji mu Windows ndi iti?', options: ['Ctrl + C', 'Ctrl + Shift + Esc', 'Win + Space'], correctIndex: 1, explanation: 'Ctrl + Shift + Esc imatsegula Task Manager nthawi yomweyo.' }],
        assessment: { title: 'Frozen App Recovery', prompt: 'Fotokozani zochita ngati Word yama pa laptop yokhala ndi ntchito zina zofunika.', passingCriteria: ['End Task pa Word yokha osati rebooting kompyuta'] },
        furtherReading: ['Windows Performance & Task Manager'],
        references: [{ label: 'Microsoft Support: Task Manager Overview', url: 'https://support.microsoft.com/en-us/windows', type: 'Research Reference' }]
      },
      {
        slug: 'installing-and-updating-software',
        title: 'Installing Software, Drivers & OS Updates Mosatekeseka',
        duration: '20 min',
        sandboxType: 'javascript',
        introduction:
          'Ambiri amatenga ma virus chifukwa cho-download mapulogalamu ku mawebusayiti okayikitsa. Phunzirani njira zotetezeka zoyikira mapulogalamu ndi Windows/Linux updates.',
        objectives: ['Kudziwa Official Sources (Microsoft Store, winget, kapena official vendor site).', 'Kuwerenga file extensions (.exe, .msi, .dmg, .deb).', 'Kuchotsa pulogalamu moyenera kuchokera ku Settings -> Installed Apps.'],
        prerequisites: ['Task Manager'],
        explanationSections: [
          {
            heading: 'Kusankha Official Download Sources',
            body: 'Pewani mawebusayiti a "Cracked Software". Nthawi zambiri amaika malware kapena ransomware imene imatseka mafailo anu onse. Gwiritsani ntchito free open-source alternatives monga LibreOffice, VLC, GIMP, kapena VS Code kuchokera ku mawebusayiti awo enieni.'
          }
        ],
        terminology: [
          { term: 'Installer (.exe / .msi)', english: 'Installation Package', chichewa: 'File yomwe imayika pulogalamu yatsopano mu kompyuta.' },
          { term: 'Uninstall', english: 'Program Uninstallation', chichewa: 'Kuchotsa pulogalamu moyenera m’dongosolo la kompyuta.' }
        ],
        syntaxNotes: 'Settings -> Apps -> Installed Apps -> Uninstall | Windows CLI: winget install Mozilla.Firefox',
        codeExample: `const safeSources = [
  { app: "VLC Media Player", site: "https://www.videolan.org", cost: "Free Open Source" },
  { app: "LibreOffice", site: "https://www.libreoffice.org", cost: "Free Open Source" },
  { app: "VS Code", site: "https://code.visualstudio.com", cost: "Free" }
];
safeSources.forEach(s => console.log(s.app + " (" + s.cost + ") -> " + s.site));`,
        lineByLine: [{ line: 'safeSources.forEach(...)', meaning: 'Ikusonyeza malo ovomerezeka kupeza mapulogalamu opanda mavairasi.' }],
        expectedOutput: `VLC Media Player (Free Open Source) -> https://www.videolan.org
LibreOffice (Free Open Source) -> https://www.libreoffice.org
VS Code (Free) -> https://code.visualstudio.com`,
        practicalDemo: {
          scenarioTitle: 'Kuchotsa Bloatware kuchokera ku Kompyuta Yatsopano',
          steps: ['Pitani ku Settings -> Apps -> Installed Apps.', 'Chotsani mapulogalamu omwe simumawafuna.'],
          code: `console.log("Removed unused trial software safely via Settings.");`
        },
        commonMistakes: ['Kudina "Next -> Next -> Next" pa installer popanda kuwerenga ngati akuyika browser toolbar yina yobisika.'],
        troubleshooting: [{ symptom: 'Disk C yanu ikudzala ndipo Windows ikudandaula', cause: 'Ma installer akale ali mu Downloads ndi Windows Temp.', fix: 'Chotsani .exe/.msi akale m’folder ya Downloads mukatha ku-install.' }],
        exercises: [{ prompt: 'Lembani ubwino wa winget kapena Microsoft Store poyerekeza ndi ma third-party download sites.', solution: `console.log("Verified checksums and zero bundled adware.");` }],
        quiz: [{ question: 'Chifukwa chiyani tikuyenera kupewa "cracked" software kuchokera ku ma sites okayikitsa?', options: ['Chifukwa imakhala ndi zilembo zazing’ono', 'Nthawi zambiri imakhala ndi malware kapena ransomware', 'Imaletsa keyboard kugwira ntchito'], correctIndex: 1, explanation: 'Ma cracks nthawi zambiri amabisa malware yomwe imaba ma password kapena kutseka mafailo.' }],
        assessment: { title: 'Safe Software Policy', prompt: 'Lembani malamulo atatu a kasungidwe ka mapulogalamu pa laptop ya ofesi.', passingCriteria: ['Official sites, Regular Updates, Standard User privilege'] },
        furtherReading: ['Windows Update & Security Guidelines'],
        references: [{ label: 'Microsoft Support: Install and Uninstall Apps', url: 'https://support.microsoft.com/en-us/windows/repair-apps-and-programs-in-windows-e90eefe4-d0a2-7c1b-dd59-949a9030f317', type: 'Research Reference' }]
      },
      {
        slug: 'accounts-and-recovery',
        title: 'User Accounts, Permissions ndi System Recovery',
        duration: '20 min',
        sandboxType: 'javascript',
        introduction:
          'Pamene kompyuta imodzi ikugwiritsidwa ntchito ndi anthu awiri kapena ogwira ntchito ku sukulu, aliyense ayenera kukhala ndi User Account yake ndi password yake kuti asamasokoneze mafailo a anzake.',
        objectives: ['Kusiyanitsa Administrator ndi Standard User Account.', 'Kupanga System Restore Point.', 'Kudziwa Safe Mode pokonza mavuto akulu a OS.'],
        prerequisites: ['Installing Software'],
        explanationSections: [
          {
            heading: 'Standard vs Administrator Account',
            body: 'Mwana wa pasukulu kapena ogwira ntchito omwe sagwira ntchito ya IT akhale pa Standard User Account kuti asamasinthe system settings kapena kuika mapulogalamu a virus mwangozi.'
          }
        ],
        terminology: [
          { term: 'Administrator', english: 'Admin Privilege', chichewa: 'Account yokhala ndi mphamvu zonse zosintha kompyuta ndi kuika mapulogalamu.' },
          { term: 'Restore Point', english: 'System Restore Point', chichewa: 'Chithunzi cha settings za Windows chomwe chingabweze kompyuta momwe inalili kale.' }
        ],
        syntaxNotes: 'Settings -> Accounts -> Family & other users | Create a Restore Point.',
        codeExample: `const user = { name: "Kondwani", role: "Standard" };
function canInstallSystemDriver(account) {
  return account.role === "Administrator";
}
console.log(user.name + " can install system drivers:", canInstallSystemDriver(user));`,
        lineByLine: [{ line: 'return account.role === "Administrator"', meaning: 'Ikutsimikiza kuti Standard users safuna kuika ma system drivers popanda Admin password.' }],
        expectedOutput: `Kondwani can install system drivers: false`,
        practicalDemo: {
          scenarioTitle: 'Kupanga Account Yatsopano kwa Wogwira Ntchito Watsopano',
          steps: ['Pitani ku Settings -> Accounts -> Other Users.', 'Dinani Add Account -> Sankhani Standard User.'],
          code: `console.log("Created isolated account for new staff member.");`
        },
        commonMistakes: ['Kupereka Administrator access kwa anthu ambiri kapena kubwerera pa Guest account yokhala popanda password.'],
        troubleshooting: [{ symptom: 'Kompyuta ikuyamba Blue Screen pambuyo pa driver update', cause: 'Driver yatsopanoyo ikusemphana ndi hardware.', fix: 'Yambani mu Safe Mode kapena bwezerani mmbuyo pogwiritsa ntchito System Restore.' }],
        exercises: [{ prompt: 'Sinthani user.role kukhala "Administrator" ndi kuyesa function.', solution: `console.log(canInstallSystemDriver({ name: "Brian", role: "Administrator" }));` }],
        quiz: [{ question: 'Ndani ayenera kukhala ndi Standard User Account pa kompyuta yomwe anthu ambiri amagwiritsa ntchito?', options: ['IT Admin', 'Ogwiritsa ntchito wamba kapena ophunzira', 'Palibe'], correctIndex: 1, explanation: 'Standard User imateteza system files kuti zisasinthidwe mwangozi.' }],
        assessment: { title: 'Shared PC Architecture', prompt: 'Fotokozani momwe mungakonzerere kompyuta imodzi ya library ya sukulu.', passingCriteria: ['1 Admin account ndi Password, 1 Student Standard account'] },
        furtherReading: ['Microsoft Support: Manage User Accounts'],
        references: [{ label: 'Microsoft Support: Create a Local User Account', url: 'https://support.microsoft.com/en-us/windows/manage-user-accounts-in-windows-104dc19f-6430-4b49-6a2b-e4dbd1dcdf32', type: 'Research Reference' }]
      }
    ]
  }),

  // 6. INTERNET & EMAIL
  buildLiteracyCourse({
    slug: 'internet-email',
    title: 'Internet & Email Communication',
    chichewaTitle: 'Intaneti, Browsers ndi Email Yaukhondo',
    tagline: 'Sakani uthenga molondola pa Google, gwiritsani ntchito Email mwaukadaulo, ndikuzindikira zolemba zabodza.',
    description:
      'Phunzirani kuyendetsa ma web browser, kufufuza mwachangu, kutumiza ma email okhala ndi CC/BCC ndi attachments, komanso kugwira ntchito pa Google Workspace.',
    icon: 'bi-envelope-at',
    sandboxType: 'javascript',
    estimatedHours: 14,
    prerequisites: ['Computer Literacy'],
    objectives: [
      'Kumvetsa URL, HTTPS padlock, Browser Tabs, Bookmarks, ndi Incognito/Private mode.',
      'Kufufuza mwachangu pogwiritsa ntchito search operators monga quotes (" ") ndi site:.',
      'Kulemba Email yovomerezeka yokhala ndi Subject line yomveka, Greeting, Attachment, ndi Signature.',
      'Kusiyanitsa To, CC (Carbon Copy), ndi BCC (Blind Carbon Copy).'
    ],
    relatedCourses: ['digital-safety', 'computer-literacy-basics', 'internet-technologies'],
    sourceIds: ['mdn', 'microsoft-support'],
    capstoneTitle: 'Kafukufuku wa Pa Intaneti & Kutumiza Kalata ya Ntchito pa Email',
    capstoneScenario:
      'Mukutumiza CV ndi kalata kwa akuluakulu a kampani ku Blantyre kudzera pa Gmail, mukufunika kudziwa mmene mungafufuzire kampaniyo pa intaneti, kusunga ma PDF, ndi kutumiza email yosalakwika.',
    capstoneRequirements: [
      'Fufuzani webusayiti yoyenera ya kampani ndikuona HTTPS.',
      'Lembani Subject line yachidule: "Application: Junior Systems Officer – [Dzina Lanu]".',
      'Lumikizani CV ya PDF (osati DOCX yosasungika) ndipo yang’anani musanatumize.',
      'Ikani Email Signature yokhala ndi nambala ya foni.'
    ],
    capstoneDeliverables: ['Draft ya Email Yolembedwa Bwino', 'Search Verification Checklist'],
    lessonsSpec: [
      {
        slug: 'browsers-and-smart-search',
        title: 'Ma Web Browsers, URLs & Kufufuza Mwanzeru pa Google',
        duration: '20 min',
        introduction:
          'Web browser (monga Chrome, Firefox, kapena Edge) ndi windo lathu loyang’anira intaneti. Munthu wodziwa kufufuza bwino pa Google amapeza mayankho olondola mu masekondi ochepa.',
        objectives: ['Kumvetsa zigawo za URL (https://, domain name, path).', 'Kugwiritsa ntchito Ctrl+T (New Tab), Ctrl+W (Close Tab), ndi Bookmarks (Ctrl+D).', 'Kugwiritsa ntchito search operators: "exact phrase", filetype:pdf, site:gov.mw.'],
        prerequisites: ['Computer Literacy'],
        explanationSections: [
          {
            heading: 'Zida Zofufuzira pa Search Engines',
            body: 'Ngati mukufuna mafunso akale a MSCE kapena lipoti la boma la Malawi ngati PDF, lembani: "MSCE biology past papers filetype:pdf" kapena "agriculture report site:gov.mw". Quotes (" ") zimaonetsetsa kuti Google ikufufuza mawu omwewo motsatizana.'
          }
        ],
        terminology: [
          { term: 'URL', english: 'Uniform Resource Locator', chichewa: 'Adiresi ya tsamba pa intaneti (mwachitsanzo https://softkhlome.web.app).' },
          { term: 'Incognito / Private Window', english: 'Private Browsing', chichewa: 'Windo lomwe silisunga browsing history kapena ma login mukaliseka.' }
        ],
        syntaxNotes: 'Browser: Ctrl+T (New Tab), Ctrl+Shift+T (Reopen closed tab), Ctrl+D (Bookmark).',
        codeExample: `const urlSample = "https://softkhlome.web.app/learn/internet-email";
const parsed = {
  protocol: "https (Encrypted)",
  domain: "softkhlome.web.app",
  path: "/learn/internet-email"
};
console.log("Parsed URL:", parsed);`,
        lineByLine: [{ line: 'protocol: "https"', meaning: 'Ikusonyeza kuti kulumikizana pakati pa inu ndi webusayiti ndi kotetezedwa.' }],
        expectedOutput: `Parsed URL: {"protocol":"https (Encrypted)","domain":"softkhlome.web.app","path":"/learn/internet-email"}`,
        practicalDemo: {
          scenarioTitle: 'Kubwezeretsa Tab Yomwe Mwatseka Mwangozi',
          steps: ['Mukadutsa m’ma tab ambiri ndikuchotsa yofunika, dinani Ctrl + Shift + T nthawi yomweyo.'],
          code: `console.log("Ctrl + Shift + T reopened the accidentally closed page!");`
        },
        commonMistakes: ['Kuyimba login ya bank kapena Gmail pa kompyuta ya cybercafe opanda kugwiritsa ntchito Incognito mode kapena ku-Sign Out.'],
        troubleshooting: [{ symptom: 'Tsamba likukana kusintha zinthu zatsopano', cause: 'Browser yasunga mbiri yakale (Cache).', fix: 'Dinani Ctrl + Shift + R (Hard Refresh).' }],
        exercises: [{ prompt: 'Lembani search query yokhala ndi site:.mw yofufuza "scholarship".', solution: `console.log('scholarship site:.mw');` }],
        quiz: [{ question: 'Mukamafufuza ma PDF okha pa Google, ndi operator iti yomwe mumawonjezera?', options: ['color:pdf', 'filetype:pdf', 'size:pdf'], correctIndex: 1, explanation: 'filetype:pdf imasankha mafailo a PDF okha.' }],
        assessment: { title: 'Smart Search Test', prompt: 'Lembani search queries ziwiri pogwiritsa ntchito quotes ndi site:.', passingCriteria: ['Operator yolondola'] },
        furtherReading: ['MDN: What is a URL?'],
        references: [{ label: 'MDN Web Docs: What is a URL?', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL', type: 'Research Reference' }]
      },
      {
        slug: 'professional-email-etiquette',
        title: 'Kulemba Email ya Ntchito, To / CC / BCC & Attachments',
        duration: '25 min',
        introduction:
          'Email si yofanana ndi WhatsApp; ndi chikalata chovomerezeka pa ntchito. Kudziwa kusiyana kwa CC ndi BCC kumakupulumutsani ku zolakwika za chinsinsi.',
        objectives: ['Kusiyanitsa To (Wolandira wamkulu), CC (Wodziwitsidwa), ndi BCC (Wodziwitsidwa mobisika).', 'Kulemba Subject Line yamphamvu.', 'Kutumiza Attachments ndi kukula kwake (PDF / ZIP / Google Drive link).'],
        prerequisites: ['Browsers & Smart Search'],
        explanationSections: [
          {
            heading: 'CC vs BCC',
            body: 'Mukatumiza email kwa anthu 50 omwe sadziwana (monga makasitomala kapena ofunsira ntchito), ikani ma email awo mu BCC kuti aliyense asamaone email ya mnzake.'
          }
        ],
        terminology: [
          { term: 'CC', english: 'Carbon Copy', chichewa: 'Kutumiza kope kwa munthu wina kuti adziwe, aliyense akuona.' },
          { term: 'BCC', english: 'Blind Carbon Copy', chichewa: 'Kutumiza kope mobisika kuti ena asaone email adiresi za anzawo.' }
        ],
        syntaxNotes: 'Subject -> Greeting -> Concise Body -> Attachment Check -> Sign-off & Signature.',
        codeExample: `const emailDraft = {
  to: "careers@company.mw",
  cc: "",
  bcc: "",
  subject: "Application for Accounts Assistant - Chikondi Banda",
  attachment: "Chikondi_Banda_CV.pdf",
  hasGreetingAndSignature: true
};
console.log("Ready to send?", Boolean(emailDraft.subject && emailDraft.attachment && emailDraft.hasGreetingAndSignature));`,
        lineByLine: [{ line: 'subject: "Application for Accounts Assistant..."', meaning: 'Subject iliyonse iyenera kufotokoza cholinga cha email.' }],
        expectedOutput: `Ready to send? true`,
        practicalDemo: {
          scenarioTitle: 'Kupewa Kutumiza Email Yopanda Attachment',
          steps: ['Ikani Attachment CHOYAMBA musanalembe adiresi ya munthu mu To:', 'Werengani dzina la file musanadine Send.'],
          code: `console.log("Attachment verified: Chikondi_Banda_CV.pdf (340 KB)");`
        },
        commonMistakes: ['Kulemba email yonse mkati mwa Subject bar!', 'Kudina "Reply All" pamene mukufuna kuyankha munthu mmodzi yekha.'],
        troubleshooting: [{ symptom: 'Gmail ikukana kutumiza file chifukwa ndilalikulu (> 25MB)', cause: 'Ma email ali ndi malire a 25MB.', fix: 'Upload fileyo ku Google Drive ndi kuika share link mkati mwa email.' }],
        exercises: [{ prompt: 'Sankhani pakati pa CC ndi BCC mukamaitana makasitomala 40 ku msonkhano.', solution: `console.log("Gwiritsani ntchito BCC kuti muteteze ma email a makasitomala.");` }],
        quiz: [{ question: 'Mukatumiza uthenga kwa makasitomala 30 omwe sakudziwana, ma email awo muyike mu gawo liti?', options: ['To', 'CC', 'BCC'], correctIndex: 2, explanation: 'BCC imabisa ma adiresi a wolandira aliyense kuti asamaonane.' }],
        assessment: { title: 'Job Application Email', prompt: 'Lembani draft ya email yofunsira ntchito yokhala ndi Subject, Greeting, Body, ndi Signature.', passingCriteria: ['Zigawo zonse zili m’malo mwake'] },
        furtherReading: ['Email Communication Best Practices'],
        references: [{ label: 'Microsoft Support: Email Etiquette & Outlook Basics', url: 'https://support.microsoft.com/en-us/outlook', type: 'Research Reference' }]
      },
      {
        slug: 'cloud-collaboration-and-forms',
        title: 'Cloud Storage (Google Drive / OneDrive) ndi Video Meetings',
        duration: '20 min',
        introduction: 'Masiku ano magulu amagwira ntchito limodzi pa Google Docs, Sheets, Zoom, ndi Google Meet kuchokera m’mizinda yosiyanasiyana.',
        objectives: ['Kugawana file (Viewer vs Commenter vs Editor permissions).', 'Kugwiritsa ntchito Mute, Camera, ndi Screen Share pa Google Meet/Zoom.', 'Kusunga ma link achinsinsi.'],
        prerequisites: ['Professional Email'],
        explanationSections: [
          {
            heading: 'Kusankha Permission Yoyenera Mukatumiza Link',
            body: 'Ngati mukufuna anthu awerenge lipoti lokha, sankhani "Viewer". Ngati mukufuna akonze zolakwika limodzi nanu, sankhani "Editor".'
          }
        ],
        terminology: [
          { term: 'Viewer vs Editor', english: 'Access Permissions', chichewa: 'Ufulu wowerenga kokha (Viewer) kapena wosinthanso zolemba (Editor).' }
        ],
        syntaxNotes: 'Share Settings -> Restricted vs Anyone with link -> Role (Viewer / Commenter / Editor).',
        codeExample: `const driveShare = { file: "2026_Budget.xlsx", access: "Anyone with link", role: "Viewer" };
console.log("Safe read-only link shared:", driveShare.role === "Viewer");`,
        lineByLine: [{ line: 'role: "Viewer"', meaning: 'Imapewa kuti anthu asinthe manambala anu mwangozi.' }],
        expectedOutput: `Safe read-only link shared: true`,
        practicalDemo: {
          scenarioTitle: 'Kuyendetsa Msonkhano wa Pa Video Bwino',
          steps: ['Zimitsani Microphone (Mute) ngati simukulankhula kuti phokoso lisasokoneze.', 'Yesani internet yanu masekondi 5 msonkhano usanayambe.'],
          code: `console.log("Mic muted when listening, Screen Share ready.");`
        },
        commonMistakes: ['Kupereka "Editor" access pa template yoyambirira nkubweretsa kuti anthu onse asintha file yanu.'],
        troubleshooting: [{ symptom: 'Mnzanu akuti "Need Access" atadina link ya Google Drive', cause: 'Share settings ili pa "Restricted".', fix: 'Sinthani kukhala "Anyone with the link" kapena onjezani email yake.' }],
        exercises: [{ prompt: 'Sankhani permission yoyenera mukafuna gulu lipereke malingaliro okha osasintha text.', solution: `console.log("Commenter");` }],
        quiz: [{ question: 'Mukafuna munthu awerenge chikalata chanu pa Google Drive popanda kusintha chilichonse, musankhe role iti?', options: ['Editor', 'Owner', 'Viewer'], correctIndex: 2, explanation: 'Viewer amaloledwa kuwerenga kapena ku-download kokha.' }],
        assessment: { title: 'Cloud Collaboration Setup', prompt: 'Fotokozani kusiyana kwa Viewer, Commenter, ndi Editor.', passingCriteria: ['Zonse zafotokozedwa molondola'] },
        furtherReading: ['Cloud File Sharing Basics'],
        references: [{ label: 'Microsoft OneDrive Sharing & Permissions', url: 'https://support.microsoft.com/en-us/onedrive', type: 'Research Reference' }]
      },
      {
        slug: 'information-literacy',
        title: 'Kuzindikira Nkhani Zabodza (Fact-Checking) & AI Search Responsibility',
        duration: '20 min',
        introduction: 'Si zonse zomwe zili pa intaneti kapena WhatsApp zomwe zili zoona. Timafunika luso lowunika magwero a uthenga.',
        objectives: ['Kuyang’ana gwero la nkhani (Source, Date, Evidence).', 'Kusamala ndi uthenga wonyenga wa "mwaopatsidwa ndalama za ulere".', 'Kulemekeza copyright ya zithunzi ndi zolemba.'],
        prerequisites: ['Cloud Collaboration'],
        explanationSections: [
          {
            heading: 'Checklists za Fact-Checking',
            body: 'Nkhani isanagawidwe: (1) Kodi ikuchokera ku bungwe lodziwika bwino? (2) Kodi tsiku lake ndilatsopano? (3) Kodi webusayiti yoyenera (monga malawi.gov.mw kapena mbsmw.org) ikutsimikizira izi?'
          }
        ],
        terminology: [
          { term: 'Misinformation', english: 'False / Misleading Info', chichewa: 'Uthenga wabodza kapena wochititsa mantha wopanda umboni.' },
          { term: 'Copyright', english: 'Intellectual Property', chichewa: 'Lamulo loteteza zolemba, nyimbo, ndi zithunzi za munthu wina.' }
        ],
        syntaxNotes: 'Verify: Who wrote it? -> What is the URL? -> Is there primary evidence?',
        codeExample: `const article = { source: "official-bank.mw", hasHttps: true, promisesFreeMoney: false };
console.log("Trustworthy check passed:", article.hasHttps && !article.promisesFreeMoney);`,
        lineByLine: [{ line: '!article.promisesFreeMoney', meaning: 'Ma link omwe amalonjeza ndalama zaulere nthawi zambiri ndi achinyengo.' }],
        expectedOutput: `Trustworthy check passed: true`,
        practicalDemo: {
          scenarioTitle: 'Kupeza Zithunzi Zaulere Opanda Copyright Problems',
          steps: ['Gwiritsani ntchito Unsplash, Pexels, kapena Wikimedia Commons CC0 m’malo mwa zithunzi za watermark.'],
          code: `console.log("Verified CC0/Royalty-Free image source.");`
        },
        commonMistakes: ['Kutumiza ma link achinyengo kwa abwenzi pa WhatsApp poganiza kuti ndi zoona.'],
        troubleshooting: [{ symptom: 'Link ikunena kuti mukuyenera kugawira magulu 10 kuti mulandire mphatso', cause: 'Ndi phishing / scam link.', fix: 'Tsekani tsambalo nthawi yomweyo ndipo osagawana.' }],
        exercises: [{ prompt: 'Tchulani zizindikiro ziwiri za scam website.', solution: `console.log("URL yodabwitsa + kulonjeza mphatso zosatheka.");` }],
        quiz: [{ question: 'Chinthu choyamba kuchita mukalandira uthenga wodabwitsa wa bank pa WhatsApp ndi chiyani?', options: ['Dinani link nthawi yomweyo', 'Yang’anani pa webusayiti kapena nambala yeniyeni ya bankiyo', 'Tumizirani anthu 20'], correctIndex: 1, explanation: 'Nthawi zonse tsimikizirani kudzera pa kanjira kachibwibwi kapena oficial contact.' }],
        assessment: { title: 'Digital Media Audit', prompt: 'Fotokozani zifukwa zitatu zowunikira nkhani isanagawidwe.', passingCriteria: ['Source, URL/HTTPS, Evidence'] },
        furtherReading: ['Internet Media Literacy Basics'],
        references: [{ label: 'Google Safety Center: Spot Scams & Phishing', url: 'https://safety.google/', type: 'Research Reference' }]
      }
    ]
  }),

  // 7. FILE MANAGEMENT
  buildLiteracyCourse({
    slug: 'file-management',
    title: 'File Management',
    chichewaTitle: 'Kasanja ka Mafailo ndi Ma Folder Mwaukadaulo',
    tagline: 'Sungani mafailo anu mosavuta kupeza, gwiritsani ntchito File Extensions, ZIP compression, ndi Backups.',
    description:
      'Phunzirani File Explorer (Windows) / Finder (macOS), folder hierarchy, naming conventions, file extensions (.docx, .pdf, .xlsx, .zip), Recycle Bin, ndi USB drives.',
    icon: 'bi-folder2-open',
    sandboxType: 'javascript',
    estimatedHours: 12,
    prerequisites: ['Computer Literacy'],
    objectives: [
      'Kumanga Folder Tree yomveka (Work / School / Personal -> Year -> Project).',
      'Kuzindikira File Extensions ndi kusankha format yoyenera.',
      'Kuchepetsa kukula kwa mafailo ndi ZIP (.zip) compression.',
      'Kuchotsa (Delete), kubwezeretsa kuchokera ku Recycle Bin, ndi kusamutsa USB Safely.'
    ],
    relatedCourses: ['computer-literacy-basics', 'os-usage', 'digital-safety'],
    sourceIds: ['microsoft-support'],
    capstoneTitle: 'Kukonza Folder Tree ya Dipatimenti ya Accounts ku Lilongwe',
    capstoneScenario:
      'Kompyuta ya accounts ili ndi mafailo 400 otayika pa Desktop ndi mu Downloads omwe alibe mayina omveka. Pangani dongosolo la ma folder ndi naming convention yaukhondo.',
    capstoneRequirements: [
      'Pangani folder tree ya 2026_Accounts -> Invoices, Payroll, Tax_Returns, Receipts.',
      'Perekani mayina a mafailo otsatira njira ya YYYY-MM-DD_Client_Type.pdf.',
      'Pangani .zip archive ya zikalata za 2025.',
      'Tsimikizirani backup pa External Drive.'
    ],
    capstoneDeliverables: ['Folder Architecture Blueprint', 'Naming Standard Guide'],
    lessonsSpec: [
      {
        slug: 'folders-and-file-explorer',
        title: 'Ma Folder, File Paths ndi Naming Conventions',
        duration: '20 min',
        introduction:
          'Desktop yodzaza ndi mafailo 100 imachedwetsa ntchito ndikupangitsa kusowa kwa zikalata. Tidzikonza njira zosavuta zosungira mafailo kuti chilichonse chipezeke mu masekondi atatu.',
        objectives: ['Kumvetsa File Path (mwachitsanzo C:\\Users\\Brian\\Documents\\Projects).', 'Kugwiritsa ntchito Ctrl+Shift+N kupanga New Folder.', 'Kulemba mayina a mafailo okhala ndi date prefix (2026-11-15_Report.pdf).'],
        prerequisites: ['Computer Literacy'],
        explanationSections: [
          {
            heading: 'Chifukwa chiyani Date Format ya YYYY-MM-DD ndi Yabwino?',
            body: 'Tikayamba dzina la file ndi 2026-11-15 (Chaka-Mwezi-Tsiku), kompyuta imasanja mafailo onse malinga ndi nthawi mosadandaula. Pewani "final_v2_final_REAL.docx"!'
          }
        ],
        terminology: [
          { term: 'Directory / Folder', english: 'Folder', chichewa: 'Chikwama cha digito chomwe chimasunga mafailo ndi ma folder ena.' },
          { term: 'File Path', english: 'File System Path', chichewa: 'Njira yonse yofikira pa file kuchokera pa drive.' }
        ],
        syntaxNotes: 'Shortcuts: Win+E (File Explorer), F2 (Rename file), Ctrl+Shift+N (New Folder).',
        codeExample: `const files = [
  "2026-01-15_Invoice_Malawi.pdf",
  "2026-03-02_Budget_Draft.xlsx",
  "2026-02-10_Minutes_Meeting.docx"
];
console.log("Sorted chronologically:", [...files].sort());`,
        lineByLine: [{ line: '[...files].sort()', meaning: 'Ikusonyeza momwe YYYY-MM-DD imasanjira mafailo mwachindunji malinga ndi nthawi.' }],
        expectedOutput: `Sorted chronologically: ["2026-01-15_Invoice_Malawi.pdf","2026-02-10_Minutes_Meeting.docx","2026-03-02_Budget_Draft.xlsx"]`,
        practicalDemo: {
          scenarioTitle: 'Sinthani Dzina la File Mwachangu ndi F2',
          steps: ['Dinani pa file kamodzi.', 'Kanikizani F2 (kapena Fn+F2 pa laptop zina) ndipo lembani dzina latsopano.'],
          code: `console.log("Renamed file cleanly using F2.");`
        },
        commonMistakes: ['Kusiya zikalata zonse mu Downloads folder zomwe zimadzaza drive C.', 'Kusintha file extension (.pdf) mwangozi mukachita Rename.'],
        troubleshooting: [{ symptom: 'Sindingathe kufufuta kapena kusintha dzina la file', cause: 'Fileyo idakali yotseguka mu Word kapena Excel.', fix: 'Tsekani pulogalamu yomwe yatsegula fileyo kaye.' }],
        exercises: [{ prompt: 'Sinthani "budget nov 2026" kukhala dzina la standard YYYY-MM-DD.', solution: `console.log("2026-11-01_Budget.xlsx");` }],
        quiz: [{ question: 'Kuti mupange New Folder mwachangu mu Windows File Explorer, shortcut yake ndi iti?', options: ['Ctrl + P', 'Ctrl + Shift + N', 'Alt + Z'], correctIndex: 1, explanation: 'Ctrl + Shift + N imapanga New Folder nthawi yomweyo.' }],
        assessment: { title: 'Clean Naming Structure', prompt: 'Lembani folder tree ya makalata a sukulu kapena ofesi.', passingCriteria: ['Hierarchy yomveka ndi mayina olondola'] },
        furtherReading: ['Microsoft Support: File Explorer Basics'],
        references: [{ label: 'Microsoft Support: Find and Open File Explorer', url: 'https://support.microsoft.com/en-us/windows/find-and-open-file-explorer-ef370130-1cca-9dc5-e0df-2f7416fe1cb1', type: 'Research Reference' }]
      },
      {
        slug: 'file-extensions-and-types',
        title: 'File Extensions (.docx, .pdf, .xlsx, .jpg, .png, .mp4) & Hidden Extensions',
        duration: '20 min',
        introduction:
          'File extension (monga .pdf kapena .exe) imauza Windows kuti itsegule fileyo ndi pulogalamu iti. Kuonetsa ma file extensions kumatetezanso ku ma virus.',
        objectives: ['Kuzindikira mafailo a Zikalata (.docx, .pdf, .txt), Zithunzi (.jpg, .png, .svg), ndi Mapulogalamu (.exe, .bat).', 'Kuyatsa "File name extensions" mu File Explorer View menu.'],
        prerequisites: ['Folders & Naming'],
        explanationSections: [
          {
            heading: 'Tetezani Kompyuta Poyatsa File Extensions',
            body: 'Mwina mukalandira file yotchedwa "Invoice.pdf.exe", ngati extensions zili zobisika mungawone ngati "Invoice.pdf" nkumaganiza kuti ndi PDF, pamene ndi .exe program! Yatsani Show -> File name extensions.'
          }
        ],
        terminology: [
          { term: '.pdf', english: 'Portable Document Format', chichewa: 'Chikalata chomwe sichimasintha mawonekedwe pa foni kapena kompyuta iliyonse.' },
          { term: '.csv', english: 'Comma-Separated Values', chichewa: 'File yosavuta ya tebulo lomwe limatseguka mu Excel, Python, ndi SQL.' }
        ],
        syntaxNotes: 'View -> Show -> File name extensions | Never rename .docx directly to .pdf — use Export/Save As!',
        codeExample: `const extensionMap = {
  ".docx": "Microsoft Word Document",
  ".xlsx": "Microsoft Excel Spreadsheet",
  ".pdf": "Portable Document Format (Read-only layout)",
  ".zip": "Compressed Archive",
  ".exe": "Windows Executable Program (Check safety!)"
};
Object.entries(extensionMap).forEach(([ext, desc]) => console.log(ext + " -> " + desc));`,
        lineByLine: [{ line: '".pdf": "Portable Document Format"', meaning: 'PDF ndi yabwino kwambiri potumiza ma CV ndi malipoti.' }],
        expectedOutput: `.docx -> Microsoft Word Document
.xlsx -> Microsoft Excel Spreadsheet
.pdf -> Portable Document Format (Read-only layout)
.zip -> Compressed Archive
.exe -> Windows Executable Program (Check safety!)`,
        practicalDemo: {
          scenarioTitle: 'Kusiyanitsa PNG (Transparent) vs JPG (Photos)',
          steps: ['Gwiritsani ntchito JPG pa zithunzi za kamera.', 'Gwiritsani ntchito PNG pa ma logo omwe safuna background yoyera.'],
          code: `console.log("Logo saved as PNG; Team Photo saved as JPG.");`
        },
        commonMistakes: ['Kusintha dzina la file kuchoka pa "report.docx" kupita ku "report.pdf" pogwiritsa ntchito Rename — izi zimawononga fileyo!'],
        troubleshooting: [{ symptom: 'File ikukana kutseguka ndikutulutsa "File corrupted" itasinthidwa dzina', cause: 'Mwasintha extension pogwiritsa ntchito Rename m’malo mwa Save As.', fix: 'Bwezani extension yoyambirira ndikugwiritsa ntchito File -> Export -> PDF.' }],
        exercises: [{ prompt: 'Tchulani extension yabwino yotumizira CV kwa employer.', solution: `console.log(".pdf");` }],
        quiz: [{ question: 'File yotchedwa "Salary.pdf.exe" ndi yotani kwenikweni?', options: ['Chikalata cha PDF', 'Pulogalamu ya Windows (.exe) yomwe ikhoza kukhala virus', 'Nyimbo ya MP3'], correctIndex: 1, explanation: 'Extension yomaliza (.exe) ndiyo imadziwitsa mtundu weniweni wa file.' }],
        assessment: { title: 'Extension Matching', prompt: 'Fotokozani kusiyana kwa .docx, .csv, ndi .pdf.', passingCriteria: ['Kumvetsa bwino ma format atatu'] },
        furtherReading: ['Windows File Extensions Guide'],
        references: [{ label: 'Microsoft Support: Common File Name Extensions', url: 'https://support.microsoft.com/en-us/windows/common-file-name-extensions-in-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01', type: 'Research Reference' }]
      },
      {
        slug: 'zip-compression-and-usb',
        title: 'ZIP Compression, Recycle Bin & Safely Ejecting USB Drives',
        duration: '20 min',
        sandboxType: 'javascript',
        introduction: 'Mukafuna kutumiza mafailo 20 pa email nthawi imodzi, mumawapangira chikwama chimodzi cha .ZIP. Komanso pamene mukuchotsa USB flash, mukuyenera ku-Eject moyenera.',
        objectives: ['Kupanga .zip (Compress to ZIP file) ndi ku-Extract (Extract All).', 'Kubwezeretsa mafailo kuchokera ku Recycle Bin vs Shift+Delete.', 'Kuchotsa Flash Drive ndi "Safely Remove Hardware".'],
        prerequisites: ['File Extensions'],
        explanationSections: [
          {
            heading: 'Chifukwa Chiyani Timachita Safely Eject USB?',
            body: 'Kompyuta imasunga pang’ono zomwe ikulemba mu memory (write caching). Mukakoka flash drive mwadzidzidzi pamene ikulemba, mafailo anu akhoza kuonongeka (corrupt).'
          }
        ],
        terminology: [
          { term: 'ZIP / Extract', english: 'Archive Compression & Extraction', chichewa: 'Kuphatikiza mafailo ambiri kukhala file imodzi yochepa (ZIP) ndikuwatulutsanso.' },
          { term: 'Shift + Delete', english: 'Permanent Delete', chichewa: 'Kufufuta file popanda kuipititsa ku Recycle Bin (samalani!).' }
        ],
        syntaxNotes: 'Right-click -> Compress to ZIP file | Right-click ZIP -> Extract All.',
        codeExample: `const originalMb = 48;
const zipMb = 19;
const savedPct = Math.round(((originalMb - zipMb) / originalMb) * 100);
console.log("ZIP compression saved " + savedPct + "% space (New size: " + zipMb + "MB)");`,
        lineByLine: [{ line: 'originalMb - zipMb', meaning: 'Ikusonyeza momwe ZIP imachepetsera kukula kwa mafailo ambiri.' }],
        expectedOutput: `ZIP compression saved 60% space (New size: 19MB)`,
        practicalDemo: {
          scenarioTitle: 'Ku-Extract ZIP File Yochokera pa Intaneti',
          steps: ['Musagwire ntchito mkati mwa ZIP folder.', 'Right-click -> Extract All musanatsegule mapulogalamu kapena ma code.'],
          code: `console.log("Extracted cleanly to C:/Users/Downloads/Project/");`
        },
        commonMistakes: ['Kutsegula pulogalamu kapena HTML page mkati mwa .zip popanda Extract All.'],
        troubleshooting: [{ symptom: 'Windows ikuti "USB device is currently in use" mukafuna Eject', cause: 'File explorer kapena Word idakali yotsegula file pa flash drive.', fix: 'Tsekani mafailo onse a pa flashyo ndi mawindo a File Explorer, kenako yesaninso.' }],
        exercises: [{ prompt: 'Werengerani space yopulumutsidwa ngati 100MB ya DOCX yakhala 40MB mu ZIP.', solution: `console.log(((100-40)/100)*100 + "% saved");` }],
        quiz: [{ question: 'Mukalandira project_files.zip, choyamba kuchita musanayambe kugwiritsa ntchito zomwe zili mkati ndi chiyani?', options: ['Sinthani dzina', 'Right-click -> Extract All', 'Fufutani'], correctIndex: 1, explanation: 'Extract All imamasula mafailo onse kuti agwire ntchito bwino.' }],
        assessment: { title: 'Archive & Recovery Task', prompt: 'Fotokozani kusiyana kwa Delete wamba ndi Shift + Delete.', passingCriteria: ['Recycle Bin vs Permanent Deletion'] },
        furtherReading: ['Microsoft Support: Zip and Unzip Files'],
        references: [{ label: 'Microsoft Support: Zip and Unzip Files', url: 'https://support.microsoft.com/en-us/windows/zip-and-unzip-files-8d28fa72-f2f9-712f-67df-f80cf89fd4e5', type: 'Research Reference' }]
      },
      {
        slug: 'backup-and-search',
        title: 'Kufufuza Mafailo, Disk Cleanup ndi Backup Strategy',
        duration: '20 min',
        sandboxType: 'javascript',
        introduction:
          'Hard drive ikhoza kuonongeka tsiku lirilonse kapena laptop ikhoza kubedwa. Backup ndiyo chitsimikizo chokha choti ntchito yanu ya zaka zambiri siyingathe.',
        objectives: ['Kufufuza mafailo pogwiritsa ntchito File Explorer Search (ext:pdf, datemodified:today).', 'Kugwiritsa ntchito Storage Sense kapena Disk Cleanup.', 'Kukhazikitsa automatic sync pa OneDrive/Google Drive + External HDD.'],
        prerequisites: ['ZIP & USB Safety'],
        explanationSections: [
          {
            heading: 'Storage Audit ndi Cleanup',
            body: 'Pitani ku Settings -> System -> Storage kuti muone komwe malo a kompyuta akuthera: Temporary files, Recycle Bin, ndi Videos zazing’ono kapena zochuluka.'
          }
        ],
        terminology: [
          { term: 'Storage Sense', english: 'Automatic Disk Cleanup', chichewa: 'Chida cha Windows chomwe chimachotsa temporary files yokha disk ikayamba kudzala.' }
        ],
        syntaxNotes: 'Search Filters: *.pdf (ma PDF onse) | size:>10MB (mafailo oposa 10MB).',
        codeExample: `const diskGb = 256;
const usedGb = 228;
const freePct = Math.round(((diskGb - usedGb) / diskGb) * 100);
console.log("Free space:", freePct + "%", freePct < 15 ? "(WARNING: Run Cleanup!)" : "(Healthy)");`,
        lineByLine: [{ line: 'freePct < 15', meaning: 'Kompyuta ikafika pansi pa 15% free space, imayamba kuchedwa kwambiri.' }],
        expectedOutput: `Free space: 11% (WARNING: Run Cleanup!)`,
        practicalDemo: {
          scenarioTitle: 'Kupeza Mafailo Akuluakulu Omwe Akudzaza Kompyuta',
          steps: ['Tsegulani File Explorer -> This PC.', 'Mu Search bar lembani: size:gigantic kuti muone mafailo akuluakulu.'],
          code: `console.log("Found 3 unused 4GB ISO installers in Downloads.");`
        },
        commonMistakes: ['Kusunga backup yokhayo mu Drive D ya pa laptop yemweyo — ngati laptopyo yataika kapena hard drive yawonongeka, makope onse apita!'],
        troubleshooting: [{ symptom: 'SSD/HDD ikupanga zizindikiro za Slow Boot', cause: 'Drive C ili ndi free space yochepera 5GB.', fix: 'Tulutsani Recycle Bin, Downloads zakale, ndi Temp files.' }],
        exercises: [{ prompt: 'Lembani search filter yopezera Excel files zonse zomwe zili ndi mawu akuti "Lilongwe".', solution: `console.log("Lilongwe ext:xlsx");` }],
        quiz: [{ question: 'Chifukwa chiyani kusunga backup pa Drive D yokha pa kompyuta yemweyo sikokwanira?', options: ['Drive D ndi yochepa nthawi zonse', 'Ngati hard drive yonse yaonongeka kapena laptop yabedwa, C ndi D zonse zimatayika', 'Drive D siyisunga ma PDF'], correctIndex: 1, explanation: 'Backup yeniyeni iyenera kukhala pa chipangizo china (External drive kapena Cloud).' }],
        assessment: { title: '3-2-1 Backup Architecture', prompt: 'Lembani dongosolo la backup la zikalata za bizinesi.', passingCriteria: ['Local + External/USB + Cloud copy'] },
        furtherReading: ['Windows Storage Management'],
        references: [{ label: 'Microsoft Support: Free up drive space in Windows', url: 'https://support.microsoft.com/en-us/windows/free-up-drive-space-in-windows-a18fae02-a0fa-8df9-9838-8970f9939de4', type: 'Research Reference' }]
      }
    ]
  }),

  // 8. DIGITAL SAFETY
  buildLiteracyCourse({
    slug: 'digital-safety',
    title: 'Digital Safety & Cyber Hygiene',
    chichewaTitle: 'Chitetezo cha Pa Intaneti ndi Zipangizo',
    tagline: 'Tetezani ma akaunti anu a Mobile Money, Email, Facebook, ndi Data ku zigawenga za pa intaneti.',
    description:
      'Phunzirani chitetezo chofunikira pa tsiku ndi tsiku ku Malawi: ma password amphamvu, Two-Factor Authentication (2FA), kuzindikira Phishing / Mobile Money scams, ndi Antivirus.',
    icon: 'bi-shield-lock',
    sandboxType: 'javascript',
    estimatedHours: 14,
    prerequisites: ['Computer Literacy'],
    objectives: [
      'Kupanga Passphrases zolimba ndi kugwiritsa ntchito Password Manager (Bitwarden / Browser vault).',
      'Kuyatsa Two-Factor Authentication (2FA) pa Gmail, WhatsApp, ndi social media.',
      'Kuzindikira Mobile Money scams, phishing links, ndi fake job offers.',
      'Kusamala pa Public Wi-Fi ndi kupanga Windows Defender scans.'
    ],
    relatedCourses: ['internet-email', 'cybersecurity', 'database-security'],
    sourceIds: ['owasp', 'microsoft-support'],
    capstoneTitle: 'Kukhazikitsa Chitetezo cha Digital pa Akaunti 5 Zofunikira',
    capstoneScenario:
      'Mukukonza akaunti za CEO wa kampani ya ku Blantyre yemwe nthawi zonse amagwiritsa ntchito password imodzi ("123456") pa Gmail, Facebook, ndi Bank.',
    capstoneRequirements: [
      'Sinthani password iliyonse kukhala passphrase yapadera ya zilembo 14+.',
      'Yatsani 2FA pa Email, WhatsApp (Two-Step Verification PIN), ndi Social Media.',
      'Yendetsani Windows Defender Quick Scan.',
      'Lembani malangizo othandiza kupewa Mobile Money & WhatsApp impersonation.'
    ],
    capstoneDeliverables: ['Account Hardening Report', 'Anti-Phishing Awareness Guide'],
    lessonsSpec: [
      {
        slug: 'passwords-and-2fa',
        title: 'Ma Password Amphamvu, Passphrases & Two-Factor Authentication (2FA)',
        duration: '25 min',
        introduction:
          'Password monga "123456", "Malawi2024", kapena tsiku lanu lobadwa imathyoledwa ndi makompyuta a achifwamba m’mphindi zochepera sekondi imodzi. Tiyeni tiphunzire momwe timapangira Passphrase ndi 2FA.',
        objectives: ['Kupanga Passphrase ya mawu 4 osakhudzana (monga Nyanja!Ufa#Moto*42).', 'Kugwiritsa ntchito password yosiyana pa akaunti iliyonse.', 'Kuyatsa 2FA ndi Authenticator App kapena WhatsApp Two-Step PIN.'],
        prerequisites: ['Computer Literacy'],
        explanationSections: [
          {
            heading: 'N’chifukwa Chiyani 2FA (Two-Factor Authentication) Ndi Yofunikira?',
            body: 'Ngakhale wakuba atadziwa password yanu, sangalowe mu akaunti yanu popanda code ya masekondi 30 yomwe ili pa foni yanu yokha. Pa WhatsApp, yatsani Settings -> Account -> Two-step verification kuti aliyense asaba nambala yanu.'
          }
        ],
        terminology: [
          { term: 'Passphrase', english: 'Long Memorable Passphrase', chichewa: 'Password yayitali yokhala ndi mawu angapo, nambala, ndi zizindikiro.' },
          { term: '2FA', english: 'Two-Factor Authentication', chichewa: 'Chitetezo chachiwiri chokhala ndi code ya pa foni kapena Authenticator pambuyo pa password.' }
        ],
        syntaxNotes: 'Strong Password Rule: Length >= 14 chars + Unique per site + 2FA enabled.',
        codeExample: `function checkPasswordStrength(pw) {
  const longEnough = pw.length >= 12;
  const hasNumber = /\\d/.test(pw);
  const hasSymbol = /[!@#$%^&*]/.test(pw);
  const score = [longEnough, hasNumber, hasSymbol].filter(Boolean).length;
  return score === 3 ? "Yolimba Bwino (Strong)" : "Yofooka (Sintha Password!)";
}

console.log("123456 ->", checkPasswordStrength("123456"));
console.log("Bunda#Ufa92! ->", checkPasswordStrength("Bunda#Ufa92!"));`,
        lineByLine: [{ line: 'pw.length >= 12', meaning: 'Utali wa password ndi chinthu chachikulu chomwe chimachititsa kuti isathyoledwe mosavuta.' }],
        expectedOutput: `123456 -> Yofooka (Sintha Password!)
Bunda#Ufa92! -> Yolimba Bwino (Strong)`,
        practicalDemo: {
          scenarioTitle: 'Kuyatsa WhatsApp Two-Step Verification mu Masekondi 30',
          steps: ['Tsegulani WhatsApp -> Settings -> Account -> Two-step verification -> Turn On.', 'Ikani PIN ya manambala 6 omwe mumawakumbukira + Email yobwezerera.'],
          code: `console.log("WhatsApp 2FA enabled — SIM swap / verification code hijacking blocked.");`
        },
        commonMistakes: ['Kugwiritsa ntchito password imodzi pa Facebook, Gmail, ndi Moodle — imodzi ikabedwa, zonse zimatsegulidwa.'],
        troubleshooting: [{ symptom: 'Ndaiwala ma password onse chifukwa aliyense ali ndi yake', cause: 'Simukugwiritsa ntchito Password Manager.', fix: 'Gwiritsani ntchito Password Manager yovomerezeka monga Bitwarden yokhala ndi Master Passphrase imodzi.' }],
        exercises: [{ prompt: 'Yesani checkPasswordStrength() pa "Lilongwe!2026".', solution: `console.log(checkPasswordStrength("Lilongwe!2026"));` }],
        quiz: [{ question: 'Chifukwa chiyani WhatsApp Two-Step Verification ili yofunikira?', options: ['Imaonjezera ma emojis', 'Imateteza akaunti yanu kuti wina asaba WhatsApp yanu ngakhale apeze SMS code', 'Imasunga ma video'], correctIndex: 1, explanation: 'PIN ya Two-step verification imaletsa obera kuti asachite register nambala yanu.' }],
        assessment: { title: 'Password & 2FA Audit', prompt: 'Lembani momwe mungatetezere akaunti ya Gmail ku achifwamba.', passingCriteria: ['Passphrase 14+ chars, Authenticator 2FA, Backup codes'] },
        furtherReading: ['OWASP Authentication Cheat Sheet'],
        references: [{ label: 'OWASP Authentication Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html', type: 'Technical Reference (CC BY-SA 4.0)' }]
      },
      {
        slug: 'phishing-and-scam-detection',
        title: 'Kuzindikira Phishing, Mobile Money Scams & Social Engineering',
        duration: '25 min',
        introduction:
          'Ku Malawi, anthu ambiri amataya ndalama kudzera mu mafoni abodza oti "Mwapata Airtel Money / Mpamba mwangozi, bwezani" kapena ma link a WhatsApp olemba kuti bank ikufuna PIN yanu.',
        objectives: ['Kuzindikira ma Phishing Emails ndi Fake URLs.', 'Kudziwa kuti Bank kapena Telecom siyimafuna PIN yanu kapena OTP.', 'Kuwerenga Sender Domain musanadine link.'],
        prerequisites: ['Passwords & 2FA'],
        explanationSections: [
          {
            heading: 'Zizindikiro za Phishing Attack',
            body: '(1) Kuopseza ndi kufulumira ("Akaunti yanu itsekedwa m’maola 2!"). (2) Domain yolakwika monga `airte1-mw-login.com` m’malo mwa `airtel.mw`. (3) Kupempha PIN, Password, kapena OTP code.'
          }
        ],
        terminology: [
          { term: 'Phishing', english: 'Phishing Scam', chichewa: 'Kuyesa kunyengerera munthu kuti apereke password kapena PIN pogwiritsa ntchito uthenga wabodza.' },
          { term: 'OTP', english: 'One-Time Password', chichewa: 'Nambala yachinsinsi yogwiritsidwa ntchito kamodzi kokha — musayipereke kwa aliyense!' }
        ],
        syntaxNotes: 'Check Domain Strictly: official.bank.mw != official-bank-verify.xyz.',
        codeExample: `const incomingLinks = [
  "https://softkhlome.web.app/learn",
  "http://mba-bank-free-bonus.xyz/login",
  "https://accounts.google.com"
];

incomingLinks.forEach(url => {
  const suspicious = url.includes("free-bonus") || url.startsWith("http://");
  console.log(url + " -> " + (suspicious ? "CHENJEZO: PHISHING RISK" : "Safe/Expected Format"));
});`,
        lineByLine: [{ line: 'url.startsWith("http://")', meaning: 'Ma login pages okhala opanda HTTPS ndi achinyengo kapena osatetezeka.' }],
        expectedOutput: `https://softkhlome.web.app/learn -> Safe/Expected Format
http://mba-bank-free-bonus.xyz/login -> CHENJEZO: PHISHING RISK
https://accounts.google.com -> Safe/Expected Format`,
        practicalDemo: {
          scenarioTitle: 'Kuyesa kwa Mobile Money Impersonation',
          steps: ['Wina akaimba kuti wanakutumizirani ndalama molakwika, yang’anani BALANCE yanu yeniyeni (*211# / *444#) musanatumize kalikonse!'],
          code: `console.log("Always verify official balance USSD first, never trust edited SMS text!");`
        },
        commonMistakes: ['Kuganiza kuti SMS yolembedwa ndi munthu wamba yokhala ndi "You have received MWK 50,000" ndi yochokera ku Telco.'],
        troubleshooting: [{ symptom: 'Mwadina link yachinyengo ndikulemba password yanu', cause: 'Akaunti yanu ili pachiswe.', fix: 'Sinthani password nthawi yomweyo, yatsani 2FA, ndipo tulukani pa All Logged-in Devices.' }],
        exercises: [{ prompt: 'Pezani chifukwa chomwe "gmai1-security-check.com" ili yachinyengo.', solution: `console.log("L imasinthidwa ndi 1 (typosquatting)");` }],
        quiz: [{ question: 'Wogwira ntchito wa ku Bank kapena Mobile Money akakupemphani OTP code yomwe yangofika pa foni yanu, mukuyenera kutani?', options: ['Mupatse nthawi yomweyo', 'Musapereke! Bank siyimafuna PIN kapena OTP yanu', 'Ikani pa Facebook'], correctIndex: 1, explanation: 'OTP ndi ya inu nokha; opempha OTP ndi achifwamba.' }],
        assessment: { title: 'Scam Response Plan', prompt: 'Lembani zochita zitatu ngati mwalandira SMS yoti mwapambana galimoto yomwe simunalowe mpikisano.', passingCriteria: ['Osadina link, osatumiza ndalama za registration, delete'] },
        furtherReading: ['CISA Phishing Guidance'],
        references: [{ label: 'Microsoft Security: Protect Yourself from Phishing', url: 'https://support.microsoft.com/en-us/windows/protect-yourself-from-phishing-0c7ea947-ba98-3bd9-7184-430e1f860a44', type: 'Research Reference' }]
      },
      {
        slug: 'device-security-and-antivirus',
        title: 'Chitetezo cha Laptop, USB Drives, Updates & Antivirus',
        duration: '20 min',
        introduction:
          'USB flash drive ya mnzanu yokhala ndi shortcut virus kapena kompyuta yopanda antivirus ingafufute mapulojekiti anu onse. Tiyeni tidziwe mmene Windows Security imagwirira ntchito.',
        objectives: ['Kugwiritsa ntchito Microsoft Defender Antivirus.', 'Kusanja (Scan) USB flash drive musanatsegule mafailo.', 'Kutseka kompyuta ndi BitLocker / Device Encryption.'],
        prerequisites: ['Phishing Detection'],
        explanationSections: [
          {
            heading: 'Windows Defender Ndikokwanira Kwa Ambiri',
            body: 'Windows 10 ndi 11 ili kale ndi Microsoft Defender yomwe imakhala yamphamvu kwambiri ikapatsidwa updates nthawi zonse. Simukuyenera kuika ma antivirus atatu nthawi imodzi (amatsekana).'
          }
        ],
        terminology: [
          { term: 'Malware / Ransomware', english: 'Malicious Software', chichewa: 'Pulogalamu yoipa yomwe imawononga kapena kutseka mafailo mpaka mutalipira.' },
          { term: 'Firewall', english: 'Network Firewall', chichewa: 'Chotchinga chomwe chimaletsa intaneti yolakwika kulowa mu kompyuta yanu.' }
        ],
        syntaxNotes: 'Windows Security -> Virus & threat protection -> Quick Scan | Right-click USB -> Scan with Microsoft Defender.',
        codeExample: `const securityChecks = { defenderEnabled: true, firewallOn: true, osUpdated: true };
console.log("Laptop protection healthy:", securityChecks.defenderEnabled && securityChecks.firewallOn && securityChecks.osUpdated);`,
        lineByLine: [{ line: 'defenderEnabled && firewallOn', meaning: 'Zida ziwiri zofunika kuti kompyuta ikhale yotetezedwa pa intaneti.' }],
        expectedOutput: `Laptop protection healthy: true`,
        practicalDemo: {
          scenarioTitle: 'Ku-Scan Flash Drive Yobwerekedwa',
          steps: ['Mukalowetsa USB ya mnzanu, osatsegula nthawi yomweyo.', 'Right-click pa USB drive mu File Explorer -> Show more options -> Scan with Microsoft Defender.'],
          code: `console.log("USB Drive scanned: 0 threats found.");`
        },
        commonMistakes: ['Kuzimitsa Windows Defender kuti muike crack kapena keygen program.'],
        troubleshooting: [{ symptom: 'Mafailo onse pa Flash Drive asanduka ma Shortcuts (1KB)', cause: 'USB Shortcut Malware.', fix: 'Scan ndi Windows Defender ndi kuchotsa virus musanakopere mafailo.' }],
        exercises: [{ prompt: 'Fotokozani chifukwa chake sitikuyenera kuika ma antivirus awiri nthawi imodzi.', solution: `console.log("Ma antivirus awiri amamenyana pofufuza file imodzi ndikuchedwetsa kompyuta.");` }],
        quiz: [{ question: 'Choyamba kuchita mukalandira USB flash kuchokera kwa munthu wina ndi chiyani?', options: ['Tsegulani ma .exe onse', 'Scan USB drive ndi Microsoft Defender', 'Fufutani C drive'], correctIndex: 1, explanation: 'Ku-scan USB kumateteza laptop yanu ku malware.' }],
        assessment: { title: 'Endpoint Hygiene Check', prompt: 'Tchulani zinthu 3 zoteteza laptop yochokera ku shopu.', passingCriteria: ['Password/BitLocker, Defender ON, Automatic Updates'] },
        furtherReading: ['Windows Security Basics'],
        references: [{ label: 'Microsoft Support: Stay Protected with Windows Security', url: 'https://support.microsoft.com/en-us/windows/stay-protected-with-windows-security-2ae0363d-0ada-c064-8b56-6a39afb6a963', type: 'Research Reference' }]
      },
      {
        slug: 'public-wifi-and-privacy',
        title: 'Public Wi-Fi Safety, Privacy Settings & Digital Footprint',
        duration: '20 min',
        introduction:
          'Tikagwiritsa ntchito Wi-Fi yaulere mu malo opezeka anthu ambiri (hotel, airport, cafe), deta yathu ikhoza kuonedwa ngati sili encrypted.',
        objectives: ['Kupewa kuchita Online Banking pa Public Wi-Fi yopanda password.', 'Kuzimitsa Auto-Connect to Open Hotspots.', 'Kuwongolera Privacy settings pa social media ndi browser.'],
        prerequisites: ['Device Security'],
        explanationSections: [
          {
            heading: 'Public Wi-Fi vs Mobile Hotspot Yanu',
            body: 'Ngati mukulowa ku bank kapena ku ma akaunti akuluakulu pamene muli paulendo, gwiritsani ntchito Personal Hotspot ya Airtel/TNM yochokera pa foni yanu m’malo mwa Free Open Wi-Fi.'
          }
        ],
        terminology: [
          { term: 'Digital Footprint', english: 'Online Footprint', chichewa: 'Mbiri ya zithunzi, ma comments, ndi zolemba zanu zonse pa intaneti.' }
        ],
        syntaxNotes: 'Public Wi-Fi Profile -> Set Network Profile to "Public" (Hides your PC from others on same Wi-Fi).',
        codeExample: `const wifiContext = { networkType: "Hotel Open WiFi", action: "Bank Transfer" };
console.log(wifiContext.networkType === "Hotel Open WiFi" ? "Use Phone Hotspot or VPN instead!" : "Proceed safely.");`,
        lineByLine: [{ line: 'Use Phone Hotspot', meaning: 'Mobile cellular connections amakhala encrypted pakati pa foni ndi tower.' }],
        expectedOutput: `Use Phone Hotspot or VPN instead!`,
        practicalDemo: {
          scenarioTitle: 'Kusintha Network Profile kukhala "Public Network"',
          steps: ['Settings -> Network & Internet -> Wi-Fi -> Properties.', 'Sankhani "Public network (Recommended)" kuti ma laptop ena asaone mafailo anu.'],
          code: `console.log("Network discovery disabled on public Wi-Fi.");`
        },
        commonMistakes: ['Kugawira "Public" files mu Shared Network mukakhala pa Wi-Fi ya hotel kapena kampasi.'],
        troubleshooting: [{ symptom: 'Browser ikukana kulowa pa webusayiti ndikutulutsa "Your connection is not private"', cause: 'Captive portal ya hotel ikufuna login page kapena munthu akusokoneza SSL.', fix: 'Tsegulani http://neverssl.com kuti muone login ya hotel kapena chotsani networkyo ngati ili yokayikitsa.' }],
        exercises: [{ prompt: 'Fotokozani chifukwa chake Network Profile ya hotel iyenera kukhala "Public" osati "Private".', solution: `console.log("Public imatseka File & Printer Sharing ku makompyuta ena.");` }],
        quiz: [{ question: 'Ndi netiweki iti yotetezeka kwambiri polowa ku Mobile/Online Banking mukakhala pa ulendo?', options: ['Hotel Wi-Fi yopanda password', 'Mobile Data / Personal Hotspot yanu yokha', 'Wi-Fi ya pamsewu'], correctIndex: 1, explanation: 'Mobile Data / Personal Hotspot yanu ili ndi chitetezo chapamwamba.' }],
        assessment: { title: 'Travel Digital Privacy', prompt: 'Lembani malamulo atatu a Privacy pa kompyuta yomwe mumayenda nayo.', passingCriteria: ['Lock screen, Private Hotspot for banking, Public profile on shared Wi-Fi'] },
        furtherReading: ['Browser Privacy Guides'],
        references: [{ label: 'Microsoft Support: Make a Wi-Fi Network Public or Private', url: 'https://support.microsoft.com/en-us/windows/make-a-wi-fi-network-public-or-private-in-windows-0460117d-8d3e-a7ac-f003-7a0da607448d', type: 'Research Reference' }]
      }
    ]
  }),

  // 9. BASIC TROUBLESHOOTING
  buildLiteracyCourse({
    slug: 'basic-troubleshooting',
    title: 'Basic Computer Troubleshooting',
    chichewaTitle: 'Kukonza Mavuto Wamba a Kompyuta',
    tagline: 'Pezani ndi kukonza mavuto a No Internet, Sound yolakwika, Kompyuta yachedwa, ndi Printer yosayenda.',
    description:
      'Phunzirani njira yadongosolo (step-by-step diagnostic methodology) yothetsera mavuto a software, network, battery, display, ndi storage popanda kuononga ndalama za technician pa zinthu zazing’ono.',
    icon: 'bi-wrench-adjustable',
    sandboxType: 'javascript',
    estimatedHours: 14,
    prerequisites: ['Computer Literacy', 'Operating System Usage'],
    objectives: [
      'Kutsatira Njira ya Scientific Diagnostics (Check Physical Cables -> Software Settings -> Logs -> Restart).',
      'Kukonza mavuto a Wi-Fi ("No Internet, Secured") pogwiritsa ntchito ipconfig / flushdns.',
      'Kuchotsa mavuto a Display, Audio Output Selection, ndi Printer Queue Stuck.',
      'Kufulumizitsa kompyuta yachedwa ndi kuzindikira nthawi yokonzetsa kwa technician.'
    ],
    relatedCourses: ['os-usage', 'hardware-software', 'computer-networks'],
    sourceIds: ['microsoft-support'],
    capstoneTitle: 'Bukhu la IT Helpdesk la Sukulu ya Sekondale ku Malawi',
    capstoneScenario:
      'Kompyuta 15 za ku Computer Lab zikukumana ndi mavuto osiyanasiyana tsiku ndi tsiku: imodzi ilibe mawu, ina Wi-Fi ikuti No Internet, ina printer yayima. Lembani Runbook yothandiza aphunzitsi.',
    capstoneRequirements: [
      'Lembani flow ya mafunso 5 oyambirira chisanayesedwe kanthu (Power, Cables, Airplane Mode, Volume, Restart).',
      'Ikani gawo la Network diagnostics (ipconfig, ping 8.8.8.8, Router reboot).',
      'Ikani gawo la Printer Spooler clearing.',
      'Tchulani zizindikiro za hardware failure zofuna technician (SSD clicks, swelling battery).'
    ],
    capstoneDeliverables: ['School_Lab_Troubleshooting_Runbook.pdf', 'Quick Fix Decision Tree'],
    lessonsSpec: [
      {
        slug: 'systematic-diagnosis',
        title: 'Ndondomeko Yodziwira Vuto (Physical -> Software -> Restart)',
        duration: '20 min',
        introduction:
          'Tech akakonza vuto lalikulu m’masekondi 10, si matsenga — amatsatira ndondomeko yabwino kuchokera ku zinthu zosavuta (physical connections) mpaka software.',
        objectives: ['Kuyamba kufufuza kuchokera pa Power, Cables, ndi Airplane Mode.', 'Kukumbukira kusiyanitsa Sleep ndi Restart.', 'Kujambula Error Message yeniyeni isanayidzimitsidwe.'],
        prerequisites: ['Computer Literacy'],
        explanationSections: [
          {
            heading: 'Chifukwa Chiyani "Restart" Imafyula Mavuto Ambiri?',
            body: 'Tikadina Shut Down mu Windows 10/11 (ndi Fast Startup ON), Windows imasunga gawo la kernel mu memory. Koma tikadina "Restart", kompyuta imatsuka RAM yonse ndi ma drivers akale kuyambiranso mwaukhondo.'
          }
        ],
        terminology: [
          { term: 'Restart vs Shut Down', english: 'Clean Boot Cycle', chichewa: 'Restart imatsuka RAM yonse mwatsopano; Shut Down yokhala ndi Fast Startup imasunga zina.' },
          { term: 'Error Code', english: 'Diagnostic Error Code', chichewa: 'Utenga kapena nambala yosonyeza vuto lenileni (monga 0x80070005).' }
        ],
        syntaxNotes: 'Always check: 1) Is it plugged in? 2) Is Wi-Fi/Airplane switch toggled? 3) Try clean Restart.',
        codeExample: `const steps = [
  "1. Onani chingwe cha magetsi, charger LED, kapena HDMI port.",
  "2. Onani Airplane Mode ndi Mute keys pa keyboard.",
  "3. Tengani chithunzi cha Error Message kapena lembani mawu ake.",
  "4. Chitani Restart (osati Shut Down yokha)."
];
steps.forEach(s => console.log(s));`,
        lineByLine: [{ line: 'steps.forEach(s => console.log(s))', meaning: 'Ikufotokoza ndondomeko yoyambira isanagulidwe zida zatsopano.' }],
        expectedOutput: `1. Onani chingwe cha magetsi, charger LED, kapena HDMI port.
2. Onani Airplane Mode ndi Mute keys pa keyboard.
3. Tengani chithunzi cha Error Message kapena lembani mawu ake.
4. Chitani Restart (osati Shut Down yokha).`,
        practicalDemo: {
          scenarioTitle: 'Keyboard ya Laptop Ikulemba Manambala M’malo mwa Zilembo',
          steps: ['Ambiri amasokoneza NumLock (Fn + NumLk).', 'Dinani NumLock kachiwiri kuti zilembo zibwerere.'],
          code: `console.log("NumLock toggled off -> J, K, L typing letters again!");`
        },
        commonMistakes: ['Kusintha ma settings akuluakulu asanayang’ane ngati chingwe cha speaker kapena charger chili chokhazikika.'],
        troubleshooting: [{ symptom: 'Wi-Fi ya laptop yayima mwadzidzidzi pa Windows', cause: 'Mwadina kiyi ya Airplane Mode (monga F12 kapena Fn+PrtSc) mwangozi.', fix: 'Dinani Airplane Mode icon mu System Tray kuti muizimitse.' }],
        exercises: [{ prompt: 'Fotokozani kusiyana pakati pa Sleep ndi Restart pakukonza kompyuta yachedwa.', solution: `console.log("Restart imatsuka RAM ndi kubwezeretsa services zonse.");` }],
        quiz: [{ question: 'Chifukwa chiyani technician nthawi zambiri amati "Chitani Restart" poyamba?', options: ['Amafuna kutaya nthawi', 'Restart imatsuka RAM ndikuyambitsanso ma drivers mwaukhondo', 'Imachotsa ma file akale'], correctIndex: 1, explanation: 'Restart imachita full kernel reset yomwe Shut Down ya Fast Startup nthawi zina imalumphira.' }],
        assessment: { title: 'Step-1 Diagnostic Plan', prompt: 'Lembani zinthu zinayi zoyamba kuwona ngati monitor ikuti No Display.', passingCriteria: ['Power cable, monitor power button, HDMI/VGA cable, Brightness'] },
        furtherReading: ['Troubleshooting Fundamentals'],
        references: [{ label: 'Microsoft Support: Troubleshoot Windows Problems', url: 'https://support.microsoft.com/en-us/windows', type: 'Research Reference' }]
      },
      {
        slug: 'network-and-audio-fixes',
        title: 'Kukonza Wi-Fi ("No Internet"), Sound ndi Bluetooth',
        duration: '25 min',
        introduction:
          'Ziwiri mwa zodandaula zazikulu mu ofesi ndi: "Wi-Fi yalumikizidwa koma ikulemba No Internet" ndi "Mawu sakutuluka mu Zoom". Phunzirani kukonza zonse ziwiri mwachangu.',
        objectives: ['Kugwiritsa ntchito ipconfig /flushdns ndi ping.', 'Kusankha Output Device yoyenera mu Sound Settings (Speakers vs HDMI).', 'Kugwiritsa ntchito Forget Network pa Wi-Fi yosokonezeka.'],
        prerequisites: ['Systematic Diagnosis'],
        explanationSections: [
          {
            heading: 'Kusintha Audio Output Device',
            body: 'Tikamalumikiza HDMI cable ku projector kapena TV, Windows nthawi zambiri imasinthira mawu kupita ku HDMI TV m’malo mwa laptop speakers! Dinani Speaker icon pansi kumanja ndikusankha Speakers (Realtek).'
          }
        ],
        terminology: [
          { term: 'DNS Cache', english: 'Domain Name Cache', chichewa: 'Mbiri ya ma adiresi a mawebusayiti yomwe kompyuta yasunga; ikasokonezeka timachita flushdns.' },
          { term: 'Output Device', english: 'Audio Output Target', chichewa: 'Chida chomwe chikutulutsa mawu (Speakers, Headphones, kapena HDMI).' }
        ],
        syntaxNotes: 'Network CLI: ipconfig /release -> ipconfig /renew -> ipconfig /flushdns | ping 8.8.8.8',
        codeExample: `const netCheck = { wifiConnected: true, ipAssigned: "192.168.1.24", pingIpWorks: true, dnsWorks: false };
if (netCheck.pingIpWorks && !netCheck.dnsWorks) {
  console.log("Diag: Internet ilipo koma DNS yasokonezeka -> Thamangitsani: ipconfig /flushdns");
}`,
        lineByLine: [{ line: 'pingIpWorks && !dnsWorks', meaning: 'Ngati IP 8.8.8.8 ikuyankha koma domain name ikukanika, vuto ndi DNS settings.' }],
        expectedOutput: `Diag: Internet ilipo koma DNS yasokonezeka -> Thamangitsani: ipconfig /flushdns`,
        practicalDemo: {
          scenarioTitle: 'Kukonza Mawu Otsika kapena Osamveka pa Google Meet',
          steps: ['Dinani Speaker icon mu taskbar -> Dinani muvi wa pambali pa volume.', 'Sankhani Headphones kapena Internal Speakers yeniyeni.'],
          code: `console.log("Switched audio output from Projector HDMI back to Laptop Speakers.");`
        },
        commonMistakes: ['Kugula Wi-Fi router yatsopano pamene Airtel/TNM bundle yatha kapena DNS yakale yangofuna kubwezeredwa!'],
        troubleshooting: [{ symptom: 'Wi-Fi ikulemba "Can’t connect to this network" pasintha password ya router', cause: 'Windows idakali ndi password yakale ya dzina la Wi-Fi lomwelo.', fix: 'Settings -> Wi-Fi -> Manage known networks -> Forget, kenako lumanizaninso ndi password yatsopano.' }],
        exercises: [{ prompt: 'Lembani njira yowonera ngati vuto ndi bundle ya data kapena browser.', solution: `console.log("Yesani tsamba lina kapena foni pa Wi-Fi yomweyo.");` }],
        quiz: [{ question: 'Mukalumikiza laptop ku projector ndi HDMI ndipo mawu a video ayima kutuluka pa laptop, nthawi zambiri vuto limakhala chiyani?', options: ['Speaker ya laptop yapsya', 'Windows yatuma mawu ku HDMI Projector m’malo mwa Speakers', 'Keyboard yaima'], correctIndex: 1, explanation: 'HDMI imanyamula zithunzi ndi mawu; sinthani Audio Output kukhala Speakers.' }],
        assessment: { title: 'Network Diagnostic Flow', prompt: 'Fotokozani mmene mungafufuzire ngati "No Internet" yachokera ku laptop kapena ku Router.', passingCriteria: ['Test phone on same Wi-Fi, Restart router, Forget network, Check data balance'] },
        furtherReading: ['Microsoft Support: Fix Wi-Fi Connection Issues'],
        references: [{ label: 'Microsoft Support: Fix Wi-Fi Connection Issues', url: 'https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c', type: 'Research Reference' }]
      },
      {
        slug: 'printers-storage-and-slow-pc',
        title: 'Kukonza Slow PC, Disk Space & Stuck Print Queue',
        duration: '20 min',
        introduction:
          'Kompyuta ikamachedwa potsegula zinthu kapena printer ikukana kusindikiza pepala lachiwiri chifukwa pepala loyamba lakanika, pali njira ziwiri zosavuta zothandizira.',
        objectives: ['Kuchotsa Print Queue yokhala ndi document yaima (Cancel All Documents).', 'Kupeza Startup apps zochuluka mu Task Manager.', 'Kuona ngati Hard Drive (HDD) kapena RAM yayamba kufooka.'],
        prerequisites: ['Network & Audio Fixes'],
        explanationSections: [
          {
            heading: 'Stuck Print Queue Fix',
            body: 'Ngati mwadina Print nthawi zisanu ndipo printer sinayankhe, ma documents onse akudikirira m’mzere. Tsegulani Settings -> Bluetooth & Devices -> Printers -> Open Print Queue -> Cancel All.'
          }
        ],
        terminology: [
          { term: 'Print Spooler', english: 'Print Spooler Queue', chichewa: 'Mzere umene ma documents amadikira musanatuluke pa printer.' },
          { term: 'SSD Upgrade', english: 'Solid State Drive Upgrade', chichewa: 'Kusintha HDD yakale kuika SSD kumapangitsa laptop yakale kuthamanga kawiri kapena kasanu.' }
        ],
        syntaxNotes: 'Print Queue stuck -> Cancel All Documents -> Turn Printer Off 10s & On | Slow PC -> Task Manager -> Startup.',
        codeExample: `const printQueue = [
  { id: 1, doc: "Failed_Image.pdf", status: "Error - Blocking" },
  { id: 2, doc: "Invoice_204.docx", status: "Waiting" }
];
console.log("Clearing blocker:", printQueue[0].doc, "-> Queue unblocked for", printQueue[1].doc);`,
        lineByLine: [{ line: 'Failed_Image.pdf blocking', meaning: 'Document imodzi ikalephera, imatseka zonse zotsatira mpaka itachotsedwa.' }],
        expectedOutput: `Clearing blocker: Failed_Image.pdf -> Queue unblocked for Invoice_204.docx`,
        practicalDemo: {
          scenarioTitle: 'Kukonza Laptop Yachedwa Kuyaka',
          steps: ['Zimitsani ma apps mu Task Manager -> Startup.', 'Chotsani mafailo akuluakulu mu Downloads ndi Recycle Bin kuti Drive C ikhale ndi >20GB free.'],
          code: `console.log("Drive C free space restored to 34GB; startup apps trimmed.");`
        },
        commonMistakes: ['Kukanikiza Print nthawi 10 pamene pepala latha m’printer — ikalowetsa mapepala, printer idzitulutsa makope 10!'],
        troubleshooting: [{ symptom: 'Kompyuta ikuti "Paper Jam" pamene mapepala onse atulutsidwa', cause: 'Pepala laling’ono latsala mkati kapena sensor yachoka.', fix: 'Tsekani printer, tsegulani cover yokonza paper jam ndi kuunika bwino ndi tochi, kenako yatsetsani.' }],
        exercises: [{ prompt: 'Fotokozani zochita ngati Drive C ili ndi 500MB free space yokha.', solution: `console.log("Empty Recycle Bin, clean Downloads, run Storage Sense.");` }],
        quiz: [{ question: 'Printer ikukana kusindikiza kalata yanu chifukwa pali job yakale yolakwika mu queue, mutani?', options: ['Kuwomba printer', 'Kutsegula Print Queue ndikudina Cancel All Documents', 'Kulemba kalata yatsopano'], correctIndex: 1, explanation: 'Kuchotsa document yomwe yatsekereza Print Queue kumamasula ntchito zotsatira.' }],
        assessment: { title: 'Slow PC Recovery Report', prompt: 'Lembani zifukwa zinayi zomwe zingachedwetse laptop ya zaka 3 ndi njira zokonza.', passingCriteria: ['Full Disk C, Heavy Startup apps, High RAM tabs, HDD needing SSD'] },
        furtherReading: ['Microsoft Support: Fix Printer Connection Problems'],
        references: [{ label: 'Microsoft Support: Fix Printer Problems in Windows', url: 'https://support.microsoft.com/en-us/windows/fix-printer-connection-and-printing-problems-in-windows-fb830bff-7702-6349-33cd-9443fe987f73', type: 'Research Reference' }]
      },
      {
        slug: 'hardware-vs-software-escalation',
        title: 'Kusiyanitsa Vuto la Hardware ndi Software & Nthawi Yofuna Technician',
        duration: '20 min',
        introduction:
          'Mavuto ena amatha kukonzedwa ndi settings za software, pomwe ena ndi a hardware (monga battery lotupa kapena hard drive yoomba phokoso) amene amafuna specialist mwamsanga.',
        objectives: ['Kuzindikira zizindikiro za hardware failure (clicking HDD, swollen battery, burnt smell, flickering hinges).', 'Kuteteza deta nthawi yomweyo vuto la hardware likangowoneka.', 'Kudziwa zofunsa posankha technician wodalirika.'],
        prerequisites: ['Printers & Storage Fixes'],
        explanationSections: [
          {
            heading: 'Chenjezo la Battery Lotupa (Swollen Battery)',
            body: 'Ngati trackpad ya laptop yanu ikukwera mmwamba kapena chivundikiro chikupindika, battery ikuwonongeka. Musagwiritse ntchito laptopyo kapena kuibowola — ikani kumalo opanda moto ndi kuitenga kwa technician kuti asinthe battery.'
          }
        ],
        terminology: [
          { term: 'Hardware Fault', english: 'Physical Component Failure', chichewa: 'Kuonongeka kwa ziwalo zokhudzika monga RAM, SSD, charger, kapena motherboard.' },
          { term: 'BSOD', english: 'Blue Screen of Death', chichewa: 'Screen yabuluu ya Windows yosonyeza vuto lalikulu la driver kapena hardware.' }
        ],
        syntaxNotes: 'Hardware Red Flags: Clicking drive | Swollen battery | Burnt smell | No Power LED with tested good charger.',
        codeExample: `const diagnostics = [
  { symptom: "Browser closes unexpectedly", type: "Software" },
  { symptom: "Trackpad bulging upward (Swollen Battery)", type: "URGENT Hardware" },
  { symptom: "Clicking sound from Hard Drive", type: "Hardware (Backup NOW)" }
];
diagnostics.forEach(d => console.log(d.symptom + " => " + d.type));`,
        lineByLine: [{ line: 'Clicking sound from Hard Drive', meaning: 'HDD yakale ikamaphokosa, ikhoza kufa nthawi iliyonse — koperezani mafailo mwachangu!' }],
        expectedOutput: `Browser closes unexpectedly => Software
Trackpad bulging upward (Swollen Battery) => URGENT Hardware
Clicking sound from Hard Drive => Hardware (Backup NOW)`,
        practicalDemo: {
          scenarioTitle: 'Kuyesa ngati Vuto ndi Screen ya Laptop kapena Graphics Card',
          steps: ['Lumikizani laptopyo ku TV kapena Monitor yokhala ndi HDMI.', 'Ngati HDMI ikugwira ntchito bwinobwino, motherboard ili bwino — vuto ndi screen kapena cable yake yokha.'],
          code: `console.log("External HDMI displays fine -> Internal LCD panel or ribbon needs repair.");`
        },
        commonMistakes: ['Kuyesa kubowola kapena kukanikiza battery lotupa, kapena kuthira madzi pa charger yomwe yawonongeka.'],
        troubleshooting: [{ symptom: 'Charger ikuyaka kapena kugwedera pakompyuta', cause: 'DC jack kapena charger tip yathyoka.', fix: 'Chotsani charger nthawi yomweyo musanawononge motherboard ndikuchita check ndi technician.' }],
        exercises: [{ prompt: 'Fotokozani choyamba kuchita mukamva phokoso lachilendo kuchokera ku hard drive.', solution: `console.log("Copy critical documents to Cloud/USB flash immediately before shutting down.");` }],
        quiz: [{ question: 'Ngati trackpad ya laptop yayamba kukankhidwa mmwamba ndikupindika, choyenera kuchita ndi chiyani?', options: ['Kukanikiza mwamphamvu kuti ibwerere', 'Zimitsani laptop, chotsani charger, ndikupita nayo kwa technician kuti asinthe swollen battery', 'Thirirani madzi ozizira'], correctIndex: 1, explanation: 'Swollen lithium battery ndi yoopsa; iyenera kuchotsedwa ndi katswiri.' }],
        assessment: { title: 'Escalation Decision Matrix', prompt: 'Lembani mavuto atatu a software ndi atatu a hardware omwe amafuna technician.', passingCriteria: ['Kusiyanitsa bwino pakati pa Software ndi Hardware'] },
        furtherReading: ['Hardware Diagnostics Overview'],
        references: [{ label: 'Microsoft Support: Troubleshoot Blue Screen Errors', url: 'https://support.microsoft.com/en-us/windows/resolving-blue-screen-errors-in-windows-60b01860-58f2-be66-7516-5c45a66ae3c6', type: 'Research Reference' }]
      }
    ]
  })
]
