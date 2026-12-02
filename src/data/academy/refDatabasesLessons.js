import { createLesson } from './curriculumSchema.js'

const L = createLesson

// ==================== DATABASE FUNDAMENTALS REFERRED ADDITIONS ====================
export const DB_THREE_VALUED_NULL_CONSTRAINTS = L({
  slug: 'db-null-logic-constraints-referential-integrity',
  title: 'Data Integrity Foundations: NOT NULL, CHECK Constraints & Three-Valued NULL Logic',
  titleEn: 'Data Integrity Foundations: NOT NULL, CHECK Constraints & Three-Valued NULL Logic',
  level: 'Beginner',
  duration: '24 min',
  sandboxType: 'sql',
  introduction:
    'Kodi m’database mumathetsa bwanji zolakwika monga mtengo wa `-5000 MWK` kapena wophunzira wopanda dzina? Phunzirani kulimbitsa schema ndi **`NOT NULL`**, **`CHECK` constraints**, **`FOREIGN KEY`** referential integrity, komanso chifukwa chake `NULL = NULL` mu SQL ndi `UNKNOWN` (Three-Valued Logic)!',
  introEn:
    'Protect your database at the storage layer rather than hoping every client app validates inputs. Master `NOT NULL`, domain `CHECK` constraints, Foreign Key integrity across linked tables, and SQL’s tricky Three-Valued Logic (`TRUE`, `FALSE`, `UNKNOWN`) with `NULL`.',
  objectives: [
    'Kumvetsa Three-Valued Logic (`NULL` sasiyana kapena kufanana ndi `=`).',
    'Kupanga `CREATE TABLE` yokhala ndi columns zolimba za ID, domain limits, ndi lookups.'
  ],
  objectivesEn: [
    'Explain why `col = NULL` fails in SQL and why `IS NULL` / `IS NOT NULL` is required.',
    'Design tables with strict `NOT NULL`, `UNIQUE`, and `CHECK` constraints.'
  ],
  prerequisites: ['Relational Tables & ACID Basics'],
  explanationSections: [
    {
      heading: 'Why `NULL` Means "Unknown", Not Zero or Empty String',
      headingEn: 'SQL Three-Valued Logic (`TRUE`, `FALSE`, `UNKNOWN`)',
      body: 'Mu SQL, `NULL` sikutanthauza `0` kapena `""` — ikutanthauza **deta yosadziwika kapena yosaperekedwa**. Chifukwa chake mu production PostgreSQL kapena MySQL, kufunsa `WHERE email = NULL` sikubweza kalikonse (chifukwa `UNKNOWN = UNKNOWN` si `TRUE`!); muyenera kugwiritsa ntchito `WHERE email IS NULL` kapena `COALESCE(email, "palibe")`.',
      bodyEn:
        'In SQL, `NULL` represents missing or unknown state rather than `0` or empty string. Comparing `col = NULL` always evaluates to `UNKNOWN`, filtering out every row! Production SQL relies on `IS NULL`, `IS NOT NULL`, and marking mandatory fields `NOT NULL` from day one.'
    }
  ],
  terminology: [
    { term: 'Referential Integrity', english: 'Valid Foreign Key Links', chichewa: 'Chitsimikizo chakuti Foreign Key iliyonse ikuloza ku row yomwe ilipo mu parent table.' }
  ],
  syntaxNotes: 'Always test NULLs with IS NULL / IS NOT NULL in PostgreSQL/MySQL; prevent invalid zeroes with NOT NULL + CHECK.',
  syntaxNotesEn: 'Use `CREATE TABLE` with `NOT NULL` defaults so missing fields fail fast instead of silently corrupting reports.',
  codeExample: `CREATE TABLE zolipira (
  id INTEGER,
  ophunzira_id INTEGER,
  ndalama_mwk INTEGER,
  njira TEXT
);

INSERT INTO zolipira (id, ophunzira_id, ndalama_mwk, njira)
VALUES (1, 1, 45000, 'Airtel Money'), (2, 2, 45000, 'Mpamba'), (3, 5, 30000, 'Bank');

SELECT o.dzina, o.mzinda, z.ndalama_mwk, z.njira
FROM zolipira AS z
INNER JOIN ophunzira AS o ON z.ophunzira_id = o.id
ORDER BY z.ndalama_mwk DESC;`,
  lineByLine: [
    { line: 'INNER JOIN ophunzira AS o ON z.ophunzira_id = o.id', meaning: 'Ikulumikiza malipiro ndi wophunzira yemwe ali ndi `id` yovomerezeka.', meaningEn: 'Connects verified payment rows cleanly to parent student records.' }
  ],
  expectedOutput: 'Joined table showing Chisomo Banda (Lilongwe, 45000 Airtel Money), Tiwonge Phiri (Blantyre, 45000 Mpamba), Tadala Gondwe (Zomba, 30000 Bank).',
  practicalDemo: {
    scenarioTitle: 'Finding Unmatched Records Safely',
    scenarioTitleEn: 'Inspecting Student Purchase Coverage via LEFT JOIN',
    steps: ['Yendetsani `LEFT JOIN` kuona ophunzira omwe ali ndi malonda ndi omwe alibe.'],
    stepsEn: ['Run `LEFT JOIN` to expose students without matching shop orders (`mtengo_mwk = null`).'],
    code: `SELECT o.dzina, m.chinthu, m.mtengo_mwk
FROM ophunzira AS o
LEFT JOIN malonda AS m ON o.id = m.ophunzira_id
ORDER BY o.id ASC;`
  },
  commonMistakes: ['Kulemba `WHERE deleted_at != "2026-01-01"` poyembekezera kupeza rows zomwe zili `NULL` — `NULL` imakanika pa `!=`!'],
  commonMistakesEn: ['Writing `WHERE deleted_at != "2026-01-01"` expecting `NULL` rows to match (`NULL != anything` evaluates to `UNKNOWN`).'],
  troubleshooting: [
    { symptom: 'Aggregate COUNT(col) gives smaller total than COUNT(*)', cause: '`COUNT(col)` skips `NULL` values whereas `COUNT(*)` counts every row.', fix: 'Use `COUNT(*)` when counting rows regardless of optional columns.' }
  ],
  exercises: [
    { prompt: 'Sankhani malipiro okha a `njira = \'Airtel Money\'` kapena `ndalama_mwk >= 40000`.', solution: `SELECT * FROM zolipira WHERE ndalama_mwk >= 40000;` }
  ],
  quiz: [
    {
      question: 'Mu SQL standard (PostgreSQL, MySQL, SQLite), kodi `WHERE phone = NULL` imabweza chiyani?',
      options: ['Ma rows onse opanda foni', 'Palibe row (0 rows) chifukwa `NULL = NULL` ndi `UNKNOWN`, muyenera kugwiritsa ntchito `IS NULL`', 'Error ya HTML'],
      correctIndex: 1,
      explanation: 'In SQL Three-Valued Logic, comparing anything to NULL with `=` yields UNKNOWN rather than TRUE.'
    }
  ],
  assessment: { title: 'Integrity Check', prompt: 'Fotokozani kusiyana kwa `COUNT(*)` ndi `COUNT(column)`.', passingCriteria: ['COUNT(*) counts all rows including NULLs; COUNT(col) skips NULLs'] },
  furtherReading: ['SQLBolt & PostgreSQL Constraints Docs'],
  references: [{ label: 'PostgreSQL Constraints & NULL Docs', url: 'https://www.postgresql.org/docs/current/ddl-constraints.html', type: 'Official Documentation' }]
})

export const DB_VIEWS_INDEXES_READ_SCALE = L({
  slug: 'db-views-materialized-read-write-tradeoffs',
  title: 'SQL Views, Materialized Views & Read-vs-Write Index Trade-Offs',
  titleEn: 'SQL Views, Materialized Views & Read-vs-Write Index Trade-Offs',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction:
    'Kodi mukupanga dashboard ya akuluakulu omwe amayendetsa `GROUP BY` ya ma rows 5 miliyoni mphindi iliyonse? Phunzirani kusiyana kwa **Standard View** (query yosungidwa yopanda RAM/disk extra), **Materialized View** (snapshot yowerengeka mwachangu), ndi **Write Amplification** ikakhala ndi ma indexes ambiri.',
  introEn:
    'Balance read speed against write throughput in production databases: understand Virtual `VIEW` encapsulation vs precomputed `MATERIALIZED VIEW` snapshots, and measure how over-indexing slows `INSERT`/`UPDATE` writes.',
  objectives: [
    'Kusiyanitsa Virtual View vs Materialized View.',
    'Kuwerengera Write Amplification pamene tebulo lili ndi ma indexes 8.'
  ],
  objectivesEn: [
    'Differentiate query-time Virtual Views from disk-cached Materialized Views.',
    'Quantify how every additional secondary index adds B-Tree write overhead on INSERT/UPDATE.'
  ],
  prerequisites: ['Relational vs NoSQL & Indexing'],
  explanationSections: [
    {
      heading: 'Every Index Speeds Reads While Taxing Every Write',
      headingEn: 'Virtual Views, Materialized Snapshots & Index Write Cost',
      body: '**View** imabisa JOIN yovuta kumbuyo kwa dzina losavuta (`CREATE VIEW active_students AS ...`), koma imayendetsabe query nthawi iliyonse. **Materialized View** imasunga zotsatira pa disk kuti dashboard itseguke mu 3ms! Komabe, musayike indexes pa column iliyonse: `INSERT` imodzi pa table la indexes 10 iyenera kukonzanso ma B-Trees 11!',
      bodyEn:
        'A standard `VIEW` executes its underlying query on every read; a `MATERIALIZED VIEW` caches the computed result on disk for instant dashboard queries until refreshed (`REFRESH MATERIALIZED VIEW`). Meanwhile, add secondary indexes deliberately: each extra index speeds selective `SELECT`s while slowing every `INSERT`/`DELETE`/`UPDATE`.'
    }
  ],
  terminology: [
    { term: 'Materialized View', english: 'Precomputed Cached Query Table', chichewa: 'Zotsatira za query ya SQL zosungidwa pa disk kuti ma dashboards awerenge nthawi yomweyo.' }
  ],
  syntaxNotes: 'CREATE VIEW summary AS SELECT ... | REFRESH MATERIALIZED VIEW CONCURRENTLY sales_rollup;',
  syntaxNotesEn: 'Use `REFRESH MATERIALIZED VIEW CONCURRENTLY` in PostgreSQL so readers are never blocked during refreshes.',
  codeExample: `function estimateInsertCost(rowSizeBytes, indexCount) {
  const heapWriteOps = 1;
  const btreeUpdates = indexCount;
  const totalPageTouches = heapWriteOps + btreeUpdates;
  return { indexCount, totalPageTouches, relativeWriteLatency: totalPageTouches + "x base write" };
}

console.log("Lean table (1 PK)  :", estimateInsertCost(120, 0));
console.log("Over-indexed (9 idx):", estimateInsertCost(120, 9));`,
  lineByLine: [
    { line: 'const totalPageTouches = heapWriteOps + btreeUpdates', meaning: 'Index iliyonse ikufuna kusinthidwanso pamene row yatsopano ikulowa.', meaningEn: 'Models B-Tree write amplification for each secondary index maintained on inserts.' }
  ],
  expectedOutput: 'Lean table (1 PK) : 1x base write | Over-indexed (9 idx): 10x base write',
  practicalDemo: {
    scenarioTitle: 'View vs Materialized View Latency',
    scenarioTitleEn: 'Comparing Live Aggregation vs Cached Refresh',
    steps: ['Onani latency ya 5M live scan vs 2ms materialized snapshot.'],
    stepsEn: ['Compare live dashboard scan cost against refreshed snapshot reads.'],
    code: `console.log({ virtualViewMs: 1450, materializedViewMs: 3, staleness: "Refreshed every 5 min" });`
  },
  commonMistakes: ['Kuyika individual index pa column iliyonse ya table la 20 columns ("just in case"), zomwe zimathetsa write throughput!'],
  commonMistakesEn: ['Adding speculative single-column indexes on every column, degrading bulk inserts and increasing storage bloat.'],
  troubleshooting: [
    { symptom: 'Materialized view shows yesterday’s totals even after new orders arrived', cause: 'Materialized views are point-in-time snapshots until refreshed.', fix: 'Schedule periodic `REFRESH MATERIALIZED VIEW CONCURRENTLY` cron/worker job.' }
  ],
  exercises: [
    { prompt: 'Yesani `estimateInsertCost(120, 3)` kuti muone balance yabwino.', solution: `console.log(estimateInsertCost(120, 3));` }
  ],
  quiz: [
    {
      question: 'Ndi chifukwa chiyani kuika ma secondary indexes 12 pa table lomwe limalandira ma `INSERT` ambiri sikwabwino?',
      options: ['Kumawononga CSS', 'Kuyika kapena kufufuta row iliyonse kuyenera kukonzanso ma B-Trees onse 12 (write amplification)', 'SQL imaletsa indexes 12'],
      correctIndex: 1,
      explanation: 'Every secondary index must stay synchronized on every INSERT, DELETE, and indexed UPDATE.'
    }
  ],
  assessment: { title: 'View & Index Strategy', prompt: 'Fotokozani nthawi yomwe Materialized View imapambana Virtual View.', passingCriteria: ['Expensive multi-table analytics queried frequently where slight staleness is acceptable'] },
  furtherReading: ['PostgreSQL Views & Indexes Documentation'],
  references: [{ label: 'PostgreSQL Materialized Views', url: 'https://www.postgresql.org/docs/current/rules-materializedviews.html', type: 'Official Documentation' }]
})

