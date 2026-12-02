import { createLesson } from './curriculumSchema.js'

const L = createLesson

const LIT_ERGONOMICS_ACCESSIBILITY = L({
  slug: 'lit-ergonomics-typing-accessibility-efficiency',
  title: 'Workplace Fluency: Touch Typing, Ergonomics, Dual Monitors & OS Accessibility Tools',
  titleEn: 'Workplace Fluency: Touch Typing, Ergonomics, Dual Monitors & OS Accessibility Tools',
  level: 'Intermediate',
  duration: '24 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kukhala wogwira ntchito mwachangu popanda kutopa: home-row Touch Typing, kaimidwe koyenera ka kompyuta (Ergonomics kupewa kupweteka khosi ndi dzanja), kugwiritsa ntchito monitors ziwiri, ndi Built-in Accessibility (Magnifier, Narrator, High Contrast).',
  introEn: 'Build sustainable workplace speed: home-row touch-typing mechanics (`ASDF JKL;`), ergonomic posture & 20-20-20 eye rule, dual-monitor Extend vs Duplicate layouts, and built-in Accessibility (`Win + +` Magnifier, Dictation, Live Captions).',
  objectives: ['Kugwiritsa ntchito zala 10 pa home row popanda kuyang’ana makiyi.', 'Kusankha `Extend` display mode pa presentations vs dual-screen office work.'],
  objectivesEn: ['Improve WPM speed and accuracy using home-row finger zones.', 'Configure multi-monitor display layouts and OS accessibility shortcuts.'],
  prerequisites: ['Computer Basics & Navigation'],
  explanationSections: [{ heading: 'Speed, Comfort & Display Projection Modes', headingEn: 'Ergonomics, Extend Mode & Built-in Accessibility', body: 'Pamene mwalumikiza projector kapena TV ku laptop (`Win + P`): **Duplicate** imawonetsa zomwezo pa zenera lonse; **Extend** imakulolani kuonetsa slides ku omvera pomwe inu mukuwerenga presenter notes pa laptop yanu! Gwiritsani ntchito `Win + H` pa Voice Typing ya Chichewa/English dictation.', bodyEn: 'Press `Win + P` before connecting any projector: choose `Duplicate` when sharing identical screens or `Extend` to show slides on the projector while keeping private notes on your laptop. Follow the 20-20-20 eye rule every 20 minutes.' }],
  terminology: [{ term: 'Extend Display Mode', english: 'Multi-Screen Desktop Span', chichewa: 'Njira yopangitsa projector kukhala zenera lachiwiri lodzipatula kuchokera ku laptop screen.' }],
  syntaxNotes: 'Win + P (Display Mode) | Win + H (Voice Dictation) | Win + Plus (Magnifier)',
  syntaxNotesEn: 'Position top edge of monitor slightly below eye level and keep wrists neutral while typing.',
  codeExample: `const displayModes = {
  PC_Screen_Only: "Projector off (private battery-saving mode)",
  Duplicate: "Identical mirror on laptop & projector",
  Extend: "Two independent desktops (best for Presenter View + dual monitors)"
};
console.log("Display Modes Guide:", displayModes);`,
  lineByLine: [{ line: 'Extend', meaning: 'Mode yabwino kwambiri yogwirira ntchito pa screens ziwiri kapena Presenter View.', meaningEn: 'Ideal workspace layout for multi-window productivity and slide presenter notes.' }],
  expectedOutput: 'Clean summary of PC Only, Duplicate, and Extend projection modes.',
  practicalDemo: { scenarioTitle: 'Typing WPM Productivity Gain', scenarioTitleEn: 'Calculating Weekly Time Saved by Faster Typing', steps: ['Onani maola omwe mumasunga pa sabata mukakwera kuchoka 20 WPM mpaka 55 WPM.'], stepsEn: ['Estimate hours reclaimed weekly through touch typing.'], code: `const wordsPerWeek = 12000;\nconsole.log("Minutes at 20 WPM:", wordsPerWeek / 20, "| Minutes at 55 WPM:", Math.round(wordsPerWeek / 55));` },
  commonMistakes: ['Kugwiritsa ntchito `Duplicate` pamene mukupereka presentation yomwe ili ndi ma emails kapena WhatsApp Web notifications zotseguka!'],
  commonMistakesEn: ['Presenting in `Duplicate` mode with personal chat notifications enabled—enable Do Not Disturb / Focus Assist first!'],
  troubleshooting: [{ symptom: 'Projector shows laptop wallpaper only and no open windows', cause: 'Windows is in `Extend` mode and windows opened on primary laptop display.', fix: 'Drag window right onto projector screen or press `Win + Shift + Right Arrow`.' }],
  exercises: [{ prompt: 'Tchulani shortcut yotumiza active window ku monitor ina (`Win + Shift + Arrow`).', solution: `console.log("Win + Shift + Left/Right moves window cleanly across monitors");` }],
  quiz: [{ question: 'Mukafuna kuwona Presenter Notes pa laptop yanu pomwe projector ikuwonetsa slides zokha ku gulu, musankhe mode iti pa `Win + P`?', options: ['PC screen only', 'Duplicate', 'Extend'], correctIndex: 2, explanation: '`Extend` turns the projector into a separate secondary screen for slide output.' }],
  assessment: { title: 'Workstation Ergonomics Check', prompt: 'Tchulani lamulo la 20-20-20 lopumula maso.', passingCriteria: ['Every 20 minutes, look 20 feet away for 20 seconds'] },
  furtherReading: ['Microsoft Accessibility Shortcuts'],
  references: [{ label: 'Microsoft Windows Shortcuts', url: 'https://support.microsoft.com/en-us/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec', type: 'Technical Reference' }]
})

const OS_CLI_POWERSHELL_WORKFLOWS = L({
  slug: 'os-powershell-bash-startup-registry-hygiene',
  title: 'OS Power Commands: Bulk Automation, Startup Audits & Disk Cleanup Utilities',
  titleEn: 'OS Power Commands: Bulk Automation, Startup Audits & Disk Cleanup Utilities',
  level: 'Advanced',
  duration: '24 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kugwiritsa ntchito Terminal / PowerShell kuchita ntchito za mphindi 30 m’masekondi atatu: kuchotsa startup bloat, kuyeretsa temp caches, kuyang’ana network IP (`ipconfig`/`ip a`), ndi kukonzanso zip/batch commands.',
  introEn: 'Automate everyday OS tasks quickly from PowerShell or Bash: auditing slow startup apps cleanly, verifying live local IPs & gateways (`ipconfig` / `ip addr`), clearing safe temp caches, and running bulk operations reliably.',
  objectives: ['Kuzindikira zomwe zikucedwetsa laptop ikamatseguka mu Task Manager Startup.', 'Kugwiritsa ntchito `ipconfig`/`ping` ndi `winget upgrade --all` / `apt upgrade`.'],
  objectivesEn: ['Inspect startup impact and trim unnecessary background launchers.', 'Inspect network configuration and safely update packages from the CLI.'],
  prerequisites: ['OS Usage & Task Manager'],
  explanationSections: [{ heading: 'Package Managers & Safe Startup Auditing', headingEn: 'Modern CLI Updating (`winget`/`brew`/`apt`) & Startup Hygiene', body: 'M’malo motenga ma installers osadziwika pa ma webusaiti achilendo, Windows 11 ili ndi `winget` (`winget upgrade --all`), macOS ili ndi Homebrew, ndipo Ubuntu ili ndi `apt`. Zimatsitsa software yoyera yotsimikizika popanda adware!', bodyEn: 'Stop downloading random `.exe` installers from ad-heavy websites. Use built-in package managers (`winget` on Windows, `apt` on Ubuntu, `brew` on macOS) for verified, silent one-command installs and security updates.' }],
  terminology: [{ term: 'Package Manager', english: 'Verified Software Installer CLI', chichewa: 'Chida cha terminal monga `winget` kapena `apt` chotsitsa ndi kukweza mapulogalamu motetezeka.' }],
  syntaxNotes: 'winget upgrade --all | ipconfig /all | sfc /scannow',
  syntaxNotesEn: 'Disable heavy non-essential chat/game launchers from OS Startup while keeping antivirus enabled.',
  codeExample: `const cliToolbox = [
  { task: "Update all installed apps safely", win: "winget upgrade --all", linux: "sudo apt update && sudo apt upgrade" },
  { task: "Inspect IP, Subnet & Gateway", win: "ipconfig /all", linux: "ip addr show" },
  { task: "Repair corrupt OS system files", win: "sfc /scannow", linux: "sudo fsck / dpkg --configure -a" }
];
console.log("Essential OS CLI Commands:", cliToolbox);`,
  lineByLine: [{ line: 'winget upgrade --all', meaning: 'Ikufufuza ndi kukweza mapulogalamu onse a Windows mu command imodzi.', meaningEn: 'Updates verified Windows apps cleanly via official package manifests.' }],
  expectedOutput: 'Cross-platform CLI cheatsheet for package updates, networking, and OS repair.',
  practicalDemo: { scenarioTitle: 'Startup Boot Impact Triage', scenarioTitleEn: 'Identifying High-Impact Startup Programs', steps: ['Onani zomwe zingachedwetse startup vs zomwe siziyenera kuzimitsidwa.'], stepsEn: ['Audit safe-to-disable startup items vs vital security services.'], code: `console.log([\n  { app: "Teams/Discord/Steam Auto-Start", impact: "High", action: "Disable auto-launch (open manually when needed)" },\n  { app: "Windows Defender / Antivirus", impact: "Medium", action: "KEEP ENABLED ALWAYS" }\n]);` },
  commonMistakes: ['Kugwiritsa ntchito third-party "PC Cleaner / Registry Booster" pop-up apps — zambiri zimabweretsa adware kapena kuwononga Windows settings!'],
  commonMistakesEn: ['Installing sketchy "Registry Cleaner / Driver Booster" bloatware when built-in Storage Sense and Windows Update work safely.'],
  troubleshooting: [{ symptom: 'Laptop takes 4 minutes to become usable after login', cause: '8 background apps set to auto-launch + full 95% C: drive.', fix: 'Disable non-essential Startup apps in Task Manager and free >=15% SSD space.' }],
  exercises: [{ prompt: 'Tchulani command yowonera IP address ya laptop pa Windows vs Linux.', solution: `ipconfig (Windows) vs ip addr / hostname -I (Linux).` }],
  quiz: [{ question: 'Chida chovomerezeka chomwe chili mkati mwa Windows 10/11 chotsitsa ndi kukweza mapulogalamu kudzera mu Terminal ndi chiti?', options: ['RegCleaner.exe', 'winget', 'msconfig'], correctIndex: 1, explanation: '`winget` is Microsoft’s official CLI package manager.' }],
  assessment: { title: 'OS CLI Audit', prompt: 'Fotokozani ubwino wa `winget`/`apt` pa websites za "Free Software Download".', passingCriteria: ['Cryptographically signed manifests avoiding bundled malware/adware'] },
  furtherReading: ['Microsoft Learn: Windows Package Manager (winget)'],
  references: [{ label: 'Microsoft winget Docs', url: 'https://learn.microsoft.com/en-us/windows/package-manager/winget/', type: 'Technical Reference' }]
})

