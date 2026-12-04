import { createLesson } from './curriculumSchema.js'

/**
 * Organizes every course into progressive beginner-to-senior Chapters (Sections)
 * and ensures EVERY course begins with true zero-assumption Introduction modules
 * ("What is X & What is it Used For?" + "How X Works & Your First Code/Step")
 * before moving to Variables/Foundations, Decisions, Collections, Architecture, etc.
 */

const MODULE_GROUP_BLUEPRINTS = {
  programming: [
    {
      id: 'intro',
      order: 1,
      title: 'Gawo 1: Kuyamba ndi {course} — Tanthauzo, Ntchito & Khodi Yoyamba',
      titleEn: 'Module 1: Introduction to {course} — What It Is, Uses & First Code',
      desc: 'Phunzirani chomwe {course} ili, zomwe imapanga m’dziko lenileni, ndi kulemba mzere wanu woyamba wa code popanda mantha.',
      descEn: 'Understand what {course} is, what people build with it in real life, and run your very first working program step by step.'
    },
    {
      id: 'variables-types',
      order: 2,
      title: 'Gawo 2: Data Types, Variables ndi Mawu (Strings)',
      titleEn: 'Module 2: Data Types, Variables & Strings',
      desc: 'Dziwani mitundu ya deta (manambala, mawu/strings, booleans) ndi momwe makompyuta amaisungira m’mabokosi a memory otchedwa variables.',
      descEn: 'Learn core data types (numbers, text strings, booleans) and how computers store values inside labeled memory boxes called variables.'
    },
    {
      id: 'control-flow',
      order: 3,
      title: 'Gawo 3: Ma Operator, Zisankho (if/else) ndi Kubwereza (Loops)',
      titleEn: 'Module 3: Operators, Control Flow (if/else) & Loops',
      desc: 'Phunzitsani pulogalamu yanu kuganiza, kuyerekeza zinthu, ndi kubwereza ntchito zokha pogwiritsa ntchito if/else ndi loops.',
      descEn: 'Teach your program how to compare values, make branching decisions, and repeat tasks automatically with loops.'
    },
    {
      id: 'collections',
      order: 4,
      title: 'Gawo 4: Data Collections — Lists, Arrays, Sets & Dictionaries',
      titleEn: 'Module 4: Data Structures & Collections (Lists, Sets, Maps)',
      desc: 'Konzekerani kusunga mindandanda ya katundu, mayina a ophunzira, ndi ma key-value records mwadongosolo.',
      descEn: 'Organize lists of items, unique sets, and key-value records cleanly instead of juggling dozens of separate variables.'
    },
    {
      id: 'functions-modules',
      order: 5,
      title: 'Gawo 5: Ma Functions, Scope & Zida Zothandiza',
      titleEn: 'Module 5: Functions, Scope & Reusable Packages',
      desc: 'Gawani code yanu m’tizigawo tolingana bwino tomwe mungagwiritse ntchito mobwerezabwereza popanda kubwereza zolemba.',
      descEn: 'Package code into clean, reusable mini-machines (functions) and organize files, packages, and helper libraries.'
    },
    {
      id: 'oop-files',
      order: 6,
      title: 'Gawo 6: Mafailo, Kukonza Zolakwika & Object-Oriented Programming',
      titleEn: 'Module 6: File Handling, Error Safety, Testing & OOP',
      desc: 'Werengani mafailo, tetezani pulogalamu ku zolakwika (try/catch), ndikupanga Classes ndi Objects zoyenera.',
      descEn: 'Read and save files safely, handle unexpected errors gracefully, write tests, and design Classes & Objects.'
    },
    {
      id: 'applied-ecosystem',
      order: 7,
      title: 'Gawo 7: Ntchito Zeniyeni (Web, Databases, Data & Apps)',
      titleEn: 'Module 7: Applied Real-World Libraries, Databases & APIs',
      desc: 'Gwiritsani ntchito luso lanu kupanga ma API, kusunga deta mu database, kujambula ma chart, ndi kumanga ma app enieni.',
      descEn: 'Put your skills to work building real databases, web APIs, data analysis reports, desktop tools, and automation.'
    },
    {
      id: 'senior-architecture',
      order: 8,
      title: 'Gawo 8: Ukadaulo Wapamwamba — Liwiro, Concurrency & Chitetezo',
      titleEn: 'Module 8: Senior Internals, Concurrency, Security & Scale',
      desc: 'Mvetsetsani momwe makina amagwirira ntchito mkati, memory safety, async concurrency, algorithms, ndi chitetezo cha production.',
      descEn: 'Master runtime internals, memory optimization, async concurrency, data structures, profiling, and production security.'
    }
  ],
  'web-development': [
    {
      id: 'intro',
      order: 1,
      title: 'Gawo 1: Kuyamba ndi {course} — Tanthauzo & Khodi Yoyamba',
      titleEn: 'Module 1: Introduction to {course} — How It Works & First Code',
      desc: 'Mvetsetsani chomwe {course} chimachita pa webusayiti ndi kupanga chitsanzo chanu choyamba kuchokera pachiyambi.',
      descEn: 'Understand what {course} does on the web, how browsers or servers run it, and build your very first working example.'
    },
    {
      id: 'core-blocks',
      order: 2,
      title: 'Gawo 2: Zigawo Zoyambira, Ma Tags & Data Types',
      titleEn: 'Module 2: Core Building Blocks, Elements & Data Structures',
      desc: 'Phunzirani zizindikiro, ma tags, kapena zomangira zazikulu zomwe zimapanga tsamba kapena component iliyonse.',
      descEn: 'Learn the essential tags, selectors, components, or routes that every real web page relies on.'
    },
    {
      id: 'layout-state',
      order: 3,
      title: 'Gawo 3: Maonekedwe, Layout, Responsive Grids & State',
      titleEn: 'Module 3: Layouts, Grids, Styling & Component State',
      desc: 'Pangani masamba okongola omwe amagwira ntchito bwino pa foni ndi kompyuta komanso kusintha zinthu pa screen.',
      descEn: 'Design clean layouts that adapt smoothly on phones and laptops, and manage dynamic UI state cleanly.'
    },
    {
      id: 'forms-interaction',
      order: 4,
      title: 'Gawo 4: Ma Forms, Zochitika za Wogwiritsa Ntchito & Validation',
      titleEn: 'Module 4: Forms, Events, User Input & Routing',
      desc: 'Landirani mayankho a anthu kudzera m’ma forms, tetezani zolakwika za kulowetsa deta, ndi kulumikiza masamba.',
      descEn: 'Handle clicks, forms, validation, navigation routes, and user feedback without confusing errors.'
    },
    {
      id: 'apis-data',
      order: 5,
      title: 'Gawo 5: Ma API, Kusintha Deta & Kulumikizana ndi Seva',
      titleEn: 'Module 5: Data Fetching, APIs, Middleware & Composition',
      desc: 'Tumizani ndi kulandira deta kuchokera ku seva kapena database ndikugwirizanitsa zigawo zingapo pamodzi.',
      descEn: 'Fetch and save data across servers and clients cleanly with structured endpoints, middleware, and hooks.'
    },
    {
      id: 'senior-web',
      order: 6,
      title: 'Gawo 6: Liwiro, Accessibility, Testing & Chitetezo pa Production',
      titleEn: 'Module 6: Performance, Accessibility, Testing & Production Security',
      desc: 'Konzekerani mawebusayiti othamanga, otetezedwa ku XSS/CSRF, omwe aliyense angagwiritse ntchito mosavuta.',
      descEn: 'Optimize speed, keyboard/screen-reader accessibility, automated testing, SEO, and production security.'
    }
  ],
  databases: [
    {
      id: 'intro',
      order: 1,
      title: 'Gawo 1: Kuyamba ndi {course} — Kodi Database Ndi Chiyani?',
      titleEn: 'Module 1: Introduction to {course} — Databases & First Query',
      desc: 'Mvetsetsani chifukwa chomwe mabizinesi amafunikira {course} m’malo mwa zolemba zamba ndi kuyesa funso lanu loyamba.',
      descEn: 'See why apps use {course} instead of scattered files, understand tables & rows simply, and run your first query.'
    },
    {
      id: 'tables-queries',
      order: 2,
      title: 'Gawo 2: Data Types, Matebulo & Kuwerenga Deta (SELECT & WHERE)',
      titleEn: 'Module 2: Data Types, Tables & Reading Records Cleanly',
      desc: 'Dziwani mitundu ya deta (nambala, mawu, masiku), momwe matebulo amamangidwira, ndi kusefa mizere yomwe mukufuna.',
      descEn: 'Learn how rows, columns, and data types work, and how to fetch, filter, and sort exact records.'
    },
    {
      id: 'joins-aggregation',
      order: 3,
      title: 'Gawo 3: Kulumikiza Matebulo (JOIN) & Kuwerengera Chiwerengero',
      titleEn: 'Module 3: Relationships, JOINs, Grouping & Summaries',
      desc: 'Lumikizani matebulo osiyanasiyana (monga Makasitomala ndi Maoda) ndi kuwerengera malonda onse mwachangu.',
      descEn: 'Connect related tables together with Primary/Foreign Keys and compute sums, counts, and averages.'
    },
    {
      id: 'design-normalisation',
      order: 4,
      title: 'Gawo 4: Kapangidwe Koyera ka Database & Normalisation',
      titleEn: 'Module 4: Clean Schema Design, Constraints & Normalisation',
      desc: 'Pewani kubwerezabwereza deta kapena kusokoneza ma adilesi pogwiritsa ntchito 1NF, 2NF, 3NF ndi constraints.',
      descEn: 'Design clean tables using 1NF, 2NF, and 3NF rules so updates stay fast and data never contradicts itself.'
    },
    {
      id: 'indexing-transactions',
      order: 5,
      title: 'Gawo 5: Ma Indexes, Liwiro & Transactions (ACID)',
      titleEn: 'Module 5: Indexes, Query Tuning & Safe ACID Transactions',
      desc: 'Fulumizitsani ma queries pa deta yayikulu ndi kuonetsetsa kuti kutumiza ndalama sikusowa pakati.',
      descEn: 'Speed up lookups using indexes and protect multi-step updates with atomic ACID transactions.'
    },
    {
      id: 'admin-security',
      order: 6,
      title: 'Gawo 6: Backups, Chitetezo & Kasamalidwe ka Production',
      titleEn: 'Module 6: Backups, Security Hardening & DBA Operations',
      desc: 'Tetezani deta ku SQL injection, ikani ma permissions oyenera, ndi kusunga ma backups otetezedwa.',
      descEn: 'Defend against SQL injection, manage least-privilege roles, test backups, and operate reliable databases.'
    }
  ],
  'computer-science': [
    {
      id: 'intro',
      order: 1,
      title: 'Gawo 1: Kuyamba ndi {course} — Tanthauzo Losavuta & Ntchito Zake',
      titleEn: 'Module 1: Introduction to {course} — Plain Definition & First Example',
      desc: 'Yambani pachiyambi popanda kudziwa kalikonse: tanthauzo losavuta la {course}, chifukwa chake chikufunika, ndi chitsanzo choyamba.',
      descEn: 'Start {course} from zero: plain everyday definition, why engineers rely on this topic, and your first hands-on example.'
    },
    {
      id: 'core-foundations',
      order: 2,
      title: 'Gawo 2: Mfundo Zoyambira, Data Types & Momwe Zimagwirira Ntchito',
      titleEn: 'Module 2: Core Foundations, Data Representation & Mental Models',
      desc: 'Mvetsetsani zigawo zazikulu, malamulo oyambira, ndi momwe mfundozo zimayendera sitepe ndi sitepe.',
      descEn: 'Build rock-solid intuition for core building blocks, data types, and how each piece behaves step by step.'
    },
    {
      id: 'mechanisms-patterns',
      order: 3,
      title: 'Gawo 3: Zomangamanga, Ma Algorithm & Njira Zogwirira Ntchito',
      titleEn: 'Module 3: Core Mechanisms, Structures & Problem Solving',
      desc: 'Gwiritsani ntchito mfundozi pokonza mavuto enieni, kusanthula deta, ndi kupanga zisankho zolondola.',
      descEn: 'Apply core structures, algorithms, or protocols to solve practical problems and compare trade-offs.'
    },
    {
      id: 'applied-systems',
      order: 4,
      title: 'Gawo 4: Kugwiritsa Ntchito pa Machitidwe Enieni & Kuyesa',
      titleEn: 'Module 4: Applied Engineering, Tooling & Verification',
      desc: 'Onani momwe zipangizo, ma network, ndi mapulogalamu amagwirira ntchito pamodzi m’mabizinesi ndi pa intaneti.',
      descEn: 'Bridge theory with real tools, diagnostics, debugging workflows, and scalable system behavior.'
    },
    {
      id: 'senior-cs',
      order: 5,
      title: 'Gawo 5: Ukadaulo Wapamwamba, Kudalirika & Chitetezo',
      titleEn: 'Module 5: Senior Architecture, Optimization & Security',
      desc: 'Dziwani zozama za performance, concurrency, fault tolerance, ndi chitetezo cha akatswiri apamwamba.',
      descEn: 'Deep dive into senior-level performance optimization, reliability, edge cases, and threat defense.'
    }
  ],
  'computer-literacy': [
    {
      id: 'intro',
      order: 1,
      title: 'Gawo 1: Kuyamba ndi {course} — Kudziwa Chidachi & Ntchito Yoyamba',
      titleEn: 'Module 1: Introduction to {course} — What It Does & First Task',
      desc: 'Yambani pang’onopang’ono: dziwani mawonekedwe a {course}, ntchito zake, ndi kuchita ntchito yanu yoyamba mosavuta.',
      descEn: 'Start {course} gently with a clear tour of what it does, everyday office uses, and your very first completed task.'
    },
    {
      id: 'essentials',
      order: 2,
      title: 'Gawo 2: Maluso Ofunikira Tsiku ndi Tsiku & Data Formats',
      titleEn: 'Module 2: Essential Everyday Skills, Formats & Shortcuts',
      desc: 'Phunzirani zomwe zimagwiritsidwa ntchito nthawi zonse ku ofesi, ku sukulu, kapena pa bizinesi yanu.',
      descEn: 'Master core data types, formatting, navigation, formulas, files, or safety habits used every single day.'
    },
    {
      id: 'intermediate-workflows',
      order: 3,
      title: 'Gawo 3: Kugwira Ntchito Mwachangu, Kukonza & Kulumikizana',
      titleEn: 'Module 3: Smarter Organization, Logic & Collaboration',
      desc: 'Pezani njira zochepetsera nthawi pogwiritsa ntchito ma templates, formulas, ma folders, ndi zida za pa intaneti.',
      descEn: 'Work faster and avoid mistakes with structured templates, logical formulas, clean layouts, and cloud sharing.'
    },
    {
      id: 'advanced-mastery',
      order: 4,
      title: 'Gawo 4: Luso Lapamwamba, Malipoti & Kuthetsa Mavuto',
      titleEn: 'Module 4: Advanced Automation, Reporting & Problem Solving',
      desc: 'Pangani malipoti odabwitsa, konzani mavuto obwera pa kompyuta, ndi kugwiritsa ntchito zida zamphamvu.',
      descEn: 'Build polished reports, lookup tables, interactive presentations, or step-by-step troubleshooting routines.'
    },
    {
      id: 'pro-safety',
      order: 5,
      title: 'Gawo 5: Ukadaulo wa Ofesi, Backups & Chitetezo',
      titleEn: 'Module 5: Professional Workflows, Backups & Digital Safety',
      desc: 'Tetezani mafailo anu ku mabala, konzani ma backup odalirika, ndi kugwira ntchito ngati katswiri wa ofesi.',
      descEn: 'Protect sensitive work with reliable backups, strong privacy habits, and top-tier workplace workflows.'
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

function classifyModuleSection(course, mod) {
  const cat = course.category || 'programming'
  const prefix = `${course.slug || ''}-mod-`
  const cleanId = (mod.id || '').startsWith(prefix) ? (mod.id || '').slice(prefix.length) : (mod.id || '')
  const slugBlob = [
    cleanId,
    mod.titleEn || '',
    mod.title || '',
    ...(mod.lessons || []).map((l) => `${l.slug || ''} ${l.titleEn || ''}`)
  ]
    .join(' ')
    .toLowerCase()

  const tier = mod.tier || 'Intermediate'
  const isBeginnerOrFoundational = tier === 'Beginner'

  if (mod.__isBeginnerAnchor || mod.sectionId === 'intro') {
    return 'intro'
  }

  if (cat === 'programming') {
    if (
      isBeginnerOrFoundational &&
      /(^|\b)(what-is|what is|interpreter|repl|pep8|pep-8|hello-world|getting-started|doctype)(\b|$)/.test(slugBlob) &&
      !/(variables|lists|dicts|oop|loops|functions|async)/.test(slugBlob)
    ) {
      return 'intro'
    }
    if (tier === 'Professional' && /(checklist|supply-chain|architecture|internals|security|optimization|memory-safety|profiling|event-loop|concurrency)/.test(slugBlob)) {
      return 'senior-architecture'
    }
    // Check applied ecosystem BEFORE variables-types so NumPy/SQLite/Django don't slip into Section 2
    if (/(numpy|pandas|scipy|matplotlib|tkinter|turtle|django|fastapi|playwright|sqlite|mysql|mongodb|dom|fetch|browser|http|cookie|session|pdo)/.test(slugBlob)) {
      return 'applied-ecosystem'
    }
    if (/(basics-and-variables|variables|data-type|datatype|numbers|precision|casting|truthiness|string|fstring|f-string|template-literal|primitive|coercion|types-and-interfaces|structural-typing|unknown-never|type-inference|strictnull)/.test(slugBlob)) {
      return 'variables-types'
    }
    if (/(operator|control-flow|if-else|if\/else|match-case|switch|loop|while|for-of|range-enumerate|shortcircuit|narrowing|discriminated)/.test(slugBlob)) {
      return 'control-flow'
    }
    if (/(list|tuple|set|dict|array|collection|json|destructuring|spread|map-set|weakmap|enum|structuredclone)/.test(slugBlob)) {
      return 'collections'
    }
    if (/(file-handling|pathlib|csv|exception|error-handling|try-except|\boop\b|\bclasses\b|dunder|dataclass|property|descriptor|inheritance|encapsulation|pytest|unit-testing)/.test(slugBlob)) {
      return 'oop-files'
    }
    if (/(function|arrow|lambda|scope|closure|args|kwargs|iterator|generator|yield|module|esm|venv|pip|regex|datetime|intl|typing|type-hints|generic|utility-type|overload|this-call|prototype|stdlib|math-random)/.test(slugBlob)) {
      return 'functions-modules'
    }
    if (/(file|class|error|try|test|mock)/.test(slugBlob)) {
      return 'oop-files'
    }
    if (tier === 'Beginner') return 'variables-types'
    if (tier === 'Intermediate') return 'functions-modules'
    if (tier === 'Advanced') return 'oop-files'
    return 'senior-architecture'
  }

  if (cat === 'web-development') {
    if (isBeginnerOrFoundational && /(what-is|what is|doctype|head-seo|metadata|how-the-web)/.test(slugBlob)) {
      return 'intro'
    }
    if (/(performance|lighthouse|cls|web-vitals|accessibility|wai-aria|xss|csrf|security|testing|playwright|jest)/.test(slugBlob) && (tier === 'Advanced' || tier === 'Professional')) {
      return 'senior-web'
    }
    if (/(api|fetch|http|rest|express|node|middleware|database|prisma|auth|jwt|upload|websocket|graphql|ssr|hydration)/.test(slugBlob)) {
      return 'apis-data'
    }
    if (/(form|input|validation|event|click|routing|router|controlled|uncontrolled)/.test(slugBlob)) {
      return 'forms-interaction'
    }
    if (/(flexbox|grid|layout|display|background|border|media-quer|container-quer|fluid|usestate|state|reactive|signal|pinia|card|navbar|modal|accordion)/.test(slugBlob)) {
      return 'layout-state'
    }
    if (/(semantic-html|heading|text-formatting|link|image|selector|specificity|cascade|box-model|unit|color|typography|jsx|component|props|template|breakpoint|mobile-first|entities)/.test(slugBlob)) {
      return 'core-blocks'
    }
    if (tier === 'Beginner') return 'core-blocks'
    if (tier === 'Intermediate') return 'layout-state'
    if (tier === 'Advanced') return 'apis-data'
    return 'senior-web'
  }

  if (cat === 'databases') {
    if (isBeginnerOrFoundational && /(what-is|what is|overview|fundamentals-intro|offline-first)/.test(slugBlob)) {
      return 'intro'
    }
    // Check advanced locking/transactions/security BEFORE basic SELECT matching
    if (/(backup|pitr|restore|rls|row-level|sql-injection|privilege|role|security|hardening|audit)/.test(slugBlob)) {
      return 'admin-security'
    }
    if (/(index|explain|analyze|mvcc|transaction|acid|pessimistic|skip-locked|for-update|lock|isolation|partition|tuning|vacuum)/.test(slugBlob)) {
      return 'indexing-transactions'
    }
    if (/(design|er-relationship|1nf|2nf|3nf|bcnf|normalis|schema|foreign-key|primary-key)/.test(slugBlob)) {
      return 'design-normalisation'
    }
    if (/(join|aggregate|count|sum|avg|group-by|having|subquery|cte|window)/.test(slugBlob)) {
      return 'joins-aggregation'
    }
    if (/(select|where|order|limit|distinct|null|coalesce|like|in-between|case-when|data-type|create-table|constraint|formatting-standards)/.test(slugBlob)) {
      return 'tables-queries'
    }
    if (tier === 'Beginner') return 'tables-queries'
    if (tier === 'Intermediate') return 'joins-aggregation'
    if (tier === 'Advanced') return 'indexing-transactions'
    return 'admin-security'
  }

  if (cat === 'computer-science') {
    if (isBeginnerOrFoundational && /(what-is|what is|four-pillars|hello-world)/.test(slugBlob)) {
      return 'intro'
    }
    if (tier === 'Beginner') return 'core-foundations'
    if (tier === 'Intermediate') return 'mechanisms-patterns'
    if (tier === 'Advanced') return 'applied-systems'
    return 'senior-cs'
  }

  // computer-literacy
  if (isBeginnerOrFoundational && /(what-is|what is|desktop|workspace|workbook|browsers|folders|systematic-diagnosis)/.test(slugBlob)) {
    return 'intro'
  }
  if (tier === 'Beginner') return 'essentials'
  if (tier === 'Intermediate') return 'intermediate-workflows'
  if (tier === 'Advanced') return 'advanced-mastery'
  return 'pro-safety'
}

function getModulePriorityWithinSection(course, mod) {
  const prefix = `${course.slug || ''}-mod-`
  const cleanId = (mod.id || '').startsWith(prefix) ? (mod.id || '').slice(prefix.length) : (mod.id || '')
  const slugBlob = [cleanId, mod.titleEn || '', ...(mod.lessons || []).map((l) => l.slug || '')].join(' ').toLowerCase()

  if (mod.__isBeginnerAnchor) return 0

  const tierBase = { Beginner: 0, Intermediate: 100, Advanced: 200, Professional: 300 }[mod.tier] ?? 150

  let sub = 50
  if (/(what-is|what is)/.test(slugBlob)) sub = 1
  else if (/(first|hello|interpreter|repl|doctype|workbook|worksheet|desktop|workspace|select-projection|select-from)/.test(slugBlob)) sub = 4
  else if (/(pep8|formatting-standards|comments|setup|alignment|fill-handle|flash-fill)/.test(slugBlob)) sub = 8
  else if (/(basics-and-variables|variables|primitive|coercion|data-type|text-vs-numbers|cell-locking|where)/.test(slugBlob)) sub = 12
  else if (/(numbers|precision|casting|truthiness|essential-functions|sum|average|heading|link|image|order-by|distinct)/.test(slugBlob)) sub = 16
  else if (/(string|fstring|f-string|template|text-formatting|inline-text|structured-tables|handling-null|coalesce)/.test(slugBlob)) sub = 20
  else if (/(operator|comparison|control-flow|if-else|if\/else|conditional-logic|sumifs|create-table)/.test(slugBlob)) sub = 24
  else if (/(match-case|switch|case-when|conditional-formatting|cleaning-dirty)/.test(slugBlob)) sub = 28
  else if (/(while|for|loop|range-enumerate)/.test(slugBlob)) sub = 32

  return tierBase + sub
}

function stripLeadingModuleNumber(title = '') {
  return title
    .replace(/^Module\s+\d+\s*[:—-]\s*/i, '')
    .replace(/^Gawo\s+\d+\s*[:—-]\s*/i, '')
    .replace(/^Unit\s+\d+\s*[:—-]\s*/i, '')
    .trim()
}

function interpolateCourseName(template = '', courseName = '', lang = 'en') {
  const short = getShortCourseName(courseName)
  let out = String(template || '').replace(/\{course\}/g, short || courseName || 'this subject')
  // Renumber placeholder Module N / Gawo N cleanly after sequential pass
  if (lang === 'ny') return out
  return out
}

export function organizeCourseIntoChapters(course, rawModules) {
  const cat = course.category || 'programming'
  const blueprints = MODULE_GROUP_BLUEPRINTS[cat] || MODULE_GROUP_BLUEPRINTS.programming
  const bpMap = new Map(blueprints.map((bp) => [bp.id, bp]))

  const courseNameNy = getShortCourseName(course.title || 'Phunziroli')
  const courseNameEn = getShortCourseName(course.en?.title || course.title || 'This Course')

  const uses = getCourseUses(course)
  const modules = [...(rawModules || [])]

  // Only skip anchor injection if the VERY FIRST module already explicitly answers "What is <course>"
  const firstModLessons = modules[0]?.lessons || []
  const alreadyStartsWithWhatIs = firstModLessons.some((l) => /^what-is|^intro-what-is/i.test(l.slug || ''))

  if (!alreadyStartsWithWhatIs) {
    modules.unshift(buildBeginnerIntroModule(course, uses))
  }

  // Classify every unit into its logical Module
  const annotated = modules.map((mod, idx) => {
    const secId = classifyModuleSection(course, mod)
    const bp = bpMap.get(secId) || blueprints[0]
    const priority = getModulePriorityWithinSection(course, mod)
    return {
      mod,
      secOrder: bp.order,
      bp,
      priority,
      origIdx: idx
    }
  })

  // Stable pedagogical sort: Module Order -> Within-Module Priority -> Original order
  annotated.sort((a, b) => {
    if (a.secOrder !== b.secOrder) return a.secOrder - b.secOrder
    if (a.priority !== b.priority) return a.priority - b.priority
    return a.origIdx - b.origIdx
  })

  // Compute contiguous 1..M sequential numbering for populated logical Modules
  const seqMap = new Map()
  let nextSeq = 1
  for (const entry of annotated) {
    if (!seqMap.has(entry.bp.id)) {
      seqMap.set(entry.bp.id, nextSeq++)
    }
  }

  // Renumber sequentially 1..N with rich logical Module metadata attached
  return annotated.map((entry, idx) => {
    const num = idx + 1
    const { mod, bp } = entry
    const seqOrder = seqMap.get(bp.id) || bp.order
    const cleanEn = stripLeadingModuleNumber(mod.__cleanTitleEn || mod.titleEn || mod.title)
    const cleanNy = stripLeadingModuleNumber(mod.__cleanTitleNy || mod.title || mod.titleEn)

    const tierSuffixNy =
      mod.__tierPrefix && !cleanNy.includes(`(${mod.__tierPrefix})`)
        ? ` (${mod.__tierPrefix})`
        : ''

    const modGroupTitleNy = interpolateCourseName(bp.title, courseNameNy, 'ny').replace(/^Gawo\s+\d+:/i, `Gawo ${seqOrder}:`)
    const modGroupTitleEn = interpolateCourseName(bp.titleEn, courseNameEn, 'en').replace(/^Module\s+\d+:/i, `Module ${seqOrder}:`)
    const modGroupDescNy = interpolateCourseName(bp.desc, courseNameNy, 'ny')
    const modGroupDescEn = interpolateCourseName(bp.descEn, courseNameEn, 'en')

    return {
      ...mod,
      order: num,
      sectionId: bp.id,
      sectionOrder: seqOrder,
      sectionTitle: modGroupTitleNy,
      sectionTitleEn: modGroupTitleEn,
      sectionDesc: modGroupDescNy,
      sectionDescEn: modGroupDescEn,
      moduleGroupId: bp.id,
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