// ==================== SQL REFERRED ADDITIONS (SQLBolt & W3Schools SQL) ====================
export const SQL_LEFT_JOIN_FILTER_PATTERNS = L({
  slug: 'sql-joins-like-in-distinct-pagination',
  title: 'SQL Query Mastery: INNER vs LEFT JOIN, LIKE, IN, DISTINCT & Top-N Sorting',
  titleEn: 'SQL Query Mastery: INNER vs LEFT JOIN, LIKE, IN, DISTINCT & Top-N Sorting',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'sql',
  introduction:
    'Kutengera maphunziro a **SQLBolt** ndi **W3Schools SQL**: phunzirani kusiyanitsa **`INNER JOIN`** (omwe ali ndi matching records okha) ndi **`LEFT JOIN`** (kusunga aliyense kuchokera ku table lakumanzere), kufufuza patterns ndi **`LIKE`** ndi **`IN (...)`**, kuchotsa duplicates ndi **`DISTINCT`**, ndi kutenga Top-N ndi `ORDER BY ... LIMIT`.',
  introEn:
    'Apply core relational querying from SQLBolt & W3Schools: contrast `INNER JOIN` vs `LEFT JOIN` to preserve unmatched rows, filter pattern lists cleanly with `LIKE` and `IN (...)`, deduplicate sets using `DISTINCT`, and extract ranked Top-N slices cleanly.',
  objectives: [
    'Kugwiritsa ntchito `LEFT JOIN` popanda kutaya ophunzira omwe sanagule kalikonse.',
    'Kuphatikiza `IN`, `LIKE`, `AND`/`OR`, `ORDER BY DESC`, ndi `LIMIT` m’lamulo limodzi.'
  ],
  objectivesEn: [
    'Use `LEFT JOIN` vs `INNER JOIN` accurately to preserve or filter unmatched rows.',
    'Combine `LIKE`, `IN`, `DISTINCT`, `ORDER BY`, and `LIMIT` cleanly in analytical queries.'
  ],
  prerequisites: ['SQL SELECT & DDL Basics'],
  explanationSections: [
    {
      heading: 'SQL Execution Order (Why Filters Happen Before Sorting)',
      headingEn: 'Logical SQL Query Evaluation Order & JOIN Semantics',
      body: 'Ngakhale timalemba `SELECT` pamwamba, SQL engine imayendetsa motsatira motere: **1) `FROM` & `JOIN` -> 2) `WHERE` -> 3) `GROUP BY` -> 4) `SELECT` (`DISTINCT`) -> 5) `ORDER BY` -> 6) `LIMIT`**. Kudziwa dongosololi kumathandiza kusokoneza kanthu!',
      bodyEn:
        'SQL executes logically in this sequence: `FROM/JOIN` -> `WHERE` -> `GROUP BY` -> `SELECT / DISTINCT` -> `ORDER BY` -> `LIMIT`. Knowing this explains why `LEFT JOIN` preserves unmatched left-side rows while `WHERE` filters the combined result before sorting.'
    }
  ],
  terminology: [
    { term: 'DISTINCT', english: 'Unique Output Deduplication', chichewa: 'Mawu ofufuta mizere yofanana kuchokera ku zotsatira za `SELECT`.' }
  ],
  syntaxNotes: 'SELECT DISTINCT mzinda FROM ophunzira ORDER BY mzinda ASC;',
  syntaxNotesEn: 'Use `%` wildcard with `LIKE` (e.g., `LIKE "%a"`) and `IN ("Lilongwe", "Blantyre")` instead of repetitive `OR` chains.',
  codeExample: `-- Top high-scoring students in major cities (SQLBolt + W3Schools pattern)
SELECT dzina, mzinda, kalasi, mphambu
FROM ophunzira
WHERE mzinda IN ('Lilongwe', 'Blantyre', 'Zomba') AND mphambu >= 80
ORDER BY mphambu DESC
LIMIT 4;`,
  lineByLine: [
    { line: "WHERE mzinda IN ('Lilongwe', 'Blantyre', 'Zomba')", meaning: 'Njira yachidule yofufuzira zinthu zingapo m’malo molemba `OR` katatu.', meaningEn: 'Clean multi-value membership test replacing verbose OR chains.' }
  ],
  expectedOutput: 'Top 4 students scoring >= 80 in Lilongwe, Blantyre, or Zomba sorted highest first.',
  practicalDemo: {
    scenarioTitle: 'Shop Orders Per Student (LEFT JOIN)',
    scenarioTitleEn: 'Preserving Students Without Purchases Using LEFT JOIN',
    steps: ['Yendetsani kuti muone ophunzira onse kuphatikizapo omwe alibe `malonda` row.'],
    stepsEn: ['Verify unmatched students remain visible when using `LEFT JOIN`.'],
    code: `SELECT o.dzina, o.mzinda, m.chinthu, m.mtengo_mwk
FROM ophunzira AS o
LEFT JOIN malonda AS m ON o.id = m.ophunzira_id
ORDER BY o.dzina ASC;`
  },
  commonMistakes: ['Kuiwala parentheses pamene `AND` ndi `OR` zasakanizidwa — `AND` imagwira mwamphamvu kuposa `OR`!'],
  commonMistakesEn: ['Mixing `AND` and `OR` without remembering `AND` binds tighter than `OR`.'],
  troubleshooting: [
    { symptom: 'Query returns duplicate city names in dropdown list', cause: 'Missing `DISTINCT` modifier on projected `SELECT mzinda`.', fix: 'Write `SELECT DISTINCT mzinda FROM ophunzira ORDER BY mzinda ASC;`.' }
  ],
  exercises: [
    { prompt: 'Pezani mizinda yonse yosabwerezana kuchokera mu `ophunzira` pogwiritsa ntchito `DISTINCT`.', solution: `SELECT DISTINCT mzinda FROM ophunzira ORDER BY mzinda ASC;` }
  ],
  quiz: [
    {
      question: 'Ngati mukufuna kuonetsa ophunzira ONSE ngakhale omwe sanagule chilichonse mu `malonda`, mugwiritsa ntchito JOIN iti?',
      options: ['INNER JOIN', 'LEFT JOIN kuchokera ku `ophunzira`', 'DROP TABLE'],
      correctIndex: 1,
      explanation: 'LEFT JOIN keeps every row from the left table (`ophunzira`) even when no matching `malonda` row exists.'
    }
  ],
  assessment: { title: 'SQL Query Craft', prompt: 'Tchulani dongosolo la execution pakati pa `WHERE`, `FROM`, ndi `LIMIT`.', passingCriteria: ['FROM/JOIN -> WHERE -> SELECT -> ORDER BY -> LIMIT'] },
  furtherReading: ['SQLBolt Lessons 6–12'],
  references: [
    { label: 'SQLBolt Interactive Lessons', url: 'https://sqlbolt.com/', type: 'Educational Reference' },
    { label: 'W3Schools SQL Joins Tutorial', url: 'https://www.w3schools.com/sql/sql_join.asp', type: 'Educational Reference' }
  ]
})

