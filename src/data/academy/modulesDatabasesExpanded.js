import { createLesson } from './curriculumSchema.js'
import {
  DB_THREE_VALUED_NULL_CONSTRAINTS,
  DB_VIEWS_INDEXES_READ_SCALE,
  SQL_LEFT_JOIN_FILTER_PATTERNS,
  SQL_AGGREGATION_ROLLUPS_DDL,
  MYSQL_CHARSETS_DATES_STRINGS,
  MYSQL_SLOW_LOG_EXPLAIN_LIMITS,
  PG_UPSERT_RETURNING_ARRAYS,
  PG_TRANSACTIONS_LISTEN_LOCKING,
  SQLITE_SYNC_QUEUE_OFFLINE_PATTERNS,
  SQLITE_WAL_CHECKPOINT_VACUUM,
  DBD_POLYMORPHIC_VS_ARC_MODELING,
  NORM_DECOMPOSITION_WORKED_EXAMPLE,
  DBA_PARTITIONING_RETENTION_ARCHIVING,
  DBSEC_AUDIT_LOGS_TOKENIZATION_BACKUP
} from './refDatabasesLessons.js'

const L = createLesson

// ==================== 1. DATABASE FUNDAMENTALS ====================
const DB_RELATIONAL_SQL_NOSQL = L({
  slug: 'db-relational-models-nosql-cap-tradeoffs',
  title: 'Data Modeling: Relational Algebra, Indexing Tradeoffs & SQL vs NoSQL (CAP Theorem)',
  titleEn: 'Data Modeling: Relational Algebra, Indexing Tradeoffs & SQL vs NoSQL (CAP Theorem)',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kusankha database yoyenera ntchito yanu: Relational SQL (ACID, Foreign Keys, JOINs), Document NoSQL (MongoDB), Key-Value (Redis), Time-Series, komanso CAP Theorem ndi Read vs Write Index tradeoffs.',
  introEn: 'Master data architecture tradeoffs cleanly: Relational SQL (ACID & strict schemas) vs Document/Key-Value/Time-Series stores, B+Tree index write amplification, and CAP/PACELC consistency decisions.',
  objectives: ['Kusankha SQL vs Document vs Redis malinga ndi workload.', 'Kumvetsa chifukwa chomwe indexes zochuluka zimachedwetsa `INSERT`/`UPDATE`.'],
  objectivesEn: ['Select relational vs NoSQL engines based on consistency and access patterns.', 'Explain read speedup vs write overhead of B+Tree indexes.'],
  prerequisites: ['Database Tables, Keys & ACID'],
  explanationSections: [{ heading: 'Indexes Accelerate Reads While Costing Writes', headingEn: 'B+Tree Index Overhead & Polyglot Storage', body: 'Index pa column imasintha kufufuza kwa rows 1,000,000 kuchokera ku Full Table Scan (`O(n)`) kukhala B+Tree lookup (`O(log n)`). Koma table ikakhala ndi ma indexes 10, `INSERT` iliyonse ikuyenera kusintha ma B+Tree onse 10! Ikani indexes pa Foreign Keys ndi columns za `WHERE`/`ORDER BY` zokha.', bodyEn: 'Adding a B+Tree index cuts selective lookups from O(n) scans to O(log n) tree hops, at the cost of updating every index structure on each INSERT/UPDATE/DELETE and consuming buffer RAM.' }],
  terminology: [{ term: 'CAP Theorem', english: 'Consistency, Availability, Partition Tolerance', chichewa: 'Lamulo loti network ikaduka (Partition), system iyenera kusankha Consistency (deta yolondola) kapena Availability.' }],
  syntaxNotes: 'OLTP Ledger (Bank/Fees) -> PostgreSQL (CP/ACID) | Session Cache -> Redis',
  syntaxNotesEn: 'Prefer PostgreSQL relational ACID defaults unless extreme unstructured ingestion or sub-ms caching demands specialized storage.',
  codeExample: `// Comparing Full Table Scan O(n) vs Indexed B+Tree Seek O(log2 n)
const rowCounts = [1000, 100000, 10000000];
for (const rows of rowCounts) {
  const btreeHops = Math.ceil(Math.log2(rows));
  console.log("Rows:", rows, "| Full Scan Ops:", rows, "| B+Tree Hops:", btreeHops);
}`,
  lineByLine: [{ line: 'Math.ceil(Math.log2(rows))', meaning: 'Ikufotokoza kuchuluka kwa steps za B-Tree poyerekeza ndi kufufuza mzere uliwonse.', meaningEn: 'Computes logarithmic tree hops compared to linear full-table reads.' }],
  expectedOutput: 'Rows: 1000 | Full Scan Ops: 1000 | B+Tree Hops: 10\nRows: 100000 | Full Scan Ops: 100000 | B+Tree Hops: 17\nRows: 10000000 | Full Scan Ops: 10000000 | B+Tree Hops: 24',
  practicalDemo: { scenarioTitle: 'Database Workload Selector', scenarioTitleEn: 'Choosing Storage Engine by Workload', steps: ['Onani database yoyenera pa ntchito zitatu ku Malawi.'], stepsEn: ['Inspect workload-to-engine architecture table.'], code: `console.log([\n  { workload: "Airtel Money / School Fees Ledger", bestDb: "PostgreSQL (ACID)" },\n  { workload: "Session Tokens / Rate Limit", bestDb: "Redis (In-Memory KV)" },\n  { workload: "Offline Android Field Clinic", bestDb: "SQLite (WAL Mode)" }\n]);` },
  commonMistakes: ['Kusankha MongoDB (NoSQL) pa financial/inventory database yofuna strict JOINs ndi multi-row ACID transactions chifukwa chongotsatira hype!'],
  commonMistakesEn: ['Choosing schema-less NoSQL for highly relational financial ledgers requiring strict referential integrity.'],
  troubleshooting: [{ symptom: 'Bulk CSV import takes 10x longer than expected', cause: '7 secondary indexes updating synchronously on every single inserted row.', fix: 'Batch inserts in single transactions (`COPY`/multi-row `INSERT`) or build secondary indexes after bulk ingestion.' }],
  exercises: [{ prompt: 'Onjezerani `100000000` (100M rows) ku `rowCounts` mu code pamwambapa.', solution: `const rowCounts = [1000, 100000, 10000000, 100000000];` }],
  quiz: [{ question: 'Chifukwa chiyani sitiyenera kuika Index pa column ILIYONSE ya tebulo?', options: ['SQL siilola kuposa 2 indexes', 'Index iliyonse imachedwetsa INSERT/UPDATE/DELETE ndi kugwiritsa ntchito disk/RAM', 'Zimasintha primary keys'], correctIndex: 1, explanation: 'Every extra index increases write amplification and consumes buffer cache.' }],
  assessment: { title: 'Storage Selection Audit', prompt: 'Fotokozani kusiyana kwa OLTP ndi OLAP.', passingCriteria: ['High-concurrency small row transactions vs analytical aggregations across huge columns'] },
  furtherReading: ['Designing Data-Intensive Applications (DDIA) Ch. 3 & 7'],
  references: [{ label: 'PostgreSQL Documentation: Indexes', url: 'https://www.postgresql.org/docs/current/indexes.html', type: 'Technical Reference' }]
})

// ==================== 2. SQL EXTRA LESSONS ====================
const SQL_CRUD_DDL_CONSTRAINTS = L({
  slug: 'sql-ddl-dml-insert-update-delete-constraints',
  title: 'SQL Mastery: `CREATE TABLE`, Constraints (`PRIMARY`, `FOREIGN`, `CHECK`), `INSERT`, `UPDATE` & `DELETE`',
  titleEn: 'SQL Mastery: `CREATE TABLE`, Constraints (`PRIMARY`, `FOREIGN`, `CHECK`), `INSERT`, `UPDATE` & `DELETE`',
  level: 'Beginner',
  duration: '28 min',
  sandboxType: 'sql',
  introduction: 'Phunzirani kulamula deta mu SQL kudzera mu DDL (`CREATE TABLE`) ndi DML (`INSERT INTO`, `UPDATE ... SET ... WHERE`, `DELETE FROM ... WHERE`) pamodzi ndi constraints zoteteza database (`NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY`).',
  introEn: 'Master SQL DDL & DML cleanly: designing tables with constraints (`PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `NOT NULL`, `CHECK`), safely running `INSERT INTO`, guarded `UPDATE`/`DELETE` with `WHERE`, and verifying data immediately.',
  objectives: ['Kupanga tebulo latsopano ndi `CREATE TABLE` ndi kuikamo rows ndi `INSERT INTO`.', 'Kupewa kuwononga table yonse nthawi zonse poyika `WHERE` mu `UPDATE` ndi `DELETE`.'],
  objectivesEn: ['Create normalized tables with constraints and populate rows via SQL.', 'Always anchor `UPDATE` and `DELETE` mutations with precise `WHERE` clauses.'],
  prerequisites: ['SQL SELECT & WHERE'],
  explanationSections: [{ heading: 'Safety First: Never Run `UPDATE` or `DELETE` Without `WHERE`!', headingEn: 'Safe DML Mutations & Database Constraints', body: 'Lamulo lofunika kwambiri la SQL: musanatchule `UPDATE` kapena `DELETE`, lembani `SELECT * FROM ... WHERE ...` kaye kuti muwone ndendende mizere yomwe mukukhudza! Ikani `WHERE` nthawi zonse musanachite `DELETE`.', bodyEn: 'Before running `UPDATE` or `DELETE`, preview affected rows with `SELECT * FROM tbl WHERE condition`. Constraints (`NOT NULL`, `CHECK (amount > 0)`, `FOREIGN KEY`) enforce validity directly at the storage layer regardless of which client connects.' }],
  terminology: [{ term: 'DDL vs DML', english: 'Schema vs Data Commands', chichewa: 'DDL (`CREATE`, `ALTER`) imasintha mapangidwe a tebulo; DML (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) imagwira pa deta.' }],
  syntaxNotes: 'INSERT INTO tbl (col1, col2) VALUES (v1, v2); | UPDATE tbl SET col1 = v1 WHERE id = 1;',
  syntaxNotesEn: 'Wrap multi-statement write workflows inside `BEGIN; ... COMMIT;` transactions in production SQL.',
  codeExample: `CREATE TABLE zipatala (id INT PRIMARY KEY, dzina TEXT, boma TEXT, mabedi INT);
INSERT INTO zipatala (id, dzina, boma, mabedi) VALUES (1, 'Kamuzu Central', 'Lilongwe', 1200), (2, 'Queen Elizabeth', 'Blantyre', 1350), (3, 'Mzuzu Central', 'Mzuzu', 520);
UPDATE zipatala SET mabedi = 1280 WHERE id = 1;
SELECT * FROM zipatala ORDER BY mabedi DESC;`,
  lineByLine: [{ line: 'UPDATE zipatala SET mabedi = 1280 WHERE id = 1;', meaning: 'Ikusintha chipatala cha `id = 1` chokha popanda kukhudza zina.', meaningEn: 'Safely updates only the targeted row matched by primary key `id = 1`.' }],
  expectedOutput: 'Tebulo la zipatala yokhala ndi Kamuzu Central yasinthidwa kukhala 1280 beds.',
  practicalDemo: { scenarioTitle: 'Filtering Student Marks in Pre-Seeded DB', scenarioTitleEn: 'Querying Ranked Students in Lilongwe', steps: ['Yesani query pa table ya `ophunzira`.'], stepsEn: ['Filter and sort pre-seeded `ophunzira` records cleanly.'], code: `SELECT dzina, mzinda, mphambu FROM ophunzira WHERE mphambu >= 80 ORDER BY mphambu DESC;` },
  commonMistakes: ['Kuyiwala `WHERE` pa `DELETE FROM malonda;` — idzafufuta tebulo lonse m’mphindi imodzi!'],
  commonMistakesEn: ['Running `DELETE FROM orders;` or `UPDATE users SET active = false;` missing the `WHERE` filter!'],
  troubleshooting: [{ symptom: 'Accidental mass UPDATE overwrote all customer emails', cause: 'Executed UPDATE without a `WHERE` clause outside a transaction.', fix: 'Always wrap ad-hoc production writes in `BEGIN; ... -- check count -- COMMIT;` (or `ROLLBACK;`).' }],
  exercises: [{ prompt: 'Onjezerani mzere wachinayi wa `Zomba Central` (450 mabedi) ndi kusankha zipatala zoposa 500 mabedi.', solution: `INSERT INTO zipatala (id, dzina, boma, mabedi) VALUES (4, 'Zomba Central', 'Zomba', 450);\nSELECT * FROM zipatala WHERE mabedi > 500;` }],
  quiz: [{ question: 'Chomwe chiyenera kuyang’aniridwa musanathamangitse `DELETE FROM` pa database yeniyeni ndi chiyani?', options: ['Chotsani primary key', 'Tsimikizirani `WHERE` clause ndi `SELECT` kaye ndipo gwiritsani ntchito transaction', 'Sinthani dzina la table'], correctIndex: 1, explanation: 'Verifying matching rows with `SELECT` inside an explicit transaction prevents catastrophic data loss.' }],
  assessment: { title: 'SQL DML Safety Check', prompt: 'Fotokozani kusiyana kwa `DELETE FROM tbl` ndi `TRUNCATE TABLE tbl`.', passingCriteria: ['Row-by-row logged reversible DML vs instant page deallocation'] },
  furtherReading: ['W3Schools SQL Insert, Update & Delete'],
  references: [{ label: 'PostgreSQL DML Guide', url: 'https://www.postgresql.org/docs/current/dml.html', type: 'Technical Reference' }]
})

const SQL_SUBQUERIES_VIEWS_INDEXES = L({
  slug: 'sql-subqueries-case-views-indexes',
  title: 'SQL `CASE WHEN`, `LIKE`/`IN`, `GROUP BY`, Joins on Multi-Tables & Views',
  titleEn: 'SQL `CASE WHEN`, `LIKE`/`IN`, `GROUP BY`, Joins on Multi-Tables & Views',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'sql',
  introduction: 'Phunzirani SQL yofufuza mwaluso: `LIKE` pattern matching (`%ll%`), `IN (...)` sets, `INNER JOIN` ndi `LEFT JOIN` pakati pa matebulo awiri (`ophunzira` ndi `malonda`), ndi `GROUP BY` summaries.',
  introEn: 'Master multi-table SQL reporting: `LIKE` wildcards, `IN` set filters, `INNER JOIN` vs `LEFT JOIN` (catching unmatched students/records), `GROUP BY` revenue rollups, and `ORDER BY` + `LIMIT` rankings.',
  objectives: ['Kuphatikiza `ophunzira` ndi `malonda` pogwiritsa ntchito `LEFT JOIN`.', 'Kufufuza ndi `LIKE`, `IN`, ndi `GROUP BY`.'],
  objectivesEn: ['Join related tables accurately using `INNER` and `LEFT JOIN`.', 'Combine `WHERE`, `GROUP BY`, aggregates, and `ORDER BY` filters cleanly.'],
  prerequisites: ['SQL SELECT, Joins & Aggregations'],
  explanationSections: [{ heading: 'INNER JOIN vs LEFT JOIN', headingEn: 'Relational Joins & Multi-Condition Filters', body: '`INNER JOIN` imatulutsa mizere yokhayo yomwe ili ndi match m’matebulo onse awiri (monga ophunzira omwe anagula katundu). `LEFT JOIN` imasunga ophunzira ONSE kuchokera ku left table ngakhale sanagule chilichonse (`NULL` ku right columns).', bodyEn: '`INNER JOIN` keeps only matched pairs across both tables; `LEFT JOIN` preserves every left-table row even when zero child rows match in the right table.' }],
  terminology: [{ term: 'LEFT JOIN', english: 'Left Outer Join', chichewa: 'Join yomwe imasunga mizere yonse ya tebulo lakumanzere ngakhale ilibe match ku tebulo lina.' }],
  syntaxNotes: 'SELECT a.dzina, b.chinthu FROM ophunzira a LEFT JOIN malonda b ON a.id = b.ophunzira_id;',
  syntaxNotesEn: 'Check `WHERE` filters on right-table columns after a `LEFT JOIN`—filtering right columns directly turns it back into an `INNER JOIN`!',
  codeExample: `SELECT o.dzina, o.mzinda, m.chinthu, m.mtengo_mwk
FROM ophunzira o
LEFT JOIN malonda m ON o.id = m.ophunzira_id
ORDER BY m.mtengo_mwk DESC;`,
  lineByLine: [{ line: 'LEFT JOIN malonda m ON o.id = m.ophunzira_id', meaning: 'Ikulumikiza ophunzira onse ndi zomwe anagula mu shopu.', meaningEn: 'Attaches shop purchases to each student while preserving students with zero purchases.' }],
  expectedOutput: 'Chisomo, Tiwonge, Mphatso, Tadala with purchases + Kondwani & Dalitso with null purchase columns.',
  practicalDemo: { scenarioTitle: 'Agricultural Harvest Aggregations by Crop', scenarioTitleEn: 'Aggregating Harvest Yield with WHERE + LIKE', steps: ['Fufuzani mbewu za `zaulimi` m’maboma a Mchinji kapena Kasungu.'], stepsEn: ['Filter `zaulimi` districts cleanly with `IN` and sorting.'], code: `SELECT mbeu, boma, matumba_50kg FROM zaulimi WHERE boma IN ('Kasungu', 'Mchinji', 'Lilongwe') ORDER BY matumba_50kg DESC;` },
  commonMistakes: ['Kuyika `WHERE b.mtengo_mwk > 1000` pambuyo pa `LEFT JOIN` mukafuna kusunga ophunzira omwe sanagule (yikani mkati mwa `ON` kapena musasankhe right column mu `WHERE`!).'],
  commonMistakesEn: ['Putting right-table predicates into `WHERE` on a `LEFT JOIN`, silently discarding NULL-padded rows!'],
  troubleshooting: [{ symptom: 'LEFT JOIN returns same count as INNER JOIN', cause: '`WHERE` clause checked `right_table.col = ...` discarding NULL rows.', fix: 'Move right-table conditions into the `JOIN ... ON` clause or allow `OR col IS NULL`.' }],
  exercises: [{ prompt: 'Pezani ophunzira a ku `Lilongwe` kapena `Blantyre` omwe ali ndi `mphambu >= 85`.', solution: `SELECT dzina, mzinda, mphambu FROM ophunzira WHERE mzinda IN ('Lilongwe', 'Blantyre') AND mphambu >= 85;` }],
  quiz: [{ question: 'Ngati mukufuna kuwona makasitomala ONSE kuphatikiza omwe sanagulenso kalikonse mwezi uno, mungagwiritse ntchito join iti?', options: ['INNER JOIN', 'LEFT JOIN (customers LEFT JOIN orders)', 'CROSS JOIN'], correctIndex: 1, explanation: '`LEFT JOIN` retains all rows from the left table (`customers`) regardless of missing orders.' }],
  assessment: { title: 'Multi-Table SQL Audit', prompt: 'Fotokozani kusiyana pakati pa `WHERE` ndi `HAVING`.', passingCriteria: ['WHERE filters raw rows pre-grouping; HAVING filters aggregated groups post-GROUP BY'] },
  furtherReading: ['PostgreSQL SELECT & Joins Documentation'],
  references: [{ label: 'W3Schools SQL Joins', url: 'https://www.w3schools.com/sql/sql_join.asp', type: 'Educational Reference' }]
})

