import { createLesson } from './curriculumSchema.js'
import {
  CS_MEMORY_HEAP_STACK_GC,
  CS_ALGO_RECURSION_BACKTRACKING,
  CS_DS_DISJOINT_SET_SEGMENT
} from './refCSLessons.js'

const L = createLesson

// ==================== 1. INTRO TO COMPUTER SCIENCE ====================
const CS_INTRO_COMPILERS_MEMORY = L({
  slug: 'cs-intro-compilers-pointers-ram',
  title: 'CS50 Core: Binary Logic, Compilers vs Interpreters & How Variables Live in RAM',
  titleEn: 'CS50 Core: Binary Logic, Compilers vs Interpreters & How Variables Live in RAM',
  level: 'Beginner',
  duration: '26 min',
  sandboxType: 'python',
  introduction: 'Phunzirani momwe CPU imaganizira pogwiritsa ntchito 0 ndi 1, kusiyana kwa Compiled languages (C/Rust -> Machine Code) vs Interpreted languages (Python/JS), ndi momwe Stack vs Heap memory imasungira deta.',
  introEn: 'Master Harvard CS50 foundations: how transistors compute binary logic, why Compiled languages (C/C++/Rust) execute directly while Python/JS use VMs/interpreters, and how variables occupy numbered bytes in RAM.',
  objectives: ['Kusiyanitsa Compiler (AOT), JIT, ndi Interpreter.', 'Kumvetsa Stack memory (automatic) vs Heap memory (dynamic).'],
  objectivesEn: ['Contrast AOT compilers, JIT runtimes, and bytecode interpreters.', 'Trace Stack frame allocation vs Heap object references in RAM.'],
  prerequisites: ['Intro to Computer Science Basics'],
  explanationSections: [{ heading: 'From Source Code to CPU Instructions', headingEn: 'Compilers, Bytecode & Memory Addresses', body: 'Kompyuta siyimvetsa `print("Moni")` mwachindunji. Compiler (monga `gcc`) imamasulira C kukhala ma bytes a x86/ARM machine code. Python imamasulira kukhala bytecode (`.pyc`) yomwe Python VM imayendetsa.', bodyEn: 'CPUs only execute machine opcodes. Compilers translate source code ahead-of-time into CPU instructions, while managed runtimes compile to portable bytecode executed by a Virtual Machine or JIT compiler.' }],
  terminology: [{ term: 'Stack Frame', english: 'Call Stack Memory Block', chichewa: 'Malo a RAM omwe amatseguka pamene function itanidwa ndipo amatsekedwa yokha function ikabwerera.' }],
  syntaxNotes: 'Source Code -> Lexer/Parser -> AST -> Bytecode or Machine Binary',
  syntaxNotesEn: 'Every variable lives at a hexadecimal RAM address (`0x7ffee...`) holding fixed-width bytes.',
  codeExample: `stages = ["1. Source Code (.py/.c)", "2. Parser / AST", "3. Bytecode or Machine Binary", "4. CPU Registers & RAM"]
for s in stages:
    print(s)
x = 65
print("Decimal 65 in ASCII char:", chr(x), "| Binary:", bin(x))`,
  lineByLine: [{ line: 'chr(65), bin(65)', meaning: 'Ikusonyeza momwe nambala imodzi ya binary `0b1000001` imayimira chilembo `"A"`.', meaningEn: 'Shows how one byte `65` represents both integer arithmetic and character `A`.' }],
  expectedOutput: '1. Source Code...\nDecimal 65 in ASCII char: A | Binary: 0b1000001',
  practicalDemo: { scenarioTitle: 'Call Stack Depth Visualization', scenarioTitleEn: 'Tracing Function Call Stack Frames', steps: ['Onani recursion ikubweretsa Stack Overflow ngati ilibe base case.'], stepsEn: ['Trace stack frame push/pop safely using bounded recursion.'], code: `def countdown(n):\n    if n == 0:\n        print("Base Case Reached -> Unwinding Stack")\n        return\n    print("Pushing frame n =", n)\n    countdown(n - 1)\ncountdown(3)` },
  commonMistakes: ['Kuganiza kuti recursion yopanda base case idzatha yokha — imadzaza Call Stack (`RecursionError` / Stack Overflow)!'],
  commonMistakesEn: ['Writing recursive functions without a shrinking step toward a base case, overflowing the Call Stack.'],
  troubleshooting: [{ symptom: 'RecursionError: maximum recursion depth exceeded', cause: 'Missing or unreachable base case.', fix: 'Verify terminating condition runs on every path or convert to iterative loop.' }],
  exercises: [{ prompt: 'Onani ASCII character ya `90` ndi binary yake pogwiritsa ntchito `chr(90)` ndi `bin(90)`.', solution: `print(chr(90), bin(90))` }],
  quiz: [{ question: 'Kodi zimachitika ndi chiyani ngati recursive function ilibe base case?', options: ['Imasinthika kukhala SQL', 'Imadzaza Call Stack mpaka program igwe (Stack Overflow / RecursionError)', 'Imafulumizitsa CPU'], correctIndex: 1, explanation: 'Unbounded recursion allocates stack frames continuously until stack memory exhausts.' }],
  assessment: { title: 'CS Foundations Audit', prompt: 'Fotokozani kusiyana kwa Compiler ndi Interpreter.', passingCriteria: ['Ahead-of-time machine binary vs runtime translation/execution'] },
  furtherReading: ['Harvard CS50 Weeks 1–4'],
  references: [{ label: 'Harvard CS50x Notes', url: 'https://cs50.harvard.edu/x/', type: 'Educational Reference' }]
})

// ==================== 2. COMPUTER ARCHITECTURE ====================
const ARCH_GATES_ISA_PIPELINES = L({
  slug: 'arch-logic-gates-alu-registers-pipelines',
  title: 'CPU Internals: Boolean Logic Gates (NAND/XOR), Half-Adder, Registers & Instruction Pipelines',
  titleEn: 'CPU Internals: Boolean Logic Gates (NAND/XOR), Half-Adder, Registers & Instruction Pipelines',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'python',
  introduction: 'Phunzirani momwe transistors zimapangira Logic Gates (`AND`, `OR`, `NOT`, `XOR`, `NAND`), momwe ALU imaphatikizira manambala pogwiritsa ntchito Half-Adder, ntchito ya CPU Registers (`PC`, `SP`, `RAX`), ndi Pipelining.',
  introEn: 'Build a CPU mentally from logic gates up: `NAND`/`XOR` gates, Half & Full Adders inside the ALU, ultra-fast CPU Registers (`PC`, `SP`, general registers), and 5-stage instruction pipelining.',
  objectives: ['Kumvetsa `Sum = A XOR B` ndi `Carry = A AND B` mu binary Half-Adder.', 'Kusiyanitsa liwiro la Register (~0.3ns), L1 Cache (~1ns), ndi RAM (~100ns).'],
  objectivesEn: ['Implement a Half-Adder using XOR and AND logic.', 'Compare CPU Register, L1 Cache, RAM, and NVMe SSD latencies.'],
  prerequisites: ['Binary & Architecture Basics'],
  explanationSections: [{ heading: 'From XOR/AND Gates to Binary Addition & Latency Hierarchy', headingEn: 'ALU Half-Adders & Memory Latency Orders of Magnitude', body: 'Chip ya CPU ilibe magic — kuwonjezera `1 + 1` mu binary kumangogwiritsa ntchito gate ya `XOR` (Sum = `0`) ndi gate ya `AND` (Carry = `1`, kotero `10` = `2`!). Komanso kumbukirani: kuwerenga RAM (~100ns) kumatenga nthawi yambiri 100x kuposa L1 Cache (~1ns)!', bodyEn: 'Binary addition in silicon reduces to `Sum = A ^ B` and `Carry = A & B`. Because main DRAM is ~100x slower than CPU L1 caches, CPU pipelines rely heavily on instruction pipelining and cache prefetching.' }],
  terminology: [{ term: 'ALU (Arithmetic Logic Unit)', english: 'CPU Math Engine', chichewa: 'Mbali ya CPU yomwe imachita masamu (+, -) ndi kuyerekeza binary (AND, OR, XOR).' }],
  syntaxNotes: 'Half-Adder: sum_bit = a ^ b ; carry_bit = a & b',
  syntaxNotesEn: 'Modern pipelined CPUs overlap Fetch, Decode, Execute, Memory, and Writeback simultaneously across instructions.',
  codeExample: `def half_adder(a, b):
    sum_bit = a ^ b
    carry_bit = a & b
    return sum_bit, carry_bit

for a in [0, 1]:
    for b in [0, 1]:
        s, c = half_adder(a, b)
        print(f"{a} + {b} -> Carry={c}, Sum={s}")`,
  lineByLine: [{ line: 'a ^ b, a & b', meaning: 'XOR imapereka Sum bit; AND imapereka Carry bit ku bit yotsatira.', meaningEn: 'Computes single-bit binary addition identically to physical silicon logic gates.' }],
  expectedOutput: '0 + 0 -> Carry=0, Sum=0\n0 + 1 -> Carry=0, Sum=1\n1 + 0 -> Carry=0, Sum=1\n1 + 1 -> Carry=1, Sum=0',
  practicalDemo: { scenarioTitle: 'Latency Scaling Comparison (Human Scale)', scenarioTitleEn: 'Memory Hierarchy Human-Time Analogy', steps: ['Onani kusiyana kwakukulu kwa Register vs RAM vs NVMe SSD.'], stepsEn: ['Inspect CPU-to-Disk latency orders cleanly.'], code: `latencies = [("Register", "0.3 ns"), ("L1 Cache", "1 ns"), ("L3 Cache", "15 ns"), ("DRAM", "100 ns"), ("NVMe SSD", "50,000 ns")]\nfor tier, t in latencies:\n    print(tier, "->", t)` },
  commonMistakes: ['Kuganiza kuti GHz yokha imatsimikizira liwiro la CPU — IPC (Instructions Per Clock), Cache sizes, ndi memory bandwidth ndizofunikanso kwambiri.'],
  commonMistakesEn: ['Equating CPU clock speed (GHz) alone with performance while ignoring Cache size, IPC, and memory latency.'],
  troubleshooting: [{ symptom: 'Multi-threaded loop runs slower across 4 CPU cores than 1 core', cause: 'False Sharing — threads writing adjacent variables inside the same 64-byte CPU cache line.', fix: 'Pad/align per-thread accumulators to separate 64-byte cache lines.' }],
  exercises: [{ prompt: 'Onjezerani `full_adder(a, b, cin)` yomwe ikuphatikiza `cin` carry-in bit.', solution: `def full_adder(a, b, cin): return (a ^ b ^ cin), ((a & b) | (cin & (a ^ b)))` }],
  quiz: [{ question: 'Mu binary Half-Adder yophatikiza `1 + 1`, gates ziti zimagwira ntchito kupeza `Sum=0` ndi `Carry=1`?', options: ['OR ndi NOT', 'XOR (Sum) ndi AND (Carry)', 'NAND yokha'], correctIndex: 1, explanation: '`1 XOR 1 = 0` gives the sum bit, while `1 AND 1 = 1` produces the carry bit.' }],
  assessment: { title: 'Architecture Audit', prompt: 'Fotokozani zochitika pa CPU Fetch-Decode-Execute cycle.', passingCriteria: ['PC fetches instruction -> Decoder interprets opcode -> ALU executes -> stores result'] },
  furtherReading: ['Nand2Tetris & Computer Organization and Design'],
  references: [{ label: 'Nand2Tetris Boolean Arithmetic', url: 'https://www.nand2tetris.org/', type: 'Educational Reference' }]
})

