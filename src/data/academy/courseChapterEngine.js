import { createLesson } from './curriculumSchema.js'

/**
 * Pedagogical 4-Stage Zero-to-Expert Curriculum Engine
 *
 * Guarantees every course across all 5 Academy tracks follows a strict,
 * zero-contradiction progression:
 *   Stage 1 · Foundations & First Steps (Beginner Day-1 overview -> syntax & basic types)
 *   Stage 2 · Core Logic & Everyday Building Blocks (Beginner logic/collections -> Intermediate modular workflows)
 *   Stage 3 · Applied Real-World Craft & Systems (Intermediate applied/APIs -> Advanced architecture & tuning)
 *   Stage 4 · Senior Mastery, Security & Capstone (Professional architecture, security, testing -> Capstone)
 *
 * Strictly enforces:
 * - Zero tier inversions (Beginner -> Intermediate -> Advanced -> Professional across 100% of courses)
 * - Dependency order within each tier (What Is X -> Hello/Setup -> Types -> Operators -> Conditionals -> Loops -> Collections -> Functions -> Files/Errors -> OOP/APIs -> Performance -> Security -> Capstone)
 * - Balanced stage & module populations across all 54 courses.
 */

export const LEARNING_STAGE_BLUEPRINTS = [
  {
    stageNumber: 1,
    id: 'foundations',
    badgeEn: 'Stage 1 · Learn First',
    badgeNy: 'Gawo 1 · Yambani Pano',
    titleEn: 'Foundations & First Working Steps',
    titleNy: 'Maziko Oyambira & Masitepe Oyamba',
    goalEn:
      'Understand what this skill is, speak its everyday terms calmly, and run your very first working examples without any prior knowledge.',
    goalNy:
      'Mvetsetsani chomwe phunziroli lili, mawu ake oyambira, ndi kuchita chitsanzo chanu choyamba popanda chidziwitso chakale.',
    prereqEn: 'Start here · Zero experience needed',
    prereqNy: 'Yambani pano · Palibe zofunikira kale',
    outcomeEn: 'You can read basic syntax, work with core values, and explain how the tool runs.',
    outcomeNy: 'Mudziwa kuwerenga malamulo oyambira ndi kugwiritsa ntchito zida zake.'
  },
  {
    stageNumber: 2,
    id: 'core-logic',
    badgeEn: 'Stage 2 · Build Fluency',
    badgeNy: 'Gawo 2 · Kumanga Luso',
    titleEn: 'Core Logic & Everyday Building Blocks',
    titleNy: 'Mfundo Zoganiza & Zomangira Zofunikira',
    goalEn:
      'Combine rules, decisions, loops, collections, layouts, or table queries into clean reusable building blocks that solve real tasks.',
    goalNy:
      'Gwirizanitsani zisankho, zobwereza, magulu a deta, ma layout, kapena ma queries kukhala zomangira zomveka bwino.',
    prereqEn: 'Builds on Stage 1 Foundations',
    prereqNy: 'Zimamanga pa Maziko a Gawo 1',
    outcomeEn: 'You can organize multi-step logic, functions, layouts, and structured data reliably.',
    outcomeNy: 'Mudziwa kupanga ntchito zokhala ndi masitepe angapo mosavuta.'
  },
  {
    stageNumber: 3,
    id: 'applied-systems',
    badgeEn: 'Stage 3 · Real Projects',
    badgeNy: 'Gawo 3 · Ntchito Zeniyeni',
    titleEn: 'Applied Craft, Data & System Architecture',
    titleNy: 'Kagwiritsidwe Ntchito ka Deta & Mapulogalamu Enieni',
    goalEn:
      'Connect files, OOP models, web APIs, schema normalisation, and performance tuning while handling edge cases and real errors gracefully.',
    goalNy:
      'Lumikizani mafailo, OOP, ma API, mapangidwe a database, ndi liwiro la machitidwe komanso kukonza zolakwika bwino.',
    prereqEn: 'Builds on Stage 2 Core Logic',
    prereqNy: 'Zimamanga pa Gawo 2',
    outcomeEn: 'You can architect complete multi-part modules, tune bottlenecks, and diagnose failures.',
    outcomeNy: 'Mudziwa kumanga mapulogalamu akuluakulu ndi kufulumizitsa kagwiridwe kake.'
  },
  {
    stageNumber: 4,
    id: 'senior-mastery',
    badgeEn: 'Stage 4 · Expert & Capstone',
    badgeNy: 'Gawo 4 · Ukadaulo & Capstone',
    titleEn: 'Senior Mastery, Security & Capstone Project',
    titleNy: 'Ukadaulo Wapamwamba, Chitetezo & Ntchito Yomaliza',
    goalEn:
      'Think like a senior engineer: defend against real security threats, prove reliability with automated testing, and complete your Capstone.',
    goalNy:
      'Ganizirani ngati katswiri: tetezani machitidwe ku zowopsa, yesani ndi ma tests, ndikumaliza ntchito yayikulu ya Capstone.',
    prereqEn: 'Builds on Stage 3 Applied Systems',
    prereqNy: 'Zimamanga pa Gawo 3',
    outcomeEn: 'You are ready to build, audit, secure, and ship production-grade work independently.',
    outcomeNy: 'Mudzakhala okonzeka kupanga, kuyesa, ndi kuteteza ntchito zodalirika panokha.'
  }
]

