import { createLesson } from './curriculumSchema.js'
import { EXCEL_MASTERY_PATCH } from './modulesExcel.js'
import { LITERACY_EXPANDED_PATCHES } from './modulesLiteracyExpanded.js'

export const LITERACY_MASTERY = {
  'computer-literacy-basics': {
    en: {
      title: 'Computer Literacy',
      chichewaTitle: 'Computer Literacy: Hardware, Keyboard Fluency & Productive Setup',
      tagline: 'Master modern workstation ergonomics, keyboard speed shortcuts, USB-C/Thunderbolt standards, and peripheral workflows.',
      description: 'Complete digital fluency from zero to confident workplace mastery: DisplayPort/HDMI/USB-C PD standards, virtual desktops, clipboard history, Accessibility tools, and rapid keyboard navigation.',
      objectives: ['Navigate Windows/macOS/Linux without relying solely on a mouse.', 'Identify modern I/O standards (USB-C Power Delivery, HDMI, NVMe).', 'Configure multi-desktop workspaces and cloud backup habits.'],
      prerequisites: ['None — designed for complete beginners through office power users'],
      capstoneTitle: 'Automated Office Workstation Deployment Spec',
      capstoneScenario: 'Standardize a 5-PC office setup in Lilongwe with keyboard shortcuts, CAT timezone sync, and UPS protection.',
      capstoneRequirements: ['15+ power shortcuts', 'Surge & backup UPS protocol']
    },
    expertPillars: [
      {
        pillarNy: '1. Power-User Navigation, Hardware Standards & Office Readiness',
        pillarEn: '1. Power-User Navigation, Hardware Standards & Office Readiness',
        topicsNy: [
          'Keyboard-First Fluency: `Win+V` Clipboard History, `Win+Ctrl+Left/Right` Virtual Desktops, `Ctrl+Shift+T`',
          'USB-C Power Delivery (PD) vs DisplayPort Alt Mode, NVMe SSD vs HDD, ndi Surge/UPS Battery Protection'
        ],
        topicsEn: [
          'Keyboard-First Workflows: `Win+V` Clipboard History, Virtual Desktops, Split Snapping, Text Navigation (`Ctrl+Arrows`)',
          'Modern Hardware Standards: NVMe Gen4, USB-C PD Wattage, Wi-Fi 6/Ethernet & UPS Power Protection'
        ]
      }
    ],
    extraModules: LITERACY_EXPANDED_PATCHES['computer-literacy-basics'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'workstation-power-shortcuts-and-specs',
        title: 'Senior Fluency: Power Shortcuts, Virtual Desktops & Hardware Specs',
        titleEn: 'Senior Fluency: Power Shortcuts, Virtual Desktops & Hardware Specs',
        level: 'Professional',
        duration: '22 min',
        sandboxType: 'javascript',
        introduction: 'Munthu yemwe amagwira ntchito mwachangu mu ofesi kapena pa coding samasuntha mouse pafupipafupi—amagwiritsa ntchito `Win+V`, Virtual Desktops, ndi `Ctrl+Shift+T`, komanso amadziwa kusankha SSD + RAM zoyenera.',
        introEn: 'High-output professionals navigate twice as fast using keyboard-first workflows (`Win+V`, Virtual Desktops, `Ctrl+Arrow` word jumps) and understand RAM/NVMe hardware specs before buying.',
        objectives: ['Kugwiritsa ntchito Clipboard History ndi Virtual Desktops.', 'Kusankha RAM ndi NVMe SSD yoyenera ntchito za ofesi kapena dev.'],
        objectivesEn: ['Use clipboard history, virtual desktops, and word-jump shortcuts.', 'Evaluate laptop specs (CPU generations, 16GB RAM, NVMe SSD) wisely.'],
        prerequisites: ['Computer Basics'],
        explanationSections: [{ heading: 'Why 16GB RAM + NVMe SSD Beats "High GHz + HDD"', body: 'Laptop yokhala ndi Core i5 + 16GB RAM + NVMe SSD imathamanga 5x kuposa laptop yokhala ndi spinning HDD! Nthawi zonse yang’anani SSD ndi RAM musanagule kompyuta.', bodyEn: 'Storage bandwidth and RAM capacity dictate real-world responsiveness far more than marketing clock-speed numbers.' }],
        terminology: [{ term: 'NVMe SSD', english: 'Non-Volatile Memory Express SSD', chichewa: 'Disk yothamanga kwambiri yolumikizidwa ndi PCIe yomwe imatsegula Windows ndi Excel mu masekondi.' }],
        syntaxNotes: 'Win+V (Clipboard History) | Ctrl+Backspace (Delete Whole Word) | Win+Shift+S (Snip)',
        codeExample: `const specs = [
  { model: "Budget HDD", ramGb: 8, storage: "HDD", score: 42 },
  { model: "Pro DevSpec", ramGb: 16, storage: "NVMe", score: 94 }
];
console.log("Recommended Spec:", specs.filter(s => s.ramGb >= 16 && s.storage === "NVMe"));`,
        lineByLine: [{ line: 's.ramGb >= 16 && s.storage === "NVMe"', meaning: 'Mulingo wabwino wa ma developer ndi akatswiri a Excel/data.' }],
        expectedOutput: 'Recommended Spec: [{"model":"Pro DevSpec","ramGb":16,"storage":"NVMe","score":94}]',
        practicalDemo: { scenarioTitle: 'Essential Speed Shortcuts', steps: ['Yesani 5 shortcuts lero.'], code: `console.log(["Win+V: Clipboard", "Win+Shift+S: Screenshot", "Ctrl+Shift+T: Reopen Tab", "Alt+Tab: Switch App"]);` },
        commonMistakes: ['Kugula laptop ya 4GB RAM / HDD mu 2026 ndikudabwa chifukwa chomwe Chrome ikuima.'],
        troubleshooting: [{ symptom: 'Browser tabs crash constantly', cause: 'Low RAM + no swap headroom.', fix: 'Upgrade RAM to 16GB and keep only needed tabs.' }],
        exercises: [{ prompt: 'Onjezerani check ya `"batteryWh >= 50"` mu `specs`.', solution: `specs.map(s => ({ ...s, batteryOk: true }))` }],
        quiz: [{ question: 'Shortcut iti imatsegula mbiri ya zinthu zomwe mwakopera posachedwa (Clipboard History) pa Windows?', options: ['Ctrl+Z', 'Win+V', 'Alt+F4'], correctIndex: 1, explanation: '`Win+V` opens multi-item Clipboard History.' }],
        assessment: { title: 'Hardware Audit', prompt: 'Fotokozani chifukwa chomwe NVMe SSD imaposa HDD.', passingCriteria: ['IOPS & PCIe throughput speed'] },
        furtherReading: ['Microsoft Windows Keyboard Shortcuts'],
        references: [{ label: 'Microsoft Support', url: 'https://support.microsoft.com/', type: 'Technical Reference' }]
      })
    ]
  },

  'os-usage': {
    en: {
      title: 'Operating System Mastery',
      chichewaTitle: 'OS Power-User Mastery: PowerShell, Bash/WSL2, Services & Environment Paths',
      tagline: 'Command Windows, macOS & Linux cleanly: PATH variables, PowerShell/Bash CLI, Startup auditing, and WSL2.',
      description: 'Go far beyond clicking GUI settings: master Environment Variables (`PATH`), Task Scheduler/cron automation, Windows Registry & Event Viewer vs Linux `journalctl`, PowerShell & WSL2 Ubuntu.',
      objectives: ['Configure System/User `PATH` variables so developer tools resolve cleanly.', 'Use PowerShell/Bash CLI for bulk automation and process diagnostics.', 'Set up WSL2 (Windows Subsystem for Linux) cleanly for engineering work.'],
      prerequisites: ['Computer Literacy'],
      capstoneTitle: 'Power-User CLI & PATH Automation Playbook',
      capstoneScenario: 'Fix broken CLI PATH errors and audit slow startup services safely.',
      capstoneRequirements: ['PATH lookup logic', 'Process/service startup audit']
    },
    expertPillars: [
      {
        pillarNy: '1. OS Power-User Internals: CLI, PATH, Services & WSL2',
        pillarEn: '1. OS Power-User Internals: CLI, PATH, Services & WSL2',
        topicsNy: [
          'Environment Variables (`PATH`), `where` / `which`, ndi chifukwa chomwe `"command not found"` imachitika',
          'PowerShell (`Get-Process`, `winget`), Task Scheduler / Event Viewer, ndi WSL2 Linux Environment'
        ],
        topicsEn: [
          'System & User `PATH` Resolution, Environment Variables & Shell Profiles',
          'Windows Terminal, `winget`, PowerShell Objects, Event Viewer & WSL2 Ubuntu Workflows'
        ]
      }
    ],
    extraModules: LITERACY_EXPANDED_PATCHES['os-usage'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'os-cli-path-and-wsl2',
        title: 'Senior Power User: `PATH`, PowerShell/Bash CLI & WSL2 Setup',
        titleEn: 'Senior Power User: `PATH`, PowerShell/Bash CLI & WSL2 Setup',
        level: 'Professional',
        duration: '28 min',
        sandboxType: 'javascript',
        introduction: 'Munayamba mwawaika Python kapena Node.js ndikuwona `"command not found"`? Zimatheka chifukwa cha `PATH`! Power user amadziwa `PATH`, PowerShell, ndi WSL2.',
        introEn: 'Senior OS fluency means mastering `PATH` resolution, package managers (`winget`, `apt`, `brew`), Event Viewer/logs, and running native Linux via WSL2.',
        objectives: ['Kumvetsa mmene OS imafufuzira commands mkati mwa `PATH`.'],
        objectivesEn: ['Resolve missing CLI tools by auditing `PATH` directories cleanly.'],
        prerequisites: ['Task Manager & OS Accounts'],
        explanationSections: [{ heading: 'How the Shell Resolves Commands Using `PATH`', body: 'Mukalemba `python` mu terminal, OS imayang’ana directory iliyonse mu `PATH` kuchoka kumanzere kupita kumanja. Ngati directory ya Python silimo, ikunenani kuti `not recognized`.', bodyEn: 'Your shell scans `PATH` directories left-to-right; first matching executable wins (`which` on macOS/Linux, `where` on Windows).' }],
        terminology: [{ term: 'PATH', english: 'Executable Search Path', chichewa: 'Mndandanda wa ma folders omwe terminal imafufuzamo programs mukalemba command.' }],
        syntaxNotes: 'which node (Linux/macOS) | where.exe node (Windows) | wsl --install',
        codeExample: `const pathDirs = ["/usr/local/bin", "/usr/bin", "/home/user/.local/bin"];
const binaries = { "/usr/bin": ["git", "python3"], "/home/user/.local/bin": ["node"] };

function which(cmd) {
  for (const dir of pathDirs) {
    if ((binaries[dir] || []).includes(cmd)) return dir + "/" + cmd;
  }
  return cmd + ": command not found";
}
console.log(which("python3"));
console.log(which("docker"));`,
        lineByLine: [{ line: 'for (const dir of pathDirs)', meaning: 'OS imayang’ana folder iliyonse motsatizana mpaka ipeze executable.' }],
        expectedOutput: '/usr/bin/python3\ndocker: command not found',
        practicalDemo: { scenarioTitle: 'High Startup Impact Audit', steps: ['Pewani kuchedwa boot time.'], code: `const startupApps = [{ name: "Discord", impact: "High" }, { name: "AudioDriver", impact: "Required" }];\nconsole.log("Safe to disable on boot:", startupApps.filter(a => a.impact === "High"));` },
        commonMistakes: ['Kuyika program ku `PATH` kenako kuyesa mu terminal yakale popanda kuyitsekula yatsopano.'],
        troubleshooting: [{ symptom: 'Two versions of Node/Python conflict', cause: 'Old installation appears earlier in PATH.', fix: 'Reorder PATH or use nvm/pyenv.' }],
        exercises: [{ prompt: 'Onjezerani `"docker"` ku `"/usr/local/bin"` ndikuyesa `which("docker")`.', solution: `binaries["/usr/local/bin"] = ["docker"]; console.log(which("docker"));` }],
        quiz: [{ question: 'Mukawona `"python is not recognized as an internal or external command"`, vuto nthawi zambiri limakhala chiyani?', options: ['Monitor yafa', 'Folder ya executable sili mu `PATH` environment variable', 'Keyboard yasweka'], correctIndex: 1, explanation: 'Adding the binary folder to PATH and opening a fresh terminal fixes lookup.' }],
        assessment: { title: 'OS Triage', prompt: 'Fotokozani ntchito ya WSL2 kwa Windows developers.', passingCriteria: ['Real Linux kernel/ELF binaries alongside Windows GUI'] },
        furtherReading: ['Microsoft WSL2 & PowerShell Docs'],
        references: [{ label: 'Windows Subsystem for Linux', url: 'https://learn.microsoft.com/en-us/windows/wsl/', type: 'Technical Reference' }]
      })
    ]
  },

  'file-management': {
    en: {
      title: 'File Management',
      chichewaTitle: 'File Management Mastery: 3-2-1 Backups, Checksums, `rsync` & Naming',
      tagline: 'Design unbreakable folder taxonomy, verify integrity with SHA-256 checksums, and apply the 3-2-1 backup rule.',
      description: 'Enterprise document organization: ISO-8601 naming (`2026-12-01_Client_v02`), 3-2-1-1-0 Backup strategy, SHA-256 checksum verification, Symlinks vs Hard links, and deduplication.',
      objectives: ['Implement ISO-8601 chronological file naming.', 'Apply the 3-2-1 backup rule with periodic restore testing.', 'Verify archive integrity via SHA-256 hashes.'],
      prerequisites: ['Computer Literacy'],
      capstoneTitle: '3-2-1 Backup & Archive Naming Standard',
      capstoneScenario: 'Organize an accounting firm’s tax archives with ISO dates and automated sync.',
      capstoneRequirements: ['Zero "FINAL_v2_REALLYFINAL" naming', '3-2-1 offsite rule']
    },
    expertPillars: [
      {
        pillarNy: '1. 3-2-1 Backups, ISO-8601 Naming & Archive Integrity',
        pillarEn: '1. 3-2-1 Backups, ISO-8601 Naming & Archive Integrity',
        topicsNy: [
          '3-2-1 Backup Rule: 3 copies, 2 media types (SSD + Cloud/NAS), 1 offsite, + periodic restore check',
          'ISO-8601 `YYYY-MM-DD` naming, SHA-256 integrity checks, ndi `rsync` / `robocopy /MIR`'
        ],
        topicsEn: [
          '3-2-1-1-0 Backup Strategy (3 Copies, 2 Media, 1 Offsite, 1 Immutable, 0 Restore Errors)',
          'ISO-8601 Chronological Taxonomy, SHA-256 Checksums, and `rsync` / `robocopy` Mirroring'
        ]
      }
    ],
    extraModules: LITERACY_EXPANDED_PATCHES['file-management'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'backup-321-and-iso-taxonomy',
        title: 'Senior File Ops: 3-2-1 Backup Architecture, SHA-256 & ISO Naming',
        titleEn: 'Senior File Ops: 3-2-1 Backup Architecture, SHA-256 & ISO Naming',
        level: 'Professional',
        duration: '22 min',
        sandboxType: 'javascript',
        introduction: 'Kulemba `Report_FINAL_v3_NEW.docx` kumayambitsa chisokonezo! Akatswiri amagwiritsa ntchito `YYYY-MM-DD` ISO naming ndi lamulo la 3-2-1 Backup.',
        introEn: 'Eliminate lost files forever with ISO-8601 chronological naming, `rsync`/`robocopy` incremental mirroring, and the 3-2-1 backup standard.',
        objectives: ['Kukonza ISO-8601 sorting friendly filenames.', 'Kuona ngati backup ikukwaniritsa 3-2-1 rule.'],
        objectivesEn: ['Enforce ISO-8601 sortable naming.', 'Verify 3-2-1 offsite redundancy compliance.'],
        prerequisites: ['Folders, Extensions & ZIP'],
        explanationSections: [{ heading: 'Why `YYYY-MM-DD` Always Sorts Chronologically', body: '`2026-02-14_Invoice.pdf` ndi `2026-11-01_Invoice.pdf` zimasanjidwa bwino mwa nthawi mu folder iliyonse popanda kusakanikirana.', bodyEn: 'Year-first ISO-8601 prefixes sort chronologically alphabetically across Windows, macOS, Linux, and cloud drives.' }],
        terminology: [{ term: '3-2-1 Rule', english: '3 Copies, 2 Media, 1 Offsite', chichewa: 'Ma copies 3, pa zipangizo 2 zosiyana, 1 kunja kwa ofesi (cloud).' }],
        syntaxNotes: 'YYYY-MM-DD_Project_Doc_v01.pdf | robocopy C:\\Data D:\\Backup /MIR',
        codeExample: `const files = [
  "2026-11-04_Lilongwe_Audit_v02.pdf",
  "2026-01-19_Lilongwe_Audit_v01.pdf",
  "2026-06-30_Tax_Summary_v01.xlsx"
];
console.log("Alphabetical = Chronological:", [...files].sort());`,
        lineByLine: [{ line: '[...files].sort()', meaning: 'YYYY-MM-DD imatsimikizira kuti Alphabetical sort ndi Chronological sort.' }],
        expectedOutput: 'Alphabetical = Chronological: ["2026-01-19...","2026-06-30...","2026-11-04..."]',
        practicalDemo: { scenarioTitle: '3-2-1 Audit Check', steps: ['Onani ngati backup ili ndi offsite copy.'], code: `const copies = [{ loc: "Laptop SSD", offsite: false }, { loc: "External HDD", offsite: false }, { loc: "Cloud S3", offsite: true }];\nconsole.log("3-2-1 Valid?", copies.length >= 3 && copies.some(c => c.offsite));` },
        commonMistakes: ['Kuganiza kuti "Sync" (OneDrive/Dropbox) yokha ndi immutable backup—ransomware ikavuta pa PC, ikufufutanso pa cloud!'],
        troubleshooting: [{ symptom: '248-character path too long error on Windows', cause: 'Deeply nested folders with long names.', fix: 'Keep shallow hierarchy + short kebab-case slugs.' }],
        exercises: [{ prompt: 'Sinthani `"Final Report March 2026.docx"` kukhala ISO-8601 format.', solution: `"2026-03-01_Report_v01.docx"` }],
        quiz: [{ question: 'Mu lamulo la 3-2-1 Backup, nambala 1 imaimira chiyani?', options: ['Password imodzi', 'Copy imodzi isungidwe Offsite (kutali ndi ofesi monga Cloud)', 'USB imodzi yokha'], correctIndex: 1, explanation: 'Offsite storage protects data against fire, theft, or local ransomware.' }],
        assessment: { title: 'Archive Standard', prompt: 'Fotokozani kusiyana kwa Cloud Sync ndi Immutable Backup.', passingCriteria: ['Versioned/snapshot recovery vs instantaneous deletion sync'] },
        furtherReading: ['CISA 3-2-1 Backup Guidelines'],
        references: [{ label: 'Microsoft Robocopy Docs', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/robocopy', type: 'Technical Reference' }]
      })
    ]
  },

  'microsoft-word': {
    en: {
      title: 'Microsoft Word',
      chichewaTitle: 'Microsoft Word Expert: Semantic Styles, Cross-References, XML & Mail Merge',
      tagline: 'Produce book-grade tenders and dissertations cleanly: Heading Styles, Section Breaks, Track Changes, and Mail Merge.',
      description: 'Expert Microsoft Word engineering: Semantic Style hierarchies (never manual bold font hacks), Section Breaks (`Next Page` independent headers/landscape pages), Automated Table of Contents/Cross-References, Track Changes, and Mail Merge.',
      objectives: ['Eliminate manual spacing (`Enter x10`) using Page/Section Breaks and Paragraph Spacing.', 'Automate Table of Contents, Table of Figures, and Dynamic Cross-References.', 'Generate 500 personalized offer letters in seconds via Mail Merge.'],
      prerequisites: ['Computer Literacy'],
      capstoneTitle: 'Automated Corporate Proposal & Tender Template (.dotx)',
      capstoneScenario: 'Build a mixed portrait/landscape report with separate Roman/Arabic page numbering and automated TOC.',
      capstoneRequirements: ['Strict Style rules', 'Independent Section Break headers']
    },
    expertPillars: [
      {
        pillarNy: '1. Semantic Styles, Section Breaks & Enterprise Automation',
        pillarEn: '1. Semantic Styles, Section Breaks & Enterprise Automation',
        topicsNy: [
          'Semantic Heading Styles (`Heading 1–3`) + Dynamic Cross-References & Automated TOC',
          'Section Breaks (`Next Page` unlink header/footer) posintha Portrait <-> Landscape pakati pa chikalata',
          'OOXML `.docx` ZIP structure, Mail Merge (`IF` rules), ndi Strict Track Changes'
        ],
        topicsEn: [
          'Semantic Style Architecture (`Heading 1–3`), Auto-Updated TOC & Cross-References',
          'Section Breaks (`Next Page`, Unlink from Previous) for Mixed Portrait/Landscape Layouts & Numbering',
          'Mail Merge Conditionals, Custom `.dotx` Templates & Document Inspector Metadata Scrubbing'
        ]
      }
    ],
    extraModules: LITERACY_EXPANDED_PATCHES['microsoft-word'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'word-section-breaks-styles-and-automation',
        title: 'Senior Document Engineering: Styles, Section Breaks & Mail Merge Logic',
        titleEn: 'Senior Document Engineering: Styles, Section Breaks & Mail Merge Logic',
        level: 'Professional',
        duration: '24 min',
        sandboxType: 'javascript',
        introduction: 'Wolemba chikalata wa m’ma ofesi aluso samakanikiza `Enter` kakhumi kupita pa page yatsopano! Amagwiritsa ntchito Semantic Styles, Section Breaks, ndi Mail Merge.',
        introEn: 'Expert Word authors never abuse repeated Enter keys or manual bold text. They use Semantic Styles, unlinked Section Breaks, Cross-References, and Mail Merge.',
        objectives: ['Kugwiritsa ntchito Section Breaks osasintha headers za magawo ena.', 'Kumvetsa conditional Mail Merge rules.'],
        objectivesEn: ['Isolate page orientation/numbering with unlinked Section Breaks.', 'Automate batch mail merge personalization.'],
        prerequisites: ['Word Formatting & TOC'],
        explanationSections: [{ heading: 'Page Break vs Section Break (Next Page)', body: 'Page Break (`Ctrl+Enter`) imangosuntha page koma header/orientation zimakhala zofanana. Section Break (Next Page) imakulolani kusintha landscape kapena numbering (`i, ii, iii` -> `1, 2, 3`) mukango chotsa "Link to Previous".', bodyEn: 'Only a Section Break + disabling "Link to Previous" allows independent margins, landscape orientation, or restarting page numbers mid-document.' }],
        terminology: [{ term: 'Section Break', english: 'Isolated Layout Section', chichewa: 'Mzere wolekanitsa chikalata kuti section imodzi ikhale Portrait ndi ina Landscape.' }],
        syntaxNotes: 'Ctrl+Enter (Page Break) | Layout -> Breaks -> Section Break (Next Page) | Unlink "Link to Previous"',
        codeExample: `const recipients = [
  { name: "Chisomo", score: 88 },
  { name: "Kondwani", score: 62 }
];
const letters = recipients.map(r =>
  "Dear " + r.name + ", Status: " + (r.score >= 75 ? "Distinction Award" : "Standard Pass")
);
console.log("Mail Merge Preview:", letters);`,
        lineByLine: [{ line: 'r.score >= 75 ? ... : ...', meaning: 'Zofanana ndi `{ IF { MERGEFIELD Score } >= 75 "Distinction" "Pass" }` mu Word Mail Merge.' }],
        expectedOutput: 'Mail Merge Preview: ["Dear Chisomo, Status: Distinction Award","Dear Kondwani, Status: Standard Pass"]',
        practicalDemo: { scenarioTitle: 'Metadata Scrubbing Check', steps: ['Nthawi zonse yeretsani Author/Comments musanatumize tender (`Inspect Document`).'], code: `console.log("Pre-send Audit: Update TOC (F9) -> Inspect Hidden Comments -> Export PDF/A");` },
        commonMistakes: ['Kuyesa kukanikiza `Enter` 15 pamene table ikuyamba pansi pa page (ikubweretsa blank pages zikasinthidwa).'],
        troubleshooting: [{ symptom: 'Changing Page 5 header also overwrote Page 1', cause: '"Link to Previous" in Header & Footer ribbon was still active.', fix: 'Click Header -> disable "Link to Previous".' }],
        exercises: [{ prompt: 'Onjezerani recipient wachitatu mu `recipients` array.', solution: `recipients.push({ name: "Thandiwe", score: 94 });` }],
        quiz: [{ question: 'Chida chanji chomwe chimakulolani kupanga page imodzi kukhala Landscape pakati pa Portrait document?', options: ['Spacebar x50', 'Section Break (Next Page) + Orientation Landscape', 'Bold font'], correctIndex: 1, explanation: 'Section Breaks isolate orientation, margins, and numbering per section.' }],
        assessment: { title: 'Dissertation Setup', prompt: 'Fotokozani momwe mungayikire Roman numerals pa Preface ndi Arabic numbers kuyambira Chapter 1.', passingCriteria: ['Next Page Section Break + Unlink + Format Page Numbers'] },
        furtherReading: ['Microsoft Word Styles & Section Breaks'],
        references: [{ label: 'Microsoft Word Support', url: 'https://support.microsoft.com/en-us/word', type: 'Technical Reference' }]
      })
    ]
  },

  'microsoft-excel': EXCEL_MASTERY_PATCH,

  'microsoft-powerpoint': {
    en: {
      title: 'Microsoft PowerPoint',
      chichewaTitle: 'PowerPoint Executive Mastery: Slide Masters, Data Storytelling & Morph',
      tagline: 'Design boardroom-grade presentations: Slide Master layouts, Morph transitions, Action Titles & clean charts.',
      description: 'Executive deck design: Slide Master theme inheritance, Pyramid Principle Action Titles, Morph fluid animations, clean chart de-cluttering, and high-DPI media compression.',
      objectives: ['Design reusable Slide Masters with consistent grids and color tokens.', 'Write scannable Action Titles instead of passive labels.', 'Create smooth Morph storytelling without distracting bouncing animations.'],
      prerequisites: ['Computer Literacy'],
      capstoneTitle: 'Investor & Boardroom Strategy Deck Spec',
      capstoneScenario: 'Transform a 10-paragraph text dump into a visual 6-slide executive narrative.',
      capstoneRequirements: ['Action Titles on every slide', 'Master Layout inheritance']
    },
    expertPillars: [
      {
        pillarNy: '1. Slide Master Architecture, Action Titles & Morph Storytelling',
        pillarEn: '1. Slide Master Architecture, Action Titles & Morph Storytelling',
        topicsNy: [
          'Action Titles ("Malonda a Ku Lilongwe Anakwera ndi 34% Chifukwa cha Mobile Pay") m’malo mwa "Sales Chart"',
          'Slide Master Theme Colors/Fonts, Alignment Guides, Morph Transition & File Compression'
        ],
        topicsEn: [
          'Minto Pyramid Principle Action Titles (Insight First, Not Generic Nouns)',
          'Slide Master Layout Engineering, Visual Grid Alignment, Morph Transitions & Media Compression'
        ]
      }
    ],
    extraModules: LITERACY_EXPANDED_PATCHES['microsoft-powerpoint'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'powerpoint-executive-storytelling-and-masters',
        title: 'Senior Deck Design: Slide Masters, Action Titles & Visual Clarity',
        titleEn: 'Senior Deck Design: Slide Masters, Action Titles & Visual Clarity',
        level: 'Professional',
        duration: '22 min',
        sandboxType: 'javascript',
        introduction: 'Ma slides odzaza zolemba amaŵerengedwa ndi anthu okha popanda kumvetsera wokamba! Akatswiri amagwiritsa ntchito Slide Master grids, Action Titles, ndi Morph.',
        introEn: 'Boardroom presentations persuade with crisp Action Titles, de-cluttered visual hierarchy, reusable Slide Master layouts, and subtle Morph continuity.',
        objectives: ['Kusintha weak slide titles kukhala insight-driven Action Titles.'],
        objectivesEn: ['Rewrite generic slide headers into crisp executive Action Titles.'],
        prerequisites: ['Slide Master & Presenter View'],
        explanationSections: [{ heading: 'The 1-Insight-Per-Slide Rule', body: 'Munthu akangowerenga headlines za slides zanu 10 zokha, ayenera kumvetsa nkhani yonse! Zimenezi zimatheka pokhapokha mutu uliwonse uli ndi takeaway yeniyeni.', bodyEn: 'If someone reads only your slide titles in order, they should grasp your complete recommendation before examining a single chart.' }],
        terminology: [{ term: 'Action Title', english: 'Insight-Driven Slide Headline', chichewa: 'Mutu wa slide womwe umanena chiganizo chachikulu cha zotsatira m’malo mongonena "Results".' }],
        syntaxNotes: 'View -> Slide Master | Transitions -> Morph | File -> Compress Pictures (150 ppi)',
        codeExample: `const slides = [
  { weak: "Q3 Revenue", action: "Q3 Revenue Grew 34% After Launching Mobile Money Checkout" },
  { weak: "Server Costs", action: "Switching to Caching Cuts Cloud Hosting Costs by MWK 420k/mo" }
];
console.log("Executive Action Titles:", slides.map(s => s.action));`,
        lineByLine: [{ line: 's.action', meaning: 'Mutu umauza owerenga takeaway nthawi yomweyo.' }],
        expectedOutput: 'Executive Action Titles: ["Q3 Revenue Grew 34%...","Switching to Caching..."]',
        practicalDemo: { scenarioTitle: 'Presenter Keyboard Controls', steps: ['Gwiritsani ntchito `B` (Black screen) kapena `W` (White screen) pamene mukukambirana ndi omvera.'], code: `console.log({ F5: "Start", B: "Black Screen Focus", CtrlP: "Laser/Pen", Esc: "Exit" });` },
        commonMistakes: ['Kuyika paragraph yolembedwa mu 12pt font pa slide ndi kuyiwerenga mawu pa mawu.'],
        troubleshooting: [{ symptom: '240MB .pptx file bounces from email', cause: 'Uncompressed 4K photos inside slides.', fix: 'Click Picture Format -> Compress Pictures (Web/150 ppi).' }],
        exercises: [{ prompt: 'Sinthani `"Customer Complaints"` kukhala Action Title yomveka.', solution: `"Support Tickets Dropped 48% Following New Chichewa Help Guides"` }],
        quiz: [{ question: 'Chifukwa chiyani tikuyenera kusintha zinthu pa Slide Master m’malo mwa slide iliyonse payekha?', options: ['Imaonjezera file size', 'Imathandiza kusintha font, logo, ndi colors pamalo amodzi pa ma slides onse', 'Imachotsa ma charts'], correctIndex: 1, explanation: 'Slide Master enforces consistent branding and saves hours on global edits.' }],
        assessment: { title: 'Deck Critique', prompt: 'Fotokozani kusiyana kwa "Q4 Sales" ndi Action Title yeniyeni.', passingCriteria: ['Quantified insight/conclusion in headline'] },
        furtherReading: ['Microsoft PowerPoint Master Layouts'],
        references: [{ label: 'Microsoft PowerPoint Docs', url: 'https://support.microsoft.com/en-us/powerpoint', type: 'Technical Reference' }]
      })
    ]
  },

  'internet-email': {
    en: {
      title: 'Internet & Email',
      chichewaTitle: 'Email & Cloud Ops Mastery: SPF/DKIM/DMARC, Search Operators & Forms',
      tagline: 'Verify domain trust (SPF/DKIM/DMARC), master precision search operators, and automate clean cloud workflows.',
      description: 'Beyond sending emails: Google/Bing Boolean search operators (`site:`, `filetype:`, exact phrase), Inbox Zero filtering, and email authentication standards (SPF, DKIM, DMARC) that stop spoofing.',
      objectives: ['Search faster using `site:`, `filetype:`, and exact operators.', 'Explain why SPF, DKIM, and DMARC keep business email out of Spam folders.'],
      prerequisites: ['Computer Literacy'],
      capstoneTitle: 'Domain Email Deliverability & Search Playbook',
      capstoneScenario: 'Diagnose why company invoices land in Spam and fix SPF/DKIM/DMARC alignment.',
      capstoneRequirements: ['SPF/DKIM/DMARC checks', 'Precision search syntax']
    },
    expertPillars: [
      {
        pillarNy: '1. Email Authentication (SPF/DKIM/DMARC) & Search Precision',
        pillarEn: '1. Email Authentication (SPF/DKIM/DMARC) & Search Precision',
        topicsNy: [
          'Chifukwa chomwe emails za bizinesi zimalowa mu Spam: SPF, DKIM Cryptographic Signatures & DMARC Policy',
          'Precision Search Operators (`site:gov.mw filetype:pdf`, `"exact match"`, `-exclude`) & Inbox Filters'
        ],
        topicsEn: [
          'Email Deliverability & Anti-Spoofing: SPF (Authorized IPs), DKIM (RSA Signatures), DMARC (`p=reject`)',
          'Advanced Information Retrieval (`site:`, `filetype:`, Boolean operators) & Inbox Zero Automation'
        ]
      }
    ],
    extraModules: LITERACY_EXPANDED_PATCHES['internet-email'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'email-spf-dkim-dmarc-and-search-ops',
        title: 'Senior Communication Ops: SPF/DKIM/DMARC & Search Operators',
        titleEn: 'Senior Communication Ops: SPF/DKIM/DMARC & Search Operators',
        level: 'Professional',
        duration: '22 min',
        sandboxType: 'javascript',
        introduction: 'Chifukwa chiyani ma emails a kampani yatsopano nthawi zina amapita ku Spam? Chifukwa cha SPF, DKIM, ndi DMARC! Komanso phunzirani kufufuza pa Google ngati wofufuza wa akatswiri.',
        introEn: 'Businesses lose invoices daily to spam filters when SPF, DKIM, and DMARC records are misconfigured. Master email authentication alongside precision search operators.',
        objectives: ['Kumvetsa SPF vs DKIM vs DMARC.', 'Kugwiritsa ntchito `site:` ndi `filetype:` kupeza zikalata zenizeni msanga.'],
        objectivesEn: ['Verify SPF, DKIM, and DMARC alignment.', 'Query exact PDFs and official domains using advanced search operators.'],
        prerequisites: ['Professional Email Etiquette'],
        explanationSections: [{ heading: 'How SPF, DKIM & DMARC Work Together', body: '**SPF** imanena ma servers omwe ali ndi ufulu wotumiza email m’dzina la domain yanu. **DKIM** imayika cryptographic signature. **DMARC** imauza Gmail zoti ichite ngati zonse ziwiri zalephera (`p=quarantine` kapena `p=reject`).', bodyEn: 'SPF authorizes sender IPs via DNS TXT; DKIM signs headers/body cryptographically; DMARC enforces domain alignment and instructs receivers to quarantine or reject forgeries.' }],
        terminology: [{ term: 'DMARC', english: 'Domain-based Message Authentication', chichewa: 'Lamulo la DNS lomwe limaletsa anthu acinyengo kugwiritsa ntchito domain yanu kutumiza spam.' }],
        syntaxNotes: 'site:developer.mozilla.org "Discriminated" | v=DMARC1; p=reject; rua=mailto:dmarc@domain.mw',
        codeExample: `function evaluateEmailAuth({ spfPass, dkimPass, aligned }) {
  if (spfPass && dkimPass && aligned) return "INBOX_TRUSTED (DMARC Pass)";
  return "SPAM_OR_REJECTED (Missing SPF/DKIM Alignment)";
}
console.log("Valid Invoice Mail:", evaluateEmailAuth({ spfPass: true, dkimPass: true, aligned: true }));
console.log("Spoofed Phishing Mail:", evaluateEmailAuth({ spfPass: false, dkimPass: false, aligned: false }));`,
        lineByLine: [{ line: 'spfPass && dkimPass && aligned', meaning: 'DMARC imafuna kuti From: domain igwirizane ndi SPF kapena DKIM domain.' }],
        expectedOutput: 'Valid Invoice Mail: INBOX_TRUSTED (DMARC Pass)\nSpoofed Phishing Mail: SPAM_OR_REJECTED...',
        practicalDemo: { scenarioTitle: 'Smart Search Query Builder', steps: ['Pezani PDF ya MRA tax rules pa `mra.mw` yokha.'], code: `console.log("Search:", 'site:mra.mw filetype:pdf "Pay As You Earn"');` },
        commonMistakes: ['Kugwiritsa ntchito `Reply All` pa announcement ya anthu 200 kapena kutumiza ma email addresses onse mu `To:` m’malo mwa `BCC:`.'],
        troubleshooting: [{ symptom: 'Company invoices keep landing in customer Spam', cause: 'Missing DKIM TXT record or failing SPF `include:`.', fix: 'Add provider DKIM CNAME/TXT and verify `v=spf1` includes.' }],
        exercises: [{ prompt: 'Lembani Google search query yopeza CSV/PDF za TypeScript docs kuchokera ku `typescriptlang.org`.', solution: `'site:typescriptlang.org "Narrowing"'` }],
        quiz: [{ question: 'Mukatumiza email kwa makasitomala 50 omwe sadziwana, muyenera kuyika ma email awo mu field iti kuti pasakhale privacy leak?', options: ['To:', 'CC:', 'BCC: (Blind Carbon Copy)'], correctIndex: 2, explanation: 'BCC hides recipient email addresses from one another.' }],
        assessment: { title: 'Deliverability Audit', prompt: 'Fotokozani ntchito za SPF, DKIM, ndi DMARC.', passingCriteria: ['IP allowlist, crypto signature, alignment policy'] },
        furtherReading: ['Google Workspace Email Sender Guidelines'],
        references: [{ label: 'Cloudflare: What is DMARC', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP', type: 'Technical Reference' }]
      })
    ]
  },

  'digital-safety': {
    en: {
      title: 'Digital Safety',
      chichewaTitle: 'Personal & Team OpSec: Passkeys (WebAuthn), Password Entropy & Incident Response',
      tagline: 'Upgrade from SMS 2FA to phishing-resistant Passkeys, Password Managers, DNS filtering & Breach Response.',
      description: 'Expert operational security for individuals and teams: Password Entropy vs Password Managers, SIM-swap risk of SMS 2FA vs TOTP Authenticator & FIDO2 Passkeys, Phishing URL anatomy (homoglyphs/subdomains), and Compromised Account Playbook.',
      objectives: ['Explain why subdomain spoofing (`airtel.mw.evil.com`) tricks users.', 'Adopt FIDO2 Passkeys / Authenticator apps over vulnerable SMS OTPs.', 'Execute rapid containment when an account or device is compromised.'],
      prerequisites: ['Computer Literacy'],
      capstoneTitle: 'Team Security Hygiene & Compromised Account Playbook',
      capstoneScenario: 'Secure a 10-person team with Passkeys, isolated browser profiles, and breach containment steps.',
      capstoneRequirements: ['Phishing domain parser check', 'FIDO2 / Passkey migration']
    },
    expertPillars: [
      {
        pillarNy: '1. Phishing-Resistant MFA (Passkeys/FIDO2), Entropy & Breach Triage',
        pillarEn: '1. Phishing-Resistant MFA (Passkeys/FIDO2), Entropy & Breach Triage',
        topicsNy: [
          'Why SMS OTP imathyoka (SIM Swapping) vs TOTP Authenticator vs FIDO2 Passkeys (phishing-resistant!)',
          'URL Spoofing (`https://standardbank-mw.verify-login.xyz`), Password Managers, ndi Recovery Codes'
        ],
        topicsEn: [
          'MFA Strength Ladder: SMS OTP (SIM-Swap Risk) -> TOTP App -> Hardware Keys & FIDO2 Passkeys',
          'URL Subdomain & Homoglyph Deception, Password Entropy & Breach Containment Playbook'
        ]
      }
    ],
    extraModules: LITERACY_EXPANDED_PATCHES['digital-safety'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'passkeys-url-forensics-and-opsec',
        title: 'Senior OpSec: FIDO2 Passkeys, URL Phishing Forensics & Incident Response',
        titleEn: 'Senior OpSec: FIDO2 Passkeys, URL Phishing Forensics & Incident Response',
        level: 'Professional',
        duration: '24 min',
        sandboxType: 'javascript',
        introduction: 'SMS 2FA ikhoza kubedwa kudzera mu SIM-swap! Phunzirani chifukwa chomwe FIDO2 Passkeys ndi Authenticator Apps zili zotetezeka komanso momwe mungawerengere phishing URL nthawi yomweyo.',
        introEn: 'SMS 2FA falls to SIM swapping and real-time phishing proxies. Upgrade to phishing-resistant FIDO2 Passkeys and train your eyes to parse registrable domains instantly.',
        objectives: ['Kuzindikira real registrable domain pakati pa ma subdomains a phishing.', 'Kumvetsa chifukwa chomwe Passkeys sizimatumiza secret ku fake domain.'],
        objectivesEn: ['Spot deceptive subdomains in phishing URLs automatically.', 'Understand why FIDO2 Passkeys block credential-harvesting sites.'],
        prerequisites: ['Passwords, 2FA & Phishing Basics'],
        explanationSections: [{ heading: 'Read URLs Right-to-Left Before the First Single `/`', body: 'Mu `https://airtel.mw.account-verify.top/login`, domain yeniyeni si `airtel.mw`—ndi `account-verify.top`! Nthawi zonse yang’anani gawo la kumapeto asanafike `/` yoyamba.', bodyEn: 'Everything to the left of the main domain is merely a subdomain controlled by the attacker. Always inspect the registrable domain immediately preceding the first path slash `/`.' }],
        terminology: [{ term: 'FIDO2 Passkey', english: 'Origin-Bound Cryptographic Auth', chichewa: 'Njira yolowera yokhala ndi public/private keys yomwe imakana kugwira ntchito pa fake phishing website.' }],
        syntaxNotes: 'new URL(link).hostname -> inspect last 2 labels before /',
        codeExample: `function inspectUrlSafety(rawUrl) {
  const host = new URL(rawUrl).hostname;
  const trusted = host === "softkhlome.vercel.app" || host.endsWith(".gov.mw");
  return { host, trusted, warning: trusted ? "OK" : "VERIFY_DOMAIN_BEFORE_LOGIN" };
}
console.log("Real site:", inspectUrlSafety("https://softkhlome.vercel.app/learn"));
console.log("Phish trap:", inspectUrlSafety("https://softkhlome.vercel.app.login-help.xyz/auth"));`,
        lineByLine: [{ line: 'new URL(rawUrl).hostname', meaning: 'Imatulutsa domain yeniyeni yomwe browser ikulumikizana nayo.' }],
        expectedOutput: 'Real site: {"host":"softkhlome.vercel.app","trusted":true,"warning":"OK"}\nPhish trap: {"host":"softkhlome.vercel.app.login-help.xyz","trusted":false,...}',
        practicalDemo: { scenarioTitle: 'Password Entropy Check', steps: ['Onani mphamvu ya random 4-word passphrase.'], code: `console.log("Random 4-word diceware entropy: ~51 bits vs 'Password123': ~18 bits (cracked in <1s)");` },
        commonMistakes: ['Kugwiritsa ntchito password imodzi pa email, bank, ndi social media (Credential Stuffing disaster).'],
        troubleshooting: [{ symptom: 'Suspicious login email received', cause: 'Credential leak or phishing click.', fix: '1) Rotate password in Manager, 2) Revoke active sessions, 3) Enable Authenticator/Passkey.' }],
        exercises: [{ prompt: 'Yesani `inspectUrlSafety("https://pay.mra.gov.mw/portal")`.', solution: `console.log(inspectUrlSafety("https://pay.mra.gov.mw/portal"));` }],
        quiz: [{ question: 'Chifukwa chiyani FIDO2 Passkey ndi yabwino kuposa SMS 2FA?', options: ['Siifuna internet', 'Ili origin-bound (imakana kusaina pa phishing fake domain) ndipo siigwa ku SIM swap', 'Ndi yachifupi'], correctIndex: 1, explanation: 'WebAuthn binds cryptographic signatures directly to the browser origin.' }],
        assessment: { title: 'Breach Playbook', prompt: 'Lembani masitepe 4 akuluakulu munthu akaganiza kuti account yake yalowedwa.', passingCriteria: ['Revoke sessions, rotate unique password, enable MFA, inspect forwarding rules'] },
        furtherReading: ['CISA Phishing-Resistant MFA'],
        references: [{ label: 'MDN WebAuthn / Passkeys', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API', type: 'Technical Reference' }]
      })
    ]
  },

  'basic-troubleshooting': {
    en: {
      title: 'Basic Troubleshooting',
      chichewaTitle: 'Systematic Diagnostics: Divide-and-Conquer, Network Triage & SMART Health',
      tagline: 'Diagnose any tech failure logically: Binary Isolation, OSI Bottom-Up Network checks, SMART disk & Thermal throttling.',
      description: 'Move from random guessing to senior engineering diagnostics: Divide-and-Conquer isolation, Network stack steps (Cable/Wi-Fi -> Gateway Ping -> DNS -> HTTPS), Thermal throttling vs RAM saturation, and SMART SSD checks.',
      objectives: ['Isolate faults systematically without changing 5 variables at once.', 'Separate Physical/Wi-Fi vs DHCP vs DNS vs Remote Server outages in 60 seconds.'],
      prerequisites: ['Computer Literacy'],
      capstoneTitle: 'Office IT First-Response Diagnostic Tree',
      capstoneScenario: 'Diagnose "No Internet", thermal slowdown, and printer spooler stalls cleanly.',
      capstoneRequirements: ['Layered network triage', 'Single-variable isolation test']
    },
    expertPillars: [
      {
        pillarNy: '1. Systematic Isolation, Layered Network Triage & Hardware Health',
        pillarEn: '1. Systematic Isolation, Layered Network Triage & Hardware Health',
        topicsNy: [
          'Rule #1: Change ONE variable at a time + Bottom-Up Network Triage (`ipconfig` -> `ping 1.1.1.1` -> `nslookup`)',
          'Thermal Throttling (100°C dust fan) vs RAM Swap Thrashing vs Dying SMART SSD'
        ],
        topicsEn: [
          'Single-Variable Binary Isolation & Network Triage (`Link/IP` -> `Gateway` -> `1.1.1.1` -> `DNS`)',
          'Hardware Faults: Thermal Throttling, Pagefile/Swap Thrashing, SMART Wear & Print Spooler Resets'
        ]
      }
    ],
    extraModules: LITERACY_EXPANDED_PATCHES['basic-troubleshooting'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'systematic-network-and-hardware-triage',
        title: 'Senior Diagnostics: Bottom-Up Network Triage & Hardware Health',
        titleEn: 'Senior Diagnostics: Bottom-Up Network Triage & Hardware Health',
        level: 'Professional',
        duration: '24 min',
        sandboxType: 'javascript',
        introduction: 'Munthu akangonena kuti "Internet yafa", katswiri amatsata ndondomeko ya 60 seconds (`Gateway -> 1.1.1.1 -> DNS`) kudziwa ngati vuto ndi Wi-Fi, ISP, kapena DNS yokha!',
        introEn: 'Never blindly reboot everything hoping the issue disappears. Senior technicians isolate faults systematically: Link -> Gateway -> Public IP (`1.1.1.1`) -> DNS (`nslookup`).',
        objectives: ['Kuzindikira vuto la DNS vs ISP outage mu 30 seconds.', 'Kusiyanitsa Thermal Throttling ndi Software Hang.'],
        objectivesEn: ['Distinguish local Wi-Fi, ISP routing, and DNS outages in 30 seconds.', 'Diagnose thermal throttling and failing drives early.'],
        prerequisites: ['Systematic Diagnosis & Network Fixes'],
        explanationSections: [{ heading: 'Ping Public IP vs Ping Domain Name', body: 'Ngati `ping 1.1.1.1` ikuyankha koma browser siyikutsegula websites, internet ilipo—vuto ndi **DNS**! Sinthani DNS kukhala `1.1.1.1` kapena `8.8.8.8`.', bodyEn: 'If pinging `1.1.1.1` succeeds while browsing fails, physical Wi-Fi and ISP routing are healthy—only DNS resolution is broken.' }],
        terminology: [{ term: 'DNS Outage', english: 'Name Resolution Failure', chichewa: 'Vuto pamene IP connectivity ilipo koma domain names sizingasinthidwe kukhala ma IP.' }],
        syntaxNotes: 'ping 192.168.1.1 (Gateway) -> ping 1.1.1.1 (ISP) -> nslookup google.com (DNS)',
        codeExample: `function diagnoseInternet({ wifiUp, pingGateway, pingPublicIp, resolveDns }) {
  if (!wifiUp) return "L1 Physical: Turn on Wi-Fi / check Ethernet cable.";
  if (!pingGateway) return "L2/3 Local: Renew DHCP / restart office router.";
  if (!pingPublicIp) return "ISP WAN Down: Check Airtel/TNM/Fiber modem uplink.";
  if (!resolveDns) return "DNS Failure: Switch DNS to 1.1.1.1 or 8.8.8.8!";
  return "Network Healthy — issue is likely specific target website.";
}
console.log(diagnoseInternet({ wifiUp: true, pingGateway: true, pingPublicIp: true, resolveDns: false }));`,
        lineByLine: [{ line: 'if (!resolveDns)', meaning: 'Public IP ikuyankha koma domain sinasinthidwe = DNS fix yokha.' }],
        expectedOutput: 'DNS Failure: Switch DNS to 1.1.1.1 or 8.8.8.8!',
        practicalDemo: { scenarioTitle: 'Thermal Throttling Alert', steps: ['Onani ngati CPU ikuchepetsa liwiro chifukwa cha kutentha.'], code: `const cpuTempC = 97;\nconsole.log("Thermal Throttling Risk?", cpuTempC >= 95 ? "YES: Clean fan & thermal paste!" : "Normal");` },
        commonMistakes: ['Kusintha ma settings asanu nthawi imodzi kenako osadziwa chomwe chinakonza kapena kuwononga vuto.'],
        troubleshooting: [{ symptom: 'Printer stuck on "Printing - Error" forever', cause: 'Print Spooler queue corrupted job.', fix: 'Restart `Print Spooler` service and clear `C:\\Windows\\System32\\spool\\PRINTERS`.' }],
        exercises: [{ prompt: 'Yesani `diagnoseInternet` pamene `pingPublicIp` ili `false`.', solution: `console.log(diagnoseInternet({ wifiUp: true, pingGateway: true, pingPublicIp: false, resolveDns: false }));` }],
        quiz: [{ question: 'Ngati `ping 1.1.1.1` ikugwira ntchito koma `google.com` ikulephera kutseguka, vuto nthawi zambiri ndi chiyani?', options: ['Monitor yasweka', 'DNS Resolution ikulephera', 'RAM yatha'], correctIndex: 1, explanation: 'Reachable raw IP + unreachable domain name points cleanly to DNS.' }],
        assessment: { title: 'Support Triage', prompt: 'Lembani 4 steps za Network Triage kuchokera pansi mpaka pamwamba.', passingCriteria: ['Link -> Gateway -> Public IP -> DNS'] },
        furtherReading: ['Microsoft Support Windows Troubleshooters'],
        references: [{ label: 'Microsoft Support', url: 'https://support.microsoft.com/', type: 'Technical Reference' }]
      })
    ]
  }
}