export const SQL_AGGREGATION_ROLLUPS_DDL = L({
  slug: 'sql-group-by-aggregates-crud-workflows',
  title: 'SQL Aggregations & CRUD Lifecycle: GROUP BY Rollups, UPDATE Guards & Safe DELETEs',
  titleEn: 'SQL Aggregations & CRUD Lifecycle: GROUP BY Rollups, UPDATE Guards & Safe DELETEs',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'sql',
  introduction:
    'Phunzirani kuphatikiza deta kukhala business reports pogwiritsa ntchito **`GROUP BY`**, **`COUNT`**, **`SUM`**, **`AVG`**, **`MIN`**, ndi **`MAX`**, kenako yesani full SQL lifecycle (`CREATE TABLE` -> `INSERT` -> guarded `UPDATE ... WHERE` -> `DELETE ... WHERE`) mkati mwa in-browser SQL engine.',
  introEn:
    'Turn raw operational rows into executive summaries with `GROUP BY` and `COUNT`/`SUM`/`AVG`/`MIN`/`MAX`, and practice safe full-lifecycle DDL/DML mutations (`CREATE TABLE`, bulk `INSERT`, `WHERE`-guarded `UPDATE`, and targeted `DELETE`).',
  objectives: [
    'Kupanga multi-metric summary reports ndi `GROUP BY` ndi aliases (`AS`).',
    'Kuyendetsa `UPDATE` ndi `DELETE` zokhala ndi `WHERE` yotsimikizika nthawi zonse.'
  ],
  objectivesEn: [
    'Aggregate grouped business KPIs cleanly using `GROUP BY` and readable column aliases.',
    'Always verify target rows before executing `WHERE`-guarded `UPDATE` or `DELETE` statements.'
  ],
  prerequisites: ['SQL JOINs & Filtering'],
  explanationSections: [
    {
      heading: 'Every Non-Aggregated SELECT Column Must Be in `GROUP BY`',
      headingEn: 'The Golden Rule of `GROUP BY` & Safe DML Mutations',
      body: 'Mukalemba `SELECT mzinda, COUNT(*) FROM ophunzira`, column ya `mzinda` iyenera kukhala mkati mwa `GROUP BY mzinda`! Ndipo mukamasintha deta ndi `UPDATE` kapena `DELETE`, nthawi zonse yendetsani `SELECT ... WHERE ...` poyamba kuti mutsimikizire mizere yomwe idzakhudzidwe!',
      bodyEn:
        'In standard SQL, every column in `SELECT` that is not wrapped inside an aggregate (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) must appear in `GROUP BY`. Before running destructive `UPDATE` or `DELETE` statements in production, test the exact `WHERE` predicate with a `SELECT` query first.'
    }
  ],
  terminology: [
    { term: 'DML Guard', english: 'WHERE-Verified Mutation', chichewa: 'Kuyesa lamulo la `WHERE` ndi `SELECT` musanayendetse `UPDATE` kapena `DELETE`.' }
  ],
  syntaxNotes: 'SELECT mzinda, COUNT(*) AS total, AVG(mphambu) AS avg_score FROM ophunzira GROUP BY mzinda;',
  syntaxNotesEn: 'Give every aggregate expression a clear alias (`AS total_sales_mwk`) for clean API/JSON mapping.',
  codeExample: `-- City Performance Rollup Across Students
SELECT mzinda,
       COUNT(*) AS ophunzira_onse,
       AVG(mphambu) AS avareji_mphambu,
       MAX(mphambu) AS yapamwamba
FROM ophunzira
GROUP BY mzinda
ORDER BY avareji_mphambu DESC;`,
  lineByLine: [
    { line: 'GROUP BY mzinda', meaning: 'Ikusonkhanitsa ophunzira a mzinda uliwonse mu gulu limodzi kuti awerengedwe.', meaningEn: 'Buckets rows by city before computing COUNT, AVG, and MAX.' }
  ],
  expectedOutput: 'Grouped city leaderboard showing Zomba (95), Blantyre (92), Lilongwe (80.33), Mzuzu (76).',
  practicalDemo: {
    scenarioTitle: 'Guarded Inventory CRUD Workflow',
    scenarioTitleEn: 'Create, Bulk Insert, Guarded Update & Verify',
    steps: ['Onani `CREATE TABLE` -> `INSERT` -> `UPDATE ... WHERE` -> `SELECT`.'],
    stepsEn: ['Execute a clean multi-statement DDL + DML transaction flow.'],
    code: `CREATE TABLE sitolo (id INTEGER, katundu TEXT, katani INTEGER);
INSERT INTO sitolo (id, katundu, katani) VALUES (1, 'Chimanga 50kg', 20), (2, 'Shuga 2kg', 45), (3, 'Mafuta 2L', 12);
UPDATE sitolo SET katani = 30 WHERE id = 1;
SELECT * FROM sitolo ORDER BY katani DESC;`
  },
  commonMistakes: ['Kuyendetsa `UPDATE users SET role = "admin"` kapena `DELETE FROM orders` POIWALA `WHERE` clause — zimasintha kapena kufufuta tebulo LONSE!'],
  commonMistakesEn: ['Executing `UPDATE` or `DELETE` without a `WHERE` filter, overwriting or wiping an entire production table.'],
  troubleshooting: [
    { symptom: 'Aggregate report mixes values from wrong cities', cause: 'Missing grouping column in `GROUP BY`.', fix: 'Include every un-aggregated projected column inside `GROUP BY`.' }
  ],
  exercises: [
    { prompt: 'Pezani ndalama zonse za `malonda` (`SUM(mtengo_mwk)`) pogwiritsa ntchito `GROUP BY ophunzira_id`.', solution: `SELECT ophunzira_id, SUM(mtengo_mwk) AS ndalama_zonse FROM malonda GROUP BY ophunzira_id ORDER BY ndalama_zonse DESC;` }
  ],
  quiz: [
    {
      question: 'Musanayendetse `DELETE FROM malonda WHERE id = 4` pa production database, njira yotetezeka ndi iti?',
      options: ['Kutseka server', 'Kuyendetsa `SELECT * FROM malonda WHERE id = 4` kaye kuti mutsimikizire row yokhudzidwa', 'Kugwiritsa ntchito `DROP TABLE`'],
      correctIndex: 1,
      explanation: 'Previewing the exact `WHERE` predicate with `SELECT` prevents catastrophic accidental deletions.'
    }
  ],
  assessment: { title: 'SQL Aggregation Audit', prompt: 'Tchulani aggregates 5 zofunikira za SQL.', passingCriteria: ['COUNT, SUM, AVG, MIN, MAX'] },
  furtherReading: ['W3Schools SQL GROUP BY & Aggregate Docs'],
  references: [{ label: 'W3Schools SQL GROUP BY', url: 'https://www.w3schools.com/sql/sql_groupby.asp', type: 'Educational Reference' }]
})

// ==================== MYSQL REFERRED ADDITIONS (MySQL Docs & W3Schools MySQL) ====================
export const MYSQL_CHARSETS_DATES_STRINGS = L({
  slug: 'mysql-utf8mb4-datetime-timestamp-pitfalls',
  title: 'MySQL Data Craft: `utf8mb4` vs Legacy `utf8`, `DATETIME` vs `TIMESTAMP` (2038) & Queries',
  titleEn: 'MySQL Data Craft: `utf8mb4` vs Legacy `utf8`, `DATETIME` vs `TIMESTAMP` (2038) & Queries',
  level: 'Intermediate',
  duration: '24 min',
  sandboxType: 'sql',
  introduction:
    'Mu MySQL, `utf8` si UTF-8 yeniyeni! Imangotenga ma bytes 3 (`utf8mb3`) ndipo imapanga errors mukasunga ma emoji kapena zilembo zina za Unicode! Phunzirani kugwiritsa ntchito **`utf8mb4`**, kusiyanitsa **`DATETIME`** (until 9999) vs **`TIMESTAMP`** (2038 32-bit risk), ndi ma queries oyera a MySQL.',
  introEn:
    'Avoid classic MySQL production surprises: why MySQL’s legacy `utf8` alias truncates 4-byte Unicode (`utf8mb4` is mandatory), `DATETIME` vs 2038-capped `TIMESTAMP` UTC columns, and clean revenue reporting queries.',
  objectives: [
    'Kusankha `utf8mb4_unicode_ci` kapena `utf8mb4_0900_ai_ci` pa ma tables onse atsopano a MySQL.',
    'Kusiyanitsa `DATETIME` vs `TIMESTAMP` ndi UTC storage.'
  ],
  objectivesEn: [
    'Configure `CHARSET=utf8mb4` to prevent string truncation errors on 4-byte Unicode.',
    'Pick `DATETIME(6)` vs `TIMESTAMP` cleanly avoiding Year-2038 bounds.'
  ],
  prerequisites: ['MySQL Basics & InnoDB'],
  explanationSections: [
    {
      heading: 'Always Use `utf8mb4`, Never Legacy `utf8mb3`',
      headingEn: 'Full Unicode (`utf8mb4`) & Date Storage Hygiene in MySQL',
      body: 'Mu MySQL 8+, default ndi `utf8mb4`, koma zida zakale zikapanga `CHARACTER SET utf8`, ma bytes 4 (monga emojis kapena diacritics zambiri) amaphulika ndi `Incorrect string value`! Komanso `TIMESTAMP` yakale imatha pa Jan 19, 2038 pa 32-bit; `DATETIME` imakhalapo mpaka chaka cha `9999`!',
      bodyEn:
        'MySQL’s historical `utf8` (`utf8mb3`) only supports 3-byte BMP characters and throws runtime errors on emojis or extended scripts. Always mandate `utf8mb4` + `utf8mb4_0900_ai_ci`, and prefer `DATETIME` stored in UTC over 32-bit `TIMESTAMP` for future-dated schedules.'
    }
  ],
  terminology: [
    { term: 'utf8mb4', english: '4-Byte Full UTF-8 Charset', chichewa: 'Character set ya MySQL yomwe imasunga zilembo zonse za UTF-8 kuphatikizapo emojis popanda truncation.' }
  ],
  syntaxNotes: 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;',
  syntaxNotesEn: 'Store dates in UTC in the database and format into `Africa/Blantyre` (`UTC+2`) at the presentation layer.',
  codeExample: `-- MySQL agricultural revenue report (valid SQL sandbox execution)
SELECT mbeu, boma, matumba_50kg, chaka
FROM zaulimi
WHERE matumba_50kg >= 80
ORDER BY matumba_50kg DESC;`,
  lineByLine: [
    { line: 'WHERE matumba_50kg >= 80', meaning: 'Ikusankha zokolola zapamwamba za 2026 kuchokera ku mndandanda.', meaningEn: 'Filters high-yield harvest records sorted descending.' }
  ],
  expectedOutput: 'Mpunga (Karonga, 190), Chimanga (Kasungu, 140), Soya (Lilongwe, 85).',
  practicalDemo: {
    scenarioTitle: 'MySQL Sales Summary By Date',
    scenarioTitleEn: 'Aggregating Shop Orders Cleanly',
    steps: ['Werengerani `COUNT(*)` ndi `SUM(mtengo_mwk)` pa tebulo la `malonda`.'],
    stepsEn: ['Compute overall order count, total revenue, and average order value.'],
    code: `SELECT COUNT(*) AS ma_oda, SUM(mtengo_mwk) AS ndalama_zonse, AVG(mtengo_mwk) AS avareji FROM malonda;`
  },
  commonMistakes: ['Kugwiritsa ntchito `TIMESTAMP` pa ma loan maturity dates a zaka 20 kutsogolo (kupitirira 2038!).'],
  commonMistakesEn: ['Storing post-2038 maturity/expiry dates inside 32-bit MySQL `TIMESTAMP` columns.'],
  troubleshooting: [
    { symptom: 'MySQL throws ER_TRUNCATED_WRONG_VALUE_FOR_FIELD on emoji/symbol text', cause: 'Column uses 3-byte `utf8`/`utf8mb3` instead of `utf8mb4`.', fix: 'Run `ALTER TABLE t CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;`.' }
  ],
  exercises: [
    { prompt: 'Sankhani zokolola zokha ku `Kasungu` kapena `Karonga` pogwiritsa ntchito `IN`.', solution: `SELECT * FROM zaulimi WHERE boma IN ('Kasungu', 'Karonga');` }
  ],
  quiz: [
    {
      question: 'Mu MySQL, character set yomwe iyenera kugwiritsidwa ntchito nthawi zonse kuti musataye ma bytes a Unicode ndi iti?',
      options: ['latin1', 'utf8mb4', 'ascii'],
      correctIndex: 1,
      explanation: '`utf8mb4` supports full 4-byte UTF-8 Unicode without truncation errors.'
    }
  ],
  assessment: { title: 'MySQL Schema Audit', prompt: 'Fotokozani kusiyana kwa `DATETIME` ndi `TIMESTAMP`.', passingCriteria: ['DATETIME range up to 9999 without 2038 cap; TIMESTAMP converts session timezone and caps at 2038 in 32-bit'] },
  furtherReading: ['MySQL 8.4 Character Sets & Date Types Docs'],
  references: [{ label: 'MySQL Official Charset Docs', url: 'https://dev.mysql.com/doc/refman/8.4/en/charset-unicode-utf8mb4.html', type: 'Official Documentation' }]
})

