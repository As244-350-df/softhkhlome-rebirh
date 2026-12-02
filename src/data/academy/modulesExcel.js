import { createLesson } from './curriculumSchema.js'

const L_DYNAMIC_ARRAYS = createLesson({
  slug: 'excel-dynamic-arrays-xlookup-let-lambda',
  title: 'Dynamic Arrays (`FILTER`, `UNIQUE`, `SORTBY`), `XLOOKUP` & `LET`',
  titleEn: 'Dynamic Arrays (`FILTER`, `UNIQUE`, `SORTBY`), `XLOOKUP` & `LET`',
  level: 'Advanced',
  duration: '34 min',
  sandboxType: 'javascript',
  introduction:
    'Excel yamakono (365/2024+) yasintha kwambiri: formulas monga XLOOKUP, FILTER, UNIQUE, SORTBY, ndi LET zimapanga reports zomwe zimadzisinthira zokha (dynamic spill arrays) popanda kukoka formulas pansi kapena kugwiritsa ntchito VLOOKUP wofooka.',
  introEn:
    'Expert Excel analysts have retired brittle column-index VLOOKUP formulas. Modern Excel runs on XLOOKUP, self-expanding Dynamic Array Spill formulas (FILTER, UNIQUE, SORTBY), and readable modular LET expressions.',
  objectives: [
    'Kugwiritsa ntchito FILTER() + SORTBY() + UNIQUE() popanga live top-performer dashboards.',
    'Kumvetsa chifukwa chomwe XLOOKUP imagonjetsa VLOOKUP (left-lookup, column-insert safety, binary search).',
    'Kupewa volatile formulas (INDIRECT, OFFSET) zomwe zimachedwetsa workbooks zazikulu.'
  ],
  objectivesEn: [
    'Build zero-macro live dashboards using UNIQUE(), FILTER(), and SORTBY() spill ranges (A2#).',
    'Replace VLOOKUP with column-insert-safe XLOOKUP and modular LET() expressions.',
    'Eliminate sluggish workbook recalculation caused by volatile functions and full-column scans.'
  ],
  prerequisites: ['IF Conditional Logic & VLOOKUP Basics'],
  explanationSections: [
    {
      heading: 'Chifukwa Chiyani Akatswiri Anasiya `VLOOKUP` Nakalowa `XLOOKUP`',
      headingEn: 'Why Experts Replaced VLOOKUP with XLOOKUP & Structured Tables',
      body: 'Ngati munthu awonjezera column pakati pa table, VLOOKUP(id, A:D, 4, FALSE) imasweka nthawi yomweyo chifukwa 4 ndi hardcoded! XLOOKUP(id, tbl[ID], tbl[Price], "Not Found") imalozera ku columns zenizeni (structured references) ndipo imathanso kuyang’ana kumanzere.',
      bodyEn:
        'VLOOKUP breaks silently whenever a colleague inserts a column inside the lookup range and cannot search left. XLOOKUP explicitly binds lookup and return columns, supports left/bottom searches, includes built-in Not-Found fallbacks, and offers O(log n) binary search.'
    },
    {
      heading: 'Kugwiritsa Ntchito `LET()` & Spill Reference `#`',
      headingEn: 'Modularizing Formulas with `LET()` & the Spill Operator `#`',
      body: '=LET(sales, FILTER(SalesTbl[Amt], SalesTbl[City]="Lilongwe"), total, SUM(sales), IF(total>100000, total*0.1, 0)) imapewa kubwereza FILTER(...) kawiri ndipo imathamanga 2x.',
      bodyEn:
        'LET binds named intermediate expressions inside a cell formula so expensive lookups or filters calculate only once, while A2# dynamically references the full spilled output range.'
    }
  ],
  terminology: [
    { term: 'Spill Range (#)', english: 'Dynamic Array Spill Reference', chichewa: 'Formula yomwe imadzaza ma cells ambiri okha ndipo ingatchulidwe ndi E2#.' },
    { term: 'Volatile Function', english: 'Always-Recalculating Formula', chichewa: 'Functions monga INDIRECT, OFFSET, TODAY zomwe zimayambitsanso workbook yonse pakusintha kulikonse.' }
  ],
  syntaxNotes: '=SORTBY(FILTER(Tbl, (Tbl[City]="Lilongwe")*(Tbl[Total]>50000)), FILTER(Tbl[Total], ...), -1)',
  syntaxNotesEn: 'Reference Excel Tables (SalesTbl[Col]) instead of A:A so spill/filter operations never scan 1,048,576 empty rows.',
  codeExample: `// Simulating Excel 365 Dynamic Arrays: UNIQUE, FILTER, SORTBY, LET & XLOOKUP
const sales = [
  { id: "S01", city: "Lilongwe", product: "POS Terminal", mwk: 320000 },
  { id: "S02", city: "Blantyre", product: "Barcode Scanner", mwk: 95000 },
  { id: "S03", city: "Lilongwe", product: "Solar Inverter", mwk: 540000 },
  { id: "S04", city: "Mzuzu", product: "Thermal Printer", mwk: 145000 }
];

// =UNIQUE(sales[city])
const uniqueCities = [...new Set(sales.map(r => r.city))];

// =SORTBY(FILTER(sales, sales[city]="Lilongwe"), sales[mwk], -1)
const llwFilteredSorted = sales
  .filter(r => r.city === "Lilongwe")
  .sort((a, b) => b.mwk - a.mwk);

// =XLOOKUP("S03", sales[id], sales[product], "Not Found")
const xlookup = (val, keyCol, retCol, fallback = "Not Found") =>
  (sales.find(r => r[keyCol] === val) || {})[retCol] ?? fallback;

console.log("UNIQUE Cities:", uniqueCities);
console.log("FILTER + SORTBY Lilongwe:", llwFilteredSorted);
console.log("XLOOKUP S03 Product:", xlookup("S03", "id", "product"));`,
  lineByLine: [
    {
      line: '[...new Set(...)]',
      meaning: 'Zofanana ndi =UNIQUE() yotenga mitundu yokha popanda kubwereza.',
      meaningEn: 'Mirrors Excel =UNIQUE() extracting distinct items dynamically.'
    },
    {
      line: 'xlookup("S03", "id", "product")',
      meaning: 'Column-insert-safe lookup yokhala ndi graceful fallback.',
      meaningEn: 'Mirrors XLOOKUP with direct return column binding and custom fallback.'
    }
  ],
  expectedOutput: `UNIQUE Cities: ["Lilongwe","Blantyre","Mzuzu"]
FILTER + SORTBY Lilongwe: [{"id":"S03","city":"Lilongwe","product":"Solar Inverter","mwk":540000},...]
XLOOKUP S03 Product: Solar Inverter`,
  practicalDemo: {
    scenarioTitle: '`SUMPRODUCT` Weighted Average Margin',
    scenarioTitleEn: 'Zero-Helper-Column Weighted Average with SUMPRODUCT',
    steps: ['Senior analysts amagwiritsa ntchito =SUMPRODUCT(Qty, Price)/SUM(Qty) m’malo mwa helper columns.'],
    stepsEn: ['Compute weighted unit average without allocating intermediate revenue rows.'],
    code: `const qty = [10, 5, 2], price = [4500, 12000, 35000];
const weightedAvg = qty.reduce((s, q, i) => s + q * price[i], 0) / qty.reduce((a, b) => a + b, 0);
console.log("Weighted Avg Unit Price (MWK):", Math.round(weightedAvg));`
  },
  commonMistakes: ['Kukoka #SPILL! error chifukwa cell ili m’njira yomwe Dynamic Array ikufuna kudzaza.'],
  commonMistakesEn: ['Leaving values or merged cells inside the spill path, causing #SPILL! errors.'],
  troubleshooting: [
    {
      symptom: '#SPILL! error on FILTER/UNIQUE',
      symptomEn: '#SPILL! error on FILTER/UNIQUE',
      cause: 'Pali mawu kapena merged cell m’dera lomwe array ikufuna kugwera.',
      causeEn: 'Non-empty or merged cells block the dynamic array expansion zone.',
      fix: 'Chotsani zolembazo ndikupatsa space yopanda merged cells.',
      fixEn: 'Clear obstructing cells and unmerge cells beneath the spill formula.'
    }
  ],
  exercises: [
    {
      prompt: 'Sinthani FILTER kuti itenge malonda okha opitilira 140000 MWK m’dziko lonse.',
      promptEn: 'Adjust the filter predicate to return nationwide sales exceeding MWK 140,000.',
      solution: `console.log(sales.filter(r => r.mwk > 140000));`
    }
  ],
  quiz: [
    {
      question: 'Kodi #SPILL! error mu Excel ikutanthauza chiyani?',
      questionEn: 'What triggers a #SPILL! error in modern Excel?',
      options: ['File yawonongeka', 'Dynamic array formula ikuletseredwa kudzaza ma cells chifukwa muli zolemba kapena merged cells m’njira yake', 'Password yolakwika'],
      optionsEn: ['File corruption', 'The spill zone contains obstructing values or merged cells blocking expansion', 'Bad password'],
      correctIndex: 1,
      explanation: 'Clear blocking cells or unmerge the target spill range so the array expands cleanly.',
      explanationEn: 'Spill formulas need unobstructed cells below/right to populate their returned rows/columns.'
    }
  ],
  assessment: {
    title: 'Formula Upgrade Audit',
    titleEn: 'XLOOKUP + LET Migration Audit',
    prompt: 'Fotokozani zifukwa zitatu zomwe XLOOKUP + LET zimagonjetsera legacy VLOOKUP.',
    promptEn: 'Explain three technical advantages of XLOOKUP + LET over legacy VLOOKUP.',
    passingCriteria: ['Column-insert safety', 'Left lookup & native fallback', 'Single evaluation via LET'],
    passingCriteriaEn: ['Insert-column immunity', 'Bi-directional lookup & missing fallback', 'LET performance reuse']
  },
  furtherReading: ['Microsoft Support: Dynamic Array Formulas & XLOOKUP'],
  references: [{ label: 'Microsoft Excel Functions Reference', url: 'https://support.microsoft.com/en-us/excel', type: 'Technical Reference' }]
})