const CHAPTER_SLOTS_BY_CATEGORY = {
  programming: [
    {
      id: 'intro',
      order: 1,
      stageNumber: 1,
      title: 'Gawo 1: Kuyamba ndi {course} — Tanthauzo, Ntchito & Khodi Yoyamba',
      titleEn: 'Module 1: Introduction to {course} — What It Is, Uses & First Code',
      desc: 'Phunzirani chomwe {course} ili, zomwe imapanga m’dziko lenileni, ndi kulemba mzere wanu woyamba wa code popanda mantha.',
      descEn: 'Understand what {course} is, what people build with it in real life, and run your very first working program step by step.'
    },
    {
      id: 'variables-types',
      order: 2,
      stageNumber: 1,
      title: 'Gawo 2: Data Types, Variables & Mawu (Strings)',
      titleEn: 'Module 2: Data Types, Variables, Numbers & Text Strings',
      desc: 'Dziwani mitundu ya deta (manambala, mawu/strings, booleans) ndi momwe makompyuta amaisungira m’ma variables.',
      descEn: 'Learn core data types (numbers, text strings, booleans) and how computers store values inside labeled memory boxes called variables.'
    },
    {
      id: 'control-flow',
      order: 3,
      stageNumber: 2,
      title: 'Gawo 3: Ma Operator, Zisankho (if/else), Loops & Collections',
      titleEn: 'Module 3: Decisions (if/else), Loops & Core Collections',
      desc: 'Phunzitsani pulogalamu yanu kuganiza, kubwereza ntchito zokha ndi loops, ndi kusunga mindandanda ya deta (Lists/Maps).',
      descEn: 'Teach your program to compare values, branch with if/else, repeat cleanly with loops, and organize Lists, Sets, and Maps.'
    },
    {
      id: 'functions-modules',
      order: 4,
      stageNumber: 2,
      title: 'Gawo 4: Ma Functions, Scope & Zida Zogwiritsa Ntchito Mobwerezabwereza',
      titleEn: 'Module 4: Functions, Scope, Modules & Everyday Engineering Patterns',
      desc: 'Gawani code yanu m’tizigawo tolingana bwino tomwe mungagwiritse ntchito mobwerezabwereza ndi ma library oyenera.',
      descEn: 'Package logic into clean, reusable functions and organize modules, packages, data helpers, and dependable patterns.'
    },
    {
      id: 'oop-files',
      order: 5,
      stageNumber: 3,
      title: 'Gawo 5: Mafailo, Kukonza Zolakwika, OOP & Applied Libraries',
      titleEn: 'Module 5: Files, Error Safety, OOP Classes & Applied Libraries',
      desc: 'Werengani mafailo, tetezani pulogalamu ku zolakwika, pangani Classes & Objects, ndi kugwiritsa ntchito ma API.',
      descEn: 'Read and save files safely, handle errors cleanly, model data with Classes & OOP, and connect with web APIs and databases.'
    },
    {
      id: 'applied-ecosystem',
      order: 6,
      stageNumber: 3,
      title: 'Gawo 6: Liwiro, Async, Memory & Kuyesa Kwakuya',
      titleEn: 'Module 6: Performance Tuning, Async Workflows & System Internals',
      desc: 'Dziwani momwe runtime imagwirira ntchito mkati, async/await, kufulumizitsa code, ndi mayeso ozama.',
      descEn: 'Master runtime internals, asynchronous execution, memory discipline, profiling bottlenecks, and reliable testing.'
    },
    {
      id: 'senior-architecture',
      order: 7,
      stageNumber: 4,
      title: 'Gawo 7: Ukadaulo Wapamwamba — Concurrency, Chitetezo & Capstone',
      titleEn: 'Module 7: Senior Architecture, Production Security & Capstone',
      desc: 'Konzekerani kupanga mapulogalamu akuluakulu odalirika, otetezedwa ku zowopsa, ndi ntchito yanu yomaliza ya Capstone.',
      descEn: 'Architect scalable systems, defend against security threats, verify supply-chain safety, and complete your Capstone project.'
    }
  ],
  'web-development': [
    {
      id: 'intro',
      order: 1,
      stageNumber: 1,
      title: 'Gawo 1: Kuyamba ndi {course} — Tanthauzo & Khodi Yoyamba',
      titleEn: 'Module 1: Introduction to {course} — How It Works & First Code',
      desc: 'Mvetsetsani chomwe {course} chimachita pa webusayiti ndi kupanga chitsanzo chanu choyamba kuchokera pachiyambi.',
      descEn: 'Understand what {course} does on the web, how browsers or servers run it, and build your very first working example.'
    },
    {
      id: 'core-blocks',
      order: 2,
      stageNumber: 1,
      title: 'Gawo 2: Zigawo Zoyambira, Ma Tags, Selectors & Semantic Structure',
      titleEn: 'Module 2: Core Building Blocks, Elements & Semantic Structure',
      desc: 'Phunzirani zizindikiro, ma tags, kapena zomangira zazikulu zomwe tsamba kapena component iliyonse imafunikira.',
      descEn: 'Learn the essential tags, selectors, components, or foundational routes that every real web project relies on.'
    },
    {
      id: 'layout-state',
      order: 3,
      stageNumber: 2,
      title: 'Gawo 3: Maonekedwe, Responsive Layouts, State & Interaction',
      titleEn: 'Module 3: Layouts, Responsive Grids, Component State & Events',
      desc: 'Pangani masamba omwe amagwira ntchito bwino pa foni ndi laptop ndi kusintha zinthu pa screen mosavuta.',
      descEn: 'Build responsive phone-to-desktop layouts cleanly and manage interactive events and UI state reliably.'
    },
    {
      id: 'forms-interaction',
      order: 4,
      stageNumber: 2,
      title: 'Gawo 4: Ma Forms, Validation, Routing & Modular Architecture',
      titleEn: 'Module 4: Forms, Validation, Routing & Reusable Patterns',
      desc: 'Landirani mayankho a anthu m’ma forms, tetezani zolakwika za kulowetsa deta, ndi kulumikiza masamba mwadongosolo.',
      descEn: 'Validate user input, handle controlled forms and routing cleanly, and compose reusable frontend/backend modules.'
    },
    {
      id: 'apis-data',
      order: 5,
      stageNumber: 3,
      title: 'Gawo 5: Ma API, Data Fetching, Middleware & Composition',
      titleEn: 'Module 5: APIs, Data Fetching, Hooks, Middleware & Applied Flows',
      desc: 'Tumizani ndi kulandira deta kuchokera ku seva kapena database ndikugwirizanitsa zigawo zingapo pamodzi.',
      descEn: 'Connect interfaces to live APIs and databases with clean state patterns, middleware, caching, and error recovery.'
    },
    {
      id: 'deep-internals',
      order: 6,
      stageNumber: 3,
      title: 'Gawo 6: Liwiro la Web (Web Vitals), Accessibility & Rendering Internals',
      titleEn: 'Module 6: Rendering Internals, Core Web Vitals & Accessibility',
      desc: 'Fulumizitsani masamba, konzani SEO ndi WAI-ARIA accessibility kuti aliyense azigwiritsa ntchito mosavuta.',
      descEn: 'Optimize rendering speed, CLS/LCP Core Web Vitals, semantic WAI-ARIA accessibility, and advanced browser capabilities.'
    },
    {
      id: 'senior-web',
      order: 7,
      stageNumber: 4,
      title: 'Gawo 7: Chitetezo pa Production, Automated Testing & Capstone',
      titleEn: 'Module 7: Production Security (XSS/CSRF), E2E Testing & Capstone',
      desc: 'Tetezani mawebusayiti ku XSS ndi CSRF, yesani ndi automated tests, ndi kumaliza ntchito yanu yayikulu.',
      descEn: 'Defend web applications against XSS/CSRF attacks, automate integration and E2E verification, and ship your Capstone.'
    }
  ],
  databases: [
    {
      id: 'intro',
      order: 1,
      stageNumber: 1,
      title: 'Gawo 1: Kuyamba ndi {course} — Kodi Database Ndi Chiyani?',
      titleEn: 'Module 1: Introduction to {course} — Databases & First Query',
      desc: 'Mvetsetsani chifukwa chomwe mabizinesi amafunikira {course} m’malo mwa zolemba zamba ndi kuyesa funso lanu loyamba.',
      descEn: 'See why apps use {course} instead of scattered files, understand tables & rows simply, and run your first query.'
    },
    {
      id: 'tables-queries',
      order: 2,
      stageNumber: 1,
      title: 'Gawo 2: Data Types, Matebulo & Kuwerenga Deta (SELECT, WHERE, NULL)',
      titleEn: 'Module 2: Data Types, Tables & Core Querying (SELECT, WHERE, SORT)',
      desc: 'Dziwani mitundu ya deta, matebulo, kusefa mizere yofunika ndi WHERE, ndi kugwira NULL mosalakwitsa.',
      descEn: 'Master data types, reading rows with SELECT/WHERE/ORDER BY, handling NULL values safely, and basic CRUD.'
    },
    {
      id: 'joins-aggregation',
      order: 3,
      stageNumber: 2,
      title: 'Gawo 3: Kuwerengera Chiwerengero, Kulumikiza Matebulo (JOIN) & Subqueries',
      titleEn: 'Module 3: Aggregations, Multi-Table JOINs & Subqueries',
      desc: 'Lumikizani matebulo osiyanasiyana ndi JOIN, werengerani malonda ndi GROUP BY, ndi kulemba ma subqueries oyera.',
      descEn: 'Connect related tables with JOINs, summarize metrics with GROUP BY/HAVING, and structure clear subqueries.'
    },
    {
      id: 'modular-workflows',
      order: 4,
      stageNumber: 2,
      title: 'Gawo 4: CTEs, Window Functions & Zida Zamphamvu za Deta',
      titleEn: 'Module 4: Readable CTEs, Window Functions & Practical Workflows',
      desc: 'Konzekerani ma lipoti ovuta pogwiritsa ntchito CTEs (WITH), Window Functions, views, ndi constraints.',
      descEn: 'Write readable multi-step queries using CTEs, analytical Window Functions, safe schema updates, and reporting views.'
    },
    {
      id: 'design-normalisation',
      order: 5,
      stageNumber: 3,
      title: 'Gawo 5: Kapangidwe Koyera ka Database, Constraints & Normalisation',
      titleEn: 'Module 5: Clean Schema Design, Foreign Keys & Normalisation (1NF–BCNF)',
      desc: 'Pewani kubwerezabwereza deta kapena kusokoneza ma adilesi pogwiritsa ntchito 1NF, 2NF, 3NF ndi BCNF.',
      descEn: 'Eliminate update anomalies using 1NF, 2NF, 3NF, and BCNF normalisation along with reliable table constraints.'
    },
    {
      id: 'indexing-transactions',
      order: 6,
      stageNumber: 3,
      title: 'Gawo 6: Ma Indexes, Query Tuning, MVCC & ACID Transactions',
      titleEn: 'Module 6: Indexes, Query Execution Tuning & ACID Transactions',
      desc: 'Fulumizitsani ma queries pogwiritsa ntchito ma indexes, EXPLAIN ANALYZE, ndi kuteteza ndalama ndi ACID locks.',
      descEn: 'Speed up slow scans using B-Tree/composite indexes and protect concurrent updates with atomic ACID transactions.'
    },
    {
      id: 'admin-security',
      order: 7,
      stageNumber: 4,
      title: 'Gawo 7: Backups, Chitetezo, Kasamalidwe & Capstone',
      titleEn: 'Module 7: Backups, SQL Injection Defense, RLS Security & Capstone',
      desc: 'Tetezani deta ku SQL injection, ikani Row-Level Security ndi ma backups odalirika, ndi kumaliza Capstone.',
      descEn: 'Harden databases against SQL injection, configure Row-Level Security and backups, and deliver your Capstone project.'
    }
  ],
  'computer-science': [
    {
      id: 'intro',
      order: 1,
      stageNumber: 1,
      title: 'Gawo 1: Kuyamba ndi {course} — Tanthauzo Losavuta & Chitsanzo Choyamba',
      titleEn: 'Module 1: Introduction to {course} — Plain Definition & First Steps',
      desc: 'Yambani pachiyambi popanda kudziwa kalikonse: tanthauzo losavuta la {course}, chifukwa chake chikufunika, ndi chitsanzo choyamba.',
      descEn: 'Start {course} from zero: plain everyday definition, why engineers rely on this topic, and your first hands-on example.'
    },
    {
      id: 'core-foundations',
      order: 2,
      stageNumber: 1,
      title: 'Gawo 2: Mfundo Zoyambira, Data Representation & Mental Models',
      titleEn: 'Module 2: Core Foundations, Representation & Mental Models',
      desc: 'Mvetsetsani zigawo zazikulu, ma bits/bytes kapena malamulo oyambira, ndi momwe zinthuzo zimayendera sitepe ndi sitepe.',
      descEn: 'Build rock-solid intuition for core units, data representation, memory layout, or basic commands step by step.'
    },
    {
      id: 'mechanisms-patterns',
      order: 3,
      stageNumber: 2,
      title: 'Gawo 3: Zomangamanga, Data Structures & Njira Zothetsera Mavuto',
      titleEn: 'Module 3: Core Structures, Algorithms & Problem Solving',
      desc: 'Phunzirani ma data structures, logic, kapena ma protocols omwe amathandiza kusanthula deta ndi kuthetsa mavuto.',
      descEn: 'Apply fundamental structures, algorithms, system flows, or protocols to reason through problems accurately.'
    },
    {
      id: 'modular-workflows',
      order: 4,
      stageNumber: 2,
      title: 'Gawo 4: Kukonza Machitidwe, Efficiency & Practical Engineering',
      titleEn: 'Module 4: Practical System Mechanics, Efficiency & Trade-Offs',
      desc: 'Yerekezani njira zosiyanasiyana (Big-O, caching, networks, permissions) kuti musankhe zoyenera pa ntchito yeniyeni.',
      descEn: 'Compare complexity, memory, protocol, or operational trade-offs and trace how real software executes.'
    },
    {
      id: 'applied-systems',
      order: 5,
      stageNumber: 3,
      title: 'Gawo 5: Kugwiritsa Ntchito pa Machitidwe Enieni, Concurrency & Diagnostics',
      titleEn: 'Module 5: Applied Systems Engineering, Diagnostics & Scale',
      desc: 'Onani momwe operating systems, kernels, distributed queues, kapena crypto models amagwirira ntchito pamodzi.',
      descEn: 'Bridge theory with real tools, diagnostics, debugging workflows, distributed systems, and reliable pipelines.'
    },
    {
      id: 'deep-internals',
      order: 6,
      stageNumber: 3,
      title: 'Gawo 6: Zozama za Makina, Optimization & Fault Tolerance',
      titleEn: 'Module 6: Deep Internals, Performance Tuning & Fault Tolerance',
      desc: 'Lowani mozama pa performance tuning, hardware alignment, lock contention, ndi resilience.',
      descEn: 'Master low-level performance behavior, fault tolerance, invariant checks, and edge-case guarantees.'
    },
    {
      id: 'senior-cs',
      order: 7,
      stageNumber: 4,
      title: 'Gawo 7: Ukadaulo Wapamwamba, Threat Defense & Capstone',
      titleEn: 'Module 7: Senior Architecture, Security Defense & Capstone Project',
      desc: 'Dziwani chitetezo cha akatswiri apamwamba, auditing, verification, ndi kumaliza ntchito yayikulu.',
      descEn: 'Apply senior-level architecture, cryptographic or operational threat defense, verification, and complete your Capstone.'
    }
  ],
  'computer-literacy': [
    {
      id: 'intro',
      order: 1,
      stageNumber: 1,
      title: 'Gawo 1: Kuyamba ndi {course} — Kudziwa Chidachi & Ntchito Yoyamba',
      titleEn: 'Module 1: Introduction to {course} — What It Does & First Task',
      desc: 'Yambani pang’onopang’ono: dziwani mawonekedwe a {course}, ntchito zake, ndi kuchita ntchito yanu yoyamba mosavuta.',
      descEn: 'Start {course} gently with a clear tour of what it does, everyday workplace uses, and your very first completed task.'
    },
    {
      id: 'essentials',
      order: 2,
      stageNumber: 1,
      title: 'Gawo 2: Maluso Ofunikira Tsiku ndi Tsiku, Formatting & Shortcuts',
      titleEn: 'Module 2: Essential Everyday Skills, Clean Formats & Shortcuts',
      desc: 'Phunzirani zomwe zimagwiritsidwa ntchito nthawi zonse ku ofesi, ku sukulu, kapena pa bizinesi yanu.',
      descEn: 'Master core data types, file organization, formatting, navigation, basic formulas, and daily productivity habits.'
    },
    {
      id: 'intermediate-workflows',
      order: 3,
      stageNumber: 2,
      title: 'Gawo 3: Kugwira Ntchito Mwachangu, Logic & Data Cleanup',
      titleEn: 'Module 3: Structured Organization, Logical Rules & Clean Data',
      desc: 'Pezani njira zochepetsera nthawi pogwiritsa ntchito ma styles, conditional logic, deduplication, ndi kuyeretsa deta.',
      descEn: 'Work faster and avoid manual errors with clean data rules, IF logic, structured styles, and cloud collaboration.'
    },
    {
      id: 'modular-workflows',
      order: 4,
      stageNumber: 2,
      title: 'Gawo 4: Lookups, Pivot Summaries, Collaboration & Reusability',
      titleEn: 'Module 4: Dynamic Lookups, Templates & Smart Reporting Workflows',
      desc: 'Lumikizani ma sheet ndi XLOOKUP, pangani ma PivotTables ndi ma templates odalirika ogawana ndi anzanu.',
      descEn: 'Connect records with lookups, summarize insights cleanly, and automate repetitive tasks with reusable templates.'
    },
    {
      id: 'advanced-mastery',
      order: 5,
      stageNumber: 3,
      title: 'Gawo 5: Luso Lapamwamba — Power Tools, Formulas & Troubleshooting',
      titleEn: 'Module 5: Advanced Modeling, Dynamic Arrays & Deep Troubleshooting',
      desc: 'Pangani malipoti apamwamba, Power Query/DAX, dynamic formulas, ndi kukonza mavuto ovuta.',
      descEn: 'Build audit-ready models, Power Query pipelines, modern dynamic formulas, and structured root-cause fixes.'
    },
    {
      id: 'deep-internals',
      order: 6,
      stageNumber: 3,
      title: 'Gawo 6: Performance ya Mafailo, Automation & Validation Rules',
      titleEn: 'Module 6: Workbook Speed, Macro/Script Automation & Audits',
      desc: 'Fulumizitsani mafailo akuluakulu, ikani ma data validation rules, ndi kuyesa zolakwika isanakwane nthawi.',
      descEn: 'Eliminate sluggish workbooks, automate repetitive formatting cleanly, and enforce input integrity checks.'
    },
    {
      id: 'pro-safety',
      order: 7,
      stageNumber: 4,
      title: 'Gawo 7: Ukadaulo wa Ofesi, Backups, Chitetezo & Capstone',
      titleEn: 'Module 7: Professional Operations, Backups, Digital Safety & Capstone',
      desc: 'Tetezani mafailo anu ku mabala, konzani ma 3-2-1 backups, ndi kumaliza ntchito yayikulu ya ofesi.',
      descEn: 'Protect sensitive work with verified backups, privacy/security hygiene, and finish your executive Capstone project.'
    }
  ]
}