// ==================== 3. MYSQL EXTRA LESSONS ====================
const MYSQL_QUERIES_TYPES = L({
  slug: 'mysql-datatypes-charset-queries-joins',
  title: 'MySQL Core: `utf8mb4` Charset, Numeric/Date Types, Auto-Increment & Query Tuning',
  titleEn: 'MySQL Core: `utf8mb4` Charset, Numeric/Date Types, Auto-Increment & Query Tuning',
  level: 'Beginner',
  duration: '26 min',
  sandboxType: 'sql',
  introduction: 'Phunzirani zomwe MySQL imagwira bwino kwambiri: kusankha `utf8mb4` (osati `utf8` yodula emojis!), `BIGINT UNSIGNED AUTO_INCREMENT`, `DECIMAL(12,2)` pa ndalama za MWK (osati `FLOAT`!), ndi `SELECT`/`JOIN` pa MySQL tables.',
  introEn: 'Master MySQL engine essentials: always choose `utf8mb4_unicode_ci` over broken 3-byte `utf8mb3`, use exact `DECIMAL(12,2)` for currency rather than `FLOAT`/`DOUBLE`, understand `AUTO_INCREMENT`, and run fast filtered SQL queries.',
  objectives: ['Kusankha `DECIMAL` pa ndalama m’malo mwa `FLOAT`.', 'Kuyika `utf8mb4` kupewa character truncation bugs.'],
  objectivesEn: ['Pick exact MySQL data types (`DECIMAL`, `BIGINT UNSIGNED`, `DATETIME(6)`, `utf8mb4`).', 'Query and aggregate grouped records efficiently.'],
  prerequisites: ['SQL Basics'],
  explanationSections: [{ heading: 'MySQL Traps: `utf8` vs `utf8mb4` & `FLOAT` Currency Bugs', headingEn: 'Choosing `utf8mb4` and Exact `DECIMAL` Types in MySQL', body: 'Mu MySQL yakale, `utf8` ndi 3-byte yokha ndipo imaphwanyika pa ma emojis kapena zilembo zapadera — nthawi zonse ikani `CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci`. Ndipo musasunge ndalama za MWK mu `FLOAT` chifukwa `0.1 + 0.2 = 0.30000000004`! Gwiritsani ntchito `DECIMAL(12,2)` kapena `INT` tambala.', bodyEn: 'MySQL legacy `utf8` drops 4-byte UTF-8 characters—always declare `utf8mb4`. Never use `FLOAT`/`DOUBLE` for financial accounting; store exact decimals via `DECIMAL(14,2)` or integer minor units.' }],
  terminology: [{ term: 'utf8mb4', english: 'Full 4-Byte UTF-8 MySQL Charset', chichewa: 'Charset ya MySQL yomwe imathandiza zilembo zonse za Unicode ndi ma emojis popanda error.' }],
  syntaxNotes: 'CREATE TABLE receipts (id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, total DECIMAL(12,2)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
  syntaxNotesEn: 'Always turn on `STRICT_TRANS_TABLES` SQL mode in MySQL so invalid dates or overflows fail loudly instead of silently truncating.',
  codeExample: `SELECT mzinda, COUNT(*) AS students, AVG(mphambu) AS avg_score
FROM ophunzira
GROUP BY mzinda
ORDER BY avg_score DESC;`,
  lineByLine: [{ line: 'GROUP BY mzinda', meaning: 'Ikusonkhanitsa ophunzira a mzinda uliwonse kupeza chiwerengero ndi avareji.', meaningEn: 'Groups students per Malawian city and calculates counts and mean scores.' }],
  expectedOutput: 'Grouped city table sorted by highest average student score (Zomba, Blantyre, Lilongwe, Mzuzu).',
  practicalDemo: { scenarioTitle: 'Sales Revenue Summary per Item', scenarioTitleEn: 'Aggregating Shop Transactions', steps: ['Onani `SUM(mtengo_mwk)` pa table ya `malonda`.'], stepsEn: ['Verify numeric aggregation across sales rows cleanly.'], code: `SELECT COUNT(*) AS orders, SUM(mtengo_mwk) AS total_mwk, MAX(mtengo_mwk) AS top_order FROM malonda;` },
  commonMistakes: ['Kugwiritsa ntchito storage engine ya `MyISAM` m’malo mwa `InnoDB` — `MyISAM` ilibe transactions (`ROLLBACK`), foreign keys, kapena crash recovery!'],
  commonMistakesEn: ['Running tables on legacy `MyISAM` engine instead of `InnoDB`, losing ACID transactions and row-level locking.'],
  troubleshooting: [{ symptom: 'Incorrect string value error when saving user bio with emoji', cause: 'Column or connection charset is 3-byte `utf8mb3`.', fix: 'Alter table/database to `CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci`.' }],
  exercises: [{ prompt: 'Onani total harvest ya `zaulimi` m’maboma onse pogwiritsa ntchito `SUM(matumba_50kg)`.', solution: `SELECT SUM(matumba_50kg) AS total_bags FROM zaulimi;` }],
  quiz: [{ question: 'Data type iti ya MySQL ili yoyenera kusunga ndalama za makasitomala popanda rounding bugs?', options: ['FLOAT', 'DECIMAL(12,2)', 'VARCHAR(20)'], correctIndex: 1, explanation: '`DECIMAL(12,2)` performs exact base-10 fixed-point arithmetic.' }],
  assessment: { title: 'MySQL Schema Audit', prompt: 'Fotokozani ubwino wa `InnoDB` pa `MyISAM`.', passingCriteria: ['ACID transactions, row-level locking, FK support, and crash recovery'] },
  furtherReading: ['MySQL 8.0 Reference Manual: Data Types & InnoDB'],
  references: [{ label: 'MySQL 8.0 Documentation', url: 'https://dev.mysql.com/doc/refman/8.0/en/innodb-storage-engine.html', type: 'Technical Reference' }]
})

const MYSQL_REPL_TRANSACTIONS = L({
  slug: 'mysql-transactions-deadlocks-read-replicas',
  title: 'MySQL Scale: `REPEATABLE READ` Gap Locks, Deadlocks, Connection Pools & Read Replicas',
  titleEn: 'MySQL Scale: `REPEATABLE READ` Gap Locks, Deadlocks, Connection Pools & Read Replicas',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani momwe MySQL InnoDB imathana ndi ma transactions ochuluka: default isolation (`REPEATABLE READ` ndi Gap Locks), momwe deadlocks amachitikira ndikuwapewa (consistent lock ordering!), ndi kuyendetsa Read Replicas.',
  introEn: 'Master high-concurrency MySQL internals: InnoDB `REPEATABLE READ` & Gap Locking, avoiding classic deadlocks via deterministic row lock ordering (`ORDER BY id`), Read Replicas with replication lag awareness, and ProxySQL/pool sizing.',
  objectives: ['Kumvetsa Gap Locks ndi chifukwa chomwe `WHERE` popanda index imatchinga table yonse.', 'Kupewa deadlocks posintha ma rows m’ndondomeko yokhazikika.'],
  objectivesEn: ['Prevent table-wide InnoDB write locks by indexing locked `WHERE` predicates.', 'Eliminate transaction deadlocks with deterministic lock acquisition order.'],
  prerequisites: ['MySQL Schemas & InnoDB Indexes'],
  explanationSections: [{ heading: 'Preventing Deadlocks & Unindexed Lock Storms', headingEn: 'InnoDB Locking Order & Replication Lag', body: 'Ngati User A akusintha Account 1 kenako Account 2, pamene User B akusintha Account 2 kenako Account 1 — Deadlock (`Error 1213`)! Nthawi zonse tsekani rows mu `ORDER BY id ASC` (1 -> 2). Komanso `SELECT ... FOR UPDATE` pa column yopanda index mu InnoDB imatseka ma rows ONSE mu table!', bodyEn: 'Acquire locks on multiple rows in consistent sorted PK order (`WHERE id IN (a, b) ORDER BY id FOR UPDATE`) to break deadlock cycles. Never run `SELECT ... FOR UPDATE` on an unindexed column or InnoDB will lock every scanned gap in the table.' }],
  terminology: [{ term: 'Deadlock', english: 'Circular Lock Wait', chichewa: 'Pamene ma transactions awiri akuyembekezerana kuti atulutse lock, mpaka database itachotsa imodzi.' }],
  syntaxNotes: 'START TRANSACTION; SELECT * FROM accounts WHERE id IN (1, 2) ORDER BY id FOR UPDATE; ... COMMIT;',
  syntaxNotesEn: 'Always route read-after-write flows (like immediately viewing an updated profile) to the Primary DB rather than lagging Read Replicas.',
  codeExample: `// Consistent lock ordering prevents A->B vs B->A deadlock
function planSafeTransferLocks(fromId, toId) {
  const orderedLocks = [fromId, toId].sort((a, b) => a - b);
  return { firstLock: orderedLocks[0], secondLock: orderedLocks[1], deadlockRisk: "Eliminated" };
}

console.log("Transfer 5 -> 2:", planSafeTransferLocks(5, 2));
console.log("Transfer 2 -> 5:", planSafeTransferLocks(2, 5));`,
  lineByLine: [{ line: '[fromId, toId].sort((a, b) => a - b)', meaning: 'Zimatengera nthawi zonse lock 2 kaye kenako 5, palibe cyclic wait.', meaningEn: 'Guarantees identical lock acquisition order regardless of transfer direction.' }],
  expectedOutput: 'Transfer 5 -> 2: {"firstLock":2,"secondLock":5,"deadlockRisk":"Eliminated"}\nTransfer 2 -> 5: {"firstLock":2,"secondLock":5,"deadlockRisk":"Eliminated"}',
  practicalDemo: { scenarioTitle: 'Replication Lag Read-Your-Own-Write Hazard', scenarioTitleEn: 'Handling Read-Replica Lag Safely', steps: ['Onani chifukwa chomwe user post ikabwera kuchokera ku Primary pomwe analytics zimapita ku Replica.'], stepsEn: ['Trace primary vs replica routing rules cleanly.'], code: `const routing = { postComment: "PRIMARY (ACID Write)", confirmImmediateRead: "PRIMARY (Avoid Stale Lag)", monthlyDashboard: "READ_REPLICA (Tolerates 100ms lag)" };\nconsole.log(routing);` },
  commonMistakes: ['Kuitanitsa external HTTP API (e.g. Airtel Money webhook) MKATI mwa `START TRANSACTION ... FOR UPDATE` — lock idzagwira database kwa masekondi athunthu!'],
  commonMistakesEn: ['Holding an open SQL `BEGIN ... FOR UPDATE` transaction while awaiting a slow external HTTP API call!'],
  troubleshooting: [{ symptom: 'ERROR 1213 (40001): Deadlock found when trying to get lock', cause: 'Two concurrent transactions locked rows in opposite order.', fix: 'Sort row IDs before locking and add retry-with-backoff logic in application code.' }],
  exercises: [{ prompt: 'Yesani `planSafeTransferLocks(99, 14)`.', solution: `console.log(planSafeTransferLocks(99, 14));` }],
  quiz: [{ question: 'Chifukwa chiyani sitiyenera kuitanitsa external HTTP APIs mkati mwa SQL database transaction?', options: ['SQL siilola JSON', 'Imaonjezera nthawi ya database locks ndi kuononga connection pool', 'HTTP 404 imaphwanya SQL'], correctIndex: 1, explanation: 'External network waits pin DB locks and exhaust connection pool slots under traffic.' }],
  assessment: { title: 'MySQL Concurrency Audit', prompt: 'Fotokozani momwe timapewera Deadlocks pa bank transfer.', passingCriteria: ['Lock rows in ascending primary-key order and keep transactions sub-10ms'] },
  furtherReading: ['High Performance MySQL Ch. 7 & 9'],
  references: [{ label: 'MySQL InnoDB Deadlocks', url: 'https://dev.mysql.com/doc/refman/8.0/en/innodb-deadlocks.html', type: 'Technical Reference' }]
})