const L_POWER_PIVOT_DAX = createLesson({
  slug: 'excel-power-query-power-pivot-dax-modeling',
  title: 'Power Pivot Star Schema & DAX Measures (`CALCULATE`, `SUMX`, Time Intelligence)',
  titleEn: 'Power Pivot Star Schema & DAX Measures (`CALCULATE`, `SUMX`, Time Intelligence)',
  level: 'Professional',
  duration: '36 min',
  sandboxType: 'javascript',
  introduction:
    'Pamene Excel ikuyenera kusanthula 500,000+ rows zochokera m’mabizinesi kapena mabanki, ma VLOOKUP amafa. Power Pivot (VertiPaq engine) imasunga deta mu Star Schema ndipo DAX Measures (`CALCULATE`, `DIVIDE`, `SUMX`, `TOTALYTD`) zimawerengera zotsatira masekondi ake!',
  introEn:
    'Standard worksheets choke past 100k VLOOKUP rows. Power Pivot’s columnar VertiPaq engine compresses millions of rows into a Star Schema Data Model powered by reusable DAX Measures (`CALCULATE`, `ALL`, `SUMX`, Time Intelligence).',
  objectives: [
    'Kumanga Star Schema (Fact Table + Dimension Tables) m’malo mwa Giant Flat Sheet.',
    'Kusiyanitsa Row Context ndi Filter Context mkati mwa DAX.',
    'Kugwiritsa ntchito `CALCULATE()`, `ALL()`, `SUMX()`, ndi `SAMEPERIODLASTYEAR()`.'
  ],
  objectivesEn: [
    'Design clean 1-to-Many Star Schemas separating Fact events from Dimension attributes.',
    'Explain DAX Row Context vs Filter Context and Context Transition inside `CALCULATE`.',
    'Write Time Intelligence (`TOTALYTD`, `SAMEPERIODLASTYEAR`) and safe ratio (`DIVIDE`) measures.'
  ],
  prerequisites: ['Power Query ETL & M Language'],
  explanationSections: [
    {
      heading: 'Row Context vs Filter Context & Mphamvu ya `CALCULATE()`',
      headingEn: 'Understanding DAX Filter Context, Iterators (`SUMX`) & `CALCULATE()`',
      body: 'SUMX(FactSales, FactSales[Qty] * FactSales[UnitPrice]) imayenda mzere uliwonse kenako nkuphatikiza popanda kupanga calculated column yowononga RAM! CALCULATE([Total Sales], ALL(DimCity)) imachotsa filter ya city kuti muwerengere % of National Sales nthawi zonse.',
      bodyEn:
        'Iterator functions like `SUMX` compute line-by-line totals dynamically in memory without bloating saved workbook RAM via stored calculated columns. `CALCULATE()` alters the active Pivot/Chart Filter Context cleanly for parent ratios and Year-over-Year growth.'
    }
  ],
  terminology: [
    { term: 'Star Schema', english: 'Dimensional Fact/Dim Model', chichewa: 'Kapangidwe ka Data Model komwe Fact table ili pakati ikulumikizidwa 1:Many ku Dimension tables (Date, City, Product).' },
    { term: 'DAX CALCULATE', english: 'Filter Context Modifier', chichewa: 'Function yamphamvu ya Power Pivot yomwe imasintha kapena kuchotsa ma filters pa Pivot evaluation.' }
  ],
  syntaxNotes: '% of Total := DIVIDE([Total Sales], CALCULATE([Total Sales], ALL(DimCity[City])))',
  syntaxNotesEn: 'Always wrap division in DAX `DIVIDE(num, den, 0)` and mark a continuous Calendar table via "Mark as Date Table".',
  codeExample: `// Simulating DAX SUMX + CALCULATE([Sales], ALL(City)) Star Schema Report
const factSales = [
  { city: "Lilongwe", qty: 120, unitPrice: 15000 },
  { city: "Blantyre", qty: 90, unitPrice: 15000 },
  { city: "Mzuzu", qty: 40, unitPrice: 15000 }
];

const totalNationalSales = factSales.reduce((s, r) => s + r.qty * r.unitPrice, 0);
const daxShareReport = factSales.map(r => {
  const citySales = r.qty * r.unitPrice;
  const pctOfNational = ((citySales / totalNationalSales) * 100).toFixed(1) + "%";
  return { city: r.city, citySalesMwk: citySales, daxPctOfNational: pctOfNational };
});

console.log("DAX % of All Cities Report:", daxShareReport);`,
  lineByLine: [
    {
      line: 'citySales / totalNationalSales',
      meaning: 'Zofanana ndi DIVIDE([Sales], CALCULATE([Sales], ALL(City))) mu Power Pivot.',
      meaningEn: 'Mirrors `DIVIDE([Sales], CALCULATE([Sales], ALL(DimCity)))` across drill-down slices.'
    }
  ],
  expectedOutput: `DAX % of All Cities Report: [{"city":"Lilongwe","citySalesMwk":1800000,"daxPctOfNational":"48.6%"},...]`,
  practicalDemo: {
    scenarioTitle: 'Time Intelligence: Year-over-Year Growth Simulation',
    scenarioTitleEn: 'DAX YoY Growth (`SAMEPERIODLASTYEAR`)',
    steps: ['Pezani Current Year vs Prior Year sales.', 'Gwiritsani ntchito `DIVIDE(CY - PY, PY, 0)`.'],
    stepsEn: ['Compare CY vs PY revenues.', 'Compute YoY % safely with zero division guard.'],
    code: `const cy = 4850000, py = 4100000;
const yoyPct = py === 0 ? 0 : (((cy - py) / py) * 100).toFixed(1);
console.log("YoY Growth:", yoyPct + "%");`
  },
  commonMistakes: ['Kugwiritsa ntchito `/` m’malo mwa `DIVIDE(num, den, 0)` mu DAX (zimapanga `#Infinity` / `NaN`).'],
  commonMistakesEn: ['Using raw `/` instead of `DIVIDE()`, and enabling bidirectional relationships everywhere (creating ambiguous filter paths).'],
  troubleshooting: [
    {
      symptom: 'Time Intelligence (YTD/YoY) returns blank or wrong totals',
      symptomEn: 'TOTALYTD / SAMEPERIODLASTYEAR returns blank rows',
      cause: 'Date column ili ndi gaps kapena sinayikidwe monga Dedicated Marked Date Table.',
      causeEn: 'The Fact date column was used directly or the Calendar table lacks contiguous dates without "Mark as Date Table".',
      fix: 'Pangani Continuous Calendar Dimension Table ndikuyika "Mark as Date Table".',
      fixEn: 'Build an unbroken Calendar table (`CALENDARAUTO`) and select Design -> Mark as Date Table.'
    }
  ],
  exercises: [
    {
      prompt: 'Onjezerani "Zomba" yokhala ndi qty: 50, unitPrice: 15000 ku factSales ndikuona shares zatsopano.',
      promptEn: 'Append Zomba (qty 50, unitPrice 15000) to factSales and inspect updated shares.',
      solution: `factSales.push({ city: "Zomba", qty: 50, unitPrice: 15000 });\nconst tot = factSales.reduce((s, r) => s + r.qty * r.unitPrice, 0);\nconsole.log(factSales.map(r => r.city + ": " + ((r.qty*r.unitPrice/tot)*100).toFixed(1) + "%"));`
    }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani ma DAX experts amakonda `SUMX` Measure m’malo mwa Calculated Column ya `Qty * Price`?',
      questionEn: 'Why do DAX experts prefer a `SUMX` Measure over storing a `Qty * Price` Calculated Column?',
      options: ['Calculated columns amatenga RAM ndi disk file size zambiri; Measures amawerengedwa on-the-fly malinga ndi Filter Context', 'SUMX imapanga ma charts okha', 'Calculated columns sagwira ntchito pa numbers'],
      optionsEn: ['Measures evaluate dynamically per filter context without storing bulky pre-computed column values in RAM', 'SUMX draws charts', 'Columns reject numbers'],
      correctIndex: 0,
      explanation: 'Explicit Measures compress nothing extra into the model and adapt cleanly to any Pivot filter granularity.',
      explanationEn: 'Measures consume minimal RAM and aggregate accurately across arbitrary Pivot slices.'
    }
  ],
  assessment: {
    title: 'Star Schema & Measure Design',
    titleEn: 'Star Schema & DAX Measures Review',
    prompt: 'Fotokozani kusiyana kwa Implicit vs Explicit Measures ndi chifukwa chake Explicit Measures ndi ofunika.',
    promptEn: 'Compare Implicit Pivot aggregations vs Explicit DAX Measures.',
    passingCriteria: ['Filter Context reusability', 'Composability across other measures'],
    passingCriteriaEn: ['Reusability inside downstream CALCULATE formulas', 'Predictable formatting & auditing']
  },
  furtherReading: ['SQLBI DAX Guide & Microsoft Power Pivot Documentation'],
  references: [{ label: 'Microsoft DAX Reference', url: 'https://learn.microsoft.com/en-us/dax/', type: 'Technical Reference' }]
})

