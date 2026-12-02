import { createLesson } from './curriculumSchema.js'
import { DATABASES_EXPANDED_PATCHES } from './modulesDatabasesExpanded.js'

export const DATABASE_MASTERY = {
  'database-fundamentals': {
    en: {
      title: 'Database Fundamentals',
      chichewaTitle: 'Database Fundamentals: Engines, Storage & ACID Internals',
      tagline: 'Understand B+Tree storage pages, relational algebra, keys, transactions, and OLTP vs OLAP architectures.',
      description:
        'Go beyond basic tables and rows: master relational vs NoSQL tradeoffs, Write-Ahead Logging (WAL), ACID isolation guarantees, B+Tree page organization, and analytical vs transactional workloads.',
      objectives: [
        'Distinguish OLTP (Point lookups, strict ACID) from OLAP (Columnar scans, Star schemas).',
        'Explain Primary Keys, Surrogate vs Natural Keys, Foreign Keys, and Cascading Referential Integrity.',
        'Trace Write-Ahead Logging (WAL) and ACID guarantees under sudden power failure.',
        'Evaluate Relational (PostgreSQL) vs Document/Key-Value/Time-Series tradeoffs.'
      ],
      prerequisites: ['Basic Computer Literacy'],
      capstoneTitle: 'Secondary School & Bursary Ledger Architecture',
      capstoneScenario: 'Design a crash-safe relational architecture separating hot transactional fee ledgers from reporting views.',
      capstoneRequirements: ['Surrogate & composite keys', 'ACID transaction boundary specification']
    },
    expertPillars: [
      {
        pillarNy: '1. Storage Engines, B+Trees & Write-Ahead Logging (WAL)',
        pillarEn: '1. Storage Engines, B+Trees & Write-Ahead Logging (WAL)',
        topicsNy: [
          'Heap Pages (8KB/16KB blocks), Buffer Pool caching, ndi Checkpoint flushing',
          'B+Tree Index fanout vs Sequential Disk Scan ndi Page Splits',
          'Write-Ahead Log (WAL): momwe database imapezanso deta magetsi akathima mwadzidzidzi (Crash Recovery)'
        ],
        topicsEn: [
          'Heap Pages (8KB/16KB blocks), Buffer Pool / Shared Buffers, and Dirty Page Flushing',
          'B+Tree Leaf Pointers, Index Fanout, Page Splits, and Random vs Sequential I/O',
          'Write-Ahead Logging (WAL) & ARIES Crash Recovery guaranteeing Atomicity & Durability'
        ]
      },
      {
        pillarNy: '2. Relational Algebra, OLTP vs OLAP & Polyglot Persistence',
        pillarEn: '2. Relational Algebra, OLTP vs OLAP & Polyglot Persistence',
        topicsNy: [
          'Row-oriented storage (OLTP: malonda, ma banki) vs Columnar storage (OLAP: analytics)',
          'CAP Theorem (Consistency vs Availability under Partition) ndi Eventual Consistency',
          'Surrogate Keys (UUIDv7 / BIGINT Identity) vs Natural Keys'
        ],
        topicsEn: [
          'Row-Store Engines (OLTP Point Writes) vs Columnar Engines (OLAP Vectorized Scans)',
          'CAP & PACELC Tradeoffs: Strong Consistency vs High Availability under Network Partitions',
          'UUIDv4 Index Fragmentation vs Monotonic UUIDv7 & BIGINT Identity Keys'
        ]
      }
    ],
    extraModules: DATABASES_EXPANDED_PATCHES['database-fundamentals'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'wal-and-oltp-vs-olap',
        title: 'Senior Mastery: Write-Ahead Logging (WAL), Storage Pages & OLTP vs OLAP',
        titleEn: 'Senior Mastery: Write-Ahead Logging (WAL), Storage Pages & OLTP vs OLAP',
        level: 'Professional',
        duration: '28 min',
        sandboxType: 'javascript',
        introduction:
          'Mukagwiritsa ntchito banki kapena Airtel Money, kodi database imateteza bwanji ndalama magetsi akathima pakati pa transaction? Yankho lake ndi Write-Ahead Logging (WAL): chilichonse chimalembedwa mu append-only log disk isanasinthe data pages.',
        introEn:
          'How does a database guarantee zero lost transactions if power cuts mid-write? Senior database engineers rely on Write-Ahead Logging (WAL) and clean separation between row-oriented OLTP and columnar OLAP.',
        objectives: [
          'Kumvetsa ndondomeko ya WAL (Write Log -> Commit -> Flush Heap Page).',
          'Kusiyanitsa Row-Store (OLTP) ndi Column-Store (OLAP) pakuyendetsa analytics.'
        ],
        objectivesEn: [
          'Trace Write-Ahead Logging (WAL) crash recovery and checkpointing.',
          'Compare Row-Store OLTP throughput against Columnar OLAP compression.'
        ],
        prerequisites: ['Tables, Primary Keys, Foreign Keys & ACID'],
        explanationSections: [
          {
            heading: 'Why Append-Only WAL Beats Random Disk Writes',
            body: 'Kusintha ma pages osiyanasiyana pa disk kumachedwa. Append-only WAL imalemba mzere umodzi kumapeto kwa log file mwachangu, ndipo ikangotsimikizira fsync(), transaction imakhala durable.',
            bodyEn:
              'Modifying scattered heap pages requires expensive random disk seeks. Appending a sequential WAL record and calling fsync() guarantees Durability in microseconds while dirty buffer pages flush asynchronously.'
          }
        ],
        terminology: [
          { term: 'WAL', english: 'Write-Ahead Log', chichewa: 'Buku lolemba kusintha kulikonse motsatizana disk yeniyeni isanasinthidwe.' },
          { term: 'UUIDv7', english: 'Time-Ordered UUID', chichewa: 'ID yapadera yomwe imakula motsatira nthawi kuti B-Tree index isabalalike.' }
        ],
        syntaxNotes: 'Append WAL -> fsync() -> Acknowledge COMMIT -> Background Checkpoint -> Heap',
        codeExample: `const wal = [];
const ledger = { Chifundo: 120000, Kondwani: 45000 };

function transfer(from, to, amount) {
  const txId = "TX-" + (wal.length + 1);
  if (ledger[from] < amount) throw new Error("Insufficient balance");
  wal.push({ txId, op: "DEBIT", account: from, delta: -amount, status: "COMMITTED" });
  wal.push({ txId, op: "CREDIT", account: to, delta: +amount, status: "COMMITTED" });
  ledger[from] -= amount;
  ledger[to] += amount;
}

transfer("Chifundo", "Kondwani", 25000);
console.log("WAL Log:", wal);
console.log("Final Balances (MWK):", ledger);`,
        lineByLine: [
          { line: 'wal.push(...)', meaning: 'Append-only journal yomwe ingathe kubwezeretsa balances pambuyo pa crash.' }
        ],
        expectedOutput: `WAL Log: [{"txId":"TX-1","op":"DEBIT",...}]
Final Balances (MWK): {"Chifundo":95000,"Kondwani":70000}`,
        practicalDemo: {
          scenarioTitle: 'Crash Recovery Replay Simulation',
          steps: ['Sinthani ndalama ziwiri ndikuwonanso replay ya WAL.'],
          code: `const events = [{ acc: "A", d: 5000 }, { acc: "A", d: -1200 }];\nconsole.log("Recovered:", events.reduce((s, e) => s + e.d, 0));`
        },
        commonMistakes: ['Kugwiritsa ntchito random UUIDv4 monga Clustered Primary Key pa tables zazikulu (imapangitsa B-Tree fragmentation).'],
        troubleshooting: [{ symptom: 'Disk I/O spike every 5 minutes', cause: 'Checkpoints zikusungitsa dirty pages zambiri nthawi imodzi.', fix: 'Kwezani checkpoint_completion_target kapena WAL buffer size.' }],
        exercises: [{ prompt: 'Onjezerani rollback logic ngati `ledger[from] < amount` m’ma transaction.', solution: `console.log("Aborted cleanly — zero partial writes!");` }],
        quiz: [{ question: 'Chifukwa chiyani WAL imalemba disk isanasinthe data pages?', options: ['Kuonjezera mtundu wa SQL', 'Kuonetsetsa Atomicity ndi Durability ngakhale magetsi atathima', 'Kuchotsa ma indexes'], correctIndex: 1, explanation: 'Sequential WAL replay restores committed state and discards uncommitted work after a crash.' }],
        assessment: { title: 'OLTP vs OLAP Decision', prompt: 'Fotokozani chifukwa chomwe report ya zaka 5 sikuyenera kuthamangira pa OLTP database yomwe ikulandira malonda.', passingCriteria: ['Lock contention & columnar analytical separation'] },
        furtherReading: ['Designing Data-Intensive Applications: Storage & Retrieval'],
        references: [{ label: 'PostgreSQL Internals: WAL', url: 'https://www.postgresql.org/docs/current/wal-intro.html', type: 'Technical Reference' }]
      })
    ]
  },

  sql: {
    en: {
      title: 'SQL',
      chichewaTitle: 'SQL: Window Functions, CTEs & Query Mastery',
      tagline: 'Master analytical Window Functions, Recursive CTEs, complex joins, and production SQL patterns.',
      description:
        'Progress from SELECT/WHERE/JOIN fundamentals to Senior SQL Engineering: Window Functions (ROW_NUMBER, RANK, LAG/LEAD, running totals), Recursive CTEs for org/category hierarchies, and Sargable predicate design.',
      objectives: [
        'Write complex multi-table INNER, LEFT, and ANTI-JOIN queries cleanly.',
        'Compute rankings, moving averages, and running balances using OVER (PARTITION BY ... ORDER BY ...).',
        'Traverse hierarchical trees (categories, reporting lines) with Recursive CTEs (`WITH RECURSIVE`).',
        'Avoid non-Sargable expressions inside WHERE clauses so indexes stay fast.'
      ],
      prerequisites: ['Database Fundamentals'],
      capstoneTitle: 'National Revenue & Running Ledger Analytics Suite',
      capstoneScenario: 'Build executive SQL queries producing monthly regional rankings, cumulative cashflows, and cohort retention.',
      capstoneRequirements: ['CTEs for readability', 'Window functions without self-join O(n^2) slowdowns']
    },
    expertPillars: [
      {
        pillarNy: '1. Window Functions & Analytical Reporting',
        pillarEn: '1. Window Functions & Analytical Reporting',
        topicsNy: [
          '`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()` pa Top-N-Per-Group queries',
          'Running totals ndi moving averages pogwiritsa ntchito `SUM(...) OVER (PARTITION BY ... ORDER BY ... ROWS BETWEEN ...)`',
          '`LAG()` ndi `LEAD()` poyerekeza malonda a mwezi uno ndi mwezi watha popanda self-join'
        ],
        topicsEn: [
          '`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()` for Top-N-Per-Group & Deduplication',
          'Cumulative Aggregates & Framing (`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`)',
          '`LAG()` / `LEAD()` Period-over-Period Growth & Sessionization without O(n²) Self-Joins'
        ]
      },
      {
        pillarNy: '2. CTEs, Recursive Trees & Query Execution Order',
        pillarEn: '2. CTEs, Recursive Trees & Query Execution Order',
        topicsNy: [
          'Logical Query Processing Order: FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> WINDOW -> SELECT -> ORDER BY',
          '`WITH RECURSIVE` poyenda mu ma hierarchy (org charts, category trees)',
          'Sargable predicates (`created_at >= ...` m’malo mwa `YEAR(created_at) = 2026`)'
        ],
        topicsEn: [
          'Logical Evaluation Order: FROM -> WHERE -> GROUP BY -> HAVING -> WINDOW -> SELECT -> ORDER BY -> LIMIT',
          'Recursive CTEs (`WITH RECURSIVE`) for Arbitrary-Depth Graphs & Bill of Materials',
          'SARGable Predicates: Keeping Indexed Columns Unwrapped for Index Range Scans'
        ]
      }
    ],
    extraModules: DATABASES_EXPANDED_PATCHES.sql.extraModules,
    extraLessons: [
      createLesson({
        slug: 'window-functions-and-ctes',
        title: 'Senior Mastery: Window Functions, CTEs & Sargable Queries',
        titleEn: 'Senior Mastery: Window Functions, CTEs & Sargable Queries',
        level: 'Professional',
        duration: '32 min',
        sandboxType: 'sql',
        introduction:
          'Akatswiri a SQL samalemba ma subqueries osokoneza kapena self-joins zochedwa. Amagwiritsa ntchito Common Table Expressions (CTEs) ndi Window Functions (`OVER (...)`) kuti apange rankings ndi running totals mwachangu.',
        introEn:
          'Senior engineers replace brittle nested subqueries and slow O(n²) self-joins with readable Common Table Expressions (CTEs) and analytical Window Functions (`ROW_NUMBER`, `RANK`, `LAG`, running `SUM`).',
        objectives: [
          'Kumvetsa Logical Order ya SQL (WHERE imayenda isanafike GROUP BY kapena SELECT).',
          'Kukonza queries zothandiza kuwerengera Top N per category ndi SARGable filters.'
        ],
        objectivesEn: [
          'Master SQL Logical Execution Order and Sargable WHERE predicates.',
          'Write clean aggregations using GROUP BY, HAVING, and HAVING vs WHERE.'
        ],
        prerequisites: ['SQL SELECT, WHERE, JOIN & GROUP BY'],
        explanationSections: [
          {
            heading: 'SARGable Queries & Why Functions on Columns Kill Indexes',
            body: 'Ngati mulemba `WHERE YEAR(date_col) = 2026`, index yomwe ili pa `date_col` siigwira ntchito chifukwa database iyenera kuwerengera `YEAR()` pa row iliyonse! Lembani `WHERE date_col >= \'2026-01-01\' AND date_col < \'2027-01-01\'`.',
            bodyEn:
              'Wrapping an indexed column inside a function (e.g. `WHERE YEAR(created_at) = 2026`) forces a full table scan because the B-Tree stores raw values, not transformed expressions. Use range boundaries (`>= \'2026-01-01\' AND < \'2027-01-01\'`) instead.'
          }
        ],
        terminology: [
          { term: 'SARGable', english: 'Search Argument Able', chichewa: 'Query yolembedwa mwanjira yoti database ithanso kugwiritsa ntchito index mosachedwa.' },
          { term: 'Window Function', english: 'Analytical OVER() Function', chichewa: 'Function yowerengera pa gulu la mizere popanda kugwetsa mizereyo kukhala row imodzi monga GROUP BY.' }
        ],
        syntaxNotes: 'SELECT mbeu, SUM(matumba_50kg) AS total FROM zaulimi GROUP BY mbeu ORDER BY total DESC;',
        codeExample: `SELECT dzina, mzinda, COUNT(*) AS maoda, SUM(mtengo_mwk) AS ndalama_zonse
FROM ophunzira
JOIN malonda ON ophunzira.id = malonda.ophunzira_id
GROUP BY dzina, mzinda
ORDER BY ndalama_zonse DESC;`,
        lineByLine: [
          { line: 'JOIN malonda ON ...', meaning: 'Imalumikiza wophunzira aliyense ndi zomwe anagula.' },
          { line: 'GROUP BY dzina, mzinda', meaning: 'Imaunjika ndalama zonse za munthu aliyense.' }
        ],
        expectedOutput: 'Tebulo lowonetsa ndalama zonse zomwe wophunzira aliyense wagulitsa kuchoka pamwamba.',
        practicalDemo: {
          scenarioTitle: 'Sargable Regional Harvest Summary',
          steps: ['Yesani query yowerengera matumba a mbeu zoposa 70.'],
          code: `SELECT mbeu, SUM(matumba_50kg) AS matumba FROM zaulimi WHERE matumba_50kg >= 70 GROUP BY mbeu;`
        },
        commonMistakes: ['Kuyesa kugwiritsa ntchito column alias ya mu SELECT mkati mwa WHERE (WHERE imayenda patsogolo pa SELECT!).'],
        troubleshooting: [{ symptom: 'Non-grouped column error', cause: 'Column yatchulidwa mu SELECT yopanda aggregate ndipo sili mu GROUP BY.', fix: 'Onjezerani column mu GROUP BY kapena yikani mu MAX/SUM.' }],
        exercises: [{ prompt: 'Pezani ndalama zonse zomwe zagulitsidwa pa chinthu chilichonse (group by chinthu).', solution: `SELECT chinthu, SUM(mtengo_mwk) AS total FROM malonda GROUP BY chinthu ORDER BY total DESC;` }],
        quiz: [{ question: 'Chifukwa chiyani `WHERE LOWER(email) = ...` imachedwetsa table lalikulu?', options: ['Imasokoneza JOIN', 'Imalepheretsa standard B-Tree index kugwira ntchito (Non-SARGable)', 'Imachotsa Primary Key'], correctIndex: 1, explanation: 'Standard B-Tree indexes index raw column values; use expression indexes or normalized storage instead.' }],
        assessment: { title: 'Window Function Mastery', prompt: 'Fotokozani kusiyana pakati pa `RANK()` ndi `DENSE_RANK()` pa zotsatira za mayeso ofanana.', passingCriteria: ['Gap skipping vs contiguous ranks'] },
        furtherReading: ['PostgreSQL Docs: Window Functions & CTEs'],
        references: [{ label: 'PostgreSQL Window Functions', url: 'https://www.postgresql.org/docs/current/tutorial-window.html', type: 'Technical Reference' }]
      })
    ]
  },

  mysql: {
    en: {
      title: 'MySQL',
      chichewaTitle: 'MySQL: InnoDB Internals, Composite Indexes & Replication',
      tagline: 'Master InnoDB Clustered Indexes, Leftmost Prefix rules, Locking/Deadlocks, and High Availability.',
      description:
        'Go deep into MySQL 8+: InnoDB Clustered Index vs Secondary Index lookups, Composite Index column ordering, Deadlock prevention, Read Replicas, and JSON/Generated Columns.',
      objectives: [
        'Explain how InnoDB stores table rows directly inside the Primary Key Clustered B+Tree.',
        'Order Composite Index columns `(tenant_id, status, created_at)` using the Leftmost Prefix & Equality-First rule.',
        'Diagnose `SHOW ENGINE INNODB STATUS` deadlocks and lock waits.',
        'Configure utf8mb4_unicode_ci properly and avoid legacy 3-byte utf8 bugs.'
      ],
      prerequisites: ['SQL Fundamentals'],
      capstoneTitle: 'High-Throughput E-Commerce MySQL Schema',
      capstoneScenario: 'Architect an InnoDB order ledger avoiding secondary lookup bloat and gap-lock deadlocks.',
      capstoneRequirements: ['Covering indexes on hot queries', 'utf8mb4 strict SQL modes']
    },
    expertPillars: [
      {
        pillarNy: '1. InnoDB Architecture & Composite Index Ordering',
        pillarEn: '1. InnoDB Architecture & Composite Index Ordering',
        topicsNy: [
          'Clustered Primary Key vs Secondary Index (Double Lookup vs Covering Index)',
          'Composite Index Leftmost Prefix: Equality columns patsogolo, Range columns kumapeto',
          'utf8mb4 vs utf8mb3 ndi STRICT_TRANS_TABLES sql_mode'
        ],
        topicsEn: [
          'InnoDB Clustered Index (Leaf = Full Row) vs Secondary Index Bookmark Lookup & Covering Indexes',
          'Composite B-Tree Leftmost Prefix Rule: Equality Predicates -> Sort -> Range Columns',
          'Charset Precision (`utf8mb4`), STRICT_TRANS_TABLES, and Redo/Undo Log Tuning'
        ]
      }
    ],
    extraModules: DATABASES_EXPANDED_PATCHES.mysql.extraModules,
    extraLessons: [
      createLesson({
        slug: 'innodb-indexes-and-covering-scans',
        title: 'Senior Mastery: InnoDB Clustered Keys & Leftmost Prefix Indexing',
        titleEn: 'Senior Mastery: InnoDB Clustered Keys & Leftmost Prefix Indexing',
        level: 'Professional',
        duration: '28 min',
        sandboxType: 'sql',
        introduction:
          'Mu MySQL InnoDB, Primary Key si index wamba chabe—ndiyo tebulo lokha (Clustered Index)! Kumvetsa zimenezi kumathandiza kukonza ma queries amene amathamanga 100x.',
        introEn:
          'In MySQL InnoDB, the Primary Key is not just an index—its B+Tree leaf pages contain the physical table rows themselves. Senior engineers design composite indexes and narrow Primary Keys around this architecture.',
        objectives: [
          'Kumvetsa kusiyana kwa Clustered Index ndi Secondary Index.',
          'Kukonza Composite Index pogwiritsa ntchito Leftmost Prefix.'
        ],
        objectivesEn: [
          'Understand Clustered Index storage bloat from wide Primary Keys.',
          'Apply the Leftmost Prefix and Covering Index principles.'
        ],
        prerequisites: ['MySQL Schemas & Constraints'],
        explanationSections: [
          {
            heading: 'Why Secondary Indexes Carry the Primary Key',
            body: 'Secondary index iliyonse mu InnoDB imasunga mtengo wa Primary Key kuti izipeza row yeniyeni. Ngati PK yanu ili VARCHAR(36) UUID m’malo mwa BIGINT (8 bytes), index iliyonse imakula kwambiri.',
            bodyEn:
              'Every Secondary Index in InnoDB stores the Primary Key as its row pointer. Keeping PKs compact (8-byte BIGINT or binary 16-byte UUIDv7) shrinks every secondary index and increases Buffer Pool cache hit rates.'
          }
        ],
        terminology: [
          { term: 'Covering Index', english: 'Index-Only Scan', chichewa: 'Index yomwe ili ndi ma columns onse omwe SELECT ikufuna kotero disk heap siiwerengedwa.' }
        ],
        syntaxNotes: 'CREATE INDEX idx_orders_user_date ON orders (user_id, status, created_at);',
        codeExample: `SELECT chinthu, COUNT(*) AS kuchuluka, SUM(mtengo_mwk) AS total
FROM malonda
GROUP BY chinthu
ORDER BY total DESC;`,
        lineByLine: [{ line: 'GROUP BY chinthu', meaning: 'Index pa (chinthu, mtengo_mwk) ingakhale Covering Index popanda kuwerenga tebulo lonse.' }],
        expectedOutput: 'Zotsatira za malonda zowerengedwa mwachangu.',
        practicalDemo: {
          scenarioTitle: 'Filtered Aggregation',
          steps: ['Yendetsani SELECT yofufuza malonda a ku Blantyre kapena Lilongwe.'],
          code: `SELECT dzina, mtengo_mwk FROM ophunzira JOIN malonda ON ophunzira.id = malonda.ophunzira_id WHERE mzinda = 'Lilongwe';`
        },
        commonMistakes: ['Kupanga ma indexes 12 osiyanasiyana pa tebulo limodzi zomwe zimachedwetsa INSERT/UPDATE.'],
        troubleshooting: [{ symptom: 'Slow JOIN despite index on right column', cause: 'Leftmost column ya composite index sinali mu WHERE.', fix: 'Ikani column ya equality patsogolo pa composite index.' }],
        exercises: [{ prompt: 'Pezani ndalama zonse za munthu yemwe wagula chinthu chachikulu kwambiri.', solution: `SELECT MAX(mtengo_mwk) AS max_sale FROM malonda;` }],
        quiz: [{ question: 'Mu composite index `(mzinda, kalasi, mphambu)`, ndi query iti yomwe singagwiritse ntchito index bwino?', options: ['WHERE mzinda = \'Lilongwe\'', 'WHERE mphambu > 90 (popanda mzinda)', 'WHERE mzinda = \'Zomba\' AND kalasi = \'Form 4\''], correctIndex: 1, explanation: 'Skipping the leftmost column breaks the B-Tree leftmost prefix scan.' }],
        assessment: { title: 'InnoDB Design Audit', prompt: 'Fotokozani phindu la Covering Index mu MySQL.', passingCriteria: ['Using index / Zero heap lookup'] },
        furtherReading: ['MySQL 8.0 Reference Manual: InnoDB Clustered & Secondary Indexes'],
        references: [{ label: 'MySQL Optimization Docs', url: 'https://dev.mysql.com/doc/refman/8.0/en/innodb-index-types.html', type: 'Technical Reference' }]
      })
    ]
  },

  postgresql: {
    en: {
      title: 'PostgreSQL',
      chichewaTitle: 'PostgreSQL: MVCC, EXPLAIN ANALYZE, GIN/JSONB & Partitioning',
      tagline: 'Master PostgreSQL internals: MVCC tuples, VACUUM, GIN/GiST indexes, JSONB, and query plan tuning.',
      description:
        'Enterprise PostgreSQL engineering: reading EXPLAIN (ANALYZE, BUFFERS), Partial & Expression Indexes, GIN indexes over JSONB and Full-Text Search, MVCC transaction isolation, VACUUM/Autovacuum tuning, and Table Partitioning.',
      objectives: [
        'Read `EXPLAIN (ANALYZE, BUFFERS)` query plans to spot Sequential Scans, Nested Loop traps, and Disk Spills.',
        'Index semi-structured JSONB payloads efficiently with GIN (`jsonb_path_ops`) and Partial Indexes.',
        'Explain PostgreSQL MVCC (xmin/xmax row versions), Dead Tuples, and Autovacuum prevents Transaction ID Wraparound.',
        'Select between READ COMMITTED, REPEATABLE READ, and SERIALIZABLE isolation levels.'
      ],
      prerequisites: ['SQL Mastery'],
      capstoneTitle: 'Multi-Tenant SaaS Ledger on PostgreSQL',
      capstoneScenario: 'Tune a multi-million-row invoice table with Partial Indexes, JSONB metadata indexing, and safe concurrency.',
      capstoneRequirements: ['EXPLAIN ANALYZE plan diagnosis', 'Partial & GIN index definitions']
    },
    expertPillars: [
      {
        pillarNy: '1. Query Tuning ndi EXPLAIN (ANALYZE, BUFFERS)',
        pillarEn: '1. Query Planner & EXPLAIN (ANALYZE, BUFFERS)',
        topicsNy: [
          'Seq Scan vs Index Scan vs Index Only Scan vs Bitmap Heap Scan',
          'Nested Loop vs Hash Join vs Merge Join ndi mmene Planner imasankhira',
          'Partial Indexes (`WHERE deleted_at IS NULL`) ndi GIN Indexes pa `jsonb` / `tsvector`'
        ],
        topicsEn: [
          'Seq Scan vs Index Scan vs Index-Only Scan (Visibility Map) vs Bitmap Heap Scan',
          'Join Strategies: Nested Loop vs Hash Join (`work_mem`) vs Merge Join',
          'Partial Indexes, Expression Indexes, and GIN Indexes (`jsonb_path_ops`, `tsvector`)'
        ]
      },
      {
        pillarNy: '2. MVCC Internals, Autovacuum & Table Partitioning',
        pillarEn: '2. MVCC Internals, Autovacuum & Table Partitioning',
        topicsNy: [
          'MVCC (Multi-Version Concurrency Control): readers never block writers, writers never block readers',
          'Dead Tuples, Table Bloat, ndi ntchito ya Autovacuum + HOT (Heap-Only Tuple) updates',
          'Declarative Range Partitioning pa time-series tables zazikulu'
        ],
        topicsEn: [
          'MVCC Tuple Versioning (`xmin`/`xmax`): Snapshot Isolation & Non-Blocking Reads',
          'Dead Tuple Reclamation, Autovacuum Cost Limits, HOT Updates & XID Wraparound Prevention',
          'Declarative Partitioning (Range / List / Hash) and Connection Pooling (`PgBouncer`)'
        ]
      }
    ],
    extraModules: DATABASES_EXPANDED_PATCHES.postgresql.extraModules,
    extraLessons: [
      createLesson({
        slug: 'pg-mvcc-vacuum-and-explain',
        title: 'Senior Mastery: PostgreSQL MVCC, EXPLAIN Plans & Partial Indexing',
        titleEn: 'Senior Mastery: PostgreSQL MVCC, EXPLAIN Plans & Partial Indexing',
        level: 'Professional',
        duration: '34 min',
        sandboxType: 'javascript',
        introduction:
          'PostgreSQL ndi database yotchuka kwambiri pa enterprise applications chifukwa cha MVCC (Multi-Version Concurrency Control), GIN JSONB indexes, ndi EXPLAIN ANALYZE. Koma ngati simumvetsa Dead Tuples ndi Autovacuum, performance idzagwa.',
        introEn:
          'PostgreSQL powers mission-critical financial and SaaS workloads thanks to MVCC Snapshot Isolation, rich index types (B-Tree, GIN, GiST, BRIN), and transparent EXPLAIN query plans. Senior engineers master tuple visibility and Autovacuum.',
        objectives: [
          'Kufotokoza momwe MVCC imasungira ma versions awiri a row imodzi panthawi ya concurrent transactions.',
          'Kuona chifukwa chomwe Partial Indexes ndi BRIN indexes zimachepetsa kukula kwa disk ndi 80%.'
        ],
        objectivesEn: [
          'Trace MVCC tuple snapshots (xmin/xmax) across concurrent read/write transactions.',
          'Design Partial Indexes and diagnose query plans cleanly.'
        ],
        prerequisites: ['PostgreSQL Indexing & Analytics'],
        explanationSections: [
          {
            heading: 'How MVCC Works Without Blocking Readers',
            body: 'Mukasintha row mu PostgreSQL, version yakale siichotsedwa nthawi yomweyo; imalandira `xmax` ndipo version yatsopano imalandira `xmin` yatsopano. Transaction yomwe inayamba kale imawonabe snapshot yakale popanda locks! Kenako `VACUUM` imayeretsa ma dead tuples.',
            bodyEn:
              'Updates in PostgreSQL append a new tuple version (`xmin = current_tx`) and mark the old tuple expired (`xmax = current_tx`). Older snapshots continue reading the prior tuple lock-free until Autovacuum marks dead space reusable.'
          }
        ],
        terminology: [
          { term: 'MVCC', english: 'Multi-Version Concurrency Control', chichewa: 'Njira yomwe owerenga ndi olemba amagwira ntchito nthawi imodzi popanda kutsekana.' },
          { term: 'Partial Index', english: 'Filtered Index', chichewa: 'Index yomwe imasunga mizere yokhayo yokwaniritsa WHERE condition (monga unpaid invoices okha).' }
        ],
        syntaxNotes: 'CREATE INDEX CONCURRENTLY idx_unpaid ON invoices (due_date) WHERE status = \'UNPAID\';',
        codeExample: `// PostgreSQL MVCC Snapshot Simulator
const heapTuples = [
  { id: 1, name: "Maize 50kg", price: 38000, xmin: 100, xmax: Infinity }
];

function updatePrice(txId, id, newPrice) {
  const active = heapTuples.find(t => t.id === id && t.xmax === Infinity);
  active.xmax = txId; // expire old tuple for newer snapshots
  heapTuples.push({ id, name: active.name, price: newPrice, xmin: txId, xmax: Infinity });
}

function readAtSnapshot(txSnapshot) {
  return heapTuples.filter(t => t.xmin <= txSnapshot && t.xmax > txSnapshot);
}

updatePrice(105, 1, 42000);
console.log("Reader at Tx 102 sees:", readAtSnapshot(102));
console.log("Reader at Tx 106 sees:", readAtSnapshot(106));`,
        lineByLine: [
          { line: 't.xmin <= txSnapshot && t.xmax > txSnapshot', meaning: 'Lamulo la MVCC visibility lomwe limapangitsa Snapshot Isolation kugwira ntchito popanda locks.' }
        ],
        expectedOutput: `Reader at Tx 102 sees: [{"id":1,"name":"Maize 50kg","price":38000,...}]
Reader at Tx 106 sees: [{"id":1,"name":"Maize 50kg","price":42000,...}]`,
        practicalDemo: {
          scenarioTitle: 'Partial Index Size Reduction Simulation',
          steps: ['Onani kuchepa kwa index ngati 5% yokha ya ma invoices ndi UNPAID.'],
          code: `const totalRows = 1000000, unpaid = 45000;\nconsole.log("Full Index entries:", totalRows, "| Partial Index:", unpaid);`
        },
        commonMistakes: ['Kugwiritsa ntchito `CREATE INDEX` wopanda `CONCURRENTLY` pa production table (imayimitsa writes zonse!).'],
        troubleshooting: [{ symptom: 'Table size growing even after DELETEs', cause: 'Long-running idle transaction (`idle in transaction`) ikulepheretsa Autovacuum kuchotsa dead tuples.', fix: 'Khazikitsani `idle_in_transaction_session_timeout = \'5min\'`.' }],
        exercises: [{ prompt: 'Onjezerani update ina pa `txId = 110` ndi mtengo `45000` ndikuwona reader pa `108` vs `112`.', solution: `updatePrice(110, 1, 45000); console.log(readAtSnapshot(108), readAtSnapshot(112));` }],
        quiz: [{ question: 'Ndi flag iti yomwe muyenera kuyika popanga index pa live PostgreSQL production table kuti writes zisaime?', options: ['FAST', 'CONCURRENTLY', 'IMMEDIATE'], correctIndex: 1, explanation: '`CREATE INDEX CONCURRENTLY` builds the index in two scans without acquiring an exclusive table write lock.' }],
        assessment: { title: 'Autovacuum & Isolation', prompt: 'Fotokozani phindu la Partial Index vs Full Index pa soft-deleted rows.', passingCriteria: ['Smaller index footprint & faster writes'] },
        furtherReading: ['PostgreSQL Docs: MVCC & Concurrency Control'],
        references: [{ label: 'PostgreSQL MVCC Docs', url: 'https://www.postgresql.org/docs/current/mvcc.html', type: 'Technical Reference' }]
      })
    ]
  },

  sqlite: {
    en: {
      title: 'SQLite',
      chichewaTitle: 'SQLite: WAL Mode, Pragmas & Edge/Offline Architecture',
      tagline: 'Production SQLite for mobile apps, Electron/desktop software, and edge single-node backends.',
      description:
        'Master production SQLite beyond toy prototypes: PRAGMA journal_mode=WAL, busy_timeout, synchronous=NORMAL, foreign_keys=ON, FTS5 full-text search, Litestream replication, and safe concurrency.',
      objectives: [
        'Enable `PRAGMA journal_mode = WAL` and `PRAGMA synchronous = NORMAL` for concurrent reads + fast writes.',
        'Prevent `SQLITE_BUSY` errors with `busy_timeout` and `BEGIN IMMEDIATE` transactions.',
        'Enforce relational integrity via `PRAGMA foreign_keys = ON` and `STRICT` tables.',
        'Build instant offline search in mobile/desktop apps using SQLite FTS5.'
      ],
      prerequisites: ['SQL Basics'],
      capstoneTitle: 'Offline-First Rural Clinic Sync Engine (SQLite)',
      capstoneScenario: 'Configure SQLite with WAL mode, STRICT schemas, and conflict-free delta logs for Malawian rural clinics.',
      capstoneRequirements: ['WAL + foreign_keys pragmas', 'Prepared parameterized statements']
    },
    expertPillars: [
      {
        pillarNy: '1. Production Pragmas, WAL Concurrency & STRICT Tables',
        pillarEn: '1. Production Pragmas, WAL Concurrency & STRICT Tables',
        topicsNy: [
          '`PRAGMA journal_mode = WAL`, `PRAGMA busy_timeout = 5000`, `PRAGMA foreign_keys = ON`',
          '`BEGIN IMMEDIATE` pofuna kupewa write-lock upgrade deadlocks',
          '`STRICT` tables mu SQLite 3.37+ ndi FTS5 Full-Text Search'
        ],
        topicsEn: [
          'Essential Production Pragmas: `journal_mode=WAL`, `synchronous=NORMAL`, `busy_timeout=5000`, `foreign_keys=ON`',
          'Single-Writer Concurrency: Why `BEGIN IMMEDIATE` Prevents `SQLITE_BUSY` Deadlocks',
          '`STRICT` Typed Tables, FTS5 Search, and Litestream S3 Streaming Backups'
        ]
      }
    ],
    extraModules: DATABASES_EXPANDED_PATCHES.sqlite.extraModules,
    extraLessons: [
      createLesson({
        slug: 'sqlite-production-pragmas-wal',
        title: 'Senior Mastery: Production SQLite (WAL Mode, STRICT & Concurrency)',
        titleEn: 'Senior Mastery: Production SQLite (WAL Mode, STRICT & Concurrency)',
        level: 'Professional',
        duration: '24 min',
        sandboxType: 'sql',
        introduction:
          'Anthu ambiri amaganiza kuti SQLite ndi ya mayeso okha, koma imatha kuyendetsa websites zazikulu ndi ma mobile apps okhala ndi WAL mode ndi STRICT typing.',
        introEn:
          'Modern SQLite in WAL mode handles thousands of concurrent reads per second in production SaaS and mobile apps. Senior engineers always harden connection initialization with essential PRAGMAs.',
        objectives: [
          'Kugwiritsa ntchito production PRAGMAs zofunika pa connection iliyonse.',
          'Kumvetsa kusiyana kwa Dynamic Type Affinity vs STRICT tables.'
        ],
        objectivesEn: [
          'Apply essential production PRAGMAs on startup.',
          'Enforce column data integrity with STRICT tables and Foreign Keys.'
        ],
        prerequisites: ['SQLite Offline-First Basics'],
        explanationSections: [
          {
            heading: 'Why Default SQLite Foreign Keys Are Off',
            body: 'Chifukwa cha backward compatibility, `PRAGMA foreign_keys` imakhala OFF poyamba connection iliyonse. Senior developer amayika `PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;` nthawi yomweyo app ikangotsegula DB.',
            bodyEn:
              'For legacy compatibility, SQLite starts every connection with Foreign Keys disabled andRollback journal active. Explicitly executing WAL + foreign_keys pragmas at connection open is non-negotiable in production.'
          }
        ],
        terminology: [
          { term: 'SQLITE_BUSY', english: 'Lock Contention Error', chichewa: 'Zolakwika zomwe zimachitika ma connections awiri akayesa kulemba nthawi imodzi popanda busy_timeout.' }
        ],
        syntaxNotes: 'PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL; PRAGMA foreign_keys = ON;',
        codeExample: `SELECT dzina, mphambu FROM ophunzira WHERE mphambu >= 85 ORDER BY mphambu DESC;`,
        lineByLine: [{ line: 'SELECT ...', meaning: 'Mu WAL mode, queries zowerenga izi zimathamanga nthawi imodzi pamene write imodzi ikuchitika.' }],
        expectedOutput: 'Tebulo la ophunzira okhala ndi mphambu >= 85.',
        practicalDemo: {
          scenarioTitle: 'Reporting Query Under Concurrent Reads',
          steps: ['Yendetsani query yowerengera averegi ya mphambu pa mzinda uliwonse.'],
          code: `SELECT mzinda, COUNT(*) AS total FROM ophunzira GROUP BY mzinda;`
        },
        commonMistakes: ['Kuyiwala `PRAGMA foreign_keys = ON` pa connection iliyonse yatsopano.'],
        troubleshooting: [{ symptom: 'SQLITE_BUSY immediate failure', cause: 'Palibe `busy_timeout` ndipo transaction ya `DEFERRED` ikuyesa kukweza lock.', fix: 'Gwiritsani ntchito `busy_timeout = 5000` ndi `BEGIN IMMEDIATE` pa writes.' }],
        exercises: [{ prompt: 'Pezani ophunzira okha a ku Blantyre kapena Zomba.', solution: `SELECT * FROM ophunzira WHERE mzinda IN ('Blantyre', 'Zomba');` }],
        quiz: [{ question: 'Kodi `PRAGMA journal_mode = WAL;` imathandiza bwanji mu SQLite?', options: ['Imasinthira SQLite kukhala MongoDB', 'Imalola readers ambiri kuwerenga nthawi imodzi pamene writer mmodzi akulemba', 'Imachotsa ma tables'], correctIndex: 1, explanation: 'WAL allows concurrent readers without blocking on an active writer.' }],
        assessment: { title: 'SQLite Connection Hardening', prompt: 'Lembani 4 PRAGMAs zomwe muyenera kuyika nthawi zonse mu SQLite production backend.', passingCriteria: ['journal_mode=WAL, foreign_keys=ON, busy_timeout, synchronous=NORMAL'] },
        furtherReading: ['SQLite Official Docs: Write-Ahead Logging'],
        references: [{ label: 'SQLite WAL Documentation', url: 'https://www.sqlite.org/wal.html', type: 'Technical Reference' }]
      })
    ]
  },

  'database-design': {
    en: {
      title: 'Database Design',
      chichewaTitle: 'Database Design: Domain Modeling, Polymorphism & Temporal Tables',
      tagline: 'Architect clean ER models, junction tables, audit trails, soft deletes, and multi-tenant isolation.',
      description:
        'Design resilient schemas that survive years of product evolution: Many-to-Many junction attributes, Polymorphic associations vs Exclusive Arcs, Soft Delete pitfalls, Temporal/Audit history tables, and Multi-Tenant patterns.',
      objectives: [
        'Choose properly between Single-Table Inheritance, Class-Table Inheritance, and Exclusive Arcs.',
        'Design immutable financial audit logs rather than destructive in-place balance edits.',
        'Avoid soft-delete unique-constraint bugs using partial unique indexes.',
        'Model Many-to-Many relationships with rich junction attributes and composite unique keys.'
      ],
      prerequisites: ['Database Fundamentals', 'SQL'],
      capstoneTitle: 'Multi-Tenant Malawian Cooperative ERP Schema',
      capstoneScenario: 'Model members, seasonal loans, repayments, and immutable audit entries cleanly.',
      capstoneRequirements: ['Zero destructive balance updates', 'Tenant-scoped constraints']
    },
    expertPillars: [
      {
        pillarNy: '1. Production Schema Patterns & Anti-Patterns',
        pillarEn: '1. Production Schema Patterns & Anti-Patterns',
        topicsNy: [
          'Immutable Append-Only Ledgers pa ndalama m’malo mosintha column ya balance yokha',
          'Polymorphic Associations: Exclusive Arcs vs Separate Join Tables (kuti Foreign Keys zigwire)',
          'Multi-Tenancy: Shared Schema + Tenant ID (+ Row-Level Security) vs Schema-per-Tenant'
        ],
        topicsEn: [
          'Double-Entry Immutable Financial Ledgers vs Mutable Balance Columns',
          'Polymorphic Modeling Without Breaking Foreign Keys (Exclusive Arcs / Supertype Tables)',
          'Soft Delete Unique Index Traps (`WHERE deleted_at IS NULL`) & Multi-Tenancy Isolation'
        ]
      }
    ],
    extraModules: DATABASES_EXPANDED_PATCHES['database-design'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'immutable-ledgers-and-multi-tenancy',
        title: 'Senior Mastery: Immutable Ledgers, Soft-Delete Traps & Multi-Tenancy',
        titleEn: 'Senior Mastery: Immutable Ledgers, Soft-Delete Traps & Multi-Tenancy',
        level: 'Professional',
        duration: '28 min',
        sandboxType: 'sql',
        introduction:
          'Pamene mukukonza database ya ndalama kapena SaaS yokhala ndi makampani ambiri (multi-tenant), kupanga schema yolakwika kumadzabweretsa bugs zovuta kukonza. Akatswiri amapanga immutable ledgers ndi strict constraints.',
        introEn:
          'Senior database architects avoid mutable financial balances, un-indexed soft-delete unique bugs, and broken polymorphic foreign keys by designing append-only ledgers and database-enforced invariants.',
        objectives: [
          'Kukonza tebulo la ledger lomwe silichotsa kapena kusintha mbiri yakale.',
          'Kupewa vuto la `UNIQUE(email)` pamene muli ndi `deleted_at` soft delete.'
        ],
        objectivesEn: [
          'Model append-only double-entry ledger records cleanly.',
          'Handle soft-delete uniqueness and multi-tenant foreign keys without anomalies.'
        ],
        prerequisites: ['Entity-Relationship (ER) Modeling'],
        explanationSections: [
          {
            heading: 'Never Store Only Mutable `balance` for Financial Systems',
            body: 'Ngati musunga `balance` yokha ndi kuchita `UPDATE accounts SET balance = balance - 5000`, munthu akamafunsa komwe ndalama zinapita mudzasowa umboni! Lembani ledger rows (+5000, -5000) zomwe sizisinthidwa (immutable).',
            bodyEn:
              'Never rely solely on a mutable `balance` column for money. Store immutable credit/debit ledger entries so every centavo/tambala is mathematically auditable at any point in time.'
          }
        ],
        terminology: [
          { term: 'Immutable Ledger', english: 'Append-Only Ledger', chichewa: 'Buku la ndalama lomwe sililola kusintha kapena kufufuta mzere wakale; kulakwitsa kumakonzedwa ndi reversing entry.' }
        ],
        syntaxNotes: 'CREATE UNIQUE INDEX uq_active_email ON users (email) WHERE deleted_at IS NULL;',
        codeExample: `SELECT ophunzira_id, SUM(mtengo_mwk) AS total_spent
FROM malonda
GROUP BY ophunzira_id
ORDER BY total_spent DESC;`,
        lineByLine: [{ line: 'SUM(mtengo_mwk)', meaning: 'Balance yeniyeni imatuluka mwa kuwerengera ledger entries m’malo mongodalira column imodzi yokha.' }],
        expectedOutput: 'Tebulo la ndalama zonse zomwe zasonkhanitsidwa kuchoka pa ledger rows.',
        practicalDemo: {
          scenarioTitle: 'Auditing Itemized Transactions',
          steps: ['Onani transaction iliyonse m’malonda kuti muwone traceability.'],
          code: `SELECT id, ophunzira_id, chinthu, mtengo_mwk FROM malonda ORDER BY id ASC;`
        },
        commonMistakes: ['Kugwiritsa ntchito Entity-Attribute-Value (EAV) tables zopanda types m’malo mwa proper columns kapena JSONB.'],
        troubleshooting: [{ symptom: 'User cannot re-register after deleting account', cause: 'Full `UNIQUE(email)` constraint ikuletsabe email ya soft-deleted user.', fix: 'Gwiritsani ntchito `CREATE UNIQUE INDEX ... WHERE deleted_at IS NULL`.' }],
        exercises: [{ prompt: 'Onani chiwerengero cha ma transactions pa chinthu chilichonse.', solution: `SELECT chinthu, COUNT(*) AS tx_count FROM malonda GROUP BY chinthu;` }],
        quiz: [{ question: 'Chifukwa chiyani makampani a fintech amakonda Append-Only Ledger?', options: ['Imaononga storage', 'Imapereka umboni wathunthu wa audit ndikuletsa kusokoneza mbiri', 'Sikugwiritsa ntchito SQL'], correctIndex: 1, explanation: 'Immutable ledger entries guarantee complete financial auditability and reconciliation.' }],
        assessment: { title: 'Schema Review Challenge', prompt: 'Fotokozani momwe mungasinthire `comment_target_id` ya polymorphic table kuti Foreign Keys zigwire ntchito.', passingCriteria: ['Supertype parent entity or separate nullable FK columns with CHECK constraint'] },
        furtherReading: ['PostgreSQL Docs: Constraints & Partial Unique Indexes'],
        references: [{ label: 'PostgreSQL Constraints', url: 'https://www.postgresql.org/docs/current/ddl-constraints.html', type: 'Technical Reference' }]
      })
    ]
  },

  'database-normalisation': {
    en: {
      title: 'Database Normalisation',
      chichewaTitle: 'Normalisation: 1NF, 2NF, 3NF, BCNF & Strategic Denormalisation',
      tagline: 'Eliminate update anomalies with BCNF/4NF and know precisely when to denormalise for read speed.',
      description:
        'Master Functional Dependencies, 1NF, 2NF, 3NF, Boyce-Codd Normal Form (BCNF), and Fourth Normal Form (4NF)—plus senior judgment on controlled denormalisation (Materialized Views, read-cache columns).',
      objectives: [
        'Identify insertion, update, and deletion anomalies immediately.',
        'Decompose tables cleanly to 3NF and Boyce-Codd Normal Form (BCNF).',
        'Decide analytically when controlled denormalisation or Materialized Views outperform pure joins.'
      ],
      prerequisites: ['Database Design'],
      capstoneTitle: 'University Registration Refactoring (Unnormalized -> BCNF)',
      capstoneScenario: 'Decompose a messy flat Excel export into BCNF tables plus one Materialized reporting summary.',
      capstoneRequirements: ['Functional dependency proof', 'Zero partial/transitive dependencies']
    },
    expertPillars: [
      {
        pillarNy: '1. BCNF, 4NF & Strategic Denormalisation',
        pillarEn: '1. BCNF, 4NF & Strategic Denormalisation',
        topicsNy: [
          'Functional Dependencies (`X -> Y`), Partial Dependencies (2NF), Transitive Dependencies (3NF)',
          'Boyce-Codd Normal Form (BCNF): determinant iliyonse iyenera kukhala Superkey',
          'Controlled Denormalisation: Materialized Views, Counter Caches, ndi JSONB Read Projections'
        ],
        topicsEn: [
          'Functional Dependencies (`X -> Y`), Candidate Keys, and Determinant Verification',
          'Boyce-Codd Normal Form (BCNF) & Multi-Valued Dependencies (4NF)',
          'Strategic Denormalisation: Materialized Views, Pre-aggregated Summaries & CQRS Read Models'
        ]
      }
    ],
    extraModules: DATABASES_EXPANDED_PATCHES['database-normalisation'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'bcnf-and-strategic-denormalisation',
        title: 'Senior Mastery: BCNF, Anomalies & Strategic Denormalisation',
        titleEn: 'Senior Mastery: BCNF, Anomalies & Strategic Denormalisation',
        level: 'Professional',
        duration: '26 min',
        sandboxType: 'javascript',
        introduction:
          '3NF si mapeto! Akatswiri amakwaniritsa BCNF (Boyce-Codd Normal Form) kuti achotse anomalies pa composite keys, komanso amadziwa nthawi yoyenera kugwiritsa ntchito Materialized Views pa read-heavy dashboards.',
        introEn:
          'Senior engineers normalize transactional systems to 3NF/BCNF to prevent update anomalies, while applying controlled denormalisation (Materialized Views, summary snapshots) selectively for heavy analytical reads.',
        objectives: [
          'Kusiyanitsa 3NF ndi BCNF pamene pali overlapping candidate keys.',
          'Kumvetsa nthawi yomwe denormalisation imathandiza popanda kusokoneza source of truth.'
        ],
        objectivesEn: [
          'Verify BCNF compliance where every determinant is a superkey.',
          'Apply Materialized Read Projections without corrupting the normalized source of truth.'
        ],
        prerequisites: ['1NF, 2NF & 3NF Normalisation'],
        explanationSections: [
          {
            heading: 'Normalize for Writes, Denormalize Safely for Reads',
            body: 'Malamulo a senior engineer ndi osavuta: sungani Source of Truth mu BCNF (normalized), ndipo ngati dashboard ikufuna 6-table join imene ikutenga 4 seconds, pangani Materialized View kapena summary projection yomwe imachokera ku BCNF tables.',
            bodyEn:
              'Normalize your canonical write tables to 3NF/BCNF so facts live in one place. When analytical dashboards need instant response times, derive Materialized Views or CQRS read models from those normalized tables.'
          }
        ],
        terminology: [
          { term: 'BCNF', english: 'Boyce-Codd Normal Form', chichewa: 'Mulingo wapamwamba wa 3NF womwe umaletsa non-superkey iliyonse kuwonetsa column ina.' }
        ],
        syntaxNotes: 'Every determinant X -> Y must have X as a Superkey (BCNF rule).',
        codeExample: `// Source of truth (Normalized 3NF/BCNF)
const students = [{ id: 1, name: "Chisomo", districtId: 10 }];
const districts = { 10: "Lilongwe" };
const orders = [{ id: 501, studentId: 1, totalMwk: 45000 }];

// Derived Read Projection (Safe Denormalised View)
const dashboardView = orders.map(o => {
  const st = students.find(s => s.id === o.studentId);
  return { orderId: o.id, student: st.name, district: districts[st.districtId], totalMwk: o.totalMwk };
});
console.log("Safe Read Projection:", dashboardView);`,
        lineByLine: [{ line: 'dashboardView', meaning: 'Read projection yomwe imasonkhanitsa zotsatira zokonzeka popanda kusintha source of truth.' }],
        expectedOutput: `Safe Read Projection: [{"orderId":501,"student":"Chisomo","district":"Lilongwe","totalMwk":45000}]`,
        practicalDemo: {
          scenarioTitle: 'Detecting Update Anomalies',
          steps: ['Onani vuto ngati dzina la district linasungidwa mwa 5000 rows mosagwirizana.'],
          code: `const badRows = [{ city: "Lilongwe" }, { city: "Lilongwe City" }];\nconsole.log("Unique spellings conflict:", new Set(badRows.map(r => r.city)).size);`
        },
        commonMistakes: ['Kuchita denormalize poyambira zinthu isanapezeke performance bottleneck yeniyeni.'],
        troubleshooting: [{ symptom: 'Stale numbers on summary dashboard', cause: 'Materialized view sinapangidwe refresh.', fix: 'Yikani `REFRESH MATERIALIZED VIEW CONCURRENTLY` pa schedule.' }],
        exercises: [{ prompt: 'Gawani tebulo la `(student_id, course, instructor)` ngati instructor aliyense amaphunzitsa course imodzi yokha.', solution: 'Tables: Enrollment(student_id, instructor_id) and InstructorCourse(instructor_id, course).' }],
        quiz: [{ question: 'Kodi BCNF imaonjezera lamulo lanji pa 3NF?', options: ['Imaletsa ma primary keys', 'Determinant iliyonse (X mu X -> Y) iyenera kukhala Superkey', 'Imaika arrays mu column imodzi'], correctIndex: 1, explanation: 'BCNF closes the loophole in 3NF when non-prime attributes determine part of a candidate key.' }],
        assessment: { title: 'BCNF Proof', prompt: 'Fotokozani chifukwa chomwe Excel spreadsheet imodzi ya maoda amakampani ili ndi Update, Insertion, ndi Deletion anomalies.', passingCriteria: ['Clear example of all 3 anomalies'] },
        furtherReading: ['Codd Relational Model & BCNF Proofs'],
        references: [{ label: 'PostgreSQL Materialized Views', url: 'https://www.postgresql.org/docs/current/rules-materializedviews.html', type: 'Technical Reference' }]
      })
    ]
  },

  'database-administration': {
    en: {
      title: 'Database Administration',
      chichewaTitle: 'DBA Mastery: PITR Backups, Connection Pooling & Zero-Downtime Migrations',
      tagline: 'Operate production databases safely: PITR restores, PgBouncer pooling, slow-query profiling, and online migrations.',
      description:
        'Essential DBA & SRE skills: RPO vs RTO targets, Point-In-Time Recovery (PITR) restore drills, Expand-and-Contract zero-downtime schema migrations, Connection Pool sizing (`(cores * 2) + disks`), and bloat/lock monitoring.',
      objectives: [
        'Define RPO (Recovery Point Objective) and RTO (Recovery Time Objective) and test PITR restores.',
        'Execute Zero-Downtime DDL migrations (Expand & Contract pattern) without AccessExclusiveLock outages.',
        'Calculate optimal Connection Pool sizing and deploy PgBouncer transaction pooling.',
        'Identify blocking lock trees via `pg_stat_activity`.'
      ],
      prerequisites: ['SQL', 'PostgreSQL or MySQL'],
      capstoneTitle: 'Zero-Downtime Production Migration & Disaster Runbook',
      capstoneScenario: 'Split a live `full_name` column into `first_name` / `last_name` without dropping a single user request.',
      capstoneRequirements: ['Expand-and-Contract 4-step migration', 'Verified PITR restore drill']
    },
    expertPillars: [
      {
        pillarNy: '1. Zero-Downtime Migrations, Pooling & Disaster Recovery (PITR)',
        pillarEn: '1. Zero-Downtime Migrations, Pooling & Disaster Recovery (PITR)',
        topicsNy: [
          'Expand-and-Contract Pattern: kuwonjezera column, backfill m’ma batches, kusintha app, kenako kuchotsa yakale',
          'Point-In-Time Recovery (PITR): kubwezeretsa database ku sekondi yeniyeni pogwiritsa ntchito Base Backup + WAL archive',
          'Connection Pooling (`PgBouncer`): chifukwa chomwe connections 2,000 zimapha CPU ndipo connections 30 zimathamanga'
        ],
        topicsEn: [
          'Zero-Downtime Schema Changes: Expand-and-Contract & `lock_timeout` Guardrails',
          'RPO/RTO Targets & Continuous Archiving / Point-In-Time Recovery (PITR) Drills',
          'Connection Pool Math (`PgBouncer` Transaction Mode) & Lock-Wait Forensics'
        ]
      }
    ],
    extraModules: DATABASES_EXPANDED_PATCHES['database-administration'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'zero-downtime-migrations-and-pitr',
        title: 'Senior Mastery: Zero-Downtime Migrations, Pooling & PITR Backups',
        titleEn: 'Senior Mastery: Zero-Downtime Migrations, Pooling & PITR Backups',
        level: 'Professional',
        duration: '30 min',
        sandboxType: 'javascript',
        introduction:
          'Backup imene sinayesedwe kubwezeretsa (restore test) si backup! Ndipo kuthamangitsa `ALTER TABLE` yolakwika pa live table kungayimitse app yonse. Phunzirani njira za akatswiri a DBA ndi SRE.',
        introEn:
          'An untested backup is not a backup, and an unguarded `ALTER TABLE` can lock out every user on production. Senior DBAs combine Expand-and-Contract migrations, `lock_timeout` guards, and regular PITR drills.',
        objectives: [
          'Kukonza 4-step Expand-and-Contract migration yopanda downtime.',
          'Kuwerengera RPO, RTO, ndi Connection Pool sizing yoyenera.'
        ],
        objectivesEn: [
          'Execute Expand-and-Contract schema evolutions safely under live traffic.',
          'Measure RPO/RTO and size connection pools accurately.'
        ],
        prerequisites: ['Backups & Tuning'],
        explanationSections: [
          {
            heading: 'The `lock_timeout` Safety Belt & Expand-and-Contract',
            body: 'Nthawi zonse ikani `SET lock_timeout = \'2s\';` musanachite `ALTER TABLE` pa production kuti migration isatseke queue ya queries. Sinthani ma tables pang’onopang’ono (Expand -> Dual Write -> Backfill -> Contract).',
            bodyEn:
              'Never run DDL on a busy table without `SET lock_timeout = \'2s\'`. Even a fast metadata lock queues behind an active query and blocks all incoming traffic behind it.'
          }
        ],
        terminology: [
          { term: 'RPO / RTO', english: 'Recovery Point / Time Objective', chichewa: 'RPO: deta zochuluka bwanji zomwe tingapilire kutaya; RTO: nthawi yobwezeretsa system.' }
        ],
        syntaxNotes: 'SET lock_timeout = \'2s\'; ALTER TABLE users ADD COLUMN phone_e164 TEXT NULL;',
        codeExample: `// Optimal Postgres Connection Pool Estimator & Batch Backfill Planner
function estimatePoolSize(cpuCores, effectiveSpindles = 1) {
  return Math.max(4, cpuCores * 2 + effectiveSpindles);
}

const cores = 8;
console.log("Recommended DB Pool Size for", cores, "cores:", estimatePoolSize(cores));

const totalRows = 1000000;
const batchSize = 5000;
console.log("Safe backfill batches (no long lock):", Math.ceil(totalRows / batchSize));`,
        lineByLine: [{ line: 'cores * 2 + effectiveSpindles', meaning: 'Formula ya PostgreSQL yopewa context-switching overhead ya CPU.' }],
        expectedOutput: `Recommended DB Pool Size for 8 cores: 17
Safe backfill batches (no long lock): 200`,
        practicalDemo: {
          scenarioTitle: 'RPO / RTO Compliance Check',
          steps: ['Yesani kuona ngati backup schedule ikukwaniritsa RPO ya 5 minutes.'],
          code: `const walIntervalSec = 60, rpoTargetSec = 300;\nconsole.log("Meets RPO?", walIntervalSec <= rpoTargetSec);`
        },
        commonMistakes: ['Kuchita `UPDATE table SET new_col = old_col;` pa rows 5 million nthawi imodzi (imadzaza WAL ndikuyimitsa replication).'],
        troubleshooting: [{ symptom: 'App crashes with "too many clients already"', cause: 'Serverless functions kapena microservices zikutsegula ma direct connections opanda PgBouncer.', fix: 'Ikani PgBouncer pa Transaction Pooling mode.' }],
        exercises: [{ prompt: 'Sinthani `cores` kukhala 16 ndikuona optimal pool size.', solution: `console.log(estimatePoolSize(16));` }],
        quiz: [{ question: 'Kodi `SET lock_timeout = \'2s\'` imachita chiyani musanayendetse `ALTER TABLE`?', options: ['Imaonjezera CPU', 'Imaletsa migration kuyima nthawi yayitali ndikutsekera traffic yonse', 'Imafulumizitsa disk'], correctIndex: 1, explanation: 'Failing fast prevents a blocked DDL lock from piling up hundreds of read/write queries behind it.' }],
        assessment: { title: 'Migration Plan', prompt: 'Lembani 4 steps zosinthira column ya `price` kukhala `price_cents` popanda outage.', passingCriteria: ['Add nullable -> Dual write -> Batch backfill -> Switch reads & drop old'] },
        furtherReading: ['PostgreSQL Docs: Continuous Archiving & PITR'],
        references: [{ label: 'PostgreSQL PITR Reference', url: 'https://www.postgresql.org/docs/current/continuous-archiving.html', type: 'Technical Reference' }]
      })
    ]
  },

  'database-security': {
    en: {
      title: 'Database Security',
      chichewaTitle: 'Database Security: Least Privilege, RLS, Encryption & SQLi Defense',
      tagline: 'Harden databases with Row-Level Security (RLS), Parameterized Queries, TLS, and PII envelope encryption.',
      description:
        'Enterprise data protection: Parameterized Prepared Statements, Principle of Least Privilege (separate migration role vs app runtime role), PostgreSQL Row-Level Security (RLS), Envelope Encryption, and Audit Logging.',
      objectives: [
        'Eliminate 100% of SQL Injection risks with strictly parameterized queries and allowlisted dynamic identifiers.',
        'Enforce database-layer tenant isolation using PostgreSQL Row-Level Security (RLS).',
        'Separate high-privilege schema-migration DB roles from restricted read/write app roles.',
        'Protect sensitive PII/credentials with TLS in-transit, disk encryption at rest, and Argon2/AES-GCM.'
      ],
      prerequisites: ['SQL', 'PostgreSQL or MySQL'],
      capstoneTitle: 'Zero-Trust Multi-Tenant Database Hardening Spec',
      capstoneScenario: 'Lock down a healthcare database so no buggy API query can leak another clinic’s patient records.',
      capstoneRequirements: ['RLS policy per clinic_id', 'Separated migration vs runtime roles']
    },
    expertPillars: [
      {
        pillarNy: '1. Least Privilege, Row-Level Security (RLS) & Audit Trails',
        pillarEn: '1. Least Privilege, Row-Level Security (RLS) & Audit Trails',
        topicsNy: [
          'Kulekanitsa `app_migrator` (DDL) ndi `app_runtime` (SELECT/INSERT/UPDATE okha — palibe DROP/TRUNCATE!)',
          'Row-Level Security (RLS) Policies: `USING (tenant_id = current_setting(\'app.tenant_id\')::uuid)`',
          'Defense in Depth: Parameterized queries + TLS `verify-full` + PII Envelope Encryption'
        ],
        topicsEn: [
          'Role Separation: Migrator Role vs Least-Privilege App Role (Zero Superuser in Prod)',
          'PostgreSQL Row-Level Security (RLS) Enforcing Tenant Isolation Inside the DB Engine',
          'TLS `sslmode=verify-full`, Secret Rotation, and Envelope Encryption for PII'
        ]
      }
    ],
    extraModules: DATABASES_EXPANDED_PATCHES['database-security'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'row-level-security-and-least-privilege',
        title: 'Senior Mastery: Row-Level Security (RLS), Least Privilege & Encryption',
        titleEn: 'Senior Mastery: Row-Level Security (RLS), Least Privilege & Encryption',
        level: 'Professional',
        duration: '28 min',
        sandboxType: 'javascript',
        introduction:
          'Ngakhale developer atayiwala kulemba `WHERE tenant_id = ?` mu API route, Row-Level Security (RLS) mkati mwa PostgreSQL imateteza kuti wogwiritsa ntchito mmodzi asawone deta ya wina.',
        introEn:
          'Even if a developer forgets a `WHERE` filter in application code, PostgreSQL Row-Level Security (RLS) and strict role separation ensure the database engine itself refuses cross-tenant data leaks.',
        objectives: [
          'Kumvetsa momwe RLS imawonjezera `tenant_id` filter yokha pa SQL iliyonse.',
          'Kulekanitsa DB roles za Runtime vs Migrations.'
        ],
        objectivesEn: [
          'Implement Row-Level Security policies for multi-tenant isolation.',
          'Enforce Least Privilege role separation and parameterized inputs.'
        ],
        prerequisites: ['SQL Injection Prevention'],
        explanationSections: [
          {
            heading: 'Why Application Role Must Never Be Database Owner',
            body: 'Ma apps ambiri amalumikizana ndi database pogwiritsa ntchito `postgres` superuser! Ngati pangapezeke vulnerability imodzi, hacker atha kuchita `COPY ... TO PROGRAM` ndikupeza shell pa server. Gwiritsani ntchito limited runtime role yokhala ndi DML privileges zokha.',
            bodyEn:
              'Connecting your web backend as the database superuser (`postgres`/`root`) turns any single bug into full server compromise. Provision a dedicated runtime role with only minimal SELECT/INSERT/UPDATE permissions.'
          }
        ],
        terminology: [
          { term: 'RLS', english: 'Row-Level Security', chichewa: 'Lamulo lamkati mwa database lomwe limateteza mizere payekha potengera amene walowa.' }
        ],
        syntaxNotes: 'ALTER TABLE invoices ENABLE ROW LEVEL SECURITY; CREATE POLICY tenant_iso ON invoices USING (clinic_id = current_setting(\'app.clinic_id\'));',
        codeExample: `// Row-Level Security Policy Simulator
const rows = [
  { id: 1, clinicId: "LLW-01", patient: "Kondwani", note: "Malaria test negative" },
  { id: 2, clinicId: "BT-09", patient: "Thandiwe", note: "Routine checkup" }
];

function queryInvoicesWithRLS(sessionClinicId, unsafeSqlNoWhere = true) {
  // Engine ALWAYS enforces policy regardless of app WHERE clause
  return rows.filter(r => r.clinicId === sessionClinicId);
}

console.log("Clinic LLW-01 sees:", queryInvoicesWithRLS("LLW-01"));`,
        lineByLine: [{ line: 'rows.filter(r => r.clinicId === sessionClinicId)', meaning: 'Engine ikuwonjezera policy check yokha ngakhale query ya app sinachite filter.' }],
        expectedOutput: `Clinic LLW-01 sees: [{"id":1,"clinicId":"LLW-01","patient":"Kondwani","note":"Malaria test negative"}]`,
        practicalDemo: {
          scenarioTitle: 'Allowlisting Dynamic ORDER BY Identifiers',
          steps: ['Parameter binding siigwira ntchito pa column names—gwiritsani ntchito strict allowlist map.'],
          code: `const SORT_ALLOWLIST = { price: "mtengo_mwk", name: "chinthu" };\nconst userSort = "price; DROP TABLE malonda;--";\nconsole.log("Safe ORDER BY column:", SORT_ALLOWLIST[userSort] || "mtengo_mwk");`
        },
        commonMistakes: ['Kuyesa kugwiritsa ntchito string concatenation pa `ORDER BY ${req.query.sort}` popanda allowlist.'],
        troubleshooting: [{ symptom: 'Table owner bypasses RLS policies', cause: 'Owner wa table amadutsa RLS pokhapokha `FORCE ROW LEVEL SECURITY` itaonedwa.', fix: 'Gwiritsani ntchito non-owner runtime role + `FORCE ROW LEVEL SECURITY`.' }],
        exercises: [{ prompt: 'Yesani `queryInvoicesWithRLS("BT-09")` ndikuona kuti deta ya LLW-01 siikuwoneka.', solution: `console.log(queryInvoicesWithRLS("BT-09"));` }],
        quiz: [{ question: 'Njira yodalirika yoletsedwera SQL Injection pa user values ndi iti?', options: ['Kuchotsa mawu oti SELECT ndi JavaScript replace', 'Prepared Parameterized Queries ($1 / ?)', 'Kulemba Base64'], correctIndex: 1, explanation: 'Parameterized queries separate SQL syntax from untrusted data at the protocol level.' }],
        assessment: { title: 'Zero-Trust DB Spec', prompt: 'Fotokozani roles zitatu zofunika pa production database (migrator, app_runtime, readonly_analytics).', passingCriteria: ['Clear privilege boundaries'] },
        furtherReading: ['OWASP Database Security Cheat Sheet & PostgreSQL RLS'],
        references: [{ label: 'PostgreSQL Row Security Policies', url: 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html', type: 'Technical Reference' }]
      })
    ]
  }
}
