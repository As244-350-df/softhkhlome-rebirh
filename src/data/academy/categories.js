export const ACADEMY_CATEGORIES = [
  {
    slug: 'programming',
    route: '/learn/programming',
    title: 'Programming Languages',
    chichewaTitle: 'Zilankhulo za Mapulogalamu',
    description:
      'Phunzirani kulemba mapulogalamu kuyambira pachiyambi mpaka luso lapamwamba pogwiritsa ntchito JavaScript, Python, C, C++, Java, PHP, ndi TypeScript.',
    englishSubtitle: 'Master core software programming languages with Chichewa explanations and live coding labs.',
    icon: 'bi-code-slash',
    accentVar: 'var(--color-primary)',
    recommendedOrder: ['python', 'javascript', 'c', 'cpp', 'java', 'php', 'typescript'],
    learningPathSummary: 'Yambani ndi Python kapena JavaScript, kenako mvetsetsani C/C++ memory, ndipo malizitsani ndi TypeScript.'
  },
  {
    slug: 'web-development',
    route: '/learn/web-development',
    title: 'Web Development',
    chichewaTitle: 'Kupanga Mawebusayiti ndi Ma Web Apps',
    description:
      'Phunzirani kupanga mawebusayiti othamanga komanso okongola pa mafoni ndi makompyuta: HTML, CSS, Responsive Design, Bootstrap, React, Vue, Angular, Node.js, Express, ndi REST APIs.',
    englishSubtitle: 'Full-stack frontend and backend web engineering taught for real Malawian client projects.',
    icon: 'bi-globe2',
    accentVar: 'var(--color-accent)',
    recommendedOrder: [
      'html',
      'css',
      'responsive-web-design',
      'bootstrap',
      'react',
      'vue',
      'angular',
      'nodejs',
      'expressjs',
      'rest-apis',
      'full-stack-web-development'
    ],
    learningPathSummary: 'Yambani ndi HTML -> CSS -> Responsive Design -> React -> Node.js/Express -> Full-Stack Deployment.'
  },
  {
    slug: 'databases',
    route: '/learn/databases',
    title: 'Databases & Data Systems',
    chichewaTitle: 'Kasungidwe ka Deta ndi Ma Database',
    description:
      'Dziwani momwe deta imasungidwira, kusanja, ndi kutetezedwa pogwiritsa ntchito SQL, MySQL, PostgreSQL, SQLite, Database Design, Normalisation, Administration, ndi Security.',
    englishSubtitle: 'Relational modeling, normalization, SQL querying, administration, and database security.',
    icon: 'bi-database',
    accentVar: 'var(--color-primary)',
    recommendedOrder: [
      'database-fundamentals',
      'sql',
      'sqlite',
      'postgresql',
      'mysql',
      'database-design',
      'database-normalisation',
      'database-administration',
      'database-security'
    ],
    learningPathSummary: 'Yambani ndi Database Fundamentals -> SQL -> Database Design & Normalisation -> Security.'
  },
  {
    slug: 'computer-science',
    route: '/learn/computer-science',
    title: 'Computer Science Foundations',
    chichewaTitle: 'Sayansi ya Makompyuta (Computer Science)',
    description:
      'Mvetsetsani mmene kompyuta imagwirira ntchito kuchokera pa Binary mpaka CPU, Operating Systems, Algorithms, Data Structures, Networking, Cybersecurity, ndi Artificial Intelligence.',
    englishSubtitle: 'Deep computer science principles inspired by university CS foundations, explained in Chichewa.',
    icon: 'bi-cpu',
    accentVar: 'var(--color-accent)',
    recommendedOrder: [
      'intro-computer-science',
      'computational-thinking',
      'binary-number-systems',
      'hardware-software',
      'computer-architecture',
      'operating-systems',
      'algorithms',
      'data-structures',
      'dsa',
      'oop',
      'functional-programming',
      'computer-networks',
      'internet-technologies',
      'cybersecurity',
      'version-control',
      'software-engineering',
      'software-testing',
      'ai-fundamentals'
    ],
    learningPathSummary: 'Yambani ndi Intro to CS -> Binary -> Architecture -> Algorithms & Data Structures -> Networks & Security.'
  },
  {
    slug: 'computer-literacy',
    route: '/learn/computer-literacy',
    title: 'Additional Computer Skills',
    chichewaTitle: 'Luso la Kompyuta ndi Ofesi',
    description:
      'Luso lofunikira pa ntchito, sukulu, ndi mabizinesi ku Malawi: Computer Literacy, Microsoft Word, Excel, PowerPoint, File Management, Email, Digital Safety, ndi Troubleshooting.',
    englishSubtitle: 'Practical workplace digital fluency, Microsoft Office mastery, and safe internet skills.',
    icon: 'bi-laptop',
    accentVar: 'var(--color-primary)',
    recommendedOrder: [
      'computer-literacy-basics',
      'os-usage',
      'file-management',
      'microsoft-word',
      'microsoft-excel',
      'microsoft-powerpoint',
      'internet-email',
      'digital-safety',
      'basic-troubleshooting'
    ],
    learningPathSummary: 'Yambani ndi Computer Literacy -> File Management -> Word, Excel & PowerPoint -> Digital Safety.'
  }
]

export const DIFFICULTY_TIERS = [
  { id: 'Beginner', chichewaLabel: '1. Oyamba (Beginner)', color: 'var(--color-primary)' },
  { id: 'Intermediate', chichewaLabel: '2. Apakati (Intermediate)', color: 'var(--color-accent)' },
  { id: 'Advanced', chichewaLabel: '3. Apamwamba (Advanced)', color: 'var(--color-primary)' },
  { id: 'Professional', chichewaLabel: '4. Ukadaulo Wogwira Ntchito (Professional)', color: 'var(--color-accent)' }
]