const COURSE_REAL_WORLD_USES = {
  python: {
    ny: 'Web APIs (Django & FastAPI), Kusanthula Deta ndi Excel/CSV (Pandas), Artificial Intelligence, ndi Automation ya ntchito za tsiku ndi tsiku',
    en: 'Building websites & APIs (Django/FastAPI), analyzing spreadsheets & business data (Pandas), Artificial Intelligence, and automating repetitive office work',
    firstSnippet: `print("Moni dziko la Python!")\nprint("10 + 15 =", 10 + 15)`,
    firstOut: `Moni dziko la Python!\n10 + 15 = 25`
  },
  javascript: {
    ny: 'Kupanga mawebusayiti ogwira ntchito (buttons, forms, dashboards), mobile apps, ndi ma backend servers ndi Node.js',
    en: 'Making websites interactive (buttons, forms, animations, live updates), mobile apps, and backend servers with Node.js',
    firstSnippet: `console.log("Moni kuchokera ku JavaScript!");\nconsole.log("Mtengo wonse:", 2500 + 1500);`,
    firstOut: `Moni kuchokera ku JavaScript!\nMtengo wonse: 4000`
  },
  typescript: {
    ny: 'Mawebusayiti akuluakulu a mabanki ndi makampani pomwe zolakwika za deta ziyenera kupezeka isanaike code pa intaneti',
    en: 'Large web apps (React, Next.js, Node backends) where catching typos and wrong data types early prevents costly crashes',
    firstSnippet: `const dzina: string = "Softkhlome";\nconst ophunzira: number = 120;\nconsole.log(dzina + " ili ndi ophunzira " + ophunzira);`,
    firstOut: `Softkhlome ili ndi ophunzira 120`
  },
  c: {
    ny: 'Operating systems (Linux, Windows), zipangizo zamagetsi (IoT sensors, routers), ndi mapulogalamu ofuna liwiro lalikulu kwambiri',
    en: 'Operating systems (Linux, Windows kernels), embedded chips (routers, medical & farm sensors), and ultra-fast system tools',
    firstSnippet: `#include <stdio.h>\nint main() {\n  printf("Moni kuchokera ku C!\\n");\n  return 0;\n}`,
    firstOut: `Moni kuchokera ku C!`
  },
  cpp: {
    ny: 'Masewera akulu a kompyuta (3D Game Engines), mapulogalamu a mabanki ofuna liwiro la millisecond, ndi browsers monga Chrome',
    en: '3D game engines (Unreal), web browsers, robotics, and high-speed desktop or financial software',
    firstSnippet: `cout << "Moni kuchokera ku C++!" << endl;\ncout << "20 * 5 = " << (20 * 5) << endl;`,
    firstOut: `Moni kuchokera ku C++!\n20 * 5 = 100`
  },
  java: {
    ny: 'Ma Android apps, makina a mabanki ndi ma inshuwaransi, ndi ma web servers akuluakulu omwe amayenda pa makompyuta osiyanasiyana',
    en: 'Android mobile apps, banking & enterprise backend servers, and large cross-platform business software',
    firstSnippet: `public class Hello {\n  public static void main(String[] args) {\n    System.out.println("Moni kuchokera ku Java!");\n  }\n}`,
    firstOut: `Moni kuchokera ku Java!`
  },
  php: {
    ny: 'Mawebusayiti osunga deta pa seva, WordPress, masukulu ndi masitolo a pa intaneti ogwiritsa ntchito MySQL',
    en: 'Server-side websites, WordPress, e-commerce shops, and school/business portals connected to MySQL databases',
    firstSnippet: `<?php\n$mzinda = "Lilongwe";\necho "Moni kuchokera ku PHP ku " . $mzinda;\n?>`,
    firstOut: `Moni kuchokera ku PHP ku Lilongwe`
  },
  html: {
    ny: 'Kuyika mitu ya nkhani, ndime, zithunzi, ma links, matebulo, ndi ma forms pa tsamba lililonse la intaneti',
    en: 'Structuring headings, paragraphs, images, links, tables, and forms on every single page across the entire World Wide Web',
    firstSnippet: `<h1>Takulandirani ku Webusayiti Yanga</h1>\n<p>Iyi ndi ndime yanga yoyamba ya HTML.</p>\n<button>Dinani Pano</button>`,
    firstOut: `Heading + paragraph + button rendered on page`
  },
  css: {
    ny: 'Kupereka mitundu, malembo okongola, mipata yabwino, ndi kusintha maonekedwe kuti tsamba liwoneke bwino pa foni ndi laptop',
    en: 'Adding colors, fonts, spacing, responsive phone/desktop grids, and smooth hover animations to plain HTML pages',
    firstSnippet: `h1 { color: #004CF6; font-family: sans-serif; }\np { color: #334155; line-height: 1.6; }`,
    firstOut: `Styled heading in Electric Cobalt with readable paragraph spacing`
  },
  sql: {
    ny: 'Kufufuza, kuwonjezera, kusintha, ndi kuwerengera deta ya makasitomala, malonda, kapena ophunzira mkati mwa database',
    en: 'Asking databases questions—searching customer orders, counting sales totals, updating records, and generating business reports',
    firstSnippet: `SELECT dzina, dera, mphambu\nFROM ophunzira\nORDER BY mphambu DESC;`,
    firstOut: `Lists student names, districts, and top scores in descending order`
  }
}