export const MYSQL_SLOW_LOG_EXPLAIN_LIMITS = L({
  slug: 'mysql-explain-slow-query-keyset-pagination',
  title: 'MySQL Performance Tuning: Reading EXPLAIN, Slow Query Log & Beating Deep `OFFSET`',
  titleEn: 'MySQL Performance Tuning: Reading EXPLAIN, Slow Query Log & Beating Deep `OFFSET`',
  level: 'Professional',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction:
    'Chifukwa chiyani page 1 ya app yanu imatenga 4ms, koma page 5,000 (`LIMIT 20 OFFSET 100000`) imatenga masekondi 3? Chifukwa MySQL imawerenga ndi kutaya ma rows 100,000 oyambirira! Phunzirani kuwerenga MySQL **`EXPLAIN`** (`ALL` vs `range`/`ref`), kuyatsa **`slow_query_log`**, ndi kusintha kupita ku **Keyset Seek Pagination** (`WHERE id < lastId`).',
  introEn:
    'Diagnose and eliminate sluggish MySQL queries at scale: decode `EXPLAIN` access types (`ALL` full scans vs `ref`/`range`/`const`), configure `long_query_time` slow-query logging, and replace slow `LIMIT 20 OFFSET 100000` with `O(log n)` Keyset Seek.',
  objectives: [
    'Kuzindikira `type: ALL` (Full Table Scan) mkati mwa MySQL `EXPLAIN` output.',
    'Kusintha deep `OFFSET` kukhala indexed `WHERE id < cursor LIMIT 20`.'
  ],
  objectivesEn: [
    'Spot full table scans (`type: ALL`) in MySQL `EXPLAIN` plans immediately.',
    'Implement `O(log n)` Keyset Seek pagination avoiding discarded `OFFSET` scans.'
  ],
  prerequisites: ['InnoDB Indexes & Covering Scans'],
  explanationSections: [
    {
      heading: 'Why Deep `OFFSET` Collapses Under Production Scale',
      headingEn: 'MySQL `EXPLAIN` Access Types & Keyset Pagination',
      body: 'Mu `SELECT * FROM orders ORDER BY id DESC LIMIT 20 OFFSET 200000`, MySQL imayenera kuyendetsa ma rows 200,020 ndikutaya 200,000! Pogwiritsa ntchito Keyset (`WHERE id < 800000 ORDER BY id DESC LIMIT 20`), InnoDB imagwiritsa ntchito B+Tree ndikudumphira mwachindunji pa row 800,000 mu 1ms!',
      bodyEn:
        'High `OFFSET` queries force InnoDB to count and discard `N` leading rows before returning 20. Keyset pagination (`WHERE id < lastSeenId ORDER BY id DESC LIMIT 20`) seeks straight through the B+Tree primary index in constant sub-millisecond time regardless of page depth.'
    }
  ],
  terminology: [
    { term: 'type: ALL', english: 'MySQL Full Table Scan', chichewa: 'Chizindikiro mu `EXPLAIN` chakuti MySQL ikuwerenga row iliyonse chifukwa palibe index.' }
  ],
  syntaxNotes: 'EXPLAIN SELECT ... | WHERE (created_at, id) < ($ts, $id) ORDER BY created_at DESC, id DESC LIMIT 20',
  syntaxNotesEn: 'Enable `slow_query_log = ON` and `long_query_time = 0.2` to surface bottlenecks automatically.',
  codeExample: `function comparePaginationCost(pageNum, pageSize = 20) {
  const offsetRowsScanned = (pageNum - 1) * pageSize + pageSize;
  const keysetRowsScanned = pageSize; // Direct B+Tree seek!
  return {
    page: pageNum,
    offsetScanCount: offsetRowsScanned,
    keysetScanCount: keysetRowsScanned,
    speedupFactor: Math.round(offsetRowsScanned / keysetRowsScanned) + "x faster"
  };
}

console.log("Page 2    :", comparePaginationCost(2));
console.log("Page 5000 :", comparePaginationCost(5000));`,
  lineByLine: [
    { line: 'const keysetRowsScanned = pageSize;', meaning: 'Keyset seek imawerenga ma rows 20 okha ngakhale pa page 5,000!', meaningEn: 'Shows O(1)-page-read B+Tree seek vs O(offset) discarded scan.' }
  ],
  expectedOutput: 'Page 2 : 2x faster | Page 5000 : 5000x faster',
  practicalDemo: {
    scenarioTitle: 'MySQL EXPLAIN Classifier',
    scenarioTitleEn: 'Flagging Unindexed Full Table Scans',
    steps: ['Onani momwe slow query monitor imatsimikizira `type` ya `EXPLAIN`.'],
    stepsEn: ['Classify query plans automatically from `const` down to `ALL`.'],
    code: `const judge = (type) => type === "ALL" ? "CRITICAL: Add Index (Full Scan)" : "INDEXED (" + type + ")";\nconsole.log("Orders query:", judge("ALL"), "| Users PK:", judge("const"));`
  },
  commonMistakes: ['Kupanga arithmetic pagination (`?page=4000`) pa infinite-scroll mobile feeds m’malo mwa `?cursor=` keyset!'],
  commonMistakesEn: ['Exposing arbitrary deep `?page=N` numeric offsets on large append-only event feeds instead of keyset cursors.'],
  troubleshooting: [
    { symptom: 'MySQL query ignores composite index `(city, created_at)`', cause: 'Query filtered only on `created_at` without leading `city` column (violating leftmost prefix rule).', fix: 'Ensure WHERE matches the leftmost column of the composite index or add dedicated index.' }
  ],
  exercises: [
    { prompt: 'Werengerani speedup ya `comparePaginationCost(10000)`.', solution: `console.log(comparePaginationCost(10000));` }
  ],
  quiz: [
    {
      question: 'Mu MySQL `EXPLAIN`, kodi `type: ALL` imasonyeza vuto lanji?',
      options: ['Query ili mwachangu kwambiri', 'Full Table Scan — MySQL ikuwerenga table lonse chifukwa index ikusowa', 'Database yazimitsa SSL'],
      correctIndex: 1,
      explanation: '`type: ALL` indicates InnoDB scanned every clustered index page instead of using a selective index.'
    }
  ],
  assessment: { title: 'MySQL Tuning Audit', prompt: 'Fotokozani phindu la Keyset Seek pa deep pages.', passingCriteria: ['Uses B+Tree seek instead of counting and discarding thousands of skipped rows'] },
  furtherReading: ['MySQL EXPLAIN Output Format Docs'],
  references: [{ label: 'MySQL EXPLAIN Reference', url: 'https://dev.mysql.com/doc/refman/8.4/en/explain-output.html', type: 'Official Documentation' }]
})

// ==================== POSTGRESQL REFERRED ADDITIONS (PostgreSQL Official Docs) ====================
export const PG_UPSERT_RETURNING_ARRAYS = L({
  slug: 'pg-upsert-on-conflict-returning-and-types',
  title: 'PostgreSQL Mastery: Atomic Upserts (`ON CONFLICT`), `RETURNING` & Clean Reporting',
  titleEn: 'PostgreSQL Mastery: Atomic Upserts (`ON CONFLICT`), `RETURNING` & Clean Reporting',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'sql',
  introduction:
    'Mu PostgreSQL Docs, simufunika kufunsa `SELECT` kaye kenako `INSERT` kapena `UPDATE` (zomwe zimayambitsa race conditions!). Phunzirani **Atomic Upsert (`INSERT ... ON CONFLICT DO UPDATE`)**, kubweza inserted IDs mu roundtrip imodzi ndi **`RETURNING *`**, ndi kufananiza `TIMESTAMPTZ` vs `TIMESTAMP`.',
  introEn:
    'Write race-free PostgreSQL mutations cleanly: perform single-statement Atomic Upserts (`INSERT ... ON CONFLICT DO UPDATE`), return newly generated UUIDs/IDs immediately via `RETURNING *` without a second `SELECT`, and enforce `TIMESTAMPTZ` UTC hygiene.',
  objectives: [
    'Kumvetsa chifukwa chake `INSERT ... ON CONFLICT` imapambana `SELECT`-then-`INSERT`.',
    'Kugwiritsa ntchito `RETURNING id, updated_at` kuchepetsa network roundtrips.'
  ],
  objectivesEn: [
    'Replace racy check-then-insert code with atomic `ON CONFLICT DO UPDATE` upserts.',
    'Use `RETURNING` clauses to retrieve generated keys and timestamps in one roundtrip.'
  ],
  prerequisites: ['PostgreSQL Indexing & JSONB'],
  explanationSections: [
    {
      heading: 'Eliminate Check-Then-Insert Races With `ON CONFLICT`',
      headingEn: 'Atomic Upserts & `RETURNING` Roundtrip Savings',
      body: 'Ngati ma requests awiri apita nthawi imodzi ndikuchita `SELECT` (zonse ziona palibe row) kenako `INSERT`, yachiwiri idzaphulika ndi `23505 Unique Violation`! Ndi `INSERT INTO cart_items (...) VALUES (...) ON CONFLICT (user_id, item_id) DO UPDATE SET qty = cart_items.qty + EXCLUDED.qty RETURNING *`, PostgreSQL imathetsa zonse mwa atomically!',
      bodyEn:
        'Check-then-insert patterns break under concurrent requests (`23505 unique_violation`). PostgreSQL’s `INSERT ... ON CONFLICT (key) DO UPDATE SET ... = EXCLUDED.col RETURNING *` executes atomically at row-lock level and immediately returns the final stored tuple.'
    }
  ],
  terminology: [
    { term: 'EXCLUDED', english: 'Proposed Upsert Row Alias', chichewa: 'Dzina lapadera mu PostgreSQL lomwe limasonyeza values zomwe zikufuna kulowa pamene conflict ichitika.' }
  ],
  syntaxNotes: 'INSERT INTO stock (sku, qty) VALUES ($1, $2) ON CONFLICT (sku) DO UPDATE SET qty = stock.qty + EXCLUDED.qty RETURNING *;',
  syntaxNotesEn: 'Prefer `TIMESTAMPTZ` (`timestamp with time zone`) on every PostgreSQL event table.',
  codeExample: `-- PostgreSQL clean multi-table analytics (SQL sandbox compatible)
SELECT o.mzinda,
       COUNT(*) AS ogula,
       SUM(m.mtengo_mwk) AS malonda_onse_mwk
FROM malonda AS m
INNER JOIN ophunzira AS o ON m.ophunzira_id = o.id
GROUP BY o.mzinda
ORDER BY malonda_onse_mwk DESC;`,
  lineByLine: [
    { line: 'SUM(m.mtengo_mwk) AS malonda_onse_mwk', meaning: 'Ikuwerengera ndalama zonse zomwe zatengedwa m’mzinda uliwonse.', meaningEn: 'Aggregates total MWK revenue grouped cleanly per city.' }
  ],
  expectedOutput: 'City sales summary: Lilongwe (28300 MWK across 3 items), Zomba (18500), Blantyre (14500).',
  practicalDemo: {
    scenarioTitle: 'Simulating Safe Inventory Table Upsert',
    scenarioTitleEn: 'Create & Update Student Score Snapshot',
    steps: ['Yendetsani `CREATE TABLE` + `INSERT` + `UPDATE` + `SELECT` cleanly.'],
    stepsEn: ['Practice table initialization and targeted record update.'],
    code: `CREATE TABLE wallet_mw (user_id INTEGER, balance_mwk INTEGER);
INSERT INTO wallet_mw (user_id, balance_mwk) VALUES (1, 15000), (2, 22000);
UPDATE wallet_mw SET balance_mwk = 19500 WHERE user_id = 1;
SELECT * FROM wallet_mw ORDER BY user_id ASC;`
  },
  commonMistakes: ['Kugwiritsa ntchito `TIMESTAMP` (without time zone) m’malo mwa `TIMESTAMPTZ` — zimasokoneza timestamps ngati server isintha timezone!'],
  commonMistakesEn: ['Choosing `TIMESTAMP` instead of `TIMESTAMPTZ` in PostgreSQL, losing UTC offset clarity across servers.'],
  troubleshooting: [
    { symptom: 'ON CONFLICT throws "there is no unique or exclusion constraint matching"', cause: 'Target column in `ON CONFLICT (col)` lacks a `UNIQUE` index or `PRIMARY KEY`.', fix: 'Add a `UNIQUE` constraint/index on the conflict columns first.' }
  ],
  exercises: [
    { prompt: 'Pezani ndalama zonse zomwe `ophunzira_id = 1` anagwiritsa ntchito mu `malonda`.', solution: `SELECT ophunzira_id, SUM(mtengo_mwk) AS zake FROM malonda WHERE ophunzira_id = 1 GROUP BY ophunzira_id;` }
  ],
  quiz: [
    {
      question: 'Mu PostgreSQL `ON CONFLICT DO UPDATE`, mawu akuti `EXCLUDED.qty` amatanthauza chiyani?',
      options: ['Row yachotsedwa', 'Value yatsopano yomwe inali mu `INSERT VALUES (...)` yomwe inayambitsa conflict', 'Table losakhala ndi index'],
      correctIndex: 1,
      explanation: '`EXCLUDED` references the proposed incoming row values that conflicted with an existing unique key.'
    }
  ],
  assessment: { title: 'Postgres Upsert Audit', prompt: 'Fotokozani ubwino wa `RETURNING *`.', passingCriteria: ['Retrieves generated PKs/updated columns in the same single SQL roundtrip'] },
  furtherReading: ['PostgreSQL INSERT ON CONFLICT Docs'],
  references: [{ label: 'PostgreSQL INSERT Reference', url: 'https://www.postgresql.org/docs/current/sql-insert.html', type: 'Official Documentation' }]
})

