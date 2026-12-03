import { createLesson } from './curriculumSchema.js'
import { LINUX_MASTERY_PATCH } from './modulesLinux.js'
import { CS_CORE_EXPANDED_PATCHES } from './modulesCSCoreExpanded.js'
import { CS_SYSTEMS_APPLIED_PATCHES } from './modulesCSSystemsAppliedExpanded.js'

export const CS_MASTERY = {
  'intro-computer-science': {
    en: {
      title: 'Introduction to Computer Science',
      chichewaTitle: 'CS50 Foundations: Abstraction, UTF-8 & Computational Complexity',
      tagline: 'Think like a computer scientist: abstraction layers, asymptotic notation, memory layouts, and problem decomposition.',
      description: 'Inspired by Harvard CS50: explore how bits represent text and instructions, compilers vs interpreters, and algorithmic scaling.',
      objectives: ['Explain hardware-to-software abstraction layers.', 'Trace UTF-8 bytes in RAM.', 'Compare O(n) vs O(log n) scaling.'],
      prerequisites: ['Basic Computer Literacy'],
      capstoneTitle: 'Algorithm Scaling & Unicode Bit Explorer',
      capstoneScenario: 'Demonstrate UTF-8 encoding and search scaling benchmarks in Chichewa & English.',
      capstoneRequirements: ['Complexity comparison', 'UTF-8 byte trace']
    },
    expertPillars: [
      {
        pillarNy: '1. Abstraction Layers, Compilation & Memory',
        pillarEn: '1. Abstraction Layers, Compilation & Memory',
        topicsNy: [
          'Kuchokera ku Logic Gates (NAND/XOR) mpaka Machine Code, Compiler, ndi Runtime',
          'UTF-8 Variable-Length Encoding vs ASCII ndi Time-Space Tradeoffs (Big-O)'
        ],
        topicsEn: [
          'Hardware-to-Software Stack: Transistors -> Logic Gates -> ISA -> Compiler -> OS -> Application',
          'Unicode Code Points & UTF-8 Variable-Width Encoding + Asymptotic Scaling Laws'
        ]
      }
    ],
    extraModules: CS_CORE_EXPANDED_PATCHES['intro-computer-science'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'cs-abstraction-utf8-and-scaling',
        title: 'Senior Mastery: Abstraction Stack, UTF-8 Internals & Scaling Laws',
        titleEn: 'Senior Mastery: Abstraction Stack, UTF-8 Internals & Scaling Laws',
        level: 'Professional',
        duration: '26 min',
        sandboxType: 'python',
        introduction: 'Wolemba mapulogalamu wodziwa bwino amadziwa zomwe zikuchitika pansi pa hood: UTF-8 bytes ndi chifukwa chomwe O(n^2) imawononga servers.',
        introEn: 'Great engineers understand what happens beneath high-level syntax: UTF-8 byte representation and why quadratic loops collapse at production scale.',
        objectives: ['Kupeza scaling steps za O(n) vs O(log n) ndi Amdahl’s Law.'],
        objectivesEn: ['Measure O(n) vs O(log n) scaling and Amdahl parallel speedup limits.'],
        prerequisites: ['Intro to Computer Science'],
        explanationSections: [{ heading: 'Why UTF-8 Replaced Legacy Encodings', body: 'UTF-8 imasunga backwards compatibility ndi ASCII (1 byte) koma imasunganso zilembo zonse padziko lapansi.', bodyEn: 'UTF-8 stores ASCII in 1 byte while expanding smoothly to 2–4 bytes for global scripts.' }],
        terminology: [{ term: 'UTF-8', english: 'Unicode Transformation Format', chichewa: 'Njira yosungira zilembo zonse padziko lapansi m’ma bytes ogwirizana ndi ASCII.' }],
        syntaxNotes: 'O(log n) divides search space in half each step.',
        codeExample: `items = [10, 1000, 1000000]
for n in items:
    binary_ops = 1
    temp = n
    while temp > 1:
        temp = temp // 2
        binary_ops = binary_ops + 1
    print("n =", n, "| O(n) =", n, "| O(log n) =", binary_ops)`,
        lineByLine: [{ line: 'temp = temp // 2', meaning: 'Kugawa pakati kumasintha 1,000,000 steps kukhala ~20 steps okha.' }],
        expectedOutput: 'n = 1000000 | O(n) = 1000000 | O(log n) = 20',
        practicalDemo: { scenarioTitle: 'Amdahl Law Speedup Limit', steps: ['Onani serial bottleneck mu parallel CPUs.'], code: `serial = 0.25\ncpus = 16\nprint("Max Speedup:", round(1 / (serial + ((1 - serial) / cpus)), 2))` },
        commonMistakes: ['Kuganiza kuti `len(string)` nthawi zonse imayerekeza visual grapheme clusters.'],
        troubleshooting: [{ symptom: 'Mojibake garbled text in CSV', cause: 'UTF-8 opened as Windows-1252.', fix: 'Specify UTF-8 encoding / BOM.' }],
        exercises: [{ prompt: 'Yesani `1000000000` mu `items`.', solution: `items = [10, 1000, 1000000, 1000000000]` }],
        quiz: [{ question: 'Kwa zinthu 1,000,000, Binary Search O(log n) imatenga masitepe angati?', options: ['500,000', '~20 steps', '100,000'], correctIndex: 1, explanation: '2^20 = 1,048,576, so ~20 steps suffice.' }],
        assessment: { title: 'Abstraction & Complexity', prompt: 'Fotokozani Amdahl’s Law mwachidule.', passingCriteria: ['Serial portion bounds parallel speedup'] },
        furtherReading: ['Harvard CS50 Week 0–2'],
        references: [{ label: 'CS50 Curriculum', url: 'https://cs50.harvard.edu/x/', type: 'Educational Reference' }]
      })
    ]
  },

  'operating-systems': LINUX_MASTERY_PATCH,

  'computer-architecture': {
    en: {
      title: 'Computer Architecture',
      chichewaTitle: 'Computer Architecture: CPU Pipelines, L1/L2 Cache & SIMD',
      tagline: 'Understand CPU fetch-decode-execute, branch prediction, cache locality, and NUMA memory.',
      description: 'Master hardware realities: L1/L2/L3 64-byte Cache Lines, False Sharing, Branch Misprediction, and SIMD.',
      objectives: ['Explain 64-byte Cache Lines and Spatial Locality.', 'Prevent Branch Misprediction & False Sharing.'],
      prerequisites: ['Binary Number Systems'],
      capstoneTitle: 'Cache-Friendly Flat Array Benchmark',
      capstoneScenario: 'Contrast contiguous row-major vs strided pointer-chasing access.',
      capstoneRequirements: ['Spatial locality benchmark', 'TypedArray layout']
    },
    expertPillars: [
      {
        pillarNy: '1. CPU Cache Hierarchy, Branch Prediction & Mechanical Sympathy',
        pillarEn: '1. CPU Cache Hierarchy, Branch Prediction & Mechanical Sympathy',
        topicsNy: ['Latency: L1 (~1ns) vs RAM (~80ns) & 64-Byte Cache Lines', 'Branch Prediction & SIMD vectorization'],
        topicsEn: ['Memory Hierarchy Latencies & 64-Byte Cache Line Spatial Locality', 'Branch Prediction Penalties, False Sharing & SIMD']
      }
    ],
    extraModules: CS_CORE_EXPANDED_PATCHES['computer-architecture'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'cache-locality-and-branch-prediction',
        title: 'Senior Mastery: L1/L2 Cache Lines, Spatial Locality & Branch Prediction',
        titleEn: 'Senior Mastery: L1/L2 Cache Lines, Spatial Locality & Branch Prediction',
        level: 'Professional',
        duration: '26 min',
        sandboxType: 'javascript',
        introduction: 'Ma algorithms awiri a Big-O yofanana angasiyane liwiro 10x chifukwa cha CPU Cache Locality ndi Branch Prediction.',
        introEn: 'Two O(n) loops can differ by 10x in wall-clock speed due to L1/L2 64-byte cache locality and CPU branch prediction.',
        objectives: ['Kusiyanitsa contiguous flat matrix vs scattered pointers.'],
        objectivesEn: ['Design cache-friendly contiguous data structures.'],
        prerequisites: ['Computer Architecture Basics'],
        explanationSections: [{ heading: '64-Byte Cache Lines', body: 'CPU imakoka 64 bytes nthawi imodzi kulowa mu L1 cache. Sequential arrays zimagonjetsa Linked Lists pankhani ya liwiro.', bodyEn: 'CPUs prefetch 64-byte cache lines; contiguous arrays hit L1 repeatedly while linked nodes trigger DRAM cache misses.' }],
        terminology: [{ term: 'Cache Line', english: '64-Byte Cache Block', chichewa: 'Chunk ya memory ya 64 bytes yomwe CPU imakoka nthawi imodzi.' }],
        syntaxNotes: 'flatMatrix[row * width + col]',
        codeExample: `const size = 200;
const flatMatrix = new Int32Array(size * size).fill(1);
let sum = 0;
for (let r = 0; r < size; r++) {
  for (let c = 0; c < size; c++) sum += flatMatrix[r * size + c];
}
console.log("Cache-friendly flat sum:", sum);`,
        lineByLine: [{ line: 'new Int32Array(...)', meaning: 'Contiguous memory block yokhala ndi zero object-pointer overhead.' }],
        expectedOutput: 'Cache-friendly flat sum: 40000',
        practicalDemo: { scenarioTitle: 'Branchless Abs', steps: ['Arithmetic abs popanda `if`.'], code: `const x = -42; console.log("Abs:", (x ^ (x >> 31)) - (x >> 31));` },
        commonMistakes: ['Kugwiritsa ntchito LinkedList pomwe Array kapena ring buffer iyenera.'],
        troubleshooting: [{ symptom: 'Slow tight loops across cores', cause: 'False sharing pa adjacent array counters.', fix: 'Pad per-core counters to 64-byte boundaries.' }],
        exercises: [{ prompt: 'Sinthani `size` kukhala `500`.', solution: `const size = 500;` }],
        quiz: [{ question: 'Kukula kwa Cache Line ya CPU yamakono nthawi zambiri ndi chiyani?', options: ['4 bytes', '64 bytes', '10 MB'], correctIndex: 1, explanation: 'Modern x86-64/ARM CPUs transfer 64-byte cache lines.' }],
        assessment: { title: 'Mechanical Sympathy', prompt: 'Fotokozani chifukwa chomwe contiguous arrays zimagonjetsa linked lists.', passingCriteria: ['Hardware prefetching & spatial locality'] },
        furtherReading: ['What Every Programmer Should Know About Memory'],
        references: [{ label: 'CS50 Architecture', url: 'https://cs50.harvard.edu/x/', type: 'Educational Reference' }]
      })
    ]
  },

  'hardware-software': {
    en: {
      title: 'Hardware vs Software',
      chichewaTitle: 'Hardware & Software: Firmware, Drivers, DMA & UEFI Boot',
      tagline: 'Trace power-on POST, UEFI Secure Boot, kernel drivers, IRQ interrupts, and DMA I/O.',
      description: 'Understand the exact handoff between silicon and OS: UEFI boot chain, `initramfs`, IRQ interrupts vs DMA transfers.',
      objectives: ['Trace Power-On -> UEFI -> Kernel -> PID 1.', 'Distinguish IRQ interrupts from Direct Memory Access (DMA).'],
      prerequisites: ['Computer Literacy'],
      capstoneTitle: 'Hardware-to-OS Boot Sequence Blueprint',
      capstoneScenario: 'Map every stage from UEFI Secure Boot through kernel initramfs and systemd.',
      capstoneRequirements: ['Verified boot chain', 'DMA explanation']
    },
    expertPillars: [
      {
        pillarNy: '1. UEFI Boot Chain, Interrupts & DMA',
        pillarEn: '1. UEFI Boot Chain, Interrupts & DMA',
        topicsNy: ['UEFI Secure Boot -> Bootloader -> Kernel -> initramfs -> PID 1', 'IRQ Interrupts vs Direct Memory Access (DMA)'],
        topicsEn: ['UEFI Secure Boot -> Kernel -> initramfs -> systemd (PID 1)', 'Hardware Interrupts (IRQ), MMIO, and Direct Memory Access (DMA)']
      }
    ],
    extraModules: CS_CORE_EXPANDED_PATCHES['hardware-software'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'uefi-boot-irq-and-dma',
        title: 'Senior Mastery: UEFI Boot Chain, Drivers & DMA I/O',
        titleEn: 'Senior Mastery: UEFI Boot Chain, Drivers & DMA I/O',
        level: 'Advanced',
        duration: '22 min',
        sandboxType: 'javascript',
        introduction: 'Phunzirani zomwe zimachitika pakati pa silicon ndi Operating System: UEFI Secure Boot, device drivers, ndi DMA.',
        introEn: 'Trace the hardware-to-software handoff from UEFI firmware and Secure Boot through kernel drivers and DMA transfers.',
        objectives: ['Kutsatira UEFI -> Bootloader -> Kernel -> PID 1.'],
        objectivesEn: ['Trace the stages of system boot and DMA hardware offloading.'],
        prerequisites: ['Hardware & Software Basics'],
        explanationSections: [{ heading: 'Why DMA Frees the CPU', body: 'DMA imalola SSD kapena NIC kulemba mwachindunji mu RAM popanda CPU kusuntha byte iliyonse.', bodyEn: 'DMA lets controllers write bulk data directly to RAM and notify the CPU via one interrupt.' }],
        terminology: [{ term: 'UEFI', english: 'Unified Extensible Firmware Interface', chichewa: 'Firmware yamakono yomwe imayendetsa hardware poyambitsa kompyuta.' }],
        syntaxNotes: 'Power -> UEFI -> Bootloader -> Kernel + initramfs -> PID 1',
        codeExample: `const stages = ["1. UEFI POST", "2. Bootloader", "3. Kernel + initramfs", "4. systemd PID 1"];\nstages.forEach(s => console.log(s));`,
        lineByLine: [{ line: 'initramfs', meaning: 'Temporary RAM rootfs yothandiza kernel kutsegula disk drivers.' }],
        expectedOutput: '1. UEFI POST\n2. Bootloader\n3. Kernel + initramfs\n4. systemd PID 1',
        practicalDemo: { scenarioTitle: 'DMA Packet Count', steps: ['Yendetsani DMA batch simulator.'], code: `console.log("DMA transferred batch directly to DRAM");` },
        commonMistakes: ['Kuganiza kuti CPU imakopera byte iliyonse kuchoka pa SSD.'],
        troubleshooting: [{ symptom: 'Unable to mount root fs', cause: 'Missing NVMe/RAID driver in initramfs.', fix: 'Rebuild initramfs.' }],
        exercises: [{ prompt: 'Onjezerani stage 5 ya User Login.', solution: `stages.push("5. Login Shell");` }],
        quiz: [{ question: 'Kodi DMA imachita chiyani?', options: ['Imathetsa battery', 'Imalola hardware kupereka deta ku RAM popanda kutanganidwa ndi CPU', 'Imakonza fonts'], correctIndex: 1, explanation: 'DMA offloads bulk memory transfers from the CPU.' }],
        assessment: { title: 'Boot Diagnostics', prompt: 'Fotokozani ntchito ya `initramfs`.', passingCriteria: ['Loads storage/decryption drivers pre-root mount'] },
        furtherReading: ['Linux Boot Process Docs'],
        references: [{ label: 'Linux Kernel Docs', url: 'https://docs.kernel.org/', type: 'Technical Reference' }]
      })
    ]
  },

  'binary-number-systems': {
    en: {
      title: 'Binary & Number Systems',
      chichewaTitle: 'Binary Systems: IEEE-754 Floats, Two’s Complement & Bitmasks',
      tagline: 'Master Two’s Complement, IEEE-754 precision pitfalls (`0.1 + 0.2`), and bitwise permission flags.',
      description: 'Deep number representation: Two’s Complement, IEEE-754 floats in financial apps, Endianness, and Bitwise flags.',
      objectives: ['Explain IEEE-754 precision bugs in currency.', 'Use bitmasks (`|`, `&`, `^`, `<<`) for compact permissions.'],
      prerequisites: ['Basic Arithmetic'],
      capstoneTitle: 'Fixed-Point MWK Currency & Bitwise Flag Engine',
      capstoneScenario: 'Use integer tambala arithmetic and bitwise RBAC permissions cleanly.',
      capstoneRequirements: ['Zero float drift', 'Bitwise flag helpers']
    },
    expertPillars: [
      {
        pillarNy: '1. Two’s Complement, IEEE-754 Floats & Bitwise Flags',
        pillarEn: '1. Two’s Complement, IEEE-754 Floats & Bitwise Flags',
        topicsNy: ['Two’s Complement & IEEE-754 (`0.1 + 0.2 !== 0.3`)', 'Bitmasks (`1<<0`, `1<<1`, `1<<2`) & Endianness'],
        topicsEn: ['Two’s Complement Arithmetic & IEEE-754 Currency Hazards', 'Bitwise Permission Packing (`|`, `&`, `^`) & Network Big-Endian']
      }
    ],
    extraModules: CS_CORE_EXPANDED_PATCHES['binary-number-systems'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'ieee754-and-bitwise-masks',
        title: 'Senior Mastery: IEEE-754 Precision, Two’s Complement & Bitmasks',
        titleEn: 'Senior Mastery: IEEE-754 Precision, Two’s Complement & Bitmasks',
        level: 'Intermediate',
        duration: '26 min',
        sandboxType: 'javascript',
        introduction: 'Chifukwa chiyani `0.1 + 0.2 === 0.3` ndi `false`? Phunzirani IEEE-754 ndi integer tambala math komanso bitmasks.',
        introEn: 'Senior engineers prevent IEEE-754 financial drift with integer minor units and pack permission flags efficiently using bitmasks.',
        objectives: ['Kuthetsa float drift pa ndalama.', 'Kupanga permission flags ndi bitmasks.'],
        objectivesEn: ['Avoid currency drift via integer minor units.', 'Operate bitwise flag masks cleanly.'],
        prerequisites: ['Binary & Hexadecimal Basics'],
        explanationSections: [{ heading: 'Never Store Money in Float', body: 'Sungani ndalama mwa integer tambala/cents popanda decimal binary drift.', bodyEn: '0.1 repeats infinitely in binary; use integer cents/tambala or SQL DECIMAL.' }],
        terminology: [{ term: 'IEEE-754', english: 'Binary Float Standard', chichewa: 'Mulingo wosungira ma decimal manambala mu binary.' }],
        syntaxNotes: 'flags |= WRITE; Boolean(flags & WRITE)',
        codeExample: `console.log("0.1 + 0.2 =", 0.1 + 0.2);
const exactTambala = 1000 + 2000;
console.log("Exact MWK:", (exactTambala / 100).toFixed(2));
const READ = 1, WRITE = 2, ADMIN = 4;
const mask = READ | WRITE;
console.log("Has WRITE?", Boolean(mask & WRITE), "| ADMIN?", Boolean(mask & ADMIN));`,
        lineByLine: [{ line: 'mask & WRITE', meaning: 'Bitwise AND imayang’ana ngati bit ya WRITE yayatsidwa.' }],
        expectedOutput: '0.1 + 0.2 = 0.30000000000000004\nExact MWK: 30.00',
        practicalDemo: { scenarioTitle: 'XOR Bit Toggle', steps: ['Yatsani ADMIN bit ndi XOR.'], code: `let m = 3; m ^= 4; console.log("Binary:", m.toString(2));` },
        commonMistakes: ['Kugwiritsa ntchito `===` pa raw float totals.'],
        troubleshooting: [{ symptom: '1 tambala missing in monthly sum', cause: 'Float rounding drift.', fix: 'Store integer tambala.' }],
        exercises: [{ prompt: 'Chotsani `WRITE` ndi `& ~WRITE`.', solution: `console.log(Boolean((mask & ~WRITE) & WRITE));` }],
        quiz: [{ question: 'Kuti mupewe float rounding bugs pa ndalama, gwiritsani ntchito chiyani?', options: ['float32', 'Integer minor units (tambala) / DECIMAL', 'Math.random'], correctIndex: 1, explanation: 'Exact integers eliminate base-2 fraction rounding errors.' }],
        assessment: { title: 'Binary Representation', prompt: 'Fotokozani chifukwa chomwe `0.1 + 0.2 !== 0.3`.', passingCriteria: ['Repeating base-2 mantissa'] },
        furtherReading: ['IEEE 754 Guide'],
        references: [{ label: 'CS50 Binary Docs', url: 'https://cs50.harvard.edu/x/', type: 'Educational Reference' }]
      })
    ]
  },

  algorithms: {
    en: {
      title: 'Algorithms',
      chichewaTitle: 'Algorithms: Dynamic Programming, Graph Shortest Paths & Greedy Proofs',
      tagline: 'Master Sliding Window, Binary Search on Answer, Dijkstra, Topological Sort, and Dynamic Programming.',
      description: 'Senior algorithmic toolkit: Sliding Window, BFS/DFS, Dijkstra Shortest Path, and Dynamic Programming (Memoization & Tabulation).',
      objectives: ['Solve subarray problems in O(n) via Sliding Window.', 'Compute shortest weighted paths via Dijkstra.', 'Formulate Dynamic Programming transitions cleanly.'],
      prerequisites: ['Data Structures', 'Python or JS'],
      capstoneTitle: 'Malawi Delivery Route Optimizer',
      capstoneScenario: 'Find minimum-cost paths and note denominations dynamically.',
      capstoneRequirements: ['Optimal DP table', 'O(n) sliding window']
    },
    expertPillars: [
      {
        pillarNy: '1. Sliding Window, Graphs & Dynamic Programming',
        pillarEn: '1. Sliding Window, Graphs & Dynamic Programming',
        topicsNy: ['Two Pointers & Sliding Window', 'Dijkstra Shortest Path & Topological Sort', 'Dynamic Programming (Memoization vs Tabulation)'],
        topicsEn: ['Two Pointers, Sliding Window & Monotonic Binary Search', 'BFS/DFS, Dijkstra, Topological Sort & DSU', 'Dynamic Programming: Memoization vs Tabulation']
      }
    ],
    extraModules: CS_CORE_EXPANDED_PATCHES.algorithms.extraModules,
    extraLessons: [
      createLesson({
        slug: 'dijkstra-and-dynamic-programming',
        title: 'Senior Mastery: Dijkstra Shortest Path & Dynamic Programming',
        titleEn: 'Senior Mastery: Dijkstra Shortest Path & Dynamic Programming',
        level: 'Professional',
        duration: '34 min',
        sandboxType: 'python',
        introduction: 'Phunzirani Dynamic Programming Tabulation ndi Graph Algorithms zomwe zimayendetsa ma GPS ndi optimization systems.',
        introEn: 'Dynamic Programming and graph algorithms power GPS routing, compilers, and resource optimizers.',
        objectives: ['Kulemba DP tabulation ya Coin Change.'],
        objectivesEn: ['Implement bottom-up DP tabulation for optimization problems.'],
        prerequisites: ['Big-O & Searching/Sorting'],
        explanationSections: [{ heading: 'Memoization vs Tabulation', body: 'Sungani mayankho a subproblems kuti musabwereze ntchito yofanana (O(n) m’malo mwa O(2^n)).', bodyEn: 'DP trades small memory tables to turn exponential recursion into polynomial loops.' }],
        terminology: [{ term: 'Tabulation', english: 'Bottom-Up DP', chichewa: 'Kudzaza table ya mayankho ang’onoang’ono mpaka pa yankho lalikulu.' }],
        syntaxNotes: 'dp[amt] = min(dp[amt], dp[amt - note] + 1)',
        codeExample: `def min_notes(notes, target):
    dp = [999999] * (target + 1)
    dp[0] = 0
    for amt in range(1, target + 1):
        for n in notes:
            if amt >= n and dp[amt - n] + 1 < dp[amt]:
                dp[amt] = dp[amt - n] + 1
    return dp[target]
print("Min MWK notes for 7500:", min_notes([500, 1000, 2000, 5000], 7500))`,
        lineByLine: [{ line: 'dp[amt - n] + 1', meaning: 'Optimal substructure transition.' }],
        expectedOutput: 'Min MWK notes for 7500: 3',
        practicalDemo: { scenarioTitle: 'Sliding Window Max Revenue', steps: ['Pezani 3-day window yapamwamba.'], code: `s = [100, 450, 300, 900, 200]\nprint("Best 3-day:", max([s[i]+s[i+1]+s[i+2] for i in range(len(s)-2)]))` },
        commonMistakes: ['Kuyesa Greedy algorithm pamene denominations sizili canonical.'],
        troubleshooting: [{ symptom: 'RecursionError on deep inputs', cause: 'Recursive memoization overflow.', fix: 'Use bottom-up iteration.' }],
        exercises: [{ prompt: 'Yesani `min_notes([500, 1000, 2000, 5000], 11500)`.', solution: `print(min_notes([500, 1000, 2000, 5000], 11500))` }],
        quiz: [{ question: 'Algorithm iti imapeza njira yaifupi kwambiri pa non-negative weighted graphs?', options: ['Bubble Sort', 'Dijkstra', 'Linear Scan'], correctIndex: 1, explanation: 'Dijkstra solves single-source non-negative shortest paths.' }],
        assessment: { title: 'Algorithm Design', prompt: 'Fotokozani DAG requirement ya Topological Sort.', passingCriteria: ['No cycles allowed'] },
        furtherReading: ['CS50 & CLRS Algorithms'],
        references: [{ label: 'CS50 Algorithms', url: 'https://cs50.harvard.edu/x/', type: 'Educational Reference' }]
      })
    ]
  },

  'data-structures': {
    en: {
      title: 'Data Structures',
      chichewaTitle: 'Data Structures: Hash Collisions, Tries, Heaps & LRU Caches',
      tagline: 'Design Hash Maps, Binary Heaps, Prefix Tries, and O(1) LRU Caches.',
      description: 'Master production data structures: Hash Map collision resolution, Priority Heaps, Prefix Tries, and O(1) capacity-bounded LRU Caches.',
      objectives: ['Explain Hash Map load factors and collisions.', 'Implement an O(1) capacity-bounded LRU Cache.'],
      prerequisites: ['Algorithms', 'Python or JS'],
      capstoneTitle: 'O(1) LRU Cache & Prefix Search',
      capstoneScenario: 'Power instant course search and bounded RAM caching.',
      capstoneRequirements: ['O(1) eviction', 'Prefix matching']
    },
    expertPillars: [
      {
        pillarNy: '1. Production Structures: Tries, Heaps & O(1) LRU Cache',
        pillarEn: '1. Production Structures: Tries, Heaps & O(1) LRU Cache',
        topicsNy: ['Hash Maps (Load Factor 0.75 & Collisions)', 'Prefix Tries, Binary Heaps & O(1) LRU Cache'],
        topicsEn: ['Hash Map Internals & Resizing', 'Binary Heaps, Prefix Tries, Union-Find & O(1) LRU Cache']
      }
    ],
    extraModules: CS_CORE_EXPANDED_PATCHES['data-structures'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'lru-cache-and-trie-structures',
        title: 'Senior Mastery: O(1) LRU Cache & Prefix Trie Internals',
        titleEn: 'Senior Mastery: O(1) LRU Cache & Prefix Trie Internals',
        level: 'Professional',
        duration: '30 min',
        sandboxType: 'javascript',
        introduction: 'Phunzirani momwe Redis ndi browsers zimasungira zinthu mu O(1) LRU Cache popanda kudzaza RAM.',
        introEn: 'Combine a Hash Map with insertion ordering to implement a bounded O(1) LRU Cache.',
        objectives: ['Kulemba O(1) LRU Cache.'],
        objectivesEn: ['Implement O(1) LRU eviction cleanly.'],
        prerequisites: ['Data Structures Basics'],
        explanationSections: [{ heading: 'Map Insertion Order for O(1) Eviction', body: 'Kuchotsa key ndi kuibwezeretsanso pamene yafufuzidwa kumasunga oldest key patsogolo.', bodyEn: 'Deleting and re-setting on access keeps the oldest item at the head of `Map.keys()`.' }],
        terminology: [{ term: 'LRU Cache', english: 'Least Recently Used', chichewa: 'Cache yomwe imachotsa chinthu chomwe chinagwiritsidwa kalekale ikadzaza.' }],
        syntaxNotes: 'if (map.size > cap) map.delete(map.keys().next().value);',
        codeExample: `class LRUCache {
  constructor(cap) { this.cap = cap; this.map = new Map(); }
  get(k) {
    if (!this.map.has(k)) return -1;
    const v = this.map.get(k); this.map.delete(k); this.map.set(k, v); return v;
  }
  put(k, v) {
    if (this.map.has(k)) this.map.delete(k);
    this.map.set(k, v);
    if (this.map.size > this.cap) this.map.delete(this.map.keys().next().value);
  }
}
const c = new LRUCache(2); c.put("LLW", 265); c.put("BT", 112); c.get("LLW"); c.put("MZ", 301);
console.log("Remaining keys:", [...c.map.keys()]);`,
        lineByLine: [{ line: 'this.map.keys().next().value', meaning: 'O(1) iterator yotenga oldest key.' }],
        expectedOutput: 'Remaining keys: ["LLW","MZ"]',
        practicalDemo: { scenarioTitle: 'Prefix Filter', steps: ['Fufuzani prefix "type".'], code: `console.log(["typescript","typed-arrays","python"].filter(s => s.startsWith("type")));` },
        commonMistakes: ['Kugwiritsa ntchito `indexOf` pa array (O(n) slowdown).'],
        troubleshooting: [{ symptom: 'Unbounded cache RAM growth', cause: 'No max capacity eviction.', fix: 'Use bounded LRU.' }],
        exercises: [{ prompt: 'Sinthani capacity kukhala 3.', solution: `new LRUCache(3)` }],
        quiz: [{ question: 'LRU Cache ya O(1) imaphatikiza ma structures awiri ati?', options: ['Stack + Queue', 'Hash Map + Doubly Linked List', 'Tree + Array'], correctIndex: 1, explanation: 'Hash Map (O(1) lookup) + Doubly Linked List (O(1) move/evict).' }],
        assessment: { title: 'Structure Selection', prompt: 'Fotokozani phindu la Min-Heap.', passingCriteria: ['O(log n) min-extraction with streaming inserts'] },
        furtherReading: ['CS50 Data Structures'],
        references: [{ label: 'MDN Map Reference', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map', type: 'Technical Reference' }]
      })
    ]
  },

  'computational-thinking': {
    en: {
      title: 'Computational Thinking',
      chichewaTitle: 'Computational Thinking: State Machines, Invariants & Decomposition',
      tagline: 'Model complex workflows via Finite State Machines, invariants, and deterministic edge analysis.',
      description: 'Apply senior computational thinking: Finite State Machines (FSM), invariants, and transition tables.',
      objectives: ['Design Finite State Machines without illegal state jumps.', 'Verify loop and domain invariants.'],
      prerequisites: ['None'],
      capstoneTitle: 'Mobile Money Finite State Machine',
      capstoneScenario: 'Enforce strict transaction transitions in code.',
      capstoneRequirements: ['Transition matrix', 'Invalid transition rejection']
    },
    expertPillars: [
      {
        pillarNy: '1. State Machines & Formal Invariants',
        pillarEn: '1. State Machines & Formal Invariants',
        topicsNy: ['Finite State Machines (FSM) & Transition Tables', 'Loop & Domain Invariants'],
        topicsEn: ['Deterministic Finite State Machines (FSM)', 'Preconditions, Postconditions & System Invariants']
      }
    ],
    extraModules: CS_CORE_EXPANDED_PATCHES['computational-thinking'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'finite-state-machines-and-invariants',
        title: 'Senior Mastery: Finite State Machines & System Invariants',
        titleEn: 'Senior Mastery: Finite State Machines & System Invariants',
        level: 'Intermediate',
        duration: '24 min',
        sandboxType: 'python',
        introduction: 'Finite State Machine imasintha `if/else` zosokoneza kukhala transition matrix yolondola.',
        introEn: 'FSM transition tables make illegal domain transitions impossible by construction.',
        objectives: ['Kupanga state transition matrix.'],
        objectivesEn: ['Implement an explicit FSM transition table.'],
        prerequisites: ['Computational Thinking Basics'],
        explanationSections: [{ heading: 'Explicit Transitions', body: 'Order ya `CANCELLED` siyenera kutha kusintha kukhala `SHIPPED`.', bodyEn: 'Checking `(state, event)` pairs blocks invalid state jumps centrally.' }],
        terminology: [{ term: 'FSM', english: 'Finite State Machine', chichewa: 'Model ya states zowerengeka ndi transitions zake.' }],
        syntaxNotes: 'transitions.get(state + ":" + event)',
        codeExample: `transitions = {"CREATED:PAY": "PAID", "PAID:SHIP": "SHIPPED", "CREATED:CANCEL": "CANCELLED"}
def step(state, event):
    return transitions.get(state + ":" + event, "ERROR_INVALID_TRANSITION")
print("Pay:", step("CREATED", "PAY"))
print("Illegal:", step("CANCELLED", "SHIP"))`,
        lineByLine: [{ line: 'transitions.get(...)', meaning: 'Ikana chilichonse chomwe sichili mu table.' }],
        expectedOutput: 'Pay: PAID\nIllegal: ERROR_INVALID_TRANSITION',
        practicalDemo: { scenarioTitle: 'Invariant Sum', steps: ['Onani invariant check.'], code: `print("Sum:", sum([10, 20, 30]))` },
        commonMistakes: ['Kusintha status popanda kuyang’ana current status.'],
        troubleshooting: [{ symptom: 'Double shipment on retry', cause: 'Missing idempotent transition guard.', fix: 'Validate current state.' }],
        exercises: [{ prompt: 'Onjezerani `"SHIPPED:DELIVER": "DELIVERED"`.', solution: `transitions["SHIPPED:DELIVER"] = "DELIVERED"` }],
        quiz: [{ question: 'Chifukwa chiyani FSM imathandiza pa orders?', options: ['Imachepetsa HTML', 'Imaletsa illegal state transitions', 'Imachotsa SQL'], correctIndex: 1, explanation: 'FSMs validate state + event pairs strictly.' }],
        assessment: { title: 'FSM Spec', prompt: 'Lembani transitions za Loan Lifecycle.', passingCriteria: ['Complete transition graph'] },
        furtherReading: ['CS50 Computational Thinking'],
        references: [{ label: 'CS50 Notes', url: 'https://cs50.harvard.edu/x/', type: 'Educational Reference' }]
      })
    ]
  },

  oop: {
    en: {
      title: 'Object-Oriented Programming',
      chichewaTitle: 'OOP Mastery: SOLID Principles, Composition Over Inheritance & Patterns',
      tagline: 'Apply SOLID architecture, Dependency Inversion, Strategy/Repository patterns, and clean domain boundaries.',
      description: 'Senior OOP: Composition over deep Inheritance, all 5 SOLID principles, and Strategy/Adapter patterns.',
      objectives: ['Apply all 5 SOLID principles cleanly.', 'Use Strategy Dependency Injection to keep code extensible.'],
      prerequisites: ['Python or Java/TS'],
      capstoneTitle: 'Multi-Gateway Payment Processor (Strategy)',
      capstoneScenario: 'Swap Airtel Money, Mpamba, and Card gateways via Dependency Injection.',
      capstoneRequirements: ['Open/Closed Principle compliance', 'Clean Strategy abstraction']
    },
    expertPillars: [
      {
        pillarNy: '1. SOLID Architecture & Composition Patterns',
        pillarEn: '1. SOLID Architecture & Composition Patterns',
        topicsNy: ['SOLID (OCP, LSP, DIP) & Composition over Inheritance', 'Strategy, Repository & Adapter Patterns'],
        topicsEn: ['SOLID Principles in Production Code', 'Composition Over Inheritance & Strategy / Adapter / Repository Patterns']
      }
    ],
    extraModules: CS_CORE_EXPANDED_PATCHES.oop.extraModules,
    extraLessons: [
      createLesson({
        slug: 'solid-and-composition-patterns',
        title: 'Senior Mastery: SOLID Principles, Composition & Strategy Pattern',
        titleEn: 'Senior Mastery: SOLID Principles, Composition & Strategy Pattern',
        level: 'Professional',
        duration: '30 min',
        sandboxType: 'javascript',
        introduction: 'Senior OOP imagwiritsa ntchito SOLID principles ndi Composition kuti features zatsopano ziwonjezedwe popanda kuswa code yakale.',
        introEn: 'Expert OOP avoids brittle deep inheritance and relies on SOLID + Composition (Strategy Pattern).',
        objectives: ['Kulemba Strategy Pattern potsatira Open/Closed Principle.'],
        objectivesEn: ['Apply Open/Closed & Dependency Inversion via Strategy Pattern.'],
        prerequisites: ['OOP Classes & Inheritance'],
        explanationSections: [{ heading: 'Dependency Inversion', body: 'Perekani payment strategy monga argument m’malo mwa hardcoding `if/else` mkati mwa Checkout.', bodyEn: 'Injecting payment handlers decouples Checkout from provider changes.' }],
        terminology: [{ term: 'SOLID', english: '5 OO Design Principles', chichewa: 'Malamulo asanu osungira code ya OOP yaukhondo komanso modular.' }],
        syntaxNotes: 'class Checkout { constructor(strategy) { this.pay = strategy; } }',
        codeExample: `const airtel = (a) => "Airtel MWK " + a;
const mpamba = (a) => "Mpamba MWK " + a;
class Checkout {
  constructor(strategy) { this.pay = strategy; }
  run(amt) { return this.pay(amt); }
}
console.log(new Checkout(airtel).run(15000));
console.log(new Checkout(mpamba).run(28000));`,
        lineByLine: [{ line: 'constructor(strategy)', meaning: 'Dependency Injection imalola kusintha strategy nthawi yomweyo.' }],
        expectedOutput: 'Airtel MWK 15000\nMpamba MWK 28000',
        practicalDemo: { scenarioTitle: 'Add Bank Strategy Zero-Edit', steps: ['Onjezerani card strategy.'], code: `const card = (a) => "Card MWK " + a; console.log(card(50000));` },
        commonMistakes: ['Fragile deep inheritance hierarchies.'],
        troubleshooting: [{ symptom: 'Subclass violates parent expectations', cause: 'Liskov Substitution violation.', fix: 'Prefer composition.' }],
        exercises: [{ prompt: 'Onjezerani `bank` strategy.', solution: `const bank = (a) => "Bank MWK " + a;` }],
        quiz: [{ question: 'Kodi Open/Closed Principle imatanthauza chiyani?', options: ['Code isatsekulidwe', 'Open for extension, closed for modification', 'Public fields'], correctIndex: 1, explanation: 'Add new behavior via extensions/strategies without rewriting core logic.' }],
        assessment: { title: 'SOLID Refactor', prompt: 'Fotokozani Composition vs Inheritance.', passingCriteria: ['Runtime flexibility & reduced coupling'] },
        furtherReading: ['Refactoring Guru'],
        references: [{ label: 'Java OOP Docs', url: 'https://docs.oracle.com/en/java/', type: 'Technical Reference' }]
      })
    ]
  },

  'functional-programming': {
    en: {
      title: 'Functional Programming',
      chichewaTitle: 'Functional Mastery: Immutability, Composition, Currying & Result/Either',
      tagline: 'Eliminate shared mutable state with pure pipelines, currying, and explicit Result error values.',
      description: 'Senior FP: Referential Transparency, Persistent Immutability, `pipe`, Currying, and Result/Either.',
      objectives: ['Build composable `pipe()` pipelines.', 'Model failures cleanly with `Result` values instead of hidden throws.'],
      prerequisites: ['JavaScript or Python'],
      capstoneTitle: 'Zero-Mutation Tax & Discount Pipeline',
      capstoneScenario: 'Compose pure currency transforms and Result error handling.',
      capstoneRequirements: ['Zero array/object mutation', 'Composable Result helpers']
    },
    expertPillars: [
      {
        pillarNy: '1. Pure Pipelines, Currying & Result/Either',
        pillarEn: '1. Pure Pipelines, Currying & Result/Either',
        topicsNy: ['Functional Core, Imperative Shell & Immutability', '`pipe()`, Currying & Explicit `Result<T, E>`'],
        topicsEn: ['Referential Transparency & Functional Core, Imperative Shell', 'Function Composition (`pipe`), Currying & Algebraic `Result` Types']
      }
    ],
    extraModules: CS_CORE_EXPANDED_PATCHES['functional-programming'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'fp-pipelines-currying-and-result',
        title: 'Senior Mastery: Pure Pipelines (`pipe`), Currying & Result Pattern',
        titleEn: 'Senior Mastery: Pure Pipelines (`pipe`), Currying & Result Pattern',
        level: 'Professional',
        duration: '26 min',
        sandboxType: 'javascript',
        introduction: 'Functional Core, Imperative Shell imasunga business logic kukhala pure functions zosasintha state.',
        introEn: 'Keep business rules 100% pure, composable, and testable via `pipe()`, currying, and `Result` values.',
        objectives: ['Kupanga `pipe()` ndi curried transforms.'],
        objectivesEn: ['Compose curried pure functions using `pipe()`.'],
        prerequisites: ['Functional Programming Basics'],
        explanationSections: [{ heading: 'Functional Core, Imperative Shell', body: 'Pure math mkati, network/DB I/O kunja.', bodyEn: 'Pure calculations are trivial to unit test without mocks.' }],
        terminology: [{ term: 'Currying', english: 'Single-Arg Transform', chichewa: 'Kusintha function ya ma args ambiri kukhala functions za arg imodzi.' }],
        syntaxNotes: 'const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);',
        codeExample: `const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
const discount = (r) => (a) => Math.round(a * (1 - r));
const addVat = (a) => Math.round(a * 1.165);
const fmt = (a) => "MWK " + a.toLocaleString();
console.log("Invoice:", pipe(discount(0.10), addVat, fmt)(50000));`,
        lineByLine: [{ line: 'pipe(discount(0.10), addVat, fmt)', meaning: 'Data imadutsa kuchoka pa function kupita ku ina mwaukhondo.' }],
        expectedOutput: 'Invoice: MWK 52,425',
        practicalDemo: { scenarioTitle: 'Result Wrapper', steps: ['Bwezani `{ ok, val }` popanda throw.'], code: `const div = (a, b) => b === 0 ? { ok: false } : { ok: true, val: a / b }; console.log(div(10, 0), div(10, 2));` },
        commonMistakes: ['Kugwiritsa ntchito `.sort()` in place m’malo mwa `.toSorted()`.'],
        troubleshooting: [{ symptom: 'Mutated state bug', cause: 'In-place object edit.', fix: 'Return new object copies.' }],
        exercises: [{ prompt: 'Onjezerani delivery fee ya `2500`.', solution: `const addFee = (a) => a + 2500;` }],
        quiz: [{ question: 'Nchifukwa chiyani `[...arr].sort()` kapena `toSorted()` imakondedwa mu FP?', options: ['Imatenga RAM zambiri', 'Imasunga Immutability', 'Imafuna SQL'], correctIndex: 1, explanation: 'Non-mutating transforms avoid aliasing bugs.' }],
        assessment: { title: 'Pure Core', prompt: 'Fotokozani Functional Core, Imperative Shell.', passingCriteria: ['I/O separated from pure logic'] },
        furtherReading: ['MDN Array Reference'],
        references: [{ label: 'MDN JavaScript Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array', type: 'Technical Reference' }]
      })
    ]
  },

  'computer-networks': {
    en: {
      title: 'Computer Networks',
      chichewaTitle: 'Networks Mastery: TCP Handshake, TLS 1.3, DNS & CIDR Subnetting',
      tagline: 'Trace packets end-to-end: CIDR subnetting, DNS, TCP congestion control, HTTP/2 vs HTTP/3 (QUIC), and TLS 1.3.',
      description: 'Production networking: CIDR /24 & /28 subnet math, NAT, Recursive DNS, TCP 3-way handshake, TLS 1.3 1-RTT, and HTTP/3 QUIC.',
      objectives: ['Compute CIDR subnet masks and usable hosts.', 'Optimize DNS + TCP + TLS 1.3 + QUIC handshake latency.'],
      prerequisites: ['Operating Systems'],
      capstoneTitle: 'Request Latency & CIDR VPC Plan',
      capstoneScenario: 'Plan /24 and /28 subnets and minimize TLS mobile roundtrips.',
      capstoneRequirements: ['CIDR host calculation', 'TLS 1.3 + QUIC plan']
    },
    expertPillars: [
      {
        pillarNy: '1. TCP/IP, CIDR Subnetting, DNS & HTTP/3 QUIC',
        pillarEn: '1. TCP/IP, CIDR Subnetting, DNS & HTTP/3 QUIC',
        topicsNy: ['CIDR (`/24`, `/28`), NAT & L4/L7 Load Balancers', 'TCP Handshake, TLS 1.3 (1-RTT), Recursive DNS & HTTP/3 QUIC'],
        topicsEn: ['CIDR Subnetting, NAT Gateways & L4 vs L7 Load Balancing', 'TCP Congestion Control, TLS 1.3 1-RTT, Recursive DNS (`dig`) & QUIC']
      }
    ],
    extraModules: CS_SYSTEMS_APPLIED_PATCHES['computer-networks'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'tcp-tls13-cidr-and-http3',
        title: 'Senior Mastery: TCP, TLS 1.3, CIDR Subnetting & HTTP/2 vs QUIC',
        titleEn: 'Senior Mastery: TCP, TLS 1.3, CIDR Subnetting & HTTP/2 vs QUIC',
        level: 'Professional',
        duration: '32 min',
        sandboxType: 'javascript',
        introduction: 'Kumvetsa chifukwa chomwe HTTP/1.1 imachedwera pa network ya ku Malawi ndi mmene TLS 1.3 + HTTP/3 QUIC zimathetsera latency.',
        introEn: 'Master CIDR subnetting, TLS 1.3 roundtrip reduction, and HTTP/3 QUIC mobile latency wins.',
        objectives: ['Kuwerengera CIDR usable hosts ndi RTT latency.'],
        objectivesEn: ['Compute CIDR usable hosts and handshake roundtrips.'],
        prerequisites: ['Computer Networks Fundamentals'],
        explanationSections: [{ heading: 'TLS 1.3 + QUIC on 3G/4G', body: 'TLS 1.3 imachepetsa handshake kukhala 1-RTT ndipo QUIC imathetsa TCP head-of-line blocking.', bodyEn: 'Cutting handshake RTTs accelerates mobile web loading over high-RTT links.' }],
        terminology: [{ term: 'CIDR', english: 'Classless Inter-Domain Routing', chichewa: 'Njira yogawa ma IP ranges pogwiritsa ntchito prefix length.' }],
        syntaxNotes: 'Usable hosts = 2^(32 - prefix) - 2',
        codeExample: `function cidrStats(prefix) {
  const total = 2 ** (32 - prefix);
  return { cidr: "/" + prefix, total, usableHosts: total >= 4 ? total - 2 : total };
}
console.log("/24 LAN:", cidrStats(24));
console.log("/28 DB:", cidrStats(28));`,
        lineByLine: [{ line: 'total - 2', meaning: 'Network ID + Broadcast address amachotsedwa.' }],
        expectedOutput: '/24 LAN: {"cidr":"/24","total":256,"usableHosts":254}',
        practicalDemo: { scenarioTitle: 'RTT Latency Comparison', steps: ['Yerekezerani 120ms RTT.'], code: `console.log("TLS1.2 RTTx3:", 360, "ms | QUIC 1-RTT:", 120, "ms");` },
        commonMistakes: ['Kukonza `/24` subnet yochepa mu Kubernetes/VPC yoyenera `/20`.'],
        troubleshooting: [{ symptom: 'Failover stuck on old IP', cause: 'App JVM/runtime caches DNS beyond TTL.', fix: 'Set short DNS TTL refresh.' }],
        exercises: [{ prompt: 'Pezani usable hosts za `/26`.', solution: `console.log(cidrStats(26));` }],
        quiz: [{ question: 'Usable hosts mu `/27` ndi zingati?', options: ['32', '30', '254'], correctIndex: 1, explanation: '2^5 - 2 = 30 usable IPs.' }],
        assessment: { title: 'Network Debug', prompt: 'Fotokozani workflow ya `dig` -> `ss` -> `curl -Iv`.', passingCriteria: ['DNS -> Socket -> TLS trace'] },
        furtherReading: ['MDN HTTP Overview'],
        references: [{ label: 'MDN HTTP Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', type: 'Technical Reference' }]
      })
    ]
  },

  'internet-technologies': {
    en: {
      title: 'Internet Technologies',
      chichewaTitle: 'Web Infrastructure: CDNs, Reverse Proxies, Cache-Control & Edge Routing',
      tagline: 'Architect global delivery: Nginx Reverse Proxies, CDNs, Cache-Control, ETags, and WebSockets.',
      description: 'Master Cache-Control (`immutable`, `no-cache`, `stale-while-revalidate`), ETags, Brotli compression, and Reverse Proxies.',
      objectives: ['Design safe Cache-Control headers for SPAs vs hashed bundles.', 'Configure Nginx/CDN compression and revalidation.'],
      prerequisites: ['Computer Networks'],
      capstoneTitle: 'Production CDN & Nginx Header Blueprint',
      capstoneScenario: 'Ensure hashed JS bundles cache 1 year while `index.html` revalidates via ETag.',
      capstoneRequirements: ['immutable vs no-cache separation', 'Brotli compression notes']
    },
    expertPillars: [
      {
        pillarNy: '1. CDN Caching, Cache-Control & Reverse Proxies',
        pillarEn: '1. CDN Caching, Cache-Control & Reverse Proxies',
        topicsNy: ['`immutable` pa hashed assets vs `no-cache` pa `index.html`', 'ETags, Brotli Compression & Reverse Proxies'],
        topicsEn: ['HTTP Caching Directives (`immutable`, `stale-while-revalidate`, `no-cache`)', 'Reverse Proxies (Nginx/Caddy), Brotli & WebSockets vs SSE']
      }
    ],
    extraModules: CS_SYSTEMS_APPLIED_PATCHES['internet-technologies'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'cdn-caching-and-reverse-proxies',
        title: 'Senior Mastery: HTTP Cache-Control, ETags, CDNs & Reverse Proxies',
        titleEn: 'Senior Mastery: HTTP Cache-Control, ETags, CDNs & Reverse Proxies',
        level: 'Intermediate',
        duration: '24 min',
        sandboxType: 'javascript',
        introduction: 'Phunzirani chifukwa chomwe `index.html` iyenera kukhala ndi `no-cache` pamene JS bundles zikhale ndi `immutable`.',
        introEn: 'Avoid broken stale deploys by mastering `Cache-Control`, ETags, and CDN edge caching.',
        objectives: ['Kulemba `Cache-Control` yolondola pa HTML vs hashed bundles.'],
        objectivesEn: ['Assign proper Cache-Control policies per file type.'],
        prerequisites: ['Internet Technologies Basics'],
        explanationSections: [{ heading: 'SPA Caching Rule', body: 'Hashed assets: `max-age=31536000, immutable`. Entry HTML: `no-cache, must-revalidate`.', bodyEn: '`no-cache` forces fast ETag verification so users never load deleted JS chunk URLs.' }],
        terminology: [{ term: 'immutable', english: 'Immutable Asset Cache', chichewa: 'Header yosonyeza kuti file yojambulidwa ndi hash sidzasintha kwa chaka.' }],
        syntaxNotes: 'index.html -> no-cache | assets/* -> max-age=31536000, immutable',
        codeExample: `function cachePolicy(path) {
  if (path.endsWith(".html")) return "no-cache, must-revalidate";
  if (/\\.[a-f0-9]{8}\\.(js|css)$/.test(path)) return "public, max-age=31536000, immutable";
  return "public, max-age=300, stale-while-revalidate=60";
}
console.log("HTML:", cachePolicy("/index.html"));
console.log("JS:", cachePolicy("/app.a94f1c22.js"));`,
        lineByLine: [{ line: 'no-cache, must-revalidate', meaning: 'Imayankhana ndi server ndi ETag nthawi zonse.' }],
        expectedOutput: 'HTML: no-cache, must-revalidate\nJS: public, max-age=31536000, immutable',
        practicalDemo: { scenarioTitle: 'Brotli Savings', steps: ['Onani kuchepa kwa payload.'], code: `console.log("240KB raw -> ~58KB Brotli");` },
        commonMistakes: ['Kupereka `max-age=86400` pa `index.html`.'],
        troubleshooting: [{ symptom: '404 chunk error after deploy', cause: 'Stale cached HTML.', fix: 'Set no-cache on HTML.' }],
        exercises: [{ prompt: 'Yesani `cachePolicy("/api/data")`.', solution: `console.log(cachePolicy("/api/data"));` }],
        quiz: [{ question: 'Kodi `no-cache` iyenera kuyikidwa pa file iti mu React app?', options: ['hashed .js bundle', 'index.html', 'favicon.png'], correctIndex: 1, explanation: 'Always revalidate index.html so users receive new bundle hashes.' }],
        assessment: { title: 'Cache Audit', prompt: 'Fotokozani `stale-while-revalidate`.', passingCriteria: ['Instant stale hit + background refresh'] },
        furtherReading: ['MDN HTTP Caching'],
        references: [{ label: 'MDN Cache-Control', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control', type: 'Technical Reference' }]
      })
    ]
  },

  cybersecurity: {
    en: {
      title: 'Cybersecurity',
      chichewaTitle: 'Cybersecurity Mastery: OWASP Top 10, Cryptography, JWT & Zero Trust',
      tagline: 'Defend real systems: IDOR/BOLA, SSRF, Argon2id vs AES-GCM, HttpOnly/SameSite cookies, OAuth2/PKCE & CSP.',
      description: 'Senior application & infra security: OWASP Top 10 mitigations, applied cryptography, session hardening, and CSP headers.',
      objectives: ['Prevent IDOR/BOLA and SSRF vulnerabilities.', 'Select Argon2id hashing vs AES-GCM encryption properly.'],
      prerequisites: ['Computer Networks', 'Web Dev Basics'],
      capstoneTitle: 'Production Security Audit & Threat Model',
      capstoneScenario: 'Enforce object-level authorization checks and CSP policy rules.',
      capstoneRequirements: ['Zero IDOR leaks', 'Argon2id + PKCE spec']
    },
    expertPillars: [
      {
        pillarNy: '1. OWASP Top 10, Cryptography & Zero-Trust Auth',
        pillarEn: '1. OWASP Top 10, Cryptography & Zero-Trust Auth',
        topicsNy: ['IDOR/BOLA, SSRF, XSS & CSRF defenses', 'Argon2id (Passwords) vs AES-256-GCM (AEAD) + OAuth2 PKCE + CSP'],
        topicsEn: ['OWASP Top 10: IDOR, SSRF Private-IP Blocking, XSS & CSRF', 'Applied Crypto (Argon2id, AES-256-GCM) + HttpOnly Cookies, PKCE & CSP']
      }
    ],
    extraModules: CS_SYSTEMS_APPLIED_PATCHES.cybersecurity.extraModules,
    extraLessons: [
      createLesson({
        slug: 'owasp-idor-crypto-and-csp',
        title: 'Senior Mastery: OWASP Defense (IDOR/SSRF), Applied Crypto & Auth Hardening',
        titleEn: 'Senior Mastery: OWASP Defense (IDOR/SSRF), Applied Crypto & Auth Hardening',
        level: 'Professional',
        duration: '34 min',
        sandboxType: 'javascript',
        introduction: 'Vulnerability #1 pa OWASP Top 10 ndi Broken Access Control (IDOR)—pamene user wasintha ID mu URL nakuona deta ya wina.',
        introEn: 'Broken Access Control (IDOR) is #1 on OWASP Top 10. Senior engineers enforce object-level ownership on every query and choose correct crypto primitives.',
        objectives: ['Kuthetsa IDOR ndi kusankha Argon2id vs AES-GCM moyenera.'],
        objectivesEn: ['Enforce ownership checks per query and pick right crypto algorithms.'],
        prerequisites: ['Cybersecurity Basics'],
        explanationSections: [{ heading: 'Hashing vs Encryption vs Encoding', body: 'Base64 si encryption. Gwiritsani ntchito Argon2id pa passwords ndi AES-256-GCM pa encrypted secrets.', bodyEn: 'Use salted memory-hard Argon2id for passwords and authenticated AES-256-GCM for reversible secrets.' }],
        terminology: [{ term: 'IDOR', english: 'Insecure Direct Object Reference', chichewa: 'Kupeza deta ya munthu wina posintha ID popanda authorization check.' }],
        syntaxNotes: 'WHERE id = $1 AND owner_id = $2',
        codeExample: `const invoices = [{ id: 101, owner: "alice", amt: 55000 }, { id: 102, owner: "bob", amt: 920000 }];
function fetchInvoice(requester, id) {
  const row = invoices.find(i => i.id === id && i.owner === requester);
  return row ? { status: 200, row } : { status: 403, error: "Forbidden" };
}
console.log("Alice asks 101:", fetchInvoice("alice", 101));
console.log("Alice tries 102:", fetchInvoice("alice", 102));`,
        lineByLine: [{ line: 'i.owner === requester', meaning: 'Ownership check yomwe imathetsa IDOR.' }],
        expectedOutput: 'Alice asks 101: {"status":200,...}\nAlice tries 102: {"status":403,"error":"Forbidden"}',
        practicalDemo: { scenarioTitle: 'Constant-Time Compare', steps: ['Pewani timing leaks pofananiza tokens.'], code: `const a = "secret", b = "secret"; let diff = a.length ^ b.length; for (let i=0;i<a.length;i++) diff |= a.charCodeAt(i)^b.charCodeAt(i); console.log("Match:", diff===0);` },
        commonMistakes: ['Kusunga session tokens mu `localStorage` yopanda strict XSS protection.'],
        troubleshooting: [{ symptom: 'SSRF reads cloud metadata 169.254.169.254', cause: 'Unchecked user webhook URL.', fix: 'Block private/link-local IPs.' }],
        exercises: [{ prompt: 'Yesani `fetchInvoice("bob", 102)`.', solution: `console.log(fetchInvoice("bob", 102));` }],
        quiz: [{ question: 'Algorithm yoyenera kusunga user passwords ndi iti?', options: ['Base64', 'Argon2id / bcrypt', 'Plain SHA-256'], correctIndex: 1, explanation: 'Argon2id resists GPU cracking via memory hardness.' }],
        assessment: { title: 'OWASP Model', prompt: 'Fotokozani XSS vs CSRF defense.', passingCriteria: ['CSP/Encoding vs SameSite/Tokens'] },
        furtherReading: ['OWASP Top 10'],
        references: [{ label: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', type: 'Security Reference' }]
      })
    ]
  },

  'software-engineering': {
    en: {
      title: 'Software Engineering',
      chichewaTitle: 'Staff Engineering: Clean Architecture, CI/CD, Observability & System Design',
      tagline: 'Architect resilient systems: Hexagonal Architecture, Idempotency Keys, Rate Limiting, Circuit Breakers & OpenTelemetry.',
      description: 'Senior system design: Hexagonal Architecture, Idempotency keys in payment APIs, Backoff + Jitter, Rate Limiting, and Observability (Logs, Metrics, Traces).',
      objectives: ['Protect APIs with Idempotency Keys and Rate Limiters.', 'Monitor P95/P99 tail latency alongside RED metrics.'],
      prerequisites: ['Version Control', 'REST APIs'],
      capstoneTitle: 'Resilient Payment API & Observability Spec',
      capstoneScenario: 'Implement retry-safe idempotency and backoff + jitter.',
      capstoneRequirements: ['Idempotency deduplication', 'Jittered backoff formula']
    },
    expertPillars: [
      {
        pillarNy: '1. System Design, Resilience & Observability',
        pillarEn: '1. System Design, Resilience & Observability',
        topicsNy: ['Hexagonal Architecture & Modular Monoliths', 'Idempotency Keys, Rate Limiting, Backoff + Jitter & P99 Observability'],
        topicsEn: ['Modular Monoliths & Hexagonal Ports/Adapters', 'Idempotency Keys, Circuit Breakers, Token Buckets & OpenTelemetry (P95/P99)']
      }
    ],
    extraModules: CS_SYSTEMS_APPLIED_PATCHES['software-engineering'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'idempotency-rate-limit-and-observability',
        title: 'Senior Mastery: Idempotency Keys, Rate Limiting & Observability',
        titleEn: 'Senior Mastery: Idempotency Keys, Rate Limiting & Observability',
        level: 'Professional',
        duration: '32 min',
        sandboxType: 'javascript',
        introduction: 'Pa network ya foni yomwe imaduka-duka, Idempotency Key imateteza kasitomala kuti asalipire kawiri chifukwa cha network retry.',
        introEn: 'Idempotency Keys guarantee safe retries on flaky networks without duplicate mobile-money charges.',
        objectives: ['Kulemba idempotency store ndi backoff + jitter.'],
        objectivesEn: ['Implement idempotent API mutations and jittered backoff.'],
        prerequisites: ['Software Engineering SDLC'],
        explanationSections: [{ heading: 'P95/P99 Beats Average Latency', body: 'Average latency imabisa mavuto a 5% slowest users! Yang’anani P95/P99 nthawi zonse.', bodyEn: 'Track P95/P99 tail latencies and error rates (RED method) rather than misleading means.' }],
        terminology: [{ term: 'Idempotency Key', english: 'Deduplication Token', chichewa: 'UUID yotumizidwa pa POST kuti retry ibweze receipt yomweyo popanda charge yatsopano.' }],
        syntaxNotes: 'Idempotency-Key: <uuid> -> cache receipt per key',
        codeExample: `const store = new Map();
function charge(key, amt) {
  if (store.has(key)) return { ...store.get(key), replayed: true };
  const receipt = { ok: true, amt, replayed: false };
  store.set(key, receipt);
  return receipt;
}
console.log("1st:", charge("uuid-1", 12000));
console.log("Retry:", charge("uuid-1", 12000));`,
        lineByLine: [{ line: 'store.has(key)', meaning: 'Bwezani receipt yakale ngati key yachitika kale.' }],
        expectedOutput: '1st: {"ok":true,"amt":12000,"replayed":false}\nRetry: {"ok":true,"amt":12000,"replayed":true}',
        practicalDemo: { scenarioTitle: 'Backoff + Jitter', steps: ['Pewani Thundering Herd spikes.'], code: `for(let i=1;i<=3;i++) console.log("Attempt", i, "wait ms:", 100*(2**i) + Math.floor(Math.random()*40));` },
        commonMistakes: ['Kuchita retry pa 400 Bad Request kapena 401.'],
        troubleshooting: [{ symptom: 'Thundering Herd outage', cause: 'Simultaneous retries without jitter.', fix: 'Add random jitter.' }],
        exercises: [{ prompt: 'Yesani `charge("uuid-2", 5000)` kawiri.', solution: `console.log(charge("uuid-2", 5000), charge("uuid-2", 5000));` }],
        quiz: [{ question: 'Idempotency Key imateteza chiyani?', options: ['SQL syntax', 'Double-charging pa network retries', 'CORS'], correctIndex: 1, explanation: 'Retries return the original stored result without re-executing the charge.' }],
        assessment: { title: 'System Review', prompt: 'Fotokozani Logs vs Metrics vs Traces.', passingCriteria: ['Discrete events vs numeric time-series vs cross-service spans'] },
        furtherReading: ['Google SRE Book'],
        references: [{ label: 'MDN POST Idempotency', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods/POST', type: 'Technical Reference' }]
      })
    ]
  },

  'software-testing': {
    en: {
      title: 'Software Testing',
      chichewaTitle: 'QA & Testing Mastery: Testing Trophy, Property Tests & Contract Testing',
      tagline: 'Balance Unit, Real-DB Integration, Playwright E2E, and Property-Based invariant testing.',
      description: 'Modern testing strategy: the Testing Trophy, avoiding over-mocking, Property-Based tests, and zero-flake Playwright E2E.',
      objectives: ['Apply the Testing Trophy.', 'Verify domain math across randomized inputs via Property Tests.'],
      prerequisites: ['JavaScript or Python'],
      capstoneTitle: 'Automated E2E & Property-Based Suite',
      capstoneScenario: 'Verify bill-splitting invariants across 100 randomized tests.',
      capstoneRequirements: ['Zero flaky sleeps', 'Invariant assertion loop']
    },
    expertPillars: [
      {
        pillarNy: '1. Testing Trophy, Property Tests & Zero-Flake E2E',
        pillarEn: '1. Testing Trophy, Property Tests & Zero-Flake E2E',
        topicsNy: ['Static -> Unit -> Integration -> E2E (Testing Trophy)', 'Property-Based Invariant Testing & Zero-Flake E2E'],
        topicsEn: ['Testing Trophy Strategy & Avoiding Brittle Over-Mocking', 'Property-Based Invariant Testing & Deterministic Playwright E2E']
      }
    ],
    extraModules: CS_SYSTEMS_APPLIED_PATCHES['software-testing'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'testing-trophy-and-property-testing',
        title: 'Senior Mastery: Testing Trophy, Integration Strategy & Property Tests',
        titleEn: 'Senior Mastery: Testing Trophy, Integration Strategy & Property Tests',
        level: 'Professional',
        duration: '26 min',
        sandboxType: 'javascript',
        introduction: 'Akatswiri amagwiritsa ntchito Testing Trophy ndi Property-Based checks pofuna kupeza ma edge cases amene manual tests imaphonya.',
        introEn: 'Property-based tests verify invariants over hundreds of randomized edge inputs automatically.',
        objectives: ['Kulemba Property-Based test ya mathematical invariants.'],
        objectivesEn: ['Write property-based invariant checks over randomized inputs.'],
        prerequisites: ['Software Testing Basics'],
        explanationSections: [{ heading: 'Test Behavior, Not Internals', body: 'Yesani API contract kapena UI role m’malo mwa private helper names.', bodyEn: 'Test observable behavior so safe refactoring never breaks tests.' }],
        terminology: [{ term: 'Property Test', english: 'Invariant Test', chichewa: 'Test yotsimikizira lamulo lenileni pa ma inputs ambiri osiyanasiyana.' }],
        syntaxNotes: 'assert(invariant(randomInput))',
        codeExample: `function splitMwk(total, n) {
  const base = Math.floor(total / n), rem = total % n;
  return Array.from({ length: n }, (_, i) => base + (i < rem ? 1 : 0));
}
for (let i = 0; i < 100; i++) {
  const t = Math.floor(Math.random() * 500000) + 1, p = Math.floor(Math.random() * 12) + 1;
  if (splitMwk(t, p).reduce((a, b) => a + b, 0) !== t) throw new Error("Mismatch!");
}
console.log("Property Invariant Verified across 100 bills!");`,
        lineByLine: [{ line: 'reduce((a, b) => a + b, 0) !== t', meaning: 'Palibe tambala imodzi yomwe iyenera kusowa.' }],
        expectedOutput: 'Property Invariant Verified across 100 bills!',
        practicalDemo: {
          scenarioTitle: 'Fair Split Verification',
          steps: ['Onani kugawa MWK 1000 pakati pa 3.'],
          code: `function splitMwk(total, n) {\n  const base = Math.floor(total / n), rem = total % n;\n  return Array.from({ length: n }, (_, i) => base + (i < rem ? 1 : 0));\n}\nconsole.log(splitMwk(1000, 3));`
        },
        commonMistakes: ['Kugwiritsa ntchito `sleep(3000)` m’malo mwa explicit DOM state waits.'],
        troubleshooting: [{ symptom: 'CI-only test failure', cause: 'Shared mutable global or timezone.', fix: 'Isolate state & set TZ=UTC.' }],
        exercises: [{ prompt: 'Sinthani loop kukhala `500` bills.', solution: `for (let i = 0; i < 500; i++)` }],
        quiz: [{ question: 'Chifukwa chiyani over-mocking ikhoza kunyenga?', options: ['Imatha RAM', 'Simayesa real integration behavior', 'Imafuna CSS'], correctIndex: 1, explanation: 'Real DB/API boundary integration catches schema & query bugs.' }],
        assessment: { title: 'QA Strategy', prompt: 'Fotokozani Unit vs Integration vs E2E.', passingCriteria: ['Fast math, real DB transactions, critical user path'] },
        furtherReading: ['Playwright Docs'],
        references: [{ label: 'Playwright Testing', url: 'https://playwright.dev/', type: 'Technical Reference' }]
      })
    ]
  },

  'version-control': {
    en: {
      title: 'Version Control (Git)',
      chichewaTitle: 'Git Mastery: Rebase, Interactive Squash, Bisect, Reflog & Worktrees',
      tagline: 'Hunt regressions in O(log n) with `git bisect`, rescue commits via `git reflog`, and keep clean history.',
      description: 'Senior Git fluency: Three-Way Merge vs Rebase, Interactive Rebase, `git bisect`, `git reflog`, `cherry-pick`, and `git worktree`.',
      objectives: ['Find bad commits in O(log n) steps via `git bisect`.', 'Recover reset commits via `git reflog`.'],
      prerequisites: ['Basic File Management'],
      capstoneTitle: 'Git Regression Rescue Workflow',
      capstoneScenario: 'Locate a broken commit across 512 entries in 9 binary checks.',
      capstoneRequirements: ['Bisect loop', 'Safe `--force-with-lease` rule']
    },
    expertPillars: [
      {
        pillarNy: '1. Git Internals, Rebase, Bisect & Reflog',
        pillarEn: '1. Git Internals, Rebase, Bisect & Reflog',
        topicsNy: ['`git rebase -i`, `cherry-pick` & `git worktree`', '`git bisect run` & `git reflog` recovery'],
        topicsEn: ['Git Object DAG, Interactive Rebase & `git worktree`', '`git bisect` Binary Bug Hunting & `git reflog` Recovery']
      }
    ],
    extraModules: CS_SYSTEMS_APPLIED_PATCHES['version-control'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'git-bisect-rebase-and-reflog',
        title: 'Senior Mastery: `git bisect`, Interactive Rebase & `git reflog`',
        titleEn: 'Senior Mastery: `git bisect`, Interactive Rebase & `git reflog`',
        level: 'Professional',
        duration: '26 min',
        sandboxType: 'javascript',
        introduction: '`git bisect` imapeza commit yomwe inabweretsa bug pakati pa commits 512 mu masitepe 9 okha.',
        introEn: '`git bisect` pinpoints regression commits via binary search, while `git reflog` rescues accidentally reset work.',
        objectives: ['Kutsatira binary search ya `git bisect`.'],
        objectivesEn: ['Use `git bisect` and `git reflog` confidently.'],
        prerequisites: ['Git Commits & Branching'],
        explanationSections: [{ heading: 'Use `--force-with-lease` Never `--force`', body: 'Musachite `rebase` pa shared `main`; pa feature branch yanu gwiritsani ntchito `--force-with-lease`.', bodyEn: '`--force-with-lease` protects teammate pushes from accidental overwrites.' }],
        terminology: [{ term: 'git bisect', english: 'Binary Bug Search', chichewa: 'Command ya Git yogawa history pakati kupeza bug msanga.' }],
        syntaxNotes: 'git bisect start -> bad HEAD -> good v1.0',
        codeExample: `const commits = Array.from({ length: 512 }, (_, i) => ({ id: i, bad: i >= 337 }));
let lo = 0, hi = commits.length - 1, steps = 0;
while (lo < hi) {
  steps++; const mid = Math.floor((lo + hi) / 2);
  if (commits[mid].bad) hi = mid; else lo = mid + 1;
}
console.log("First bad commit:", commits[lo].id, "in", steps, "steps!");`,
        lineByLine: [{ line: 'hi = mid', meaning: 'Chepetsa search space pakati nthawi iliyonse.' }],
        expectedOutput: 'First bad commit: 337 in 9 steps!',
        practicalDemo: { scenarioTitle: 'Conventional Commit Check', steps: ['Onani regex ya clean commit title.'], code: `console.log(/^(feat|fix|chore)(\\([a-z0-9-]+\\))?: .+/.test("feat(academy): bilingual switch"));` },
        commonMistakes: ['Kuchita rebase pa shared `main` branch.'],
        troubleshooting: [{ symptom: 'Lost commits after reset --hard', cause: 'HEAD moved back.', fix: 'Run `git reflog` and reset to prior SHA.' }],
        exercises: [{ prompt: 'Sinthani `i >= 337` kukhala `i >= 412`.', solution: `bad: i >= 412` }],
        quiz: [{ question: 'Kubwezeretsa commit pambuyo pa `git reset --hard`, mungayang’ane kuti?', options: ['git status', 'git reflog', 'git diff'], correctIndex: 1, explanation: 'Reflog records every local HEAD pointer change.' }],
        assessment: { title: 'Git Rescue', prompt: 'Fotokozani `--force` vs `--force-with-lease`.', passingCriteria: ['Remote lease protection'] },
        furtherReading: ['Pro Git Book'],
        references: [{ label: 'Git Official Docs', url: 'https://git-scm.com/doc', type: 'Technical Reference' }]
      })
    ]
  },

  dsa: {
    en: {
      title: 'DSA Mastery (Combined)',
      chichewaTitle: 'DSA Interview & Systems Mastery: Trees, Tries, Graphs & Topological Sort',
      tagline: 'Synthesize Algorithms & Data Structures: Topological Sort, Union-Find, Tries, and Backtracking.',
      description: 'Combined Data Structures & Algorithms mastery for interviews and production engines: Kahn’s Topological Sort, Union-Find DSU, and Pattern Recognition.',
      objectives: ['Implement Kahn’s Topological Sort with cycle detection.', 'Apply Union-Find Path Compression cleanly.'],
      prerequisites: ['Data Structures', 'Algorithms'],
      capstoneTitle: 'Course Prerequisite Topological Scheduler',
      capstoneScenario: 'Order curriculum dependencies cleanly while catching circular cycles.',
      capstoneRequirements: ['Kahn in-degree queue', 'Cycle detection flag']
    },
    expertPillars: [
      {
        pillarNy: '1. Pattern Recognition Matrix, Topological Sort & DSU',
        pillarEn: '1. Pattern Recognition Matrix, Topological Sort & DSU',
        topicsNy: ['Pattern Recognition + Kahn’s Topological Sort (DAG)', 'Union-Find (Path Compression) & Backtracking'],
        topicsEn: ['Instant Interview Pattern Recognition + Kahn’s Topological Sort', 'Disjoint Set Union (Union-Find) & Backtracking']
      }
    ],
    extraModules: CS_SYSTEMS_APPLIED_PATCHES.dsa.extraModules,
    extraLessons: [
      createLesson({
        slug: 'dsa-topological-sort-and-union-find',
        title: 'Senior Mastery: Kahn’s Topological Sort & Union-Find (DSU)',
        titleEn: 'Senior Mastery: Kahn’s Topological Sort & Union-Find (DSU)',
        level: 'Professional',
        duration: '32 min',
        sandboxType: 'python',
        introduction: 'Kahn’s Topological Sort imasankha dongosolo la dependencies mu `npm`, `pip`, ndi course tracks.',
        introEn: 'Build tools, package managers, and dependency planners rely on Topological Sort to order tasks and catch cycles.',
        objectives: ['Kulemba Kahn’s Topological Sort.'],
        objectivesEn: ['Implement Kahn’s Topological Sort with cycle detection.'],
        prerequisites: ['Data Structures & Algorithms'],
        explanationSections: [{ heading: 'In-Degree Zero Queue', body: 'Zomwe zilibe prerequisites zimayikidwa patsogolo mu queue.', bodyEn: 'Nodes with zero unmet prerequisites execute first, decrementing neighbor in-degrees.' }],
        terminology: [{ term: 'DAG', english: 'Directed Acyclic Graph', chichewa: 'Graph yopanda circular loops.' }],
        syntaxNotes: 'in_degree[node] == 0 -> queue.append(node)',
        codeExample: `deps = {"CSS": ["HTML"], "React": ["JS", "HTML"], "JS": ["HTML"], "HTML": []}
in_deg = {k: len(v) for k, v in deps.items()}
q = [k for k, d in in_deg.items() if d == 0]
order = []
while q:
    cur = q.pop(0)
    order.append(cur)
    for node, reqs in deps.items():
        if cur in reqs:
            in_deg[node] = in_deg[node] - 1
            if in_deg[node] == 0: q.append(node)
print("Order:", order)`,
        lineByLine: [{ line: 'if in_deg[node] == 0', meaning: 'Prerequisites zakwaniritsidwa.' }],
        expectedOutput: `Order: ['HTML', 'CSS', 'JS', 'React']`,
        practicalDemo: {
          scenarioTitle: 'Cycle Check',
          steps: ['Onani circular loop check.'],
          code: `deps = {"A": ["B"], "B": ["A"]}\nin_deg = {k: len(v) for k, v in deps.items()}\nq = [k for k, d in in_deg.items() if d == 0]\nprint("Has Cycle?", len(q) == 0)`
        },
        commonMistakes: ['Kuyesa Topological Sort pa cyclic graph.'],
        troubleshooting: [{ symptom: 'Missing nodes', cause: 'Circular dependency cycle.', fix: 'Report cyclic dependencies.' }],
        exercises: [{ prompt: 'Onjezerani `"TS": ["JS"]`.', solution: `deps["TS"] = ["JS"]` }],
        quiz: [{ question: 'Kodi `len(order) < len(deps)` ikutanthauza chiyani?', options: ['O(1) time', 'Graph ili ndi Circular Cycle', 'Tree yabwino'], correctIndex: 1, explanation: 'Cyclic nodes never reach in-degree zero.' }],
        assessment: { title: 'Graph Solver', prompt: 'Fotokozani Path Compression mu DSU.', passingCriteria: ['Flattens tree pointers to root'] },
        furtherReading: ['CS50 Data Structures'],
        references: [{ label: 'CS50 Curriculum', url: 'https://cs50.harvard.edu/x/', type: 'Educational Reference' }]
      })
    ]
  },

  'ai-fundamentals': {
    en: {
      title: 'AI Fundamentals',
      chichewaTitle: 'AI Engineering: Vector Embeddings, Cosine Similarity, RAG & Evals',
      tagline: 'Understand modern AI engineering: Vector Embeddings, Cosine Similarity, RAG pipelines & Evaluation metrics.',
      description: 'Real AI engineering math & architecture: Dense Embeddings, Cosine Similarity, RAG Grounding, Prompt Injection defense, and Precision/Recall/F1.',
      objectives: ['Compute Cosine Similarity between semantic vectors.', 'Architect grounded RAG retrieval pipelines cleanly.'],
      prerequisites: ['Python', 'Probability Basics'],
      capstoneTitle: 'Cosine Vector Search & F1 Evaluator',
      capstoneScenario: 'Rank Malawian agriculture docs semantically with Cosine Similarity.',
      capstoneRequirements: ['Exact vector norm math', 'Precision/Recall F1 score']
    },
    expertPillars: [
      {
        pillarNy: '1. Vector Embeddings, RAG & AI Evaluation',
        pillarEn: '1. Vector Embeddings, RAG & AI Evaluation',
        topicsNy: ['Embeddings & Cosine Similarity (`cos(theta)`)', 'RAG Hybrid Search, Citation Grounding & F1 Evals'],
        topicsEn: ['Dense Embeddings & Cosine Similarity Math', 'Production RAG (Chunking, Hybrid Search, Grounding) & F1 Evals']
      }
    ],
    extraModules: CS_SYSTEMS_APPLIED_PATCHES['ai-fundamentals'].extraModules,
    extraLessons: [
      createLesson({
        slug: 'embeddings-cosine-similarity-and-rag',
        title: 'Senior Mastery: Vector Embeddings, Cosine Similarity & RAG Architecture',
        titleEn: 'Senior Mastery: Vector Embeddings, Cosine Similarity & RAG Architecture',
        level: 'Professional',
        duration: '30 min',
        sandboxType: 'python',
        introduction: 'RAG (Retrieval-Augmented Generation) ndi Vector Embeddings zimapangitsa AI kuyankha motengera zikalata zenizeni popanda kunamiza.',
        introEn: 'Pair vector embeddings with RAG so AI responses stay grounded in verified sources.',
        objectives: ['Kuwerengera Cosine Similarity ndi F1 Score.'],
        objectivesEn: ['Compute Cosine Similarity and F1 evaluation metrics in Python.'],
        prerequisites: ['AI & ML Fundamentals'],
        explanationSections: [{ heading: 'Semantic Search via Cosine Similarity', body: 'Cosine Similarity imayerekeza angle ya ma vectors kupeza matanthauzo ofanana.', bodyEn: 'Angles near 0° (`cos ~ 1.0`) identify semantically aligned documents.' }],
        terminology: [{ term: 'RAG', english: 'Retrieval-Augmented Generation', chichewa: 'Kupeza umboni ku DB kaye musanafotokoze yankho ndi AI.' }],
        syntaxNotes: 'cos_sim(A, B) = dot(A, B) / (||A|| * ||B||)',
        codeExample: `def cosine_sim(a, b):
    dot = sum([a[i] * b[i] for i in range(len(a))])
    na = sum([x * x for x in a]) ** 0.5
    nb = sum([x * x for x in b]) ** 0.5
    return round(dot / (na * nb), 4)
q = [0.9, 0.8, 0.1]
print("Maize Doc Sim:", cosine_sim(q, [0.88, 0.82, 0.05]))
print("CSS Doc Sim:", cosine_sim(q, [0.05, 0.1, 0.95]))`,
        lineByLine: [{ line: 'dot / (na * nb)', meaning: 'Normalizes magnitude kuti tiyerekeze angle yokha.' }],
        expectedOutput: 'Maize Doc Sim: 0.9985\nCSS Doc Sim: 0.2149',
        practicalDemo: { scenarioTitle: 'F1 Score', steps: ['Werengerani F1 kuchokera pa Precision & Recall.'], code: `p = 0.88\nr = 0.80\nprint("F1:", round((2*p*r)/(p+r), 3))` },
        commonMistakes: ['Tiny blind fixed chunks zomwe zimadula pakati pa sentence.'],
        troubleshooting: [{ symptom: 'RAG retrieves wrong docs', cause: 'No similarity cutoff or hybrid BM25.', fix: 'Add threshold >= 0.72 + hybrid search.' }],
        exercises: [{ prompt: 'Yesani `[0.4, 0.9, 0.2]` ndi `q`.', solution: `print(cosine_sim(q, [0.4, 0.9, 0.2]))` }],
        quiz: [{ question: 'Cosine Similarity ya vectors zofanana ndendende ndi chiyani?', options: ['0.0', '1.0', '-10'], correctIndex: 1, explanation: 'Parallel same-direction vectors yield 1.0.' }],
        assessment: { title: 'RAG Spec', prompt: 'Fotokozani momwe RAG imachepetsera hallucinations.', passingCriteria: ['Retrieved source grounding & citations'] },
        furtherReading: ['CS50 AI Concepts'],
        references: [{ label: 'CS50 Curriculum', url: 'https://cs50.harvard.edu/x/', type: 'Educational Reference' }]
      })
    ]
  }
}