function getCourseUses(course) {
  const mapped = COURSE_REAL_WORLD_USES[course.slug]
  if (mapped) return mapped

  const titleEn = course.en?.title || course.title
  const titleNy = course.title
  if (course.category === 'web-development') {
    return {
      ny: `Kumanga mawebusayiti amakono, mawonekedwe okongola pa foni ndi laptop, ndi mapulogalamu a pa intaneti pogwiritsa ntchito ${titleNy}`,
      en: `Building modern responsive websites, interactive user interfaces, and reliable web applications with ${titleEn}`,
      firstSnippet: `// ${titleEn} First Step\nconsole.log("Welcome to ${titleEn}!");`,
      firstOut: `Welcome to ${titleEn}!`
    }
  }
  if (course.category === 'databases') {
    return {
      ny: `Kusunga, kuteteza, ndi kufufuza deta ya mabizinesi, masukulu, kapena zipatala mwachangu pogwiritsa ntchito ${titleNy}`,
      en: `Storing, protecting, and querying business, school, or application records safely using ${titleEn}`,
      firstSnippet: `SELECT dzina, dera FROM ophunzira LIMIT 3;`,
      firstOut: `Returns the first 3 records from ophunzira`
    }
  }
  if (course.category === 'computer-literacy') {
    return {
      ny: `Kugwira ntchito za tsiku ndi tsiku ku ofesi, kusukulu, ndi pabizinesi mwachangu komanso mosalakwitsa pogwiritsa ntchito ${titleNy}`,
      en: `Completing everyday office, school, and business tasks accurately, neatly, and safely using ${titleEn}`,
      firstSnippet: `// ${titleEn} First Practice\nconsole.log("Ready to practice ${titleEn} step by step!");`,
      firstOut: `Ready to practice ${titleEn} step by step!`
    }
  }
  return {
    ny: `Kumvetsa momwe makompyuta, mapulogalamu, kapena ma network amagwirira ntchito kuti muzitha kumanga ndi kukonza zinthu pogwiritsa ntchito ${titleNy}`,
    en: `Understanding how computers, software, or networks operate under the hood so you can design, build, and troubleshoot with ${titleEn}`,
    firstSnippet: `// ${titleEn} First Concept Check\nconsole.log("Exploring ${titleEn} from zero!");`,
    firstOut: `Exploring ${titleEn} from zero!`
  }
}