const FILES_SYNC_CONFLICTS_CHECKSUMS = L({
  slug: 'files-cloud-sync-conflicts-bulk-rename-checksums',
  title: 'Advanced File Operations: Cloud Sync Conflicts, Bulk Naming & Verifying SHA-256 Checksums',
  titleEn: 'Advanced File Operations: Cloud Sync Conflicts, Bulk Naming & Verifying SHA-256 Checksums',
  level: 'Advanced',
  duration: '24 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani zomwe akatswiri amachita ndi mafailo akuluakulu: kupewa "Conflicted Copy" mu Google Drive/OneDrive, kugwiritsa ntchito consistent ISO dates (`2026-12-02_Project_v01`), ndi kutsimikizira SHA-256 checksums za ISO/software musanayike.',
  introEn: 'Master professional file discipline: avoiding Google Drive/OneDrive "Conflicted Copy" overwrites, clean bulk naming conventions (`YYYY-MM-DD_Client_Doc_v01`), and verifying SHA-256 checksums (`certutil`/`sha256sum`) on large downloads.',
  objectives: ['Kupewa naming traps (`Final_FINAL_v2_REAL.docx`) ndi ISO `YYYY-MM-DD`.', 'Kuyerekeza SHA-256 hash kutsimikizira kuti download sinasweke kapena kusinthidwa.'],
  objectivesEn: ['Standardize sortable ISO-8601 file naming across teams.', 'Verify file integrity cleanly via SHA-256 checksums.'],
  prerequisites: ['File Explorer & Extensions'],
  explanationSections: [{ heading: 'Why `YYYY-MM-DD` Sorting & Checksums Matter', headingEn: 'Sortable Naming & Download Integrity Verification', body: 'Ngati mutchula ma reports `02-12-2026_Sales.xlsx` ndi `15-01-2026_Sales.xlsx`, kompyuta imasankha `02` patsogolo pa `15` mosasamala mwezi! Ikani **`2026-01-15_Sales_v01.xlsx`** nthawi zonse kuti folder ikhale m’ndondomeko yokha! Mukatsitsa file yayikulu pa Slow Wi-Fi, tsimikizirani `sha256sum` kuti file sinaduke pakati.', bodyEn: 'Prefix filenames with `YYYY-MM-DD` (ISO-8601) so alphabetical sorting automatically equals chronological order. On flaky mobile hotspots, run `sha256sum` or `certutil -hashfile file.iso SHA256` to confirm downloads match publisher digests 100%.' }],
  terminology: [{ term: 'Checksum (SHA-256)', english: 'File Integrity Fingerprint', chichewa: 'Chizindikiro chapadera cha zilembo 64 chotsimikizira kuti file sinasweke kapena kusinthidwa.' }],
  syntaxNotes: '2026-12-02_MRA_TaxReturn_v01.pdf | certutil -hashfile installer.exe SHA256',
  syntaxNotesEn: 'Avoid spaces, `/ \\ : * ? " < > |`, and special punctuation in filenames shared across Linux/Windows/Cloud.',
  codeExample: `const messyFiles = ["Final_Report.pdf", "05-11-2026_Report.pdf", "2026-02-14_Report_v01.pdf", "2026-11-05_Report_v02.pdf"];
const isoOnlySorted = messyFiles.filter(f => /^\\d{4}-\\d{2}-\\d{2}/.test(f)).sort();
console.log("Chronologically Sorted ISO Files:", isoOnlySorted);`,
  lineByLine: [{ line: '/^\\d{4}-\\d{2}-\\d{2}/', meaning: 'Ikufufuza mafailo okhawo omwe amayamba ndi `YYYY-MM-DD` kuti asanjike bwino.', meaningEn: 'Validates ISO-8601 date prefix ensuring automatic alphabetical chronological sorting.' }],
  expectedOutput: 'Chronologically Sorted ISO Files: ["2026-02-14_Report_v01.pdf","2026-11-05_Report_v02.pdf"]',
  practicalDemo: { scenarioTitle: 'Checksum Match Verification', scenarioTitleEn: 'Comparing Downloaded SHA-256 Digest', steps: ['Onani momwe kusintha kwa byte imodzi kumasinthira SHA-256 yonse.'], stepsEn: ['Verify strict equality between expected publisher hash and local file hash.'], code: `const expected = "e3b0c44298fc1c149afbf4c8996fb924";\nconst actual   = "e3b0c44298fc1c149afbf4c8996fb924";\nconsole.log("Checksum Verified Safe?", expected.toLowerCase() === actual.toLowerCase());` },
  commonMistakes: ['Kutsegula file imodzi ya OneDrive/Dropbox pa makompyuta awiri nthawi imodzi popanda internet — pamabwera `"Budget (Conflicted Copy).xlsx"`!'],
  commonMistakesEn: ['Editing synced cloud files offline on two devices simultaneously, generating conflicting duplicate copies.'],
  troubleshooting: [{ symptom: 'Linux ISO / ZIP fails partway during install', cause: 'Corrupted download from unstable connection.', fix: 'Verify file SHA-256 checksum against official publisher page before mounting or extracting.' }],
  exercises: [{ prompt: 'Lembani dzina la ISO-compliant la report ya March 3, 2026 ya `"Lilongwe Sales"`.', solution: `2026-03-03_Lilongwe_Sales_v01.xlsx` }],
  quiz: [{ question: 'Format iti ya tsiku kumayambiriro kwa dzina la file yomwe imapangitsa mafailo kusanjidwa okha m’ndondomeko ya masiku?', options: ['DD-MM-YYYY', 'YYYY-MM-DD (ISO-8601)', 'MonthName-Day'], correctIndex: 1, explanation: 'ISO-8601 (`YYYY-MM-DD`) ensures lexicographical order matches chronological order.' }],
  assessment: { title: 'File Hygiene Audit', prompt: 'Fotokozani ntchito ya `certutil -hashfile` kapena `sha256sum`.', passingCriteria: ['Detects partial corrupt downloads or tampered installers'] },
  furtherReading: ['ISO-8601 Naming & Checksum Guides'],
  references: [{ label: 'Microsoft certutil Reference', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/certutil', type: 'Technical Reference' }]
})

const WORD_TEMPLATES_CITATIONS_PDF = L({
  slug: 'word-templates-citations-track-changes-pdf',
  title: 'Executive Word: Custom `.dotx` Templates, Automated Citations, Track Changes & Accessible PDFs',
  titleEn: 'Executive Word: Custom `.dotx` Templates, Automated Citations, Track Changes & Accessible PDFs',
  level: 'Advanced',
  duration: '24 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani zida za Microsoft Word zomwe zimafunidwa m’ma NGO, ma banki, ndi ma universities: Kupanga Word Templates (`.dotx`), Bibliographies & Cross-References (`Insert Caption`), Track Changes pa legal/contract reviews, ndi Accessible PDF export yokhala ndi bookmarks.',
  introEn: 'Master executive Word workflows for academic theses, NGO grants, and corporate contracts: `.dotx` reusable templates, automated Figure/Table Captions & Cross-References, Track Changes & Comments governance, and Bookmarked Accessible PDF export.',
  objectives: ['Kugwiritsa ntchito `Insert Caption` + Cross-Reference kuti "Table 2" isintha yokha ngati mwaonjezera table ina.', 'Kutulutsa PDF yokhala ndi Heading Bookmarks kuti iwerengeke mosavuta.'],
  objectivesEn: ['Automate numbered Figure/Table captions so numbering updates dynamically.', 'Configure Save-As-PDF options to embed clickable Heading bookmarks and alt text.'],
  prerequisites: ['Word Styles & Section Breaks'],
  explanationSections: [{ heading: 'Dynamic Captions, Track Changes & Bookmarked PDFs', headingEn: 'Cross-References, Redlining & Accessible PDF Export', body: 'Musalembe pamanja kuti `"Onani Table 4"` chifukwa mukaonjezera table poyamba, manambala onse amasokonekera! Gwiritsani ntchito `References -> Insert Caption` + `Cross-reference` ndipo kanikizani `Ctrl+A` kenako `F9` kuti Word isinthe manambala onse! Potulutsa PDF (`File -> Save As -> PDF -> Options`), ikani checkmark pa **"Create bookmarks using: Headings"**.', bodyEn: 'Never type static "See Table 4" labels manually—use `Insert Caption` and `Cross-Reference`, updating all fields via `Ctrl+A` -> `F9`. Before distributing final PDFs, enable heading bookmarks under PDF export Options for effortless navigation.' }],
  terminology: [{ term: 'Cross-Reference', english: 'Dynamic Document Field Link', chichewa: 'Link yamkati mwa Word yomwe imasintha nambala ya tsamba kapena tebulo yokha zinthu zikawonjezeredwa.' }],
  syntaxNotes: 'Ctrl+A -> F9 (Update All Fields, Captions & TOC) | File -> Export PDF -> Options -> Bookmarks: Headings',
  syntaxNotesEn: 'Always switch Track Changes -> "All Markup" -> Accept/Reject All before sending external client contracts.',
  codeExample: `const wordDocHealthChecklist = [
  { check: "True Heading 1/2/3 Styles (not manual Bold 16pt)", requiredFor: "Auto Table of Contents & PDF Bookmarks" },
  { check: "Ctrl+A then F9 run before final export", requiredFor: "Up-to-date TOC pages & Table captions" },
  { check: "Track Changes resolved & comments deleted", requiredFor: "Preventing internal notes from leaking to clients" }
];
console.log("Executive Word Pre-Send Checklist:", wordDocHealthChecklist);`,
  lineByLine: [{ line: 'Track Changes resolved & comments deleted', meaning: 'Imawongolera kupewa kutumiza ma internal comments kapena deleted drafts kwa makasitomala.', meaningEn: 'Critical governance check so hidden review comments never leak in `.docx` deliveries.' }],
  expectedOutput: 'Pre-send checklist verifying Styles, Field updates (F9), and Track Changes cleanup.',
  practicalDemo: { scenarioTitle: 'Word Field Update Shortcut Trace', scenarioTitleEn: 'Refreshing Out-of-Sync Captions & Page Numbers', steps: ['Onani ndondomeko ya masitepe atatu musanatumize thesis kapena grant proposal.'], stepsEn: ['Trace fast whole-document field refresh steps cleanly.'], code: `console.log(["1. Press Ctrl+A (Select entire document)", "2. Press F9 (Refresh TOC, Captions & Cross-References)", "3. Export PDF with Heading Bookmarks enabled"]);` },
  commonMistakes: ['Kutumiza `.docx` file yomwe ili ndi `"Simple Markup"` kubisa ma Track Changes komwe wopatsidwa angasinthe kukhala `"All Markup"` ndi kuwerenga zomwe mudachotsa! (Nthawi zonse Accept/Reject kapena tumizani PDF!)'],
  commonMistakesEn: ['Sending a `.docx` file set to "No Markup" while unaccepted Track Changes remain inside the XML—always Accept/Reject all changes or export a clean PDF!'],
  troubleshooting: [{ symptom: 'Table of Contents shows old page numbers after editing Chapter 2', cause: 'Word caches TOC field numbers until explicitly updated.', fix: 'Select TOC -> Update Field -> Update entire table (or `Ctrl+A` then `F9`).' }],
  exercises: [{ prompt: 'Tchulani shortcut yomwe imasankha document yonse ndi kusintha TOC + Captions.', solution: `Ctrl+A then F9.` }],
  quiz: [{ question: 'Kuwopsa kwakukulu kotumiza `.docx` contract ndi Track Changes yobisika mu `"No Markup"` view ndi chiyani?', options: ['File imakhala yaying’ono', 'Wolandira akhoza kusintha view kukhala "All Markup" ndi kuona zolembedwa zakale ndi comments zanu', 'Fonts zimasintha'], correctIndex: 1, explanation: '"No Markup" only hides revisions visually; they stay inside the file until Accepted/Rejected.' }],
  assessment: { title: 'Word Governance Check', prompt: 'Fotokozani chifukwa chomwe `Insert Caption` ili yabwino kuposa kulemba "Figure 1" pamanja.', passingCriteria: ['Auto-renumbers cleanly on insert/delete and builds List of Figures automatically'] },
  furtherReading: ['Microsoft Word Styles & Accessibility Guides'],
  references: [{ label: 'Microsoft Support: Word Captions & TOC', url: 'https://support.microsoft.com/en-us/word', type: 'Technical Reference' }]
})

const PPT_CHARTS_STORYTELLING_TIMING = L({
  slug: 'ppt-data-charts-storytelling-rehearse-accessibility',
  title: 'Executive PowerPoint: High-Impact Data Charts, Action Titles, Compression & Delivery',
  titleEn: 'Executive PowerPoint: High-Impact Data Charts, Action Titles, Compression & Delivery',
  level: 'Advanced',
  duration: '24 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kusintha slides kuchokera pa "walls of text" kukhala boardroom presentations zamphamvu: Action Titles ("Sales Up 28% in Lilongwe" m’malo mwa "Sales Chart"), kupukuta ma charts ochuluka, `Compress Pictures` kuchepetsa file 50MB -> 3MB, ndi `B` blank screen key.',
  introEn: 'Transform PowerPoint decks into crisp executive narratives: writing Action Titles stating the takeaway, decluttering charts (`Chart Junk` removal), compressing embedded media (`File -> Compress Pictures`), and mastering Presenter delivery keys (`B`, `W`, slide-number + `Enter`).',
  objectives: ['Kulemba Action Titles m’malo mwa generic labels.', 'Kuchepetsa deck ya 50MB kukhala 3MB pogwiritsa ntchito `Compress Pictures` ndi SVG icons.'],
  objectivesEn: ['Lead every slide with a concise Action Title summarizing the key insight.', 'Shrink bloated media decks via Compress Pictures and live-jump presenter shortcuts.'],
  prerequisites: ['PowerPoint Slide Master & Delivery'],
  explanationSections: [{ heading: 'Action Titles & The `Compress Pictures` Trick', headingEn: 'Boardroom Data Storytelling & Deck Optimization', body: 'Slide Title siyenera kukhala `"Q3 Revenue"` yokha — lembani takeaway yeniyeni: **`"Q3 Revenue Grew 28% Led by Lilongwe Hub"`**! Ndipo mukayika zithunzi 15 za kamera pa foni, deck imafika 60MB ndikukanidwa mu email — dinani chithunzi chimodzi -> **Picture Format -> Compress Pictures** (chotsani "Apply only to this picture" -> sankhani **Web 150 ppi**)!', bodyEn: 'Executives scan slide headlines first: turn passive labels ("Q3 Sales") into insight-led Action Titles ("Q3 Sales Rose 28% via Lilongwe B2B"). Always run `Compress Pictures -> 150 ppi` across all slides before emailing decks.' }],
  terminology: [{ term: 'Action Title', english: 'Insight-First Slide Headline', chichewa: 'Mutu wa slide womwe umasonyeza mfundo yaikulu kapena conclusion nthawi yomweyo.' }],
  syntaxNotes: 'Slide Number + Enter (Jump directly to slide) | B (Black Screen pause) | Shift+F5 (Start from current slide)',
  syntaxNotesEn: 'Keep max 1 core message per slide and aim for >=24pt body font sizes so back-row viewers can read cleanly.',
  codeExample: `function evaluateSlideTitle(title, wordCountOnSlide) {
  const isActionTitle = /\\d|grew|reduced|increased|rose|cut|improved|saved/i.test(title);
  const densityOk = wordCountOnSlide <= 40;
  return { title, isActionTitle, densityOk, grade: isActionTitle && densityOk ? "Executive Grade" : "Needs Tightening" };
}
console.log(evaluateSlideTitle("Q3 Expenses", 110));
console.log(evaluateSlideTitle("Cloud Migration Cut Hosting Costs by 38%", 24));`,
  lineByLine: [{ line: 'wordCountOnSlide <= 40', meaning: 'Slide yomwe ili ndi mawu oposa 40 imasanduka chikalata chowerenga, osati presentation.', meaningEn: 'Enforces concise visual slides rather than dense paragraphs.' }],
  expectedOutput: 'Weak generic slide flagged vs crisp Action Title scored "Executive Grade".',
  practicalDemo: { scenarioTitle: 'Presenter Keyboard Hotkeys', scenarioTitleEn: 'Live Audience Focus Shortcuts', steps: ['Yesani shortcut yoyimitsa zenera kuti anthu akuyang’aneni pamene mukufotokoza mfundo yayikulu.'], stepsEn: ['Review live presenter control hotkeys cleanly.'], code: `console.log({\n  "Shift + F5": "Start slideshow from current slide",\n  "B / W": "Toggle Black or White screen to focus audience on speaker",\n  "Number + Enter": "Jump instantly to slide # during Q&A",\n  "Ctrl + L": "Toggle Laser Pointer"\n});` },
  commonMistakes: ['Kukopera Excel spreadsheet ya ma columns 15 ndikuipereka mu PowerPoint — anthu okhala m’mbuyo sangawerenge nambala imodzi!'],
  commonMistakesEn: ['Pasting raw 15-column Excel tables onto slides instead of spotlighting 3 key KPIs or a clean bar chart.'],
  troubleshooting: [{ symptom: 'Presentation file is 78MB and Gmail/Outlook rejects attachment', cause: 'Uncompressed multi-megapixel photos and embedded fonts.', fix: 'Use Picture Format -> Compress Pictures -> Web (150 ppi) on all slides.' }],
  exercises: [{ prompt: 'Sinthani generic title `"2026 Student Attendance"` kukhala Action Title yamphamvu.', solution: `"Automated SMS Reminders Boosted Term 2 Attendance to 94%"` }],
  quiz: [{ question: 'Mukakhala pakati pa presentation ndipo mukufuna kuda screen (`black screen`) kuti omvera akuyang’aneni inu okha kwa masekondi 15, mudine kiyi iti?', options: ['Esc', 'B', 'F12'], correctIndex: 1, explanation: 'Pressing `B` blanks the slide to black (and pressing `B` again resumes seamlessly).' }],
  assessment: { title: 'Deck Quality Audit', prompt: 'Fotokozani kusiyana kwa Generic Title ndi Action Title.', passingCriteria: ['Topic label vs quantified insight/takeaway headline'] },
  furtherReading: ['Presentation Zen & Storytelling with Data'],
  references: [{ label: 'Microsoft PowerPoint Presenter Shortcuts', url: 'https://support.microsoft.com/en-us/powerpoint', type: 'Technical Reference' }]
})

const EMAIL_PROFILES_PERMISSIONS_HYGIENE = L({
  slug: 'net-browser-profiles-shared-drive-permissions',
  title: 'Cloud Collaboration: Browser Profiles, Shared Drive Permissions & Email Security Hygiene',
  titleEn: 'Cloud Collaboration: Browser Profiles, Shared Drive Permissions & Email Security Hygiene',
  level: 'Advanced',
  duration: '24 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kusunga ntchito za ofesi ndi zapakhomo padera pogwiritsa ntchito **Chrome/Edge Profiles**, kuwongolera Google Drive / OneDrive share links (`Viewer` vs `Editor` vs `Restricted`), kuchotsa malwarized browser extensions, ndi kuzimitsa risky auto-forwarding.',
  introEn: 'Master safe cloud & browser operations: isolating personal vs work bookmarks/sessions with Browser Profiles, auditing Google Drive/OneDrive sharing levels (`Restricted` vs `Anyone with link`), pruning invasive extensions, and using Gmail/Outlook filters cleanly.',
  objectives: ['Kusiyanitsa `"Anyone with the link"` ndi `"Restricted"` pa ma documents achinsinsi.', 'Kusiyanitsa CC ndi BCC potumiza email ku gulu lalikulu la makasitomala.'],
  objectivesEn: ['Configure least-privilege cloud document sharing permissions cleanly.', 'Separate personal and company accounts via dedicated Browser Profiles.'],
  prerequisites: ['Browsers, Search & Email Etiquette'],
  explanationSections: [{ heading: 'Shared Drive Leak Traps & BCC Privacy', headingEn: 'Cloud Permissions & Email Privacy Discipline', body: 'Mukatumiza email ya circular kwa makasitomala 80 pogwiritsa ntchito `To:` kapena `CC:`, aliyense amaona emails za anzake (kuswa privacy!). Gwiritsani ntchito **`BCC:`** nthawi zonse! Komanso pa Google Drive / OneDrive, musayike `"Anyone with the link can Edit"` pa budgets kapena HR CVs — ikani **`Restricted`** okhaokha!', bodyEn: 'Always put bulk recipient lists in `BCC:` so customers/applicants never see each other’s personal email addresses. On cloud drives, default confidential folders to `Restricted (named people only)` with `Viewer` access rather than `Anyone with the link`.' }],
  terminology: [{ term: 'BCC (Blind Carbon Copy)', english: 'Hidden Recipient Field', chichewa: 'Boksi la email lomwe limabisa ma email addresses a ena onse omwe akulandira uthengawo.' }],
  syntaxNotes: 'Bulk Announcement -> Put your own address in To: + clients in BCC: | Sensitive Drive Files -> Restricted',
  syntaxNotesEn: 'Audit installed browser extensions quarterly and uninstall unused extensions requesting "Read all data on all websites".',
  codeExample: `function checkSharePolicy(docSensitivity, shareSetting, role) {
  if (docSensitivity === "CONFIDENTIAL" && shareSetting === "ANYONE_WITH_LINK") {
    return "ALERT: Sensitive document exposed publicly! Switch to RESTRICTED.";
  }
  if (role === "EDITOR" && shareSetting === "ANYONE_WITH_LINK") {
    return "CRITICAL: Public edit access allows anyone to delete or deface file!";
  }
  return "OK: Least-privilege sharing verified.";
}

console.log(checkSharePolicy("CONFIDENTIAL", "ANYONE_WITH_LINK", "VIEWER"));
console.log(checkSharePolicy("CONFIDENTIAL", "RESTRICTED", "VIEWER"));`,
  lineByLine: [{ line: 'if (docSensitivity === "CONFIDENTIAL" && shareSetting === "ANYONE_WITH_LINK")', meaning: 'Ikuzindikira zikalata zachinsinsi zomwe zingathe kutsegulidwa ndi aliyense wa pa Google.', meaningEn: 'Flags confidential files accidentally exposed via unauthenticated link sharing.' }],
  expectedOutput: 'ALERT on confidential public link vs OK on Restricted Viewer.',
  practicalDemo: { scenarioTitle: 'Smart Gmail/Outlook Search Operators', scenarioTitleEn: 'Finding Exact Emails in Seconds', steps: ['Onani mafufuzidwe achangu: `from:boss has:attachment filename:pdf after:2026/01/01`.'], stepsEn: ['Verify advanced inbox search query syntax cleanly.'], code: `console.log([\n  'from:finance@company.mw has:attachment filename:xlsx',\n  'is:unread category:primary -from:noreply',\n  'subject:"Invoice" larger:2M'\n]);` },
  commonMistakes: ['Kuika ma extensions 15 a "Free PDF / Coupon Finder" mu Chrome omwe amaba session cookies kapena kuonjezera ma ads!'],
  commonMistakesEn: ['Installing unverified Chrome extensions with "Read and change all your data on all websites" permissions.'],
  troubleshooting: [{ symptom: 'Client edited and broke master shared spreadsheet', cause: 'Shared link defaulted to `Editor` instead of `Viewer` / `Commenter`.', fix: 'Set link permissions to `Viewer` and require explicit `Make a copy` for templates.' }],
  exercises: [{ prompt: 'Yesani `checkSharePolicy("PUBLIC_BROCHURE", "ANYONE_WITH_LINK", "EDITOR")`.', solution: `console.log(checkSharePolicy("PUBLIC_BROCHURE", "ANYONE_WITH_LINK", "EDITOR"));` }],
  quiz: [{ question: 'Mukatumiza email kwa anthu 50 osadziwana kuti asapatsane ma email addresses awo, muyike ma emails awo mu field iti?', options: ['To:', 'CC:', 'BCC:'], correctIndex: 2, explanation: '`BCC:` hides recipient addresses from all other recipients.' }],
  assessment: { title: 'Cloud Hygiene Audit', prompt: 'Fotokozani phindu la kusiyanitsa Personal Chrome Profile ndi Work Chrome Profile.', passingCriteria: ['Isolates passwords, cookies, history, and extensions cleanly between contexts'] },
  furtherReading: ['Google Workspace Security & Browser Privacy'],
  references: [{ label: 'Google Drive Sharing Best Practices', url: 'https://support.google.com/drive/answer/2494822', type: 'Technical Reference' }]
})

const SAFETY_MALAWI_SCAMS_SIMSWAP = L({
  slug: 'safety-mobile-money-scams-simswap-recovery',
  title: 'Malawi Digital Defense: Mobile Money Scam Forensics, SIM-Swap Protection & Account Recovery',
  titleEn: 'Malawi Digital Defense: Mobile Money Scam Forensics, SIM-Swap Protection & Account Recovery',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kudziteteza ku ziwembu zofala kwambiri ku Malawi: fake Airtel Money/Mpamba reversal SMS ("Mukalandira SMS ya 40,000 MWK"), fake loan/job links, **SIM-Swap hijacking** (chifukwa chomwe app-based TOTP / Passkey imaphwanya SMS OTP), ndi kusunga offline Backup Recovery Codes.',
  introEn: 'Defend against real regional cyber threats in Malawi: fake Mobile Money reversal texts, cloned bank/scholarship URLs, SIM-Swap hijacking (why TOTP Authenticator apps & Passkeys beat SMS 2FA), and printed offline 2FA recovery codes.',
  objectives: ['Kuzindikira fake Mobile Money SMS scams popanda kutumiza ndalama.', 'Kugwiritsa ntchito TOTP Authenticator / Passkey m’malo mwa SMS 2FA yokha.'],
  objectivesEn: ['Spot fake SMS reversal scams via official app/USSD balance verification.', 'Upgrade critical email and banking 2FA from SMS to Authenticator TOTP or Passkeys.'],
  prerequisites: ['Passwords, 2FA & Phishing Basics'],
  explanationSections: [{ heading: 'Never Trust Reversal SMS — Always Dial Official USSD / App First!', headingEn: 'Verifying Mobile Money Texts & Defeating SIM-Swap Attacks', body: 'Wobera akhoza kutumiza SMS yachinyengo yokhala ndi mawu akuti `"Mwalandira MK 35,000 kuchokera ku..."` kuchokera ku nambala ya munthu wamba ndikukuimbirani kuti mubweze! **MUSABWEZE** mpaka mutayang’ana balance yanu yeniyeni mu Airtel Money/Mpamba app kapena `*211#`/`*444#`! Komanso ikani **SIM PIN** pa SIM card yanu ndipo sinthani Google/Bank 2FA kuchoka ku SMS kupita ku **Authenticator App / Passkey**.', bodyEn: 'Scammers spoof transaction SMS alerts from normal phone numbers and beg for an instant "refund". Always check live balance directly inside the official provider USSD menu or app—never trust incoming SMS text alone. Enable a SIM Lock PIN and protect primary email with an Authenticator app or Passkey rather than SMS OTP.' }],
  terminology: [{ term: 'SIM-Swap Attack', english: 'Carrier Number Hijack', chichewa: 'Pamene munthu wobera apereka chinyengo ku kampani ya foni kuti atulutse SIM card ya nambala yanu ndi kulandira ma SMS OTP anu.' }],
  syntaxNotes: 'Verify SMS claims strictly inside official App/USSD | Primary Email -> Passkey or TOTP Authenticator (not SMS)',
  syntaxNotesEn: 'Print or securely store 2FA Recovery Backup Codes offline so losing your phone never locks you out permanently.',
  codeExample: `function inspectTransactionAlert(senderId, claimedMwk, liveBalanceIncreasedBy) {
  const suspiciousNumericSender = /^\\+?\\d{9,13}$/.test(senderId);
  if (suspiciousNumericSender || liveBalanceIncreasedBy < claimedMwk) {
    return "SCAM DETECTED: Sender '" + senderId + "' or live balance mismatch! DO NOT SEND MONEY.";
  }
  return "Verified inside official ledger.";
}

console.log(inspectTransactionAlert("+265999123456", 45000, 0));
console.log(inspectTransactionAlert("AirtelMoney", 45000, 45000));`,
  lineByLine: [{ line: 'liveBalanceIncreasedBy < claimedMwk', meaning: 'Ngati balance yanu yeniyeni mu USSD/App sinakwere, SMS ija ndi yabodza 100%!', meaningEn: 'Live account ledger verification overrides unverified SMS sender claims.' }],
  expectedOutput: 'SCAM DETECTED on personal phone number & zero live increase vs Verified ledger.',
  practicalDemo: { scenarioTitle: '2FA Security Hierarchy', scenarioTitleEn: 'Ranking Multi-Factor Authentication Methods', steps: ['Onani kusiyana kwa SMS OTP vs TOTP Authenticator App vs FIDO2 Passkey.'], stepsEn: ['Compare phishing and SIM-swap resistance across 2FA methods.'], code: `console.log([\n  { method: "Hardware Key / Passkey (WebAuthn)", phishingProof: true, simSwapProof: true },\n  { method: "Authenticator App (TOTP 6-digit)", phishingProof: false, simSwapProof: true },\n  { method: "SMS Text OTP", phishingProof: false, simSwapProof: false }\n]);` },
  commonMistakes: ['Kupanga 2FA kukhala yodalira SMS yokha pa phone number yomweyi — foni ikabedwa kapena SIM ikatayika, mukhoza kutsekeredwa kunja kwa Google/Email yanu!'],
  commonMistakesEn: ['Using SMS 2FA to the phone itself with no printed backup codes—losing the phone locks you out of every account!'],
  troubleshooting: [{ symptom: 'Phishing website cloned login page and stole password + SMS code', cause: 'Real-time reverse-proxy phishing kit.', fix: 'Adopt Domain-Bound Passkeys (`WebAuthn`), which cryptographically refuse to sign logins on fake domain names!' }],
  exercises: [{ prompt: 'Yesani `inspectTransactionAlert("0888001122", 20000, 0)`.', solution: `console.log(inspectTransactionAlert("0888001122", 20000, 0));` }],
  quiz: [{ question: 'Chifukwa chiyani Passkeys kapena Authenticator Apps (TOTP) ili yotetezeka kuposa SMS OTP?', options: ['Siifuna battery', 'Siyidalira SIM card network choncho SIM-Swap attack siingathe kuiba codes zanu', 'Imatulutsa Wi-Fi'], correctIndex: 1, explanation: 'TOTP secrets live locally in your encrypted authenticator and Passkeys are hardware/domain bound—immune to SIM-swap hijacking.' }],
  assessment: { title: 'Malawi OpSec Check', prompt: 'Fotokozani zochita ziwiri ngati munthu waimba kufunsa kubweza ndalama zomwe mwina "zinatumizidwa molakwika".', passingCriteria: ['Verify real balance via official USSD/App first; never act purely on an SMS text'] },
  furtherReading: ['CISA Phishing & Passkeys Guidance'],
  references: [{ label: 'FIDO Alliance Passkeys', url: 'https://fidoalliance.org/passkeys/', type: 'Technical Reference' }]
})

const TROUBLE_BOOT_DRIVERS_SMART = L({
  slug: 'trouble-boot-repair-drivers-smart-disk-thermal',
  title: 'Advanced Triage: Driver Rollback, Thermal Throttling, SMART Disk Health & Safe Boot',
  titleEn: 'Advanced Triage: Driver Rollback, Thermal Throttling, SMART Disk Health & Safe Boot',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kuzindikira mavuto akulu a kompyuta asanawononge deta yanu: kuyang’ana **S.M.A.R.T. Disk Health** isanafe SSD/HDD, kuzindikira **Thermal Throttling** (fumbi mu fan zochititsa CPU kugwa 800MHz), Device Manager Driver Rollback pambuyo pa update yolakwika, ndi Windows/macOS Safe Mode.',
  introEn: 'Catch hardware failures early before data vanishes: reading S.M.A.R.T. drive health indicators, diagnosing CPU Thermal Throttling (dust-clogged fans), rolling back broken GPU/Wi-Fi drivers cleanly, and booting Safe Mode to isolate bad updates.',
  objectives: ['Kuchita backup nthawi yomweyo ngati S.M.A.R.T. status ikuchenjeza za Reallocated Sectors.', 'Kusiyanitsa Thermal Throttling ndi malware pamene laptop ikuyenda pang’ono.'],
  objectivesEn: ['Triage thermal CPU throttling vs failing storage drives before data loss occurs.', 'Use Safe Mode and Driver Rollback to recover from faulty updates cleanly.'],
  prerequisites: ['Systematic Troubleshooting Basics'],
  explanationSections: [{ heading: 'Never Ignore Clicking Drives or Sudden 95°C Slowdowns', headingEn: 'SMART Disk Triage, Thermal Throttling & Driver Rollback', body: 'Ngati hard drive ikumveka ikudina ("click-click") kapena S.M.A.R.T. ikuwonetsa `"Caution / Reallocated Sectors"`, **SIYANI kuyendetsa `chkdsk` kapena defrag!** Koperani mafailo ofunika pa external drive NTHAWI YOMWEYO! Ngati laptop ikuyamba bwino kenako n’kucedwa kwambiri pakapita mphindi 10 ndipo fan ikulira kwambiri, yang’anani CPU temperature (`Thermal Throttling` — yeretsani fumbi kapena sinthani thermal paste).', bodyEn: 'Failing spinning disks die fast under heavy repair scans—immediately back up critical files first before running diagnostics if S.M.A.R.T. reports reallocated sectors. If a fast laptop slows drastically after 10 minutes of heat, inspect CPU temperatures and dust-clogged vents.' }],
  terminology: [{ term: 'Thermal Throttling', english: 'Heat-Triggered CPU Slowdown', chichewa: 'Pamene CPU imachepetsa liwiro lake yokha chifukwa cha kutentha kwambiri (monga 95°C) kuti isapsere.' }],
  syntaxNotes: 'Safe Mode -> Isolates 3rd-party drivers | SMART Warning -> Backup immediately BEFORE running scans!',
  syntaxNotesEn: 'Always test new Wi-Fi/Display failures by rolling back the latest driver update in Device Manager first.',
  codeExample: `function triageLaptopSymptom(symptom) {
  if (symptom.diskSmartStatus !== "GOOD") {
    return "URGENT: Stop heavy scans & BACK UP CRITICAL FILES NOW to external/cloud!";
  }
  if (symptom.cpuTempC >= 95 && symptom.clockSpeedGhz < 1.2) {
    return "THERMAL THROTTLING: Clear fan dust vents, raise laptop airflow, or service thermal paste.";
  }
  if (symptom.startedRightAfterDriverUpdate) {
    return "DRIVER REGRESSION: Boot Safe Mode / Device Manager -> Roll Back Driver.";
  }
  return "Proceed with standard Event Viewer / Resource Monitor diagnostics.";
}

console.log(triageLaptopSymptom({ diskSmartStatus: "CAUTION", cpuTempC: 60, clockSpeedGhz: 2.5 }));
console.log(triageLaptopSymptom({ diskSmartStatus: "GOOD", cpuTempC: 98, clockSpeedGhz: 0.79 }));`,
  lineByLine: [{ line: 'if (symptom.diskSmartStatus !== "GOOD")', meaning: 'Ikuyika kuteteza deta patsogolo pa china chilichonse disk ikayamba kulephera.', meaningEn: 'Prioritizes immediate data preservation over destructive disk repair scans.' }],
  expectedOutput: 'Urgent backup alert for SMART Caution vs Thermal Throttling remediation for 98C slowdown.',
  practicalDemo: { scenarioTitle: 'One-Change Isolation Rule', scenarioTitleEn: 'Scientific Diagnostic Matrix', steps: ['Nthawi zonse yesani kusintha chinthu CHIMODZI panthawi yake ndikulemba zotsatira.'], stepsEn: ['Follow clean binary isolation across hardware and OS layers.'], code: `console.log(["1. External Monitor Test -> Isolates cracked/dead laptop LCD vs dead GPU", "2. USB Live Linux Test -> Isolates OS corruption vs physical hardware failure", "3. Safe Mode Boot -> Isolates bad 3rd-party startup/driver"]);` },
  commonMistakes: ['Kugwiritsa ntchito laptop pa pillow/bulangete — kumatseka mpweya wapansi ndi kuwotcha CPU/battery!'],
  commonMistakesEn: ['Using laptops directly on beds/blankets, blocking intake vents and baking battery & CPU thermals.'],
  troubleshooting: [{ symptom: 'Wi-Fi vanished completely after Windows Update', cause: 'Faulty OEM network driver update.', fix: 'Device Manager -> Network Adapters -> Properties -> Driver -> Roll Back Driver.' }],
  exercises: [{ prompt: 'Yesani `triageLaptopSymptom({ diskSmartStatus: "GOOD", cpuTempC: 55, clockSpeedGhz: 3.1, startedRightAfterDriverUpdate: true })`.', solution: `console.log(triageLaptopSymptom({ diskSmartStatus: "GOOD", cpuTempC: 55, clockSpeedGhz: 3.1, startedRightAfterDriverUpdate: true }));` }],
  quiz: [{ question: 'Chinthu choyamba kuchita ngati hard drive ikutulutsa phokoso la "click-click" kapena S.M.A.R.T. ikuchenjeza "Caution" ndi chiyani?', options: ['Thamangitsani Disk Defragmenter kwa maola 4', 'Imitsani heavy scans ndi KUKOPERA mafailo ofunika nthawi yomweyo ku backup drive', 'Bwezerani BIOS'], correctIndex: 1, explanation: 'Mechanical or flash stress during defrag/scans can permanently kill a failing drive before you rescue data.' }],
  assessment: { title: 'Hardware Triage Check', prompt: 'Fotokozani momwe Live USB Linux imagwirira ntchito kusiyanitsa vuto la Windows OS ndi vuto la hardware.', passingCriteria: ['If Wi-Fi/display works cleanly in Live USB, the physical hardware is healthy and the issue is Windows OS/drivers'] },
  furtherReading: ['Microsoft Windows Recovery & Safe Mode Docs'],
  references: [{ label: 'Microsoft Safe Mode Guide', url: 'https://support.microsoft.com/en-us/windows/start-your-pc-in-safe-mode-in-windows-92c27cff-db89-8644-1ce4-b3e5e56fe234', type: 'Technical Reference' }]
})

export const LITERACY_EXPANDED_PATCHES = {
  'computer-literacy-basics': {
    extraModules: [
      {
        id: 'lit-mod-foundations',
        tier: 'Beginner',
        title: 'Gawo 1: Maziko a Kompyuta — Hardware, Ports & Peripherals',
        titleEn: 'Module 1: Computer Foundations — Hardware Anatomy & Peripherals',
        summary: 'Desktop/laptop components, input/output devices, printers & Wi-Fi/hotspot setup.',
        summaryEn: 'PC hardware essentials, USB/display ports, peripherals, and network connection.',
        lessons: ['computer-basics', 'peripherals-and-networking']
      },
      {
        id: 'lit-mod-fluency',
        tier: 'Intermediate',
        title: 'Gawo 2: Touch Typing, Dual Monitors (`Extend`) & Accessibility Tools',
        titleEn: 'Module 2: Workplace Fluency — Touch Typing, Dual Monitors & Accessibility',
        summary: 'Home-row typing speed, `Win+P` Extend mode & Magnifier/Voice typing tools.',
        summaryEn: 'Home-row WPM speed, ergonomic posture, multi-monitor layouts, and OS accessibility.',
        lessons: ['typing-and-navigation', LIT_ERGONOMICS_ACCESSIBILITY]
      },
      {
        id: 'lit-mod-workflows',
        tier: 'Advanced',
        title: 'Gawo 3: Office Digital Workflows & Task Organization',
        titleEn: 'Module 3: Office Speed Systems — Clean Multi-Window & Focus Workflows',
        summary: 'Fast window snapping, distraction control & structured daily PC workflows.',
        summaryEn: 'Multi-window productivity, focus sessions, and reliable office workflows.',
        lessons: ['workplace-productivity-workflow']
      },
      {
        id: 'lit-mod-power',
        tier: 'Professional',
        title: 'Gawo 4: Power-User Shortcuts (`Win+V`) & Laptop Specs Buying Guide',
        titleEn: 'Module 4: Power-User Mastery — Clipboard History, Virtual Desktops & Hardware Specs',
        summary: 'NVMe vs HDD, 16GB RAM procurement rules & daily keyboard efficiency.',
        summaryEn: 'Clipboard history (`Win+V`), virtual desktops, and smart laptop procurement specs.',
        lessons: ['workstation-power-shortcuts-and-specs']
      }
    ]
  },

  'os-usage': {
    extraModules: [
      {
        id: 'os-mod-daily',
        tier: 'Beginner',
        title: 'Gawo 1: Desktop Navigation, System Settings & User Accounts',
        titleEn: 'Module 1: Daily OS Control — Settings, Accounts & Recovery',
        summary: 'Desktop settings, notifications, password/recovery accounts & display hygiene.',
        summaryEn: 'Operating system navigation, privacy settings, and local/cloud account recovery.',
        lessons: ['desktop-and-settings', 'accounts-and-recovery']
      },
      {
        id: 'os-mod-processes',
        tier: 'Intermediate',
        title: 'Gawo 2: Task Manager, Background Processes & Safe Software Updates',
        titleEn: 'Module 2: System Control — Task Manager Diagnostics & Verified Updates',
        summary: 'Inspecting CPU/RAM bottlenecks, ending frozen apps & verified app installs.',
        summaryEn: 'Monitoring processes in Task Manager and applying safe security updates.',
        lessons: ['task-manager-and-processes', 'installing-and-updating-software']
      },
      {
        id: 'os-mod-cli',
        tier: 'Advanced',
        title: 'Gawo 3: OS Power Commands — `winget`/`apt`, Startup Audits & Repairs',
        titleEn: 'Module 3: OS CLI Tools — Package Managers (`winget`), Startup Audits & `sfc`',
        summary: 'One-command app updates (`winget upgrade --all`), trimming startup bloat & `ipconfig`.',
        summaryEn: 'CLI software management, startup speed optimization, and system file checks.',
        lessons: [OS_CLI_POWERSHELL_WORKFLOWS]
      },
      {
        id: 'os-mod-power',
        tier: 'Professional',
        title: 'Gawo 4: Environment `PATH`, PowerShell Scripting & WSL2 Linux Bridge',
        titleEn: 'Module 4: Engineering Workstation — `PATH` Resolution & WSL2 Ubuntu Bridge',
        summary: 'Fixing "command not found" `PATH` issues & running Linux tools smoothly on Windows.',
        summaryEn: 'Configuring OS `PATH` variables safely and running WSL2 development tools.',
        lessons: ['os-cli-path-and-wsl2']
      }
    ]
  },

  'file-management': {
    extraModules: [
      {
        id: 'files-mod-core',
        tier: 'Beginner',
        title: 'Gawo 1: Folders Hierarchy & Visible File Extensions (`.pdf`/`.exe`)',
        titleEn: 'Module 1: File System Basics — Clean Folders & File Extensions Safety',
        summary: 'Directory structure, revealing file extensions & spotting disguised `.exe` traps.',
        summaryEn: 'Logical folder hierarchies, visible file extensions, and executable awareness.',
        lessons: ['folders-and-file-explorer', 'file-extensions-and-types']
      },
      {
        id: 'files-mod-archives',
        tier: 'Intermediate',
        title: 'Gawo 2: ZIP Archives, Safe USB Ejection & Fast OS File Search',
        titleEn: 'Module 2: Archives & Drives — ZIP Bundles, USB Safely Remove & Instant Search',
        summary: 'Compressing attachments, safe USB drive ejection & wildcard search filters.',
        summaryEn: 'ZIP archive workflows, hardware eject safety, and fast indexed searches.',
        lessons: ['zip-compression-and-usb', 'backup-and-search']
      },
      {
        id: 'files-mod-sync',
        tier: 'Advanced',
        title: 'Gawo 3: Cloud Sync Conflicts, ISO Dates & Verifying SHA-256 Checksums',
        titleEn: 'Module 3: Team File Discipline — Sync Conflict Prevention & SHA-256 Checksums',
        summary: 'Preventing "Conflicted Copy" overwrites & verifying downloaded installers.',
        summaryEn: 'Cloud drive co-authoring hygiene and SHA-256 download verification.',
        lessons: [FILES_SYNC_CONFLICTS_CHECKSUMS]
      },
      {
        id: 'files-mod-mastery',
        tier: 'Professional',
        title: 'Gawo 4: Sortable ISO-8601 Naming Taxonomy & 3-2-1 Backup Strategy',
        titleEn: 'Module 4: Enterprise Archiving — ISO-8601 Taxonomy & 3-2-1 Ransomware Resilience',
        summary: 'Automated `YYYY-MM-DD` folder sorting & offline immutable 3-2-1 backups.',
        summaryEn: 'Scalable naming standards and tested 3-2-1 disaster recovery backups.',
        lessons: ['backup-321-and-iso-taxonomy']
      }
    ]
  },

  'microsoft-word': {
    extraModules: [
      {
        id: 'word-mod-core',
        tier: 'Beginner',
        title: 'Gawo 1: Clean Document Formatting, Tables & Image Wrapping',
        titleEn: 'Module 1: Word Foundations — Typography Hygiene, Tables & Visual Layouts',
        summary: 'Margins, clean spacing without extra blank Enters, structured tables & wrapped visuals.',
        summaryEn: 'Professional spacing, structured tables, and crisp anchored images.',
        lessons: ['formatting-documents', 'tables-images-and-layouts']
      },
      {
        id: 'word-mod-styles',
        tier: 'Intermediate',
        title: 'Gawo 2: Heading Styles, Headers/Footers, Auto TOC & Mail Merge',
        titleEn: 'Module 2: Long Documents — Heading Styles, Auto TOC & Mail Merge',
        summary: 'Building clickable Table of Contents automatically & generating bulk letters.',
        summaryEn: 'Semantic Heading styles, automatic Table of Contents, and Mail Merge.',
        lessons: ['styles-toc-and-headers', 'mail-merge-and-review']
      },
      {
        id: 'word-mod-sections',
        tier: 'Advanced',
        title: 'Gawo 3: Section Breaks, Portrait/Landscape Mix & Automated Formatting',
        titleEn: 'Module 3: Layout Control — Next-Page Section Breaks & Independent Numbering',
        summary: 'Roman numeral intros, Arabic body pages & mixing portrait/landscape pages cleanly.',
        summaryEn: 'Section-isolated page orientations, headers, and thesis/report page numbering.',
        lessons: ['word-section-breaks-styles-and-automation']
      },
      {
        id: 'word-mod-pro',
        tier: 'Professional',
        title: 'Gawo 4: `.dotx` Templates, Captions (`F9`), Track Changes & Accessible PDFs',
        titleEn: 'Module 4: Executive Word — Custom Templates, Dynamic Captions, Redlining & PDFs',
        summary: 'Dynamic Cross-References (`Ctrl+A -> F9`), resolving redlines & bookmarked PDFs.',
        summaryEn: 'Dynamic numbered captions, contract redlining governance, and bookmarked PDFs.',
        lessons: [WORD_TEMPLATES_CITATIONS_PDF]
      }
    ]
  },

  'microsoft-powerpoint': {
    extraModules: [
      {
        id: 'ppt-mod-design',
        tier: 'Beginner',
        title: 'Gawo 1: Slide Design Foundations & Clean Visual Hierarchy',
        titleEn: 'Module 1: Presentation Craft — Visual Hierarchy, Contrast & Readable Slides',
        summary: 'Avoiding walls of text, strong contrast & focused single-message slides.',
        summaryEn: 'Visual clarity, scannable hierarchy, and readable typography from back rows.',
        lessons: ['slide-design-principles']
      },
      {
        id: 'ppt-mod-master',
        tier: 'Intermediate',
        title: 'Gawo 2: Slide Master Layouts, Subtle Animations & Presenter View',
        titleEn: 'Module 2: Structured Decks — Slide Master Consistency, Motion & Presenter View',
        summary: 'Brand-locked Slide Masters, restrained transitions & private presenter notes.',
        summaryEn: 'Reusable Slide Masters, intentional motion, and confident Presenter View.',
        lessons: ['slide-master-and-visuals', 'animations-transitions-and-media', 'presenter-view-and-delivery']
      },
      {
        id: 'ppt-mod-charts',
        tier: 'Advanced',
        title: 'Gawo 3: Executive Storytelling, Action Titles & Media Compression',
        titleEn: 'Module 3: Boardroom Decks — Action Titles, Chart Clarity & `150 ppi` Compression',
        summary: 'Insight-first Action Titles, cutting chart clutter & shrinking 60MB decks.',
        summaryEn: 'Executive takeaway headlines, clean data charts, and deck file size optimization.',
        lessons: [PPT_CHARTS_STORYTELLING_TIMING]
      },
      {
        id: 'ppt-mod-exec',
        tier: 'Professional',
        title: 'Gawo 4: Executive Narratives, Multi-Theme Masters & Delivery Polish',
        titleEn: 'Module 4: Executive Polish — Pyramid Narrative Flow & Enterprise Slide Systems',
        summary: 'Boardroom Pyramid storytelling, custom theme palettes & crisp Q&A navigation.',
        summaryEn: 'Executive deck architecture, corporate theme systems, and boardroom delivery.',
        lessons: ['powerpoint-executive-storytelling-and-masters']
      }
    ]
  },

  'internet-email': {
    extraModules: [
      {
        id: 'net-lit-mod-search',
        tier: 'Beginner',
        title: 'Gawo 1: Browsers, Smart Web Search & Fact-Checking Credibility',
        titleEn: 'Module 1: Online Literacy — Smart Search Mechanics & Source Verification',
        summary: 'Clean research queries, verifying reputable news/academic sites & avoiding hoaxes.',
        summaryEn: 'Targeted search skills and critical source verification online.',
        lessons: ['browsers-and-smart-search', 'information-literacy']
      },
      {
        id: 'net-lit-mod-collab',
        tier: 'Intermediate',
        title: 'Gawo 2: Professional Email Etiquette & Shared Cloud Forms/Docs',
        titleEn: 'Module 2: Workplace Messaging — Clear Emails & Cloud Collaboration',
        summary: 'Actionable subject lines, polite business correspondence & Google/Office forms.',
        summaryEn: 'Structured workplace emails and collaborative cloud documents/forms.',
        lessons: ['professional-email-etiquette', 'cloud-collaboration-and-forms']
      },
      {
        id: 'net-lit-mod-governance',
        tier: 'Advanced',
        title: 'Gawo 3: Browser Profiles, Shared Drive Permissions & `BCC:` Privacy',
        titleEn: 'Module 3: Cloud Governance — Profile Isolation, `Restricted` Links & `BCC:` Hygiene',
        summary: 'Work vs personal Chrome profiles, `Restricted` vs `Viewer` links & email privacy.',
        summaryEn: 'Isolating work browser profiles and enforcing least-privilege cloud file sharing.',
        lessons: [EMAIL_PROFILES_PERMISSIONS_HYGIENE]
      },
      {
        id: 'net-lit-mod-sec',
        tier: 'Professional',
        title: 'Gawo 4: Email Authentication (`SPF`, `DKIM`, `DMARC`) & Power Search Ops',
        titleEn: 'Module 4: Advanced Messaging — `SPF`/`DKIM`/`DMARC` Anti-Spoofing & Search Ops',
        summary: 'Detecting spoofed corporate domains and finding historical threads instantaneously.',
        summaryEn: 'Verifying email authentication records and advanced Gmail/Outlook operators.',
        lessons: ['email-spf-dkim-dmarc-and-search-ops']
      }
    ]
  },

  'digital-safety': {
    extraModules: [
      {
        id: 'safe-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: Strong Passwords, 2FA & Spotting Phishing Links',
        titleEn: 'Module 1: Account Foundations — Password Managers, 2FA & Phishing Defense',
        summary: 'Unique passphrases, password managers & checking fake lookalike domain URLs.',
        summaryEn: 'Modern password hygiene, 2FA setup, and phishing link recognition.',
        lessons: ['passwords-and-2fa', 'phishing-and-scam-detection']
      },
      {
        id: 'safe-mod-devices',
        tier: 'Intermediate',
        title: 'Gawo 2: Device Antivirus Hygiene & Safe Public Wi-Fi Habits',
        titleEn: 'Module 2: Endpoint & Network — OS Defender Hygiene & Public Wi-Fi Safety',
        summary: 'Keeping Defender updated, avoiding cracked `.exe` malware & public hotspot safety.',
        summaryEn: 'Device endpoint hygiene, safe patching, and protecting data on shared Wi-Fi.',
        lessons: ['device-security-and-antivirus', 'public-wifi-and-privacy']
      },
      {
        id: 'safe-mod-malawi',
        tier: 'Advanced',
        title: 'Gawo 3: Malawi Defense — Stopping Mobile Money Scams & SIM-Swap Attacks',
        titleEn: 'Module 3: Regional Threats — Fake SMS Reversals, SIM-Swap Defense & Recovery',
        summary: 'Verifying live USSD/App balances, SIM PINs & printed offline recovery codes.',
        summaryEn: 'Defeating Airtel/Mpamba SMS reversal scams and SIM-swap account takeovers.',
        lessons: [SAFETY_MALAWI_SCAMS_SIMSWAP]
      },
      {
        id: 'safe-mod-opsec',
        tier: 'Professional',
        title: 'Gawo 4: Modern OpSec — Domain-Bound Passkeys & URL Forensics',
        titleEn: 'Module 4: Personal OpSec — Phishing-Proof Passkeys & Deep URL Forensics',
        summary: 'FIDO2 hardware/biometric Passkeys & dissecting obfuscated attack URLs.',
        summaryEn: 'Adopting FIDO2 Passkeys and rigorous URL inspection workflows.',
        lessons: ['passkeys-url-forensics-and-opsec']
      }
    ]
  },

  'basic-troubleshooting': {
    extraModules: [
      {
        id: 'trbl-mod-core',
        tier: 'Beginner',
        title: 'Gawo 1: Systematic Diagnosis & Fixing Wi-Fi / Audio Glitches',
        titleEn: 'Module 1: Step-by-Step Triage — Binary Isolation, Wi-Fi & Audio Recovery',
        summary: 'Changing one variable at a time and quickly recovering silent audio or dropped Wi-Fi.',
        summaryEn: 'Structured elimination workflows and everyday network/audio fixes.',
        lessons: ['systematic-diagnosis', 'network-and-audio-fixes']
      },
      {
        id: 'trbl-mod-office',
        tier: 'Intermediate',
        title: 'Gawo 2: Printers, Full Storage, Slow PCs & Support Escalation',
        titleEn: 'Module 2: Workplace Hardware — Print Spoolers, Full SSDs & Escalation Notes',
        summary: 'Clearing stuck print queues, freeing C: drive headroom & clean IT ticket notes.',
        summaryEn: 'Printer queue resets, disk/startup triage, and hardware vs software escalation.',
        lessons: ['printers-storage-and-slow-pc', 'hardware-vs-software-escalation']
      },
      {
        id: 'trbl-mod-adv',
        tier: 'Advanced',
        title: 'Gawo 3: SMART Disk Failure Rescue, Thermals, Driver Rollback & Safe Mode',
        titleEn: 'Module 3: Technical Diagnostics — SMART Triage, Thermal Throttling & Safe Mode',
        summary: 'Instant backup before SMART death, clearing fan dust & rolling back bad updates.',
        summaryEn: 'Pre-failure SMART data preservation, heat diagnostics, and Safe Mode driver rollback.',
        lessons: [TROUBLE_BOOT_DRIVERS_SMART]
      },
      {
        id: 'trbl-mod-pro',
        tier: 'Professional',
        title: 'Gawo 4: Network & Hardware Fault Matrix (`ping` / `tracert` / Live USB)',
        titleEn: 'Module 4: Deep Fault Matrix — DNS/Gateway Triage & Live USB Isolation',
        summary: 'Layer-by-layer network fault isolation & booting Live Linux USB to test hardware.',
        summaryEn: 'Deterministic OSI network diagnostics and OS-independent hardware verification.',
        lessons: ['systematic-network-and-hardware-triage']
      }
    ]
  }
}