export const EXCEL_MASTERY_PATCH = {
  en: {
    title: 'Microsoft Excel',
    chichewaTitle: 'Microsoft Excel Expert: Dynamic Arrays, Power Query, DAX, VBA & Financial Modeling (8 Modules)',
    tagline: 'Go from cell basics to Top 1% Excel mastery: Dynamic Arrays, LAMBDA, Power Query M, Power Pivot DAX, VBA Automation & Financial Modeling.',
    description:
      'Complete 8-module Microsoft Excel curriculum spanning basic SUM/IF/Pivot Tables through Top-1% Senior Analyst & Automation skills: Dynamic Arrays (`FILTER`, `UNIQUE`, `SORTBY`, `XLOOKUP`, `LET`), Custom Recursive `LAMBDA`/`MAP`/`REDUCE`, Power Query ETL & M Language, Power Pivot Star Schemas & DAX (`CALCULATE`, `SUMX`), **Excel VBA Automation & Office Scripts** (Variant Array bulk loops, Dictionary lookups, Error Handling, Events), 3-Statement FAST Modeling, and Solver Optimization.',
    objectives: [
      'Replace legacy lookups with column-insert-safe XLOOKUP, Dynamic Array Spills (FILTER/UNIQUE/SORTBY), LET & custom LAMBDA.',
      'Automate dirty ERP/CSV ingestion via Power Query (M Language) & Query Folding without manual copy-paste.',
      'Build multi-million-row Star Schemas in Power Pivot and write DAX Measures (CALCULATE, SUMX, Time Intelligence).',
      'Automate repetitive workflows cleanly using Excel VBA (Option Explicit, Variant Arrays, Dictionary, Error Handling) & TypeScript Office Scripts.'
    ],
    prerequisites: ['Computer Literacy'],
    capstoneTitle: 'Automated Multi-Branch Retail ERP, VBA Batch Processor & Sensitivity Model',
    capstoneScenario:
      'Ingest Lilongwe/Blantyre/Mzuzu CSV exports via Power Query M, model margins in Power Pivot DAX, build a fast VBA Variant-Array reconciliation macro with full error rollback, and stress-test prices via 2-way sensitivity & Solver.',
    capstoneRequirements: [
      'Dynamic Array spill dashboards & zero hardcoded formula constants',
      'Power Query Unpivot + Star Schema DAX Measures (CALCULATE / DIVIDE)',
      'Production VBA Macro using Option Explicit, Variant Arrays, and ScreenUpdating cleanup'
    ]
  },
  expertPillars: [
    {
      pillarNy: '1. Modern Dynamic Arrays, XLOOKUP, LET & Custom LAMBDA',
      pillarEn: '1. Modern Dynamic Arrays, XLOOKUP, LET & Custom LAMBDA',
      topicsNy: [
        'Dynamic Arrays (`#` Spill): FILTER, UNIQUE, SORTBY, VSTACK, CHOOSECOLS',
        'XLOOKUP (Binary Search, Left/2D Lookups) & SUMPRODUCT Weighted Averages',
        'LET Local Variables + Custom Recursive LAMBDA / MAP / REDUCE / SCAN'
      ],
      topicsEn: [
        'Dynamic Array Spill Engine (`#`): FILTER, UNIQUE, SORTBY, VSTACK, CHOOSECOLS',
        'XLOOKUP (Binary Search, Reverse Lookups) & SUMPRODUCT Multi-Criteria',
        'LET Modularization + Reusable Recursive LAMBDA, MAP, REDUCE & BYROW'
      ]
    },
    {
      pillarNy: '2. Power Query (M Language) & Power Pivot (Star Schema + DAX)',
      pillarEn: '2. Power Query (M Language) & Power Pivot (Star Schema + DAX)',
      topicsNy: [
        'Power Query ETL: Unpivot Cross-Tabs, Merge/Append, Query Folding & M Code',
        'Power Pivot Star Schema (Fact vs Dimension Tables, Dedicated Date Table)',
        'DAX Measures: Row vs Filter Context, CALCULATE, ALL, SUMX & TOTALYTD'
      ],
      topicsEn: [
        'Power Query ETL & M Language: Table.TransformColumns, NestedJoin, Query Folding',
        'Power Pivot Star Schemas & Avoiding Bidirectional Trap',
        'DAX Engine: CALCULATE, Context Transition, Iterators (SUMX) & Time Intelligence'
      ]
    },
    {
      pillarNy: '3. Excel VBA Automation, Office Scripts & Financial Modeling',
      pillarEn: '3. Excel VBA Automation, Office Scripts & Financial Modeling',
      topicsNy: [
        'Excel VBA Automation: Option Explicit, Workbook/Range Model, Dynamic LastRow',
        '100x Fast VBA: Variant Array Bulk Read/Write, Scripting.Dictionary, On Error Rollback',
        'TypeScript Office Scripts + FAST 3-Statement Financial Modeling, 2-Way Data Tables & Solver'
      ],
      topicsEn: [
        'Excel VBA Object Model: Option Explicit, Range vs Cells, With Blocks, Dynamic LastRow',
        'High-Speed VBA: Variant Array Batch Processing, Dictionary Hash Lookups & Error Handling',
        'Office Scripts (TypeScript) + Audit-Proof Financial Modeling, Data Tables & Linear Solver'
      ]
    }
  ],
  extraModules: [
    {
      id: 'excel-mod-1-basics',
      tier: 'Beginner',
      title: 'Gawo 1: Maziko a Excel, Cell References & Basic Formulas',
      titleEn: 'Module 1: Worksheet Foundations, Cell References & Core Formulas',
      summary: 'Rows, columns, ranges (B2:B10), SUM, AVERAGE, MIN, MAX, ndi currency formatting.',
      summaryEn: 'Master cell addressing, ranges, Formula Bar mechanics, and foundational aggregation functions.',
      lessons: ['cells-and-basic-formulas']
    },
    {
      id: 'excel-mod-2-logic',
      tier: 'Beginner',
      title: 'Gawo 2: Zisankho (=IF, =COUNTIF, =SUMIF) & $ Absolute Cells',
      titleEn: 'Module 2: Conditional Logic (=IF, =COUNTIF, =SUMIF) & Absolute ($) Anchors',
      summary: 'Logical branching, conditional counting/summing, ndi locking tax/VAT rates ndi $C$1.',
      summaryEn: 'Apply conditional calculations and master Relative vs Mixed vs Absolute ($C$1) references.',
      lessons: ['if-and-conditional-logic']
    },
    {
      id: 'excel-mod-3-lookup',
      tier: 'Intermediate',
      title: 'Gawo 3: Legacy Lookups (VLOOKUP), Data Validation & Tables',
      titleEn: 'Module 3: Classic Lookups (VLOOKUP), Dropdown Data Validation & Sorting',
      summary: 'Kugwiritsa ntchito exact-match lookups, Data Validation dropdown lists, ndi Sorting/Filtering.',
      summaryEn: 'Build validated input forms with dropdowns and retrieve tabular price lists cleanly.',
      lessons: ['vlookup-and-data-validation']
    },
    {
      id: 'excel-mod-4-pivots',
      tier: 'Intermediate',
      title: 'Gawo 4: Excel Tables (Ctrl+T), Pivot Tables & Business Charts',
      titleEn: 'Module 4: Structured Excel Tables, Pivot Tables & Executive Charts',
      summary: 'Kusandutsa ranges kukhala Ctrl+T Tables, Pivot summaries, ndi Charts zamalonda.',
      summaryEn: 'Summarize thousands of transactions instantly using Structured Tables, PivotTables, and Charts.',
      lessons: ['pivot-tables-and-charts']
    },
    {
      id: 'excel-mod-5-modern-arrays',
      tier: 'Advanced',
      title: 'Gawo 5: Modern Excel 365 Engine — XLOOKUP, Dynamic Arrays, LET & LAMBDA',
      titleEn: 'Module 5: Modern Dynamic Arrays, XLOOKUP, LET & Functional LAMBDA',
      summary: 'FILTER, UNIQUE, SORTBY, XLOOKUP, SUMPRODUCT, LET variables, ndi custom recursive LAMBDA / MAP / REDUCE.',
      summaryEn: 'Master zero-VBA dynamic spill dashboards, XLOOKUP, LET, and custom LAMBDA higher-order functions.',
      lessons: [
        L_DYNAMIC_ARRAYS,
        createLesson({
          slug: 'excel-custom-lambda-map-reduce-spill',
          title: 'Functional Excel: Custom `LAMBDA`, `MAP`, `REDUCE`, `SCAN` & `VSTACK`',
          titleEn: 'Functional Excel: Custom `LAMBDA`, `MAP`, `REDUCE`, `SCAN` & `VSTACK`',
          level: 'Advanced',
          duration: '32 min',
          sandboxType: 'javascript',
          introduction:
            'Kodi mukudziwa kuti tsopano mutha kupanga Excel functions zanu zatsopano (monga `=MWK_TAX(salary)`) popanda kulemba VBA macro iliyonse? `LAMBDA`, `MAP`, `REDUCE`, `BYROW`, ndi `VSTACK` zimabweretsa functional programming mkati mwa Excel Name Manager!',
          introEn:
            'Modern Excel turns the formula bar into a Turing-complete functional language: write reusable custom functions in Name Manager via `LAMBDA`, iterate rows dynamically with `BYROW`/`MAP`, compute running balances via `SCAN`, and combine sheets with `VSTACK`.',
          objectives: [
            'Kupanga named `LAMBDA(param1, param2, calculation)` functions mu Name Manager.',
            'Kugwiritsa ntchito `BYROW()`, `MAP()`, ndi `SCAN()` posintha ma spill arrays popanda kukoka formulas.',
            'Kugwiritsa ntchito `VSTACK()` ndi `HSTACK()` kuphatikiza ma sheets angapo.'
          ],
          objectivesEn: [
            'Define reusable parameterised functions in Name Manager using `LAMBDA(...)`.',
            'Process dynamic spill arrays cleanly with `MAP`, `BYROW`, `REDUCE`, and running-balance `SCAN`.',
            'Stack multi-branch tables dynamically using `VSTACK`, `HSTACK`, and `CHOOSECOLS`.'
          ],
          prerequisites: ['Dynamic Arrays, XLOOKUP & LET'],
          explanationSections: [
            {
              heading: 'Kupanga Custom Reusable Functions pogwiritsa ntchito `LAMBDA`',
              headingEn: 'Creating Zero-Macro Custom Functions via `LAMBDA` + Name Manager',
              body: 'Yambani ndi kuyesa mu cell: `=LAMBDA(pay, IF(pay<=150000, 0, (pay-150000)*0.25))(280000)`. Mukatsimikizira kuti ikugwira ntchito, ikani mu Formulas -> Name Manager monga `CALC_PAYE`. Kenako sheet iliyonse ingathe kulemba `=CALC_PAYE(B2)`!',
              bodyEn:
                'Always test a `LAMBDA` in a cell first by appending trailing test arguments `=LAMBDA(x, x*1.165)(1000)`, then save the definition into Formulas -> Name Manager as a global workbook function reusable anywhere with autocomplete.'
            },
            {
              heading: 'Running Ledger Balances Popanda Kukoka pogwiritsa ntchito `SCAN`',
              headingEn: 'Auto-Expanding Running Totals Using `SCAN(0, Amounts, LAMBDA(acc, v, acc+v))`',
              body: '`=SCAN(0, B2:B10, LAMBDA(balance, txn, balance + txn))` imatulutsa running balance ya array yonse nthawi imodzi ngati spill range — ikaphatikizidwa ndi Excel Table, ikula yokha pamene rows zikuchuluka!',
              bodyEn:
                'Instead of dragging `=C1+B2` down 500 rows (which breaks on row deletions), `SCAN` folds an accumulator over an entire range in one dynamic spill formula.'
            }
          ],
          terminology: [
            { term: 'LAMBDA', english: 'User-Defined Formula Function', chichewa: 'Njira yopangira formula yanu yanu mu Name Manager popanda VBA macros (.xlsx safe).' },
            { term: 'SCAN / REDUCE', english: 'Dynamic Array Accumulators', chichewa: 'Ma functions omwe amaphatikiza ma values motsatana (SCAN imabwezera intermediate running balances).' }
          ],
          syntaxNotes: '=SCAN(0, Txns[Amount], LAMBDA(acc, x, acc + x)) | =VSTACK(LilongweTbl, BlantyreTbl)',
          syntaxNotesEn: 'Use LAMBDA + BYROW/SCAN/REDUCE to keep files `.xlsx` macro-free while automating dynamic array aggregations.',
          codeExample: `// Simulating Excel 365 SCAN (Running Balance), MAP, VSTACK & Custom LAMBDA
const llwRows = [{ branch: "LLW", net: 45000 }, { branch: "LLW", net: -12000 }];
const btRows = [{ branch: "BT", net: 68000 }];

// =VSTACK(llwRows, btRows)
const stacked = [...llwRows, ...btRows];

// =SCAN(0, stacked[net], LAMBDA(acc, x, acc + x))
const SCAN = (init, arr, fn) => {
  let acc = init;
  return arr.map(v => {
    acc = fn(acc, v);
    return acc;
  });
};

const runningBalances = SCAN(0, stacked.map(r => r.net), (acc, v) => acc + v);
console.log("VSTACKED Branches:", stacked);
console.log("SCAN Running Balances:", runningBalances);`,
          lineByLine: [
            { line: 'SCAN(0, ..., (acc, v) => acc + v)', meaning: 'Ikupanga running balance array yonse kuchokera ku formula imodzi yokha.', meaningEn: 'Produces a live running cash balance across stacked transactions cleanly.' }
          ],
          expectedOutput: `VSTACKED Branches: [{"branch":"LLW","net":45000},{"branch":"LLW","net":-12000},{"branch":"BT","net":68000}]
SCAN Running Balances: [45000,33000,101000]`,
          practicalDemo: {
            scenarioTitle: 'Custom `CALC_PAYE` Workbook Function via `LAMBDA`',
            scenarioTitleEn: 'Malawi-Style Tiered Tax `LAMBDA` Prototype',
            steps: ['Yesani logic ya tax brackets.', 'Ikani mu Name Manager monga `CALC_PAYE`.'],
            stepsEn: ['Verify bracket tiers with trailing arguments.', 'Promote into Name Manager as reusable function.'],
            code: `const CALC_PAYE = (gross) => {
  if (gross <= 150000) return 0;
  return Math.round((gross - 150000) * 0.25);
};
console.log([140000, 250000, 650000].map(CALC_PAYE));`
          },
          commonMistakes: ['Kuiwala `(testArg)` kumapeto kwa `=LAMBDA(...)` mukamayesa mkati mwa cell (zimabweretsa `#CALC!` error).'],
          commonMistakesEn: ['Leaving a bare `=LAMBDA(x, x*2)` in a worksheet cell without supplying a trailing test call `(5)` or saving to Name Manager—producing `#CALC!`.'],
          troubleshooting: [
            {
              symptom: '#CALC! Nested arrays aren’t supported',
              symptomEn: '#CALC! Nested arrays or empty filter error',
              cause: 'BYROW / MAP LAMBDA yayesa kubweza multi-cell array m’malo mwa single scalar pa mzere uliwonse.',
              causeEn: 'A `MAP`/`BYROW` callback returned a multi-value array instead of a single scalar per iteration.',
              fix: 'Onani kuti callback ya `BYROW` imathetsa ndi `SUM`, `MAX`, kapena `TEXTJOIN` kuti ibweze single scalar.',
              fixEn: 'Reduce the per-row array via `SUM`/`MAX`/`TEXTJOIN` or use `REDUCE`/`VSTACK` when stacking variable arrays.'
            }
          ],
          exercises: [
            {
              prompt: 'Lembani `REDUCE` yomwe imachotsa spaces zochuluka ndikusintha mawu kukhala Title Case.',
              promptEn: 'Use `MAP` to trim and normalize whitespace across a messy array of branch names.',
              solution: `const dirty = [" lilongwe ", " BLANTYRE", "mzuzu  "];\nconsole.log(dirty.map(s => s.trim().toLowerCase().replace(/^./, c => c.toUpperCase())));`
            }
          ],
          quiz: [
            {
              question: 'Kusiyana kwa `SCAN` ndi `REDUCE` mu Excel 365 ndi chiyani?',
              questionEn: 'What distinguishes Excel’s `SCAN` from `REDUCE`?',
              options: ['`REDUCE` imabweza mtengo umodzi womaliza; `SCAN` imatulutsa spill array ya intermediate accumulator step iliyonse', 'Zimagwira ntchito pa charts zokha', 'Zimafuna VBA'],
              optionsEn: ['`REDUCE` returns a single final scalar; `SCAN` spills an array showing every intermediate accumulator state', 'Both only draw charts', 'Require VBA'],
              correctIndex: 0,
              explanation: '`SCAN` emits all intermediate accumulated steps (ideal for running cash balances), while `REDUCE` returns only the final result.',
              explanationEn: '`SCAN` spills intermediate running states; `REDUCE` collapses to one final value.'
            }
          ],
          assessment: {
            title: 'Zero-VBA Automation Architecture',
            titleEn: 'Higher-Order Dynamic Formula Suite',
            prompt: 'Fotokozani momwe `VSTACK` + `FILTER` + `SCAN` zingamangire consolidated cashbook ya ma branch 4.',
            promptEn: 'Describe how `VSTACK`, `FILTER`, and `SCAN` unify 4 branch sheets into one zero-macro cashbook.',
            passingCriteria: ['Combined sheets via VSTACK', 'Filtered empty rows', 'Running cash balance via SCAN'],
            passingCriteriaEn: ['Combines tables with VSTACK', 'Drops blank rows with FILTER', 'Generates dynamic running totals via SCAN']
          },
          furtherReading: ['Microsoft Support: LAMBDA, MAP, REDUCE & SCAN Functions'],
          references: [{ label: 'Microsoft Support: LAMBDA Function', url: 'https://support.microsoft.com/en-us/office/lambda-function-bd212d27-1cd1-4321-a34a-ccbf254b8b67', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'excel-mod-6-power-bi-engine',
      tier: 'Advanced',
      title: 'Gawo 6: Power Query ETL (M Language) & Power Pivot Star Schema (DAX)',
      titleEn: 'Module 6: Power Query ETL (M Language) & Power Pivot Data Modeling (DAX)',
      summary: 'M Language pipelines, Unpivot, Merge/Append, Query Folding, Star Schemas & DAX CALCULATE / SUMX / Time Intelligence.',
      summaryEn: 'Build repeatable Power Query M ingestion pipelines with Query Folding, dimensional Star Schemas, and DAX measures.',
      lessons: [
        createLesson({
          slug: 'excel-power-query-m-language-etl',
          title: 'Power Query ETL & M Language: Unpivot, Merge, Parameters & Query Folding',
          titleEn: 'Power Query ETL & M Language: Unpivot, Merge, Parameters & Query Folding',
          level: 'Advanced',
          duration: '34 min',
          sandboxType: 'javascript',
          introduction:
            'Kutsitsa ma CSV okhala ndi ma rows osokonekera kuchokera ku ERP kapena bank mwezi uliwonse ndikuwakonza pamanja ndi ntchito ya nthawi yambiri komanso yolakwika. Power Query (M Language) imalemba steps zoyeretsera deta kamodzi—ndipo mwezi wamawa mumadina Refresh okha!',
          introEn:
            'Manually cleaning monthly ERP/bank exports wastes hours and invites human copy-paste mistakes. Power Query records reproducible ETL pipelines in M Language (`let ... in`)—unpivoting wide tables, merging lookups, ingesting entire folders, and pushing work to SQL servers via Query Folding.',
          objectives: [
            'Kumvetsa kapangidwe ka M Language (`let ... in` block ndi Applied Steps).',
            'Kugwiritsa ntchito Unpivot Other Columns, Merge Queries (Left Outer/Anti Join), ndi Folder Ingestion.',
            'Kumvetsa Query Folding (kutumiza filters/joins ku SQL server m’malo mokoka deta yonse).'
          ],
          objectivesEn: [
            'Read and edit M scripts (`let ... in`, `Table.TransformColumns`, `Table.NestedJoin`).',
            'Transform wide cross-tabs via Unpivot Other Columns and filter mismatched records via Left Anti Joins.',
            'Preserve Query Folding so filtering/grouping executes inside source databases rather than Excel RAM.'
          ],
          prerequisites: ['Excel Tables & Pivot Tables'],
          explanationSections: [
            {
              heading: 'Unpivot Cross-Tabs & Left Anti Joins mu M Language',
              headingEn: 'Unpivoting Wide Reports & Finding Orphan Records with Left Anti Joins',
              body: 'Mukakhala ndi ma columns `Product, Jan, Feb, Mar`, dinani right-click pa `Product` -> **Unpivot Other Columns** (`Table.UnpivotOtherColumns`). Ndipo mukafuna kupeza ma invoice omwe ali ku Bank Statement koma alibe mu ERP, chitani **Merge -> Left Anti Join** masekondi awiri!',
              bodyEn:
                '`Table.UnpivotOtherColumns` turns wide multi-month matrices into clean normalized rows automatically even as new month columns arrive. Meanwhile, a **Left Anti Join** in Merge Queries instantly isolates orphan invoices missing from an audit ledger.'
            },
            {
              heading: 'Query Folding: Chinsinsi Cha Speed pa SQL Databases',
              headingEn: 'Query Folding Optimization Rules',
              body: 'Mukalumikiza Power Query ku PostgreSQL kapena SQL Server, ikani `Filter Rows` ndi `Remove Columns` **poyamba** musanaike custom M functions. Motero Power Query imamasulira steps kukhala `SELECT ... WHERE` yotumizidwa ku SQL server (Query Folding) m’malo mokoka 5 million rows pa Wi-Fi!',
              bodyEn:
                'Place row filters and column removals early in Applied Steps before custom M transformations or Index columns so Power Query translates (folds) work into a single native SQL `SELECT ... WHERE` query.'
            }
          ],
          terminology: [
            { term: 'Power Query (M)', english: 'Functional ETL Language', chichewa: 'Chilankhulo choyeretsera ndi kulumikiza deta pogwiritsa ntchito let ... in expressions.' },
            { term: 'Query Folding', english: 'Native Source Pushdown', chichewa: 'Kuthekera kwa Power Query kumasulira steps zake kukhala SQL query yopita ku database source.' }
          ],
          syntaxNotes: 'let Source = Csv.Document(...), Clean = Table.TransformColumns(...), Out = Table.UnpivotOtherColumns(...) in Out',
          syntaxNotesEn: 'Put Table.SelectRows and Table.SelectColumns at the top of `let ... in` pipelines to maintain Query Folding.',
          codeExample: `// Simulating Power Query M Pipeline: Unpivot Other Columns + Left Anti Join Audit
const wideBudgetSheet = [
  { dept: "Engineering", Jan: 1200000, Feb: 1250000, Mar: 1300000 },
  { dept: "Operations", Jan: 800000, Feb: 820000, Mar: 810000 }
];

// Step 1: Table.UnpivotOtherColumns(wideBudgetSheet, {"dept"}, "Month", "Amount")
const unpivoted = [];
for (const row of wideBudgetSheet) {
  for (const key of Object.keys(row)) {
    if (key !== "dept") unpivoted.push({ dept: row.dept, month: key, amountMwk: row[key] });
  }
}

// Step 2: Left Anti Join (Invoices in Bank missing from Ledger)
const bankIds = ["INV-101", "INV-102", "INV-103"];
const erpIds = new Set(["INV-101", "INV-103"]);
const unmatchedBankTxns = bankIds.filter(id => !erpIds.has(id));

console.log("Unpivoted Tabular Rows:", unpivoted);
console.log("Left Anti Join (Orphan Bank Txns):", unmatchedBankTxns);`,
          lineByLine: [
            { line: 'unpivoted.push({ dept, month, amountMwk })', meaning: 'Ikufanana ndi Table.UnpivotOtherColumns m’malo mokhala ndi columns za miyezi 12.', meaningEn: 'Converts wide monthly matrix columns into clean vertical Fact attributes.' },
            { line: '!erpIds.has(id)', meaning: 'Left Anti Join yomwe imatulutsa zinthu zosowa mu ledger imodzi.', meaningEn: 'Left Anti Join isolates discrepancies in one step.' }
          ],
          expectedOutput: `Unpivoted Tabular Rows: [{"dept":"Engineering","month":"Jan","amountMwk":1200000},...]
Left Anti Join (Orphan Bank Txns): ["INV-102"]`,
          practicalDemo: {
            scenarioTitle: 'Authentic Power Query M Script Blueprint',
            scenarioTitleEn: 'Reading Clean M `let ... in` Script',
            steps: ['Yang’anani mmene M code imagwirira ntchito mkati mwa Advanced Editor.'],
            stepsEn: ['Inspect production M syntax inside Power Query Advanced Editor.'],
            code: `const mScript = [
  "let",
  "  Source = Sql.Database(\\"prod-db\\", \\"retail_mw\\"),",
  "  Sales = Source{[Schema=\\"dbo\\",Item=\\"FactSales\\"]}[Data],",
  "  Filtered = Table.SelectRows(Sales, each [Year] >= 2025), // Folds to SQL!",
  "  KeptCols = Table.SelectColumns(Filtered, {\\"InvoiceId\\", \\"Branch\\", \\"TotalMwk\\"})",
  "in",
  "  KeptCols"
].join("\\n");
console.log(mScript);`
          },
          commonMistakes: ['Kugwiritsa ntchito Absolute file path (`C:\\Users\\John\\Desktop\\data.csv`) m’malo mwa Parameter path, zomwe zimasweka pa kompyuta ina.'],
          commonMistakesEn: ['Hardcoding personal desktop file paths inside Power Query instead of a workbook Path Parameter cell or SharePoint/Folder source.'],
          troubleshooting: [
            {
              symptom: 'Expression.Error: The column "Feb" of the table wasn’t found',
              symptomEn: 'Refresh fails when upstream column names change',
              cause: 'Auto-generated `Changed Type` step inatchedwa ma column names mwa dzina.',
              causeEn: 'Power Query’s auto-inserted `Table.TransformColumnTypes` hardcoded every original column name.',
              fix: 'Chotsani early auto `Changed Type` musanachite Unpivot Other Columns.',
              fixEn: 'Delete the automatic `Changed Type` step before unpivoting and type columns afterward.'
            }
          ],
          exercises: [
            {
              prompt: 'Kodi Join Kind iti ya Power Query yomwe mungasankhe kuti mupeze makasitomala omwe ali mu Sheet A koma **alibe** mu Sheet B?',
              promptEn: 'Which Power Query Merge Join Kind isolates rows present in Table A that are missing from Table B?',
              solution: `console.log("Choose 'Left Anti (rows only in first)'!");`
            }
          ],
          quiz: [
            {
              question: 'Chifukwa chiyani tikuyenera kuyika `Table.SelectRows` (Filter) kumayambiriro kwa Power Query steps pa SQL Server?',
              questionEn: 'Why should `Table.SelectRows` filters be placed early in SQL-backed Power Query pipelines?',
              options: ['Kuti Query Folding itumize WHERE clause ku SQL server m’malo mokoka data yonse ku Excel', 'Kuti ibise columns mu Pivot', 'Kuti ichotse colors'],
              optionsEn: ['To preserve Query Folding so the source DB filters data before transferring rows over the network', 'To hide Pivot headers', 'To reset colors'],
              correctIndex: 0,
              explanation: 'Early filters fold directly into SQL WHERE clauses, speeding refreshes by 10x–100x.',
              explanationEn: 'Right-click a step in Power Query: if "View Native Query" is enabled, Query Folding is intact.'
            }
          ],
          assessment: {
            title: 'Monthly Bank Reconciliation ETL',
            titleEn: 'Power Query M Reconciliation Spec',
            prompt: 'Fotokozani steps 4 za Power Query zochotsera extra header rows, kuchita Unpivot, ndi kulumikiza ERP ledger.',
            promptEn: 'Outline the 4 Applied Steps to clean a messy bank statement, unpivot columns, and run a Left Anti audit.',
            passingCriteria: ['Remove Top Rows + Promote Headers', 'Unpivot Other Columns', 'Left Anti Merge'],
            passingCriteriaEn: ['Header cleanup', 'Dynamic Unpivot Other Columns', 'Left Anti Join audit']
          },
          furtherReading: ['Microsoft Power Query M Formula Language Reference'],
          references: [{ label: 'Microsoft Power Query M Docs', url: 'https://learn.microsoft.com/en-us/powerquery-m/', type: 'Technical Reference' }]
        }),
        L_POWER_PIVOT_DAX
      ]
    },
    {
      id: 'excel-mod-7-vba-automation',
      tier: 'Professional',
      title: 'Gawo 7: Excel VBA Automation, Macros, Arrays & Office Scripts',
      titleEn: 'Module 7: Excel VBA Automation Engine, Bulk Arrays, Events & Office Scripts',
      summary: 'VBA Object Model, Option Explicit, Fast Variant Arrays, Scripting.Dictionary, Error Handling, Events & TypeScript Office Scripts.',
      summaryEn: 'Master professional VBA engineering: Workbook/Range Object Model, 100x faster Variant Arrays, Dictionaries, Error Handling & Office Scripts.',
      lessons: [
        createLesson({
          slug: 'excel-vba-foundations-object-model',
          title: 'Excel VBA 1: Object Model, `Option Explicit`, Dynamic `LastRow` & Loops',
          titleEn: 'Excel VBA 1: Object Model, `Option Explicit`, Dynamic `LastRow` & Loops',
          level: 'Professional',
          duration: '34 min',
          sandboxType: 'javascript',
          introduction:
            'Pamene mukufuna Excel izitsegula ma files 50, kutumiza ma PDF invoices pawokha, kapena kukonza ma workbooks pamlingo wa enterprise, **VBA (Visual Basic for Applications)** ndi chida chachikulu! Koma macro recorder yokha siyikwanira—akatswiri amalemba clean VBA pogwiritsa ntchito Object Model yeniyeni.',
          introEn:
            'Macro Recorder code full of `.Select` and `.Activate` breaks easily and crawls slowly. Expert VBA engineers bind explicit `Workbook` and `Worksheet` object variables, enforce `Option Explicit`, compute dynamic boundaries with `End(xlUp)`, and manipulate `Range` objects directly.',
          objectives: [
            'Kuyatsa Developer Tab & `Option Explicit` kuti typos zisapange silent bugs.',
            'Kumvetsa Hierarchy: `Application -> Workbooks -> Worksheets -> Range / Cells`.',
            'Kupeza mzere womaliza dynamically: `ws.Cells(ws.Rows.Count, "A").End(xlUp).Row` m’malo mwa `.Select`.'
          ],
          objectivesEn: [
            'Enforce `Option Explicit` and typed variables (`Long`, `Double`, `String`, `Worksheet`, `Range`).',
            'Navigate the Excel Object Model cleanly without brittle `.Select` / `.Activate` chains.',
            'Detect dynamic table boundaries reliably via `ws.Cells(ws.Rows.Count, 1).End(xlUp).Row`.'
          ],
          prerequisites: ['Excel Tables & Conditional Logic'],
          explanationSections: [
            {
              heading: 'Chifukwa Chiyani Akatswiri Amakana `.Select` ndi `.Activate`',
              headingEn: 'Eliminating `.Select` & `ActiveSheet` Traps with Explicit Object References',
              body: 'Macro Recorder imalemba `Sheets("Sales").Select` kenako `Range("A1").Select` ndi `Selection.Value = "OK"`. Ngati wogwiritsa ntchito adina sheet ina pamene macro ikuyenda, macro imasokoneza sheet yolakwika! M’malo mwake gwiritsani ntchito `Dim ws As Worksheet: Set ws = ThisWorkbook.Worksheets("Sales")` ndikulemba `ws.Range("A1").Value = "OK"`.',
              bodyEn:
                'Recorded macros depend on whichever sheet or cell the user clicked last (`ActiveSheet`/`Selection`). Qualifying explicit object references (`Set ws = ThisWorkbook.Worksheets("Sales")`) prevents cross-sheet corruption and runs far faster.'
            },
            {
              heading: '`Long` vs `Integer` mu VBA (Excel Has 1,048,576 Rows!)',
              headingEn: 'Why Always Use `Long` Instead of `Integer` for Row Counters',
              body: 'Mu VBA, `Integer` imathera pa `32,767`! Ngati sheet ili ndi ma rows 40,000, `Dim r As Integer` ikugwera **Overflow Error 6**. Nthawi zonse gwiritsani ntchito `Dim r As Long`!',
              bodyEn:
                'Classic VBA `Integer` overflows at 32,767 while Excel sheets span 1,048,576 rows. Professional VBA developers exclusively declare row indices as `Long`.'
            }
          ],
          terminology: [
            { term: 'Option Explicit', english: 'Mandatory Variable Declaration', chichewa: 'Lamulo pamwamba pa VBA module lomwe limakakamiza kufotokoza variable iliyonse kuti typo isabise bug.' },
            { term: 'xlUp LastRow', english: 'Dynamic End(xlUp) Row Finder', chichewa: 'Njira yopezera row yomaliza yokhala ndi deta pochokera pansi pa column kupita mmwamba.' }
          ],
          syntaxNotes: 'Dim ws As Worksheet: Set ws = ThisWorkbook.Worksheets("Ledger") | lastRow = ws.Cells(ws.Rows.Count, 1).End(xlUp).Row',
          syntaxNotesEn: 'Always enable Tools -> Options -> Require Variable Declaration (`Option Explicit`) in VBE.',
          codeExample: `// Interactive Simulation of VBA Object Model, Dynamic LastRow & Clean Range Loop
const workbook = {
  sheets: {
    Ledger: [
      ["Invoice", "AmountMWK", "Status"],
      ["INV-001", 85000, ""],
      ["INV-002", 145000, ""],
      ["INV-003", 32000, ""]
    ]
  }
};

function vbaApproveHighValueInvoices(wb) {
  const ws = wb.sheets.Ledger;
  // Equivalent to: lastRow = ws.Cells(ws.Rows.Count, 1).End(xlUp).Row
  const lastRow = ws.length;
  for (let r = 1; r < lastRow; r++) {
    const amount = ws[r][1];
    ws[r][2] = amount >= 100000 ? "Manager Review" : "Auto-Approved";
  }
  return ws;
}

console.log("VBA Output Rows:", vbaApproveHighValueInvoices(workbook));`,
          lineByLine: [
            { line: 'const ws = wb.sheets.Ledger', meaning: 'Explicit worksheet reference (`Set ws = ThisWorkbook.Worksheets("Ledger")`), osati ActiveSheet.', meaningEn: 'Mirrors qualifying an explicit Worksheet object instead of relying on ActiveSheet.' },
            { line: 'lastRow = ws.length', meaning: 'Dynamic boundary detection (`End(xlUp).Row`) m’malo mwa fixed `1 To 100`.', meaningEn: 'Mirrors `End(xlUp).Row` dynamic sizing.' }
          ],
          expectedOutput: `VBA Output Rows: [["Invoice","AmountMWK","Status"],["INV-001",85000,"Auto-Approved"],["INV-002",145000,"Manager Review"],["INV-003",32000,"Auto-Approved"]]`,
          practicalDemo: {
            scenarioTitle: 'Authentic VBA Sub Routine Reference',
            scenarioTitleEn: 'Production VBA Sub Using `With` & `Option Explicit`',
            steps: ['Onani code yeniyeni ya VBA VBE yosagwiritsa ntchito `.Select`.'],
            stepsEn: ['Review clean production VBA code ready to paste into an `.xlsm` module.'],
            code: `const authenticVba = [
  "Option Explicit",
  "Sub MarkHighValueInvoices()",
  "  Dim ws As Worksheet, lastRow As Long, r As Long",
  "  Set ws = ThisWorkbook.Worksheets(\\"Ledger\\")",
  "  lastRow = ws.Cells(ws.Rows.Count, \\"A\\").End(xlUp).Row",
  "  For r = 2 To lastRow",
  "    If ws.Cells(r, 2).Value >= 100000 Then",
  "      ws.Cells(r, 3).Value = \\"Manager Review\\"",
  "    Else",
  "      ws.Cells(r, 3).Value = \\"Auto-Approved\\"",
  "    End If",
  "  Next r",
  "End Sub"
].join("\\n");
console.log(authenticVba);`
          },
          commonMistakes: ['Kuyiwala `Set` mukapatsa object variable (`Set ws = Worksheets("Data")` — popanda `Set` mudzaona `Object variable not set`).'],
          commonMistakesEn: ['Omitting the `Set` keyword when assigning object references (`Range`, `Worksheet`, `Workbook`) or declaring `Dim a, b As Long` (which makes `a` a `Variant`!).'],
          troubleshooting: [
            {
              symptom: 'Run-time error 91: Object variable or With block variable not set',
              symptomEn: 'VBA Error 91: Object variable not set',
              cause: 'Mwayiwala kulemba `Set` poyika object reference, kapena `.Find()` sinapeze kalikonse.',
              causeEn: 'Forgot `Set` before assigning an object reference, or `.Find()` returned `Nothing`.',
              fix: 'Ikani `Set rng = ...` ndikufufuza `If Not rng Is Nothing Then`.',
              fixEn: 'Use `Set` for object assignments and guard `.Find()` results with `If Not rng Is Nothing Then`.'
            }
          ],
          exercises: [
            {
              prompt: 'Chifukwa chiyani `Dim i, j As Long` mu VBA ili ndi vuto? Mungakonze bwanji?',
              promptEn: 'Why is `Dim i, j As Long` a subtle VBA bug, and how should it be written?',
              solution: `console.log("In VBA, 'Dim i, j As Long' declares 'i' as Variant! Write: Dim i As Long, j As Long");`
            }
          ],
          quiz: [
            {
              question: 'Chifukwa chiyani row variables mu Excel VBA ziyenera kukhala `Long` m’malo mwa `Integer`?',
              questionEn: 'Why should Excel VBA row indices always be declared `As Long` rather than `As Integer`?',
              options: ['`Integer` imathera pa 32,767 ndipo imapanga Overflow Error pa sheets zazikulu', '`Long` imasunga strings okha', '`Integer` ilibe minus'],
              optionsEn: ['VBA `Integer` overflows past 32,767 rows while `Long` handles all 1,048,576 rows safely', '`Long` only holds text', '`Integer` cannot hold zero'],
              correctIndex: 0,
              explanation: 'Modern Excel sheets have over a million rows; `Integer` crashes at row 32,768.',
              explanationEn: '16-bit VBA `Integer` caps at 32,767; 32-bit `Long` handles up to ~2.14 billion.'
            }
          ],
          assessment: {
            title: 'Zero-Select Macro Refactor',
            titleEn: 'Macro Refactoring Review',
            prompt: 'Sinthani recorded macro yokhala ndi `.Select` kukhala clean explicit object VBA.',
            promptEn: 'Explain how converting `.Select`/`.Activate` into explicit `Set ws` objects eliminates bugs.',
            passingCriteria: ['Option Explicit enabled', 'No Selection/ActiveSheet dependencies', 'Long row counters'],
            passingCriteriaEn: ['Uses Option Explicit', 'Qualifies Worksheet explicitly', 'Uses Long instead of Integer']
          },
          furtherReading: ['Microsoft Learn: Excel VBA Object Model Reference'],
          references: [{ label: 'Microsoft Excel VBA Reference', url: 'https://learn.microsoft.com/en-us/office/vba/api/overview/excel', type: 'Technical Reference' }]
        }),
        createLesson({
          slug: 'excel-vba-arrays-dictionary-performance',
          title: 'Excel VBA 2: 100x Speed — Variant Arrays, `Scripting.Dictionary` & Screen Optimization',
          titleEn: 'Excel VBA 2: 100x Speed — Variant Arrays, `Scripting.Dictionary` & Screen Optimization',
          level: 'Professional',
          duration: '36 min',
          sandboxType: 'javascript',
          introduction:
            'Kuyendetsa VBA loop pa cells 50,000 imodzi ndi imodzi (`For r = 1 To 50000: Cells(r,1)...`) kungatenge **maminitsi 4**! Senior VBA Developers amalowetsa Range yonse m’kati mwa RAM (Variant Array) kamodzi, kuchita calculations ndi `Scripting.Dictionary` masekondi 0.2, kenako nkubweza Array yonse ku sheet nthawi imodzi!',
          introEn:
            'Reading or writing 50,000 Excel cells one-by-one crosses the COM boundary 100,000 times and freezes Excel for minutes. Expert VBA engineers bulk-load `Range.Value` into a 2D Variant Array in memory, join datasets in O(1) via `Scripting.Dictionary`, and dump results back in a single write!',
          objectives: [
            'Kumvetsa Variant Array bulk read/write (`arr = ws.Range("A2:D50000").Value`).',
            'Kuzimitsa screen repaint ndi auto-calc (`ScreenUpdating = False`, `Calculation = xlCalculationManual`, `EnableEvents = False`).',
            'Kugwiritsa ntchito `Scripting.Dictionary` (Hash Table) pakupeza O(1) lookups m’malo mwa nested `For` loops.'
          ],
          objectivesEn: [
            'Eliminate COM bridge overhead using 2D Variant Array bulk reads and writes (`ws.Range(...).Value = outArr`).',
            'Toggle `Application.ScreenUpdating`, `Calculation`, and `EnableEvents` safely around batch macros.',
            'Perform O(1) cross-sheet matching of 100k rows in milliseconds via `Scripting.Dictionary`.'
          ],
          prerequisites: ['Excel VBA Foundations & Object Model'],
          explanationSections: [
            {
              heading: 'COM Overhead vs Variant Array Bulk Read/Write (0.15 Seconds vs 4 Minutes)',
              headingEn: 'The Golden Speed Rule: Read Once -> Process in RAM -> Write Once',
              body: 'Pamene VBA ikukhudza `ws.Cells(r, c)` mu loop, Excel ikuyimitsa ntchito, kukoka border, kuyang’ana dependencies, ndi kujambula screen! Mukatenga `Dim data As Variant: data = ws.Range("A2:C50000").Value`, zonse zimakhala mu RAM ya kompyuta, ndipo mutha kusinthiratu zotsatira za 50,000 rows mu 0.15s.',
              bodyEn:
                'Every individual `Range` read/write pays a heavy COM interop tax. Pulling `data = ws.Range("A2:D50000").Value` copies the entire block into a 1-based 2D array in RAM so loops finish in fractions of a second, followed by one bulk `ws.Range(...).Value = data` write.'
            },
            {
              heading: 'O(1) Matching ndi `Scripting.Dictionary`',
              headingEn: 'Replacing Slow O(n²) Nested Loops with `Scripting.Dictionary`',
              body: 'Mukakhala ndi 30,000 invoices mu Sheet1 ndi 20,000 payments mu Sheet2, nested `For` loop imayenda **600,000,000** times! `CreateObject("Scripting.Dictionary")` imalowetsa Sheet2 mu hash table mkati mwa 50ms ndikuyang’ana nthawi yomweyo ndi `dict.Exists(invId)`.',
              bodyEn:
                'Matching 30k invoices against 20k payments via nested loops executes 600M checks. Loading payments into a `Scripting.Dictionary` turns each lookup into O(1) constant time—completing in under 0.3 seconds.'
            }
          ],
          terminology: [
            { term: 'Variant Array', english: '2D In-Memory Range Matrix', chichewa: 'Array ya RAM yomwe imakoka ma rows ndi columns onse kuchokera ku Range nthawi imodzi.' },
            { term: 'Scripting.Dictionary', english: 'VBA Hash Map Object', chichewa: 'Chida chosungira Key -> Value pairs zofufuzidwa pa O(1) speed.' }
          ],
          syntaxNotes: 'arr = ws.Range("A2:C" & lastRow).Value | Set dict = CreateObject("Scripting.Dictionary")',
          syntaxNotesEn: 'Always restore `ScreenUpdating`, `Calculation`, and `EnableEvents` inside a CleanExit error handler.',
          codeExample: `// Simulating 100x Fast VBA Variant Array + Scripting.Dictionary Join + Timing Guard
const sheetInvoices = [
  ["INV-10", "Lilongwe", 0],
  ["INV-11", "Blantyre", 0],
  ["INV-12", "Mzuzu", 0]
];
const sheetPayments = [
  ["INV-11", 125000],
  ["INV-10", 88000]
];

// Build Scripting.Dictionary (Late-Bound Hash Map)
const dict = new Map();
for (const [id, paid] of sheetPayments) {
  dict.set(id, (dict.get(id) || 0) + paid);
}

// Single-pass in-memory Variant Array enrichment
const data = sheetInvoices.map(([id, city]) => [
  id,
  city,
  dict.has(id) ? dict.get(id) : 0,
  dict.has(id) ? "PAID" : "UNPAID"
]);

console.log("Bulk Output Written Once to Range:", data);`,
          lineByLine: [
            { line: 'const dict = new Map()', meaning: 'Ikufanana ndi `Set dict = CreateObject("Scripting.Dictionary")` mu VBA.', meaningEn: 'Builds the O(1) lookup dictionary from sheetPayments.' },
            { line: 'sheetInvoices.map(...)', meaning: 'In-memory bulk pass m’malo mwa cell-by-cell COM reads.', meaningEn: 'Transforms the entire 2D array in RAM before a single worksheet write.' }
          ],
          expectedOutput: `Bulk Output Written Once to Range: [["INV-10","Lilongwe",88000,"PAID"],["INV-11","Blantyre",125000,"PAID"],["INV-12","Mzuzu",0,"UNPAID"]]`,
          practicalDemo: {
            scenarioTitle: 'Authentic High-Speed VBA Template',
            scenarioTitleEn: 'VBA Variant Array + Application Toggle Pattern',
            steps: ['Onani `Application` performance toggles ndi `Dim data As Variant` pattern.'],
            stepsEn: ['Inspect the complete Excel VBA batch-processing template.'],
            code: `const vbaFast = [
  "Sub FastReconcile()",
  "  Application.ScreenUpdating = False",
  "  Application.Calculation = xlCalculationManual",
  "  Dim data As Variant, dict As Object, r As Long",
  "  Set dict = CreateObject(\\"Scripting.Dictionary\\")",
  "  data = Sheet1.Range(\\"A2:D50000\\").Value ' 1 bulk read!",
  "  ' ... O(1) dictionary loop in RAM ...",
  "  Sheet1.Range(\\"A2:D50000\\").Value = data ' 1 bulk write!",
  "  Application.Calculation = xlCalculationAutomatic",
  "  Application.ScreenUpdating = True",
  "End Sub"
].join("\\n");
console.log(vbaFast);`
          },
          commonMistakes: ['Kuzimitsa `Application.Calculation = xlCalculationManual` ndikuyiwala kuibwezeretsa pamene error yachitika (Excel imasiya kuwerengera formulas!).'],
          commonMistakesEn: ['Setting `Calculation = xlCalculationManual` without a guaranteed cleanup block to restore `xlCalculationAutomatic` if an error aborts the macro.'],
          troubleshooting: [
            {
              symptom: 'Subscript out of range (Error 9) on Variant Array',
              symptomEn: 'VBA Error 9 accessing arr(1, 2)',
              cause: 'Ngati Range ili ndi cell **imodzi yokha** (`A2`), Excel imabwezera scalar osati 2D array!',
              causeEn: 'Assigning a single-cell Range (`A2:A2`) to a Variant yields a scalar value instead of a 2D array.',
              fix: 'Yang’anani ngati `lastRow < 2` kapena `IsArray(data)` musanalowe mu loop.',
              fixEn: 'Check `If lastRow < 2 Then Exit Sub` or verify `IsArray(data)` before indexing `(r, c)`.'
            }
          ],
          exercises: [
            {
              prompt: 'Chifukwa chiyani `Range("A2:D10000").Value` mu VBA imayamba ndi index `(1, 1)` osati `(0, 0)`?',
              promptEn: 'What are the lower bounds (`LBound`) of a 2D array read directly from an Excel `Range.Value`?',
              solution: `console.log("Range.Value Variant Arrays in VBA are ALWAYS 1-based: LBound(arr,1) = 1, LBound(arr,2) = 1!");`
            }
          ],
          quiz: [
            {
              question: 'Kuti macro yowerenga ndi kulemba ma rows 80,000 ikhale 100x yofulumira, chofunikira kwambiri ndi chiyani?',
              questionEn: 'What yields the single largest speedup when processing 80,000 rows in Excel VBA?',
              options: ['Kuchita `.Select` pa mzere uliwonse', 'Kukoka `Range.Value` yonse mu 2D Variant Array ya RAM, kuchita loop mkati mwa array, kenako kulemba kamodzi', 'Kusintha mtundu wa sheet'],
              optionsEn: ['Calling `.Select` per cell', 'Bulk reading Range.Value into a RAM Variant Array, processing in memory, and writing back once', 'Changing sheet tab color'],
              correctIndex: 1,
              explanation: 'Eliminating tens of thousands of COM worksheet interactions cuts runtime from minutes to milliseconds.',
              explanationEn: 'Bulk Variant Array I/O reduces COM overhead from O(rows) calls to just 2 calls.'
            }
          ],
          assessment: {
            title: 'Performance Optimization Architecture',
            titleEn: 'VBA High-Speed Batch Blueprint',
            prompt: 'Fotokozani zinthu zinayi zomwe zimapangitsa 50k-row VBA macro kuyenda pansi pa 1 second.',
            promptEn: 'Explain the 4 pillars enabling sub-second 50k-row VBA processing.',
            passingCriteria: ['Variant Array bulk read/write', 'Scripting.Dictionary lookup', 'ScreenUpdating/Calculation toggles'],
            passingCriteriaEn: ['2D Variant Arrays', 'O(1) Scripting.Dictionary', 'Application toggles + CleanExit restore']
          },
          furtherReading: ['Microsoft Learn: Excel Performance & VBA Optimization'],
          references: [{ label: 'Microsoft Docs: Excel Performance Tips', url: 'https://learn.microsoft.com/en-us/office/vba/excel/concepts/excel-performance/excel-performance-improving-calculation-performance', type: 'Technical Reference' }]
        }),
        createLesson({
          slug: 'excel-vba-events-error-handling-office-scripts',
          title: 'Excel VBA 3: Error Handling, Events (`Worksheet_Change`) & Modern Office Scripts',
          titleEn: 'Excel VBA 3: Error Handling, Events (`Worksheet_Change`) & Modern Office Scripts',
          level: 'Professional',
          duration: '34 min',
          sandboxType: 'javascript',
          introduction:
            'Kuti macro isawononge workbook ngati pali missing file kapena zero division, imafunika `On Error GoTo CleanExit` pattern. Komanso mutha kuika `Worksheet_Change` event macros kapena kugwiritsa ntchito **Office Scripts (TypeScript)** m’malo mwa VBA pa Excel Web & Microsoft Power Automate!',
          introEn:
            'Production automation requires bulletproof `On Error GoTo CleanExit` rollback handlers so `Calculation` and `EnableEvents` never stay stuck disabled, event-driven triggers (`Worksheet_Change`), and modern TypeScript **Office Scripts** (`ExcelScript.Workbook`) that run natively in Excel on the Web.',
          objectives: [
            'Kulemba safe `On Error GoTo CleanExit` teardown block.',
            'Kumvetsa `Worksheet_Change(ByVal Target As Range)` ndi chifukwa chomwe `EnableEvents = False` imafunika kupewa infinite recursion.',
            'Kulemba TypeScript **Office Script** (`function main(workbook: ExcelScript.Workbook)`) ya Excel Web & cloud automation.'
          ],
          objectivesEn: [
            'Implement guaranteed `CleanExit:` teardown blocks restoring Application flags on failure.',
            'Safeguard `Worksheet_Change` event handlers against infinite self-trigger loops.',
            'Author TypeScript Office Scripts (`ExcelScript.Workbook`) for cross-platform Excel Web & Power Automate.'
          ],
          prerequisites: ['VBA Arrays & Dictionary'],
          explanationSections: [
            {
              heading: 'Infinite Loop Trap mu `Worksheet_Change` Event',
              headingEn: 'Preventing Infinite Recursion Inside `Worksheet_Change`',
              body: 'Ngati `Worksheet_Change` ilowetsa Timestamp mu Column D pamene Column A yasinthidwa, kulembako kumayambitsanso `Worksheet_Change` mobwerezabwereza mpaka Excel itagwa! Yambani ndi `Application.EnableEvents = False`, lembani Timestamp, kenako bwezeretsani `EnableEvents = True` mkati mwa `CleanExit:`.',
              bodyEn:
                'Writing to a cell inside `Worksheet_Change` immediately re-fires `Worksheet_Change`, causing a stack overflow crash unless wrapped with `Application.EnableEvents = False` and restored in an `On Error GoTo CleanExit` handler.'
            },
            {
              heading: 'Tsogolo la Excel Automation: Office Scripts (TypeScript)',
              headingEn: 'VBA vs Modern Office Scripts (TypeScript for Excel Web & Power Automate)',
              body: 'VBA imagwira ntchito pa Desktop (`.xlsm`) yokha ndipo nthawi zambiri imatsekedwa ndi cybersecurity policies. **Office Scripts** zimagwiritsa ntchito TypeScript pa `.xlsx` files mkati mwa Excel Web ndikugwirizana ndi Power Automate kuti ziziyenda zokha usiku uliwonse pa cloud!',
              bodyEn:
                'While desktop VBA remains unbeatable for local COM/UserForm integrations, TypeScript-based Office Scripts work directly inside secure `.xlsx` cloud workbooks and schedule automatically via Power Automate without security warnings.'
            }
          ],
          terminology: [
            { term: 'On Error GoTo CleanExit', english: 'Structured VBA Cleanup Block', chichewa: 'Njira yotsimikizira kuti ScreenUpdating ndi EnableEvents zibwezedwa ngakhale macro itasweka.' },
            { term: 'Office Scripts', english: 'TypeScript Excel Web API', chichewa: 'Malo a Excel 365 okhala ndi TypeScript automation yomwe imayenda pa cloud.' }
          ],
          syntaxNotes: 'On Error GoTo CleanExit ... Exit Sub ... CleanExit: Application.EnableEvents = True',
          syntaxNotesEn: 'Always check `Not Intersect(Target, Me.Range("A:A")) Is Nothing` first inside `Worksheet_Change`.',
          codeExample: `// Simulating Safe Worksheet_Change Timestamp Handler + CleanExit Guarantee
const state = {
  enableEvents: true,
  screenUpdating: true,
  triggerCount: 0,
  sheet: [
    ["Task", "Status", "LastEditedAt"],
    ["Audit Lilongwe", "Pending", ""]
  ]
};

function onWorksheetChange(rowIdx, colIdx, newValue) {
  if (!state.enableEvents) return;
  state.triggerCount++;
  try {
    state.enableEvents = false; // Prevent self-recursion!
    state.sheet[rowIdx][colIdx] = newValue;
    if (colIdx === 1) {
      state.sheet[rowIdx][2] = "2026-12-02 09:30"; // Auto-stamp Column C
    }
  } finally {
    // CleanExit teardown guarantees events always come back ON!
    state.enableEvents = true;
    state.screenUpdating = true;
  }
}

onWorksheetChange(1, 1, "Approved");
console.log("Sheet after auto-stamp:", state.sheet);
console.log("Events triggered safely:", state.triggerCount, "| EnableEvents restored:", state.enableEvents);`,
          lineByLine: [
            { line: 'state.enableEvents = false', meaning: 'Zofanana ndi `Application.EnableEvents = False` kuletsa infinite loop.', meaningEn: 'Guards against re-entrant `Worksheet_Change` triggers while stamping.' },
            { line: 'finally { state.enableEvents = true; }', meaning: 'Zofanana ndi `CleanExit:` mu VBA yobwezeretsa settings nthawi zonse.', meaningEn: 'Mirrors VBA `CleanExit:` restoring application state unconditionally.' }
          ],
          expectedOutput: `Sheet after auto-stamp: [["Task","Status","LastEditedAt"],["Audit Lilongwe","Approved","2026-12-02 09:30"]]
Events triggered safely: 1 | EnableEvents restored: true`,
          practicalDemo: {
            scenarioTitle: 'Modern TypeScript Office Script Example',
            scenarioTitleEn: 'Equivalent Excel Web Office Script (TypeScript)',
            steps: ['Onani momwe TypeScript imagwirira ntchito mu Excel 365 Automate tab.'],
            stepsEn: ['Compare clean TypeScript Office Script syntax with classic VBA.'],
            code: `const officeScriptExample = [
  "function main(workbook: ExcelScript.Workbook) {",
  "  const sheet = workbook.getWorksheet(\\"Ledger\\");",
  "  const table = sheet.getTable(\\"SalesTable\\");",
  "  const rows = table.getRangeBetweenHeaderAndTotal().getValues();",
  "  console.log(\\"Processed rows:\\", rows.length);",
  "}"
].join("\\n");
console.log(officeScriptExample);`
          },
          commonMistakes: ['Kugwiritsa ntchito `On Error Resume Next` mosasamala — zomwe zimabisa errors zikuluzikulu mpaka deta yonse ikawonongeke.'],
          commonMistakesEn: ['Blanket `On Error Resume Next` ignoring critical failures silently instead of handling errors in a structured `CleanExit:` block.'],
          troubleshooting: [
            {
              symptom: 'Worksheet_Change stopped firing completely across Excel',
              symptomEn: 'Workbook events no longer trigger after a failed macro',
              cause: 'Macro yapita idasweka itazimitsa `Application.EnableEvents = False` popanda `CleanExit:`.',
              causeEn: 'A previous unhandled error aborted a macro while `EnableEvents` was still `False`.',
              fix: 'Tsegulani Immediate Window (Ctrl+G) mu VBE ndi kuthamangitsa `Application.EnableEvents = True`.',
              fixEn: 'Open VBE Immediate Window (`Ctrl+G`) and execute `Application.EnableEvents = True`.'
            }
          ],
          exercises: [
            {
              prompt: 'Lembani statement ya VBA `CleanExit:` yomwe imabwezeretsa `ScreenUpdating`, `Calculation`, ndi `EnableEvents`.',
              promptEn: 'Write the 4-line VBA `CleanExit:` block restoring all Application settings safely.',
              solution: `console.log("CleanExit:\\n  Application.EnableEvents = True\\n  Application.Calculation = xlCalculationAutomatic\\n  Application.ScreenUpdating = True");`
            }
          ],
          quiz: [
            {
              question: 'Chifukwa chiyani `Application.EnableEvents = False` iyenera kukhala mkati mwa `Worksheet_Change` yomwe imasintha ma cells ena?',
              questionEn: 'Why must `Worksheet_Change` disable `EnableEvents` before modifying another cell?',
              options: ['Kuti isapange infinite loop yolimbikitsa event mobwerezabwereza', 'Kuti ipake color', 'Kuti ipange PivotTable'],
              optionsEn: ['To prevent infinite recursive event firing when the handler itself writes to cells', 'To apply border colors', 'To refresh Pivots'],
              correctIndex: 0,
              explanation: 'Writing to any cell triggers `Worksheet_Change` again unless `EnableEvents` is temporarily disabled.',
              explanationEn: 'Without toggling `EnableEvents`, each write re-invokes the handler until Excel crashes.'
            }
          ],
          assessment: {
            title: 'VBA vs Office Scripts Strategy',
            titleEn: 'Enterprise Automation Choice & Rollback',
            prompt: 'Ndi liti pamene mungasankhe VBA (`.xlsm`) vs Office Scripts (TypeScript) pa kampani ya ku Malawi?',
            promptEn: 'When should a team choose desktop VBA vs TypeScript Office Scripts + Power Automate?',
            passingCriteria: ['VBA for local COM/PDF/UserForms', 'Office Scripts for cloud scheduled .xlsx pipelines'],
            passingCriteriaEn: ['Desktop COM/hardware/UserForm tools -> VBA', 'Cross-platform cloud web & Power Automate -> Office Scripts']
          },
          furtherReading: ['Microsoft Learn: Office Scripts in Excel Documentation'],
          references: [{ label: 'Microsoft Office Scripts Docs', url: 'https://learn.microsoft.com/en-us/office/dev/scripts/', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'excel-mod-8-modeling',
      tier: 'Professional',
      title: 'Gawo 8: Enterprise Financial Modeling (FAST), 2-Way Sensitivity & Solver',
      titleEn: 'Module 8: Audit-Proof Financial Modeling (FAST), Data Tables & Solver Optimization',
      summary: 'Blue/Black/Green standards, 3-statement integration, 2-Way Sensitivity Data Tables, Goal Seek & Linear Programming Solver.',
      summaryEn: 'Build audit-proof 3-statement financial models, 2-Way What-If Sensitivity Matrices, and constrained Linear Solver plans.',
      lessons: [
        createLesson({
          slug: 'excel-financial-modeling-3statement-fast',
          title: 'Audit-Proof Financial Modeling: FAST Standards, 3-Statement Links & Integrity Checks',
          titleEn: 'Audit-Proof Financial Modeling: FAST Standards, 3-Statement Links & Integrity Checks',
          level: 'Professional',
          duration: '34 min',
          sandboxType: 'javascript',
          introduction:
            'Kukonza financial model yomwe mabanki kapena investors angakhulupirire kumafuna malamulo okhwima: **FAST Standard** (Flexible, Appropriate, Structured, Transparent), Blue/Black/Green font colors, zero hardcoded numbers mkati mwa formulas, ndi Balance Sheet Check (`Assets - (Liabilities + Equity) = 0`)!',
          introEn:
            'Institutional financial models follow the FAST standard (Flexible, Appropriate, Structured, Transparent). Auditors reject spreadsheets containing buried hardcoded magic numbers—requiring strict color coding (Blue inputs, Black formulas, Green cross-sheet links) and automated Balance Sheet zero-checks.',
          objectives: [
            'Kutsatira Font Color Convention: Blue = Hardcoded Input, Black = Same-Sheet Formula, Green = Cross-Sheet Link.',
            'Kumvetsa kulumikizana kwa 3 Financial Statements: Income Statement -> Balance Sheet -> Cash Flow.',
            'Kupeza ndi kukonza Circular References pogwiritsa ntchito Interest Switch (`IF(Switch=1, ...)`).'
          ],
          objectivesEn: [
            'Apply institutional font conventions (Blue = Input, Black = Formula, Green = Cross-Sheet) with zero embedded constants.',
            'Link the 3 Statements cleanly: Net Income -> Retained Earnings & Cash Flow -> Ending Cash on Balance Sheet.',
            'Prevent broken Balance Sheets via automated Audit Flag checks and Circularity Breakers.'
          ],
          prerequisites: ['Excel Formulas, IF & Tables'],
          explanationSections: [
            {
              heading: 'Chifukwa Chake Hardcoded Numbers Mkati Mwa Formulas Ndi Zoletsedwa',
              headingEn: 'Eliminating Buried Constants (`=B5*0.165`) & Auditing with Balance Checks',
              body: 'Ngati mulemba `=B5*0.165` m’masheet 12 ndipo boma lasintha VAT, model yanu yonse ikhala yolakwika! Ikani `16.5%` mu cell ya **Assumptions** yokhala ndi font ya **Blue**, ndipo formulas zonse ziloze kumeneko (`Black` kapena `Green`). Pamwamba pa sheet iliyonse ikani `=IF(ABS(Assets-L_and_E)<0.01, "OK", "ERROR")`.',
              bodyEn:
                'Every driver (tax rate, inflation, headcount growth) belongs on a dedicated Assumptions block formatted in Blue text. Top-level Audit Banner checks across sheets immediately surface any Balance Sheet imbalance before presenting to leadership.'
            }
          ],
          terminology: [
            { term: 'FAST Standard', english: 'Flexible Structured Financial Modeling', chichewa: 'Malamulo okonza Excel financial models kuti zikhale zosavuta kuwunika (audit) ndi kusintha.' },
            { term: 'Circularity Breaker', english: 'Interest Calculation Switch', chichewa: 'IF switch yomwe imabwezeretsa model ikagwa mu #DIV/0! kapena circular interest trap.' }
          ],
          syntaxNotes: 'Assets = Liabilities + Equity | AuditCheck = IF(ROUND(Assets - (Liab + Equity), 2) = 0, "BALANCED", "ERROR!")',
          syntaxNotesEn: 'Blue = Input | Black = Local Formula | Green = Cross-Sheet Link | Separate Assumptions tab.',
          codeExample: `// 3-Statement Linkage & Balance Sheet Integrity Validator
const assumptions = {
  revenueGrowth: 0.15,
  operatingMargin: 0.28,
  taxRate: 0.30,
  capexMwk: 4500000
};

const openingBalance = { cash: 6000000, ppe: 12000000, debt: 5000000, equity: 13000000 };
const revenue = 25000000 * (1 + assumptions.revenueGrowth);
const ebit = revenue * assumptions.operatingMargin;
const netIncome = ebit * (1 - assumptions.taxRate);

// Closing Statement Links
const closingCash = openingBalance.cash + netIncome - assumptions.capexMwk;
const closingPpe = openingBalance.ppe + assumptions.capexMwk;
const closingEquity = openingBalance.equity + netIncome;

const totalAssets = closingCash + closingPpe;
const totalLiabAndEquity = openingBalance.debt + closingEquity;
const balanceDiff = Math.round(totalAssets - totalLiabAndEquity);

console.log({
  revenue: Math.round(revenue),
  netIncome: Math.round(netIncome),
  totalAssets: Math.round(totalAssets),
  totalLiabAndEquity: Math.round(totalLiabAndEquity),
  auditCheck: balanceDiff === 0 ? "BALANCED (0 Diff)" : "ERROR (" + balanceDiff + ")"
});`,
          lineByLine: [
            { line: 'closingEquity = openingBalance.equity + netIncome', meaning: 'Net Income kuchokera ku Income Statement ikukweza Retained Earnings mu Balance Sheet.', meaningEn: 'Links Income Statement Net Income directly into Balance Sheet Equity.' },
            { line: 'balanceDiff === 0', meaning: 'Check yofunikira yotsimikizira kuti Assets = Liabilities + Equity nthawi zonse.', meaningEn: 'Automated accounting identity audit check.' }
          ],
          expectedOutput: `{"revenue":28750000,"netIncome":5635000,"totalAssets":23635000,"totalLiabAndEquity":23635000,"auditCheck":"BALANCED (0 Diff)"}`,
          practicalDemo: {
            scenarioTitle: 'Why `=ROUND(..., 2)` Protects Floating-Point Balance Checks',
            scenarioTitleEn: 'Preventing False Balance Errors from IEEE-754 Precision Drift',
            steps: ['Gwiritsani ntchito `ABS(diff) < 0.01` m’malo mwa `diff = 0` yokha.'],
            stepsEn: ['Compare balance checks against a `0.01` tolerance rather than exact zero.'],
            code: `const fpDiff = (0.1 + 0.2) - 0.3;
console.log("Raw IEEE-754 diff:", fpDiff, "| Audited balanced?", Math.abs(fpDiff) < 0.01);`
          },
          commonMistakes: ['Kulemba `=B5*0.30` mwachindunji mkati mwa formula (magic constant) m’malo molozera ku Blue Assumptions cell.'],
          commonMistakesEn: ['Burying magic numbers inside formulas or leaving Balance Sheet imbalances unchecked across scenario tabs.'],
          troubleshooting: [
            {
              symptom: 'Circular Reference warning stuck at #DIV/0! across all years',
              symptomEn: 'Model permanently stuck in #VALUE! / #DIV/0! loop',
              cause: 'Interest Expense pa average debt (opening + closing cash) yapanga loop yosatha itagwa kamodzi.',
              causeEn: 'Average-debt interest formulas latch errors permanently once any upstream cell divides by zero.',
              fix: 'Ikani `=IF($C$4=1, AvgDebt*Rate, BeginningDebt*Rate)` switch kuti mu reset model masekondi awiri.',
              fixEn: 'Install an Assumptions Circularity Switch (`=IF($B$3=1, ... , 0)`) to zero out the loop and recover cleanly.'
            }
          ],
          exercises: [
            {
              prompt: 'Mtundu wanji wa font womwe uyenera kugwiritsidwa ntchito pa: (a) VAT Assumption `16.5%`, ndi (b) `=Assumptions!B4 * Revenue`?',
              promptEn: 'Which standard modeling font color applies to (a) a hardcoded `16.5%` tax input, and (b) `=Assumptions!B4 * Revenue`?',
              solution: `console.log("(a) Hardcoded Assumption Input = BLUE; (b) Cross-Sheet Formula Link = GREEN!");`
            }
          ],
          quiz: [
            {
              question: 'Patsogolo pa owerenga financial model, font ya **Blue** imatanthauza chiyani?',
              questionEn: 'In institutional financial modeling, what does **Blue** font formatting strictly signify?',
              options: ['Cross-sheet link', 'Hardcoded Input / Assumption yomwe ingasinthidwe ndi wogwiritsa ntchito', 'Error'],
              optionsEn: ['Cross-sheet reference', 'A hardcoded manual input / assumption safe for scenario adjustment', 'A broken cell'],
              correctIndex: 1,
              explanation: 'Blue = Hardcoded Input, Black = Same-Sheet Formula, Green = Cross-Sheet Reference.',
              explanationEn: 'Auditors inspect Blue cells to know every adjustable assumption at a glance.'
            }
          ],
          assessment: {
            title: 'Model Audit Checklist',
            titleEn: 'FAST Compliance Review',
            prompt: 'Tchulani checks zinayi zomwe mumachita musanapereke financial model kwa CFO kapena investor.',
            promptEn: 'List 4 quality-control checks performed before delivering an Excel financial model to executives.',
            passingCriteria: ['Master Balance Check = 0', 'Zero hardcoded formula constants', 'Consistent timeline across columns'],
            passingCriteriaEn: ['Zero Balance Sheet mismatch', 'Zero embedded constants', 'Consistent row timelines & scenario resilience']
          },
          furtherReading: ['FAST Financial Modeling Standard'],
          references: [{ label: 'FAST Standard Organization', url: 'https://www.fast-standard.org/', type: 'Educational Reference' }]
        }),
        createLesson({
          slug: 'excel-what-if-sensitivity-solver-optimization',
          title: 'What-If Sensitivity (2-Way Data Tables, Goal Seek) & Linear Solver Optimization',
          titleEn: 'What-If Sensitivity (2-Way Data Tables, Goal Seek) & Linear Solver Optimization',
          level: 'Professional',
          duration: '34 min',
          sandboxType: 'javascript',
          introduction:
            'Kodi bwanji ngati mtengo wa mafuta ukukwera 15% komanso malonda atsika 10% nthawi imodzi? M’malo molemba ma scenarios 25 pamanja, Excel **2-Way Data Tables**, **Goal Seek**, ndi **Solver (Linear Programming)** zimayesa mazana a combinations ndikupeza njira yopezera phindu lalikulu pansi pa zopinga zenizeni!',
          introEn:
            'Static single-point forecasts fail in volatile markets. Senior Excel analysts deploy **Goal Seek** for break-even targets, **2-Way Data Tables** to visualize joint stress matrices across two assumptions, and the **Solver Add-In** for constrained Linear Programming optimization.',
          objectives: [
            'Kupanga 2-Way Data Table (Row Input Cell & Column Input Cell) yowunika Net Profit matrix.',
            'Kugwiritsa ntchito Goal Seek (Data -> What-If Analysis) kupeza Break-Even Volume.',
            'Kumvetsa **Solver** (Objective Cell Max/Min, Changing Variables, ndi Constraints).'
          ],
          objectivesEn: [
            'Construct 1-Way and 2-Way Data Tables without altering core model sheets.',
            'Solve break-even pricing or volume targets instantaneously using Goal Seek.',
            'Formulate constrained optimization problems (Objective, Decision Variables, Constraints) for Excel Solver.'
          ],
          prerequisites: ['Financial Modeling Standards'],
          explanationSections: [
            {
              heading: '2-Way Sensitivity Data Tables & `Automatic Except for Data Tables`',
              headingEn: 'Building 2-Way Risk Matrices Without Lag',
              body: 'Mu 2-Way Data Table, corner cell yamwamba-kumanzere imalozera ku Net Profit (`=C20`), mzere wapamwamba uli ndi Mitengo (`12k, 15k, 18k`), ndipo column yakumanzere ili ndi Volume (`200, 250, 300`). Kenako Data -> What-If -> Data Table! Ngati Data Tables zambiri zikuchedwetsa sheet, sinthani Formulas -> Calculation Options kukhala **Automatic Except for Data Tables**.',
              bodyEn:
                'Place the linked output metric (`=ProfitCell`) in the top-left corner of the table matrix, input driver A across the top row and driver B down the left column, then map Row/Column Input Cells. Switch Calculation Options to "Automatic Except for Data Tables" in huge models (press F9 when ready).'
            },
            {
              heading: 'Linear Programming ndi Excel Solver (Product Mix Optimization)',
              headingEn: 'Constrained Optimization Using Excel Solver',
              body: 'Goal Seek imangosintha cell imodzi yokha (`1 variable`). Koma ngati muli ndi machine hours 400 ndi budget ya MWK 10M ndipo mukufuna kudziwa kuchuluka kwa Product A ndi Product B kobweretsa phindu lalikulu, **Solver (Simplex LP)** imapeza optimum mix yodalirika!',
              bodyEn:
                'When optimizing across multiple decision variables simultaneously under resource limits (labor hours, budget caps, minimum demand), Solver’s Simplex LP engine discovers the mathematically optimal allocation.'
            }
          ],
          terminology: [
            { term: '2-Way Data Table', english: 'Bivariate Sensitivity Matrix', chichewa: 'Tebulo lomwe limayesa momwe phindu limasinthira pamene drivers ziwiri zikusintha nthawi imodzi.' },
            { term: 'Excel Solver', english: 'Linear/Nonlinear Optimizer', chichewa: 'Add-in yopezera maximum profit kapena minimum cost pansi pa constraints.' }
          ],
          syntaxNotes: 'Data -> What-If Analysis -> Data Table | File -> Options -> Add-ins -> Solver Add-in (Simplex LP)',
          syntaxNotesEn: 'Solver Components: Set Objective (Max/Min) -> By Changing Variable Cells -> Subject to Constraints.',
          codeExample: `// Interactive 2-Way Sensitivity Matrix + Simple LP Resource Optimizer
const fixedCostMwk = 1500000;
const unitVarCost = 8500;
const prices = [12000, 14000, 16000];
const volumes = [350, 500, 650];

// 2-Way Sensitivity Data Table Simulation (Price x Volume -> Net Profit)
const sensitivityMatrix = volumes.map(vol => {
  const row = { volume: vol };
  for (const p of prices) {
    row["MWK_" + p] = Math.round(vol * (p - unitVarCost) - fixedCostMwk);
  }
  return row;
});

// Goal Seek Break-Even Volume at Price = 14000: FixedCost / (Price - VarCost)
const breakEvenUnits = Math.ceil(fixedCostMwk / (14000 - unitVarCost));

console.log("2-Way Sensitivity Profit Matrix:", sensitivityMatrix);
console.log("Goal Seek Break-Even Units @ MWK 14,000:", breakEvenUnits);`,
          lineByLine: [
            { line: 'vol * (p - unitVarCost) - fixedCostMwk', meaning: 'Formula ya phindu yomwe Data Table imayesa pa combination iliyonse ya Price ndi Volume.', meaningEn: 'Evaluates net profit across every Price × Volume combination in the grid.' }
          ],
          expectedOutput: `2-Way Sensitivity Profit Matrix: [{"volume":350,"MWK_12000":-275000,"MWK_14000":425000,"MWK_16000":1125000},...]
Goal Seek Break-Even Units @ MWK 14,000: 273`,
          practicalDemo: {
            scenarioTitle: 'Constrained Product Mix Solver Simulation',
            scenarioTitleEn: 'Linear Solver Allocation Simulator (Max Profit <= 100 Machine Hours)',
            steps: ['Yesani Product A (3 hrs/unit, MWK 5k margin) vs Product B (2 hrs/unit, MWK 4k margin) ndi max 40 units limit.'],
            stepsEn: ['Test feasible combinations under 100-hour capacity to maximize profit.'],
            code: `let best = { a: 0, b: 0, profit: 0 };
for (let a = 0; a <= 33; a++) {
  for (let b = 0; b <= 40; b++) {
    if (3 * a + 2 * b <= 100) {
      const profit = 5000 * a + 4000 * b;
      if (profit > best.profit) best = { a, b, profit };
    }
  }
}
console.log("Solver Optimal Mix:", best);`
          },
          commonMistakes: ['Kukoka Row/Column Input Cell ya Data Table kuchokera ku sheet ina (Excel imakana: Data Table Input Cells ayenera kukhala pa **sheet yomweyo**!).'],
          commonMistakesEn: ['Pointing a Data Table’s Row/Column Input Cell to a cell on a different worksheet—Excel strictly requires input cells to live on the same sheet as the Data Table.'],
          troubleshooting: [
            {
              symptom: 'Every cell inside the 2-Way Data Table displays the exact same profit number',
              symptomEn: 'Data Table filled with identical static values',
              cause: 'Calculation Mode ili pa "Automatic Except for Data Tables" (F9 sinakanikizidwe) kapena Row/Column input cell yasinthana.',
              causeEn: 'Calculation is set to "Automatic Except for Data Tables" (press F9) or Row vs Column input cells were swapped.',
              fix: 'Kanikizani F9 kuti Excel iwerengere table, ndi kutsimikizira kuti Row=Horizontal Header ndi Column=Vertical Header.',
              fixEn: 'Press `F9` to recalculate and verify top-row maps to Row Input Cell while left-column maps to Column Input Cell.'
            }
          ],
          exercises: [
            {
              prompt: 'Pansi pa `fixedCostMwk = 1500000`, `unitVarCost = 8500`, pezani Break-Even Volume ngati mtengo ukhala `16000`.',
              promptEn: 'Find the Break-Even unit volume at a selling price of MWK 16,000.',
              solution: `console.log(Math.ceil(1500000 / (16000 - 8500))); // 200 units`
            }
          ],
          quiz: [
            {
              question: 'Kusiyana kwa Goal Seek ndi Excel Solver ndi chiyani?',
              questionEn: 'When must you step up from Goal Seek to the Excel Solver Add-In?',
              options: ['Goal Seek imatha kusintha cell imodzi yokha popanda constraints; Solver imathandiza ma decision variables ambiri pamodzi ndi constraints zokhwima', 'Goal Seek imangogwira pa Word', 'Palibe kusiyana'],
              optionsEn: ['Goal Seek alters only 1 variable to hit 1 target; Solver optimizes multiple variables under inequality constraints', 'Goal Seek only runs in Word', 'No difference'],
              correctIndex: 0,
              explanation: 'Solver handles multivariate optimization subject to capacity, budget, and integer constraints.',
              explanationEn: 'Solver supports multiple changing variables, Max/Min goals, and inequality/integer constraints.'
            }
          ],
          assessment: {
            title: 'Malawi Agribusiness Supply Solver',
            titleEn: 'Constrained Optimization Spec',
            prompt: 'Fotokozani Objective Cell, Changing Variable Cells, ndi Constraints 3 zokonzera njira yotumizira katundu Lilongwe-Blantyre.',
            promptEn: 'Define Objective, Variable Cells, and 3 Constraints for minimizing Lilongwe-Blantyre freight costs.',
            passingCriteria: ['Min Total Cost objective', 'Non-negativity & warehouse supply/demand constraints'],
            passingCriteriaEn: ['Minimize freight cost objective', 'Decision shipment quantities', 'Supply, demand & non-negativity constraints']
          },
          furtherReading: ['Microsoft Support: Define and Solve a Problem with Solver'],
          references: [{ label: 'Microsoft Support: Excel Solver', url: 'https://support.microsoft.com/en-us/office/define-and-solve-a-problem-by-using-solver-5d1a388f-079d-43ac-a7eb-f63e45925040', type: 'Technical Reference' }]
        })
      ]
    }
  ]
}