function makeBeginnerStarterCode(course, uses) {
  const st = course.sandboxType || 'javascript'
  if (uses?.firstSnippet && (st === 'python' || st === 'javascript' || st === 'typescript' || st === 'c' || st === 'cpp' || st === 'java' || st === 'php' || st === 'html' || st === 'css' || st === 'sql')) {
    return { code: uses.firstSnippet, output: uses.firstOut }
  }
  const titleEn = course.en?.title || course.title
  if (st === 'python') {
    return {
      code: `# My Very First ${titleEn} Program\nprint("Hello! I am learning ${titleEn} from scratch.")\nprint("Step 1 complete!")`,
      output: `Hello! I am learning ${titleEn} from scratch.\nStep 1 complete!`
    }
  }
  if (st === 'sql') {
    return {
      code: `-- My First ${titleEn} Query\nSELECT dzina, dera, phunziro FROM ophunzira LIMIT 5;`,
      output: `Displays 5 sample student rows from the ophunzira table`
    }
  }
  if (st === 'html' || st === 'bootstrap') {
    return {
      code: `<div style="font-family: system-ui, sans-serif; padding: 16px; border: 1px solid #cbd5e1; border-radius: 10px;">\n  <h2 style="margin: 0 0 6px; color: #004CF6;">Hello, ${titleEn}!</h2>\n  <p style="margin: 0; color: #334155;">I just built my very first preview.</p>\n</div>`,
      output: `Visible styled card greeting for ${titleEn}`
    }
  }
  if (st === 'react') {
    return {
      code: `function FirstGreeting() {\n  return (\n    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 16, border: '1px solid #93c5fd', borderRadius: 10 }}>\n      <h3 style={{ margin: 0, color: '#004CF6' }}>Hello from React!</h3>\n      <p style={{ margin: '6px 0 0' }}>Every screen starts with one simple component.</p>\n    </div>\n  );\n}\nReactDOM.createRoot(document.getElementById('root')).render(<FirstGreeting />);`,
      output: `Mounts your first React greeting card`
    }
  }
  return {
    code: `// First Step in ${titleEn}\nconst message = "Welcome to ${titleEn}!";\nconsole.log(message);\nconsole.log("Step 1: Learn what it is -> Step 2: Try it live!");`,
    output: `Welcome to ${titleEn}!\nStep 1: Learn what it is -> Step 2: Try it live!`
  }
}

function getShortCourseName(rawName = '') {
  return String(rawName || '')
    .replace(/\s*Complete Track\s*\([^)]*\)/gi, '')
    .replace(/\s*\([^)]*Core,\s*OOP[^)]*\)/gi, '')
    .replace(/^Introduction to\s+/i, '')
    .replace(/^Kuyamba ndi\s+/i, '')
    .trim() || rawName
}