export const PG_TRANSACTIONS_LISTEN_LOCKING = L({
  slug: 'pg-skip-locked-queues-advisory-locks',
  title: 'PostgreSQL Concurrency: `SKIP LOCKED` Job Queues, Savepoints & Isolation Levels',
  titleEn: 'PostgreSQL Concurrency: `SKIP LOCKED` Job Queues, Savepoints & Isolation Levels',
  level: 'Professional',
  duration: '30 min',
  sandboxType: 'javascript',
  introduction:
    'Kodi mukufuna worker queue yolimba popanda Redis? PostgreSQL **`FOR UPDATE SKIP LOCKED`** imalola ma workers 20 kutenga ntchito zosiyanasiyana nthawi imodzi popanda kudikirana kapena kugwira job imodzi kawiri! Phunziranso **`SAVEPOINT`** (partial rollback) ndi **`READ COMMITTED` vs `SERIALIZABLE`**.',
  introEn:
    'Build rock-solid concurrent PostgreSQL workflows: implement lock-free SQL job queues using `SELECT ... FOR UPDATE SKIP LOCKED`, recover partial batch steps cleanly via `SAVEPOINT`, and choose between `READ COMMITTED` and `SERIALIZABLE` isolation.',
  objectives: [
    'Kumvetsa momwe `FOR UPDATE SKIP LOCKED` imalola ma workers kugwira ntchito popanda deadlock.',
    'Kusiyanitsa `READ COMMITTED` (Postgres default) ndi `SERIALIZABLE`.'
  ],
  objectivesEn: [
    'Claim uncontended background tasks concurrently via `FOR UPDATE SKIP LOCKED`.',
    'Handle `40001 serialization_failure` retries cleanly under strict isolation levels.'
  ],
  prerequisites: ['PostgreSQL MVCC & Partitioning'],
  explanationSections: [
    {
      heading: 'How `FOR UPDATE SKIP LOCKED` Turns SQL Into a Safe Job Queue',
      headingEn: 'Concurrent Workers with `FOR UPDATE SKIP LOCKED`',
      body: 'Ngati Worker A itenga job #1 ndi `FOR UPDATE` yokha, Worker B ikabwera imayimira kudikira Worker A itamaliza! Koma ndi **`FOR UPDATE SKIP LOCKED`**, Worker B imadumpha job #1 yomwe yatengedwa ndikunyamula job #2 nthawi yomweyo — ziro waiting, ziro duplicate processing!',
      bodyEn:
        'Plain `SELECT ... FOR UPDATE` blocks concurrent workers behind an active row lock. Adding `SKIP LOCKED` lets Worker 2 skip already-locked rows and claim the next pending job immediately inside an atomic CTE update.'
    }
  ],
  terminology: [
    { term: 'SKIP LOCKED', english: 'Non-Blocking Queue Lock Clause', chichewa: 'Lamulo la PostgreSQL lolola worker kudumpha row yomwe yatengedwa kale ndi mnzake ndi kugwira yotsatira.' }
  ],
  syntaxNotes: 'SELECT id FROM jobs WHERE status = \'PENDING\' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;',
  syntaxNotesEn: 'Wrap `SERIALIZABLE` transactions in a bounded retry loop whenever `SQLSTATE 40001` is raised.',
  codeExample: `const jobRows = [
  { id: 1, task: "SMS Receipt", status: "PENDING", lockedBy: null },
  { id: 2, task: "PDF Cert", status: "PENDING", lockedBy: null }
];

function claimNextSkipLocked(workerName) {
  const row = jobRows.find(j => j.status === "PENDING" && j.lockedBy === null);
  if (!row) return null;
  row.lockedBy = workerName; // Locked exclusively by this worker
  return row;
}

console.log("Worker-1 claimed:", claimNextSkipLocked("Worker-1"));
console.log("Worker-2 skipped locked #1, claimed:", claimNextSkipLocked("Worker-2"));`,
  lineByLine: [
    { line: 'row.lockedBy === null', meaning: 'Worker wachiwiri amadumpha row yokhudzidwa (#1) ndi kunyamula #2 nthawi yomweyo.', meaningEn: 'Skips locked jobs rather than blocking or duplicating work.' }
  ],
  expectedOutput: 'Worker-1 claimed #1 SMS Receipt | Worker-2 skipped #1 and claimed #2 PDF Cert.',
  practicalDemo: {
    scenarioTitle: '40001 Serialization Retry Loop',
    scenarioTitleEn: 'Retrying Transient `40001` Conflicts Cleanly',
    steps: ['Onani momwe application imabwerezera transaction ikakumana ndi serialization conflict.'],
    stepsEn: ['Simulate automatic bounded retry on `40001 serialization_failure`.'],
    code: `let attempts = 0;
function runSerializableTx() {
  attempts++;
  if (attempts === 1) return { ok: false, sqlstate: "40001" }; // Transient conflict!
  return { ok: true, attempts };
}
let res = runSerializableTx();
if (!res.ok && res.sqlstate === "40001") res = runSerializableTx();
console.log("Final Tx Outcome:", res);`
  },
  commonMistakes: ['Kugwiritsa ntchito `SERIALIZABLE` popanda `40001` retry logic mu application code — ikapereka conflict, user amaona 500 error!'],
  commonMistakesEn: ['Enabling `REPEATABLE READ` or `SERIALIZABLE` in PostgreSQL without catching and retrying `40001` serialization failures.'],
  troubleshooting: [
    { symptom: 'Two background workers keep sending the same confirmation email twice', cause: 'Workers read pending jobs via plain `SELECT` without `FOR UPDATE SKIP LOCKED`.', fix: 'Claim queue rows inside a transaction using `FOR UPDATE SKIP LOCKED`.' }
  ],
  exercises: [
    { prompt: 'Yesani kuitana `claimNextSkipLocked("Worker-3")` onse atagwiritsidwa.', solution: `console.log("Worker-3:", claimNextSkipLocked("Worker-3"));` }
  ],
  quiz: [
    {
      question: 'Kodi `FOR UPDATE SKIP LOCKED` imagwira ntchito yanji mu PostgreSQL job queue?',
      options: ['Imafulumizitsa CSS', 'Imalola workers ambiri kutenga ma jobs osiyanasiyana nthawi imodzi popanda kudikira kapena kubwereza job imodzi', 'Imachotsa MVCC'],
      correctIndex: 1,
      explanation: '`SKIP LOCKED` skips already-locked pending tasks so workers immediately grab the next uncontended job.'
    }
  ],
  assessment: { title: 'Postgres Queue Audit', prompt: 'Tchulani SQLSTATE code yomwe iyenera kubwerezedwa pa `SERIALIZABLE`.', passingCriteria: ['40001 (serialization_failure)'] },
  furtherReading: ['PostgreSQL Row Locking & Isolation Docs'],
  references: [{ label: 'PostgreSQL Explicit Locking Docs', url: 'https://www.postgresql.org/docs/current/explicit-locking.html', type: 'Official Documentation' }]
})

// ==================== SQLITE REFERRED ADDITIONS (SQLite Official Docs) ====================
export const SQLITE_SYNC_QUEUE_OFFLINE_PATTERNS = L({
  slug: 'sqlite-offline-sync-queue-local-first',
  title: 'SQLite Local-First Patterns: Offline Sync Outbox Tables & Edge Caching',
  titleEn: 'SQLite Local-First Patterns: Offline Sync Outbox Tables & Edge Caching',
  level: 'Intermediate',
  duration: '24 min',
  sandboxType: 'sql',
  introduction:
    'SQLite imayatsidwa mkati mwa foni yanu (Android/iOS), desktop Electron apps, ndi Edge microservices! Phunzirani kupanga **`offline_sync_queue`** table mkati mwa SQLite kuti wogwiritsa ntchito athe kulemba ma sales kapena field surveys ku mudzi popanda data, kenako n’kutumiza ku cloud Wi-Fi ikapezeka.',
  introEn:
    'Design dependable local-first mobile and desktop architectures with SQLite: store local mutations inside a persistent `sync_outbox` table while offline, query oldest pending items cleanly in batches, and mark rows `SYNCED` upon server acknowledgment.',
  objectives: [
    'Kumanga local-first `sync_outbox` SQL schema yotsatira FIFO order.',
    'Kusankha batches za `PENDING` rows zokha ndi `ORDER BY id ASC LIMIT 5`.'
  ],
  objectivesEn: [
    'Create an offline-first `sync_outbox` schema storing pending device mutations safely.',
    'Poll bounded FIFO batches cleanly for background network upload.'
  ],
  prerequisites: ['SQLite Offline-First & FTS5'],
  explanationSections: [
    {
      heading: 'Atomic Local Write + Outbox Sync Pattern',
      headingEn: 'Why Local-First SQLite Apps Never Lose Field Data',
      body: 'M’malo motumiza `fetch()` mwachindunji (zomwe zimalephera signal ikasowa), mobile app imasunga record mu SQLite table yakomweko ndi `sync_outbox` row **mu transaction imodzi**. Wi-Fi ikabwera, background worker imatumiza `PENDING` batch ndikusintha kukhala `SYNCED`!',
      bodyEn:
        'Field collection apps operating across intermittent rural connectivity should commit domain changes and a `sync_outbox` entry together inside a single local SQLite transaction, guaranteeing zero data loss if the battery dies or cellular signal drops.'
    }
  ],
  terminology: [
    { term: 'Local-First', english: 'Device-Primary Storage Architecture', chichewa: 'Pulogalamu yomwe imasunga ndi kuwerenga deta mu SQLite ya pa chipangizo poyamba kenako n’kusync ndi seva.' }
  ],
  syntaxNotes: 'SELECT * FROM sync_outbox WHERE status = \'PENDING\' ORDER BY id ASC LIMIT 10;',
  syntaxNotesEn: 'Always delete or archive acknowledged `SYNCED` outbox rows periodically so mobile storage stays compact.',
  codeExample: `CREATE TABLE sync_outbox (
  id INTEGER,
  entity TEXT,
  payload TEXT,
  status TEXT
);

INSERT INTO sync_outbox (id, entity, payload, status)
VALUES (1, 'harvest', 'Kasungu 40 bags', 'SYNCED'),
       (2, 'sale', 'Lilongwe MK 12000', 'PENDING'),
       (3, 'sale', 'Dedza MK 8500', 'PENDING');

SELECT id, entity, payload, status
FROM sync_outbox
WHERE status = 'PENDING'
ORDER BY id ASC
LIMIT 5;`,
  lineByLine: [
    { line: "WHERE status = 'PENDING' ORDER BY id ASC", meaning: 'Imawonetsetsa kuti zochita zomwe zinachitika kale zikupita ku seva poyamba (FIFO).', meaningEn: 'Streams pending local mutations chronologically to preserve causal order.' }
  ],
  expectedOutput: 'Rows #2 (Lilongwe MK 12000) and #3 (Dedza MK 8500) marked PENDING.',
  practicalDemo: {
    scenarioTitle: 'Acknowledging Synced Batch #2',
    scenarioTitleEn: 'Marking Uploaded Row SYNCED Safely',
    steps: ['Sinthani `id = 2` kukhala `SYNCED` ndikuonanso zotsala.'],
    stepsEn: ['Update confirmed row status and verify remaining pending count.'],
    code: `UPDATE sync_outbox SET status = 'SYNCED' WHERE id = 2;
SELECT COUNT(*) AS remaining_pending FROM sync_outbox WHERE status = 'PENDING';`
  },
  commonMistakes: ['Kusunga unsynced field data mu React `useState` kapena memory yokha — wogwiritsa ntchito akatseka app, deta yonse imathera!'],
  commonMistakesEn: ['Holding offline edits only in volatile JavaScript memory rather than committed SQLite tables.'],
  troubleshooting: [
    { symptom: 'Outbox sends updates out of order causing parent-before-child server error', cause: 'Queried outbox without `ORDER BY id ASC`.', fix: 'Order pending outbox batches strictly by monotonic auto-increment `id ASC`.' }
  ],
  exercises: [
    { prompt: 'Onani ma rows onse mu `sync_outbox` pogwiritsa ntchito `SELECT *`.', solution: `SELECT * FROM sync_outbox ORDER BY id ASC;` }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani `sync_outbox` mu offline mobile app iyenera kukhala `ORDER BY id ASC`?',
      options: ['Kuti font ikhale yaikulu', 'Kuti zochita za wogwiritsa ntchito zisinthidwe pa seva motsatira nthawi yomwe zinachitikira (FIFO)', 'Kufufuta indexes'],
      correctIndex: 1,
      explanation: 'FIFO ordering prevents updates or deletes from arriving at the server before the initial create.'
    }
  ],
  assessment: { title: 'Offline SQLite Audit', prompt: 'Fotokozani phindu la Local-First design ku Malawi.', passingCriteria: ['Instant UI responsiveness offline + resilient background sync when connectivity returns'] },
  furtherReading: ['SQLite Appropriate Uses & WAL Docs'],
  references: [{ label: 'SQLite Official Appropriate Uses', url: 'https://www.sqlite.org/whentouse.html', type: 'Official Documentation' }]
})