// ==================== 4. POSTGRESQL EXTRA LESSONS ====================
const PG_JSONB_GIN_CTES = L({
  slug: 'pg-jsonb-gin-ctes-window-analytics',
  title: 'PostgreSQL Power: `JSONB` + `GIN` Indexes, Partial Indexes, CTEs & Window Functions',
  titleEn: 'PostgreSQL Power: `JSONB` + `GIN` Indexes, Partial Indexes, CTEs & Window Functions',
  level: 'Intermediate',
  duration: '30 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani zomwe zimapangitsa PostgreSQL kukhala database yamphamvu kwambiri padziko lonse: `JSONB` + `GIN` indexes pa semi-structured data, Partial Indexes (`WHERE deleted_at IS NULL`), CTEs (`WITH`), ndi Window Functions (`RANK()`, `SUM() OVER`).',
  introEn: 'Unlock PostgreSQL superpowers: binary `JSONB` paired with inverted `GIN` indexes, space-saving Partial Indexes (`WHERE status = \'active\'`), readable `WITH` CTEs, and analytical Window Functions (`ROW_NUMBER()`, `RANK()`, running totals).',
  objectives: ['Kusankha `JSONB` m’malo mwa `JSON` mu PostgreSQL.', 'Kugwiritsa ntchito Partial Indexes kuchepetsa kukula kwa index ndi 90%.'],
  objectivesEn: ['Index semi-structured attributes cleanly using `JSONB` and `GIN`.', 'Slash index RAM usage with targeted Partial Indexes (`WHERE ...`).'],
  prerequisites: ['PostgreSQL Indexing Basics'],
  explanationSections: [{ heading: '`JSONB` + `GIN` & Partial Indexes', headingEn: 'PostgreSQL Partial Indexes & Window Ranking', body: 'Ngati muli ndi ma orders 10 million koma `1%` yokha ndi `status = "pending"`, musaike B-Tree pa tebulo lonse! Lembani `CREATE INDEX idx_pending ON orders(created_at) WHERE status = \'pending\';` — index imakhala yaying’ono 100x ndi yothamanga kwambiri! Ndipo `JSONB` imasunga parsed binary JSON yomwe ingafufuzidwe ndi `GIN` mu milliseconds.', bodyEn: 'PostgreSQL Partial Indexes only index rows matching a predicate (`WHERE deleted_at IS NULL` or `WHERE status = \'pending\'`), keeping hot indexes tiny inside RAM. Store flexible metadata in binary `JSONB` (not text `JSON`) so `GIN` indexes accelerate `@>` containment queries.' }],
  terminology: [{ term: 'Partial Index', english: 'Filtered B-Tree Index', chichewa: 'Index yomwe imasunga rows zokhazo zokwaniritsa lamulo la `WHERE`, kuchepetsa RAM ndi kukula pa disk.' }],
  syntaxNotes: 'CREATE INDEX idx_meta ON events USING GIN (metadata); | CREATE INDEX ... WHERE status = \'pending\';',
  syntaxNotesEn: 'Use `GENERATED ALWAYS AS IDENTITY` instead of legacy `SERIAL` on new PostgreSQL tables.',
  codeExample: `// Simulating PostgreSQL Window Functions (RANK & Running Sum)
const sales = [
  { rep: "Chisomo", city: "Lilongwe", mwk: 120000 },
  { rep: "Tiwonge", city: "Lilongwe", mwk: 95000 },
  { rep: "Kondwani", city: "Blantyre", mwk: 140000 }
];
const sorted = [...sales].sort((a, b) => b.mwk - a.mwk);
let running = 0;
const windowed = sorted.map((row, idx) => {
  running += row.mwk;
  return { rank: idx + 1, ...row, runningTotalMwk: running };
});
console.log("PG Window Result:", windowed);`,
  lineByLine: [{ line: 'rank: idx + 1, runningTotalMwk: running', meaning: 'Ikufanizira `ROW_NUMBER() OVER (ORDER BY mwk DESC)` ndi `SUM(mwk) OVER (...)`.', meaningEn: 'Mirrors SQL Window Functions preserving row granularity alongside aggregate ranks.' }],
  expectedOutput: 'Ordered rows with rank 1..3 and cumulative runningTotalMwk.',
  practicalDemo: { scenarioTitle: 'Partial Index Memory Savings', scenarioTitleEn: 'Calculating Partial vs Full Index Size', steps: ['Onani momwe Partial Index imasungira 98% RAM.'], stepsEn: ['Compare full-table index size against active-only partial index.'], code: `const totalRows = 1000000;\nconst pendingRows = 15000;\nconsole.log("Index size reduction:", Math.round((1 - pendingRows / totalRows) * 100) + "% smaller index");` },
  commonMistakes: ['Kusunga `JSON` (text column) m’malo mwa `JSONB` — `JSON` imabweza text parsing pa query iliyonse ndipo siilola GIN indexes!'],
  commonMistakesEn: ['Declaring columns as `JSON` instead of `JSONB`, losing binary indexing and GIN containment speed.'],
  troubleshooting: [{ symptom: 'Query skips Partial Index and performs Sequential Scan', cause: 'The query `WHERE` condition did not exactly match the index predicate.', fix: 'Ensure query includes the exact predicate (`WHERE deleted_at IS NULL`).' }],
  exercises: [{ prompt: 'Wonjezerani mzere wa `{ rep: "Mphatso", city: "Mzuzu", mwk: 110000 }` mu `sales`.', solution: `sales.push({ rep: "Mphatso", city: "Mzuzu", mwk: 110000 });` }],
  quiz: [{ question: 'Index iti ya PostgreSQL iyenera kugwiritsidwa ntchito pa `JSONB` containment queries (`metadata @> \'{"role":"admin"}\'`)?', options: ['HASH', 'GIN (Generalized Inverted Index)', 'BRIN'], correctIndex: 1, explanation: '`GIN` indexes keys/elements inside `JSONB`, arrays, and full-text `tsvector`.' }],
  assessment: { title: 'PostgreSQL Features Audit', prompt: 'Fotokozani kusiyana kwa `ROW_NUMBER()`, `RANK()`, ndi `DENSE_RANK()`.', passingCriteria: ['Tie handling behavior (unique, gaps, no gaps)'] },
  furtherReading: ['PostgreSQL Partial & GIN Index Docs'],
  references: [{ label: 'PostgreSQL GIN Indexes', url: 'https://www.postgresql.org/docs/current/gin.html', type: 'Technical Reference' }]
})

// ==================== 5. SQLITE EXTRA LESSONS ====================
const SQLITE_FTS_JSON_PRACTICAL = L({
  slug: 'sqlite-sql-queries-fts5-json-mobile-sync',
  title: 'SQLite Practical Queries, `FTS5` Full-Text Search, JSON1 & Local-First Mobile Apps',
  titleEn: 'SQLite Practical Queries, `FTS5` Full-Text Search, JSON1 & Local-First Mobile Apps',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'sql',
  introduction: 'SQLite ndi database yogwiritsidwa ntchito kwambiri padziko lonse (Android, iOS, browsers, desktop apps). Phunzirani queries, `FTS5` instant search, JSON1 functions, ndi kugwiritsa ntchito SQLite pamafoni opanda internet m’midzi ya ku Malawi.',
  introEn: 'SQLite is the world’s most deployed database engine (running inside Android, iOS, Python, and edge servers). Master practical SQLite querying, `FTS5` instant offline search, built-in JSON extraction, and local-first sync queues.',
  objectives: ['Kulemba queries zotsogola mu SQLite tables.', 'Kumvetsa `PRAGMA foreign_keys = ON;` (chifukwa SQLite imazimitsa FKs mwachisawawa!).'],
  objectivesEn: ['Query and filter embedded SQLite tables cleanly.', 'Enable `PRAGMA foreign_keys = ON` and `journal_mode = WAL` on every connection.'],
  prerequisites: ['SQLite Offline-First Basics'],
  explanationSections: [{ heading: 'Critical Gotcha: SQLite `foreign_keys` Defaults to OFF!', headingEn: 'Mandatory SQLite Connection PRAGMAs & FTS5', body: 'Kumbukirani izi: mukatsegula connection yatsopano ya SQLite, `FOREIGN KEY` constraints sizigwira ntchito mpaka mulankhule `PRAGMA foreign_keys = ON;`! Phatikizani ndi `PRAGMA journal_mode = WAL;` ndi `PRAGMA busy_timeout = 5000;` kuti owerenga ndi olemba asamakangane (`SQLITE_BUSY`).', bodyEn: 'Every SQLite connection defaults `foreign_keys` to OFF for legacy compatibility—always run `PRAGMA foreign_keys = ON;` plus `PRAGMA journal_mode = WAL;` and `PRAGMA busy_timeout = 5000;` immediately on open.' }],
  terminology: [{ term: 'FTS5', english: 'SQLite Full-Text Search v5', chichewa: 'Extension yokhazikika mkati mwa SQLite yomwe imafufuza mawu mkati mwa nkhani za 100,000 mu 2ms.' }],
  syntaxNotes: 'PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;',
  syntaxNotesEn: 'Use `STRICT` tables in SQLite 3.37+ (`CREATE TABLE ... STRICT;`) to reject mismatched string-into-INT inserts.',
  codeExample: `CREATE TABLE offline_notes (id INTEGER PRIMARY KEY, mutu TEXT, boma TEXT, synced INT);
INSERT INTO offline_notes (id, mutu, boma, synced) VALUES (1, 'Chichewa Python Lesson', 'Lilongwe', 1), (2, 'Farm Soil Report', 'Kasungu', 0), (3, 'Clinic Stock Count', 'Mangochi', 0);
SELECT id, mutu, boma FROM offline_notes WHERE synced = 0 ORDER BY id ASC;`,
  lineByLine: [{ line: 'WHERE synced = 0', meaning: 'Ikufufuza ma records onse omwe akudikirira internet kuti akwezedwe ku cloud.', meaningEn: 'Selects unsynced local-first records queued for upload once connectivity resumes.' }],
  expectedOutput: 'Unsynced rows #2 (Kasungu) and #3 (Mangochi) ready for background sync.',
  practicalDemo: { scenarioTitle: 'Querying Local Harvest Records', scenarioTitleEn: 'Aggregating Harvest Bags in Local SQLite', steps: ['Onani `zaulimi` rows m’dera la Karonga kapena Lilongwe.'], stepsEn: ['Filter and sort local SQLite agricultural rows cleanly.'], code: `SELECT mbeu, boma, matumba_50kg FROM zaulimi WHERE matumba_50kg >= 80 ORDER BY matumba_50kg DESC;` },
  commonMistakes: ['Kuyiwala `PRAGMA foreign_keys = ON;` ndikuganiza kuti `REFERENCES users(id)` ikukulephera kuika orphaned rows!'],
  commonMistakesEn: ['Assuming SQLite enforces `FOREIGN KEY` constraints automatically without `PRAGMA foreign_keys = ON;` per connection.'],
  troubleshooting: [{ symptom: 'OperationalError: database is locked (SQLITE_BUSY)', cause: 'Concurrent writers without WAL mode or `busy_timeout`.', fix: 'Enable `PRAGMA journal_mode = WAL;` and `PRAGMA busy_timeout = 5000;` + serialize writes.' }],
  exercises: [{ prompt: 'Sinthani `synced = 1` pa record #2 (`Kasungu`) pogwiritsa ntchito `UPDATE`.', solution: `UPDATE offline_notes SET synced = 1 WHERE id = 2;` }],
  quiz: [{ question: 'Chifukwa chiyani tikuyenera kuyika `PRAGMA journal_mode = WAL;` pa SQLite web/mobile app?', options: ['Imasandulitsa SQLite kukhala MySQL', 'Imalola owerenga ambiri kuyenda nthawi imodzi ndi wolemba popanda kutseka database', 'Imachotsa ma tables'], correctIndex: 1, explanation: 'WAL mode separates writes into a `-wal` log so concurrent reads proceed without blocking.' }],
  assessment: { title: 'SQLite Config Audit', prompt: 'Tchulani PRAGMA zitatu zofunika pa SQLite production setup.', passingCriteria: ['journal_mode=WAL, foreign_keys=ON, busy_timeout=5000'] },
  furtherReading: ['SQLite WAL Mode & STRICT Tables'],
  references: [{ label: 'SQLite Official Docs: WAL', url: 'https://www.sqlite.org/wal.html', type: 'Technical Reference' }]
})

// ==================== 6. DATABASE DESIGN EXTRA LESSONS ====================
const DB_DESIGN_MODELING_CONSTRAINTS = L({
  slug: 'db-design-erd-cardinalities-soft-deletes-json',
  title: 'Schema Modeling: 1:1, 1:N, M:N Junction Tables, Soft Deletes & Temporal History',
  titleEn: 'Schema Modeling: 1:1, 1:N, M:N Junction Tables, Soft Deletes & Temporal History',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kujambula database yeniyeni musanalembe SQL: 1:1, 1:N (`students -> enrollments`), Many-to-Many junction tables (`enrollments(student_id, course_id)`), Soft Deletes (`deleted_at`), ndi Temporal History (`valid_from`, `valid_to`).',
  introEn: 'Master production Entity-Relationship modeling: cleanly representing 1:1, 1:N, and M:N junction tables with composite primary keys, temporal validity ranges, and unique-constraint-safe soft deletes.',
  objectives: ['Kupanga Many-to-Many junction table popanda duplicates.', 'Kuthetsa bug ya `UNIQUE(email)` pamene user wafufutidwa ndi `deleted_at`.'],
  objectivesEn: ['Model M:N relationships via dedicated junction tables with payload metadata.', 'Design soft deletes that don’t break `UNIQUE(email)` re-registration constraints.'],
  prerequisites: ['Database Design Basics'],
  explanationSections: [{ heading: 'The Soft-Delete `UNIQUE` Constraint Trap', headingEn: 'Junction Tables & Unique Constraints with Soft Deletes', body: 'Ngati user wafufuta akaunti (`deleted_at = 2026-11-01`), kenako afuna kulembetsanso ndi email yomweyo, `UNIQUE(email)` wamba imakana! Yankho mu PostgreSQL ndi Partial Unique Index: `CREATE UNIQUE INDEX uq_active_email ON users(email) WHERE deleted_at IS NULL;`! Pa Many-to-Many (monga Ophunzira ndi Courses), pangani tebulo la pakati `enrollments(student_id, course_id, enrolled_at)` yokhala ndi `PRIMARY KEY (student_id, course_id)`.', bodyEn: 'A global `UNIQUE(email)` blocks re-registration after soft-deletion (`deleted_at IS NOT NULL`). Replace it with a filtered unique index (`WHERE deleted_at IS NULL`) or archive deleted rows into an audit archive table.' }],
  terminology: [{ term: 'Junction Table', english: 'Associative / Join Table', chichewa: 'Tebulo lapakati lomwe limalumikiza ma tables awiri mu ubale wa Many-to-Many.' }],
  syntaxNotes: 'PRIMARY KEY (student_id, course_id) | UNIQUE INDEX ... WHERE deleted_at IS NULL',
  syntaxNotesEn: 'Always store historical prices inside `order_items(unit_price_mwk)` rather than joining live catalog prices later!',
  codeExample: `// Many-to-Many Junction Table & Historical Price Snapshot Check
const catalog = new Map([["py-pro", { title: "Python Pro", priceMwk: 45000 }]]);
const enrollments = [
  { studentId: "st-1", courseId: "py-pro", lockedPriceMwk: 45000, enrolledAt: "2026-10-01" }
];
// Later catalog price doubles, but historical invoice preserves original lockedPriceMwk!
catalog.set("py-pro", { title: "Python Pro", priceMwk: 65000 });
console.log("Historical Receipt Price:", enrollments[0].lockedPriceMwk, "| Live Catalog:", catalog.get("py-pro").priceMwk);`,
  lineByLine: [{ line: 'lockedPriceMwk: 45000', meaning: 'Ikutsimikizira kuti mtengo wa invoice yakale susintha ngakhale mtengo watsopano wakwera.', meaningEn: 'Snapshots price at purchase time inside the order/enrollment line item.' }],
  expectedOutput: 'Historical Receipt Price: 45000 | Live Catalog: 65000',
  practicalDemo: { scenarioTitle: 'Junction Table Uniqueness Validation', scenarioTitleEn: 'Preventing Duplicate M:N Enrollments', steps: ['Onani momwe composite key `(studentId, courseId)` imalepheretsa double enrollment.'], stepsEn: ['Verify composite primary key uniqueness on junction pairs cleanly.'], code: `const seen = new Set(["u1::python"]);\nconst key = "u1::python";\nconsole.log(seen.has(key) ? "Rejected: Already Enrolled (PK Violation)" : "Enrolled");` },
  commonMistakes: ['Kusunga comma-separated IDs mkati mwa column imodzi monga `course_ids = "1,4,9"` (1NF violation — sipangathe kukhala Foreign Key kapena JOIN!).'],
  commonMistakesEn: ['Storing CSV strings `"1,4,9"` in one column instead of creating a proper M:N junction table.'],
  troubleshooting: [{ symptom: 'Past invoices change totals whenever product catalog prices update', cause: 'Order lines lacked a copied `unit_price_at_purchase` column.', fix: 'Snapshot immutable commercial fields (`unit_price`, `tax_rate`) onto transaction line tables.' }],
  exercises: [{ prompt: 'Onjezerani `studentId: "st-2"` kugula `"py-pro"` pa mtengo watsopano `65000`.', solution: `enrollments.push({ studentId: "st-2", courseId: "py-pro", lockedPriceMwk: 65000 });` }],
  quiz: [{ question: 'Chifukwa chiyani `order_items` iyenera kukhala ndi `unit_price_mwk` yokopera m’malo modzangolumikizana ndi `products.price`?', options: ['Kupanga JOIN kukhala kofewa', 'Kuti mtengo ukasinthidwa m’tsogolo, ma invoice akale asinthe', 'Kuti table ikhale yayikulu'], correctIndex: 1, explanation: 'Historical commercial records must preserve the exact price agreed upon at transaction time.' }],
  assessment: { title: 'Schema Design Review', prompt: 'Fotokozani momwe Many-to-Many (Students <-> Courses) imapangidwira mu SQL.', passingCriteria: ['Creates junction table referencing both PKs with composite unique constraint'] },
  furtherReading: ['PostgreSQL Data Modeling Patterns'],
  references: [{ label: 'PostgreSQL Constraints Docs', url: 'https://www.postgresql.org/docs/current/ddl-constraints.html', type: 'Technical Reference' }]
})