function buildBeginnerIntroModule(course, uses) {
  const titleEn = getShortCourseName(course.en?.title || course.title)
  const titleNy = getShortCourseName(course.title)
  const sandboxType = course.sandboxType || 'javascript'
  const starter = makeBeginnerStarterCode(course, uses)

  const lessonWhatIs = createLesson({
    slug: `intro-what-is-${course.slug}`,
    title: `Kodi ${titleNy} ndi Chiyani & Imapezeka Kuti? (Poyamba Pachiyambi)`,
    titleEn: `What Is ${titleEn} & What Is It Used For? (Complete Beginner Guide)`,
    level: 'Beginner',
    duration: '12 min',
    sandboxType,
    introduction: `Musanaphunzire malamulo kapena zizindikiro za **${titleNy}**, tiyeni tiyambe ndi funso losavuta kwambiri: kodi **${titleNy}** ndi chiyani kwenikweni, ndipo anthu amaigwiritsa ntchito pa chiyani m’dziko lenileni? Sitikuyembekezera kuti mudziwe chilichonse kale—tikufotokoza pang’onopang’ono ngati kufotokozera mwana wophunzira tsiku loyamba.`,
    introEn: `Before learning any rules or syntax, let's answer the simplest possible question: **what actually is ${titleEn}**, and why do people around the world use it? You do not need any background knowledge at all—everything here is explained gently from square one.`,
    objectives: [
      `Kumvetsa m’mawu osavuta zomwe **${titleNy}** ili.`,
      `Kudziwa zinthu 3 mpaka 4 zenizeni zomwe zimapangidwa pogwiritsa ntchito **${titleNy}**.`,
      `Kukhala omasuka poyambira sitepe yoyamba popanda mantha.`
    ],
    objectivesEn: [
      `Explain what **${titleEn}** is in plain, everyday words anyone can understand.`,
      `Recognize real-world apps, businesses, and everyday tasks powered by **${titleEn}**.`,
      `Understand how this course progresses smoothly from absolute beginner to confident builder.`
    ],
    prerequisites: ['Palibe — sitikuyembekezera kuti mukudziwa kanthu kale'],
    prerequisitesEn: ['None at all — designed specifically for complete beginners'],
    explanationSections: [
      {
        heading: `1. Tanthauzo Losavuta: Kodi ${titleNy} Ndi Chiyani?`,
        headingEn: `1. Plain Definition: What Is ${titleEn}?`,
        body: `Taganizirani kompyuta ngati wantchito wanzeru kwambiri koma amene sadziwa kuchita kanthu mpaka mutamupatsa malangizo omveka. **${titleNy}** ndi chida kapena njira imodzi yokhulupirika yopatsira kompyuta malangizo kapena kukonza ntchito: ${uses.ny}. Simufunikira kukhala katswiri wa masamu kuti muyambe—kungotsatira sitepe imodzi pa nthawi imodzi!`,
        bodyEn: `Imagine a computer or digital tool as a super-fast helper that waits for clear, step-by-step instructions. **${titleEn}** gives us a friendly, reliable way to give those instructions or organize work: ${uses.en}. You do not need to be a math genius to begin—you learn one simple building block at a time.`
      },
      {
        heading: `2. Kodi ${titleNy} Imapanga Zinthu Zanji M’dziko Lenileni?`,
        headingEn: `2. What Is ${titleEn} Used For in Real Life?`,
        body: `Anthu, mabizinesi, masukulu, ndi akatswiri ku Malawi ndi padziko lonse amagwiritsa ntchito **${titleNy}** tsiku ndi tsiku pa: ${uses.ny}. Tikamaliza chigawo chino, tidzapita ku mfundo zoyambira (mawu, manambala, zisankho) kenako nkumamanga maprojekiti enieni.`,
        bodyEn: `Every day across Malawi and around the world, teams and creators rely on **${titleEn}** for: ${uses.en}. Once you see the big picture here, the upcoming sections will walk you through variables, core rules, step-by-step logic, and real mini-projects.`
      }
    ],
    terminology: [
      {
        term: titleEn,
        english: `Core subject of this course`,
        chichewa: `Chida chophunzirira ndondomeko ya ${titleNy} kuyambira maziko oyambira.`
      },
      {
        term: 'Output / Zotsatira',
        english: 'Result produced on screen',
        chichewa: 'Zomwe kompyuta ikuwonetsani ikamaliza kutsatira malangizo anu.'
      }
    ],
    syntaxNotes: `Rule #1 for Beginners: Read calmly, run the small example below, and watch what appears in Output!`,
    syntaxNotesEn: `Rule #1 for Beginners: Do not memorize everything on Day 1—run small examples, observe the output, and experiment safely.`,
    codeExample: starter.code,
    lineByLine: [
      {
        line: starter.code.split('\n')[0],
        meaning: 'Mzere woyambawu ukuyamba chitsanzo chathu choyamba chowona momwe kompyuta imayankhira.',
        meaningEn: 'Starts our very first beginner-friendly example so you can see the computer respond right away.'
      }
    ],
    expectedOutput: starter.output,
    practicalDemo: {
      scenarioTitle: `Kuwona Momwe ${titleNy} Imayankhira Nthawi Yomweyo`,
      scenarioTitleEn: `Your First 10-Second Experiment in ${titleEn}`,
      steps: [
        `Dinani batani la "Thamangitsani (Run)" pansipa kuti muwone zotsatira zoyamba.`,
        `Sinthani mawu omwe ali mkati mwa quotes ndikuyesanso kuti muwone kusintha kwake.`
      ],
      stepsEn: [
        `Click the "Run Code" button to see your computer execute your instruction immediately.`,
        `Change the text inside the greeting and run it again to verify you are in control.`
      ],
      code: starter.code
    },
    commonMistakes: [
      `Kuganiza kuti muyenera kuloweza zonse tsiku loyamba. Ngakhale akatswiri apamwamba amayesa zinthu pang’onopang’ono ndi kufufuza malamulo.`
    ],
    commonMistakesEn: [
      `Thinking you must memorize everything on Day 1. Even senior engineers test small steps and check references daily.`
    ],
    troubleshooting: [
      {
        symptom: 'Zotsatira sizikuoneka kapena pali error',
        symptomEn: 'Nothing prints or an unexpected message appears',
        cause: 'Mwina chilembo kapena quote imodzi inasowa posintha chitsanzo.',
        causeEn: 'A tiny typo, missing quotation mark, or missing bracket crept in while editing.',
        fix: 'Dinani batani la "Reset" kuti mubwerere ku chitsanzo choyamba choyera ndikuyesanso.',
        fixEn: 'Click "Reset" to restore the clean starter code, then change just one word at a time.'
      }
    ],
    exercises: [
      {
        prompt: `Sinthani uthenga wa moni mu chitsanzo pamwambapa kuti utchule dzina lanu.`,
        promptEn: `Change the greeting message in the lab above so it prints your own name!`,
        solution: starter.code
      }
    ],
    quiz: [
      {
        question: `Kodi cholinga chachikulu cha ${titleNy} ndi chiyani?`,
        questionEn: `In simple terms, what do people use ${titleEn} for?`,
        options: [
          uses.ny,
          'Kukonza magetsi a m’nyumba okha',
          'Kuyeretsa screen ndi nsalu'
        ],
        optionsEn: [
          uses.en,
          'Repairing physical wall power sockets',
          'Cleaning dust off a monitor screen'
        ],
        correctIndex: 0,
        explanation: `${titleNy} imagwiritsidwa ntchito pa: ${uses.ny}.`,
        explanationEn: `${titleEn} is used for: ${uses.en}.`
      }
    ],
    assessment: {
      title: `Kudziwa Maziko a ${titleNy}`,
      titleEn: `${titleEn} Big-Picture Check`,
      prompt: `Fotokozerani bwenzi lanu m’ziganizo ziwiri zosavuta zomwe ${titleNy} imachita.`,
      promptEn: `Explain to a friend in two simple sentences what ${titleEn} is and one thing it can build.`,
      passingCriteria: [
        'Tanthauzo lomveka popanda mawu ovuta',
        'Chitsanzo chimodzi cha ntchito yeniyeni'
      ],
      passingCriteriaEn: [
        'Clear plain-language definition',
        'One concrete real-world example'
      ]
    },
    furtherReading: [`${titleEn} Beginner Orientation Guide`],
    references: []
  })

  return {
    id: `${course.slug}-mod-0-intro-what-is`,
    tier: 'Beginner',
    sectionId: 'intro',
    title: `Gawo 1: Kodi ${titleNy} Ndi Chiyani & Imapezeka Kuti?`,
    titleEn: `Module 1: What Is ${titleEn} & What Is It Used For?`,
    summary: `Kuyamba pachiyambi popanda chidziwitso chakale: tanthauzo losavuta la ${titleNy}, zitsanzo zenizeni, ndi code yanu yoyamba.`,
    summaryEn: `Start from absolute zero: plain-language definition of ${titleEn}, everyday real-world uses, and your very first working example.`,
    lessons: [lessonWhatIs],
    __isBeginnerAnchor: true,
    __cleanTitleNy: `Kodi ${titleNy} Ndi Chiyani & Ntchito Zake?`,
    __cleanTitleEn: `What Is ${titleEn} & What Is It Used For?`
  }
}

const TIER_RANK = {
  Beginner: 0,
  Intermediate: 1,
  Advanced: 2,
  Professional: 3
}

/**
 * Computes pedagogical topic dependency score (0..999) WITHIN the module's skill tier.
 * Guarantees true "what to learn 1st -> 2nd -> 3rd -> 4th" sequence inside every tier.
 */