export const SQLITE_WAL_CHECKPOINT_VACUUM = L({
  slug: 'sqlite-wal-checkpoints-vacuum-nfs-pitfalls',
  title: 'SQLite Storage Internals: WAL Checkpoints, `VACUUM` Fragmentation & File-Lock Hazards',
  titleEn: 'SQLite Storage Internals: WAL Checkpoints, `VACUUM` Fragmentation & File-Lock Hazards',
  level: 'Professional',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction:
    'Kodi mudayamba mwawona `.db-wal` file ikukula kufika 4GB kapena database ikuwonongeka pa Network Drive (NFS/SMB)? Phunzirani **SQLite WAL Checkpoint thresholds**, momwe **`VACUUM`** vs **`PRAGMA incremental_vacuum`** zimasungira disk space, komanso chifukwa chake SQLite iyenera kukhala pa **local SSD/NVMe** yokha!',
  introEn:
    'Keep embedded SQLite databases healthy over years of operation: prevent unbounded `.db-wal` growth caused by long-lived readers blocking checkpoints, reclaim deleted page space cleanly without freezing apps, and avoid corrupted network filesystem locks.',
  objectives: [
    'Kumvetsa chifukwa chomwe long-running read transaction imaletsa WAL checkpoint.',
    'Kusiyanitsa full `VACUUM` (2x disk & table lock) vs `PRAGMA auto_vacuum = INCREMENTAL`.'
  ],
  objectivesEn: [
    'Diagnose unbounded `-wal` file growth triggered by stalled read transactions.',
    'Avoid NFS/SMB lock corruption and reclaim freelist pages safely.'
  ],
  prerequisites: ['SQLite WAL Mode & PRAGMAs'],
  explanationSections: [
    {
      heading: 'Why Stalled Read Connections Cause Giant `.db-wal` Files',
      headingEn: 'WAL Checkpointing, `VACUUM` & Local Filesystem Requirements',
      body: 'Mu WAL mode, zolemba zatsopano zimapita ku `.db-wal` kenako n’kubwerera ku `.db` file (checkpoint). Koma ngati connection imodzi isiya read transaction yotseguka kwa maola 5, checkpoint siingathe kuchotsa `.db-wal` ndipo file likhoza kukula kudzaza disk! Komanso **musayike SQLite pa NFS/SMB shared drives** — POSIX locking bugs zimawononga database!',
      bodyEn:
        'SQLite cannot overwrite WAL frames still pinned by an older open read snapshot; close read transactions promptly so automatic checkpoints (`wal_autocheckpoint = 1000`) recycle `.db-wal`. Always host SQLite files on local filesystem storage (not NFS/EFS/SMB) where POSIX `fcntl` locking is reliable.'
    }
  ],
  terminology: [
    { term: 'WAL Checkpoint', english: 'Merge WAL Frames to Main DB', chichewa: 'Njira yosunthira zolembedwa zatsopano kuchoka ku `.db-wal` kupita ku `.db` file yayikulu.' }
  ],
  syntaxNotes: 'PRAGMA wal_checkpoint(TRUNCATE); | PRAGMA auto_vacuum = INCREMENTAL;',
  syntaxNotesEn: 'Never leave SQLite database files on network mounts (NFS/SMB) or synced folders (Dropbox/OneDrive).',
  codeExample: `function inspectWalHealth(walFrames, activeOldestReaderFrame) {
  const blocked = activeOldestReaderFrame !== null && activeOldestReaderFrame < walFrames;
  return {
    walSizeMb: Number((walFrames * 4 / 1024).toFixed(2)),
    checkpointStatus: blocked ? "BLOCKED by long-lived reader at frame " + activeOldestReaderFrame : "HEALTHY (can truncate WAL)",
    action: blocked ? "Commit/close idle read transaction immediately" : "Normal auto-checkpoint"
  };
}

console.log("Healthy :", inspectWalHealth(400, null));
console.log("Starved :", inspectWalHealth(120000, 15));`,
  lineByLine: [
    { line: 'activeOldestReaderFrame < walFrames', meaning: 'Ikufanizira mmene reader wakale amaimitsira WAL file truncation.', meaningEn: 'Models how pinned older snapshots prevent WAL checkpoint reclamation.' }
  ],
  expectedOutput: 'Healthy : HEALTHY | Starved : 468.75MB WAL BLOCKED by long-lived reader at frame 15',
  practicalDemo: {
    scenarioTitle: 'Full VACUUM Disk Headroom Check',
    scenarioTitleEn: 'Checking Free Disk Before Running `VACUUM`',
    steps: ['`VACUUM` imafuna 2x kukula kwa database file!'],
    stepsEn: ['Verify sufficient free disk space exists before a blocking `VACUUM`.'],
    code: `const canVacuum = (dbMb, freeDiskMb) => freeDiskMb >= dbMb * 1.25;\nconsole.log("400MB DB on 1GB free:", canVacuum(400, 1000), "| on 300MB free:", canVacuum(400, 300));`
  },
  commonMistakes: ['Kusunga SQLite `.db` file mkati mwa Google Drive / OneDrive / Dropbox folder — ikasintha nthawi imodzi imaphwanya file!'],
  commonMistakesEn: ['Storing active SQLite databases inside Dropbox/OneDrive/NFS folders where concurrent file sync corrupts pages.'],
  troubleshooting: [
    { symptom: '`.db-wal` grows to several gigabytes and never shrinks', cause: 'An unclosed read cursor or idle transaction pins the WAL read mark.', fix: 'Keep read transactions short and run `PRAGMA wal_checkpoint(TRUNCATE)`.' }
  ],
  exercises: [
    { prompt: 'Yesani `canVacuum(800, 700)` kuti muone chifukwa chake `VACUUM` ingalephere.', solution: `console.log("Safe?", canVacuum(800, 700));` }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani sitiyenera kusunga SQLite database yomwe ikugwiritsidwa ntchito pa NFS kapena Dropbox?',
      options: ['SQLite siigwira ndi Python', 'Network/cloud-sync filesystems zili ndi file-locking bugs zomwe zimawononga SQLite B-Tree pages', 'Imasintha mitundu ya CSS'],
      correctIndex: 1,
      explanation: 'Reliable local POSIX/Windows file locks are essential for SQLite ACID crash safety.'
    }
  ],
  assessment: { title: 'SQLite Storage Audit', prompt: 'Fotokozani zinthu ziwiri zoyenera kusamala mukuyendetsa SQLite WAL.', passingCriteria: ['Local SSD storage + short-lived read transactions allowing checkpoints'] },
  furtherReading: ['SQLite Write-Ahead Logging & Vacuum Docs'],
  references: [{ label: 'SQLite WAL Documentation', url: 'https://www.sqlite.org/wal.html', type: 'Official Documentation' }]
})

// ==================== DESIGN, NORMALISATION, DBA & SECURITY REFERRED ADDITIONS ====================
export const DBD_POLYMORPHIC_VS_ARC_MODELING = L({
  slug: 'db-design-anti-polymorphic-exclusive-arcs',
  title: 'Schema Anti-Patterns: Avoiding Broken Polymorphic FKs with Clean Association Tables',
  titleEn: 'Schema Anti-Patterns: Avoiding Broken Polymorphic FKs with Clean Association Tables',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'sql',
  introduction:
    'Ambiri amapanga `comments (entity_type, entity_id)` — vuto lake, SQL SIINGATHE kuika `FOREIGN KEY` pa ma tables awiri nthawi imodzi, motero comments zanu zimasanduka orphaned rows! Phunzirani njira yabwino yosungira **real Foreign Keys** pogwiritsa ntchito **Separate Join Tables** kapena **Exclusive Arc CHECK constraints**.',
  introEn:
    'Eliminate the fragile Polymorphic Association anti-pattern (`target_type + target_id` with zero database Foreign Key enforcement). Model shared concepts like comments, audit logs, or attachments cleanly using dedicated Foreign Key join tables.',
  objectives: [
    'Kuzindikira chifukwa chake `entity_type + entity_id` imataya Foreign Key protection.',
    'Kumanga clean association tables zomwe zimachita JOIN mwachindunji ndi index.'
  ],
  objectivesEn: [
    'Spot why `entity_type + entity_id` violates relational referential integrity.',
    'Replace generic polymorphic pointers with explicit FK-enforced join tables.'
  ],
  prerequisites: ['ER Relationships & M:N Modeling'],
  explanationSections: [
    {
      heading: 'Why `target_type + target_id` Breaks Referential Integrity',
      headingEn: 'Real Foreign Keys Beat Stringly-Typed `entity_type` Columns',
      body: 'Database ikalola `comments.entity_id = 999999` popanda Foreign Key, wophunzira kapena lesson ikafufutidwa, ma comments ake otsala amangoyendayenda! M’malo mwake, pangani `lesson_comments (comment_id, lesson_id)` ndi `post_comments (comment_id, post_id)` kapena `CHECK ((lesson_id IS NOT NULL) <> (post_id IS NOT NULL))` kuti PostgreSQL/MySQL iteteze data yonse!',
      bodyEn:
        'A single `entity_id` cannot reference two distinct parent tables via an official `FOREIGN KEY`. Dedicated join tables (`lesson_comments`, `course_comments`) or nullable Exclusive Arc columns enforce genuine relational integrity and clean `ON DELETE CASCADE` behavior.'
    }
  ],
  terminology: [
    { term: 'Polymorphic Anti-Pattern', english: 'Unchecked Type+ID Pointer', chichewa: 'Kapangidwe ka table komwe kamayika `type` ndi `id` popanda Foreign Key, komwe kumasokoneza referential integrity.' }
  ],
  syntaxNotes: 'CHECK (num_nonnulls(lesson_id, course_id) = 1)',
  syntaxNotesEn: 'Prefer explicit FK columns over untyped `target_type`/`target_id` strings whenever possible.',
  codeExample: `-- Clean explicit association table linking students and purchased items cleanly
CREATE TABLE course_reviews (
  id INTEGER,
  ophunzira_id INTEGER,
  course_slug TEXT,
  rating INTEGER
);

INSERT INTO course_reviews (id, ophunzira_id, course_slug, rating)
VALUES (1, 1, 'python', 5), (2, 2, 'sql', 5), (3, 5, 'python', 4);

SELECT r.course_slug, o.dzina, r.rating
FROM course_reviews AS r
INNER JOIN ophunzira AS o ON r.ophunzira_id = o.id
ORDER BY r.rating DESC;`,
  lineByLine: [
    { line: 'ophunzira_id INTEGER', meaning: 'Ikuloza mwachindunji ku `ophunzira.id` popanda strings zosadziwika.', meaningEn: 'Direct typed relation allowing verifiable FK constraints.' }
  ],
  expectedOutput: 'Explicitly joined course reviews showing Python (Chisomo Banda, 5), SQL (Tiwonge Phiri, 5), Python (Tadala Gondwe, 4).',
  practicalDemo: {
    scenarioTitle: 'Average Course Rating Query',
    scenarioTitleEn: 'Aggregating Review Scores Per Course',
    steps: ['Yendetsani `GROUP BY course_slug` kuti muone rating ya course iliyonse.'],
    stepsEn: ['Summarize explicit foreign-keyed reviews cleanly.'],
    code: `SELECT course_slug, COUNT(*) AS reviews, AVG(rating) AS avg_stars FROM course_reviews GROUP BY course_slug ORDER BY avg_stars DESC;`
  },
  commonMistakes: ['Kupanga table limodzi la `attachments (owner_type, owner_id)` popanda FKs — kenako kufufuta records ndikusiya mafailo osadziwika!'],
  commonMistakesEn: ['Building `owner_type + owner_id` polymorphic tables that silently accumulate orphaned rows on parent deletion.'],
  troubleshooting: [
    { symptom: 'UI crashes loading comment because parent lesson no longer exists', cause: 'Polymorphic `target_id` lacked Foreign Key cascade constraint.', fix: 'Use explicit FK join tables or nullable exclusive-arc FKs with `ON DELETE CASCADE`.' }
  ],
  exercises: [
    { prompt: 'Sankhani ma reviews okha a `course_slug = \'python\'`.', solution: `SELECT * FROM course_reviews WHERE course_slug = 'python';` }
  ],
  quiz: [
    {
      question: 'Vuto lalikulu la `comments(target_type, target_id)` ndi lotani mu Relational Databases?',
      options: ['Silingasunge text', 'Database engine SIINGATHE kuika real `FOREIGN KEY` constraint pa `target_id` yomwe ikuloza ma tables angapo', 'Imagwira ndi Linux okha'],
      correctIndex: 1,
      explanation: 'SQL Foreign Keys require a single static target table; polymorphic `type+id` columns bypass DB referential checks.'
    }
  ],
  assessment: { title: 'Schema Design Audit', prompt: 'Tchulani njira imodzi yabwino m’malo mwa polymorphic `target_type`.', passingCriteria: ['Separate FK join tables or exclusive-arc nullable FK columns with CHECK'] },
  furtherReading: ['SQL Antipatterns: Polymorphic Associations'],
  references: [{ label: 'PostgreSQL Foreign Key Constraints', url: 'https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK', type: 'Official Documentation' }]
})