// ==================== 7. DATABASE NORMALISATION EXTRA LESSONS ====================
const DB_NORMALISATION_PRACTICAL_NF = L({
  slug: 'db-normalisation-anomalies-4nf-multi-valued',
  title: 'Normalisation Deep Dive: Update/Delete Anomalies, Transitive Dependencies & 4NF',
  titleEn: 'Normalisation Deep Dive: Update/Delete Anomalies, Transitive Dependencies & 4NF',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani chifukwa chomwe ma tables osakonzedwa (unnormalized) amabweretsa Insert, Update, ndi Delete Anomalies, momwe timachotsa Partial (2NF) ndi Transitive (3NF) dependencies, ndi pamene 4NF imaletsa multi-valued combinations.',
  introEn: 'Master data integrity anomalies practically: see how unnormalized tables trigger Insert/Update/Delete anomalies, eliminate Partial Dependencies (2NF), Transitive Dependencies (3NF), and independent Multi-Valued attributes (4NF).',
  objectives: ['Kuzindikira Update ndi Delete anomalies mu spreadsheet-style table.', 'Kugawa flat table kukhala 3NF tables zoyeretsedwa.'],
  objectivesEn: ['Identify Insert, Update, and Delete anomalies before writing schemas.', 'Decompose transitive dependencies cleanly into 3NF/BCNF relations.'],
  prerequisites: ['1NF, 2NF, 3NF Basics'],
  explanationSections: [{ heading: 'The Three Anomalies That Normalisation Kills', headingEn: 'Why Update & Delete Anomalies Corrupt Data', body: 'Ngati tebulo limodzi lisunga `(student_id, student_name, district_id, district_hq_phone)`, mukasintha nambala ya Lilongwe HQ pa ophunzira 499 ndikuiwala wina mmodzi (Update Anomaly), deta ikusokonekera! Ndipo wophunzira womaliza akachoka, mutaya nambala ya district yomwe (Delete Anomaly)! Gawani `districts` m’tebulo lake.', bodyEn: 'Repeating entity facts (like copying department manager phone onto every employee row) causes contradictory edits (Update Anomaly) and accidental loss when the last linked child deletes (Delete Anomaly). Separate functional dependencies cleanly into referenced tables.' }],
  terminology: [{ term: 'Update Anomaly', english: 'Partial-Edit Contradiction', chichewa: 'Pamene deta yobwerezedwa isinthidwa m’malo ena ndikuiwalika m’malo ena.' }],
  syntaxNotes: '1NF (Atomic Cells) -> 2NF (Full Composite Key) -> 3NF (Key, Whole Key, Nothing But the Key)',
  syntaxNotesEn: 'Normalize cleanly to 3NF/BCNF first; only denormalize intentionally for proven read bottlenecks.',
  codeExample: `// Demonstrating Update Anomaly when District HQ is stored per student vs 3NF Normalized
const flatRows = [
  { student: "Chisomo", district: "Lilongwe", hqPhone: "01-770-111" },
  { student: "Mphatso", district: "Lilongwe", hqPhone: "01-770-111" }
];
// Partial buggy edit:
flatRows[0].hqPhone = "01-770-999";
console.log("Update Anomaly Conflict:", flatRows);

// 3NF Fix: single source of truth for District!
const districts3NF = { Lilongwe: { hqPhone: "01-770-999" } };
console.log("3NF Consistent Lookup:", districts3NF["Lilongwe"]);`,
  lineByLine: [{ line: 'flatRows[0].hqPhone = "01-770-999"', meaning: 'Ikusonyeza momwe kusintha mzere umodzi kumasiya mzere wachiwiri uli ndi nambala yakale.', meaningEn: 'Shows contradictory facts created when non-key attributes repeat across rows.' }],
  expectedOutput: 'Conflict between Chisomo (01-770-999) and Mphatso (01-770-111) vs single 3NF truth.',
  practicalDemo: { scenarioTitle: '3NF Decomposition Trace', scenarioTitleEn: 'Splitting Transitive Dependencies cleanly', steps: ['Onani `orders -> customer -> city_tax` ikugawidwa mu 3NF.'], stepsEn: ['Verify clean 3NF entity boundaries cleanly.'], code: `const schema3NF = {\n  customers: ["id PK", "name", "district_id FK"],\n  districts: ["id PK", "name", "regional_hq_phone"]\n};\nconsole.log(schema3NF);` },
  commonMistakes: ['Kupanga tables zochulukirapo (over-normalizing tiny static enums monga splitting street/house into 5 joins) popanda phindu.'],
  commonMistakesEn: ['Splitting tightly coupled 1:1 values across unnecessary joins when BCNF already holds.'],
  troubleshooting: [{ symptom: 'Reports show two different office phone numbers for the same branch', cause: 'Transitive dependency left branch details duplicated in `employees` table.', fix: 'Extract `branches(id, phone)` and reference via `branch_id FK`.' }],
  exercises: [{ prompt: 'Fotokozani tebulo lachitatu ngati munthu aliyense ali ndi ma `skills` angapo ndi `languages` zingapo (4NF).', solution: `Separate user_skills(user_id, skill) and user_languages(user_id, lang) so they don't form Cartesian pairs.` }],
  quiz: [{ question: 'Chomwe chimayambitsa 3NF violation (Transitive Dependency) mu tebulo la `students(id, name, school_id, school_address)` ndi chiyani?', options: ['id ndi primary key', 'school_address imadalira school_id, osati mwachindunji student id', 'name ili ndi zilembo'], correctIndex: 1, explanation: 'Non-key attribute `school_address` depends transitively on `school_id` rather than directly on the PK.' }],
  assessment: { title: 'Anomaly Check', prompt: 'Tchulani mawu odziwika a 3NF/BCNF ("The key, the whole key...").', passingCriteria: ['Every non-key attribute depends on the key, the whole key, and nothing but the key'] },
  furtherReading: ['Codd Normal Forms & BCNF Guide'],
  references: [{ label: 'PostgreSQL Schema Design', url: 'https://www.postgresql.org/docs/current/ddl.html', type: 'Technical Reference' }]
})

// ==================== 8. DATABASE ADMINISTRATION EXTRA LESSONS ====================
const DBA_MONITORING_VACUUM_POOLS = L({
  slug: 'dba-pgbouncer-pools-slow-queries-bloat-monitoring',
  title: 'DBA Operations: Connection Pooling (`PgBouncer`), Slow Query Audits (`pg_stat_statements`) & Bloat',
  titleEn: 'DBA Operations: Connection Pooling (`PgBouncer`), Slow Query Audits (`pg_stat_statements`) & Bloat',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani ntchito za tsiku ndi tsiku za Database Administrator (DBA): kupewa "too many clients already" pogwiritsa ntchito `PgBouncer`, kupeza queries zochedwa kudzera mu `pg_stat_statements`, kuyeretsa dead tuples (`VACUUM`), ndi kuyesa backups.',
  introEn: 'Master daily DBA reliability engineering: preventing connection exhaustion with transaction pooling (`PgBouncer`), hunting top CPU/I/O queries via `pg_stat_statements`, preventing table bloat & XID wraparound, and drilling backup restores.',
  objectives: ['Kuwerengera pool size yoyenera (`(cores * 2) + spindles`).', 'Kupeza slow queries pogwiritsa ntchito `total_exec_time` mu `pg_stat_statements`.'],
  objectivesEn: ['Calculate optimal server connection pool limits.', 'Diagnose top slow queries and connection saturation safely.'],
  prerequisites: ['Database Administration Basics'],
  explanationSections: [{ heading: 'Why 500 App Connections Slow Down a 4-Core Database', headingEn: 'Connection Pooling Math & Slow Query Triage', body: 'PostgreSQL connection iliyonse imatenga ~10MB RAM + OS context-switching! Ma microservices 50 aliyense akatsegula connections 20 (`1,000` connections), CPU imagwa! Ikani `PgBouncer` mu Transaction Pooling mode pakati pa apps ndi Postgres kuti ma Postgres backends akhale ~16–32 okha.', bodyEn: 'PostgreSQL forks a backend process per connection. Too many connections cause severe CPU context-switching thrashing. Route high-concurrency serverless/microservice pools through PgBouncer in transaction mode while keeping backend connections near `2x CPU cores`.' }],
  terminology: [{ term: 'PgBouncer', english: 'Lightweight Connection Pooler', chichewa: 'Middleware yomwe imagawira connections zambiri za apps m’ma database connections ochepa achangu.' }],
  syntaxNotes: 'pool_size = (CPU_cores * 2) + effective_spindles | pg_stat_statements ORDER BY total_exec_time DESC',
  syntaxNotesEn: 'Always test restores onto a staging clone monthly—an untested backup is not a backup!',
  codeExample: `// DBA Connection Pool & Slow Query Profiler Simulation
const queries = [
  { sql: "SELECT * FROM invoices WHERE user_id = $1", calls: 42000, meanMs: 1.2 },
  { sql: "SELECT * FROM logs WHERE body LIKE '%error%'", calls: 900, meanMs: 840 }
];
const ranked = queries
  .map(q => ({ ...q, totalDbSec: Number(((q.calls * q.meanMs) / 1000).toFixed(1)) }))
  .sort((a, b) => b.totalDbSec - a.totalDbSec);
console.log("Top DB CPU Bottleneck:", ranked[0]);`,
  lineByLine: [{ line: 'calls * meanMs', meaning: 'Ikufufuza query yomwe ikuwononga nthawi yochuluka kwambiri yonse (total_exec_time).', meaningEn: 'Ranks slow queries by cumulative server impact rather than single-call outliers.' }],
  expectedOutput: 'Top DB CPU Bottleneck: {"sql":"SELECT * FROM logs WHERE body LIKE \'%error%\'","calls":900,"meanMs":840,"totalDbSec":756}',
  practicalDemo: { scenarioTitle: 'PgBouncer Pool Sizing Calculator', scenarioTitleEn: 'Calculating Optimal DB Pool Size', steps: ['Werengerani max backend pool ya server ya 8 vCPU.'], stepsEn: ['Estimate ideal PostgreSQL backend concurrency limit.'], code: `const cores = 8;\nconsole.log("Recommended Postgres Direct Backend Limit:", (cores * 2) + 2, "| Front with PgBouncer for 1000+ app clients");` },
  commonMistakes: ['Kuyika `max_connections = 2000` mu `postgresql.conf` popanda connection pooler -> Out-Of-Memory server crash!'],
  commonMistakesEn: ['Bumping `max_connections` to 2000 instead of putting PgBouncer in front of the database.'],
  troubleshooting: [{ symptom: 'FATAL: remaining connection slots are reserved for non-replication superuser', cause: 'App instances leaked idle connections or exceeded Postgres `max_connections`.', fix: 'Deploy PgBouncer transaction pooling and enforce `idle_in_transaction_session_timeout`.' }],
  exercises: [{ prompt: 'Onjezerani query yachitatu yokhala ndi `calls: 150000, meanMs: 6.5` ndi kuona yomwe ipambana.', solution: `queries.push({ sql: "SELECT count(*) FROM events", calls: 150000, meanMs: 6.5 });` }],
  quiz: [{ question: 'Chifukwa chiyani tikuyika `PgBouncer` pakati pa Node/Python servers 50 ndi PostgreSQL?', options: ['Imasinthitsa SQL kukhala Python', 'Imachepetsa memory ndi CPU context-switching kugwiritsa ntchito backend connections ochepa', 'Imapanga HTML'], correctIndex: 1, explanation: 'PgBouncer multiplexes thousands of app clients onto a small, fast pool of DB processes.' }],
  assessment: { title: 'DBA Operations Sign-Off', prompt: 'Fotokozani kusiyana kwa RPO (Recovery Point Objective) ndi RTO (Recovery Time Objective).', passingCriteria: ['Acceptable data loss duration vs acceptable downtime to restore'] },
  furtherReading: ['PostgreSQL pg_stat_statements & PgBouncer'],
  references: [{ label: 'PgBouncer Documentation', url: 'https://www.pgbouncer.org/usage.html', type: 'Technical Reference' }]
})

// ==================== 9. DATABASE SECURITY EXTRA LESSONS ====================
const DB_SECURITY_ENCRYPTION_AUDIT = L({
  slug: 'db-security-tls-encryption-masking-audit',
  title: 'Database Security: TLS in Transit, Encryption at Rest, PII Masking & Immutable Audit Logs',
  titleEn: 'Database Security: TLS in Transit, Encryption at Rest, PII Masking & Immutable Audit Logs',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kuteteza database kuchokera pa network mpaka pa logs: TLS (`sslmode=verify-full`) pa network traffic, Argon2id pa passwords, kubisa PII (`national_id`, `phone`) m’mabackup a staging, ndi Immutable Audit Logs.',
  introEn: 'Master defense-in-depth database security: enforcing verified TLS (`sslmode=verify-full`) over networks, never encrypting passwords with reversible AES (hash with Argon2id), anonymizing staging PII dumps, and tamper-evident audit logging.',
  objectives: ['Kusiyanitsa encryption (AES-256 pa secrets zofuna kuwerengedwanso) ndi hashing (Argon2id pa passwords).', 'Kupanga anonymized staging dumps popanda PII ya ogwiritsa ntchito.'],
  objectivesEn: ['Distinguish reversible KMS encryption from one-way password hashing.', 'Sanitize production backups cleanly before restoring into dev/staging.'],
  prerequisites: ['Database Security & SQL Injection'],
  explanationSections: [{ heading: 'Never Copy Production PII Directly to Developer Laptops!', headingEn: 'TLS Verification, Hashing vs Encryption & Staging Masking', body: 'Zolakwika zazikulu m’makampani ambiri: developer amachita `pg_dump prod` ndi kuika mayina, ma emails, ndi ma phone numbers a makasitomala pa laptop yake! Nthawi zonse sanithani PII (`maskPhone`, `fakeEmail`) pogwiritsa ntchito anonymization script musanatumize backup ku staging kapena dev.', bodyEn: 'Production database dumps contain sensitive PII (IDs, phones, balances). Always sanitize dumps before staging/dev use, enforce `sslmode=verify-full` for network connections, and store user passwords strictly via one-way adaptive hashing (Argon2id/bcrypt).' }],
  terminology: [{ term: 'sslmode=verify-full', english: 'Strict Database TLS Verification', chichewa: 'Lamulo loti client itsimikizire certificate ndi hostname ya database server kupewa Man-in-the-Middle.' }],
  syntaxNotes: 'DATABASE_URL="postgres://app@db.host:5432/prod?sslmode=verify-full"',
  syntaxNotesEn: 'Use `pgcrypto` or application-level envelope encryption (KMS) for sensitive tax/bank account fields.',
  codeExample: `// Safe Staging PII Anonymizer Utility
function anonymizeRow(row) {
  return {
    id: row.id,
    name: "Test User #" + row.id,
    email: "user" + row.id + "@staging.invalid",
    phone: row.phone.slice(0, 4) + "******",
    district: row.district
  };
}

const prodRow = { id: 42, name: "Chisomo Banda", email: "chisomo@bank.mw", phone: "0999887766", district: "Lilongwe" };
console.log("Safe Staging Export:", anonymizeRow(prodRow));`,
  lineByLine: [{ line: 'email: "user" + row.id + "@staging.invalid"', meaning: 'Ikupanga email yopanda vuto kuti staging server isatumize mauthenga enieni kwa makasitomala!', meaningEn: 'Guarantees RFC-reserved `.invalid` domain prevents accidental staging emails to real users.' }],
  expectedOutput: 'Safe Staging Export: {"id":42,"name":"Test User #42","email":"user42@staging.invalid","phone":"0999******","district":"Lilongwe"}',
  practicalDemo: { scenarioTitle: 'Append-Only Audit Trail Record', scenarioTitleEn: 'Tamper-Evident Audit Entry Pattern', steps: ['Onani zomwe zimalembedwa mu `audit_logs` pamene admin wasintha permission.'], stepsEn: ['Inspect required fields for non-repudiable admin audit records.'], code: `const audit = { actorId: "adm-7", action: "ROLE_GRANTED", targetId: "u-88", ts: "2026-12-02T09:15:00Z", ip: "196.10.x.x" };\nconsole.log("Audit Log:", audit);` },
  commonMistakes: ['Kugwiritsa ntchito `sslmode=require` popanda certificate check (imateteza encryption koma simaletsa fake rogue DB server — gwiritsani ntchito `verify-full`!).'],
  commonMistakesEn: ['Setting `sslmode=require` instead of `sslmode=verify-full`, leaving DB connections vulnerable to active MITM hostname spoofing.'],
  troubleshooting: [{ symptom: 'Staging test run accidentally emailed 2,000 real customers', cause: 'Restored raw production database directly to staging without email anonymization.', fix: 'Run mandatory PII masking transformation immediately during staging restore.' }],
  exercises: [{ prompt: 'Onjezerani masking ya `nationalId` (monga `"MW-****" + id`).', solution: `nationalId: "MW-****-" + row.id` }],
  quiz: [{ question: 'SSL mode iti ya PostgreSQL yomwe imatsimikizira encryption komanso hostname/CA verification kupewa MITM?', options: ['disable', 'require', 'verify-full'], correctIndex: 2, explanation: '`verify-full` checks both the trusted CA signature chain and server hostname.' }],
  assessment: { title: 'Security Defense-in-Depth', prompt: 'Fotokozani zifukwa ziwiri zomwe app user sayenera kugwiritsa ntchito database `SUPERUSER` account.', passingCriteria: ['Violates Least Privilege; lets SQLi bypass RLS or drop/alter schemas'] },
  furtherReading: ['OWASP Database Security Cheat Sheet'],
  references: [{ label: 'PostgreSQL SSL Support', url: 'https://www.postgresql.org/docs/current/libpq-ssl.html', type: 'Technical Reference' }]
})