function getDependencyOrderWithinTier(course, mod) {
  const prefix = `${course.slug || ''}-mod-`
  const cleanId = (mod.id || '').startsWith(prefix) ? (mod.id || '').slice(prefix.length) : (mod.id || '')
  const blob = [
    cleanId,
    mod.titleEn || '',
    mod.title || '',
    ...(mod.lessons || []).map((l) => `${l.slug || ''} ${l.titleEn || ''}`)
  ]
    .join(' ')
    .toLowerCase()

  if (mod.__isBeginnerAnchor) return 0
  if (/(capstone|final project|executive saas|full bilingual interactive|end-to-end automated)/.test(blob)) return 999

  // Stage 1-style Day-1 orientation & foundational primitives
  if (/(^|\b)(what-is|what is|intro-what-is|ics-what-is)/.test(blob)) return 1
  if (/(interpreter|repl|hello-world|first-program|getting-started|how-the-web|doctype|workbook|worksheet|desktop|workspace|clb-browsers|select-projection|select-from)/.test(blob)) return 4
  if (/(pep8|pep-8|formatting-standards|comments|variable-naming|indentation|semantics|head-seo|metadata|bits-bytes|from-switches|binary-number)/.test(blob)) return 8
  if (/(basics-and-variables|variables|jsx-internals|component|props|box-model|selector|heading|data-type|primitive|coercion|explicit-type-casting|text-vs-numbers|cell-reference|where-and|filtering-rows)/.test(blob)) return 14
  if (/(sumif|sumifs|countif|countifs|conditional-logic|=if\b)/.test(blob)) return 31
  if (/(numbers|float|complex|decimal|truthiness|order-by|distinct|limit|link|image|color|typography|unit|fill-handle|flash-fill|essential-functions|\bsum\b|\baverage\b|boolean-logic|von-neumann)/.test(blob)) return 19
  if (/(string|fstring|f-string|template-literal|inline-text|text-formatting|handling-null|coalesce|nullif|entities|alignment|cleaning-dirty|ascii|utf-8|stack-frames)/.test(blob)) return 24
  if (/(create-table|alter-table|\bddl\b)/.test(blob)) return 28

  // Stage 2-style core logic, collections, layouts, joins & reusable blocks
  if (/(operator|comparison|arithmetic|if-else|if\/else|conditional-rendering|conditional-class|case-when|match-case|switch|narrowing|flexbox|css-grid|layout|display-modes)/.test(blob)) return 32
  if (/(loop|while|for-of|range-enumerate|iterator|rendering-lists|list-keys|usestate|reactive|signal|pinia|insert|update|delete-vs|truncate|order)/.test(blob)) return 38
  if (/(list|tuple|set|dict|array|collection|json|destructuring|spread|map-set|form|input|controlled|event|click|responsive|media-quer|breakpoint|aggregate|count|sum|avg|group-by|having|if-formula|duplicates)/.test(blob)) return 44
  if (/(function|arrow|lambda|scope|closure|args|kwargs|module|esm|stdlib|math-random|datetime|routing|router|join|left-join|self-join|subquery|cte|xlookup|xmatch|pivot|algorithms|searching|sorting|recursion)/.test(blob)) return 52

  // Stage 3-style applied craft, OOP, APIs, schema normalisation, diagnostics & performance
  if (/(file-handling|pathlib|csv|exception|error-handling|try-except|try-catch|useeffect|custom-hook|usereducer|context|middleware|express|window-functions|view|regex|power-query|data-model|dax)/.test(blob)) return 62
  if (/(oop|class|dunder|dataclass|inheritance|encapsulation|generic|utility-type|interface|normalis|1nf|2nf|3nf|bcnf|er-relationship|foreign-key|primary-key|schema-design|create-table|check-constraint|let-var|lambda-excel|distributed)/.test(blob)) return 70
  if (/(api|fetch|http|rest|django|fastapi|sqlite|mysql|postgres|mongodb|pandas|numpy|matplotlib|tkinter|dom|hydration|ssr|index|explain|analyze|mvcc|transaction|acid|lock|pessimistic|skip-locked|vba|os-interfaces)/.test(blob)) return 78
  if (/(async|await|promise|event-loop|concurrency|thread|memory|profiling|tuning|performance|lighthouse|cls|web-vitals|content-visibility|accessibility|wai-aria|cache)/.test(blob)) return 86

  // Stage 4-style testing, backups, security hardening & senior architecture
  if (/(test|pytest|jest|vitest|playwright|e2e|mock|lint|ci|audit|reconciling)/.test(blob)) return 91
  if (/(backup|pitr|restore|rls|row-level|security|xss|csrf|sql-injection|privilege|role|hardening|pickle|secret|supply-chain|architecture|multi-brand|compiler)/.test(blob)) return 95

  return 50
}

function isCapstoneModule(mod) {
  const blob = [mod.id || '', mod.titleEn || '', mod.title || '', ...(mod.lessons || []).map((l) => l.titleEn || '')]
    .join(' ')
    .toLowerCase()
  return /(capstone|final project|executive saas|full bilingual interactive|end-to-end automated)/.test(blob)
}

function stripLeadingModuleNumber(title = '') {
  return title
    .replace(/^Module\s+\d+\s*[:—-]\s*/i, '')
    .replace(/^Gawo\s+\d+\s*[:—-]\s*/i, '')
    .replace(/^Unit\s+\d+\s*[:—-]\s*/i, '')
    .trim()
}

function interpolateCourseName(template = '', courseName = '') {
  const short = getShortCourseName(courseName)
  return String(template || '').replace(/\{course\}/g, short || courseName || 'this subject')
}

/**
 * Organizes every course cleanly into 4 Progressive Stages -> 7 Ordered Modules -> Units.
 * Ensures 0 tier inversions across all 54 courses and balanced stage distribution.
 */
