import { createCourse, createLesson } from './curriculumSchema.js'

export const DATABASE_COURSES = [
  // 1. DATABASE FUNDAMENTALS
  createCourse({
    slug: 'database-fundamentals',
    category: 'databases',
    title: 'Database Fundamentals',
    chichewaTitle: 'Maziko a Ma Database (Relational & NoSQL)',
    tagline: 'Momwe deta imasungidwira mwadongosolo, Primary Keys, Foreign Keys, ndi ACID.',
    description: 'Phunzirani kusiyana kwa files wamba ndi Databases, tables, rows, columns, keys, ndi ACID transactions.',
    icon: 'bi-database',
    sandboxType: 'sql',
    estimatedHours: 18,
    prerequisites: ['Basic Computer Literacy'],
    objectives: ['Kumvetsa Tables, Rows, ndi Columns.', 'Kusiyanitsa Primary Key ndi Foreign Key.', 'Kumvetsa ACID properties.'],
    relatedCourses: ['sql', 'database-design', 'database-normalisation'],
    sourceIds: ['postgres-mysql-sqlite', 'sqlbolt'],
    capstoneProject: {
      title: 'Mapu a Deta ya Sukulu ya Sekondale',
      scenario: 'Konzani tables za ophunzira ndi malonda ndikuonetsa ma keys pakati pawo.',
      requirements: ['Primary key pa row iliyonse', 'Foreign key ophunzira_id'],
      deliverables: ['schema-overview.sql']
    },
    modules: [
      {
        id: 'dbf-all',
        tier: 'Beginner',
        title: 'Gawo 1–4: Tables, Keys, ACID & Query Exploration',
        lessons: [
          createLesson({
            slug: 'tables-keys-acid',
            title: 'Tables, Primary Keys, Foreign Keys ndi ACID',
            level: 'Beginner',
            duration: '22 min',
            sandboxType: 'sql',
            introduction: 'Database ndi malo osungira deta mwadongosolo kuti izipezeka msanga komanso popanda kusokonekera. M’malo mosunga mu Excel sheet imodzi yosokonezeka, ma relational databases amagwiritsa ntchito matebulo olumikizidwa ndi Keys.',
            objectives: ['Kuona matebulo mu database ndi SHOW TABLES.', 'Kumvetsa Primary Key vs Foreign Key.'],
            prerequisites: ['Palibe'],
            explanationSections: [{ heading: 'ACID (Atomicity, Consistency, Isolation, Durability)', body: 'Mukatumiza ndalama pa Airtel Money kapena banki, ACID imatsimikizira kuti ndalama zikachoka kwa inu, ziyenera kufikadi kwa wina kapena zonse zibwerere ngati pali vuto.' }],
            terminology: [
              { term: 'Primary Key (PK)', english: 'Primary Key', chichewa: 'Nambala yapadera (id) yodziwira mzere uliwonse mu tebulo popanda kufanana ndi wina.' },
              { term: 'Foreign Key (FK)', english: 'Foreign Key', chichewa: 'Column yomwe imaloza ku Primary Key ya tebulo lina (mwachitsanzo ophunzira_id).' }
            ],
            syntaxNotes: 'SHOW TABLES; SELECT * FROM ophunzira;',
            codeExample: `SHOW TABLES;`,
            lineByLine: [{ line: 'SHOW TABLES;', meaning: 'Imawonetsa matebulo onse amene alipo mu database ya sandbox.' }],
            expectedOutput: 'Tebulo lowonetsa ophunzira, malonda, ndi zaulimi.',
            practicalDemo: { scenarioTitle: 'Kufufuza Tebulo la Ophunzira', steps: ['Yendetsani SELECT * FROM ophunzira;'], code: `SELECT * FROM ophunzira;` },
            commonMistakes: ['Kusafotokoza Primary Key zomwe zimapangitsa anthu awiri kukhala ndi ID yofanana.'],
            troubleshooting: [{ symptom: 'Table does not exist', cause: 'Dzina la tebulo lili ndi typo.', fix: 'Yendetsani SHOW TABLES kuona mayina olondola.' }],
            exercises: [{ prompt: 'Onani mizere yonse ya mu tebulo la zaulimi.', solution: `SELECT * FROM zaulimi;` }],
            quiz: [{ question: 'Kodi Primary Key imachita chiyani?', options: ['Imasankha mtundu wa font', 'Imazindikiritsa mzere uliwonse mwapadera (unique)', 'Imachotsa tebulo'], correctIndex: 1, explanation: 'Primary Key imatsimikizira kuti palibe duplicate records.' }],
            assessment: { title: 'ACID Comprehension', prompt: 'Fotokozani tanthauzo la Atomicity mu bank transaction.', passingCriteria: ['All-or-nothing execution'] },
            furtherReading: ['PostgreSQL Docs: Relational Model Concepts'],
            references: [{ label: 'PostgreSQL Official Documentation', url: 'https://www.postgresql.org/docs/', type: 'Technical Reference' }]
          })
        ]
      }
    ]
  }),

  // 2. SQL
  createCourse({
    slug: 'sql',
    category: 'databases',
    title: 'SQL',
    chichewaTitle: 'SQL: Queries, Joins, Aggregation & CRUD',
    tagline: 'Chilankhulo chodziwika chokambirana ndi databases: SELECT, WHERE, JOIN, ndi GROUP BY.',
    description: 'Phunzirani SQL kuyambira SELECT ndi WHERE mpaka INNER/LEFT JOIN, GROUP BY aggregations, ndi INSERT/UPDATE/DELETE.',
    icon: 'bi-filetype-sql',
    sandboxType: 'sql',
    estimatedHours: 30,
    prerequisites: ['Database Fundamentals'],
    objectives: ['Kulemba SELECT ... WHERE ... ORDER BY.', 'Kugwiritsa ntchito SUM, COUNT, AVG ndi GROUP BY.', 'Kulumikiza matebulo ndi INNER JOIN.'],
    relatedCourses: ['postgresql', 'mysql', 'sqlite', 'database-design'],
    sourceIds: ['sqlbolt', 'postgres-mysql-sqlite', 'w3schools'],
    capstoneProject: {
      title: 'SQL Sales & Harvest Reporting System',
      scenario: 'Lembani SQL queries zowerengera malonda onse a wophunzira aliyense mu MWK ndi kupeza zokolola za mbeu.',
      requirements: ['JOIN pakati pa ophunzira ndi malonda', 'SUM(mtengo_mwk) ndi GROUP BY'],
      deliverables: ['reports.sql']
    },
    modules: [
      {
        id: 'sql-beginner',
        tier: 'Beginner',
        title: 'Gawo 1: Oyamba — SELECT, WHERE & ORDER BY',
        lessons: [
          createLesson({
            slug: 'select-where',
            title: 'SQL SELECT, WHERE ndi ORDER BY',
            level: 'Beginner',
            duration: '22 min',
            sandboxType: 'sql',
            introduction: 'SQL (Structured Query Language) imatithandiza kufunsa mafunso ku database. Timagwiritsa ntchito SELECT posankha columns, FROM posankha tebulo, WHERE posefa mizere, ndi ORDER BY posanja zotsatira.',
            objectives: ['Kusankha columns zenizeni.', 'Kusefa pogwiritsa ntchito WHERE ndi =, >, LIKE.'],
            prerequisites: ['Database Fundamentals'],
            explanationSections: [{ heading: 'Kuchita Filter Msanga', body: 'M’malo motenga zinthu 10,000, WHERE mzinda = \'Lilongwe\' imangobweza ophunzira a ku Lilongwe okha.' }],
            terminology: [{ term: 'Query', english: 'SQL Query', chichewa: 'Funso kapena lamulo lolamula database kubweza kapena kusintha deta.' }],
            syntaxNotes: "SELECT dzina, mphambu FROM ophunzira WHERE mzinda = 'Lilongwe' ORDER BY mphambu DESC;",
            codeExample: `SELECT dzina, mzinda, mphambu
FROM ophunzira
WHERE mphambu >= 80
ORDER BY mphambu DESC;`,
            lineByLine: [
              { line: 'SELECT dzina, mzinda, mphambu', meaning: 'Imasankha ma columns atatu okha.' },
              { line: 'WHERE mphambu >= 80', meaning: 'Imasunga ophunzira okha amene apeza 80 kapena kuposerapo.' },
              { line: 'ORDER BY mphambu DESC;', meaning: 'Imayika wapamwamba pamwamba (Descending).' }
            ],
            expectedOutput: 'Tebulo la ophunzira apamwamba osanjidwa kuchoka pa 95 kutsika.',
            practicalDemo: { scenarioTitle: 'Kufufuza Mbeu za ku Kasungu', steps: ['Yesani query pa tebulo la zaulimi.'], code: `SELECT mbeu, boma, matumba_50kg FROM zaulimi WHERE matumba_50kg > 80;` },
            commonMistakes: ['Kugwiritsa ntchito double quotes pa string literals mu SQL m’malo mwa single quotes \'Lilongwe\'.'],
            troubleshooting: [{ symptom: 'Syntax error pafupi ndi WHERE', cause: 'ORDER BY inaikidwa patsogolo pa WHERE.', fix: 'Nthawi zonse lembani: SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT.' }],
            exercises: [{ prompt: 'Sankhani ophunzira onse amene ali mu kalasi ya Form 4.', solution: `SELECT dzina, mzinda, mphambu FROM ophunzira WHERE kalasi = 'Form 4';` }],
            quiz: [{ question: 'Kodi DESC mu ORDER BY imatanthauza chiyani?', options: ['Kuchoka pa chaching’ono kupita ku chachikulu', 'Kuchoka pa chachikulu kutsika ku chaching’ono', 'Kuchotsa zotsatira'], correctIndex: 1, explanation: 'DESC (Descending) imayika zinthu kuchoka pamwamba kutsika.' }],
            assessment: { title: 'Filter Query Check', prompt: 'Pezani malonda onse oposa MWK 10,000.', passingCriteria: ['WHERE mtengo_mwk > 10000'] },
            furtherReading: ['SQLBolt Lessons 1-4'],
            references: [{ label: 'PostgreSQL SELECT Reference', url: 'https://www.postgresql.org/docs/current/sql-select.html', type: 'Technical Reference' }]
          })
        ]
      },
      {
        id: 'sql-intermediate',
        tier: 'Intermediate',
        title: 'Gawo 2–4: Joins, Aggregations & CRUD Operations',
        lessons: [
          createLesson({
            slug: 'joins-and-aggregations',
            title: 'INNER JOIN, COUNT, SUM & GROUP BY',
            level: 'Intermediate',
            duration: '28 min',
            sandboxType: 'sql',
            introduction: 'Mphamvu yeniyeni ya SQL ili pakulumikiza matebulo (JOIN) ndi kuwerengera ziwerengero za mabizinesi monga SUM() ndi COUNT() pogwiritsa ntchito GROUP BY.',
            objectives: ['Kulumikiza ophunzira ndi malonda awo pogwiritsa ntchito INNER JOIN.', 'Kuwerengera total revenue ndi SUM().'],
            prerequisites: ['SELECT & WHERE'],
            explanationSections: [{ heading: 'Kugwirizanitsa Matebulo ndi JOIN', body: 'Tebulo la malonda lili ndi ophunzira_id. Pogwiritsa ntchito INNER JOIN ophunzira ON malonda.ophunzira_id = ophunzira.id, tikuona dzina la munthu yemwe wagula chinthu chilichonse.' }],
            terminology: [{ term: 'Aggregation', english: 'SQL Aggregate Functions', chichewa: 'Ma functions monga SUM, AVG, COUNT, MIN, MAX omwe amawerengera zotsatira kuchokera ku mizere yambiri.' }],
            syntaxNotes: 'SELECT a.dzina, SUM(b.mtengo_mwk) FROM ophunzira a INNER JOIN malonda b ON a.id = b.ophunzira_id GROUP BY a.dzina;',
            codeExample: `SELECT ophunzira.dzina, malonda.chinthu, malonda.mtengo_mwk
FROM malonda
INNER JOIN ophunzira ON malonda.ophunzira_id = ophunzira.id
ORDER BY malonda.mtengo_mwk DESC;`,
            lineByLine: [{ line: 'INNER JOIN ophunzira ON malonda.ophunzira_id = ophunzira.id', meaning: 'Imalumikiza mzere uliwonse wa malonda ndi wophunzira yemwe anagula.' }],
            expectedOutput: 'Mndandanda wa katundu wogulidwa pamodzi ndi mayina a ophunzira.',
            practicalDemo: { scenarioTitle: 'Kuwerengera Ndalama Zonse za Malonda', steps: ['Gwiritsani ntchito SUM(mtengo_mwk) ndi COUNT(*).'], code: `SELECT COUNT(*) AS zogulitsa_zonse, SUM(mtengo_mwk) AS ndalama_zonse_mwk FROM malonda;` },
            commonMistakes: ['Kusankha column yomwe siili mu GROUP BY kapena aggregate function.'],
            troubleshooting: [{ symptom: 'Duplicate rows mu JOIN', cause: 'ON condition ikufanana ndi mizere yochuluka.', fix: 'Onetsetsani Primary Key = Foreign Key.' }],
            exercises: [{ prompt: 'Werengerani avareji ya mphambu za ophunzira pa mzinda uliwonse pogwiritsa ntchito GROUP BY mzinda.', solution: `SELECT mzinda, AVG(mphambu) AS avareji FROM ophunzira GROUP BY mzinda;` }],
            quiz: [{ question: 'Ndi clause iti yomwe imagwiritsidwa ntchito ndi SUM() kapena COUNT() kuti ipatule magulu?', options: ['ORDER BY', 'GROUP BY', 'LIMIT'], correctIndex: 1, explanation: 'GROUP BY imagawa mizere m’magulu isanawerengere aggregates.' }],
            assessment: { title: 'Revenue by City Query', prompt: 'Lembani query yowerengera chiwerengero cha ophunzira ku Lilongwe vs Blantyre.', passingCriteria: ['Uses GROUP BY mzinda and COUNT(*)'] },
            furtherReading: ['PostgreSQL Joins & Aggregates'],
            references: [{ label: 'PostgreSQL Tutorial: Joins', url: 'https://www.postgresql.org/docs/current/tutorial-join.html', type: 'Technical Reference' }]
          })
        ]
      }
    ]
  }),

  // 3. MYSQL
  createCourse({
    slug: 'mysql',
    category: 'databases',
    title: 'MySQL',
    chichewaTitle: 'MySQL: InnoDB, Stored Schemas & PHP/Node Integration',
    tagline: 'Relational database yodziwika kwambiri ya web hosting, WordPress, ndi e-commerce.',
    description: 'Phunzirani MySQL data types, InnoDB foreign keys, constraints, backups ndi mysqldump, ndi optimization.',
    icon: 'bi-database-check',
    sandboxType: 'sql',
    estimatedHours: 24,
    prerequisites: ['SQL Basics'],
    objectives: ['Kupanga MySQL tables ndi constraints (NOT NULL, UNIQUE).', 'Kumvetsa InnoDB transactions ndi backups.'],
    relatedCourses: ['sql', 'php', 'postgresql'],
    sourceIds: ['postgres-mysql-sqlite', 'sqlbolt', 'w3schools'],
    capstoneProject: {
      title: 'Schema ya E-Commerce mu MySQL',
      scenario: 'Konzani CREATE TABLE statements za products ndi orders.',
      requirements: ['AUTO_INCREMENT IDs', 'FOREIGN KEY constraints'],
      deliverables: ['mysql_store.sql']
    },
    modules: [
      {
        id: 'mysql-all',
        tier: 'Intermediate',
        title: 'Gawo 1–4: InnoDB Schemas, Constraints & Backups',
        lessons: [
          createLesson({
            slug: 'mysql-schemas-constraints',
            title: 'Kupanga Matebulo ndi Constraints (CREATE TABLE)',
            level: 'Intermediate',
            duration: '22 min',
            sandboxType: 'sql',
            introduction: 'Mu MySQL, InnoDB storage engine imapereka chitetezo cha transactions ndi Foreign Keys zomwe zimaletsa deta kusokonekera.',
            objectives: ['Kulemba CREATE TABLE ndi INSERT INTO.', 'Kuyesa data integrity mu sandbox.'],
            prerequisites: ['SQL Basics'],
            explanationSections: [{ heading: 'Constraints Zoteteza Deta', body: 'NOT NULL imaletsa malo kukhala opanda kanthu, UNIQUE imaletsa imelo imodzi kulembetsedwa kawiri.' }],
            terminology: [{ term: 'InnoDB', english: 'MySQL Storage Engine', chichewa: 'Injini ya MySQL yomwe imathandiza ACID transactions ndi Foreign Keys.' }],
            syntaxNotes: 'CREATE TABLE katundu (id INT, dzina VARCHAR(100), mtengo INT);',
            codeExample: `CREATE TABLE katundu (id INT, dzina VARCHAR(100), mtengo_mwk INT);
INSERT INTO katundu (id, dzina, mtengo_mwk) VALUES (1, 'Mafuta 2L', 11500), (2, 'Ufa 10kg', 16000);
SELECT * FROM katundu;`,
            lineByLine: [{ line: 'CREATE TABLE katundu (...)', meaning: 'Imapanga tebulo latsopano mu database.' }],
            expectedOutput: 'Tebulo latsopano la katundu lokhala ndi Mafuta 2L ndi Ufa 10kg.',
            practicalDemo: { scenarioTitle: 'Kuwonjezera Katundu Watsopano', steps: ['Yesani INSERT INTO ndi SELECT.'], code: `SELECT * FROM malonda WHERE mtengo_mwk >= 14000;` },
            commonMistakes: ['Kugwiritsa ntchito VARCHAR popanda length limit.'],
            troubleshooting: [{ symptom: 'Table already exists', cause: 'Tebulo lapangidwa kale.', fix: 'Gwiritsani ntchito CREATE TABLE IF NOT EXISTS.' }],
            exercises: [{ prompt: 'Onjezerani katundu wachitatu wa Shuga 1kg pa mtengo 3200.', solution: `CREATE TABLE katundu (id INT, dzina VARCHAR(100), mtengo_mwk INT);\nINSERT INTO katundu (id, dzina, mtengo_mwk) VALUES (3, 'Shuga 1kg', 3200);\nSELECT * FROM katundu;` }],
            quiz: [{ question: 'Ndi MySQL engine iti yomwe imathandiza ACID transactions ndi Foreign Keys?', options: ['MyISAM', 'InnoDB', 'CSV'], correctIndex: 1, explanation: 'InnoDB ndi default engine yothandiza ACID ndi Foreign Keys.' }],
            assessment: { title: 'MySQL Backup Strategy', prompt: 'Fotokozani ntchito ya mysqldump.', passingCriteria: ['Explains logical SQL export for disaster recovery'] },
            furtherReading: ['MySQL 8.0 Reference Manual'],
            references: [{ label: 'MySQL Documentation', url: 'https://dev.mysql.com/doc/', type: 'Research Reference' }]
          })
        ]
      }
    ]
  }),

  // 4. POSTGRESQL
  createCourse({
    slug: 'postgresql',
    category: 'databases',
    title: 'PostgreSQL',
    chichewaTitle: 'PostgreSQL: Advanced SQL, JSONB, Indexing & Analytics',
    tagline: 'Open-source database yamphamvu kwambiri ya cloud applications ndi enterprise software.',
    description: 'Phunzirani PostgreSQL advanced types, JSONB, CTEs, Window Functions, B-Tree indexes, ndi Row-Level Security.',
    icon: 'bi-server',
    sandboxType: 'sql',
    estimatedHours: 28,
    prerequisites: ['SQL Fundamentals'],
    objectives: ['Kumvetsa PostgreSQL architecture, indexes, ndi JSONB.', 'Kulemba clean analytical queries.'],
    relatedCourses: ['sql', 'database-design', 'database-administration'],
    sourceIds: ['postgres-mysql-sqlite', 'sqlbolt', 'freecodecamp'],
    capstoneProject: {
      title: 'Analytics Engine ya Agricultural Cooperative',
      scenario: 'Konzani PostgreSQL queries zopanga lipoti la matumba a chimanga ndi soya pa boma.',
      requirements: ['Aggregations by boma', 'Index plan awareness'],
      deliverables: ['postgres_analytics.sql']
    },
    modules: [
      {
        id: 'pg-all',
        tier: 'Advanced',
        title: 'Gawo 1–4: Rich Types, Indexing & Analytical Queries',
        lessons: [
          createLesson({
            slug: 'postgresql-analytics-indexing',
            title: 'PostgreSQL Aggregations, Indexes & Performance',
            level: 'Advanced',
            duration: '26 min',
            sandboxType: 'sql',
            introduction: 'PostgreSQL imadziwika ndi kulondola kwake (SQL standards compliance), B-Tree ndi GIN indexes, komanso kuthandiza JSONB pamodzi ndi relational tables.',
            objectives: ['Kumvetsa momwe Index imafulumizitsira SELECT.', 'Kulemba aggregations za boma ndi mbeu.'],
            prerequisites: ['SQL Joins'],
            explanationSections: [{ heading: 'B-Tree Indexing', body: 'Index ili ngati mndandanda wamutu wa nkhani kutsogolo kwa buku; m’malo mowerenga tsamba lirilonse (Sequential Scan), PostgreSQL imalumphira mwachindunji ku mzere wofunikira.' }],
            terminology: [{ term: 'JSONB', english: 'Binary JSON Type', chichewa: 'Mtundu wapadera mu PostgreSQL wosungira JSON yomwe ingathe kufufuzidwa msanga ndi index.' }],
            syntaxNotes: 'SELECT boma, SUM(matumba_50kg) FROM zaulimi GROUP BY boma;',
            codeExample: `SELECT boma, mbeu, SUM(matumba_50kg) AS matumba_onse
FROM zaulimi
GROUP BY boma, mbeu
ORDER BY matumba_onse DESC;`,
            lineByLine: [{ line: 'GROUP BY boma, mbeu', meaning: 'Imaphatikiza zokolola pa boma ndi mtundu wa mbeu.' }],
            expectedOutput: 'Lipoti la zokolola zosanjidwa kuchoka pa Karonga kutsika.',
            practicalDemo: { scenarioTitle: 'Kupeza Boma Lapamwamba', steps: ['Onani LIMIT 2 pa mbeu zoposa 100.'], code: `SELECT mbeu, boma, matumba_50kg FROM zaulimi WHERE matumba_50kg >= 100 ORDER BY matumba_50kg DESC LIMIT 2;` },
            commonMistakes: ['Kuika indexes pa columns zonse mopanda chifukwa, zomwe zimachedwetsa INSERT/UPDATE.'],
            troubleshooting: [{ symptom: 'Query ikuchedwa pa 1,000,000 rows', cause: 'Palibe index pa column ya WHERE kapena JOIN.', fix: 'Pangani CREATE INDEX idx_name ON table(column);.' }],
            exercises: [{ prompt: 'Pezani chiwerengero chonse cha matumba mu tebulo la zaulimi.', solution: `SELECT SUM(matumba_50kg) AS matumba_onse FROM zaulimi;` }],
            quiz: [{ question: 'Kodi Index mu database imathandiza chiyani?', options: ['Kufulumizitsa SELECT queries', 'Kupanga UI colors', 'Kufufuta backups'], correctIndex: 0, explanation: 'Indexes zimathandiza kupeza mizere mwachangu popanda Sequential Scan.' }],
            assessment: { title: 'Index Planning', prompt: 'Ndi column iti yomwe iyenera kukhala ndi index mu orders(id, user_id, created_at)?', passingCriteria: ['Identifies user_id foreign key'] },
            furtherReading: ['PostgreSQL Docs: Indexes & Performance Tips'],
            references: [{ label: 'PostgreSQL Official Documentation: Indexes', url: 'https://www.postgresql.org/docs/current/indexes.html', type: 'Technical Reference' }]
          })
        ]
      }
    ]
  }),

  // 5. SQLITE
  createCourse({
    slug: 'sqlite',
    category: 'databases',
    title: 'SQLite',
    chichewaTitle: 'SQLite: Zero-Config Embedded Databases',
    tagline: 'Database yaying’ono koma yamphamvu yogwiritsidwa ntchito pa mafoni a Android/iOS ndi desktop apps.',
    description: 'Phunzirani SQLite file storage, WAL mode, transactions, ndi momwe mobile apps zimagwirira ntchito offline ku Malawi.',
    icon: 'bi-phone-flip',
    sandboxType: 'sql',
    estimatedHours: 16,
    prerequisites: ['SQL Basics'],
    objectives: ['Kumvetsa offline-first file database.', 'Kugwiritsa ntchito SQLite SQL queries.'],
    relatedCourses: ['sql', 'database-fundamentals', 'python'],
    sourceIds: ['postgres-mysql-sqlite', 'sqlbolt'],
    capstoneProject: {
      title: 'Offline Shop Ledger mu SQLite',
      scenario: 'Konzani SQLite schema ya sitolo yomwe imagwira ntchito ngakhale intaneti itazima.',
      requirements: ['Single .db file design', 'WAL mode configuration'],
      deliverables: ['offline_ledger.sql']
    },
    modules: [
      {
        id: 'sqlite-all',
        tier: 'Beginner',
        title: 'Gawo 1–4: Embedded Databases, WAL Mode & Offline Apps',
        lessons: [
          createLesson({
            slug: 'sqlite-offline-first',
            title: 'SQLite: Offline Database pa Android, Python & Desktop',
            level: 'Beginner',
            duration: '18 min',
            sandboxType: 'sql',
            introduction: 'Mosiyana ndi MySQL kapena PostgreSQL yomwe imafuna seva yapadera, SQLite imasunga database yonse mu file imodzi (.sqlite kapena .db). Izi zimapangitsa kukhala yabwino kwa mobile apps zomwe zimayenera kugwira ntchito ku Malawi ngakhale popanda data.',
            objectives: ['Kumvetsa pamene mungagwiritse ntchito SQLite vs PostgreSQL.', 'Kuyendetsa SQL queries zosavuta.'],
            prerequisites: ['SQL Basics'],
            explanationSections: [{ heading: 'Ndi liti pamene SQLite ili yabwino?', body: 'Mobile apps, desktop POS, Python scripts, ndi small-traffic web apps. Koma kwa mawebusayiti akuluakulu okhala ndi anthu ambiri akulemba nthawi imodzi, PostgreSQL kapena MySQL ndi yabwino.' }],
            terminology: [{ term: 'Embedded DB', english: 'Embedded Database', chichewa: 'Database yomwe imayendera mkati mwa pulogalamu popanda seva yakunja.' }],
            syntaxNotes: 'PRAGMA journal_mode=WAL; SELECT * FROM malonda;',
            codeExample: `SELECT chinthu, mtengo_mwk
FROM malonda
ORDER BY mtengo_mwk ASC
LIMIT 3;`,
            lineByLine: [{ line: 'ORDER BY mtengo_mwk ASC LIMIT 3;', meaning: 'Imawonetsa zinthu zitatu zotsika mtengo.' }],
            expectedOutput: 'Ballpoint Pack, Notebook A4, ndi USB Drive 32GB.',
            practicalDemo: { scenarioTitle: 'Kufufuza Katundu Wotsika Mtengo', steps: ['Yesani query ndi LIKE.'], code: `SELECT * FROM malonda WHERE chinthu LIKE '%Book%';` },
            commonMistakes: ['Kukopera SQLite file pomwe pulogalamu ina ikulemba mkati popanda transaction.'],
            troubleshooting: [{ symptom: 'SQLITE_BUSY: database is locked', cause: 'Ma writes awiri akuyesa kusintha nthawi imodzi.', fix: 'Yatsani WAL mode (PRAGMA journal_mode=WAL;).' }],
            exercises: [{ prompt: 'Pezani chinthu chotchuka cha mtengo woposa MWK 20,000.', solution: `SELECT chinthu, mtengo_mwk FROM malonda WHERE mtengo_mwk > 20000;` }],
            quiz: [{ question: 'Kodi SQLite imasunga database yake munjira yotani?', options: ['Mu cloud server yokha', 'Mu file imodzi pa disk', 'Mu CSS file'], correctIndex: 1, explanation: 'SQLite imasunga tables ndi indexes zonse mu single disk file.' }],
            assessment: { title: 'Offline vs Server DB', prompt: 'Fotokozani pamene app imafunikira SQLite vs PostgreSQL.', passingCriteria: ['Explains single-device offline vs multi-user server'] },
            furtherReading: ['SQLite Official Documentation: Appropriate Uses'],
            references: [{ label: 'SQLite Consortium Official Docs', url: 'https://www.sqlite.org/whentouse.html', type: 'Public Domain Reference' }]
          })
        ]
      }
    ]
  }),

  // 6. DATABASE DESIGN
  createCourse({
    slug: 'database-design',
    category: 'databases',
    title: 'Database Design',
    chichewaTitle: 'Database Design: ER Diagrams & Relationships (1:1, 1:N, M:N)',
    tagline: 'Kupanga mapu olondola a database musanalembe code iliyonse.',
    description: 'Phunzirani Entity-Relationship modeling, 1:1 / 1:N / Many-to-Many junction tables, ndi data integrity.',
    icon: 'bi-diagram-2',
    sandboxType: 'sql',
    estimatedHours: 20,
    prerequisites: ['Database Fundamentals'],
    objectives: ['Kupanga 1:N ndi M:N relationships.', 'Kugwiritsa ntchito junction tables.'],
    relatedCourses: ['database-normalisation', 'sql', 'postgresql'],
    sourceIds: ['postgres-mysql-sqlite', 'odin'],
    capstoneProject: {
      title: 'ER Schema ya Chipatala & Pharmacy ku Lilongwe',
      scenario: 'Konzani tables za Patients, Doctors, Prescriptions, ndi Medicines ndi junction table.',
      requirements: ['Many-to-Many resolution', 'Referential integrity constraints'],
      deliverables: ['clinic_er_schema.sql']
    },
    modules: [
      {
        id: 'dbd-all',
        tier: 'Intermediate',
        title: 'Gawo 1–4: Entities, Cardinality & Junction Tables',
        lessons: [
          createLesson({
            slug: 'er-relationships',
            title: 'Relationships (1:N & Many-to-Many) mu Database Design',
            level: 'Intermediate',
            duration: '24 min',
            sandboxType: 'sql',
            introduction: 'Database design yabwino imaletsa zobwereza deta ndi zolakwika. Ngati wophunzira mmodzi atha kugula katundu wochuluka (1:N), timaika ophunzira_id mkati mwa tebulo la malonda.',
            objectives: ['Kumvetsa 1:1, 1:N, ndi M:N relationships.', 'Kulemba junction tables za Many-to-Many.'],
            prerequisites: ['Database Fundamentals & SQL'],
            explanationSections: [{ heading: 'Kugonjetsa Many-to-Many (M:N)', body: 'Ngati wophunzira amatha kulembetsa m’makalasi ambiri, ndipo kalasi ili ndi ophunzira ambiri, timapanga tebulo lapakati (junction table) monga enrollments(student_id, course_id).' }],
            terminology: [{ term: 'Cardinality', english: 'Relationship Cardinality', chichewa: 'Chiwerengero cha ma records omwe amatha kulumikizana pakati pa matebulo awiri (1:1, 1:N, M:N).' }],
            syntaxNotes: 'CREATE TABLE enrollments (id INT, student_id INT, course_id INT);',
            codeExample: `CREATE TABLE enrollments (id INT, student_id INT, course_slug VARCHAR(50));
INSERT INTO enrollments (id, student_id, course_slug) VALUES (1, 1, 'python'), (2, 1, 'sql'), (3, 2, 'react');
SELECT ophunzira.dzina, enrollments.course_slug
FROM enrollments
INNER JOIN ophunzira ON enrollments.student_id = ophunzira.id;`,
            lineByLine: [{ line: 'CREATE TABLE enrollments (...)', meaning: 'Junction table yolumikiza ophunzira ndi maphunziro.' }],
            expectedOutput: 'Tebulo lowonetsa wophunzira aliyense ndi maphunziro amene walembetsa.',
            practicalDemo: { scenarioTitle: 'Kufufuza Ophunzira a Python', steps: ['Sankhani ophunzira okha amene ali ndi course_slug.'], code: `SELECT * FROM ophunzira WHERE id IN (1, 2);` },
            commonMistakes: ['Kusunga mndandanda wolekanitsidwa ndi comma ("python,sql,react") mkati mwa column imodzi.'],
            troubleshooting: [{ symptom: 'Zovuta kufufuza wophunzira wa course imodzi', cause: 'Mwaphatikiza values mu single text column.', fix: 'Gwiritsani ntchito junction table.' }],
            exercises: [{ prompt: 'Onjezerani enrollment ya student_id 5 ku course "javascript".', solution: `CREATE TABLE enrollments (id INT, student_id INT, course_slug VARCHAR(50));\nINSERT INTO enrollments (id, student_id, course_slug) VALUES (4, 5, 'javascript');\nSELECT * FROM enrollments;` }],
            quiz: [{ question: 'Kodi timathetsa bwanji Many-to-Many (M:N) relationship mu SQL?', options: ['Ndi column ya text yayitali', 'Ndi junction/bridge table yokhala ndi Foreign Keys awiri', 'Kuchotsa tebulo lina'], correctIndex: 1, explanation: 'Junction table imasandutsa M:N kukhala ma 1:N awiri oyera.' }],
            assessment: { title: 'ER Design Review', prompt: 'Fotokozani ma relationships pakati pa Teachers, Classes, ndi Students.', passingCriteria: ['Identifies 1:N and M:N properly'] },
            furtherReading: ['Database Design Best Practices'],
            references: [{ label: 'PostgreSQL Documentation: Data Definition', url: 'https://www.postgresql.org/docs/current/ddl.html', type: 'Technical Reference' }]
          })
        ]
      }
    ]
  }),

  // 7. DATABASE NORMALISATION
  createCourse({
    slug: 'database-normalisation',
    category: 'databases',
    title: 'Database Normalisation',
    chichewaTitle: 'Normalisation: 1NF, 2NF, 3NF & Data Integrity',
    tagline: 'Kuchotsa kubwerezabwereza kwa deta (redundancy) ndi kupewa update anomalies.',
    description: 'Phunzirani 1NF (Atomic values), 2NF (Partial dependencies), 3NF (Transitive dependencies), BCNF, ndi pamene denormalisation imafunika.',
    icon: 'bi-table',
    sandboxType: 'sql',
    estimatedHours: 16,
    prerequisites: ['Database Design'],
    objectives: ['Kuzindikira anomalies (Insert, Update, Delete).', 'Kusintha unnormalized table mpaka 3NF.'],
    relatedCourses: ['database-design', 'sql', 'postgresql'],
    sourceIds: ['postgres-mysql-sqlite', 'sqlbolt'],
    capstoneProject: {
      title: 'Kukonza Spreadsheet Yosokonezeka ya Sitolo Kukhala 3NF',
      scenario: 'Sinthani tebulo la maoda losakaniza kasitomala, adilesi, ndi katundu kukhala 3NF tables.',
      requirements: ['1NF atomic columns', '3NF separate customer & product tables'],
      deliverables: ['normalized_3nf.sql']
    },
    modules: [
      {
        id: 'norm-all',
        tier: 'Intermediate',
        title: 'Gawo 1–4: 1NF, 2NF, 3NF & Strategic Denormalisation',
        lessons: [
          createLesson({
            slug: '1nf-2nf-3nf',
            title: 'Kumvetsa 1NF, 2NF ndi 3NF m’Chichewa',
            level: 'Intermediate',
            duration: '25 min',
            sandboxType: 'sql',
            introduction: 'Normalisation ndi njira yokonzera matebulo kuti deta isabwerezedwe mopanda chifukwa. Ngati adilesi ya kasitomala imalembedwa maulendo 50 pa oda iliyonse, akasamuka mumavutika kusintha malo onse 50.',
            objectives: ['Kumvetsa 1NF (mtengo umodzi pa cell).', 'Kumvetsa 2NF ndi 3NF (palibe transitive dependency).'],
            prerequisites: ['Database Design'],
            explanationSections: [
              { heading: '1NF (First Normal Form)', body: 'Cell iliyonse iyenera kukhala ndi value imodzi yokha (atomic)—osati "Lilongwe, Blantyre" mu cell imodzi.' },
              { heading: '2NF ndi 3NF', body: '2NF: Non-key columns zonse zidalire pa Primary Key yonse. 3NF: Palibe non-key column yomwe imadalira pa non-key column ina (mwachitsanzo, dzina la mzinda silidalire pa zip code yokha mu tebulo la maoda).' }
            ],
            terminology: [{ term: 'Redundancy', english: 'Data Redundancy', chichewa: 'Kusunga deta yofanana mobwerezabwereza m’malo ambiri zomwe zimabweretsa kusagwirizana.' }],
            syntaxNotes: 'Customers(id, dzina, mzinda) + Orders(id, customer_id, chinthu)',
            codeExample: `SELECT ophunzira.dzina, ophunzira.mzinda, malonda.chinthu
FROM malonda
INNER JOIN ophunzira ON malonda.ophunzira_id = ophunzira.id;`,
            lineByLine: [{ line: 'malonda.ophunzira_id = ophunzira.id', meaning: 'Chifukwa cha 3NF, dzina ndi mzinda zili ku ophunzira, zosabwerezedwa mu malonda.' }],
            expectedOutput: 'Zotsatira zosonyeza momwe 3NF imalumikizira matebulo popanda kubwereza mzinda wa kasitomala.',
            practicalDemo: { scenarioTitle: 'Kusintha Mzinda Pamalo Amodzi', steps: ['Mukasintha mzinda wa Chisomo ku ophunzira, maoda ake onse amasintha nawo.'], code: `UPDATE ophunzira SET mzinda = 'Blantyre' WHERE id = 1;\nSELECT id, dzina, mzinda FROM ophunzira WHERE id = 1;` },
            commonMistakes: ['Kuganiza kuti ma joins ambiri nthawi zonse ndi oyipa—normalisation mpaka 3NF ndi maziko abwino, ndipo indexes zimathandiza liwiro.'],
            troubleshooting: [{ symptom: 'Update anomaly (deta yina yakale, yina yatsopano)', cause: 'Deta yofanana yalembedwa m’matebulo awiri.', fix: 'Gwirizanitsani mu 3NF ndipo ikani Foreign Key.' }],
            exercises: [{ prompt: 'Sinthani tebulo ili kukhala 1NF: student(id=1, phones="0888..., 0999...").', solution: 'Pangani tebulo la student_phones(id, student_id, phone_number) yokhala ndi mzere umodzi pa nambala iliyonse.' }],
            quiz: [{ question: 'Kodi First Normal Form (1NF) imaletsa chiyani?', options: ['Primary Keys', 'Repeating groups / values zingapo mu cell imodzi', 'JOIN queries'], correctIndex: 1, explanation: '1NF imafuna atomic values mu cell iliyonse.' }],
            assessment: { title: '3NF Decomposition', prompt: 'Patulani Orders(order_id, customer_name, customer_phone, item_name) kukhala 3NF.', passingCriteria: ['Separate Customers and Orders tables'] },
            furtherReading: ['Relational Database Normalization Theory'],
            references: [{ label: 'PostgreSQL Documentation: Table Design', url: 'https://www.postgresql.org/docs/current/ddl.html', type: 'Technical Reference' }]
          })
        ]
      }
    ]
  }),

  // 8. DATABASE ADMINISTRATION
  createCourse({
    slug: 'database-administration',
    category: 'databases',
    title: 'Database Administration',
    chichewaTitle: 'DBA: Backups, Query Tuning, Migrations & Monitoring',
    tagline: 'Kusunga ma database a makampani akugwira ntchito mwachangu komanso popanda kutaya deta.',
    description: 'Phunzirani backup & recovery, EXPLAIN query plans, schema migrations, connection pooling, ndi high availability.',
    icon: 'bi-sliders',
    sandboxType: 'sql',
    estimatedHours: 22,
    prerequisites: ['SQL & PostgreSQL/MySQL'],
    objectives: ['Kukonza backup schedules & recovery testing.', 'Kusanthula slow queries ndi EXPLAIN.'],
    relatedCourses: ['postgresql', 'database-security', 'operating-systems'],
    sourceIds: ['postgres-mysql-sqlite'],
    capstoneProject: {
      title: 'Disaster Recovery & Migration Plan ya Enterprise App',
      scenario: 'Lembani ndondomeko ya backup ya tsiku ndi tsiku, migration rollback, ndi index audit.',
      requirements: ['3-2-1 Backup Rule', 'Zero-downtime migration checklist'],
      deliverables: ['dba_runbook.md']
    },
    modules: [
      {
        id: 'dba-all',
        tier: 'Professional',
        title: 'Gawo 1–4: Backups, EXPLAIN Tuning & Migrations',
        lessons: [
          createLesson({
            slug: 'backups-and-tuning',
            title: 'Backups, Recovery Testing & Query Optimization',
            level: 'Professional',
            duration: '24 min',
            sandboxType: 'sql',
            introduction: 'Database Administrator (DBA) amatsimikizira kuti ngakhale magetsi atazima kapena disk itawonongeka, deta ya kampani sidzatayika ndipo ma queries amayenda mwachangu.',
            objectives: ['Kumvetsa 3-2-1 Backup rule.', 'Kupewa SELECT * pa production tables zazikulu.'],
            prerequisites: ['SQL & PostgreSQL'],
            explanationSections: [{ heading: 'Backup yosayesedwa si Backup!', body: 'Nthawi zonse yesani kubwezeretsa (restore test) backup yanu pa staging server kuti mutsimikize kuti file sinawonongeke.' }],
            terminology: [{ term: 'RPO / RTO', english: 'Recovery Point / Time Objective', chichewa: 'Kutalika kwa nthawi yomwe bizinesi ingathe kulolera kutaya deta kapena kukhala offline.' }],
            syntaxNotes: 'SELECT id, dzina, mphambu FROM ophunzira LIMIT 5;',
            codeExample: `SELECT id, dzina, mzinda, mphambu
FROM ophunzira
ORDER BY mphambu DESC
LIMIT 4;`,
            lineByLine: [{ line: 'LIMIT 4;', meaning: 'Imawongolera chiwerengero cha mizere kuti memory isadzaze.' }],
            expectedOutput: 'Mizere 4 yokha ya ophunzira apamwamba.',
            practicalDemo: { scenarioTitle: 'Kupewa N+1 & Large Scans', steps: ['Sankhani columns zenizeni m’malo mwa * nthawi zonse.'], code: `SELECT chinthu, mtengo_mwk FROM malonda ORDER BY mtengo_mwk DESC LIMIT 3;` },
            commonMistakes: ['Kuyesa schema migration yochotsa column mwachindunji pa production popanda backup.'],
            troubleshooting: [{ symptom: 'Disk space ikudzaza chifukwa cha WAL/logs', cause: 'Logs sizikuzungulizidwa kapena kuchotsedwa pambuyo pa archive.', fix: 'Konzani automated log rotation & retention.' }],
            exercises: [{ prompt: 'Sinthani SELECT * FROM zaulimi kukhala specific columns yokhala ndi LIMIT 2.', solution: `SELECT mbeu, matumba_50kg FROM zaulimi LIMIT 2;` }],
            quiz: [{ question: 'Chifukwa chiyani tikuyenera kuyesa kubwezeretsa (restore test) backup nthawi ndi nthawi?', options: ['Kupanga backups zambiri', 'Kutsimikizira kuti backup file ikugwira ntchito bwino pakachitika vuto', 'Kuwonjezera CPU'], correctIndex: 1, explanation: 'Backup yokha popanda restore test ikhoza kukhala yowonongeka popanda inu kudziwa.' }],
            assessment: { title: '3-2-1 Backup Strategy', prompt: 'Fotokozani 3-2-1 rule pa kampani ya ku Lilongwe.', passingCriteria: ['3 copies, 2 media types, 1 offsite/cloud'] },
            furtherReading: ['PostgreSQL Docs: Backup and Restore'],
            references: [{ label: 'PostgreSQL Backup & Restore Docs', url: 'https://www.postgresql.org/docs/current/backup.html', type: 'Technical Reference' }]
          })
        ]
      }
    ]
  }),

  // 9. DATABASE SECURITY
  createCourse({
    slug: 'database-security',
    category: 'databases',
    title: 'Database Security',
    chichewaTitle: 'Chitetezo cha Ma Database: SQL Injection, RBAC & Encryption',
    tagline: 'Kuteteza deta ya makasitomala ku SQL Injection, kuba ma passwords, ndi data leaks.',
    description: 'Phunzirani Parameterized Queries, Least Privilege roles, password hashing (bcrypt/Argon2), TLS encryption, ndi auditing.',
    icon: 'bi-shield-lock',
    sandboxType: 'javascript',
    estimatedHours: 20,
    prerequisites: ['SQL & Backend Basics'],
    objectives: ['Kupewa SQL Injection ndi Parameterized Queries.', 'Kugwiritsa ntchito Principle of Least Privilege.'],
    relatedCourses: ['cybersecurity', 'sql', 'full-stack-web-development'],
    sourceIds: ['owasp', 'postgres-mysql-sqlite'],
    capstoneProject: {
      title: 'SQL Injection Prevention Audit Tool',
      scenario: 'Yerekezerani string concatenation yosatetezeka ndi parameterized prepared statement.',
      requirements: ['Input validation', 'Parameterized query builder', 'Least privilege roles'],
      deliverables: ['secure_db_layer.js']
    },
    modules: [
      {
        id: 'dbsec-all',
        tier: 'Advanced',
        title: 'Gawo 1–4: SQL Injection, Hashing, RBAC & Compliance',
        lessons: [
          createLesson({
            slug: 'sql-injection-prevention',
            title: 'Kuteteza ku SQL Injection ndi Parameterized Queries',
            level: 'Advanced',
            duration: '25 min',
            sandboxType: 'javascript',
            introduction: 'SQL Injection (SQLi) ndi imodzi mwa njira zowopsa kwambiri zomwe ma hackers amaba kapena kufufuta database yanu ngati muphatikiza input ya munthu mwachindunji mkati mwa SQL string.',
            objectives: ['Kuzindikira vulnerable string concatenation.', 'Kugwiritsa ntchito Parameterized Queries ($1, ?).'],
            prerequisites: ['SQL Basics'],
            explanationSections: [{ heading: 'Parameterized Queries / Prepared Statements', body: 'Mukagwiritsa ntchito placeholders monga SELECT * FROM users WHERE email = $1, database imadziwa kuti $1 ndi deta chabe—si lamulo la SQL—choncho attacker sangathe kuthyola query.' }],
            terminology: [{ term: 'SQL Injection', english: 'SQL Injection (SQLi)', chichewa: 'Kuika malamulo a SQL obisika mu form input kuti database ichite zinthu zosaloledwa.' }],
            syntaxNotes: 'db.query("SELECT id, dzina FROM ophunzira WHERE mzinda = $1", [userInput]);',
            codeExample: `// CHOLAKWIKA (Insecure):
const userInput = "' OR '1'='1";
const unsafeSql = "SELECT * FROM ophunzira WHERE dzina = '" + userInput + "'";
console.log("UNSAFE:", unsafeSql);

// CHOLONDOLA (Parameterized Query):
const safeQuery = {
  text: "SELECT id, dzina FROM ophunzira WHERE dzina = $1",
  values: [userInput]
};
console.log("SAFE PARAMETERIZED:", JSON.stringify(safeQuery));`,
            lineByLine: [{ line: 'text: "SELECT id, dzina FROM ophunzira WHERE dzina = $1"', meaning: '$1 imasunga input ngati parameter yotetezedwa osati SQL code.' }],
            expectedOutput: `UNSAFE: SELECT * FROM ophunzira WHERE dzina = '' OR '1'='1'
SAFE PARAMETERIZED: {"text":"SELECT id, dzina FROM ophunzira WHERE dzina = $1","values":["' OR '1'='1"]}`,
            practicalDemo: { scenarioTitle: 'Least Privilege User Check', steps: ['Web app siiyenera kulowa ku database ngati SUPERUSER.'], code: `const appRole = { user: "softkhlome_app", privileges: ["SELECT", "INSERT", "UPDATE"], canDropTables: false };\nconsole.log(appRole);` },
            commonMistakes: ['Kusunga ma passwords monga plain text m’malo mwa bcrypt/Argon2id hashes.'],
            troubleshooting: [{ symptom: 'Attacker akudutsa login popanda password', cause: 'String concatenation mu SQL login query.', fix: 'Sinthani onse kukhala Prepared Statements ($1 / ?).' }],
            exercises: [{ prompt: 'Lembani parameterized query yotenga malonda pa ophunzira_id = $1.', solution: `console.log({ text: "SELECT * FROM malonda WHERE ophunzira_id = $1", values: [1] });` }],
            quiz: [{ question: 'Ndi njira iti yabwino koposa yoletsa SQL Injection?', options: ['Kubisa form mu CSS', 'Parameterized Queries / Prepared Statements', 'Kugwiritsa ntchito GET m’malo mwa POST'], correctIndex: 1, explanation: 'Parameterized queries zimalekanitsa SQL syntax ndi user input.' }],
            assessment: { title: 'Security Checklist', prompt: 'Fotokozani zinthu zitatu: Parameterized queries, bcrypt password hashing, ndi TLS.', passingCriteria: ['Covers all 3 accurately'] },
            furtherReading: ['OWASP SQL Injection Prevention Cheat Sheet'],
            references: [{ label: 'OWASP SQL Injection Prevention', url: 'https://owasp.org/www-community/attacks/SQL_Injection', type: 'Technical Reference (CC BY-SA 4.0)' }]
          })
        ]
      }
    ]
  })
]