const DB_ACID_TRANSACTIONS_LOCKS = L({
  slug: 'db-acid-isolation-locks-transactions',
  title: 'Transactions & Concurrency: ACID, Isolation Levels & Optimistic vs Pessimistic Locking',
  titleEn: 'Transactions & Concurrency: ACID, Isolation Levels & Optimistic vs Pessimistic Locking',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani momwe databases zimatetezera ndalama pamene ogwiritsa ntchito 100 akusintha nthawi imodzi: ACID transactions, Isolation Levels (`READ COMMITTED` vs `SERIALIZABLE`), ndi Optimistic (`version` column) vs Pessimistic (`FOR UPDATE`) locks.',
  introEn: 'Understand how databases prevent lost updates under concurrent load: ACID guarantees, SQL Isolation Levels (`READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`), and Optimistic CAS versioning vs Pessimistic row locks.',
  objectives: ['Kuzindikira Lost Update bug pamene checks ziwiri ziyenda nthawi imodzi.', 'Kugwiritsa ntchito Optimistic `WHERE version = $expected` updates.'],
  objectivesEn: ['Prevent concurrent lost-update balance races cleanly.', 'Contrast Optimistic version checks vs Pessimistic `SELECT FOR UPDATE`.'],
  prerequisites: ['Database Tables, Keys & ACID'],
  explanationSections: [{ heading: 'Preventing Lost Updates Without Slowing Reads Down', headingEn: 'Optimistic CAS Versioning vs Pessimistic Locks', body: 'Ngati antchito awiri a banki awerenga `balance = 50,000` nthawi imodzi, aliyense n’kuchotsa `10,000` ndikulemba `40,000` — ndalama ya `10,000` yasowa! Gwiritsani ntchito `UPDATE accounts SET balance = balance - 10000, version = version + 1 WHERE id = 1 AND version = 4 AND balance >= 10000;`!', bodyEn: 'Never compute `newBalance = oldBalance - amount` in application JS and overwrite unconditionally. Perform atomic conditional updates (`WHERE id = $1 AND version = $v AND balance >= $amt`) or wrap reads+writes in `SELECT ... FOR UPDATE` inside one short transaction.' }],
  terminology: [{ term: 'Optimistic Locking', english: 'Compare-and-Swap Versioning', chichewa: 'Kusunga nambala ya `version` pa row ndikutsimikizira kuti sinasinthidwe ndi wina isanapulumutsidwe.' }],
  syntaxNotes: 'UPDATE stock SET qty = qty - 1, version = version + 1 WHERE id = $1 AND version = $2 AND qty >= 1;',
  syntaxNotesEn: 'Keep explicit transactions tiny (<10ms) and free of external network calls.',
  codeExample: `// Simulating Optimistic Compare-And-Swap preventing concurrent lost updates
const accountRow = { id: 10, balanceMwk: 50000, version: 1 };

function tryWithdrawOptimistic(row, amount, expectedVersion) {
  if (row.version !== expectedVersion) {
    return { committed: false, reason: "CONFLICT: Stale version " + expectedVersion + " (retry!)" };
  }
  if (row.balanceMwk < amount) return { committed: false, reason: "INSUFFICIENT_FUNDS" };
  row.balanceMwk -= amount;
  row.version += 1;
  return { committed: true, balanceMwk: row.balanceMwk, version: row.version };
}

console.log("Client A (v1):", tryWithdrawOptimistic(accountRow, 10000, 1));
console.log("Client B (stale v1):", tryWithdrawOptimistic(accountRow, 10000, 1));`,
  lineByLine: [{ line: 'if (row.version !== expectedVersion)', meaning: 'Ikukana Client B yemwe ali ndi version yakale kuti ndalama zisawonongeke.', meaningEn: 'Blocks stale concurrent write atomically instead of overwriting Client A update.' }],
  expectedOutput: 'Client A (v1): {"committed":true,"balanceMwk":40000,"version":2}\nClient B (stale v1): {"committed":false,"reason":"CONFLICT: Stale version 1 (retry!)"}',
  practicalDemo: { scenarioTitle: 'Atomic Inventory Decrement Check', scenarioTitleEn: 'Zero-Oversell Conditional Update', steps: ['Onani `rowsAffected` pamene zinthu 1 zotsala zigulidwa ndi anthu awiri.'], stepsEn: ['Verify conditional stock decrement prevents negative inventory.'], code: `let stock = 1;\nconst buy = () => (stock >= 1 ? (stock--, "SOLD (left=" + stock + ")") : "OUT_OF_STOCK (0 rows affected)");\nconsole.log("Buyer 1:", buy(), "| Buyer 2:", buy());` },
  commonMistakes: ['Kugwiritsa ntchito `SELECT balance` mkati mwa JS/Python -> `if (balance >= amt)` -> `UPDATE SET balance = ...` popanda transaction lock kapena atomic check.'],
  commonMistakesEn: ['Check-then-act in separate non-atomic queries, causing race conditions and negative balances under concurrent traffic.'],
  troubleshooting: [{ symptom: 'Two customers bought the last concert ticket simultaneously', cause: 'Stock check ran outside atomic UPDATE / `FOR UPDATE` lock.', fix: 'Use `UPDATE seats SET taken = true WHERE id = $1 AND taken = false` and verify `rowCount === 1`.' }],
  exercises: [{ prompt: 'Yesani Client B kulandira version `2` ndikuchotsa `15000`.', solution: `console.log(tryWithdrawOptimistic(accountRow, 15000, 2));` }],
  quiz: [{ question: 'Chomwe chimatsimikizira kuti `UPDATE` yokhala ndi `WHERE version = $expected` imapewa Lost Update popanda kutseka table yonse ndi chiyani?', options: ['Table truncation', 'Optimistic Compare-and-Swap version check', 'SQL syntax skip'], correctIndex: 1, explanation: 'Only the first commit seeing matching `version` succeeds; stale writers conflict cleanly and reload.' }],
  assessment: { title: 'Concurrency Audit', prompt: 'Fotokozani zomwe Isolation Level ya `SERIALIZABLE` imateteza kuposa `READ COMMITTED`.', passingCriteria: ['Prevents phantom reads, non-repeatable reads, and write skew anomalies'] },
  furtherReading: ['DDIA Chapter 7: Transactions & Isolation'],
  references: [{ label: 'PostgreSQL Transaction Isolation', url: 'https://www.postgresql.org/docs/current/transaction-iso.html', type: 'Technical Reference' }]
})

const PG_PARTITIONING_ADVISORY_REPL = L({
  slug: 'pg-partitioning-advisory-locks-replication',
  title: 'PostgreSQL Enterprise: Declarative Partitioning, `BRIN` Indexes & Streaming Replication',
  titleEn: 'PostgreSQL Enterprise: Declarative Partitioning, `BRIN` Indexes & Streaming Replication',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani zomwe zimapangitsa PostgreSQL kupirira ma terabytes a data: Declarative Time-Range Partitioning (`PARTITION BY RANGE (created_at)`), tiny `BRIN` indexes pa append-only logs, Advisory Locks, ndi Logical vs Streaming Replication.',
  introEn: 'Scale PostgreSQL to billions of time-series rows: Declarative Range Partitioning (`DROP TABLE partition_2022` instead of slow `DELETE`), tiny `BRIN` block-range indexes, `pg_advisory_lock`, and Streaming vs Logical Replication.',
  objectives: ['Kugwiritsa ntchito Range Partitioning kuti deleting old logs kutenge 5ms.', 'Kusankha `BRIN` pa sorted timestamp columns (99% smaller index!).'],
  objectivesEn: ['Partition large audit/event tables cleanly by month or quarter.', 'Cut time-series index RAM usage dramatically using `BRIN` indexes.'],
  prerequisites: ['PostgreSQL Features & GIN'],
  explanationSections: [{ heading: 'Drop Partitions in 5ms Instead of Deleting 50M Rows!', headingEn: 'Range Partitioning & Compact `BRIN` Indexes', body: 'Kufufuta rows 50 million pogwiritsa ntchito `DELETE FROM audit_logs WHERE created_at < \'2024-01-01\'` kumatenga maola ndi kupanga table bloat! Koma ngati table yagawidwa m’ma **Partitions** (`logs_2024_01`, `logs_2024_02`), mumangolankhula `DROP TABLE logs_2023_01;` m’masekondi 0.005!', bodyEn: 'Deleting millions of aged log rows triggers heavy WAL traffic and dead-tuple bloat. Range partitioning lets you detach and drop expired monthly partitions instantaneously while keeping `BRIN` indexes 100x smaller than B-Trees.' }],
  terminology: [{ term: 'BRIN Index', english: 'Block Range Index', chichewa: 'Index yaying’ono kwambiri ya PostgreSQL yomwe imasunga min/max ya block iliyonse pa timestamp tables.' }],
  syntaxNotes: 'CREATE TABLE events (...) PARTITION BY RANGE (created_at); | USING BRIN (created_at)',
  syntaxNotesEn: 'Always check query `EXPLAIN` confirms Partition Pruning actually skips irrelevant old partitions.',
  codeExample: `// Partition Pruning Simulation across Monthly Audit Partitions
const partitions = [
  { name: "events_2026_10", min: "2026-10-01", max: "2026-10-31", rows: 4200000 },
  { name: "events_2026_11", min: "2026-11-01", max: "2026-11-30", rows: 4800000 },
  { name: "events_2026_12", min: "2026-12-01", max: "2026-12-31", rows: 1100000 }
];
function prunePartitions(startDate) {
  return partitions.filter(p => p.max >= startDate).map(p => p.name);
}
console.log("Partitions scanned for >= 2026-12-01:", prunePartitions("2026-12-01"));`,
  lineByLine: [{ line: 'partitions.filter(p => p.max >= startDate)', meaning: 'PostgreSQL Partition Pruning imanyalanyaza October ndi November nthawi yomweyo!', meaningEn: 'Skips 9M older rows entirely via partition metadata before opening table files.' }],
  expectedOutput: 'Partitions scanned for >= 2026-12-01: ["events_2026_12"]',
  practicalDemo: { scenarioTitle: 'B-Tree vs BRIN Index Footprint', scenarioTitleEn: 'Comparing Time-Series Index Sizes', steps: ['Onani kukula kwa index pa 100M timestamp rows.'], stepsEn: ['Compare B-Tree vs BRIN footprint cleanly.'], code: `console.log({ rows: "100M timestamp events", btreeSizeMB: 2200, brinSizeMB: 4, ramSavedPct: "99.8%" });` },
  commonMistakes: ['Kugwiritsa ntchito `BRIN` index pa column ya random UUIDs kapena city names — `BRIN` imagwira ntchito pa physically clustered/sorted data yokha!'],
  commonMistakesEn: ['Putting a `BRIN` index on unsorted UUIDs or names (BRIN only speeds up correlated sequential data like `created_at`).'],
  troubleshooting: [{ symptom: 'Query still scans every partition despite date filter', cause: 'Used non-sargable function `WHERE EXTRACT(YEAR FROM created_at) = 2026`.', fix: 'Use direct range comparison: `WHERE created_at >= \'2026-01-01\' AND created_at < \'2027-01-01\'`.' }],
  exercises: [{ prompt: 'Onani partitions zomwe zasankhidwa pa `"2026-11-15"`.', solution: `console.log(prunePartitions("2026-11-15"));` }],
  quiz: [{ question: 'Chifukwa chiyani Range Partitioning ili yabwino pa event tables zofuna kuchotsa zaka zakale?', options: ['Imawonjezera VARCHAR limit', 'DETACH/DROP PARTITION imachotsa ma rows miliyoni mu milliseconds popanda bloat', 'Imachotsa foreign keys zonse'], correctIndex: 1, explanation: 'Dropping an old partition table unlinks files cleanly without row-by-row VACUUM debt.' }],
  assessment: { title: 'Postgres Scale Check', prompt: 'Fotokozani pamene `BRIN` imaposa `B-Tree`.', passingCriteria: ['Huge append-only time-series tables sorted physically by timestamp/sequence'] },
  furtherReading: ['PostgreSQL Table Partitioning & BRIN'],
  references: [{ label: 'PostgreSQL Partitioning Docs', url: 'https://www.postgresql.org/docs/current/ddl-partitioning.html', type: 'Technical Reference' }]
})