export function organizeCourseIntoChapters(course, rawModules) {
  const cat = course.category || 'programming'
  const slots = CHAPTER_SLOTS_BY_CATEGORY[cat] || CHAPTER_SLOTS_BY_CATEGORY.programming
  const slotByOrder = new Map(slots.map((s) => [s.order, s]))
  const stageByNum = new Map(LEARNING_STAGE_BLUEPRINTS.map((st) => [st.stageNumber, st]))

  const courseNameNy = getShortCourseName(course.title || 'Phunziroli')
  const courseNameEn = getShortCourseName(course.en?.title || course.title || 'This Course')
  const uses = getCourseUses(course)
  const modules = [...(rawModules || [])]

  // Promote an existing "What Is X" beginner module if present anywhere in rawModules;
  // otherwise prepend a gentle zero-assumption beginner anchor.
  const existingIntroIdx = modules.findIndex((m) => {
    if ((m.tier || 'Beginner') !== 'Beginner') return false
    const lessons = m.lessons || []
    const text = `${m.titleEn || ''} ${lessons.map((l) => `${l.slug || ''} ${l.titleEn || ''}`).join(' ')}`
    return /^(module\s+\d+:\s*)?what\s+is\b/i.test(m.titleEn || '') ||
      lessons.some((l) => /^(what-is|intro-what-is)\b/i.test(l.slug || '') || /^what\s+is\b/i.test(l.titleEn || '')) ||
      /\bwhat\s+is\s+/i.test(text)
  })

  if (existingIntroIdx !== -1) {
    modules[existingIntroIdx] = {
      ...modules[existingIntroIdx],
      __isBeginnerAnchor: true
    }
  } else {
    modules.unshift(buildBeginnerIntroModule(course, uses))
  }

  // Score every module by strict tier + within-tier pedagogical dependency order
  const prepared = modules.map((mod, idx) => {
    const tier = mod.tier || 'Intermediate'
    const tierRank = TIER_RANK[tier] ?? 1
    const depOrder = getDependencyOrderWithinTier(course, mod)
    const isCap = isCapstoneModule(mod)
    return {
      mod,
      tier,
      tierRank,
      depOrder: isCap ? 999 : depOrder,
      isCap,
      origIdx: idx
    }
  })

  // Sort strictly: Anchor First -> Tier (Beginner -> Intermediate -> Advanced -> Professional) -> Pedagogical Order -> Capstone Last
  prepared.sort((a, b) => {
    if (Boolean(a.mod.__isBeginnerAnchor) !== Boolean(b.mod.__isBeginnerAnchor)) {
      return a.mod.__isBeginnerAnchor ? -1 : 1
    }
    if (a.isCap !== b.isCap) {
      return a.isCap ? 1 : -1
    }
    if (a.tierRank !== b.tierRank) return a.tierRank - b.tierRank
    if (a.depOrder !== b.depOrder) return a.depOrder - b.depOrder
    return a.origIdx - b.origIdx
  })

  // Count units per tier to keep Stage 1..4 & Modules 1..7 balanced even on CS/SQL courses with fewer Professional rows
  const byTier = {
    Beginner: prepared.filter((p) => p.tierRank === 0),
    Intermediate: prepared.filter((p) => p.tierRank === 1),
    Advanced: prepared.filter((p) => p.tierRank === 2),
    Professional: prepared.filter((p) => p.tierRank === 3)
  }

  const proSmall = byTier.Professional.length < 5
  const advSplitThreshold = Math.max(1, Math.floor(byTier.Advanced.length * 0.72))

  // Assign monotonically progressive Module Slot (1..7) within the sorted order
  // Since `prepared` is already sorted strictly B -> I -> A -> P, enforcing non-decreasing slotOrder
  // makes backward jumps in either Tier OR Stage mathematically impossible!
  const tierIndexCursor = { Beginner: 0, Intermediate: 0, Advanced: 0, Professional: 0 }
  let highestSlotAssigned = 1

  const slotted = prepared.map((item) => {
    const idxInTier = tierIndexCursor[item.tier]++
    const totalInTier = byTier[item.tier]?.length || 1
    let slotOrder = 1

    if (item.mod.__isBeginnerAnchor) {
      slotOrder = 1
    } else if (item.tierRank === 0) {
      // Beginner: intro follow-ups (<12 or first ~12%) -> Slot 1; Day-1 primitives -> Slot 2 (Stage 1); control-flow/loops/collections -> Slot 3 (Stage 2)
      const splitPoint = Math.max(3, Math.ceil(totalInTier * 0.52))
      if (item.depOrder <= 8 && idxInTier <= 2) {
        slotOrder = 1
      } else if (item.depOrder < 30 && idxInTier < splitPoint) {
        slotOrder = 2
      } else {
        slotOrder = 3
      }
    } else if (item.tierRank === 1) {
      // Intermediate: core workflows -> Slot 4 (Stage 2); upper applied/APIs/files -> Slot 5 (Stage 3)
      const splitPoint = Math.max(2, Math.ceil(totalInTier * 0.55))
      slotOrder = item.depOrder < 58 && idxInTier < splitPoint ? 4 : 5
    } else if (item.tierRank === 2) {
      // Advanced: applied craft -> Slot 5 (Stage 3), deep internals/tuning -> Slot 6 (Stage 3),
      // and when Professional is tiny (< 5 units, e.g. SQL/Intro CS), senior security/architecture tail elevates into Slot 7 (Stage 4)
      if (proSmall && idxInTier >= advSplitThreshold) {
        slotOrder = 7
      } else if (item.depOrder < 74 && idxInTier < Math.ceil(totalInTier * 0.45)) {
        slotOrder = 5
      } else {
        slotOrder = 6
      }
    } else {
      // Professional: Senior Mastery, Security & Capstone -> Slot 7 (Stage 4)
      slotOrder = 7
    }

    if (slotOrder < highestSlotAssigned) {
      slotOrder = highestSlotAssigned
    } else {
      highestSlotAssigned = slotOrder
    }

    const slot = slotByOrder.get(slotOrder) || slots[slots.length - 1]
    const stageMeta = stageByNum.get(slot.stageNumber) || LEARNING_STAGE_BLUEPRINTS[0]
    return {
      ...item,
      slot,
      stageMeta
    }
  })

  // Contiguous sequential 1..M module numbering for populated slots
  const seqMap = new Map()
  let nextSeq = 1
  for (const entry of slotted) {
    if (!seqMap.has(entry.slot.id)) {
      seqMap.set(entry.slot.id, nextSeq++)
    }
  }

  return slotted.map((entry, idx) => {
    const num = idx + 1
    const { mod, slot, stageMeta } = entry
    const seqOrder = seqMap.get(slot.id) || slot.order
    const cleanEn = stripLeadingModuleNumber(mod.__cleanTitleEn || mod.titleEn || mod.title)
    const cleanNy = stripLeadingModuleNumber(mod.__cleanTitleNy || mod.title || mod.titleEn)

    const tierSuffixNy =
      mod.__tierPrefix && !cleanNy.includes(`(${mod.__tierPrefix})`)
        ? ` (${mod.__tierPrefix})`
        : ''

    const modGroupTitleNy = interpolateCourseName(slot.title, courseNameNy).replace(/^Gawo\s+\d+:/i, `Gawo ${seqOrder}:`)
    const modGroupTitleEn = interpolateCourseName(slot.titleEn, courseNameEn).replace(/^Module\s+\d+:/i, `Module ${seqOrder}:`)
    const modGroupDescNy = interpolateCourseName(slot.desc, courseNameNy)
    const modGroupDescEn = interpolateCourseName(slot.descEn, courseNameEn)

    return {
      ...mod,
      order: num,
      stageNumber: stageMeta.stageNumber,
      stageId: stageMeta.id,
      stageTitle: stageMeta.titleNy,
      stageTitleEn: stageMeta.titleEn,
      stageBadge: stageMeta.badgeNy,
      stageBadgeEn: stageMeta.badgeEn,
      stageGoal: stageMeta.goalNy,
      stageGoalEn: stageMeta.goalEn,
      stagePrereq: stageMeta.prereqNy,
      stagePrereqEn: stageMeta.prereqEn,
      stageOutcome: stageMeta.outcomeNy,
      stageOutcomeEn: stageMeta.outcomeEn,
      sectionId: slot.id,
      sectionOrder: seqOrder,
      sectionTitle: modGroupTitleNy,
      sectionTitleEn: modGroupTitleEn,
      sectionDesc: modGroupDescNy,
      sectionDescEn: modGroupDescEn,
      moduleGroupId: slot.id,
      moduleGroupOrder: seqOrder,
      moduleGroupTitle: modGroupTitleNy,
      moduleGroupTitleEn: modGroupTitleEn,
      title: `Mutu ${num}: ${cleanNy}${tierSuffixNy}`,
      titleEn: `Unit ${num}: ${cleanEn}`
    }
  })
}

export function buildLogicalModuleGroups(course, units = []) {
  const map = new Map()
  for (const unit of units) {
    const id = unit.moduleGroupId || unit.sectionId || 'general'
    const order = unit.moduleGroupOrder || unit.sectionOrder || 1
    if (!map.has(id)) {
      map.set(id, {
        id,
        slug: `${course.slug}-${id}`,
        order,
        stageNumber: unit.stageNumber || 1,
        stageId: unit.stageId || 'foundations',
        title: unit.moduleGroupTitle || unit.sectionTitle || `Gawo ${order}`,
        titleEn: unit.moduleGroupTitleEn || unit.sectionTitleEn || `Module ${order}`,
        description: unit.sectionDesc || '',
        descriptionEn: unit.sectionDescEn || unit.sectionDesc || '',
        units: [],
        lessons: [],
        lessonCount: 0
      })
    }
    const group = map.get(id)
    group.units.push(unit)
    const unitLessons = unit.lessons || []
    group.lessons.push(...unitLessons)
    group.lessonCount += unitLessons.length
  }
  return [...map.values()].sort((a, b) => a.order - b.order)
}

export function buildCourseLearningStages(course, units = []) {
  const logicalModules = buildLogicalModuleGroups(course, units)
  return LEARNING_STAGE_BLUEPRINTS.map((bp) => {
    const stageModules = logicalModules.filter((m) => m.stageNumber === bp.stageNumber)
    const stageUnits = units.filter((u) => (u.stageNumber || 1) === bp.stageNumber)
    const stageLessons = stageUnits.flatMap((u) => u.lessons || [])
    const firstUnit = stageUnits[0] || null
    const firstLesson = stageLessons[0] || null
    const sampleTopicsEn = stageUnits
      .slice(0, 3)
      .map((u) => stripLeadingModuleNumber(u.titleEn || u.title).replace(/\s*\([^)]*\)\s*$/, ''))
    const sampleTopicsNy = stageUnits
      .slice(0, 3)
      .map((u) => stripLeadingModuleNumber(u.title || u.titleEn))

    return {
      ...bp,
      moduleCount: stageModules.length,
      unitCount: stageUnits.length,
      lessonCount: stageLessons.length,
      modules: stageModules,
      firstUnitId: firstUnit?.id || null,
      firstLessonSlug: firstLesson?.slug || null,
      sampleTopicsEn,
      sampleTopicsNy
    }
  }).filter((st) => st.unitCount > 0)
}