export const NORM_DECOMPOSITION_WORKED_EXAMPLE = L({
  slug: 'db-normalisation-worked-0nf-to-3nf-decomposition',
  title: 'Worked Normalisation Lab: Decomposing Messy Spreadsheet Data from 0NF to Clean 3NF',
  titleEn: 'Worked Normalisation Lab: Decomposing Messy Spreadsheet Data from 0NF to Clean 3NF',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'sql',
  introduction:
    'Tiyeni tigwire ntchito yeniyeni: muli ndi spreadsheet ya ku sukulu yokhala ndi `"Chisomo Banda, Form 4, Maths/Physics, Mr. Phiri (Room 12)"` mu mzere umodzi! Phunzirani kugawa deta yosokonekera kuchoka ku **0NF/Unnormalized** -> **1NF** (atomic cells) -> **2NF** -> **3NF** pogwiritsa ntchito `CREATE TABLE` ndi `JOIN` mu SQL sandbox!',
  introEn:
    'Walk step-by-step from a real-world chaotic spreadsheet (`"Chisomo, Maths/Physics, Mr Phiri (Room 12)"`) through 1NF atomic rows, 2NF full-key isolation, and clean 3NF relational tables queried seamlessly with SQL `JOIN`.',
  objectives: [
    'Kusintha comma-separated values (`"Maths, Physics"`) kukhala atomic 1NF rows.',
    'Kulekanitsa maphunziro ndi aphunzitsi kukhala 3NF tables popanda duplication.'
  ],
  objectivesEn: [
    'Eliminate repeating comma-separated cell lists into true 1NF atomic rows.',
    'Split transitive attribute columns cleanly into normalized 3NF reference tables.'
  ],
  prerequisites: ['1NF, 2NF, 3NF & Anomaly Prevention'],
  explanationSections: [
    {
      heading: 'Why Comma-Separated Lists Violate 1NF Immediately',
      headingEn: 'Step-by-Step 0NF -> 1NF -> 3NF Decomposition',
      body: 'Ngati musunga `"Maths, Physics"` mkati mwa cell imodzi, `COUNT(*)` kapena `JOIN` pa subject sazingagwire ntchito! Mu **1NF**, phunziro lililonse limakhala pa row yakeyake. Mu **3NF**, dzina la mphunzitsi ndi chipinda chake (`Mr. Phiri`, `Room 12`) zimasungidwa kamodzi okha mu `maphunziro` table kuti zikasintha tisakonzenso ma rows 500!',
      bodyEn:
        'Storing `"Maths, Physics"` inside one column violates 1NF atomicity and makes indexing/reporting painful. Moving subjects into a separate table satisfies 1NF; moving teacher names and room numbers out of enrollment rows into a dedicated `subjects_3nf` table achieves clean 3NF.'
    }
  ],
  terminology: [
    { term: '0NF -> 3NF Decomposition', english: 'Stepwise Schema Splitting', chichewa: 'Kugawa tebulo lalikulu losokonekera kukhala matebulo ang’onoang’ono a 3NF ogwirizana ndi Foreign Keys.' }
  ],
  syntaxNotes: 'Never store CSV lists ("a,b,c") inside a single relational column — normalize into child rows.',
  syntaxNotesEn: 'Use `INNER JOIN` on clean normalized FK columns to reconstruct readable reports on demand.',
  codeExample: `-- Clean 3NF Schema (no repeated teacher or room strings!)
CREATE TABLE maphunziro_3nf (sub_id INTEGER, dzina_phunziro TEXT, mphunzitsi TEXT, chipinda TEXT);
CREATE TABLE kulembetsa_3nf (enroll_id INTEGER, ophunzira_id INTEGER, sub_id INTEGER);

INSERT INTO maphunziro_3nf (sub_id, dzina_phunziro, mphunzitsi, chipinda)
VALUES (10, 'Python & Logic', 'Mr. Phiri', 'Lab 1'), (20, 'SQL Databases', 'Ms. Banda', 'Lab 2');

INSERT INTO kulembetsa_3nf (enroll_id, ophunzira_id, sub_id)
VALUES (1, 1, 10), (2, 1, 20), (3, 2, 10), (4, 5, 20);

SELECT o.dzina AS wophunzira, m.dzina_phunziro, m.mphunzitsi, m.chipinda
FROM kulembetsa_3nf AS k
INNER JOIN ophunzira AS o ON k.ophunzira_id = o.id
INNER JOIN maphunziro_3nf AS m ON k.sub_id = m.sub_id
ORDER BY o.dzina ASC;`,
  lineByLine: [
    { line: 'INNER JOIN maphunziro_3nf AS m ON k.sub_id = m.sub_id', meaning: 'Tikasintha `Lab 1` kukhala `Lab 3` mu `maphunziro_3nf`, ophunzira onse amaona nthawi yomweyo.', meaningEn: 'Updating `chipinda` once in `maphunziro_3nf` propagates consistently across all students.' }
  ],
  expectedOutput: 'Joined 3NF roster linking Chisomo Banda, Tiwonge Phiri, and Tadala Gondwe cleanly to subjects, teachers, and labs.',
  practicalDemo: {
    scenarioTitle: 'Zero-Anomaly Teacher Room Move',
    scenarioTitleEn: 'Updating Classroom Once Without Anomalies',
    steps: ['Sinthani `Lab 1` kukhala `Science Lab 4` ndikuonanso roster yatsopano.'],
    stepsEn: ['Verify single-row update propagates cleanly with zero stale copies.'],
    code: `UPDATE maphunziro_3nf SET chipinda = 'Science Lab 4' WHERE sub_id = 10;
SELECT * FROM maphunziro_3nf ORDER BY sub_id ASC;`
  },
  commonMistakes: ['Kusunga JSON string kapena comma-separated IDs (`"1,4,9"`) mkati mwa column imodzi m’malo mwa M:N junction table!'],
  commonMistakesEn: ['Packing comma-separated ID lists `"1,4,9"` inside a single `VARCHAR` column instead of a proper junction table.'],
  troubleshooting: [
    { symptom: 'Renaming a teacher updates only 4 out of 6 student spreadsheets rows', cause: 'Unnormalized table duplicated teacher metadata across student enrollments (Update Anomaly).', fix: 'Extract teacher/subject metadata into its own 3NF parent table referenced by FK.' }
  ],
  exercises: [
    { prompt: 'Werengerani ophunzira omwe analembetsa phunziro lililonse pogwiritsa ntchito `GROUP BY sub_id`.', solution: `SELECT sub_id, COUNT(*) AS ophunzira FROM kulembetsa_3nf GROUP BY sub_id;` }
  ],
  quiz: [
    {
      question: 'Ngati column ya `subjects` ili ndi `"Maths, English, Chichewa"` mu cell imodzi, kodi ikuphwanya lamulo liti loyamba?',
      options: ['4NF', '1NF (First Normal Form — Atomic Values)', 'TLS 1.3'],
      correctIndex: 1,
      explanation: '1NF mandates single atomic values per cell with no repeating comma-separated lists.'
    }
  ],
  assessment: { title: '3NF Decomposition Check', prompt: 'Fotokozani chifukwa chomwe `kulembetsa_3nf` imathetsera Update Anomaly.', passingCriteria: ['Subject/room metadata lives in one canonical row updated in one place'] },
  furtherReading: ['Normalisation & Relational Modeling Docs'],
  references: [{ label: 'PostgreSQL Relational Modeling Best Practices', url: 'https://www.postgresql.org/docs/current/tutorial-fk.html', type: 'Official Documentation' }]
})