const SQLITE_JSON_GENERATED_MIGRATIONS = L({
  slug: 'sqlite-json1-generated-columns-migrations',
  title: 'SQLite Power: `STRICT` Tables, Generated Columns, `JSON` Extraction & Safe Migrations',
  titleEn: 'SQLite Power: `STRICT` Tables, Generated Columns, `JSON` Extraction & Safe Migrations',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'sql',
  introduction: 'Phunzirani zida zamakono za SQLite 3.37+: `STRICT` tables (kupewa kuika text mkati mwa INT), Generated Columns zochokera ku math (`qty * price`), ndi safe `PRAGMA user_version` schema migrations m’ma Android/desktop apps.',
  introEn: 'Master modern embedded SQLite engineering: enforcing type safety with `STRICT` tables, virtual/stored calculated columns, clean multi-row analytics, and deterministic `PRAGMA user_version` schema upgrades in local-first apps.',
  objectives: ['Kutsimikizira strict column types ndi `CREATE TABLE ...`.', 'Kuwerengera summaries ndi SQLite expressions ndi `GROUP BY`.'],
  objectivesEn: ['Query embedded relational schemas cleanly using SQLite SQL.', 'Apply safe schema versioning via `PRAGMA user_version` in mobile/desktop clients.'],
  prerequisites: ['SQLite Offline-First Basics'],
  explanationSections: [{ heading: 'Type Safety & Deterministic Mobile App Migrations', headingEn: 'Strict Typing & `PRAGMA user_version` Upgrades', body: 'Mwachisawawa, SQLite ili ndi dynamic typing (ikhoza kuika `"abc"` mkati mwa `INT` column!). Pa SQLite 3.37+, ikani `STRICT` kumapeto kwa `CREATE TABLE` kuti ibweze error nthawi yomweyo! Ndipo mu Android/Electron app, gwiritsani ntchito integer `PRAGMA user_version` kusunga migration version.', bodyEn: 'SQLite historically allowed dynamic strings inside `INTEGER` columns; add `STRICT` in SQLite 3.37+ for strict schema enforcement. Track local client migrations cleanly using built-in `PRAGMA user_version` inside a transaction.' }],
  terminology: [{ term: 'PRAGMA user_version', english: 'SQLite Schema Version Counter', chichewa: 'Nambala ya integer mkati mwa SQLite header yomwe imathandiza apps kudziwa migration yomwe yayendetsedwa.' }],
  syntaxNotes: 'CREATE TABLE items (id INTEGER PRIMARY KEY, qty INTEGER) STRICT; | PRAGMA user_version;',
  syntaxNotesEn: 'Always test upgrade migrations from v1 -> v2 -> v3 sequentially inside explicit `BEGIN IMMEDIATE; ... COMMIT;` blocks.',
  codeExample: `CREATE TABLE stock_items (id INT PRIMARY KEY, item TEXT, qty INT, unit_mwk INT);
INSERT INTO stock_items (id, item, qty, unit_mwk) VALUES
  (1, 'Solar Panel 100W', 8, 95000),
  (2, 'MPPT Controller', 12, 42000),
  (3, 'Deep Cycle Battery', 5, 185000);
SELECT item, qty, unit_mwk, (qty * unit_mwk) AS total_value_mwk
FROM stock_items
ORDER BY total_value_mwk DESC;`,
  lineByLine: [{ line: '(qty * unit_mwk) AS total_value_mwk', meaning: 'Ikuwerengera mtengo wonse wa stock nthawi yomweyo kuchokera ku sqlite columns.', meaningEn: 'Computes derived inventory valuation dynamically inside SQL.' }],
  expectedOutput: 'Ordered solar inventory rows showing Deep Cycle Battery (925,000), Solar Panel (760,000), MPPT Controller (504,000).',
  practicalDemo: { scenarioTitle: 'Counting Unmatched Local Records', scenarioTitleEn: 'Aggregating Pre-Seeded Field Harvest Data', steps: ['Werengani average bags per crop kuchokera ku `zaulimi`.'], stepsEn: ['Verify SQLite GROUP BY summary cleanly.'], code: `SELECT mbeu, SUM(matumba_50kg) AS total_bags FROM zaulimi GROUP BY mbeu ORDER BY total_bags DESC;` },
  commonMistakes: ['Kusintha column type kapena kuonjezera `NOT NULL` column mu SQLite popanda default value kapena 12-step table-rebuild migration.'],
  commonMistakesEn: ['Deploying a schema migration directly in production without backing up or wrapping DDL updates cleanly in transactions.'],
  troubleshooting: [{ symptom: 'Invalid string "N/A" accidentally stored inside numeric price column broke SUM()', cause: 'Table used legacy flexible affinity without `STRICT`.', fix: 'Use `STRICT` tables + `CHECK (typeof(price) = \'integer\')` constraints.' }],
  exercises: [{ prompt: 'Pezani total inventory value yonse (`SUM(qty * unit_mwk)`) kuchokera ku `stock_items`.', solution: `SELECT SUM(qty * unit_mwk) AS grand_total_mwk FROM stock_items;` }],
  quiz: [{ question: 'Keyword iti ya SQLite 3.37+ yomwe imakana kuika mawu `"free"` mkati mwa `INTEGER` column?', options: ['UNIQUE', 'STRICT', 'AUTOINCREMENT'], correctIndex: 1, explanation: '`STRICT` tables enforce declared column data types cleanly on insert/update.' }],
  assessment: { title: 'SQLite Evolution Check', prompt: 'Fotokozani ntchito ya `PRAGMA user_version` m’ma app a Android/desktop.', passingCriteria: ['Stores integer schema migration version cleanly inside the SQLite file header'] },
  furtherReading: ['SQLite STRICT Tables & ALTER TABLE Docs'],
  references: [{ label: 'SQLite STRICT Tables', url: 'https://www.sqlite.org/stricttables.html', type: 'Technical Reference' }]
})

const DB_DESIGN_INDEXES_AUDIT = L({
  slug: 'db-design-indexes-enums-audit-trails',
  title: 'Database Design Craft: Composite Key Indexes, Lookup Tables vs Enums & Audit Trails',
  titleEn: 'Database Design Craft: Composite Key Indexes, Lookup Tables vs Enums & Audit Trails',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani zisankho za akatswiri popanga ma tables okhalitsa: kusankha Lookup Table vs `CHECK` constraint vs native `ENUM`, kulemba **Composite Index** m’ndondomeko yoyenera (`Equality` patsogolo pa `Range`!), ndi Immutable Audit Logs.',
  introEn: 'Master schema durability: Lookup tables vs `CHECK` lists vs Postgres `ENUM` (hard to drop values!), ordering Composite Indexes with the Equality-then-Range rule, and immutable compliance audit trails.',
  objectives: ['Kusankha `(tenant_id, created_at)` m’malo mwa `(created_at, tenant_id)` mu Composite Index.', 'Kupewa DB `ENUM` lock-in pogwiritsa ntchito `TEXT + CHECK` kapena Lookup tables.'],
  objectivesEn: ['Order Composite Index columns correctly using the Equality -> Range rule.', 'Design evolvable status fields using lookup tables or `TEXT + CHECK` constraints.'],
  prerequisites: ['ER Schema Modeling'],
  explanationSections: [{ heading: 'The Equality-Before-Range Composite Index Rule', headingEn: 'Composite Index Column Ordering & Evolvable Status Columns', body: 'Ngati query yanu ndi `WHERE school_id = 42 AND enrolled_at >= \'2026-01-01\'`, Composite Index yoyenera ndi **`(school_id, enrolled_at)`** (Equality column `=` poyamba, Range `>=` pachiwiri)! Izi zimathandizanso query ya `WHERE school_id = 42` yokha (`Leftmost Prefix Rule`).', bodyEn: 'Index selectivity follows leftmost-prefix ordering: place equality predicates (`=`) before range predicates (`>=`, `<`, `BETWEEN`). Prefer `TEXT + CHECK` or foreign-keyed status lookup tables over rigid native `ENUM` types so values evolve easily.' }],
  terminology: [{ term: 'Leftmost Prefix Rule', english: 'Composite Index Prefix Matching', chichewa: 'Lamulo loti index ya `(a, b, c)` imathandiza queries za `(a)`, `(a, b)`, ndi `(a, b, c)`, koma osati `(b)` yokha.' }],
  syntaxNotes: 'CREATE INDEX idx_org_date ON invoices (org_id, issued_at); -- Equality first, Range second!',
  syntaxNotesEn: 'Prefer `TIMESTAMPTZ` (UTC timestamps) over timezone-naive `TIMESTAMP` on all audit columns.',
  codeExample: `// Evaluating whether a Composite Index (school_id, created_at) accelerates a query
function usesCompositeIndex(indexCols, whereEqualityCols, whereRangeCol) {
  const firstColUsed = whereEqualityCols.includes(indexCols[0]) || whereRangeCol === indexCols[0];
  if (!firstColUsed) return "FULL_SCAN: Missing leftmost prefix '" + indexCols[0] + "'";
  if (whereEqualityCols.includes(indexCols[0])) {
    return "FAST_INDEX_SEEK: Matches equality '" + indexCols[0] + "' + narrows range '" + (whereRangeCol || "none") + "'";
  }
  return "PARTIAL_RANGE_SCAN";
}

console.log(usesCompositeIndex(["school_id", "created_at"], ["school_id"], "created_at"));
console.log(usesCompositeIndex(["school_id", "created_at"], [], "created_at"));`,
  lineByLine: [{ line: 'usesCompositeIndex(["school_id", "created_at"], ...)', meaning: 'Ikufotokoza chifukwa chomwe query yofufuza `created_at` yokha siingagwiritse ntchito index ya `(school_id, created_at)`.', meaningEn: 'Enforces the Leftmost Prefix Rule when evaluating composite B+Tree index usage.' }],
  expectedOutput: 'FAST_INDEX_SEEK on (school_id, created_at) vs FULL_SCAN when skipping leftmost column school_id.',
  practicalDemo: { scenarioTitle: 'Timestamp Timezone Safety (`TIMESTAMPTZ`)', scenarioTitleEn: 'Why Storing Local Naive Timestamps Breaks Cross-Region Logs', steps: ['Onani ubwino wa UTC `TIMESTAMPTZ` pa international/cloud deployments.'], stepsEn: ['Compare UTC ISO strings vs ambiguous local timestamps.'], code: `console.log({ bad: "2026-12-02 09:00:00 (Which timezone?!)", good: "2026-12-02T07:00:00Z (Unambiguous UTC TIMESTAMPTZ)" });` },
  commonMistakes: ['Kuyika `created_at` (range column) kukhala column yoyamba mu composite index `(created_at, user_id)` pomwe ma queries ambiri amachita `WHERE user_id = ? AND created_at > ?`.'],
  commonMistakesEn: ['Putting a range column (`created_at`) before an equality filter (`user_id`) in a composite index definition.'],
  troubleshooting: [{ symptom: 'Slow query despite composite index existing on `(created_at, org_id)`', cause: 'Range column placed first blocked direct B-Tree seeking for each `org_id`.', fix: 'Recreate index concurrently as `(org_id, created_at)` (equality before range).' }],
  exercises: [{ prompt: 'Onani zotsatira za `(org_id, status)` pamene `whereEqualityCols = ["org_id", "status"]`.', solution: `console.log(usesCompositeIndex(["org_id", "status"], ["org_id", "status"], null));` }],
  quiz: [{ question: 'Pa query ya `WHERE district_id = 7 AND fee_paid >= 10000`, ndi Composite Index iti ili yabwino kwambiri?', options: ['(fee_paid, district_id)', '(district_id, fee_paid)', '(fee_paid)'], correctIndex: 1, explanation: 'Equality (`district_id`) first narrows straight to District 7 leaf entries sorted by `fee_paid`.' }],
  assessment: { title: 'Index Craft Audit', prompt: 'Fotokozani chifukwa chomwe timasankhira `TEXT + CHECK` kapena Lookup Table m’malo mwa Postgres `ENUM`.', passingCriteria: ['Easy value additions/retirements without complex ENUM DDL locks'] },
  furtherReading: ['Use The Index, Luke! (Composite Indexes)'],
  references: [{ label: 'Use The Index, Luke', url: 'https://use-the-index-luke.com/sql/where-clause/the-equals-operator/concatenated-keys', type: 'Technical Reference' }]
})

const DB_NORM_KEYS_TRADEOFFS = L({
  slug: 'db-normalisation-keys-dependencies-tradeoffs',
  title: 'Key Design: Surrogate (`UUIDv7`) vs Natural Keys, Composite Keys & Reporting Rollups',
  titleEn: 'Key Design: Surrogate (`UUIDv7`) vs Natural Keys, Composite Keys & Reporting Rollups',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kusankha Primary Keys mwaluso pamene mukukonza 3NF schemas: Natural Keys vs Surrogate IDs (`BIGINT IDENTITY`), chifukwa chomwe `UUIDv7` (time-sorted) imaposa random `UUIDv4` mu B-Tree indexes, ndi reporting summary rollups.',
  introEn: 'Make smart Primary Key tradeoffs in normalized schemas: Natural keys vs Surrogate keys, why sequential `UUIDv7` eliminates B-Tree page fragmentation caused by random `UUIDv4`, and clean nightly reporting rollups.',
  objectives: ['Kusiyanitsa Natural Key (e.g. `iso_code`) ndi Surrogate Key (`id`).', 'Kumvetsa chifukwa chomwe random `UUIDv4` imasokoneza B-Tree cache locality.'],
  objectivesEn: ['Explain why `UUIDv7` outperforms random `UUIDv4` in large B+Tree clustered indexes.', 'Combine clean 3NF write tables with pre-aggregated reporting rollups safely.'],
  prerequisites: ['1NF, 2NF, 3NF Basics'],
  explanationSections: [{ heading: 'Why `UUIDv4` Hurts Large B-Tree Write Speed & `UUIDv7` Fixes It', headingEn: 'Surrogate Keys (`UUIDv7` vs `UUIDv4`) & Write Locality', body: 'Ngati mugwiritsa ntchito `UUIDv4` yosakhala m’ndondomeko monga Primary Key pa tebulo la ma rows 50 million, insert iliyonse imalowa pakati pa B-Tree page yosiyanasiyana (page splits + cache thrashing!). **`UUIDv7`** imayamba ndi timestamp (48-bit ms), kotero ma rows atsopano amalumikizidwa kumapeto mwachangu ngati `BIGINT`!', bodyEn: 'Random `UUIDv4` inserts scatter across random B-Tree pages, triggering heavy page splits and disk I/O at scale. Modern `UUIDv7` preserves global unguessable uniqueness while prefixing a sortable millisecond timestamp so B-Tree inserts stay sequential and cache-hot.' }],
  terminology: [{ term: 'UUIDv7', english: 'Time-Ordered Unique Identifier', chichewa: 'UUID yamakono yomwe ili ndi timestamp kumayambiriro kuti B-Tree index ikhale yosanjidwa mwachangu.' }],
  syntaxNotes: 'Internal FK Joins -> BIGINT IDENTITY / UUIDv7 | Public URL IDs -> UUIDv7 or prefixed tokens',
  syntaxNotesEn: 'Never expose sequentially predictable auto-increment integers (`/api/invoices/1042`) without strict ownership checks (IDOR).',
  codeExample: `// Comparing UUIDv4 random insert scatter vs UUIDv7 sequential append locality
const uuidv4Samples = ["e4a1...", "19bc...", "f032...", "08de..."];
const uuidv7Samples = ["0193a100-7a...", "0193a101-2c...", "0193a102-9f...", "0193a103-11..."];

const isMonotonic = (arr) => arr.every((v, i) => i === 0 || v >= arr[i - 1]);
console.log("UUIDv4 Monotonic B-Tree Append?", isMonotonic(uuidv4Samples));
console.log("UUIDv7 Monotonic B-Tree Append?", isMonotonic(uuidv7Samples));`,
  lineByLine: [{ line: 'isMonotonic(uuidv7Samples)', meaning: 'Ikutsimikizira kuti `UUIDv7` ikukwera m’ndondomeko yokha ndikupewa B-Tree page splits.', meaningEn: 'Verifies monotonic lexicographical ordering so inserts target the rightmost B-Tree leaf page.' }],
  expectedOutput: 'UUIDv4 Monotonic B-Tree Append? false\nUUIDv7 Monotonic B-Tree Append? true',
  practicalDemo: { scenarioTitle: 'Natural vs Surrogate Key Policy', scenarioTitleEn: 'Selecting Natural vs Surrogate Primary Keys', steps: ['Onani pamene Natural Key (`MW`, `USD`) ili bwino kuposa `id = 1`.'], stepsEn: ['Compare immutable Natural Keys against mutable attributes cleanly.'], code: `console.log({ countries: "Natural ISO Code ('MW', 'ZM') — never changes", users: "Surrogate ID (BIGINT/UUIDv7) — emails/names change!" });` },
  commonMistakes: ['Kugwiritsa ntchito `email` kapena `phone_number` monga Primary Key (FK m’matebulo 15) — munthu akasintha phone number yake, mukuyenera kusintha tables 15!'],
  commonMistakesEn: ['Making mutable personal fields (`email`, `phone`, `username`) the referenced Primary Key across dozens of child foreign keys.'],
  troubleshooting: [{ symptom: 'Insert throughput dropped 60% after table crossed 20M rows on UUID PK', cause: 'Random `UUIDv4` inserts forced constant B-Tree page reads from SSD.', fix: 'Migrate new tables to `UUIDv7` or `BIGINT GENERATED ALWAYS AS IDENTITY` PKs.' }],
  exercises: [{ prompt: 'Tchulani chifukwa chomwe `phone_number` sayenera kukhala Primary Key.', solution: `People change phone numbers; FKs referencing a surrogate immutable ID stay stable.` }],
  quiz: [{ question: 'Chifukwa chiyani `UUIDv7` ili yabwino kwambiri ku database performance kuposa `UUIDv4`?', options: ['Ndi yochepa kufika ma bits 16', 'Ili ndi timestamp kumayambiriro zomwe zimapangitsa inserts kukhala sequential mu B-Tree', 'Imachotsa foreign keys'], correctIndex: 1, explanation: 'Time-prefixed `UUIDv7` preserves sequential B-Tree append locality, avoiding random page splits.' }],
  assessment: { title: 'Key Architecture Audit', prompt: 'Fotokozani kusiyana kwa Surrogate Key ndi Natural Key.', passingCriteria: ['System-generated immutable ID vs real-world business identifier'] },
  furtherReading: ['RFC 9562 (UUIDv7 Specification)'],
  references: [{ label: 'RFC 9562 UUIDv7', url: 'https://www.rfc-editor.org/rfc/rfc9562', type: 'Technical Reference' }]
})