// ==================== 3. HARDWARE & SOFTWARE ====================
const HW_SW_BUSES_DRIVERS_VIRTUAL = L({
  slug: 'hw-sw-buses-drivers-syscalls-hypervisors',
  title: 'System Bridges: PCIe/USB Buses, Kernel Device Drivers, Syscalls & Virtualization',
  titleEn: 'System Bridges: PCIe/USB Buses, Kernel Device Drivers, Syscalls & Virtualization',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani momwe hardware imalankhulirana ndi software: System Buses (PCIe, NVMe, USB-C), Ring 0 Kernel vs Ring 3 User Space, System Calls (`open`, `read`, `write`), ndi Virtual Machines (Hypervisors) vs Docker Containers.',
  introEn: 'Understand the hardware-software boundary cleanly: high-speed PCIe/USB-C hardware buses, CPU Privilege Rings (User Space Ring 3 vs Kernel Space Ring 0), Device Drivers & System Calls, and Hypervisors vs Containers.',
  objectives: ['Kumvetsa Ring 3 (Apps) vs Ring 0 (OS Kernel/Drivers).', 'Kusiyanitsa Type-1/Type-2 Hypervisor VMs ndi Linux Kernel Containers.'],
  objectivesEn: ['Explain how user apps request hardware safely via OS syscalls.', 'Distinguish full Virtual Machines from lightweight OS-kernel Containers.'],
  prerequisites: ['Hardware vs Software Basics'],
  explanationSections: [{ heading: 'Why Apps Cannot Touch Disk Hardware Directly', headingEn: 'User Space, Kernel Syscalls & Virtualization', body: 'Chrome kapena Python siingathe kulemba pa SSD mwachindunji chifukwa ikhoza kufufuta mafailo a Windows! App iliyonse imakhala mu **User Space (Ring 3)** ndipo imapempha **OS Kernel (Ring 0)** kudzera mu **System Call** (`read`/`write`).', bodyEn: 'Applications execute unprivileged in Ring 3 User Space. Whenever an app reads a file or opens a network socket, it triggers a controlled System Call trap into Ring 0 Kernel Space, where verified Device Drivers talk to PCIe/USB controllers.' }],
  terminology: [{ term: 'System Call (Syscall)', english: 'User-to-Kernel Interface', chichewa: 'Pempho lovomerezeka lochokera ku app kupita ku OS Kernel kuti itsegule file kapena network.' }],
  syntaxNotes: 'App (Ring 3) -> Syscall (open/read) -> Kernel VFS -> NVMe Driver (Ring 0) -> SSD',
  syntaxNotesEn: 'VMs virtualize separate Guest Kernels via Hypervisors; Containers share one Host Kernel isolated via Namespaces & Cgroups.',
  codeExample: `const layers = [
  { ring: "Ring 3 (User)", example: "Python / Browser / Excel", permission: "Sandboxed memory only" },
  { ring: "Syscall Gate", example: "open(), read(), socket()", permission: "Validates permissions & buffers" },
  { ring: "Ring 0 (Kernel)", example: "Linux/Windows Drivers, DMA", permission: "Direct hardware PCIe/MMIO" }
];
console.log("Hardware-Software Stack:", layers);`,
  lineByLine: [{ line: 'ring: "Syscall Gate"', meaning: 'Chip ya CPU imasintha privilege kuchoka pa User kupita ku Kernel pokhapokha pa syscalls.', meaningEn: 'Hardware trap switches safely between User Mode and Kernel Mode.' }],
  expectedOutput: 'Ordered User -> Syscall -> Kernel stack summary.',
  practicalDemo: { scenarioTitle: 'VM vs Container Footprint', scenarioTitleEn: 'Hypervisor VM vs Container Isolation Comparison', steps: ['Onani chifukwa chomwe Docker imayamba mu 0.5s pamene VM imatenga 20s.'], stepsEn: ['Compare Kernel virtualization vs Namespace containerization cleanly.'], code: `console.log([\n  { type: "VM (Hypervisor)", bootsGuestOS: true, startup: "15-40s", ramOverhead: "512MB+" },\n  { type: "Docker Container", bootsGuestOS: false, startup: "<1s", ramOverhead: "~10MB" }\n]);` },
  commonMistakes: ['Kuganiza kuti Docker container ndi Virtual Machine yokhala ndi Linux kernel yake yokha — Containers amagawana Host Kernel!'],
  commonMistakesEn: ['Assuming containers run their own separate OS kernel instead of sharing the host kernel via cgroups/namespaces.'],
  troubleshooting: [{ symptom: 'Permission denied reading USB hardware device on Linux', cause: 'Ring 3 user lacks `/dev/` udev device group permissions.', fix: 'Add user to appropriate group or configure a scoped `udev` rule instead of running GUI apps as `root`.' }],
  exercises: [{ prompt: 'Tchulani syscalls ziwiri zomwe web server imagwiritsa ntchito potumiza webpage.', solution: `open()/read() for files and socket()/send() for TCP network.` }],
  quiz: [{ question: 'Chifukwa chiyani Docker containers amayamba mwachangu kuposa Virtual Machines?', options: ['Alibe RAM', 'Amagawana Host OS Kernel m’malo moyambitsa Guest OS yayikulu payokha', 'Amayenda mu HTML'], correctIndex: 1, explanation: 'Containers isolate processes cleanly on the shared host kernel without booting a second OS kernel.' }],
  assessment: { title: 'Systems Bridge Audit', prompt: 'Fotokozani ntchito ya Device Driver.', passingCriteria: ['Translates generic OS I/O syscalls into vendor-specific hardware commands'] },
  furtherReading: ['OSDev & Operating Systems: Three Easy Pieces'],
  references: [{ label: 'OSTEP Virtualization', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', type: 'Educational Reference' }]
})

// ==================== 4. BINARY NUMBER SYSTEMS ====================
const BINARY_TWOS_COMPLEMENT_ENCODINGS = L({
  slug: 'binary-hex-twos-complement-base64-utf8',
  title: 'Binary Systems: Unsigned vs Two’s Complement Negative Numbers, Hexadecimal & Base64',
  titleEn: 'Binary Systems: Unsigned vs Two’s Complement Negative Numbers, Hexadecimal & Base64',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'python',
  introduction: 'Phunzirani momwe kompyuta imasungira manambala ochepera zero (`-1`, `-42`) pogwiritsa ntchito **Two’s Complement**, chifukwa chomwe programmers amagwiritsira ntchito Hexadecimal (`0xFF` = 1 byte = 2 hex digits), ndi momwe Base64 imasinthira binary kukhala text.',
  introEn: 'Master core digital representations: Unsigned vs Signed Two’s Complement integers (invert bits + add 1), why 2 Hex digits match 1 exact Byte (`0x00`–`0xFF`), and Base64 binary-to-ASCII encoding.',
  objectives: ['Kuwerenga Hex (`0x1A`) ndi Two’s Complement (`~x + 1`).', 'Kumvetsa Integer Overflow pa fixed 8-bit/32-bit integers.'],
  objectivesEn: ['Convert between Binary, Decimal, and Hexadecimal effortlessly.', 'Explain Two’s Complement negative integers and fixed-width wraparound overflow.'],
  prerequisites: ['Binary, Hex & UTF-8 Basics'],
  explanationSections: [{ heading: 'Why Hexadecimal & Two’s Complement Rule Systems', headingEn: 'Two’s Complement Arithmetic & Hexadecimal Shorthand', body: 'Nibble imodzi ya 4 bits imayimira digit imodzi ya Hex (`0`–`F`), choncho byte imodzi (8 bits) ndi **2 hex digits** nthawi zonse (`255` = `0xFF`, `11111111`)! Pa manambala negative, CPU ilibe `-` sign: imagwiritsa ntchito **Two’s Complement** (tembenuzani bits zonse + 1) kuti hardware `+` adder yomweyo ichite subtraction!', bodyEn: 'Hexadecimal groups 4 bits per hex character cleanly (`1 byte = 2 hex chars`). Computers store negative integers in Two’s Complement (invert bits + 1) so the exact same ALU addition circuitry handles both addition and subtraction seamlessly.' }],
  terminology: [{ term: "Two's Complement", english: 'Signed Integer Representation', chichewa: 'Njira yosungira manambala negative mu binary (tembenuza bits ndikuwonjezera 1) kuti `x + (-x) == 0`.' }],
  syntaxNotes: '8-bit signed range: -128 to +127 | 8-bit unsigned: 0 to 255 | 0xFF == 0b11111111 == 255',
  syntaxNotesEn: 'Always check signed 32-bit limits (`2,147,483,647`) when storing timestamps or large currency totals!',
  codeExample: `val = 42
mask8 = 0xFF
# 8-bit Two's complement for -42: invert bits (~val) + 1 masked to 8 bits
twos_comp = ((val ^ mask8) + 1) & mask8
print("42 in 8-bit binary :", format(val, "08b"), "| hex:", hex(val))
print("-42 Two's Complement:", format(twos_comp, "08b"), "| hex:", hex(twos_comp))
print("Check 42 + (-42) mod 256:", (val + twos_comp) & mask8)`,
  lineByLine: [{ line: '((val ^ 0xFF) + 1) & 0xFF', meaning: 'Ikutembenuza bits za 42 ndi kuwonjezera 1 kupanga -42 mu 8-bit.', meaningEn: 'Flips all 8 bits via XOR 0xFF and adds 1 cleanly.' }],
  expectedOutput: '42 in 8-bit binary : 00101010 | hex: 0x2a\n-42 Two\'s Complement: 11010110 | hex: 0xd6\nCheck 42 + (-42) mod 256: 0',
  practicalDemo: { scenarioTitle: 'RGB Color Bytes in Hex', scenarioTitleEn: 'Unpacking 24-bit Hex Color Channels', steps: ['Gawani `#0D6EFD` mu Red, Green, Blue byte channels.'], stepsEn: ['Extract RGB channels via bitwise shift and `0xFF` mask.'], code: `color = 0x0D6EFD\nr = (color >> 16) & 0xFF\ng = (color >> 8) & 0xFF\nb = color & 0xFF\nprint("RGB Channels:", r, g, b)` },
  commonMistakes: ['Kuganiza kuti Base64 ndi encryption! Base64 si chitetezo — aliyense akhoza kuchita decode mu 1ms. Imangotumiza binary data kudzera m’ma text protocols (JSON/Email).'],
  commonMistakesEn: ['Confusing Base64 encoding with encryption—Base64 provides zero confidentiality and is trivially reversible!'],
  troubleshooting: [{ symptom: 'Unix Epoch Year-2038 integer overflow bug on 32-bit int', cause: 'Signed 32-bit integer caps at 2,147,483,647 seconds (Jan 19, 2038).', fix: 'Store timestamps in 64-bit integers (`BIGINT`) everywhere.' }],
  exercises: [{ prompt: 'Werengerani Two’s Complement ya `15` mu 8-bit binary pogwiritsa ntchito formula pamwambapa.', solution: `print(format(((15 ^ 0xFF) + 1) & 0xFF, "08b"))` }],
  quiz: [{ question: 'Chifukwa chiyani Base64 SIKUYENERA kugwiritsidwa ntchito kusunga passwords kapena secrets?', options: ['Ndi yochepa kwambiri', 'Siyiri encryption — ndi plain reversible encoding yomwe aliyense angaiwerenge', 'Imasokoneza UTF-8'], correctIndex: 1, explanation: 'Base64 only encodes binary into safe ASCII characters; anyone can decode it instantly.' }],
  assessment: { title: 'Binary Systems Audit', prompt: 'Fotokozani kusiyana kwa Signed ndi Unsigned 8-bit integer ranges.', passingCriteria: ['-128..127 vs 0..255'] },
  furtherReading: ['CS:APP Chapter 2: Representing Information'],
  references: [{ label: 'MDN Bitwise Operators', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND', type: 'Technical Reference' }]
})

// ==================== 5. ALGORITHMS ====================
const ALGO_DIVIDE_GREEDY_GRAPHS = L({
  slug: 'algo-recursion-divide-conquer-greedy-bfs-dfs',
  title: 'Algorithm Paradigms: Divide & Conquer, Greedy Choices, Backtracking & Graph BFS/DFS',
  titleEn: 'Algorithm Paradigms: Divide & Conquer, Greedy Choices, Backtracking & Graph BFS/DFS',
  level: 'Intermediate',
  duration: '30 min',
  sandboxType: 'python',
  introduction: 'Phunzirani njira zothetsera mavuto a algorithms: **Divide & Conquer** (Merge Sort/Binary Search), **Greedy Algorithms** (kusankha yabwino pompano monga interval scheduling), ndi **Graph Traversal** (`BFS` ya njira yafupi yopanda weights ndi `DFS`).',
  introEn: 'Master foundational algorithm design paradigms: Divide & Conquer recurrence scaling, Greedy interval/coin optimization (and when Greedy fails!), Backtracking search, and Graph BFS (shortest unweighted hops) vs DFS.',
  objectives: ['Kusankha pakati pa BFS (shortest path hops) ndi DFS (cycle/path exploration).', 'Kudziwa pamene Greedy imagwira ntchito ndi pamene imafuna Dynamic Programming.'],
  objectivesEn: ['Implement Queue-based BFS for shortest unweighted paths.', 'Distinguish Greedy choices from problems needing Dynamic Programming.'],
  prerequisites: ['Big-O & Binary Search Basics'],
  explanationSections: [{ heading: 'BFS Shortest Hops vs Greedy Tradeoffs', headingEn: 'Graph Traversal & Greedy Limits', body: 'Mukafuna njira yafupi kwambiri ya mabasi kuchokera ku Lilongwe kupita ku Zomba popanda weights, **BFS (Queue)** imapeza njira yochepa stops nthawi zonse! Koma pamene costs (weights/fares) akusiyana, Greedy kapena BFS sizikukwanira — timafuna Dijkstra kapena Dynamic Programming.', bodyEn: 'Breadth-First Search explores layer-by-layer using a Queue, guaranteeing minimum-hop shortest paths in unweighted graphs. When step costs vary or local choices conflict globally, Greedy fails and Dijkstra or Dynamic Programming is required.' }],
  terminology: [{ term: 'Greedy Algorithm', english: 'Local Optimum Strategy', chichewa: 'Njira yomwe imatenga chisankho chabwino kwambiri pa sitepe iliyonse nthawi yomweyo.' }],
  syntaxNotes: 'BFS -> collections.deque / queue | DFS -> stack / recursion | Greedy -> sort + single pass',
  syntaxNotesEn: 'Track visited nodes in a `Set` immediately when enqueuing in BFS so cycles never queue nodes twice!',
  codeExample: `graph = {
    "Lilongwe": ["Dedza", "Kasungu"],
    "Dedza": ["Ntcheu", "Lilongwe"],
    "Kasungu": ["Mzuzu", "Lilongwe"],
    "Ntcheu": ["Balaka", "Dedza"],
    "Balaka": ["Zomba", "Blantyre"],
    "Mzuzu": ["Kasungu"],
    "Zomba": ["Balaka"],
    "Blantyre": ["Balaka"]
}

def bfs_shortest_hops(start, goal):
    queue = [[start]]
    visited = {start}
    while queue:
        path = queue.pop(0)
        node = path[-1]
        if node == goal:
            return path
        for nxt in graph.get(node, []):
            if nxt not in visited:
                visited.add(nxt)
                queue.append(path + [nxt])
    return None

print("Shortest Route Lilongwe -> Zomba:", bfs_shortest_hops("Lilongwe", "Zomba"))`,
  lineByLine: [{ line: 'visited.add(nxt)', meaning: 'Ikuyika mzinda mu visited ukangoyikidwa mu queue kuti tisaubwerezenso.', meaningEn: 'Marks nodes visited on enqueue to guarantee O(V + E) work and zero infinite loops.' }],
  expectedOutput: "Shortest Route Lilongwe -> Zomba: ['Lilongwe', 'Dedza', 'Ntcheu', 'Balaka', 'Zomba']",
  practicalDemo: { scenarioTitle: 'Greedy Coin/Note Dispenser (MWK)', scenarioTitleEn: 'Greedy MWK Banknote Change Maker', steps: ['Onani Greedy ikupereka manoti ochepa a `MWK 8,500`.'], stepsEn: ['Trace greedy banknote selection on canonical denominations.'], code: `notes = [5000, 2000, 1000, 500, 200]\namt = 8500\nused = []\nfor n in notes:\n    while amt >= n:\n        amt = amt - n\n        used.append(n)\nprint("Notes dispensed:", used)` },
  commonMistakes: ['Kuyiwala `visited` set mu Graph BFS/DFS — ngati graph ili ndi loop (`Lilongwe <-> Dedza`), loop idzathamanga mpaka kalekale!'],
  commonMistakesEn: ['Forgetting to track `visited` nodes when running BFS/DFS on cyclic graphs, triggering infinite traversal.'],
  troubleshooting: [{ symptom: 'BFS visits the same node 50 times or loops forever', cause: 'Marked node visited on dequeue instead of enqueue, or omitted visited set.', fix: 'Add neighbor to `visited` Set at the moment you enqueue it.' }],
  exercises: [{ prompt: 'Pezani njira yochokera ku `"Lilongwe"` kupita ku `"Blantyre"` mu `bfs_shortest_hops`.', solution: `print(bfs_shortest_hops("Lilongwe", "Blantyre"))` }],
  quiz: [{ question: 'Algorithm iti imapeza njira yokhala ndi ma edges/stops ochepa kwambiri mu unweighted graph?', options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'Bubble Sort'], correctIndex: 1, explanation: 'BFS inspects all nodes at distance d before d+1, guaranteeing minimum edges.' }],
  assessment: { title: 'Paradigm Check', prompt: 'Fotokozani nthawi yomwe Greedy coin-change imalephera ndipo timafuna Dynamic Programming.', passingCriteria: ['Non-canonical denominations e.g. [1, 3, 4] targeting 6 (Greedy picks 4+1+1=3 coins; DP picks 3+3=2 coins)'] },
  furtherReading: ['CLRS Algorithms Chapters 16 & 22'],
  references: [{ label: 'VisuAlgo Graph Traversal', url: 'https://visualgo.net/en/dfsbfs', type: 'Educational Reference' }]
})

// ==================== 6. DATA STRUCTURES ====================
const DS_LINKED_HEAPS_TREES = L({
  slug: 'ds-linked-lists-heaps-bst-hash-collisions',
  title: 'Core Data Structures: Linked Lists, Hash Collision Handling, Binary Heaps & BSTs',
  titleEn: 'Core Data Structures: Linked Lists, Hash Collision Handling, Binary Heaps & BSTs',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'python',
  introduction: 'Phunzirani zomwe zili mkati mwa ma libraries athu: Singly/Doubly Linked Lists (`O(1)` pointer rewiring), Hash Table collisions (Chaining vs Open Addressing), Min/Max Binary Heaps (Priority Queues), ndi Binary Search Trees.',
  introEn: 'Master foundational data structure mechanics: Singly/Doubly Linked Lists (`O(1)` head/tail pointer splice), Hash Table load-factor resizing & collision handling, Binary Min-Heaps (`O(log n)` priority extraction), and BST invariants.',
  objectives: ['Kumvetsa Load Factor (`> 0.75`) ndi rehashing mu Hash Tables.', 'Kupanga Priority Queue pogwiritsa ntchito Min-Heap.'],
  objectivesEn: ['Explain how Hash Maps stay O(1) via load-factor resizing and chaining.', 'Trace Binary Search Tree invariants and Min-Heap priority queues.'],
  prerequisites: ['Stacks, Queues & HashMaps'],
  explanationSections: [{ heading: 'Hash Collisions & Binary Heap Priority Queues', headingEn: 'How Hash Tables & Priority Heaps Scale', body: 'Pamene makiyi awiri afika pa bucket imodzi ya Hash Table (Collision), Map imasunga linked bucket kapena imasuntha slots (Open Addressing), ndipo ikakwana ~75%, imakulitsa array 2x! Pa hospital triage (kuika odwala oopsa patsogolo), **Min-Heap Priority Queue** imatulutsa wodwala wofulumira kwambiri mu `O(log n)`!', bodyEn: 'Hash maps avoid degrading toward O(n) by doubling table capacity when Load Factor exceeds ~0.75. Priority queues powered by Binary Heaps maintain heap order in flat arrays with `O(log n)` push/pop.' }],
  terminology: [{ term: 'Load Factor', english: 'Hash Table Density Ratio', chichewa: 'Chiwerengero cha zinthu zomwe zili mu Hash Map gawani ndi malo onse (`n / capacity`).' }],
  syntaxNotes: 'Heap parent index = (i - 1) // 2 | left = 2*i + 1 | right = 2*i + 2',
  syntaxNotesEn: 'Linked lists shine for O(1) LRU cache node eviction; arrays shine for CPU-cache spatial locality.',
  codeExample: `# Simple Binary Search Tree Insert & In-Order Traversal (Sorted Output!)
class BSTNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def insert_bst(root, val):
    if root is None:
        return BSTNode(val)
    if val < root.val:
        root.left = insert_bst(root.left, val)
    else:
        root.right = insert_bst(root.right, val)
    return root

def inorder(node, out):
    if not node:
        return
    inorder(node.left, out)
    out.append(node.val)
    inorder(node.right, out)

root = None
for score in [75, 42, 91, 60, 88]:
    root = insert_bst(root, score)

sorted_scores = []
inorder(root, sorted_scores)
print("BST In-Order Sorted Scores:", sorted_scores)`,
  lineByLine: [{ line: 'inorder(node.left); out.append(node.val); inorder(node.right)', meaning: 'Kuwerenga kumanzere -> pakati -> kumanja kumatulutsa manambala osanjidwa kuchokera ku BST!', meaningEn: 'In-order traversal always visits BST keys in ascending sorted order.' }],
  expectedOutput: 'BST In-Order Sorted Scores: [42, 60, 75, 88, 91]',
  practicalDemo: { scenarioTitle: 'Hash Bucket Collision Counter', scenarioTitleEn: 'Inspecting Simple Modulo Hashing Collisions', steps: ['Onani makiyi awiri akulowa bucket imodzi pogwiritsa ntchito `% 5`.'], stepsEn: ['Observe modulo hash collision behavior cleanly.'], code: `buckets = [[], [], [], [], []]\nfor code in [12, 17, 24, 30, 32]:\n    buckets[code % 5].append(code)\nprint("Hash Buckets:", buckets)` },
  commonMistakes: ['Kuika ma items a sorted order `[1, 2, 3, 4, 5]` mu unbalanced BST — imasanduka Linked List yotchedwa skewed tree yokhala ndi `O(n)` lookup m’malo mwa `O(log n)`!'],
  commonMistakesEn: ['Inserting pre-sorted keys into an unbalanced BST, degenerating search complexity from O(log n) to O(n).'],
  troubleshooting: [{ symptom: 'Custom Hash Map suddenly drops to slow linear speed', cause: 'Poor hash function mapped keys to the same bucket or table never resized above load factor 0.75.', fix: 'Use well-distributed hashes and double capacity + rehash at load factor 0.75.' }],
  exercises: [{ prompt: 'Onjezerani `55` ndi `99` mu `scores` za BST ndikuona sorted result.', solution: `for score in [75, 42, 91, 60, 88, 55, 99]: root = insert_bst(root, score)` }],
  quiz: [{ question: 'Traversal iti ya Binary Search Tree imatulutsa manambala onse osanjidwa kuchoka pa yaying’ono kupita ku yayikulu?', options: ['Pre-order', 'In-order (Left, Root, Right)', 'Post-order'], correctIndex: 1, explanation: 'In-order traversal visits smaller left subtrees, the current root, then larger right subtrees.' }],
  assessment: { title: 'Data Structure Tradeoff Check', prompt: 'Fotokozani chifukwa chomwe Hash Table imafuna resizing pamene Load Factor ifika ~0.75.', passingCriteria: ['Prevents long collision chains so average lookup stays O(1)'] },
  furtherReading: ['Python Data Structures & Algorithms'],
  references: [{ label: 'VisuAlgo BST & Hash Table', url: 'https://visualgo.net/en/bst', type: 'Educational Reference' }]
})

// ==================== 7. COMPUTATIONAL THINKING ====================
const CT_DECOMPOSITION_ABSTRACTIONS = L({
  slug: 'ct-heuristics-flowcharts-abstraction-edge-cases',
  title: 'Problem Solving: Decomposition, Pattern Matching, Flowcharts, Pseudocode & Edge Cases',
  titleEn: 'Problem Solving: Decomposition, Pattern Matching, Flowcharts, Pseudocode & Edge Cases',
  level: 'Beginner',
  duration: '26 min',
  sandboxType: 'python',
  introduction: 'Musanavule keyboard kulemba code, phunzirani kuganiza ngati engineer: kugawa vuto lalikulu kukhala zigawo zing’onozing’ono (Decomposition), kulemba Pseudocode yomveka, kupeza zomwe zingalakwike (Edge Cases monga empty array kapena division by zero), ndi Heuristics.',
  introEn: 'Master structured problem solving before coding: problem decomposition, writing unambiguous pseudocode, recognizing reusable algorithmic patterns, systematic edge-case enumeration (null/empty/negative/boundary inputs), and heuristics.',
  objectives: ['Kulemba Pseudocode yoyera isanakhale Python kapena JS.', 'Kuyang’ana edge cases: empty inputs `[]`, `0`, negatives, duplicates, ndi extreme sizes.'],
  objectivesEn: ['Translate messy real-world requirements into modular pseudocode steps.', 'Enumerate boundary and malformed edge cases systematically before coding.'],
  prerequisites: ['Four Pillars Basics'],
  explanationSections: [{ heading: 'Think Twice, Code Once: Edge-Case Hygiene', headingEn: 'Decomposition, Pseudocode & Boundary Testing', body: 'Mapulogalamu ambiri amagwa osati pa normal inputs, koma pa **Edge Cases**: tebulo lopanda anthu (`[]`), mtengo wa zero (`0`), kapena munthu wosindikiza spaces zokha `"   "`. Mukagawa vuto ndi kulemba test inputs za boundaries musanayambe coding, mumapewa 80% ya bugs!', bodyEn: 'Real-world systems rarely fail on normal inputs—they crash on edge cases (`empty list`, `zero divisor`, `whitespace-only text`, `max boundary`). Decompose tasks into pure single-purpose steps and guard boundaries up front.' }],
  terminology: [{ term: 'Heuristic', english: 'Practical Approximation Rule', chichewa: 'Njira yachangu yopezera yankho labwino pamene kupeza yankho lenileni 100% kukutenga zaka zambiri.' }],
  syntaxNotes: 'Steps: 1. Clarify Inputs/Outputs -> 2. Enumerate Edge Cases -> 3. Pseudocode -> 4. Implement & Verify',
  syntaxNotesEn: 'Always test: Empty (`[]`), Single Item (`[x]`), Duplicates, Negative/Zero values, and Max Bound.',
  codeExample: `def safe_average_grade(grades):
    # Edge Case 1: Empty list -> avoid ZeroDivisionError!
    if not grades:
        return None
    # Edge Case 2: Filter out invalid out-of-range marks cleanly
    valid = [g for g in grades if 0 <= g <= 100]
    if not valid:
        return None
    return round(sum(valid) / len(valid), 1)

print("Empty Class:", safe_average_grade([]))
print("Dirty Data :", safe_average_grade([80, -10, 95, 140, 85]))`,
  lineByLine: [{ line: 'if not grades: return None', meaning: 'Ikutchinga empty input musanagawe ndi `len(grades)` (ZeroDivisionError).', meaningEn: 'Guards against empty inputs before attempting division.' }],
  expectedOutput: 'Empty Class: None\nDirty Data : 86.7',
  practicalDemo: { scenarioTitle: 'Edge-Case Input Checklist Generator', scenarioTitleEn: 'Automating Edge-Case Checks', steps: ['Onani mndandanda wa test inputs zomwe mungayese pa function iliyonse.'], stepsEn: ['Inspect standard edge-case matrix cleanly.'], code: `edge_cases = ["Empty []", "Single [42]", "Negative [-5]", "Zero 0", "Whitespace '   '"]\nprint("Verify all 5 cases:", edge_cases)` },
  commonMistakes: ['Kugwira coding nthawi yomweyo popanda kudziwa zomwe ziyenera kubwerera ngati list ili yopanda kanthu (`[]`).'],
  commonMistakesEn: ['Jumping straight into syntax before confirming expected behavior on empty/invalid inputs.'],
  troubleshooting: [{ symptom: 'ZeroDivisionError in production monthly average report', cause: 'A newly onboarded school branch had zero exams recorded yet.', fix: 'Return `None` or `0.0` explicitly whenever `len(records) == 0`.' }],
  exercises: [{ prompt: 'Yesani `safe_average_grade([100, 100])` ndi `safe_average_grade([-5, 200])`.', solution: `print(safe_average_grade([100, 100]), safe_average_grade([-5, 200]))` }],
  quiz: [{ question: 'Chifukwa chiyani kuyesa `empty []` ndi `0` kumawerengedwa kuti ndi chinthu choyamba cha Computational Thinking?', options: ['Zimasintha CSS', 'Zimazindikira division-by-zero ndi crash conditions isanachitike error mu production', 'Zimaonjezera RAM'], correctIndex: 1, explanation: 'Boundary testing uncovers crash paths on empty or degenerate inputs immediately.' }],
  assessment: { title: 'Problem Solving Audit', prompt: 'Lembani masitepe anayi a problem decomposition pa Mobile Money fee calculator.', passingCriteria: ['Validate positive amount -> lookup tier bracket -> calculate fee -> return breakdown'] },
  furtherReading: ['Think Like a Programmer & CS50'],
  references: [{ label: 'BBC Bitesize Computational Thinking', url: 'https://www.bbc.co.uk/bitesize/guides/zp92mp3/revision/1', type: 'Educational Reference' }]
})

// ==================== 8. OOP ====================
const OOP_INHERITANCE_PATTERNS = L({
  slug: 'oop-abstract-interfaces-polymorphism-patterns',
  title: 'Object-Oriented Design: Abstract Interfaces, Polymorphism, Strategy Pattern & Dependency Injection',
  titleEn: 'Object-Oriented Design: Abstract Interfaces, Polymorphism, Strategy Pattern & Dependency Injection',
  level: 'Intermediate',
  duration: '30 min',
  sandboxType: 'python',
  introduction: 'Phunzirani momwe OOP imagwirira ntchito mu real software architecture: Abstract Interfaces (`pay(amount)`), Polymorphism (AirtelMoney vs TNM Mpamba vs BankCard popanda `if/elif` yayitali), ndi Strategy / Dependency Injection patterns.',
  introEn: 'Move beyond toy Animal/Dog OOP demos: apply Abstract Interfaces, Polymorphism, the Strategy Pattern (swapping Airtel Money, Mpamba, or Card processors cleanly), and Constructor Dependency Injection for testable code.',
  objectives: ['Kupanga plug-and-play processors pogwiritsa ntchito Polymorphism.', 'Kupeza ubwino wa Dependency Injection pakuchita unit tests.'],
  objectivesEn: ['Replace giant `if payment_type == ...` chains cleanly using Polymorphic strategies.', 'Inject dependencies via constructors to decouple business services.'],
  prerequisites: ['OOP Four Pillars'],
  explanationSections: [{ heading: 'Polymorphism Replaces Brittle `if/elif` Payment Chains', headingEn: 'Strategy Pattern & Dependency Injection', body: 'Ngati mukuyendetsa malipiro kudzera mu Airtel Money, TNM Mpamba, ndi Visa, musalembe `if method == "airtel": ... elif method == "mpamba": ...` m’malo 20! Pangani classes zokhala ndi method yofanana `.charge(amount)` (Polymorphism), kenako perekani processor yoyenera mkati mwa CheckoutService (Dependency Injection)!', bodyEn: 'Polymorphism lets CheckoutService call `gateway.charge(amount)` regardless of whether `gateway` is AirtelMoney, Mpamba, or Card. Injecting `gateway` in `__init__` makes testing trivial by swapping in a fake test gateway.' }],
  terminology: [{ term: 'Dependency Injection', english: 'Inversion of Control Supply', chichewa: 'Kupereka zida zomwe class ikufuna kuchokera kunja (`__init__(self, gateway)`) m’malo mozilenga mkati mwake.' }],
  syntaxNotes: 'class Checkout: def __init__(self, gateway): self.gateway = gateway',
  syntaxNotesEn: 'Program to an abstract interface behavior, not concrete implementation details.',
  codeExample: `class AirtelMoneyGateway:
    def charge(self, mwk):
        fee = round(mwk * 0.015)
        return "Airtel Money charged MWK " + str(mwk + fee)

class MpambaGateway:
    def charge(self, mwk):
        fee = round(mwk * 0.01)
        return "TNM Mpamba charged MWK " + str(mwk + fee)

class CheckoutService:
    def __init__(self, gateway):
        self.gateway = gateway
    def pay_tuition(self, amount):
        return self.gateway.charge(amount)

print(CheckoutService(AirtelMoneyGateway()).pay_tuition(50000))
print(CheckoutService(MpambaGateway()).pay_tuition(50000))`,
  lineByLine: [{ line: 'self.gateway.charge(amount)', meaning: 'Polymorphism ikuitana method yoyenera malinga ndi gateway yomwe yaperekedwa.', meaningEn: 'Invokes the uniform `.charge()` contract regardless of underlying payment provider.' }],
  expectedOutput: 'Airtel Money charged MWK 50750\nTNM Mpamba charged MWK 50500',
  practicalDemo: { scenarioTitle: 'Unit-Testing with a Mock Gateway', scenarioTitleEn: 'Swapping Production Gateway for In-Memory Test Mock', steps: ['Onani momwe Dependency Injection imachititsira testing kukhala yosavuta popanda internet.'], stepsEn: ['Swap real payment gateway for deterministic test stub cleanly.'], code: `class MockGateway:\n    def charge(self, mwk): return "TEST_OK:" + str(mwk)\nprint(MockGateway().charge(25000))` },
  commonMistakes: ['Kupanga inheritance tree yayitali ya zigawo 6 (`Vehicle -> Car -> ElectricCar -> Sedan -> RedSedan`) m’malo mogwiritsa ntchito Composition!'],
  commonMistakesEn: ['Building deep, fragile inheritance hierarchies instead of favoring small composable interfaces.'],
  troubleshooting: [{ symptom: 'Adding a 4th payment provider requires modifying 12 files', cause: 'Hardcoded `if/elif` type checks scattered across services.', fix: 'Refactor behind a uniform gateway interface + Dependency Injection.' }],
  exercises: [{ prompt: 'Onjezerani `BankCardGateway` yomwe ili ndi fee ya `2%` (`0.02`) ndi kuyesa `pay_tuition(50000)`.', solution: `class BankCardGateway:\n    def charge(self, mwk): return "Card charged MWK " + str(round(mwk * 1.02))` }],
  quiz: [{ question: 'Chifukwa chiyani timagwiritsa ntchito Dependency Injection (`CheckoutService(gateway)`) m’malo mopanga `AirtelMoneyGateway()` mkati mwa `CheckoutService`?', options: ['Kupanga code kukhala yayitali', 'Kuti tisinthe provider mosavuta kapena kuika Mock pa unit tests popanda kusintha CheckoutService', 'Kuti Python isache'], correctIndex: 1, explanation: 'Injecting dependencies decouples business logic from concrete external providers and simplifies unit testing.' }],
  assessment: { title: 'OOP Design Check', prompt: 'Fotokozani Liskov Substitution Principle (LSP) m’mawu osavuta.', passingCriteria: ['Subclasses/implementations must work cleanly wherever base interface is expected'] },
  furtherReading: ['Head First Design Patterns & SOLID'],
  references: [{ label: 'Python ABC & Protocols', url: 'https://docs.python.org/3/library/abc.html', type: 'Technical Reference' }]
})

// ==================== 9. FUNCTIONAL PROGRAMMING ====================
const FP_MAP_REDUCE_OPTION_RESULT = L({
  slug: 'fp-higher-order-recursion-algebraic-types',
  title: 'Functional Core: Higher-Order Functions, `map`/`filter`/`reduce`, Algebraic Types & Closures',
  titleEn: 'Functional Core: Higher-Order Functions, `map`/`filter`/`reduce`, Algebraic Types & Closures',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani kugwiritsa ntchito Functional Programming m’mapulojekiti enieni: Higher-Order Functions, declarative `map`/`filter`/`reduce` popanda loops zosintha variables, Algebraic Result types (`{ ok: true, value } | { ok: false, error }`), ndi Referential Transparency.',
  introEn: 'Apply Functional Programming practically in JS/TS/Python: Higher-Order Functions, declarative `map`/`filter`/`reduce` pipelines, Algebraic `Result<T, E>` error handling without hidden exceptions, and Referential Transparency.',
  objectives: ['Kulemba data transformations zopanda side effects.', 'Kusintha `throw` yobisika kukhala explicit `{ ok, value | error }` Result objects.'],
  objectivesEn: ['Chain pure transformations cleanly without mutating external variables.', 'Model predictable errors via `{ ok, value | error }` Result wrappers.'],
  prerequisites: ['Pure Functions & Immutability'],
  explanationSections: [{ heading: 'Explicit `Result` Types Eliminate Surprise Crashes', headingEn: 'Higher-Order Pipelines & Algebraic Result Values', body: 'Function ikamaponya `throw Error`, wolemba code akhoza kuiwala `try/catch`! Koma ikabweza `{ ok: true, data }` kapena `{ ok: false, error }`, TypeScript ndi wolemba code amakakamizika kuyang’ana zotsatira ziwirizo bwino.', bodyEn: 'Returning explicit `{ ok: true, value }` or `{ ok: false, error }` discriminated Result objects makes failure paths visible in function signatures and easy to compose sequentially.' }],
  terminology: [{ term: 'Referential Transparency', english: 'Pure Substitutability', chichewa: 'Expression ikhoza kusinthidwa ndi yankho lake popanda kusintha zotsatira za pulogalamu.' }],
  syntaxNotes: '{ ok: true, value } | { ok: false, error }',
  syntaxNotesEn: 'Compose small pure functions bottom-up instead of mutating shared global arrays.',
  codeExample: `const parsePositiveMwk = (raw) => {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return { ok: false, error: "Invalid MWK amount: " + raw };
  return { ok: true, value: n };
};

const applyTax = (res) => (res.ok ? { ok: true, value: Math.round(res.value * 1.165) } : res);

console.log("Valid Pipeline :", applyTax(parsePositiveMwk("10000")));
console.log("Error Pipeline :", applyTax(parsePositiveMwk("-250")));`,
  lineByLine: [{ line: 'res.ok ? { ok: true, ... } : res', meaning: 'Railway-oriented programming: error imadutsa popanda kuphwanya step yotsatira.', meaningEn: 'Propagates failures cleanly along pipeline steps without throwing exceptions.' }],
  expectedOutput: 'Valid Pipeline : {"ok":true,"value":11650}\nError Pipeline : {"ok":false,"error":"Invalid MWK amount: -250"}',
  practicalDemo: { scenarioTitle: 'Pure Reducer Analytics Pipeline', scenarioTitleEn: 'Composing Pure Statistical Reducers', steps: ['Werengerani total revenue pogwiritsa ntchito `reduce`.'], stepsEn: ['Chain filter, map, and reduce immutably.'], code: `const txs = [12000, -500, 35000, 0, 18000];\nconst validSum = txs.filter(x => x > 0).reduce((acc, n) => acc + n, 0);\nconsole.log("Net Valid MWK:", validSum);` },
  commonMistakes: ['Kugwiritsa ntchito `.map()` ndi side effect yolemba database kapena mutating outer variable (gwiritsani ntchito `for...of` ngati pali side effects).'],
  commonMistakesEn: ['Triggering mutations or I/O side effects inside `.map()` or `.filter()` callbacks.'],
  troubleshooting: [{ symptom: 'Uncaught exception crashed worker loop on bad input', cause: 'Function threw unchecked Error on edge input instead of returning Result.', fix: 'Return `{ ok: false, error }` discriminated Result values cleanly.' }],
  exercises: [{ prompt: 'Onjezerani `applyDiscount(res)` yomwe imachotsa `1000` ngati `res.ok` ndipo `res.value > 5000`.', solution: `const applyDiscount = (r) => r.ok && r.value > 5000 ? { ok: true, value: r.value - 1000 } : r;` }],
  quiz: [{ question: 'Chifukwa chiyani `{ ok: true, value } | { ok: false, error }` Result types zimakondedwa mu Functional Programming?', options: ['Zimachotsa RAM', 'Zimapangitsa error handling kuonekeratu mu return value popanda surprise crashes', 'Zimagwira mu CSS'], correctIndex: 1, explanation: 'Explicit Result unions make error states visible and composable.' }],
  assessment: { title: 'FP Core Check', prompt: 'Fotokozani kusiyana kwa `Currying` ndi `Partial Application`.', passingCriteria: ['Transforming multi-arg fn into unary chain vs pre-filling fixed subset of arguments'] },
  furtherReading: ['Professor Frisby Mostly Adequate Guide to FP'],
  references: [{ label: 'MDN Array Reduce', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce', type: 'Technical Reference' }]
})

// ==================== EXTRA ADVANCED LESSONS FOR 4-MODULE CS CORE LADDER ====================
const CS_INTRO_BIT_ENCODING_FILES = L({
  slug: 'cs-files-streams-and-process-lifecycle',
  title: 'Systems Literacy: Standard Streams (stdin/stdout/stderr), Exit Codes & File Descriptors',
  titleEn: 'Systems Literacy: Standard Streams (stdin/stdout/stderr), Exit Codes & File Descriptors',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'python',
  introduction: 'Phunzirani momwe mapulogalamu amalumikizirana ndi Operating System: Standard Input (`stdin`), Output (`stdout`), Error (`stderr`), Exit Codes (`0` success vs non-zero failure), ndi ma File Descriptors.',
  introEn: 'Understand how every CLI and server process talks to the OS kernel through standard streams (`stdin`, `stdout`, `stderr`), numeric exit codes, environment variables, and buffered file streams.',
  objectives: ['Kugawa data ya `stdout` kuchokera ku zolakwika za `stderr`.', 'Kugwiritsa ntchito exit codes (`0` vs `1`) mu automation pipelines.'],
  objectivesEn: ['Separate structured `stdout` payloads from diagnostic `stderr` logs cleanly.', 'Design deterministic exit codes (`0` = OK, non-zero = failure) for CI/automation pipelines.'],
  prerequisites: ['CS50 Compilers & RAM'],
  explanationSections: [{ heading: 'Everything Is a Stream + Exit Status', headingEn: 'Streams, Exit Codes & Process Boundaries', body: 'Pamene program ikugwira ntchito, OS imayipatsa njira zitatu: `stdin` (FD 0), `stdout` (FD 1), ndi `stderr` (FD 2). Kulemba errors ku `stderr` kumateteza kuti JSON ya `stdout` isasokonezedwe ikatumizidwa ku pipe (`|`).', bodyEn: 'Processes communicate via file descriptors 0 (`stdin`), 1 (`stdout`), and 2 (`stderr`). Keeping error traces on `stderr` allows clean Unix pipelines where `stdout` stays machine-parseable.' }],
  terminology: [{ term: 'Exit Code 0', english: 'Process Success Status', chichewa: 'Nambala `0` yomwe program imabwezera kwa OS posonyeza kuti yatha popanda vuto.' }],
  syntaxNotes: 'FD 0 = stdin | FD 1 = stdout | FD 2 = stderr | Exit 0 = OK',
  syntaxNotesEn: 'Non-zero exit codes (1..255) signal specific failures so scripts or CI runners halt immediately.',
  codeExample: `def run_pipeline_step(records):
    if not records:
        return {"exit_code": 1, "stderr": "ERROR: Empty batch received", "stdout": ""}
    total = sum(records)
    return {"exit_code": 0, "stderr": "", "stdout": f"PROCESSED_TOTAL={total}"}

print("Valid Batch :", run_pipeline_step([1500, 2500, 4000]))
print("Failed Batch:", run_pipeline_step([]))`,
  lineByLine: [{ line: 'exit_code: 0 vs 1', meaning: 'Ikufanizira momwe Unix process imatumizira success kapena error ku shell.', meaningEn: 'Demonstrates contract between worker output and shell exit handling.' }],
  expectedOutput: "Valid Batch : {'exit_code': 0, 'stderr': '', 'stdout': 'PROCESSED_TOTAL=8000'}\nFailed Batch: {'exit_code': 1, 'stderr': 'ERROR: Empty batch received', 'stdout': ''}",
  practicalDemo: { scenarioTitle: 'Line-Buffered Log Filter', scenarioTitleEn: 'Unix Pipe Stream Filter Simulation', steps: ['Sankhani ma log lines okhala ndi ERROR pokha.'], stepsEn: ['Filter stream lines matching ERROR cleanly like `grep`.'], code: `stream = ["INFO server booted", "WARN slow disk", "ERROR db timeout", "INFO ready"]\nerrors = [line for line in stream if line.startswith("ERROR")]\nprint("stderr pipe:", errors)` },
  commonMistakes: ['Kuyika `print("Debug...")` mu `stdout` mkati mwa script yomwe iyenera kutulutsa JSON yokha!'],
  commonMistakesEn: ['Mixing human debug logs into `stdout` when downstream consumers parse structured JSON from `stdout`.'],
  troubleshooting: [{ symptom: 'CI build passes even though script logged an error message', cause: 'Script caught an exception and returned exit code `0` instead of `sys.exit(1)`.', fix: 'Exit with non-zero status whenever required steps fail.' }],
  exercises: [{ prompt: 'Yesani `run_pipeline_step([500, 500])`.', solution: `print(run_pipeline_step([500, 500]))` }],
  quiz: [{ question: 'Chifukwa chiyani zolakwika ziyenera kupita ku `stderr` m’malo mwa `stdout`?', options: ['Chifukwa `stderr` imasungidwa mwachangu', 'Kuti mapulogalamu otsatira mu pipeline (`|`) atenge data yokha yoyera kuchokera ku `stdout`', 'Chifukwa Python imakana `stdout`'], correctIndex: 1, explanation: 'Keeping diagnostics on stderr preserves machine-readable stdout pipelines.' }],
  assessment: { title: 'Streams Audit', prompt: 'Fotokozani File Descriptors 0, 1, ndi 2.', passingCriteria: ['stdin (0), stdout (1), stderr (2) + exit status semantics'] },
  furtherReading: ['The Linux Programming Interface (Chapters 1-4)'],
  references: [{ label: 'POSIX Standard I/O Streams', url: 'https://pubs.opengroup.org/onlinepubs/9699919799/', type: 'Technical Reference' }]
})

const ARCH_ISA_SIMD_MULTICORE = L({
  slug: 'arch-isa-risc-cisc-multicore-memory-barriers',
  title: 'Multi-Core Architecture: RISC vs CISC ISAs, Cache Coherency (MESI) & Atomic Contention',
  titleEn: 'Multi-Core Architecture: RISC vs CISC ISAs, Cache Coherency (MESI) & Atomic Contention',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'python',
  introduction: 'Phunzirani kusiyana kwa **ARM/RISC-V (RISC)** ndi **x86-64 (CISC)**, momwe ma CPU cores 8 amagawana deta kudzera mu MESI cache coherency, komanso chifukwa chake lock contention imachedwetsa multi-threaded programs.',
  introEn: 'Compare RISC (ARM64/RISC-V) vs CISC (x86-64) instruction sets, trace MESI cache coherency across multi-core L1/L2 caches, and model why uncontended atomic vs lock-free designs outperform lock contention.',
  objectives: ['Kusiyanitsa load/store RISC pipelines ndi CISC variable-length opcodes.', 'Kuona momwe False Sharing ndi Lock Contention zimachepetsa throughput.'],
  objectivesEn: ['Contrast ARM RISC load-store architecture against x86-64 CISC micro-ops.', 'Quantify speedup degradation under multi-core lock contention (Amdahl + Coherency).'],
  prerequisites: ['Boolean Gates & CPU Registers'],
  explanationSections: [{ heading: 'Shared-Memory Multicore Needs Coherency Protocols', headingEn: 'RISC vs CISC and Multi-Core Cache Coherency', body: 'Pamene Core 0 ndi Core 1 onse ali ndi copy ya variable imodzi mu L1 cache yawo, hardware imagwiritsa ntchito protocol ya **MESI** (Modified, Exclusive, Shared, Invalid) kutsimikiza kuti core iliyonse siwerenga data yakale.', bodyEn: 'Modern phones run ARM RISC; laptops often run x86-64 CISC decoding to RISC-like micro-ops. Across multiple cores, hardware MESI protocols keep private L1/L2 caches coherent—making shared mutable counter writes expensive across cores.' }],
  terminology: [{ term: 'MESI Protocol', english: 'Cache Coherency State Machine', chichewa: 'Dongosolo la hardware lomwe limasintha cache line kukhala Modified, Exclusive, Shared kapena Invalid pakati pa ma cores.' }],
  syntaxNotes: 'RISC: Fixed-width 32-bit instructions, Load/Store | CISC: Variable-length instructions',
  syntaxNotesEn: 'Keep hot counters thread-local first and aggregate once to eliminate cross-core cache line bouncing.',
  codeExample: `def simulate_throughput(cores, serial_fraction):
    # Amdahl's Law maximum theoretical speedup
    speedup = 1.0 / (serial_fraction + (1.0 - serial_fraction) / cores)
    return round(speedup, 2)

for c in [1, 4, 8, 16]:
    print("Cores:", c, "| 5% Lock Contention Speedup:", simulate_throughput(c, 0.05), "x | 25% Contention:", simulate_throughput(c, 0.25), "x")`,
  lineByLine: [{ line: '1.0 / (s + (1 - s) / cores)', meaning: 'Amdahl’s Law: ngakhale 25% yokha ya code ikakhala pa mutex lock, ma cores 16 amapereka ~3.4x yokha!', meaningEn: 'Shows how serialized critical sections bottleneck 16-core scalability.' }],
  expectedOutput: 'Cores: 1..16 showing 25% lock contention caps speedup near 3.37x on 16 cores.',
  practicalDemo: { scenarioTitle: 'Thread-Local Sharded Counter', scenarioTitleEn: 'Eliminating Atomic Cache-Line Bouncing', steps: ['Gawani counter mu per-core shards musanaphatikize.'], stepsEn: ['Accumulate per-worker totals locally before a single merge read.'], code: `worker_locals = [1200, 1180, 1215, 1190]\nprint("Merged Global Total without Lock Contention:", sum(worker_locals))` },
  commonMistakes: ['Kuganiza kuti kuwonjezera ma threads 32 pa mutex imodzi kudzafulumizitsa ntchito — nthawi zambiri kumacedwetsa chifukwa cha cache ping-pong!'],
  commonMistakesEn: ['Spawning dozens of threads fighting over one shared atomic lock, causing severe cache-line ping-ponging.'],
  troubleshooting: [{ symptom: 'Adding more CPU threads makes batch job slower', cause: 'High lock contention and MESI invalidation traffic across cores.', fix: 'Shard state per thread/core and reduce lock granularity.' }],
  exercises: [{ prompt: 'Werengerani speedup ya `cores=32, serial_fraction=0.10`.', solution: `print(simulate_throughput(32, 0.10))` }],
  quiz: [{ question: 'Malinga ndi Amdahl’s Law, chomwe chimachepetsa phindu la ma CPU cores 16 ngati 20% ya ntchito iyenera kuyenda motsatana (serial lock) ndi chiyani?', options: ['Screen resolution', 'Gawo lomwe silingagawidwe (20% serial portion) limatseka speedup pamwamba pa ~4.0x', 'Keyboard USB port'], correctIndex: 1, explanation: 'Even infinite cores cannot surpass 1 / serial_fraction.' }],
  assessment: { title: 'Multicore Audit', prompt: 'Fotokozani kusiyana kwa RISC ndi CISC.', passingCriteria: ['Fixed-length load/store instructions vs variable-length complex instructions'] },
  furtherReading: ['Hennessy & Patterson: Computer Architecture'],
  references: [{ label: 'ARM Architecture Overview', url: 'https://developer.arm.com/documentation/', type: 'Technical Reference' }]
})

const HW_SW_ABI_CONTAINERS_EMULATION = L({
  slug: 'hwsw-syscalls-abi-sandboxing-wasm',
  title: 'Execution Boundaries: System Call ABI, Linux Namespaces/Cgroups & WebAssembly Sandboxes',
  titleEn: 'Execution Boundaries: System Call ABI, Linux Namespaces/Cgroups & WebAssembly Sandboxes',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani momwe ma Containers (Docker) amagwirira ntchito popanda kukhala Full VM: kugwiritsa ntchito Linux **Namespaces** (visibility isolation) ndi **Cgroups** (RAM/CPU caps), System Call **ABI**, ndi **WebAssembly (WASM)** sandboxes.',
  introEn: 'Understand how lightweight Containers and WASM runtimes isolate untrusted code cleanly: System Call ABI contracts, Linux Namespaces + Cgroups quotas, and capability-based WebAssembly sandboxes.',
  objectives: ['Kusiyanitsa Hardware VM (Hypervisor + Guest OS) vs Container (Shared Host Kernel).', 'Kumvetsa ntchito ya Namespaces vs Cgroups mu Docker.'],
  objectivesEn: ['Contrast Type-1 Hypervisor VMs against Linux Namespace/Cgroup Containers.', 'Trace capability-denied sandboxing boundaries cleanly.'],
  prerequisites: ['Hardware Buses & Kernel Syscalls'],
  explanationSections: [{ heading: 'Namespaces Hide Resources; Cgroups Limit Consumption', headingEn: 'VMs vs Containers vs WebAssembly Sandboxes', body: 'Docker siimatsegula Windows kapena Linux yatsopano mkati — imagwiritsa ntchito Kernel imodzi ya host, koma **Namespaces** imapangitsa container iliyonse kuona ma PIDs ndi network yake yokha, pamene **Cgroups** imaletsa container imodzi kudya RAM yonse.', bodyEn: 'Unlike hypervisor VMs booting a separate kernel, containers share the host Linux kernel while isolating process trees/filesystems via Namespaces and enforcing CPU/RAM budgets via Cgroups.' }],
  terminology: [{ term: 'cgroups (Control Groups)', english: 'Kernel Resource Quotas', chichewa: 'Malamulo a Linux kernel oletsa gulu la mapulogalamu kugwiritsa ntchito RAM kapena CPU yopitilira malire.' }],
  syntaxNotes: 'Namespaces = What you can SEE (PID, Net, Mount) | Cgroups = What you can USE (CPU, Memory)',
  syntaxNotesEn: 'WASM sandboxes deny filesystem and network sockets completely unless host grants explicit capabilities.',
  codeExample: `function enforceSandboxQuota(container, requestedMb) {
  if (requestedMb > container.cgroupMemLimitMb) {
    return { status: "OOM_KILLED (Exit 137)", usedMb: container.cgroupMemLimitMb };
  }
  return { status: "RUNNING", pidNamespace: container.pidNs, usedMb: requestedMb };
}

const apiBox = { pidNs: "ns-api-01", cgroupMemLimitMb: 512 };
console.log("Normal Load :", enforceSandboxQuota(apiBox, 240));
console.log("Memory Leak :", enforceSandboxQuota(apiBox, 640));`,
  lineByLine: [{ line: 'requestedMb > container.cgroupMemLimitMb', meaning: 'Ikufanizira momwe Linux cgroup OOM killer imatetezera host machine.', meaningEn: 'Models kernel cgroup Out-Of-Memory enforcement (`SIGKILL` Exit 137).' }],
  expectedOutput: 'Normal Load : RUNNING | Memory Leak : OOM_KILLED (Exit 137)',
  practicalDemo: { scenarioTitle: 'Capability-Based WASM Sandbox', scenarioTitleEn: 'Capability Allowlist Check', steps: ['Onani sandbox yopanda network capability ikuletsa socket request.'], stepsEn: ['Verify strict capability checks before granting OS access.'], code: `const granted = new Set(["stdout", "clock"]);\nconst check = (cap) => granted.has(cap) ? "ALLOWED" : "DENIED (Zero-Trust Sandbox)";\nconsole.log("stdout:", check("stdout"), "| raw_socket:", check("raw_socket"));` },
  commonMistakes: ['Kugwiritsa ntchito Docker popanda kuika `--memory` cgroup limit pa server — app imodzi ikachita memory leak ikhoza kugwetsa seva yonse!'],
  commonMistakesEn: ['Deploying production containers without memory/CPU cgroup limits, letting one runaway process exhaust host RAM.'],
  troubleshooting: [{ symptom: 'Container abruptly restarts with Exit Code 137', cause: 'Process exceeded its Cgroup RAM limit and triggered OOM Killer (`SIGKILL`).', fix: 'Profile heap usage for memory leaks or raise container memory quota appropriately.' }],
  exercises: [{ prompt: 'Yesani `enforceSandboxQuota(apiBox, 512)`.', solution: `console.log(enforceSandboxQuota(apiBox, 512));` }],
  quiz: [{ question: 'Mu Linux Containers (Docker), chomwe chimayika malire a RAM ndi CPU ndi chiyani?', options: ['HTML Meta tag', 'Cgroups (Control Groups)', 'DNS Port 53'], correctIndex: 1, explanation: 'Cgroups meter and cap CPU, RAM, and I/O resources per container.' }],
  assessment: { title: 'Isolation Audit', prompt: 'Fotokozani kusiyana kwa Namespaces ndi Cgroups.', passingCriteria: ['Visibility isolation vs Resource usage quotas'] },
  furtherReading: ['Linux Namespaces & Cgroups Man Pages'],
  references: [{ label: 'WebAssembly Security Model', url: 'https://webassembly.org/docs/security/', type: 'Technical Reference' }]
})

const BINARY_CRC_CHECKSUMS_ENDIANNESS = L({
  slug: 'binary-endianness-xor-parity-checksums',
  title: 'Binary Engineering: Endianness (Big vs Little), XOR Parity & Packet Checksums',
  titleEn: 'Binary Engineering: Endianness (Big vs Little), XOR Parity & Packet Checksums',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'python',
  introduction: 'Phunzirani momwe byte ordering imagwirira ntchito: **Little-Endian** (Intel/ARM RAM) vs **Big-Endian** (Network Byte Order), momwe XOR parity imachiritsira bit errors, ndi Checksums zotsimikizira mafailo osawonongeka.',
  introEn: 'Master low-level binary formats: Little-Endian vs Big-Endian multi-byte layouts, XOR parity bit recovery, and fast checksum verification for network frames and stored files.',
  objectives: ['Kusinthana Big-Endian ndi Little-Endian 32-bit byte representations.', 'Kuwerengera XOR parity kuthetsa single-disk failure kapena corruption.'],
  objectivesEn: ['Convert integers between Big-Endian (Network Order) and Little-Endian byte arrays.', 'Demonstrate how XOR parity recovers missing bit sequences cleanly.'],
  prerequisites: ['Binary & Two’s Complement'],
  explanationSections: [{ heading: 'Why Network Protocols Mandated Big-Endian Order', headingEn: 'Endianness & Data Integrity Checksums', body: 'Pa kompyuta yanu ya x86/ARM, nambala `0x12345678` imasungidwa m’mbuyo (Little-Endian: `78 56 34 12`). Koma pa intaneti, TCP/IP imagwiritsa ntchito **Big-Endian** (`12 34 56 78`) kuti makompyuta onse amvetsetse byte yoyamba mofanana.', bodyEn: 'Multi-byte integers swap byte order depending on CPU vs protocol rules: x86/ARM hardware uses Little-Endian (LSB first), whereas TCP/IP headers standardize on Big-Endian (MSB first).' }],
  terminology: [{ term: 'Little-Endian', english: 'LSB-First Byte Order', chichewa: 'Kusunga byte yochepa kwambiri (`LSB`) pa address yoyamba mu RAM (x86-64, ARM).' }],
  syntaxNotes: 'int.to_bytes(4, "big") vs int.to_bytes(4, "little") | a ^ b ^ b == a',
  syntaxNotesEn: 'Always check byte-order headers (`struct.unpack(">I", ...)` vs `"<I"`) when parsing binary protocols or WAV/PNG files.',
  codeExample: `val = 0x12345678
big_endian = [hex((val >> s) & 0xFF) for s in [24, 16, 8, 0]]
little_endian = [hex((val >> s) & 0xFF) for s in [0, 8, 16, 24]]
print("Value 0x12345678 Big-Endian   :", big_endian)
print("Value 0x12345678 Little-Endian:", little_endian)

# XOR Parity recovery (RAID-5 concept)
d1, d2 = 0b10110011, 0b01011100
parity = d1 ^ d2
recovered_d1 = parity ^ d2
print("Recovered D1 matches original?", recovered_d1 == d1, bin(recovered_d1))`,
  lineByLine: [{ line: 'parity = d1 ^ d2; parity ^ d2', meaning: 'XOR imabweretsa d1 yoyambirira ngati disk 1 iwonongeka — maziko a RAID-5.', meaningEn: 'Self-inverse XOR property allows reconstructing lost data blocks from parity.' }],
  expectedOutput: "Big-Endian: ['0x12', '0x34', '0x56', '0x78'] | Little-Endian: ['0x78', '0x56', '0x34', '0x12'] | Recovered True",
  practicalDemo: { scenarioTitle: 'Simple Frame Checksum Validator', scenarioTitleEn: 'Detecting Bit Flip in Transmitted Payload', steps: ['Onani momwe checksum imazindikira pamene byte imodzi isinthidwa panjira.'], stepsEn: ['Detect 1-byte payload corruption immediately using checksum comparison.'], code: `def checksum(bytes_list):\n    return sum(bytes_list) & 0xFF\npkt = [0x4D, 0x57, 0x4B]\ncsum = checksum(pkt)\ncorrupted = [0x4D, 0x58, 0x4B]\nprint("Valid packet?", checksum(pkt) == csum, "| Corrupted detected?", checksum(corrupted) != csum)` },
  commonMistakes: ['Kugwiritsa ntchito `==` kuyerekeza CRC/Checksum m’malo mwa SHA-256 pa security — CRC imangozindikira accidental noise, osati attacker tampering!'],
  commonMistakesEn: ['Using plain XOR/CRC checksums for security authentication instead of cryptographic HMAC/SHA-256 (checksums only catch accidental corruption).'],
  troubleshooting: [{ symptom: 'Parsed binary integer reads 2018915346 instead of 305419896 (0x12345678)', cause: 'Decoded a Big-Endian network field as Little-Endian (reversed bytes `0x78563412`).', fix: 'Read multi-byte network streams explicitly with Big-Endian (`>` format specifier / `readUInt32BE`).' }],
  exercises: [{ prompt: 'Sinthani `val = 0xAABBCCDD` kuti muone Big vs Little Endian.', solution: `print([hex((0xAABBCCDD >> s) & 0xFF) for s in [0, 8, 16, 24]])` }],
  quiz: [{ question: 'Ngati disk A ili ndi `0b1100`, disk B ili ndi `0b1010`, ndipo Parity ndi `A ^ B = 0b0110`, ngati disk B igwa, timayipeza bwanji?', options: ['Kujambula ndi SQL', '`A ^ Parity` (`0b1100 ^ 0b0110 = 0b1010`)', 'Kulemba ASCII'], correctIndex: 1, explanation: 'XORing surviving data with parity uniquely reconstructs the missing block.' }],
  assessment: { title: 'Binary Layout Audit', prompt: 'Fotokozani Big-Endian vs Little-Endian.', passingCriteria: ['Most-significant byte first vs least-significant byte first'] },
  furtherReading: ['RFC 1700 Byte Order & RAID Parity Notes'],
  references: [{ label: 'Python struct Byte Order Docs', url: 'https://docs.python.org/3/library/struct.html', type: 'Official Documentation' }]
})

const ALGO_MERGE_QUICKSORT_DIVIDE = L({
  slug: 'algo-mergesort-quicksort-amortized-analysis',
  title: 'Sorting & Divide-and-Conquer: Merge Sort (O(n log n)), QuickSort & Stability Guarantees',
  titleEn: 'Sorting & Divide-and-Conquer: Merge Sort (O(n log n)), QuickSort & Stability Guarantees',
  level: 'Advanced',
  duration: '30 min',
  sandboxType: 'python',
  introduction: 'Phunzirani Divide-and-Conquer algorithms zofunika kwambiri: **Merge Sort** (guaranteed `O(n log n)` komanso **Stable**), **QuickSort** (in-place partitioning & worst-case pivot hazard), ndi chifukwa chake Python/JS amagwiritsa ntchito **Timsort**.',
  introEn: 'Master Divide-and-Conquer sorting: deterministic `O(n log n)` Merge Sort with order stability, in-place QuickSort pivot trade-offs, and why production runtimes use hybrid Timsort.',
  objectives: ['Kulemba Merge Sort yokhala ndi recursive split ndi two-pointer merge.', 'Kumvetsa chifukwa chake "Sort Stability" imafunika pakusort columns ziwiri.'],
  objectivesEn: ['Implement Divide-and-Conquer Merge Sort preserving tie-breaking stability.', 'Explain QuickSort worst-case `O(n^2)` pivot traps and randomized mitigation.'],
  prerequisites: ['Big-O & Binary Search'],
  explanationSections: [{ heading: 'Why Stability Matters When Sorting Multi-Column Records', headingEn: 'Divide-and-Conquer Merge Sort & Stability', body: 'Ngati musort mndandanda wa ophunzira poyamba ndi **dzina**, ndiyeno mukusort ndi **gulu (tier)**, **Stable Sort** (monga Merge Sort kapena Python `sorted()`) imasunga dongosolo la maina kwa ophunzira omwe ali m’gulu limodzi!', bodyEn: 'Merge Sort splits arrays down to size-1 bases and merges two sorted halves in linear `O(n)` time per level (`log n` levels = `O(n log n)` worst-case). Unlike naive QuickSort, it is guaranteed `O(n log n)` and preserves equal-key relative order (stability).' }],
  terminology: [{ term: 'Stable Sort', english: 'Order-Preserving Sort', chichewa: 'Sort yomwe imasunga malo oyambilira a zinthu ziwiri zomwe zili ndi key yofanana.' }],
  syntaxNotes: 'Merge Sort: Time O(n log n) guaranteed, Space O(n), Stable | QuickSort: Avg O(n log n), Worst O(n^2)',
  syntaxNotesEn: 'Python `list.sort()` uses Timsort (`O(n log n)` worst-case, `O(n)` on nearly sorted real-world data, Stable).',
  codeExample: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    res, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            res.append(left[i])
            i += 1
        else:
            res.append(right[j])
            j += 1
    res.extend(left[i:])
    res.extend(right[j:])
    return res

scores = [74, 92, 58, 92, 81, 63]
print("Sorted:", merge_sort(scores))`,
  lineByLine: [{ line: 'if left[i] <= right[j]:', meaning: '`<=` (osati `<`) ndiyo imatsimikiza kuti Merge Sort ikhala Stable kwa ma values ofanana.', meaningEn: 'Taking left side on equality `<=` guarantees Merge Sort stability.' }],
  expectedOutput: 'Sorted: [58, 63, 74, 81, 92, 92]',
  practicalDemo: { scenarioTitle: 'Multi-Key Stable Sort Verification', scenarioTitleEn: 'Preserving Name Order Within Equal Scores', steps: ['Sort ndi dzina kaye, kenako sort ndi score descending.'], stepsEn: ['Sort alphabetically first, then descending by score cleanly.'], code: `students = [("Kondwani", 85), ("Alinafe", 85), ("Tadala", 95)]\nby_name = sorted(students, key=lambda x: x[0])\nby_score = sorted(by_name, key=lambda x: x[1], reverse=True)\nprint("Ranked Stable Order:", by_score)` },
  commonMistakes: ['Kusankha element yoyamba ngati QuickSort pivot pa sorted array — zimapangitsa `O(n^2)` recursive stack overflow!'],
  commonMistakesEn: ['Picking fixed first/last element as QuickSort pivot on already-sorted data (`O(n^2)` worst case).'],
  troubleshooting: [{ symptom: 'Tie-broken student names jump randomly after second sort', cause: 'Used an unstable sort algorithm between secondary and primary keys.', fix: 'Use Python `sorted()` / JS `Array.prototype.sort()` (Timsort, guaranteed stable since ES2019).' }],
  exercises: [{ prompt: 'Sort `[45, 12, 89, 12, 30]` pogwiritsa ntchito `merge_sort`.', solution: `print(merge_sort([45, 12, 89, 12, 30]))` }],
  quiz: [{ question: 'Kodi worst-case time complexity ya Merge Sort ndi iti?', options: ['O(n^2)', 'O(n log n)', 'O(1)'], correctIndex: 1, explanation: 'Balanced halves always yield recursion depth log n with O(n) merge work per level.' }],
  assessment: { title: 'Sorting Audit', prompt: 'Fotokozani nthawi yomwe QuickSort imafika ku O(n^2) ndi momwe timaletsera.', passingCriteria: ['Already-sorted array with bad pivot; mitigated via random or median-of-three pivot'] },
  furtherReading: ['CLRS Chapter 2 & 7'],
  references: [{ label: 'Python Sorting HOWTO (Timsort)', url: 'https://docs.python.org/3/howto/sorting.html', type: 'Official Documentation' }]
})

const DS_GRAPHS_BLOOM_CONSISTENT_HASH = L({
  slug: 'ds-adjacency-lists-bloom-filters-consistent-hashing',
  title: 'Distributed Data Structures: Adjacency Lists, Bloom Filters & Consistent Hash Rings',
  titleEn: 'Distributed Data Structures: Adjacency Lists, Bloom Filters & Consistent Hash Rings',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani Data Structures zomwe zimagwira ntchito pa systems zazikulu: **Adjacency Lists** pa sparse graphs (osati NxN matrices odya RAM), **Bloom Filters** (O(1) memory-tiny cache existence checks), ndi **Consistent Hashing** pa database shards.',
  introEn: 'Go beyond single-machine arrays: sparse Adjacency Lists vs dense matrices, space-efficient probabilistic Bloom Filters (`no false negatives`), and Consistent Hash Rings that avoid mass cache misses when servers scale.',
  objectives: ['Kusankha Adjacency List (`O(V+E)`) vs Adjacency Matrix (`O(V^2)`).', 'Kumvetsa chifukwa chake Bloom Filters imasunga RAM yochepa pa checks za cache misses.'],
  objectivesEn: ['Select space-efficient Adjacency Lists for real-world sparse networks.', 'Verify Bloom Filter membership logic and understand zero false-negative guarantees.'],
  prerequisites: ['Hash Maps, Heaps & BSTs'],
  explanationSections: [{ heading: 'Probabilistic Bloom Filters & Hash Rings Save Production Databases', headingEn: 'Adjacency Lists, Bloom Filters & Consistent Hashing', body: 'Ngati muli ndi ma user IDs 10 million ndipo simukufuna kuwerenga disk nthawi iliyonse yomwe attacker afunsa username yomwe kulibe, **Bloom Filter** ya ma bits ochepa imayankha msanga kuti "Definitely NOT in DB" (0% false negatives) kapena "Maybe in DB — check disk".', bodyEn: 'A Bloom Filter uses bit arrays + `k` independent hashes: `false` guarantees an element is absent (zero disk read needed), while `true` allows tiny false-positive probability. Pair with Consistent Hash Rings so adding 1 Redis node only moves `1/N` keys instead of invalidating all keys (`hash % N`).' }],
  terminology: [{ term: 'Bloom Filter', english: 'Probabilistic Bit-Set', chichewa: 'Data structure yaing’ono yomwe imadziwiratu ngati chinthu CULIBE popanda false negative ngakhale pang’ono.' }],
  syntaxNotes: 'Adjacency Matrix: O(V^2) space | Adjacency List: O(V + E) space | Bloom: 0% False Negatives',
  syntaxNotesEn: 'Use Consistent Hashing when scaling distributed Redis caches so adding node N+1 does not trigger a thundering herd.',
  codeExample: `// Minimal 16-bit Bloom Filter with 2 lightweight hashes
class TinyBloom {
  constructor(size = 32) { this.bits = new Uint8Array(size); this.size = size; }
  _h1(s) { return [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % this.size, 0); }
  _h2(s) { return [...s].reduce((a, c) => (a * 17 + c.charCodeAt(0) + 7) % this.size, 0); }
  add(s) { this.bits[this._h1(s)] = 1; this.bits[this._h2(s)] = 1; }
  mightContain(s) { return this.bits[this._h1(s)] === 1 && this.bits[this._h2(s)] === 1; }
}

const bf = new TinyBloom(32);
bf.add("lilongwe@mw");
bf.add("blantyre@mw");
console.log("Contains lilongwe@mw?", bf.mightContain("lilongwe@mw"));
console.log("Contains unknown@mw ?", bf.mightContain("unknown@mw"));`,
  lineByLine: [{ line: 'this.bits[h1] === 1 && this.bits[h2] === 1', meaning: 'Ngati bit iliyonse ili `0`, element sili m’kati — timapewa kuwerenga database!', meaningEn: 'Guarantees zero false negatives whenever any hashed bit slot remains unset.' }],
  expectedOutput: 'Contains lilongwe@mw? true\nContains unknown@mw ? false',
  practicalDemo: { scenarioTitle: 'Sparse Road Graph Adjacency List', scenarioTitleEn: 'Malawi City Route Graph Representation', steps: ['Onani adjacency list yosunga misewu yapakati pa mizinda.'], stepsEn: ['Model sparse directed edges compactly via Map of arrays.'], code: `const routes = { Lilongwe: ["Kasungu", "Dedza"], Dedza: ["Ntcheu"], Ntcheu: ["Blantyre"] };\nconsole.log("Direct hops from Lilongwe:", routes["Lilongwe"]);` },
  commonMistakes: ['Kugwiritsa ntchito `hash % serverCount` pa Redis sharding — seva 1 ikawonongeka, pafupifupi keys zonse 100% zimasintha shard nthawi imodzi!'],
  commonMistakesEn: ['Sharding distributed caches with `hash(key) % N` instead of Consistent Hashing, remapping nearly 100% of keys on cluster resize.'],
  troubleshooting: [{ symptom: 'Database read IOPS spikes from nonexistent ID lookup bots (cache penetration)', cause: 'Invalid keys miss Redis cache and hit PostgreSQL directly.', fix: 'Place a lightweight Bloom Filter in front of cache/storage reads to reject missing keys instantly.' }],
  exercises: [{ prompt: 'Onjezerani `"zomba@mw"` ku `bf` ndi kuyesa `bf.mightContain("zomba@mw")`.', solution: `bf.add("zomba@mw"); console.log(bf.mightContain("zomba@mw"));` }],
  quiz: [{ question: 'Ngati Bloom Filter ibweza `false` pa key `"user_99"`, kodi tingakhulupirire 100% kuti key kulibe?', options: ['Ayi', 'Inde — Bloom Filter ilibe false negatives (imangokhala ndi tiny false positives)', 'Pokha pa Python'], correctIndex: 1, explanation: 'Unset bits prove an item was never inserted.' }],
  assessment: { title: 'Distributed DS Audit', prompt: 'Fotokozani ubwino wa Adjacency List pa sparse graphs.', passingCriteria: ['Uses O(V+E) memory instead of wasteful O(V^2) empty matrix cells'] },
  furtherReading: ['Designing Data-Intensive Applications (Chapter 3 & 6)'],
  references: [{ label: 'Redis Probabilistic Bloom Docs', url: 'https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/', type: 'Technical Reference' }]
})

const CT_MODELING_HEURISTICS_TRADEOFFS = L({
  slug: 'ct-problem-modeling-constraints-heuristics',
  title: 'Applied Modeling: Scheduling Constraints, Space-Time Trade-Offs & Deterministic Simulations',
  titleEn: 'Applied Modeling: Scheduling Constraints, Space-Time Trade-Offs & Deterministic Simulations',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'python',
  introduction: 'Phunzirani momwe akatswiri amasinthira mavuto akulu kukhala algorithmic models: kupeza greedy constraints, kuyika Space-Time trade-offs (Precomputation / Caching), ndi kumanga **Deterministic Simulations** posayesa-yesa pachabe.',
  introEn: 'Translate messy business problems into formal computational models: constraint modeling (greedy interval scheduling), explicit Space-Time trade-offs (`O(n)` precompute for `O(1)` queries), and seeded deterministic simulation.',
  objectives: ['Kumasulira vuto la allocation (monga booking rooms/trucks) kukhala Interval Scheduling.', 'Kukonza Space vs Time trade-off pogwiritsa ntchito lookup maps kapena prefix tables.'],
  objectivesEn: ['Model resource scheduling problems cleanly using earliest-finish sorting.', 'Benchmark precomputed `O(1)` lookup memory trade-offs against repeated scans.'],
  prerequisites: ['Decomposition & Pseudocode'],
  explanationSections: [{ heading: 'Trade Memory Wisely for 100x Query Speedups', headingEn: 'Constraint Modeling & Space-Time Trade-Offs', body: 'Mavuto ambiri ofunsira makasitomala amafuna kuchita precompute kamodzi (kugwiritsa ntchito RAM yaying’ono — **Space**) kuti mafunso 10,000 pambuyo pake ayankhidwe mu `O(1)` (**Time**). Komanso pakukonza timetable, kusankha event yomwe imatha msanga (`end_time`) kumatsegula malo ambiri!', bodyEn: 'Computational thinkers balance Space vs Time consciously: spending `O(n)` extra RAM on lookup tables makes hot queries `O(1)`. For non-overlapping meeting/delivery slots, sorting by earliest `end_time` proves mathematically optimal.' }],
  terminology: [{ term: 'Space-Time Trade-off', english: 'Memory vs Speed Optimization', chichewa: 'Kusankha kugwiritsa ntchito RAM yayikulu pang’ono (index/cache) kuti kuwerengera kukhale kofulumira kwambiri.' }],
  syntaxNotes: 'Earliest-Finish Greedy Scheduling maximizes non-overlapping bookings cleanly in O(n log n).',
  syntaxNotesEn: 'Always test probabilistic logic with a fixed RNG seed (`random.Random(42)`) so failures reproduce 100% identically.',
  codeExample: `def schedule_max_sessions(sessions):
    # Sort by finish hour so room frees up earliest
    ordered = sorted(sessions, key=lambda s: s[1])
    chosen, last_end = [], 0
    for start, end, name in ordered:
        if start >= last_end:
            chosen.append((start, end, name))
            last_end = end
    return chosen

labs = [(9, 12, "Python Intro"), (10, 11, "Excel Formulas"), (11, 13, "Linux CLI"), (13, 15, "SQL Joins")]
print("Max Non-Overlapping Labs:", schedule_max_sessions(labs))`,
  lineByLine: [{ line: 'sorted(sessions, key=lambda s: s[1])', meaning: 'Kusankha lab yomwe ikumaliza msanga kumatsegula mwayi wokwanira ma labs ambiri.', meaningEn: 'Greedy earliest-finish heuristic achieves globally optimal non-overlapping count.' }],
  expectedOutput: "Max Non-Overlapping Labs: [(10, 11, 'Excel Formulas'), (11, 13, 'Linux CLI'), (13, 15, 'SQL Joins')]",
  practicalDemo: { scenarioTitle: 'Space-Time Precomputed Prefix Sums', scenarioTitleEn: 'Instant Range Sales Queries via Prefix Table', steps: ['Pangani prefix table kamodzi kuti range sum iliyonse itenge `O(1)`.'], stepsEn: ['Trade O(n) RAM once so every arbitrary date range sum runs in O(1).'], code: `daily_mwk = [5000, 12000, 8000, 15000, 20000]\nprefix = [0]\nfor amt in daily_mwk: prefix.append(prefix[-1] + amt)\nprint("Days 1..3 Total MWK:", prefix[4] - prefix[1])` },
  commonMistakes: ['Kusort intervals ndi `start_time` kapena duration yokha — sizipereka maximum count nthawi zonse (earliest `end_time` ndi yokha yoyenera!).'],
  commonMistakesEn: ['Sorting scheduling slots by start time or shortest duration, which fails on nested overlapping edge cases.'],
  troubleshooting: [{ symptom: 'Simulation bug appears once every 50 runs and vanishes under debugger', cause: 'Unseeded `random` calls or wall-clock time inside simulation.', fix: 'Inject a deterministic RNG seed (`seed=42`) and virtual clock timestamp into simulations.' }],
  exercises: [{ prompt: 'Onjezerani session `(8, 10, "Git Setup")` mu `labs` ndi kuona zotsatira.', solution: `print(schedule_max_sessions(labs + [(8, 10, "Git Setup")]))` }],
  quiz: [{ question: 'Kuti mukwanitse ma bookings ambiri opanda kugundana m’chipinda chimodzi, mutsort intervals motani?', options: ['By longest meeting first', 'By earliest finish time (`end_time` ascending)', 'By alphabetical name'], correctIndex: 1, explanation: 'Earliest finish maximizes remaining room availability for subsequent sessions.' }],
  assessment: { title: 'Modeling Audit', prompt: 'Perekani chitsanzo cha Space-Time Trade-off mu web app.', passingCriteria: ['Hash index / Prefix table / Memo cache trading RAM for O(1) lookup speed'] },
  furtherReading: ['Kleinberg & Tardos: Algorithm Design (Greedy Intervals)'],
  references: [{ label: 'Harvard CS50 Computational Thinking', url: 'https://cs50.harvard.edu/x/', type: 'Educational Reference' }]
})

const OOP_PATTERNS_OBSERVER_REPOSITORY = L({
  slug: 'oop-factory-observer-adapter-repository-patterns',
  title: 'Applied Design Patterns: Factory, Observer Event Bus, Adapter & Repository Interfaces',
  titleEn: 'Applied Design Patterns: Factory, Observer Event Bus, Adapter & Repository Interfaces',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani Design Patterns zomwe zimagwiritsidwa ntchito kwambiri mu production codebases: **Factory** (creation logic), **Observer / Pub-Sub** (event notifications), **Adapter** (wrapper pa external APIs), ndi **Repository Pattern**.',
  introEn: 'Apply practical Gang-of-Four & Enterprise OOP patterns that decouple systems cleanly: Factory creation, Observer Pub/Sub event buses, Adapter wrappers for 3rd-party SDKs, and testable Repository stores.',
  objectives: ['Kulemba Observer Event Bus yolumikiza components popanda tight coupling.', 'Kutchinga external payment APIs ndi Adapter interface kuti musinthe providers mosavuta.'],
  objectivesEn: ['Implement a clean Observer event emitter decoupling side effects from domain logic.', 'Wrap 3rd-party vendor APIs behind consistent Adapter and Repository contracts.'],
  prerequisites: ['OOP Inheritance & Dependency Injection'],
  explanationSections: [{ heading: 'Shield Your Domain Behind Clean Adapters & Observers', headingEn: 'Factory, Observer & Adapter in Production Systems', body: 'Ngati module ya Checkout imaitana `sendSms()`, `saveInvoice()`, ndi `awardBadge()` mwachindunji, code imasokonekera! Pogwiritsa ntchito **Observer**, Checkout imatulutsa event ya `"OrderPaid"` yokha — ma listeners amalumikizana okha popanda kusintha Checkout.', bodyEn: 'Design patterns solve recurring coupling problems cleanly: Factories centralize polymorphic instantiation, Adapters normalize awkward vendor SDK responses into clean domain models, and Observers trigger emails/analytics without bloating checkout methods.' }],
  terminology: [{ term: 'Adapter Pattern', english: 'Vendor API Normalization Wrapper', chichewa: 'Class kapena wrapper yomwe imamasulira interface ya external library kukhala interface yomwe app yanu imayembekezera.' }],
  syntaxNotes: 'EventBus.on("paid", handler) | PaymentAdapter.charge(mwk) | Repository.findById(id)',
  syntaxNotesEn: 'Prefer simple clean interfaces and composition over deep 5-level abstract class hierarchies.',
  codeExample: `// Observer Event Bus + Vendor Adapter Example
class DomainEventBus {
  constructor() { this.handlers = {}; }
  on(event, fn) { (this.handlers[event] ||= []).push(fn); }
  emit(event, payload) { (this.handlers[event] || []).forEach(fn => fn(payload)); }
}

const bus = new DomainEventBus();
bus.on("OrderPaid", (e) => console.log("[Receipt Email] Sent for:", e.orderId));
bus.on("OrderPaid", (e) => console.log("[Audit Log] MWK recorded:", e.amountMwk));

bus.emit("OrderPaid", { orderId: "ORD-409", amountMwk: 45000 });`,
  lineByLine: [{ line: 'bus.emit("OrderPaid", ...)', meaning: 'Checkout sikufunika kudziwa za Email kapena Audit Log — imangotulutsa event.', meaningEn: 'Broadcasts domain events cleanly while listeners remain independently testable.' }],
  expectedOutput: '[Receipt Email] Sent for: ORD-409\n[Audit Log] MWK recorded: 45000',
  practicalDemo: { scenarioTitle: 'Mobile Money Adapter Normalization', scenarioTitleEn: 'Normalizing Two Payment Providers via Adapter', steps: ['Onani Adapter ikusintha `tnm_ref`/`airtel_id` kukhala format imodzi yofanana.'], stepsEn: ['Normalize heterogeneous provider payloads behind one domain shape.'], code: `const normalizeTnm = (r) => ({ provider: "TNM Mpamba", txId: r.tnm_ref, paidMwk: r.amt });\nconst normalizeAirtel = (r) => ({ provider: "Airtel Money", txId: r.airtel_id, paidMwk: r.total });\nconsole.log(normalizeTnm({ tnm_ref: "MP99", amt: 15000 }), normalizeAirtel({ airtel_id: "AM12", total: 15000 }));` },
  commonMistakes: ['Kupanga "Over-engineered Enterprise Patterns" pa script ya mizere 40 yomwe imangofunika function imodzi yosavuta!'],
  commonMistakesEn: ['Blindly forcing AbstractFactoryProxyBuilder hierarchies onto small features where one clean function suffices.'],
  troubleshooting: [{ symptom: 'Adding SMS notifications forced editing 6 checkout classes', cause: 'Side-effects tightly coupled inside core transaction methods instead of Observer events.', fix: 'Emit domain events on state completion and register notification handlers cleanly.' }],
  exercises: [{ prompt: 'Onjezerani listener yachitatu pa `"OrderPaid"` yomwe imalemba loyalty points.', solution: `bus.on("OrderPaid", (e) => console.log("[Points] +", Math.floor(e.amountMwk / 1000)));` }],
  quiz: [{ question: 'Kodi **Adapter Pattern** imathandiza bwanji pakugwiritsa ntchito payment providers awiri (monga Airtel Money ndi TNM Mpamba)?', options: ['Imafufuta database', 'Imamasulira payloads zosiyanasiyana za providers kukhala method ndi response shape imodzi yoyera', 'Imachotsa TLS'], correctIndex: 1, explanation: 'Adapters normalize external interfaces so core domain code works uniformly across vendors.' }],
  assessment: { title: 'Design Patterns Audit', prompt: 'Fotokozani kusiyana kwa Adapter ndi Repository.', passingCriteria: ['Translating external interface shape vs abstracting persistence storage operations'] },
  furtherReading: ['Refactoring.Guru Design Patterns Guide'],
  references: [{ label: 'Refactoring Guru Patterns', url: 'https://refactoring.guru/design-patterns', type: 'Educational Reference' }]
})

const FP_MEMOIZATION_TRANSDUCERS_LAZY = L({
  slug: 'fp-memoization-closures-and-lazy-generators',
  title: 'Advanced FP: Lexical Closures, Pure Memoization & Lazy Generator Streams',
  titleEn: 'Advanced FP: Lexical Closures, Pure Memoization & Lazy Generator Streams',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction: 'Phunzirani mphamvu za Functional JavaScript pamlingo wapamwamba: **Closures**, **Memoization** yosunga mayankho a pure functions, ndi **Lazy Generators (`function*`)** zomwe zimawerenga ma records 1 million imodzi-imodzi popanda kudzaza RAM.',
  introEn: 'Harness higher-level FP mechanics cleanly: lexical Closures encapsulating cache state for pure Memoization, and Lazy Generators (`function*` / `yield`) processing infinite or multi-million streams in `O(1)` memory.',
  objectives: ['Kumanga `memoize(fn)` ya pure function iliyonse pogwiritsa ntchito `Map` + Closure.', 'Kupanga lazy stream pipeline pogwiritsa ntchito JS Generator (`function*`).'],
  objectivesEn: ['Build a generic closure-backed `memoize` wrapper for deterministic pure functions.', 'Avoid giant intermediate arrays via lazy `function*` iterator pipelines.'],
  prerequisites: ['Pure Functions & Higher-Order Pipelines'],
  explanationSections: [{ heading: 'Lazy Generators Process Millions in Constant Memory', headingEn: 'Closures, Pure Memoization & Lazy Iteration', body: '`[1..1000000].map(...).filter(...).slice(0, 3)` imapanga ma arrays awiri akulu a 1 million mu RAM isanatenge zitatu zoyamba! **Lazy Generator (`function*`)** imatulutsa element imodzi yokha ikafunsidwa — imayima pomwepo ikakwana `take(3)`.', bodyEn: 'Eager array chains allocate full intermediate copies on every `.map()`/`.filter()`. Lazy `function*` generators compute each item on demand (`yield`), stopping cleanly after `.next()` pulls `N` matches.' }],
  terminology: [{ term: 'Memoization', english: 'Pure Function Result Caching', chichewa: 'Kusunga yankho la pure function mu cache (`Map`) kuti ikadzafunsidwanso ndi input yomweyo ibweze nthawi yomweyo.' }],
  syntaxNotes: 'Only memoize PURE functions (never cache time/DB/random functions in a naive memoize Map!).',
  syntaxNotesEn: 'Generators return lazy iterators cleanly terminated by `for...of` or finite `take(limit, gen)`.',
  codeExample: `// 1. Closure-backed Memoizer + 2. Lazy Generator Stream
function memoize(pureFn) {
  const cache = new Map();
  return (arg) => {
    if (cache.has(arg)) return cache.get(arg) + " (cached)";
    const res = pureFn(arg);
    cache.set(arg, res);
    return res;
  };
}
const fastSquare = memoize((n) => n * n);
console.log("First call :", fastSquare(12));
console.log("Second call:", fastSquare(12));

function* naturalsFrom(start) {
  let n = start;
  while (true) yield n++;
}
const gen = naturalsFrom(100);
console.log("Lazy pulls :", [gen.next().value, gen.next().value, gen.next().value]);`,
  lineByLine: [{ line: 'while (true) yield n++;', meaning: 'Infinite generator siyimanga crash chifukwa imapanga nambala imodzi yokha pamene `.next()` itanidwa.', meaningEn: 'Demonstrates safe infinite lazy evaluation yielding one element on demand.' }],
  expectedOutput: 'First call : 144\nSecond call: 144 (cached)\nLazy pulls : [100, 101, 102]',
  practicalDemo: { scenarioTitle: 'Lazy Take Helper for Log Pagination', scenarioTitleEn: 'Pulling Top N Matching Records Lazily', steps: ['Tengani matches ziwiri zoyamba popanda kufufuza list yonse.'], stepsEn: ['Short-circuit search immediately after collecting 2 matches.'], code: `function* filterLarge(arr, pred) { for (const x of arr) if (pred(x)) yield x; }\nconst g = filterLarge([10, 25000, 40, 60000, 90000], n => n > 20000);\nconsole.log("First 2 large MWK:", [g.next().value, g.next().value]);` },
  commonMistakes: ['Kupanga `memoize()` pa function yomwe imadalira `Date.now()` kapena API — imasunga yankho lakale mpaka kalekale!'],
  commonMistakesEn: ['Memoizing an impure function (`Date.now()`, `Math.random()`) so stale cached values return forever.'],
  troubleshooting: [{ symptom: 'Heap out-of-memory transforming 500k records with nested .map().map()', cause: 'Eager array methods allocated multiple giant intermediate arrays simultaneously.', fix: 'Stream records lazily via `function*` generators or chunked batching.' }],
  exercises: [{ prompt: 'Yesani `fastSquare(25)` kawiri mu code pamwambapa.', solution: `console.log(fastSquare(25), fastSquare(25));` }],
  quiz: [{ question: 'Chifukwa chiyani `memoize(fn)` iyenera kugwiritsidwa ntchito pa Pure Functions zokha?', options: ['Chifukwa pure functions zilibe Math', 'Chifukwa pure function imabweza yankho lofanana nthawi zonse pa input yomweyo popanda side effects', 'Chifukwa Map sagwira ntchito ndi numbers'], correctIndex: 1, explanation: 'Deterministic outputs guarantee cached values remain valid for identical inputs.' }],
  assessment: { title: 'Advanced FP Audit', prompt: 'Fotokozani chomwe Lazy Generator imasunga poyerekeza ndi `.map().filter()`.', passingCriteria: ['O(1) space per step + early short-circuiting without full intermediate arrays'] },
  furtherReading: ['MDN Iterators & Generators'],
  references: [{ label: 'MDN function* Generators', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function*', type: 'Technical Reference' }]
})

export const CS_CORE_EXPANDED_PATCHES = {
  'intro-computer-science': {
    extraModules: [
      {
        id: 'cs50-mod-foundations',
        tier: 'Beginner',
        title: 'Gawo 1: Maziko a Computer Science — Binary, Computational Thinking & Algorithms',
        titleEn: 'Module 1: CS Foundations — Binary Logic, Problem Solving & Algorithms',
        summary: 'How hardware interprets binary instructions & systematic algorithmic reasoning.',
        summaryEn: 'Computational thinking, binary representation, and structured step-by-step logic.',
        lessons: ['what-is-cs']
      },
      {
        id: 'cs50-mod-core',
        tier: 'Intermediate',
        title: 'Gawo 2: Compilers vs Interpreters, Bytecode & Stack/Heap RAM Allocation',
        titleEn: 'Module 2: Compilers, VMs & Memory — Binary Logic, Bytecode & Stack/Heap RAM',
        summary: 'Source code to machine opcodes, Python VM bytecode & call stack frames.',
        summaryEn: 'Compilation pipelines, JIT/VMs, and Stack vs Heap memory allocation.',
        lessons: [CS_INTRO_COMPILERS_MEMORY]
      },
      {
        id: 'cs50-mod-streams-processes',
        tier: 'Advanced',
        title: 'Gawo 3: Systems Literacy — Standard Streams (`stdin`/`stdout`/`stderr`) & Exit Codes',
        titleEn: 'Module 3: OS Interfaces — Standard I/O Streams, File Descriptors & Exit Codes',
        summary: 'Unix piping, separating data streams from diagnostics & CI failure contracts.',
        summaryEn: 'File descriptors 0/1/2, buffered streams, and deterministic process exit codes.',
        lessons: [CS_INTRO_BIT_ENCODING_FILES, CS_MEMORY_HEAP_STACK_GC]
      },
      {
        id: 'cs50-mod-scale',
        tier: 'Professional',
        title: 'Gawo 4: Abstraction Stack, UTF-8 Internals, Big-O & Amdahl’s Law',
        titleEn: 'Module 4: Systems Abstraction — UTF-8 Bytes, Asymptotic Big-O & Amdahl’s Law',
        summary: 'Variable-width UTF-8, O(log n) vs O(n) scaling benchmarks & parallel limits.',
        summaryEn: 'UTF-8 encoding layout, O(log n) scaling, and parallel speedup laws.',
        lessons: ['cs-abstraction-utf8-and-scaling']
      }
    ]
  },

  'computer-architecture': {
    extraModules: [
      {
        id: 'arch-mod-cycle',
        tier: 'Beginner',
        title: 'Gawo 1: CPU Fetch-Decode-Execute Cycle & Von Neumann Architecture',
        titleEn: 'Module 1: Machine Execution — Fetch-Decode-Execute Cycle & Bus Model',
        summary: 'Program counter, instruction fetch, ALU execution & stored-program memory.',
        summaryEn: 'How the CPU fetches instructions from RAM, decodes opcodes, and stores results.',
        lessons: ['cpu-fetch-execute']
      },
      {
        id: 'arch-mod-logic',
        tier: 'Intermediate',
        title: 'Gawo 2: Boolean Gates (`XOR`/`AND`), Half-Adder, ALU & Memory Latencies',
        titleEn: 'Module 2: Silicon Fundamentals — Logic Gates, ALU Adders & Latency Hierarchy',
        summary: 'How logic gates compute binary math + nanosecond scale of Register -> L1 -> RAM.',
        summaryEn: 'Boolean gates, Half/Full Adders, registers, and CPU-to-SSD latency.',
        lessons: [ARCH_GATES_ISA_PIPELINES]
      },
      {
        id: 'arch-mod-isa-multicore',
        tier: 'Advanced',
        title: 'Gawo 3: RISC vs CISC ISAs, MESI Cache Coherency & Multi-Core Lock Contention',
        titleEn: 'Module 3: Multi-Core Hardware — RISC vs CISC, MESI Coherency & Contention',
        summary: 'ARM64 vs x86-64 architectures, L1/L2 coherency & sharded lock-free counters.',
        summaryEn: 'RISC/CISC pipelines, MESI coherency protocols, and Amdahl scalability.',
        lessons: [ARCH_ISA_SIMD_MULTICORE]
      },
      {
        id: 'arch-mod-perf',
        tier: 'Professional',
        title: 'Gawo 4: CPU Cache Lines, Spatial Locality, Branch Prediction & False Sharing',
        titleEn: 'Module 4: Senior Architecture — 64B Cache Lines, Branch Prediction & SIMD',
        summary: 'Row-major vs strided cache hits, branch misprediction & multi-core cache contention.',
        summaryEn: 'Cache locality, branch prediction hazards, false sharing, and SIMD.',
        lessons: ['cache-locality-and-branch-prediction']
      }
    ]
  },

  'hardware-software': {
    extraModules: [
      {
        id: 'hwsw-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: Hardware Components, System Software & Application Layers',
        titleEn: 'Module 1: System Stack Basics — Physical Hardware, OS & Application Software',
        summary: 'Physical peripherals vs kernel orchestration vs user-facing software.',
        summaryEn: 'Understanding physical hardware, firmware, kernel drivers, and user apps.',
        lessons: ['hardware-vs-software']
      },
      {
        id: 'hwsw-mod-bridge',
        tier: 'Intermediate',
        title: 'Gawo 2: Hardware-Software Bridge — PCIe/USB Buses, Syscalls & Device Drivers',
        titleEn: 'Module 2: Hardware-Software Stack — Buses, Ring 0/3 Syscalls & Device Drivers',
        summary: 'System buses, User vs Kernel privilege rings & translating hardware I/O.',
        summaryEn: 'PCIe/USB buses, Ring 0/3 privilege gates, and kernel device drivers.',
        lessons: [HW_SW_BUSES_DRIVERS_VIRTUAL]
      },
      {
        id: 'hwsw-mod-abi-containers',
        tier: 'Advanced',
        title: 'Gawo 3: Syscall ABI, Linux Namespaces/Cgroups & WebAssembly Sandboxes',
        titleEn: 'Module 3: Isolation & Sandboxing — Syscall ABI, Namespaces, Cgroups & WASM',
        summary: 'How Docker containers & WASM isolate CPU, RAM & capabilities without full VMs.',
        summaryEn: 'Linux kernel container isolation, OOM Cgroup quotas, and WASM sandboxing.',
        lessons: [HW_SW_ABI_CONTAINERS_EMULATION]
      },
      {
        id: 'hwsw-mod-firmware',
        tier: 'Professional',
        title: 'Gawo 4: UEFI Boot Chain, Hardware Interrupts (IRQ) & Zero-Copy DMA',
        titleEn: 'Module 4: Firmware & I/O — UEFI Boot Chain, Interrupts (IRQ) & DMA Transfers',
        summary: 'Firmware POST -> UEFI -> Kernel boot + IRQ/DMA offloading CPU work.',
        summaryEn: 'UEFI Secure Boot, interrupt handling, and DMA zero-copy I/O.',
        lessons: ['uefi-boot-irq-and-dma']
      }
    ]
  },

  'binary-number-systems': {
    extraModules: [
      {
        id: 'bin-mod-basics',
        tier: 'Beginner',
        title: 'Gawo 1: Base-2 Binary, Hexadecimal (`0xFF`) & UTF-8 Text Encoding',
        titleEn: 'Module 1: Digital Representation Basics — Binary, Hex & UTF-8 Bytes',
        summary: 'Converting decimal <-> binary <-> hex nibbles and multi-byte text.',
        summaryEn: 'Bits, bytes, hexadecimal notation, and UTF-8 character mapping.',
        lessons: ['binary-hex-utf8']
      },
      {
        id: 'bin-mod-core',
        tier: 'Intermediate',
        title: 'Gawo 2: Two’s Complement Negative Integers, Overflow & Base64 Encoding',
        titleEn: 'Module 2: Signed Arithmetic — Two’s Complement, Overflow & Base64',
        summary: 'Signed negative binary representation, 32-bit overflow & Base64.',
        summaryEn: 'Two’s Complement negative math, integer overflow, and encoding vs crypto.',
        lessons: [BINARY_TWOS_COMPLEMENT_ENCODINGS]
      },
      {
        id: 'bin-mod-endian-checksum',
        tier: 'Advanced',
        title: 'Gawo 3: Endianness (Big vs Little), XOR Parity Recovery & Checksums',
        titleEn: 'Module 3: Low-Level Binary — Byte Endianness, XOR Parity & Frame Checksums',
        summary: 'Network Big-Endian vs CPU Little-Endian byte orders & error detection.',
        summaryEn: 'Multi-byte Endianness conversions, XOR parity math, and packet checksums.',
        lessons: [BINARY_CRC_CHECKSUMS_ENDIANNESS]
      },
      {
        id: 'bin-mod-float',
        tier: 'Professional',
        title: 'Gawo 4: IEEE-754 Floating-Point Precision (`0.1 + 0.2`) & Bitwise Flags',
        titleEn: 'Module 4: Precision Systems — IEEE-754 Floats, Currency Safety & Bitmasks',
        summary: 'Sign/exponent/mantissa representation, rounding hazards & integer permission bitmasks.',
        summaryEn: 'IEEE-754 float edge cases, integer currency safety, and compact bitflags.',
        lessons: ['ieee754-and-bitwise-masks']
      }
    ]
  },

  algorithms: {
    extraModules: [
      {
        id: 'algo-mod-complexity',
        tier: 'Beginner',
        title: 'Gawo 1: Big-O Notation, Linear vs Binary Search & Algorithmic Efficiency',
        titleEn: 'Module 1: Algorithmic Complexity — Big-O Scaling & Binary Search',
        summary: 'Measuring growth rates cleanly and halving search space in `O(log n)`.',
        summaryEn: 'Asymptotic Big-O growth classes and logarithmic Binary Search.',
        lessons: ['big-o-binary-search']
      },
      {
        id: 'algo-mod-paradigms',
        tier: 'Intermediate',
        title: 'Gawo 2: Greedy Algorithms & Graph Traversals (BFS / DFS)',
        titleEn: 'Module 2: Core Paradigms — Greedy Decisions & Graph BFS/DFS',
        summary: 'Greedy choice boundaries, visited-set BFS & shortest unweighted paths.',
        summaryEn: 'Greedy optimality checks and breadth-first vs depth-first graph traversals.',
        lessons: [ALGO_DIVIDE_GREEDY_GRAPHS, CS_ALGO_RECURSION_BACKTRACKING]
      },
      {
        id: 'algo-mod-sorting-divide',
        tier: 'Advanced',
        title: 'Gawo 3: Divide & Conquer — Merge Sort (`O(n log n)`), QuickSort & Stability',
        titleEn: 'Module 3: Divide & Conquer — Merge Sort, QuickSort & Timsort Stability',
        summary: 'Deterministic `O(n log n)` merging, multi-column sort stability & pivot hazards.',
        summaryEn: 'Recursive Merge Sort, QuickSort worst-case risks, and stable sorting guarantees.',
        lessons: [ALGO_MERGE_QUICKSORT_DIVIDE]
      },
      {
        id: 'algo-mod-dp',
        tier: 'Professional',
        title: 'Gawo 4: Weighted Shortest Paths (Dijkstra) & Dynamic Programming Memoization',
        titleEn: 'Module 4: Advanced Algorithms — Dijkstra Shortest Path & Dynamic Programming',
        summary: 'Priority-queue weighted routing and overlapping subproblem optimization.',
        summaryEn: 'Dijkstra weighted routing and bottom-up/memoized Dynamic Programming.',
        lessons: ['dijkstra-and-dynamic-programming']
      }
    ]
  },

  'data-structures': {
    extraModules: [
      {
        id: 'ds-mod-linear',
        tier: 'Beginner',
        title: 'Gawo 1: Linear Structures & Hashing — Stacks, Queues & Hash Maps',
        titleEn: 'Module 1: Foundational Structures — LIFO Stacks, FIFO Queues & Hash Tables',
        summary: 'Array-backed stacks/queues and `O(1)` average Hash Map key lookups.',
        summaryEn: 'Stacks, Queues, hash collision handling, and `O(1)` key-value maps.',
        lessons: ['stacks-queues-hashmaps']
      },
      {
        id: 'ds-mod-foundations',
        tier: 'Intermediate',
        title: 'Gawo 2: Pointer & Tree Structures — Linked Lists, Min-Heaps & BSTs',
        titleEn: 'Module 2: Hierarchical Structures — Linked Lists, Priority Heaps & BSTs',
        summary: 'Node pointer traversal, `O(log n)` heap priorities & sorted BST walks.',
        summaryEn: 'Singly/Doubly Linked Lists, Min-Heaps, and Binary Search Trees.',
        lessons: [DS_LINKED_HEAPS_TREES, CS_DS_DISJOINT_SET_SEGMENT]
      },
      {
        id: 'ds-mod-graphs-probabilistic',
        tier: 'Advanced',
        title: 'Gawo 3: Scale Structures — Sparse Adjacency Lists, Bloom Filters & Consistent Hashing',
        titleEn: 'Module 3: Scale Data Structures — Adjacency Lists, Bloom Filters & Sharding',
        summary: 'Memory-efficient graph representation & probabilistic O(1) miss filters.',
        summaryEn: 'Sparse graph lists, zero-false-negative Bloom Filters, and hash rings.',
        lessons: [DS_GRAPHS_BLOOM_CONSISTENT_HASH]
      },
      {
        id: 'ds-mod-advanced',
        tier: 'Professional',
        title: 'Gawo 4: Composite Structures — O(1) LRU Cache & Prefix Tries',
        titleEn: 'Module 4: Systems Structures — O(1) LRU Cache & Autocomplete Tries',
        summary: 'Combining Hash Maps + Doubly Linked Lists for O(1) cache eviction + prefix Tries.',
        summaryEn: 'Production O(1) LRU caches and fast prefix-matching Trie trees.',
        lessons: ['lru-cache-and-trie-structures']
      }
    ]
  },

  'computational-thinking': {
    extraModules: [
      {
        id: 'ct-mod-pillars',
        tier: 'Beginner',
        title: 'Gawo 1: Four Pillars — Decomposition, Pattern Recognition, Abstraction & Algorithms',
        titleEn: 'Module 1: Computational Foundations — The Four Pillars of Problem Solving',
        summary: 'Breaking large problems down cleanly before touching syntax.',
        summaryEn: 'Decomposition, pattern extraction, abstraction layers, and algorithmic steps.',
        lessons: ['four-pillars']
      },
      {
        id: 'ct-mod-core',
        tier: 'Intermediate',
        title: 'Gawo 2: Structured Pseudocode, Heuristics & Boundary Edge-Case Guards',
        titleEn: 'Module 2: Systematic Design — Pseudocode, Heuristics & Defensive Edge Cases',
        summary: 'Catching empty lists, zero divisions & off-by-one boundaries upfront.',
        summaryEn: 'Clear pseudocode blueprints and systematic boundary condition validation.',
        lessons: [CT_DECOMPOSITION_ABSTRACTIONS]
      },
      {
        id: 'ct-mod-modeling-tradeoffs',
        tier: 'Advanced',
        title: 'Gawo 3: Constraint Modeling, Space-Time Trade-Offs & Seeded Simulations',
        titleEn: 'Module 3: Applied Modeling — Scheduling Constraints & Space-Time Trade-Offs',
        summary: 'Greedy earliest-finish scheduling, prefix RAM tables & reproducible seeds.',
        summaryEn: 'Interval scheduling optimization, prefix precomputation, and determinism.',
        lessons: [CT_MODELING_HEURISTICS_TRADEOFFS]
      },
      {
        id: 'ct-mod-fsm',
        tier: 'Professional',
        title: 'Gawo 4: Finite State Machines (FSM), Invariants & Correctness Proofs',
        titleEn: 'Module 4: Modeling Systems — Finite State Machines & Loop Invariants',
        summary: 'Modeling deterministic order/checkout transitions without impossible boolean flags.',
        summaryEn: 'Finite State Machines eliminating invalid UI/payment states and loop invariants.',
        lessons: ['finite-state-machines-and-invariants']
      }
    ]
  },

  oop: {
    extraModules: [
      {
        id: 'oop-mod-pillars',
        tier: 'Beginner',
        title: 'Gawo 1: Four Pillars — Classes, Encapsulation, Inheritance & Polymorphism',
        titleEn: 'Module 1: OOP Foundations — State Encapsulation, Inheritance & Polymorphism',
        summary: 'Cohesive classes protecting invariants and polymorphic method dispatch.',
        summaryEn: 'Classes, constructor contracts, encapsulated methods, and polymorphism.',
        lessons: ['four-pillars-oop']
      },
      {
        id: 'oop-mod-design',
        tier: 'Intermediate',
        title: 'Gawo 2: Abstract Contracts, Strategy Pattern & Constructor Dependency Injection',
        titleEn: 'Module 2: Decoupled OOP — Strategy Pattern & Dependency Injection',
        summary: 'Swappable payment gateways and unit-testable constructor injection.',
        summaryEn: 'Interface strategies and injecting external dependencies cleanly.',
        lessons: [OOP_INHERITANCE_PATTERNS]
      },
      {
        id: 'oop-mod-patterns',
        tier: 'Advanced',
        title: 'Gawo 3: Production Patterns — Factory, Observer Event Bus & Vendor Adapters',
        titleEn: 'Module 3: Applied Design Patterns — Factory, Observer Bus & Adapters',
        summary: 'Decoupling side effects via Pub/Sub events and normalizing 3rd-party SDKs.',
        summaryEn: 'Domain Event Buses, vendor Adapters, and clean Repository abstractions.',
        lessons: [OOP_PATTERNS_OBSERVER_REPOSITORY]
      },
      {
        id: 'oop-mod-solid',
        tier: 'Professional',
        title: 'Gawo 4: SOLID Principles & Composition Over Inheritance',
        titleEn: 'Module 4: Senior OOP — SOLID Design & Favoring Composition Over Inheritance',
        summary: 'Single Responsibility, Open/Closed, Interface Segregation & avoiding fragile hierarchies.',
        summaryEn: 'Applying SOLID principles cleanly and choosing composition over deep inheritance.',
        lessons: ['solid-and-composition-patterns']
      }
    ]
  },

  'functional-programming': {
    extraModules: [
      {
        id: 'fp-mod-purity',
        tier: 'Beginner',
        title: 'Gawo 1: Pure Functions, Referential Transparency & Immutable Data',
        titleEn: 'Module 1: Functional Foundations — Pure Functions & Immutability',
        summary: 'Eliminating surprise side effects and mutating bugs via pure transforms.',
        summaryEn: 'Referential transparency, deterministic functions, and immutable updates.',
        lessons: ['pure-functions-immutability']
      },
      {
        id: 'fp-mod-core',
        tier: 'Intermediate',
        title: 'Gawo 2: Higher-Order Pipelines (`map`/`filter`/`reduce`) & `Result` Unions',
        titleEn: 'Module 2: Data Pipelines — Higher-Order `reduce` Chains & `Result<T,E>`',
        summary: 'Declarative collection pipelines & explicit algebraic error handling.',
        summaryEn: 'Immutable map/filter/reduce pipelines and typed `Result` objects.',
        lessons: [FP_MAP_REDUCE_OPTION_RESULT]
      },
      {
        id: 'fp-mod-closures-lazy',
        tier: 'Advanced',
        title: 'Gawo 3: Lexical Closures, Pure Memoization & Lazy `function*` Generators',
        titleEn: 'Module 3: Advanced FP Mechanics — Closures, Memoization & Lazy Streams',
        summary: 'Caching deterministic outputs via closures and constant-RAM lazy iterators.',
        summaryEn: 'Closure-backed memoization and O(1)-memory lazy generator streams.',
        lessons: [FP_MEMOIZATION_TRANSDUCERS_LAZY]
      },
      {
        id: 'fp-mod-compose',
        tier: 'Professional',
        title: 'Gawo 4: Function Composition, Currying & Railway Error Pipelines',
        titleEn: 'Module 4: Composable FP — Currying, Pipe Chains & Railway-Oriented Safety',
        summary: 'Building modular composable workflows without hidden mutations.',
        summaryEn: 'Currying, point-free composition, and railway-oriented Result chaining.',
        lessons: ['fp-pipelines-currying-and-result']
      }
    ]
  }
}