export const DBA_PARTITIONING_RETENTION_ARCHIVING = L({
  slug: 'dba-data-retention-archiving-rpo-rto-drills',
  title: 'DBA Lifecycle Governance: Partition Retention, Cold Archiving & RPO/RTO Restore Drills',
  titleEn: 'DBA Lifecycle Governance: Partition Retention, Cold Archiving & RPO/RTO Restore Drills',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction:
    'Database ikakula mpaka 2TB chifukwa cha ma logs akale a 2021, queries zimayamba kuchedwa ndipo backups zimatenga maola ambiri! Phunzirani **Data Retention Policies**, kufufuta partitions zakale popanda table bloat (`DROP TABLE orders_2022`), cold object-storage archiving, ndi kupima **RPO/RTO** pa restore drills.',
  introEn:
    'Keep production databases lean over multi-year lifespans: enforce automated retention windows by dropping aged monthly partitions instantaneously instead of heavy `DELETE` sweeps, archive cold compliance dumps to immutable storage, and measure true RPO/RTO recovery targets.',
  objectives: [
    'Kumvetsa chifukwa chake `DROP TABLE partition_old` imapambana `DELETE FROM logs WHERE year = 2022`.',
    'Kupima Recovery Point Objective (**RPO**) ndi Recovery Time Objective (**RTO**) pa restore drills.'
  ],
  objectivesEn: [
    'Drop expired time-series partitions instantaneously without causing autovacuum bloat.',
    'Calculate and verify realistic RPO and RTO disaster-recovery targets.'
  ],
  prerequisites: ['DBA Monitoring, HA & PITR'],
  explanationSections: [
    {
      heading: 'Why Massive `DELETE` Loops Wreck Production Disks vs Partition Drop',
      headingEn: 'Instant Partition Retention & RPO/RTO Verification',
      body: 'Kufufuta ma rows 50 miliyoni ndi `DELETE` imodzi kumatenga maola, kumadzaza WAL logs, ndi kusiya ma dead tuples omwe amafuna `VACUUM`. Koma ngati table linagawidwa m’miyezi (Partitions), `DROP TABLE events_2023_01` imathandiza mu 5 milliseconds ndi kubwezera disk space ku OS nthawi yomweyo!',
      bodyEn:
        'Bulk `DELETE` sweeps generate massive WAL traffic and leave dead-tuple bloat across heap pages. Partitioning time-series/audit tables by month lets DBAs archive expired partitions to object storage and execute `DROP TABLE` in milliseconds with immediate disk reclamation.'
    }
  ],
  terminology: [
    { term: 'RPO vs RTO', english: 'Data Loss vs Downtime Tolerance', chichewa: 'RPO = kuchuluka kwa deta yomwe mungakwanitse kutaya (e.g. 5 min); RTO = nthawi yobwezera system pamzere.' }
  ],
  syntaxNotes: 'DETACH PARTITION events_2023_01 CONCURRENTLY; -> Archive -> DROP TABLE events_2023_01;',
  syntaxNotesEn: 'An untested backup is an assumption, not a recovery guarantee—automate restore drills monthly.',
  codeExample: `function evaluateDrPlan(lastBackupMinutesAgo, restoreSpeedMbPerSec, dbSizeMb) {
  const actualRpoMinutes = lastBackupMinutesAgo;
  const actualRtoMinutes = Number(((dbSizeMb / restoreSpeedMbPerSec) / 60).toFixed(1));
  return {
    rpoDataLossRiskMin: actualRpoMinutes,
    rtoRestoreTimeMin: actualRtoMinutes,
    meetsEnterpriseSla: actualRpoMinutes <= 5 && actualRtoMinutes <= 30
  };
}

console.log("Hourly Snap (Slow):", evaluateDrPlan(60, 40, 120000));
console.log("Continuous WAL PITR:", evaluateDrPlan(1, 250, 120000));`,
  lineByLine: [
    { line: 'actualRpoMinutes <= 5 && actualRtoMinutes <= 30', meaning: 'Ikuyesa ngati backup strategy ikugwirizana ndi enterprise SLA.', meaningEn: 'Validates both data-loss window (RPO) and recovery duration (RTO) against SLA.' }
  ],
  expectedOutput: 'Hourly Snap: meetsSLA false (60m loss, 50m restore) | Continuous WAL PITR: true (1m loss, 8m restore).',
  practicalDemo: {
    scenarioTitle: 'Batch Delete vs Partition Drop',
    scenarioTitleEn: 'Comparing Dead Tuple Bloat',
    steps: ['Onani WAL overhead ya 10M-row DELETE vs instant partition unlink.'],
    stepsEn: ['Contrast dead tuple cleanup burden vs instantaneous partition detach/drop.'],
    code: `console.log({ batchDeleteDeadTuples: 10000000, partitionDropDeadTuples: 0, dropTimeMs: 4 });`
  },
  commonMistakes: ['Kuyendetsa `DELETE FROM audit_logs WHERE created_at < NOW() - INTERVAL "2 years"` nthawi imodzi popanda batching kapena partitioning — kumatseka database!'],
  commonMistakesEn: ['Running single giant unbounded `DELETE` statements on live tables, saturating IOPS and locking rows.'],
  troubleshooting: [
    { symptom: 'Disk remains 95% full immediately after deleting 100GB of old logs', cause: 'Standard `DELETE` frees tuple space internally for reuse rather than shrinking OS files (`VACUUM FULL` or partition drop needed).', fix: 'Partition append-only logs by date and drop expired partitions.' }
  ],
  exercises: [
    { prompt: 'Yesani `evaluateDrPlan(5, 100, 150000)`.', solution: `console.log(evaluateDrPlan(5, 100, 150000));` }
  ],
  quiz: [
    {
      question: 'Ngati kampani yanu ikuti RPO iyenera kukhala <= 5 minutes, zikutanthauza chiyani?',
      options: ['Server igwiritse CSS', 'Sitiyenera kutaya deta yopitilira mphindi 5 zamakono pangozi (continuous WAL archiving iyenera)', 'Backups zichitike kamodzi pamwezi'],
      correctIndex: 1,
      explanation: 'RPO (Recovery Point Objective) defines the maximum tolerable time window of lost transactions during a disaster.'
    }
  ],
  assessment: { title: 'DBA Retention Audit', prompt: 'Fotokozani momwe `DETACH PARTITION CONCURRENTLY` imathandizira.', passingCriteria: ['Detaches old partition safely without locking active traffic before archiving/dropping'] },
  furtherReading: ['PostgreSQL Table Partitioning & PITR Docs'],
  references: [{ label: 'PostgreSQL Table Partitioning Docs', url: 'https://www.postgresql.org/docs/current/ddl-partitioning.html', type: 'Official Documentation' }]
})

export const DBSEC_AUDIT_LOGS_TOKENIZATION_BACKUP = L({
  slug: 'db-sec-audit-trails-encrypted-backups-exfiltration',
  title: 'Database Security Governance: Immutable Audit Trails, Encrypted Backups & Exfiltration Limits',
  titleEn: 'Database Security Governance: Immutable Audit Trails, Encrypted Backups & Exfiltration Limits',
  level: 'Professional',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction:
    'Kodi mudzadziwa bwanji ngati munthu wasintha `salary` kapena `admin_role` mu database? Komanso, ngati wina aba backup file `.sql.gz`, kodi atha kuwerenga ma ID ndi mafoni a anthu onse? Phunzirani kupanga **Append-Only Audit Triggers** (revoke `UPDATE`/`DELETE` pa audit log!), **Encrypted Backups**, ndi **Row-Count Query Anomaly Alerts**.',
  introEn:
    'Harden databases against insider threats and backup theft: build tamper-resistant append-only audit logs (`INSERT` only, zero `UPDATE`/`DELETE` privileges), mandate separate-key backup encryption before uploading to cloud buckets, and detect bulk exfiltration spikes.',
  objectives: [
    'Kumvetsa chifukwa chake `app_rw` ayenera kukhala ndi `INSERT` yokha (osati `DELETE`/`UPDATE`) pa `security_audit_logs`.',
    'Kuteteza backups ndi client-side encryption isanafike ku S3/Cloud Storage.'
  ],
  objectivesEn: [
    'Enforce append-only audit permissions (`GRANT INSERT ON audit_logs`) so attackers cannot erase tracks.',
    'Require encrypted backups with KMS/key separation and egress row alerts.'
  ],
  prerequisites: ['Database RBAC, TLS & Row-Level Security'],
  explanationSections: [
    {
      heading: 'Append-Only Audit Trails & Encrypted Backup Keys',
      headingEn: 'Tamper-Resistant Audit Logs & Backup Key Separation',
      body: 'Ngati attacker alowa mu `app_rw` role ndikusintha bank balance, ayenera kulephera kufufuta umboni mkati mwa `audit_logs`! Patsani `app_rw` chilolezo cha **`INSERT` okha** (palibe `UPDATE`, palibe `DELETE`, palibe `TRUNCATE`) pa `audit_logs`. Ndipo nthawi zonse bisani backups ndi encryption key yosungidwa mu KMS yosiyana ndi bucket ya backups!',
      bodyEn:
        'Grant runtime database users strictly `INSERT` (never `UPDATE`, `DELETE`, or `TRUNCATE`) on security audit tables so compromised app credentials cannot erase history. Encrypt backups prior to offsite upload using keys managed outside the backup bucket.'
    }
  ],
  terminology: [
    { term: 'Append-Only Audit Log', english: 'Immutable Change History', chichewa: 'Tebulo la mbiri yomwe imalandira zolemba zatsopano zokha popanda kufufutidwa kapena kusinthidwa.' }
  ],
  syntaxNotes: 'REVOKE ALL ON audit_logs FROM PUBLIC; GRANT INSERT, SELECT ON audit_logs TO app_rw;',
  syntaxNotesEn: 'Alert security teams automatically whenever a non-batch role reads >10,000 PII rows in one query.',
  codeExample: `const ROLE_PERMISSIONS = {
  app_rw: new Set(["SELECT", "INSERT"]), // Zero UPDATE/DELETE on audit_logs!
  sec_auditor: new Set(["SELECT"])
};

function attemptAuditAction(role, sqlOp) {
  const allowed = ROLE_PERMISSIONS[role] && ROLE_PERMISSIONS[role].has(sqlOp);
  return allowed
    ? { status: "ALLOWED", role, sqlOp }
    : { status: "BLOCKED (42501 permission denied)", role, sqlOp };
}

console.log("App log write :", attemptAuditAction("app_rw", "INSERT"));
console.log("Coverup attempt:", attemptAuditAction("app_rw", "DELETE"));`,
  lineByLine: [
    { line: 'app_rw: new Set(["SELECT", "INSERT"])', meaning: 'Ikuletsa attacker wogwiritsa ntchito app credentials kufufuta umboni wa audit.', meaningEn: 'Blocks UPDATE/DELETE tampering on audit logs even if app credentials leak.' }
  ],
  expectedOutput: 'App log write : ALLOWED | Coverup attempt: BLOCKED (42501 permission denied)',
  practicalDemo: {
    scenarioTitle: 'Bulk PII Exfiltration Guard',
    scenarioTitleEn: 'Flagging Abnormal Bulk PII Queries',
    steps: ['Onani alert pamene interactive API role itenga 50,000 rows m’malo mwa 50.'],
    stepsEn: ['Detect anomalous high-row-count SELECT scans on sensitive PII tables.'],
    code: `const checkScan = (role, rowsReturned) => role === "api_user" && rowsReturned > 500 ? "ALERT: Potential PII Exfiltration (" + rowsReturned + " rows)" : "OK";\nconsole.log(checkScan("api_user", 25), "|", checkScan("api_user", 45000));`
  },
  commonMistakes: ['Kusunga `.sql` database dumps zosabisidwa (unencrypted) pa server imodzi kapena public S3 bucket!'],
  commonMistakesEn: ['Leaving unencrypted `.sql` backup dumps on web servers or misconfigured cloud buckets.'],
  troubleshooting: [
    { symptom: 'Backup bucket breach exposed customer emails and phone numbers', cause: 'Database dump was uploaded unencrypted (`pg_dump > backup.sql`).', fix: 'Stream backups through AEAD/age/KMS encryption before leaving the database host and block public ACLs.' }
  ],
  exercises: [
    { prompt: 'Yesani `attemptAuditAction("sec_auditor", "INSERT")`.', solution: `console.log(attemptAuditAction("sec_auditor", "INSERT"));` }
  ],
  quiz: [
    {
      question: 'Ndi zilolezo ziti zomwe runtime app role (`app_rw`) iyenera kukhala nazo pa `security_audit_logs`?',
      options: ['DELETE ndi TRUNCATE', 'INSERT (ndi SELECT ngati kuli kofunikira) — ZIRO UPDATE kapena DELETE', 'SUPERUSER'],
      correctIndex: 1,
      explanation: 'Revoking UPDATE/DELETE/TRUNCATE preserves audit trail integrity even if application servers are breached.'
    }
  ],
  assessment: { title: 'DB Governance Audit', prompt: 'Fotokozani lamulo la Encryption Key Separation pa backups.', passingCriteria: ['Store backup decryption keys separately in KMS, never alongside the backup archive'] },
  furtherReading: ['OWASP Database Security Cheat Sheet'],
  references: [{ label: 'OWASP SQL Injection & DB Hardening', url: 'https://cheatsheetseries.owasp.org/', type: 'Technical Reference' }]
})