const DBA_REPLICATION_CAPACITY_FAILOVER = L({
  slug: 'dba-replication-failover-capacity-planning',
  title: 'DBA High Availability: Streaming Replication, Automatic Failover & Capacity Planning',
  titleEn: 'DBA High Availability: Streaming Replication, Automatic Failover & Capacity Planning',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani zomwe zimateteza database ikagwa hardware m’data center: Streaming WAL Replication (`Sync` vs `Async`), Automatic Failover (Patroni / Managed HA), Split-Brain prevention, ndi Disk/IOPS capacity planning.',
  introEn: 'Engineer resilient database uptime: Synchronous vs Asynchronous WAL replication tradeoffs, automated leader failover (quorum consensus avoiding Split-Brain), Read-Replica offloading, and disk/IOPS headroom alerts.',
  objectives: ['Kusiyanitsa Synchronous Replication (Zero Data Loss, higher latency) ndi Async Replication.', 'Kumvetsa Split-Brain ndi chifukwa chomwe quorums amafuna odd nodes (3 kapena 5).'],
  objectivesEn: ['Balance RPO=0 synchronous commits against wide-area latency costs.', 'Prevent Split-Brain failover errors using consensus quorum rules.'],
  prerequisites: ['DBA Operations & Pooling'],
  explanationSections: [{ heading: 'Preventing Split-Brain During Primary Failover', headingEn: 'Leader Election Quorums & Sync vs Async Replication', body: 'Ngati ma database servers awiri (Node A ndi Node B) adziganizira kuti aliyense ndi Primary chifukwa cable yaduka (**Split-Brain**), deta imagawikana pawiri! Nthawi zonse gwiritsani ntchito odd number of consensus nodes (`3` kapena `5`) pogwiritsa ntchito Raft/Patroni kuti Primary ikhale IMMODZI yokha!', bodyEn: 'Never auto-failover a 2-node cluster without a third consensus witness—network partitions cause Split-Brain (two active writers corrupting divergence). Odd consensus quorums (`3` nodes -> needs `2` votes) guarantee a single authoritative leader.' }],
  terminology: [{ term: 'Split-Brain', english: 'Dual-Leader Partition Hazard', chichewa: 'Vuto lomwe ma database awiri amachita ngati Primary nthawi imodzi network ikaduka, kuwononga deta.' }],
  syntaxNotes: 'Consensus Quorum = floor(N / 2) + 1 | Use 3 nodes (quorum 2) — never 2 equal nodes without a tiebreaker!',
  syntaxNotesEn: 'Alert when SSD disk utilization crosses 75% (`WAL` + vacuum growth can fill remaining 25% fast during spikes).',
  codeExample: `// Consensus Quorum Validator (Preventing Split-Brain)
function checkQuorum(totalNodes, reachableNodes) {
  const majorityNeeded = Math.floor(totalNodes / 2) + 1;
  const canElectLeader = reachableNodes >= majorityNeeded;
  return { totalNodes, reachableNodes, majorityNeeded, canElectLeader };
}

console.log("3-node cluster with 2 alive:", checkQuorum(3, 2));
console.log("3-node isolated minority (1):", checkQuorum(3, 1));`,
  lineByLine: [{ line: 'Math.floor(totalNodes / 2) + 1', meaning: 'Ikufotokoza majority vote yomwe imatchinga side yaying’ono kupanga leader wina.', meaningEn: 'Computes strict Raft/consensus majority preventing dual leaders on partitions.' }],
  expectedOutput: '{"totalNodes":3,"reachableNodes":2,"majorityNeeded":2,"canElectLeader":true}\n{"totalNodes":3,"reachableNodes":1,"majorityNeeded":2,"canElectLeader":false}',
  practicalDemo: { scenarioTitle: 'Disk Headroom Alert Threshold', scenarioTitleEn: 'Monitoring Database Disk & WAL Headroom', steps: ['Onani pamene alert imalira disk ikafika 78%.'], stepsEn: ['Trigger proactive capacity alerts before disk fills to 100%.'], code: `const usedPct = 78;\nconsole.log(usedPct >= 75 ? "WARNING: Expand volume / archive old partitions now (" + usedPct + "%)" : "OK");` },
  commonMistakes: ['Kuyimitsa disk expansion mpaka ikafika `99%` — Postgres/MySQL ikagwa pa 100% disk full, nthawi zina siingathenso kuyamba popanda rescue!'],
  commonMistakesEn: ['Letting database storage hit 99% full—WAL and temp sort files stall transactions and crash engines completely.'],
  troubleshooting: [{ symptom: 'Two isolated servers accepted conflicting writes after switch failure', cause: 'Manual or 2-node failover without STONITH / quorum witness.', fix: 'Deploy 3-node quorum consensus (Patroni/etcd) and fence old leaders before promoting.' }],
  exercises: [{ prompt: 'Werengerani majority ya 5-node cluster pogwiritsa ntchito `checkQuorum(5, 3)` ndi `checkQuorum(5, 2)`.', solution: `console.log(checkQuorum(5, 3), checkQuorum(5, 2));` }],
  quiz: [{ question: 'Kuti cluster yomwe ili ndi nodes 3 isagwe mu Split-Brain, ikuyenera nodes zingati kuti ikhazikitse Primary leader?', options: ['1', '2 (strict majority)', '3 zokha'], correctIndex: 1, explanation: 'In a 3-node cluster, majority quorum is 2 (`floor(3/2)+1`), ensuring two disconnected sides cannot both form a leader.' }],
  assessment: { title: 'HA Architecture Audit', prompt: 'Fotokozani kusiyana kwa Sync ndi Async Replication pa RPO.', passingCriteria: ['Sync guarantees RPO=0 at write latency cost; Async gives lower latency with small lag RPO'] },
  furtherReading: ['Patroni HA & PostgreSQL Streaming Replication'],
  references: [{ label: 'PostgreSQL High Availability', url: 'https://www.postgresql.org/docs/current/high-availability.html', type: 'Technical Reference' }]
})

const DB_SEC_RBAC_SECRETS_COMPLIANCE = L({
  slug: 'db-security-rbac-secrets-compliance',
  title: 'Database Governance: Secret Rotation, Schema Privilege Separation & Backup Access Control',
  titleEn: 'Database Governance: Secret Rotation, Schema Privilege Separation & Backup Access Control',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kulekanitsa ma accounts mkati mwa database: `migrator_role` (DDL schema changes mu CI yokha), `app_rw_role` (DML runtime yosalola `DROP TABLE`), `readonly_analytics`, ndi short-lived Secret Rotation.',
  introEn: 'Enforce strict Database Governance: separating DDL `migrator` roles from runtime `app_rw` roles (so live web apps can never `DROP TABLE`), read-only reporting roles, automated credential rotation, and encrypted backup access separation.',
  objectives: ['Kulekanitsa `migrator` role ndi `app_rw` role.', 'Kuonetsetsa kuti encrypted backups zili ndi separate KMS decryption keys.'],
  objectivesEn: ['Separate schema-owning migrator credentials from least-privilege runtime app credentials.', 'Enforce encrypted backups and role-based query auditing cleanly.'],
  prerequisites: ['Database Security & SQL Injection'],
  explanationSections: [{ heading: 'Runtime Apps Should Never Own `DROP` or `ALTER` Privileges!', headingEn: 'Role Separation Between CI Migrator & Live App Runtime', body: 'Ngati web app yanu ikulumikiza ndi role ya `app_rw` yomwe ili ndi `SELECT, INSERT, UPDATE, DELETE` ZOKHA (osati `OWNER`, `DROP`, kapena `SUPERUSER`), ngakhale vulnerability itachitika kapena bug mu script, singathe kuwononga table structure kapena kuzimitsa RLS!', bodyEn: 'Never connect runtime web servers as the table owner or superuser. Run schema migrations via CI using a separate `migrator` role, while the live Express/Python API uses a restricted `app_rw` role restricted strictly to DML on explicit tables.' }],
  terminology: [{ term: 'Role Separation', english: 'Privilege Splitting', chichewa: 'Kugawa ma DB users kuti wina apange migrations (CI), wina awerenge/alembe runtime data (App), wina analytics.' }],
  syntaxNotes: 'app_rw: SELECT/INSERT/UPDATE/DELETE only | migrator: DDL in CI only | analytics_ro: SELECT masked views',
  syntaxNotesEn: 'Always store database credentials in Secret Managers/IAM rather than long-lived `.env` files committed anywhere.',
  codeExample: `// Least-Privilege Database Role Policy Matrix
const dbRoles = {
  migrator_ci: { ddl: true, dml: true, usedBy: "CI/CD pipeline migrations only" },
  app_runtime: { ddl: false, dml: true, bypassRls: false, usedBy: "Production Web/API pods" },
  bi_readonly: { ddl: false, dml: false, selectOnly: true, usedBy: "Reporting dashboards" }
};
function canRunDropTable(roleName) {
  return Boolean(dbRoles[roleName]?.ddl);
}
console.log("Can live Web API run DROP TABLE?", canRunDropTable("app_runtime"));
console.log("Can CI migrator run ALTER TABLE?", canRunDropTable("migrator_ci"));`,
  lineByLine: [{ line: 'ddl: false, bypassRls: false', meaning: 'Web API siingathe kuphwanya Row-Level Security kapena kuchotsa matebulo.', meaningEn: 'Guarantees compromised or buggy API code cannot alter schemas or bypass RLS policies.' }],
  expectedOutput: 'Can live Web API run DROP TABLE? false\nCan CI migrator run ALTER TABLE? true',
  practicalDemo: { scenarioTitle: 'Secret Rotation Dual-Credential Window', scenarioTitleEn: 'Zero-Downtime Database Password Rotation', steps: ['Onani momwe rotated credential `db_user_v2` ikugwirira ntchito isanachotse `v1`.'], stepsEn: ['Trace seamless two-slot password rotation without dropping live connections.'], code: `const activeCredentials = ["app_rw_slot_a", "app_rw_slot_b"];\nconsole.log("Zero-downtime rotation step: Update app to slot_b -> verify traffic -> revoke slot_a.");` },
  commonMistakes: ['Kupereka `GRANT ALL PRIVILEGES ON DATABASE prod TO webapp;` chifukwa cha ulesi pa setup!'],
  commonMistakesEn: ['Granting `ALL PRIVILEGES` or `SUPERUSER` to production application runtime database users.'],
  troubleshooting: [{ symptom: 'App API ignores PostgreSQL Row-Level Security policy completely', cause: 'App connects using the table owner or `BYPASSRLS` / superuser account.', fix: 'Connect runtime API as a non-owner role with `NOBYPASSRLS` and `FORCE ROW LEVEL SECURITY`.' }],
  exercises: [{ prompt: 'Yesani `canRunDropTable("bi_readonly")` ndikuona yankho.', solution: `console.log(canRunDropTable("bi_readonly"));` }],
  quiz: [{ question: 'Chifukwa chiyani web API iyenera kulumikiza ndi role yosalola `BYPASSRLS` kapena table ownership?', options: ['Imasankha CSS', 'Mu PostgreSQL, ma table owners ndi superusers amadumphira Row-Level Security policies zokha!', 'Imawonjezera RAM'], correctIndex: 1, explanation: 'Table owners bypass RLS by default unless `FORCE ROW LEVEL SECURITY` is set and a restricted runtime role is used.' }],
  assessment: { title: 'Governance Audit', prompt: 'Fotokozani chifukwa chomwe `migrator_ci` ndi `app_runtime` zimalekanitsidwira.', passingCriteria: ['Prevents live runtime bugs/exploits from executing destructive DDL or disabling RLS'] },
  furtherReading: ['PostgreSQL Role Management & Principle of Least Privilege'],
  references: [{ label: 'PostgreSQL Database Roles', url: 'https://www.postgresql.org/docs/current/user-manag.html', type: 'Technical Reference' }]
})

export const DATABASES_EXPANDED_PATCHES = {
  'database-fundamentals': {
    extraModules: [
      {
        id: 'dbf-mod-core',
        tier: 'Beginner',
        title: 'Gawo 1: Maziko a Databases — Tables, Primary Keys, Foreign Keys & ACID',
        titleEn: 'Module 1: Database Foundations — Tables, Keys, Integrity & ACID',
        summary: 'Relational tables, primary/foreign key constraints & ACID transaction rules.',
        summaryEn: 'Relational modeling, referential keys, and ACID durability basics.',
        lessons: ['tables-keys-acid', DB_THREE_VALUED_NULL_CONSTRAINTS]
      },
      {
        id: 'dbf-mod-models',
        tier: 'Intermediate',
        title: 'Gawo 2: Relational vs NoSQL, SQL Views, Indexes & CAP Theorem',
        titleEn: 'Module 2: Storage Tradeoffs — SQL vs NoSQL, Views, B+Tree Cost & CAP Theorem',
        summary: 'Read/write index amplification, SQL/Materialized Views, CAP/PACELC & polyglot workloads.',
        summaryEn: 'Relational vs NoSQL engines, Materialized Views, index write cost, and CAP theorem.',
        lessons: [DB_RELATIONAL_SQL_NOSQL, DB_VIEWS_INDEXES_READ_SCALE]
      },
      {
        id: 'dbf-mod-concurrency',
        tier: 'Advanced',
        title: 'Gawo 3: Transactions, Isolation Levels & Optimistic vs Pessimistic Locking',
        titleEn: 'Module 3: Concurrency Control — ACID Isolation & Optimistic CAS Locks',
        summary: 'Eliminating lost updates with `WHERE version = $v` & atomic updates.',
        summaryEn: 'Preventing concurrent race conditions with isolation levels and CAS locks.',
        lessons: [DB_ACID_TRANSACTIONS_LOCKS]
      },
      {
        id: 'dbf-mod-internals',
        tier: 'Professional',
        title: 'Gawo 4: Storage Engines — Write-Ahead Logging (WAL), Pages & OLTP vs OLAP',
        titleEn: 'Module 4: Storage Internals — WAL Crash Recovery, 8KB Pages & OLTP vs OLAP',
        summary: 'Buffer pools, WAL append logs, crash recovery & row vs columnar architectures.',
        summaryEn: 'Heap pages, Write-Ahead Logging durability, and OLTP vs OLAP tradeoffs.',
        lessons: ['wal-and-oltp-vs-olap']
      }
    ]
  },

  sql: {
    extraModules: [
      {
        id: 'sql-mod-select',
        tier: 'Beginner',
        title: 'Gawo 1: SQL Querying Basics — `SELECT`, `WHERE`, `ORDER BY` & `LIMIT`',
        titleEn: 'Module 1: SQL Queries — Filtering, Sorting & Reading Clean Datasets',
        summary: 'Core SQL `SELECT`, comparison filters, boolean operators & clean sorting.',
        summaryEn: 'Querying tables, filtering rows cleanly, and sorting results.',
        lessons: ['select-where', SQL_LEFT_JOIN_FILTER_PATTERNS]
      },
      {
        id: 'sql-mod-dml',
        tier: 'Intermediate',
        title: 'Gawo 2: `CREATE TABLE`, `GROUP BY` Rollups & Safe `INSERT`/`UPDATE`/`DELETE`',
        titleEn: 'Module 2: DDL, Aggregates & Safe DML — Constraints, `GROUP BY` & Guarded Mutations',
        summary: 'Table constraints, `GROUP BY` KPIs & strict `WHERE`-guarded row mutations.',
        summaryEn: 'Constraints, grouped KPI aggregations, and transaction-guarded SQL updates.',
        lessons: [SQL_CRUD_DDL_CONSTRAINTS, SQL_AGGREGATION_ROLLUPS_DDL]
      },
      {
        id: 'sql-mod-joins',
        tier: 'Advanced',
        title: 'Gawo 3: `INNER`/`LEFT JOIN`, `GROUP BY`, Aggregates & Multi-Table Reporting',
        titleEn: 'Module 3: Relational Joins — `INNER`/`LEFT JOIN`, `LIKE`/`IN`, `GROUP BY` & Rollups',
        summary: 'Combining tables accurately, avoiding NULL join traps & summary aggregates.',
        summaryEn: 'Combining normalized tables cleanly with `JOIN` and `GROUP BY` aggregations.',
        lessons: ['joins-and-aggregations', SQL_SUBQUERIES_VIEWS_INDEXES]
      },
      {
        id: 'sql-mod-analytics',
        tier: 'Professional',
        title: 'Gawo 4: Advanced SQL — CTEs (`WITH`) & Window Functions (`RANK`, `OVER`)',
        titleEn: 'Module 4: Senior SQL — Readable CTEs & Analytical Window Functions (`RANK`, `SUM OVER`)',
        summary: 'Non-collapsing rankings, running totals & clean modular query pipelines.',
        summaryEn: 'CTEs and analytical Window Functions for rankings, cohorts, and running totals.',
        lessons: ['window-functions-and-ctes']
      }
    ]
  },

  mysql: {
    extraModules: [
      {
        id: 'mysql-mod-types',
        tier: 'Beginner',
        title: 'Gawo 1: MySQL Core — `utf8mb4`, `DECIMAL` Currency & Grouped Queries',
        titleEn: 'Module 1: MySQL Basics — `utf8mb4`, Exact `DECIMAL` Types & Aggregations',
        summary: 'Full 4-byte `utf8mb4`, exact `DECIMAL(12,2)` math & `GROUP BY` analytics.',
        summaryEn: 'MySQL character sets, exact fixed-point currency math, and grouped queries.',
        lessons: [MYSQL_QUERIES_TYPES]
      },
      {
        id: 'mysql-mod-schemas',
        tier: 'Intermediate',
        title: 'Gawo 2: MySQL Schemas, Strict Constraints & `InnoDB` Design',
        titleEn: 'Module 2: Schema Design — `InnoDB` Engine, Constraints & Strict Mode',
        summary: '`STRICT_TRANS_TABLES`, foreign keys, unique constraints & relational layout.',
        summaryEn: 'Designing durable `InnoDB` schemas with strict mode constraints.',
        lessons: ['mysql-schemas-constraints', MYSQL_CHARSETS_DATES_STRINGS]
      },
      {
        id: 'mysql-mod-locks',
        tier: 'Advanced',
        title: 'Gawo 3: MySQL Scale — `REPEATABLE READ` Gap Locks, Deadlocks & Replicas',
        titleEn: 'Module 3: MySQL Concurrency — InnoDB Gap Locks, Deadlocks & Read Replicas',
        summary: 'Ordered PK locking preventing deadlocks & replica lag routing.',
        summaryEn: 'Preventing InnoDB deadlocks via ordered row locks and replica routing.',
        lessons: [MYSQL_REPL_TRANSACTIONS]
      },
      {
        id: 'mysql-mod-innodb',
        tier: 'Professional',
        title: 'Gawo 4: InnoDB Internals — `EXPLAIN`, Keyset Seek & Covering Index Scans',
        titleEn: 'Module 4: InnoDB Internals — `EXPLAIN` Plans, Keyset Seek & Covering Scans',
        summary: 'Clustered B+Tree PKs, reading `EXPLAIN` & replacing deep `OFFSET` scans.',
        summaryEn: 'Clustered primary keys, MySQL `EXPLAIN` tuning, and `O(log n)` keyset seek.',
        lessons: ['innodb-indexes-and-covering-scans', MYSQL_SLOW_LOG_EXPLAIN_LIMITS]
      }
    ]
  },

  postgresql: {
    extraModules: [
      {
        id: 'pg-mod-indexing',
        tier: 'Beginner',
        title: 'Gawo 1: PostgreSQL Core — Types (`IDENTITY`), Analytics & B-Tree Indexes',
        titleEn: 'Module 1: PostgreSQL Core — Modern Types, Constraints & Index Foundations',
        summary: '`GENERATED ALWAYS AS IDENTITY`, clean querying & foundational indexing.',
        summaryEn: 'Modern Postgres types, analytical summaries, and clean indexing.',
        lessons: ['postgresql-analytics-indexing', PG_UPSERT_RETURNING_ARRAYS]
      },
      {
        id: 'pg-mod-jsonb',
        tier: 'Intermediate',
        title: 'Gawo 2: PostgreSQL Power — `JSONB` + `GIN`, Partial Indexes & Window Functions',
        titleEn: 'Module 2: Postgres Superpowers — `JSONB` + `GIN`, Partial Indexes & Windows',
        summary: 'Binary `JSONB`, filtered partial indexes & cumulative analytics.',
        summaryEn: 'Indexing `JSONB` with `GIN`, space-saving Partial Indexes, and Window Functions.',
        lessons: [PG_JSONB_GIN_CTES]
      },
      {
        id: 'pg-mod-scale',
        tier: 'Advanced',
        title: 'Gawo 3: Enterprise Postgres — Partitioning, `BRIN` & `SKIP LOCKED` Queues',
        titleEn: 'Module 3: Postgres at Scale — Partitioning, `BRIN` & `SKIP LOCKED` Concurrency',
        summary: 'Dropping old partitions in 5ms, `BRIN` indexes & `SKIP LOCKED` worker queues.',
        summaryEn: 'Monthly partitioning, `BRIN` indexes, `SKIP LOCKED` job queues, and `40001` retries.',
        lessons: [PG_PARTITIONING_ADVISORY_REPL, PG_TRANSACTIONS_LISTEN_LOCKING]
      },
      {
        id: 'pg-mod-internals',
        tier: 'Professional',
        title: 'Gawo 4: PostgreSQL Internals — MVCC Snapshots, `VACUUM` & `EXPLAIN ANALYZE`',
        titleEn: 'Module 4: PostgreSQL Internals — MVCC, Autovacuum Bloat & `EXPLAIN (ANALYZE, BUFFERS)`',
        summary: 'Tuple versions (`xmin`/`xmax`), dead tuple cleanup & query plan tuning.',
        summaryEn: 'MVCC concurrency, autovacuum tuning, and reading `EXPLAIN (ANALYZE, BUFFERS)`.',
        lessons: ['pg-mvcc-vacuum-and-explain']
      }
    ]
  },

  sqlite: {
    extraModules: [
      {
        id: 'sqlite-mod-core',
        tier: 'Beginner',
        title: 'Gawo 1: SQLite Offline-First Architecture for Mobile & Desktop Apps',
        titleEn: 'Module 1: Embedded SQLite — Local-First Apps & Zero-Server Setup',
        summary: 'Single-file database mechanics, ACID safety & embedded client workflows.',
        summaryEn: 'Single-file ACID storage and offline-first sync foundations.',
        lessons: ['sqlite-offline-first', SQLITE_SYNC_QUEUE_OFFLINE_PATTERNS]
      },
      {
        id: 'sqlite-mod-fts',
        tier: 'Intermediate',
        title: 'Gawo 2: Practical Queries, `FTS5` Instant Search & `PRAGMA foreign_keys = ON`',
        titleEn: 'Module 2: SQLite Querying — `FTS5` Full-Text Search & Connection PRAGMAs',
        summary: 'Mobile/edge queries, offline sync queues & mandatory connection PRAGMAs.',
        summaryEn: 'Offline-first sync SQL, `FTS5` search, and enabling foreign keys cleanly.',
        lessons: [SQLITE_FTS_JSON_PRACTICAL]
      },
      {
        id: 'sqlite-mod-strict',
        tier: 'Advanced',
        title: 'Gawo 3: `STRICT` Tables, Calculated Columns & `PRAGMA user_version` Migrations',
        titleEn: 'Module 3: Modern SQLite — `STRICT` Typing, Derived Math & Schema Upgrades',
        summary: 'Preventing flexible type mismatches & safe `PRAGMA user_version` upgrades.',
        summaryEn: '`STRICT` schema enforcement, inventory math queries, and app migrations.',
        lessons: [SQLITE_JSON_GENERATED_MIGRATIONS]
      },
      {
        id: 'sqlite-mod-prod',
        tier: 'Professional',
        title: 'Gawo 4: Production SQLite — WAL Checkpoints, `VACUUM` & Zero `SQLITE_BUSY`',
        titleEn: 'Module 4: Production SQLite — WAL Checkpoints, `VACUUM` & Zero `SQLITE_BUSY`',
        summary: 'Concurrent WAL reads, preventing `-wal` bloat, NFS hazards & online backups.',
        summaryEn: 'WAL mode concurrency, checkpoint starvation fixes, `VACUUM`, and safe backups.',
        lessons: ['sqlite-production-pragmas-wal', SQLITE_WAL_CHECKPOINT_VACUUM]
      }
    ]
  },

  'database-design': {
    extraModules: [
      {
        id: 'dbd-mod-er',
        tier: 'Beginner',
        title: 'Gawo 1: ER Foundations — Entities, Primary Keys & Referential Relationships',
        titleEn: 'Module 1: ER Fundamentals — Modeling Clean Entities & Constraints',
        summary: 'Core relational modeling, entity separation & clean foreign key integrity.',
        summaryEn: 'Entity modeling, primary/foreign key discipline, and domain boundaries.',
        lessons: ['er-relationships']
      },
      {
        id: 'dbd-mod-modeling',
        tier: 'Intermediate',
        title: 'Gawo 2: 1:N & M:N Junction Tables, Price Snapshots & Soft Deletes',
        titleEn: 'Module 2: Schema Patterns — M:N Junction Tables, Snapshots & Soft Deletes',
        summary: 'Composite M:N keys, immutable invoice prices & filtered unique soft-delete indexes.',
        summaryEn: 'Modeling 1:1/1:N/M:N relationships, historical snapshots, and safe soft deletes.',
        lessons: [DB_DESIGN_MODELING_CONSTRAINTS, DBD_POLYMORPHIC_VS_ARC_MODELING]
      },
      {
        id: 'dbd-mod-craft',
        tier: 'Advanced',
        title: 'Gawo 3: Composite Index Ordering (`Equality -> Range`) & Evolvable Lookups',
        titleEn: 'Module 3: Design Craft — Leftmost Composite Indexes, `TIMESTAMPTZ` & Lookups',
        summary: 'Ordering composite indexes correctly, UTC timestamps & lookup/check tables.',
        summaryEn: 'Equality-before-Range index ordering, UTC timestamps, and flexible statuses.',
        lessons: [DB_DESIGN_INDEXES_AUDIT]
      },
      {
        id: 'dbd-mod-enterprise',
        tier: 'Professional',
        title: 'Gawo 4: Immutable Ledgers, Double-Entry Accounting & Multi-Tenancy',
        titleEn: 'Module 4: Enterprise Design — Append-Only Financial Ledgers & Multi-Tenancy',
        summary: 'Zero-overwrite ledgers, constraint checks & tenant isolation patterns.',
        summaryEn: 'Append-only double-entry financial ledgers and tenant-isolated schemas.',
        lessons: ['immutable-ledgers-and-multi-tenancy']
      }
    ]
  },

  'database-normalisation': {
    extraModules: [
      {
        id: 'norm-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: Normalisation Core — Worked 0NF -> 1NF -> 2NF -> 3NF Decomposition',
        titleEn: 'Module 1: Normalisation Foundations — Atomic 1NF, Full-Key 2NF & Worked 3NF Lab',
        summary: 'Atomic cell rules, worked spreadsheet decomposition, eliminating partial & transitive splits.',
        summaryEn: 'Core 1NF/2NF/3NF principles plus live worked SQL schema decomposition.',
        lessons: ['1nf-2nf-3nf', NORM_DECOMPOSITION_WORKED_EXAMPLE]
      },
      {
        id: 'norm-mod-anomalies',
        tier: 'Intermediate',
        title: 'Gawo 2: Update/Delete Anomalies, Transitive Dependencies & 4NF Decomposition',
        titleEn: 'Module 2: Anomaly Prevention — Insert/Update/Delete Traps & 4NF Splits',
        summary: 'Spot contradictory edits, deletion data loss & multi-valued 4NF pairs.',
        summaryEn: 'Identifying write anomalies and decomposing independent multi-valued attributes.',
        lessons: [DB_NORMALISATION_PRACTICAL_NF]
      },
      {
        id: 'norm-mod-keys',
        tier: 'Advanced',
        title: 'Gawo 3: Key Architecture — Natural vs Surrogate & `UUIDv7` Sequential Locality',
        titleEn: 'Module 3: Key Strategy — `UUIDv7` vs Random `UUIDv4` & Immutable Surrogates',
        summary: 'Why random `UUIDv4` fragments B-Trees and how `UUIDv7` fixes write locality.',
        summaryEn: 'Choosing stable surrogate keys and monotonic `UUIDv7` identifiers.',
        lessons: [DB_NORM_KEYS_TRADEOFFS]
      },
      {
        id: 'norm-mod-bcnf',
        tier: 'Professional',
        title: 'Gawo 4: BCNF Strictness & Intentional Read-Optimized Denormalisation',
        titleEn: 'Module 4: BCNF & Strategic Denormalisation (Materialized Views / Rollups)',
        summary: 'Boyce-Codd rules and safe denormalized counters/materialized read tables.',
        summaryEn: 'BCNF integrity plus controlled denormalisation using triggers/materialized views.',
        lessons: ['bcnf-and-strategic-denormalisation']
      }
    ]
  },

  'database-administration': {
    extraModules: [
      {
        id: 'dba-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: Backups, Verify-Restores & Core Query Tuning Foundations',
        titleEn: 'Module 1: DBA Fundamentals — Verified Backups & Baseline Performance Tuning',
        summary: 'Automated backup hygiene, restore testing & foundational memory tuning.',
        summaryEn: 'Reliable backups, restore verification drills, and foundational tuning.',
        lessons: ['backups-and-tuning']
      },
      {
        id: 'dba-mod-ops',
        tier: 'Intermediate',
        title: 'Gawo 2: Connection Pooling (`PgBouncer`), Slow Query Audits & Bloat Control',
        titleEn: 'Module 2: DBA Operations — `PgBouncer` Pools, `pg_stat_statements` & Vacuum',
        summary: 'Pool sizing math, `pg_stat_statements` profiling & autovacuum hygiene.',
        summaryEn: 'Preventing connection exhaustion, ranking slow query bottlenecks, and vacuuming.',
        lessons: [DBA_MONITORING_VACUUM_POOLS, DBA_PARTITIONING_RETENTION_ARCHIVING]
      },
      {
        id: 'dba-mod-ha',
        tier: 'Advanced',
        title: 'Gawo 3: High Availability — Streaming Replication, Quorum & Disk Capacity',
        titleEn: 'Module 3: High Availability — Streaming Replication, Quorum Failover & Capacity',
        summary: 'Raft/Patroni odd-node quorum preventing Split-Brain & 75% disk headroom alerts.',
        summaryEn: 'Sync vs async replication, Split-Brain prevention, and capacity alerts.',
        lessons: [DBA_REPLICATION_CAPACITY_FAILOVER]
      },
      {
        id: 'dba-mod-dr',
        tier: 'Professional',
        title: 'Gawo 4: Zero-Downtime Migrations & Point-in-Time Recovery (PITR)',
        titleEn: 'Module 4: Disaster Recovery — Expand/Contract Migrations & WAL PITR Recovery',
        summary: 'RPO/RTO drills, WAL archiving PITR & lock-safe online DDL migrations.',
        summaryEn: 'Lock-safe schema migrations and automated Point-in-Time Recovery (PITR).',
        lessons: ['zero-downtime-migrations-and-pitr']
      }
    ]
  },

  'database-security': {
    extraModules: [
      {
        id: 'dbsec-mod-sqli',
        tier: 'Beginner',
        title: 'Gawo 1: Parameterized Queries & Defeating SQL Injection Completely',
        titleEn: 'Module 1: SQL Injection Defense — Prepared Statements & Bind Parameters',
        summary: 'Separating SQL structure from untrusted input parameters everywhere.',
        summaryEn: 'Eliminating SQL injection vulnerabilities via parameterized queries.',
        lessons: ['sql-injection-prevention']
      },
      {
        id: 'dbsec-mod-tls',
        tier: 'Intermediate',
        title: 'Gawo 2: Verified TLS (`verify-full`), Password Hashing & Staging PII Masking',
        titleEn: 'Module 2: Defense in Depth — `sslmode=verify-full`, Argon2id & PII Anonymization',
        summary: 'Strict CA/hostname verification & scrubbing real PII out of staging backups.',
        summaryEn: 'Blocking MITM database spoofing, adaptive password hashing, and staging PII masking.',
        lessons: [DB_SECURITY_ENCRYPTION_AUDIT]
      },
      {
        id: 'dbsec-mod-gov',
        tier: 'Advanced',
        title: 'Gawo 3: Privilege Governance, Append-Only Audits & Encrypted Backups',
        titleEn: 'Module 3: Database Governance — Role Separation, Audit Logs & Encrypted Backups',
        summary: 'Blocking runtime `DROP TABLE`, tamper-proof audit logs & encrypted backups.',
        summaryEn: 'Separating DDL/DML roles, append-only audit trails, and encrypted backup keys.',
        lessons: [DB_SEC_RBAC_SECRETS_COMPLIANCE, DBSEC_AUDIT_LOGS_TOKENIZATION_BACKUP]
      },
      {
        id: 'dbsec-mod-rls',
        tier: 'Professional',
        title: 'Gawo 4: Engine-Level Isolation — Row-Level Security (RLS) Policies',
        titleEn: 'Module 4: Engine Security — Row-Level Security (RLS) & Non-Superuser Enforcement',
        summary: 'PostgreSQL RLS policies enforcing tenant isolation directly inside SQL.',
        summaryEn: 'Database-enforced Row-Level Security (RLS) and minimal privilege separation.',
        lessons: ['row-level-security-and-least-privilege']
      }
    ]
  }
}
