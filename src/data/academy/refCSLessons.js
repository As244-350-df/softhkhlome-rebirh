import { createLesson } from './curriculumSchema.js'

const L = createLesson

// ==================== CS CORE & SYSTEMS REFERRED EXPANSIONS (CS50, Linux Docs, MDN, OWASP, Git) ====================
export const CS_MEMORY_HEAP_STACK_GC = L({
  slug: 'cs-stack-heap-memory-garbage-collection',
  title: 'CS50 Memory Model: Call Stack Frames, Heap Allocation & Garbage Collection',
  titleEn: 'CS50 Memory Model: Call Stack Frames, Heap Allocation & Garbage Collection',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'python',
  introduction:
    'Kodi variables zomwe mukulenga mu Python, Java, kapena C zimasungidwa kuti mu RAM? Phunzirani kusiyana kwa **Call Stack** (fast LIFO local function frames zomwe zimafufutidwa function ikabwerera) ndi **Heap** (dynamic long-lived objects/arrays), komanso **Stack Overflow** vs **Memory Leaks** ndi **Garbage Collection**.',
  introEn:
    'Inspect what happens in RAM every time your code invokes functions or instantiates objects: fast LIFO Call Stack frames vs dynamically sized Heap allocations, how infinite recursion triggers Stack Overflow, and how Reference Counting + Cycle Tracing free Heap memory.',
  objectives: [
    'Kusiyanitsa Call Stack variables ndi Heap objects.',
    'Kupeza momwe recursive loop yopanda base case imadzaza Call Stack.'
  ],
  objectivesEn: [
    'Distinguish fixed-lifetime Stack frames from dynamically managed Heap objects.',
    'Explain Reference Counting vs Mark-and-Sweep Garbage Collection for cyclic graphs.'
  ],
  prerequisites: ['Intro to Computer Science'],
  explanationSections: [
    {
      heading: 'Stack Frames vs Dynamic Heap Objects',
      headingEn: 'How Stack & Heap Cooperate Inside Every Running Program',
      body: 'Function ikayitanidwa, CPU imakankhira **Stack Frame** pamwamba pa Stack yokhala ndi local variables zake. Ikabwerera (`return`), frame imachotsedwa nthawi yomweyo (O(1)!). Koma ma objects akuluakulu (lists, dicts, user profiles) amakhala mu **Heap**, ndipo pointer/reference yokha imakhala pa Stack. Ngati cycle ikapangidwa (`a.ref = b; b.ref = a`), **Mark-and-Sweep GC** imazindikira ma unreachable islands ndi kuyeretsa RAM!',
      bodyEn:
        'Each function call pushes a lightweight Stack Frame containing parameters and local references; returning pops that frame in O(1). Longer-lived or resizable structures live on the Heap, managed either manually (`free` in C) or automatically via Reference Counting + Mark-and-Sweep Garbage Collection.'
    }
  ],
  terminology: [
    { term: 'Call Stack', english: 'LIFO Execution Stack', chichewa: 'Malo othamanga mu RAM omwe amasunga ma function calls ndi local variables motsatira LIFO.' }
  ],
  syntaxNotes: 'Stack: fast, bounded (~1-8MB), auto-popped on return | Heap: large, flexible, GC-managed.',
  syntaxNotesEn: 'Always supply a reachable termination base case in recursion to prevent Call Stack overflow.',
  codeExample: `def simulate_stack(depth, max_frames=5):
    if depth > max_frames:
        return "ERROR: StackOverflow (call stack limit reached!)"
    if depth == 0:
        return "BASE CASE HIT -> Unwinding stack frames safely"
    print("Pushed stack frame depth =", depth)
    res = simulate_stack(depth - 1, max_frames)
    print("Popped stack frame depth =", depth)
    return res

print(simulate_stack(3))`,
  lineByLine: [
    { line: 'if depth == 0: return ...', meaning: 'Base case imayimitsa push ndi kuyamba pop ya frames mosalephera.', meaningEn: 'Terminates recursion cleanly so call stack frames unwind without crashing.' }
  ],
  expectedOutput: 'Pushed 3 -> 2 -> 1 -> Base Case -> Popped 1 -> 2 -> 3',
  practicalDemo: {
    scenarioTitle: 'Mark-and-Sweep Reachability Trace',
    scenarioTitleEn: 'Identifying Unreachable Cyclic Garbage',
    steps: ['Onani node C/D zomwe sizikulumikizana ndi `root` ngakhale zikulozerana.'],
    stepsEn: ['Trace roots to distinguish live Heap nodes from isolated unreachable cycles.'],
    code: `heap = {"Root": ["A"], "A": ["B"], "B": [], "Cycle1": ["Cycle2"], "Cycle2": ["Cycle1"]}
live = set(["Root"])
queue = ["Root"]
while queue:
    cur = queue.pop(0)
    for nxt in heap[cur]:
        if nxt not in live:
            live.add(nxt)
            queue.append(nxt)
print("Live Heap:", sorted(live), "| Freed Garbage:", sorted(set(heap.keys()) - live))`
  },
  commonMistakes: ['Kuyiwala base case mu recursion kapena kusunga global caches popanda eviction — zimabweretsa Stack Overflow kapena Out-Of-Memory!'],
  commonMistakesEn: ['Writing unbounded recursion (Stack Overflow) or appending to global arrays forever (Heap OOM leak).'],
  troubleshooting: [
    { symptom: 'Python raises `RecursionError: maximum recursion depth exceeded`', cause: 'Missing or unreachable termination condition in recursive function.', fix: 'Verify input shrinks strictly toward a guaranteed base case or rewrite as a `while` loop.' }
  ],
  exercises: [
    { prompt: 'Yesani `simulate_stack(7, 5)` kuona StackOverflow guard.', solution: `print(simulate_stack(7, 5))` }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani Reference Counting yokha siingathe kuyeretsa objects ziwiri zomwe zikulozerana (`A -> B` ndi `B -> A`) zikamasiyidwa?',
      options: ['Chifukwa HTML ilibe RAM', 'Chifukwa refcount ya iliyonse imakhala 1 (>= 1) ngakhale palibe pointer kuchoka ku Root, motero Cycle Detector / Mark-and-Sweep iyenera kuchita trace', 'Stack imasunga CSS'],
      correctIndex: 1,
      explanation: 'Reference cycles maintain non-zero counts even when unreachable from program roots; tracing GC reclaims them.'
    }
  ],
  assessment: { title: 'Memory Architecture Audit', prompt: 'Fotokozani kusiyana kwa Stack ndi Heap.', passingCriteria: ['LIFO scoped call frames vs dynamic persistent allocations'] },
  furtherReading: ['Harvard CS50 Week 4: Memory'],
  references: [{ label: 'CS50 Memory & Pointers', url: 'https://cs50.harvard.edu/x/', type: 'Educational Reference' }]
})

export const CS_ALGO_RECURSION_BACKTRACKING = L({
  slug: 'algo-backtracking-subsets-decision-trees',
  title: 'Backtracking Search: Decision Trees, Pruning & Combinatorial Generation',
  titleEn: 'Backtracking Search: Decision Trees, Pruning & Combinatorial Generation',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'python',
  introduction:
    'Kodi Sudoku solvers, timetable generators a ku sukulu, ndi password/route finders amagwira ntchito bwanji? Amagwiritsa ntchito **Backtracking** ("Choose -> Explore -> Unchoose") ndikudula nthambi zolakwika msanga (**Pruning**) kuti asataye nthawi!',
  introEn:
    'Solve constraint satisfaction and combinatorial search challenges cleanly using the Backtracking template (**Choose -> Explore -> Unchoose**), paired with early branch pruning to cut exponential decision trees dramatically.',
  objectives: [
    'Kulemba Backtracking template (`append` -> recurse -> `pop`) yoyera.',
    'Kugwiritsa ntchito early pruning kuti nthambi zoposa target zikane msanga.'
  ],
  objectivesEn: [
    'Implement the standard Choose-Explore-Unchoose Backtracking loop safely.',
    'Prune impossible subtrees early before exploring invalid combinations.'
  ],
  prerequisites: ['Big-O & Recursion Basics'],
  explanationSections: [
    {
      heading: 'The Universal Choose -> Explore -> Unchoose Pattern',
      headingEn: 'How Backtracking Explores & Prunes State Trees',
      body: 'Backtracking ndi DFS pa decision tree: pa sitepe iliyonse mumasankha chinthu (`path.append(x)`), mumafufuza kutsogolo (`dfs(i + 1)`), kenako mumabwerera (`path.pop()`) kuti muyese njira ina! Ngati sum yadutsa budget kale, mumabwerera nthawi yomweyo (Pruning)!',
      bodyEn:
        'At each step, tentatively choose an option (`path.append`), recursively explore deeper choices, and undo the choice (`path.pop`) before trying alternatives. Whenever running sums exceed constraints, prune immediately rather than recursing further.'
    }
  ],
  terminology: [
    { term: 'Pruning', english: 'Early Branch Cut', chichewa: 'Kuletsa kufufuza nthambi ya decision tree ngati tazindikira kale kuti siingapereke yankho.' }
  ],
  syntaxNotes: 'path.append(item); backtrack(i + 1); path.pop()',
  syntaxNotesEn: 'Always copy `list(path)` (`path[:]`) when saving a valid solution, otherwise future `.pop()` mutates saved results!',
  codeExample: `def find_bundles(prices, budget):
    solutions = []
    def backtrack(start, path, total):
        if total == budget:
            solutions.append(list(path))
            return
        if total > budget:
            return # PRUNE invalid branch early!
        for i in range(start, len(prices)):
            path.append(prices[i])
            backtrack(i + 1, path, total + prices[i])
            path.pop() # UNCHOOSE step
    backtrack(0, [], 0)
    return solutions

item_prices = [1500, 2500, 3000, 4000]
print("Exact MWK 5500 bundles:", find_bundles(item_prices, 5500))`,
  lineByLine: [
    { line: 'if total > budget: return', meaning: 'Pruning imadula njira zolakwika popanda kupitiriza loop.', meaningEn: 'Branch-and-bound pruning avoids futile deeper recursion.' }
  ],
  expectedOutput: 'Exact MWK 5500 bundles: [[1500, 4000], [2500, 3000]]',
  practicalDemo: {
    scenarioTitle: 'All Subsets Generator',
    scenarioTitleEn: 'Generating Power Set Cleanly',
    steps: ['Onani ma subsets onse a zinthu zitatu pogwiritsa ntchito Backtracking.'],
    stepsEn: ['Trace every subset generated cleanly with `list(path)` snapshots.'],
    code: `res = []
def subs(nums, idx, cur):
    res.append(list(cur))
    for i in range(idx, len(nums)):
        cur.append(nums[i])
        subs(nums, i + 1, cur)
        cur.pop()
subs(["A", "B", "C"], 0, [])
print("Subsets:", res)`
  },
  commonMistakes: ['Kulemba `solutions.append(path)` m’malo mwa `solutions.append(list(path))` — zotsatira zonse zimasanduka empty arrays `[]`!'],
  commonMistakesEn: ['Appending the mutable `path` reference directly instead of cloning `list(path)` / `[...path]`, ending up with empty lists.'],
  troubleshooting: [
    { symptom: 'All recorded backtracking results print as `[]` at the end', cause: 'Stored reference to `path`, which gets `.pop()`ped empty as recursion unwinds.', fix: 'Clone snapshot with `list(path)` (Python) or `[...path]` (JS).' }
  ],
  exercises: [
    { prompt: 'Pezani bundles za `budget = 4000` kuchokera ku `[1500, 2500, 3000, 4000]`.', solution: `print(find_bundles([1500, 2500, 3000, 4000], 4000))` }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani tikugwiritsa ntchito `solutions.append(list(path))` m’malo mwa `solutions.append(path)` mu Python backtracking?',
      options: ['`list(path)` imatenga copy ya zinthu zamakono kuti `.pop()` ikachitika pambuyo pake isafufute yankho losungidwa', 'Imathandiza CSS', 'Python imakana integers'],
      correctIndex: 0,
      explanation: 'Lists are passed by object reference; cloning freezes the matching combination before backtracking pops it.'
    }
  ],
  assessment: { title: 'Backtracking Check', prompt: 'Fotokozani masitepe atatu a Backtracking.', passingCriteria: ['Choose -> Explore -> Unchoose (+ early pruning)'] },
  furtherReading: ['CS50 & Algorithm Design Manual'],
  references: [{ label: 'CS50 Algorithms Reference', url: 'https://cs50.harvard.edu/x/', type: 'Educational Reference' }]
})

export const CS_DS_DISJOINT_SET_SEGMENT = L({
  slug: 'ds-prefix-sums-range-queries-disjoint-sets',
  title: 'High-Speed Query Structures: O(1) Prefix Sums & Sparse Matrix Representations',
  titleEn: 'High-Speed Query Structures: O(1) Prefix Sums & Sparse Matrix Representations',
  level: 'Intermediate',
  duration: '24 min',
  sandboxType: 'javascript',
  introduction:
    'Ngati mukufuna kuwerengera malonda onse kuyambira tsiku la 14 mpaka tsiku la 280 kawirikawiri pa tsamba la analytics, `for` loop imatenga `O(n)` nthawi iliyonse! Phunzirani **Prefix Sum Arrays** zomwe zimasintha range sum kukhala **O(1)** (`pref[r + 1] - pref[l]`), ndi **Difference Arrays** za O(1) bulk updates.',
  introEn:
    'Answer thousands of arbitrary `[left, right]` range-sum queries instantaneously in `O(1)` time by precomputing a Prefix Sum array once in `O(n)`, and combine it cleanly with Set/Map sparse indexing.',
  objectives: [
    'Kumanga Prefix Sum array `pref` mu `O(n)` single pass.',
    'Kupeza sum ya range iliyonse `[l, r]` mu `O(1)` (`pref[r + 1] - pref[l]`).'
  ],
  objectivesEn: [
    'Precompute cumulative Prefix Sum arrays in one `O(n)` pass.',
    'Query arbitrary subarray sums in constant `O(1)` time.'
  ],
  prerequisites: ['Arrays, Stacks & Hash Maps'],
  explanationSections: [
    {
      heading: 'Trading `O(n)` Precompute for `O(1)` Range Answers',
      headingEn: 'Prefix Sum Identity (`pref[r + 1] - pref[l]`)',
      body: 'Pogwiritsa ntchito `pref` ya kukula `n + 1` yokhala ndi `pref[0] = 0`, sum ya zinthu kuyambira index `l` mpaka `r` ndi **`pref[r + 1] - pref[l]`**! M’malo moyendetsa loop ya masiku 365 pa mafunso 10,000 (3.6 million ops), zimatenga ma subtraction 10,000 okha!',
      bodyEn:
        'A 1-indexed prefix array (`pref[0] = 0`, `pref[i + 1] = pref[i] + nums[i]`) collapses every subsequent `[l..r]` range total into a single `O(1)` subtraction: `pref[r + 1] - pref[l]`.'
    }
  ],
  terminology: [
    { term: 'Prefix Sum', english: 'Cumulative Sum Array', chichewa: 'Array yosunga totals kuyambira poyamba mpaka index iliyonse kuti range sums zikhale O(1).' }
  ],
  syntaxNotes: 'const rangeSum = (l, r) => pref[r + 1] - pref[l];',
  syntaxNotesEn: 'Use `pref[0] = 0` sentinel so `l = 0` needs zero conditional branching.',
  codeExample: `const dailySalesMwk = [12000, 18000, 9500, 24000, 15000, 31000];
const pref = [0];
for (const val of dailySalesMwk) pref.push(pref[pref.length - 1] + val);

const sumRange = (l, r) => pref[r + 1] - pref[l];
console.log("Days 0..2 Total:", sumRange(0, 2));
console.log("Days 2..4 Total:", sumRange(2, 4));
console.log("Full Week Total:", sumRange(0, 5));`,
  lineByLine: [
    { line: 'const sumRange = (l, r) => pref[r + 1] - pref[l]', meaning: 'O(1) constant-time subtraction popanda `for` loop!', meaningEn: 'Answers any inclusive subarray sum in constant time.' }
  ],
  expectedOutput: 'Days 0..2 Total: 39500 | Days 2..4 Total: 48500 | Full Week Total: 109500',
  practicalDemo: {
    scenarioTitle: 'O(1) Subarray Average',
    scenarioTitleEn: 'Range Average Calculation',
    steps: ['Gawani `sumRange(l, r)` ndi `(r - l + 1)` kupeza avareji.'],
    stepsEn: ['Compute constant-time rolling averages over any span.'],
    code: `console.log("Avg Days 1..4:", Math.round(sumRange(1, 4) / (4 - 1 + 1)));`
  },
  commonMistakes: ['Kuyiwala `0` yoyambirira mu `pref` ndikupanga off-by-one error pa `l = 0` (`pref[-1]` -> `undefined`!).'],
  commonMistakesEn: ['Omitting the leading `pref[0] = 0` sentinel, causing off-by-one `undefined` errors whenever `left === 0`.'],
  troubleshooting: [
    { symptom: 'Range sum returns `NaN` when querying from index `0`', cause: 'Tried accessing `pref[0 - 1]` without sentinel padding.', fix: 'Initialize `const pref = [0]` with length `n + 1` and query `pref[r + 1] - pref[l]`.' }
  ],
  exercises: [
    { prompt: 'Pezani `sumRange(3, 5)`.', solution: `console.log(sumRange(3, 5));` }
  ],
  quiz: [
    {
      question: 'Ngati Prefix Sum array `pref` yapangidwa kale, kodi kupeza sum kuchokera pa index `L` mpaka `R` kumatenga nthawi yotani?',
      options: ['O(n^2)', 'O(1) constant time', 'O(n log n)'],
      correctIndex: 1,
      explanation: 'Precomputed prefix sums turn arbitrary static range-sum queries into one `O(1)` subtraction.'
    }
  ],
  assessment: { title: 'Range Structures Audit', prompt: 'Fotokozani nthawi yomwe Prefix Sum simayenera kugwiritsidwa ntchito.', passingCriteria: ['When underlying elements mutate frequently (use Fenwick/Segment Tree instead)'] },
  furtherReading: ['CP-Algorithms Prefix Sums'],
  references: [{ label: 'freeCodeCamp Algorithms Curriculum', url: 'https://www.freecodecamp.org/learn/', type: 'Educational Reference' }]
})

export const CS_LINUX_PROCESSES_SIGNALS_SOCKETS = L({
  slug: 'os-linux-signals-sigterm-systemd-limits',
  title: 'Linux OS Operations: POSIX Signals (`SIGTERM` vs `SIGKILL`), Zombies & `systemd` Services',
  titleEn: 'Linux OS Operations: POSIX Signals (`SIGTERM` vs `SIGKILL`), Zombies & `systemd` Services',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction:
    'Pamene mukuyimitsa server mu Linux, chifukwa chiyani `kill -9` (`SIGKILL`) iyenera kukhala njira yomaliza? Phunzirani momwe POSIX signals (**`SIGTERM`**, **`SIGINT`**, **`SIGKILL`**, **`SIGHUP`**) zimagwirira ntchito, zomwe zimayambitsa **Zombie Processes (`Z` state)**, komanso mmene **`systemd`** imayang’anira services zikagwa.',
  introEn:
    'Operate Linux backend processes cleanly in production: contrast catchable `SIGTERM` graceful shutdowns against uncatchable `SIGKILL` (`kill -9`), understand Zombie process reaping, and configure `systemd` auto-restarts and file-descriptor `ulimit` caps.',
  objectives: [
    'Kusiyanitsa `SIGTERM` (15 — graceful drain) ndi `SIGKILL` (9 — instant kernel kill).',
    'Kuzindikira zomwe zimayambitsa `<defunct>` Zombie processes ndi momwe parent process imazichotsera.'
  ],
  objectivesEn: [
    'Use `SIGTERM` before `SIGKILL` so active DB transactions and HTTP requests finish cleanly.',
    'Explain process states (`R`, `S`, `D`, `Z`) and `systemd` service resilience.'
  ],
  prerequisites: ['Operating Systems & Linux Fundamentals'],
  explanationSections: [
    {
      heading: 'Graceful `SIGTERM` vs Brutal `SIGKILL` (`kill -9`)',
      headingEn: 'POSIX Signal Lifecycle & `systemd` Restart Policies',
      body: '`kill <pid>` imatumiza **`SIGTERM` (15)** — app yanu imatha kuigwira, kuletsa HTTP requests zatsopano, kumaliza zomwe zili m’manja, ndi kutseka database pool! Koma `kill -9` (**`SIGKILL`**) imadumpha code yanu ndi kupha process nthawi yomweyo mu kernel — ikhoza kusiya temporary locks kapena half-written state!',
      bodyEn:
        'Processes can trap `SIGTERM` (15) to drain inflight requests and flush buffers before exiting cleanly. `SIGKILL` (9) cannot be caught or ignored; the kernel destroys the process immediately, leaving child sockets or uncommitted external work mid-flight.'
    }
  ],
  terminology: [
    { term: 'SIGTERM (15)', english: 'Graceful Termination Signal', chichewa: 'Signal yopempha pulogalamu kuti ithetse ntchito zapamanja mwabwino isanatuluke.' }
  ],
  syntaxNotes: 'kill -TERM <pid> (wait 10s) -> kill -KILL <pid> only if frozen | journalctl -u myapp -f',
  syntaxNotesEn: 'Always check `LimitNOFILE=65536` in `systemd` unit files for high-concurrency Node/DB servers.',
  codeExample: `function handlePosixSignal(sig, inflightRequests) {
  if (sig === "SIGTERM") {
    return { action: "GRACEFUL_DRAIN", drained: inflightRequests, droppedRequests: 0, exitCode: 0 };
  }
  if (sig === "SIGKILL") {
    return { action: "KERNEL_INSTANT_KILL", drained: 0, droppedRequests: inflightRequests, exitCode: 137 };
  }
  return { action: "IGNORED" };
}

console.log("Graceful :", handlePosixSignal("SIGTERM", 14));
console.log("kill -9  :", handlePosixSignal("SIGKILL", 14));`,
  lineByLine: [
    { line: 'if (sig === "SIGTERM")', meaning: 'Ma requests 14 omwe analipo akumalizidwa popanda kuwononga user.', meaningEn: 'Completes inflight requests cleanly before closing.' }
  ],
  expectedOutput: 'Graceful : droppedRequests 0 | kill -9 : droppedRequests 14, exitCode 137',
  practicalDemo: {
    scenarioTitle: 'Linux Exit Code Decoder',
    scenarioTitleEn: 'Interpreting Standard Container/OS Exit Statuses',
    steps: ['Dziwani tanthauzo la Exit Code 0, 1, 130, 137, ndi 143.'],
    stepsEn: ['Decode common POSIX signal exit statuses (`128 + signalNumber`).'],
    code: `const decodeExit = (c) => c === 0 ? "Clean Exit" : c === 137 ? "SIGKILL / OOM (128+9)" : c === 143 ? "SIGTERM (128+15)" : "Error " + c;\nconsole.log(decodeExit(0), "|", decodeExit(137), "|", decodeExit(143));`
  },
  commonMistakes: ['Kuyendetsa `killall -9 node` monga njira yoyamba yoyeretsera server m’malo mwa `systemctl restart` kapena `SIGTERM`!'],
  commonMistakesEn: ['Defaulting to `kill -9` on healthy backend servers, aborting live transactions and dropping active user connections.'],
  troubleshooting: [
    { symptom: 'Server throws `EMFILE: too many open files` under load', cause: 'Default Linux `ulimit -n` (1024 file descriptors) exhausted by sockets and files.', fix: 'Raise `LimitNOFILE=65535` in systemd service unit or `/etc/security/limits.conf`.' }
  ],
  exercises: [
    { prompt: 'Yesani `decodeExit(130)` (Ctrl+C = `128 + SIGINT(2)`).', solution: `console.log("Ctrl+C Exit:", 128 + 2);` }
  ],
  quiz: [
    {
      question: 'Ngati Linux container ikuwonetsa **Exit Code 137**, zachitika chiyani?',
      options: ['Pulogalamu inamaliza bwino', 'Inalandira `SIGKILL` (`128 + 9`), nthawi zambiri chifukwa cha Out-Of-Memory (OOM) killer', 'CSS inalephera'],
      correctIndex: 1,
      explanation: 'POSIX encodes signal deaths as `128 + signal`, and `9` is `SIGKILL` (often triggered by the cgroup OOM killer).'
    }
  ],
  assessment: { title: 'Linux Process Audit', prompt: 'Fotokozani kusiyana kwa `SIGTERM` ndi `SIGKILL`.', passingCriteria: ['SIGTERM can be caught for graceful drain; SIGKILL terminates immediately in kernel'] },
  furtherReading: ['Linux man-pages: signal(7) & systemd.service(5)'],
  references: [{ label: 'Linux signal(7) Manual Page', url: 'https://man7.org/linux/man-pages/man7/signal.7.html', type: 'Technical Reference' }]
})

export const CS_NET_DNS_BGP_NAT_TRAVERSAL = L({
  slug: 'networks-dns-records-ttl-mtu-diagnostics',
  title: 'Applied Networking: DNS Record Types (A/AAAA/CNAME/MX/TXT), TTL Propagation & MTU Fragmentation',
  titleEn: 'Applied Networking: DNS Record Types (A/AAAA/CNAME/MX/TXT), TTL Propagation & MTU Fragmentation',
  level: 'Intermediate',
  duration: '24 min',
  sandboxType: 'javascript',
  introduction:
    'Kodi mwasintha DNS ya domain yanu koma anthu ena akuonabe IP yakale? Izo zimachitika chifukwa cha **DNS `TTL` (Time To Live)** caching! Phunzirani record types zonse (`A`, `AAAA`, `CNAME`, `MX`, `TXT` SPF/DKIM), chifukwa chake simuyenera kuika `CNAME` pa apex domain (`@`), ndi **MTU 1500 bytes**.',
  introEn:
    'Master real-world DNS configuration and packet framing: inspect `A`, `AAAA` (IPv6), `CNAME`, `MX`, and `TXT` (SPF/verification) records, plan zero-downtime migrations by lowering `TTL` beforehand, and diagnose Path MTU fragmentation issues.',
  objectives: [
    'Kuyika DNS records zolondola za domain yamapeto (`@`) ndi subdomains (`www`).',
    'Kuwerengera nthawi yomwe DNS change imatenga kuchokera ku old `TTL`.'
  ],
  objectivesEn: [
    'Select exact DNS record types (`A`/`AAAA` vs `CNAME` vs `MX` vs `TXT`) without RFC apex violations.',
    'Plan zero-downtime IP cutovers by lowering DNS `TTL` ahead of maintenance windows.'
  ],
  prerequisites: ['Computer Networks & TCP/IP'],
  explanationSections: [
    {
      heading: 'Why DNS Propagation Depends on Old TTL (Not Magic)',
      headingEn: 'DNS Record Roles & Safe TTL Lowering Before Cutovers',
      body: 'Ngati record ya `api.example.mw` inali ndi `TTL = 86400` (maola 24), ma resolvers padziko lonse azisunga IP yakale kwa maola 24 ngakhale mwasintha dashboard! Kuti musinthe server popanda downtime, tsitsani `TTL` kukhala `60` seconds **tsiku limodzi musanasinthe IP**, kenako sinthani IP ndipo ikwera msanga!',
      bodyEn:
        'Resolvers cache records strictly for their remaining `TTL` seconds. Lowering `TTL` from `86400` (24h) down to `60` seconds a day BEFORE migrating servers ensures global caches expire quickly at cutover time.'
    }
  ],
  terminology: [
    { term: 'MTU (1500B)', english: 'Maximum Transmission Unit', chichewa: 'Kukula kwakukulu kwa Ethernet packet frame (1500 bytes) isanagawidwe kapena kugwetsedwa.' }
  ],
  syntaxNotes: '@ (Root Apex) -> A / AAAA / ALIAS | www / api -> CNAME | Mail -> MX + TXT (SPF)',
  syntaxNotesEn: 'Avoid raw `CNAME` at zone apex (`example.mw`), which breaks `NS` and `MX` records on the root domain.',
  codeExample: `const dnsZone = [
  { host: "@", type: "A", ttl: 300, value: "197.234.10.25" },
  { host: "@", type: "AAAA", ttl: 300, value: "2001:db8::10" },
  { host: "www", type: "CNAME", ttl: 300, value: "softkhlome.vercel.app." },
  { host: "@", type: "MX", ttl: 3600, value: "10 mail.softkhlome.mw." },
  { host: "@", type: "TXT", ttl: 3600, value: "v=spf1 include:_spf.google.com ~all" }
];
dnsZone.forEach(r => console.log(r.type.padEnd(5), r.host.padEnd(4), "TTL=" + r.ttl, "->", r.value));`,
  lineByLine: [
    { line: 'type: "AAAA"', meaning: 'Imaloza ku 128-bit IPv6 address (yofunika pa mafoni amakono).', meaningEn: 'Maps domain cleanly to 128-bit IPv6 endpoints.' }
  ],
  expectedOutput: 'Formatted DNS zone table displaying A, AAAA, CNAME, MX, and SPF TXT records.',
  practicalDemo: {
    scenarioTitle: 'MTU Payload Overhead Check',
    scenarioTitleEn: 'Calculating Maximum TCP Payload Inside 1500B Ethernet Frame',
    steps: ['Chotsani IPv4 (20B) + TCP (20B) kuchoka pa 1500B kuti muone MSS (1460B).'],
    stepsEn: ['Verify standard 1460-byte TCP Maximum Segment Size cleanly.'],
    code: `console.log("Ethernet MTU: 1500 | IPv4(20) + TCP(20) -> Max MSS:", 1500 - 20 - 20, "bytes");`
  },
  commonMistakes: ['Kuyika `CNAME` pa root domain `@` pamodzi ndi `MX` — zimaphwanya email delivery yanu!'],
  commonMistakesEn: ['Creating a root-apex `CNAME` on `@` alongside `MX`/`TXT` records, which breaks email routing on standard DNS resolvers.'],
  troubleshooting: [
    { symptom: 'Old server still receives half the traffic 4 hours after DNS IP change', cause: 'Previous `TTL` was set to 86400 (24 hours) at cutover time.', fix: 'Lower `TTL` to `60`–`300` seconds well ahead of future infrastructure changes.' }
  ],
  exercises: [
    { prompt: 'Onani MSS ya VPN tunnel yomwe ili ndi MTU `1420`.', solution: `console.log("VPN MSS:", 1420 - 40);` }
  ],
  quiz: [
    {
      question: 'Ndi DNS record iti yomwe imasunga IPv6 address (128-bit)?',
      options: ['A', 'AAAA', 'MX'],
      correctIndex: 1,
      explanation: '`A` stores 32-bit IPv4 addresses while `AAAA` (4x32=128 bits) stores IPv6 addresses.'
    }
  ],
  assessment: { title: 'DNS Migration Audit', prompt: 'Fotokozani chifukwa chomwe timatsitsa `TTL` tsiku limodzi tisanasinthe IP.', passingCriteria: ['Allows existing 24h caches to expire cleanly so new IP takes effect in ~60 seconds'] },
  furtherReading: ['MDN DNS & Internet Mechanics'],
  references: [{ label: 'MDN What is a Domain Name / DNS?', url: 'https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/What_is_a_domain_name', type: 'Technical Reference' }]
})

export const CS_WEB_HTTP3_WEBSOCKETS_SECURITY = L({
  slug: 'webtech-cookies-hsts-content-security-headers',
  title: 'Browser Security Headers & Transport: HSTS, `SameSite` Cookies & Content Negotiation',
  titleEn: 'Browser Security Headers & Transport: HSTS, `SameSite` Cookies & Content Negotiation',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction:
    'Webusayiti yanu ikalumikiza HTTPS, kodi ikadali pangozi ya downgrade attack pa cafe Wi-Fi? Inde, ngati mulibe **HSTS (`Strict-Transport-Security`)**! Phunzirani ma response headers omwe mabungwe onse akulu amayika: **`Strict-Transport-Security`**, **`X-Content-Type-Options: nosniff`**, ndi **`Referrer-Policy`**.',
  introEn:
    'Lock down HTTP transport and browser behavior beyond basic SSL certificates: eliminate HTTP-to-HTTPS MITM hijacking using HSTS (`Strict-Transport-Security`), block MIME-sniffing XSS with `nosniff`, and scope cookie transmission via `SameSite`.',
  objectives: [
    'Kumvetsa ntchito ya `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, ndi `Referrer-Policy`.',
    'Kusankha `SameSite=Lax` vs `SameSite=None; Secure` pa cross-site authentication.'
  ],
  objectivesEn: [
    'Configure essential browser security headers (`HSTS`, `nosniff`, `Referrer-Policy`).',
    'Audit `Set-Cookie` attributes safely against CSRF and insecure HTTP downgrade.'
  ],
  prerequisites: ['HTTP, CORS & Edge Caching'],
  explanationSections: [
    {
      heading: 'Why HTTPS Alone Needs HSTS (`Strict-Transport-Security`)',
      headingEn: 'Essential Defensive HTTP Response Headers',
      body: 'Munthu akalemba `banki.mw` mu browser, request yoyamba imayesera `http://` isanapite ku `https://` — hacker pa open Wi-Fi angathe kubera request yoyambayi (SSL Stripping)! Header ya **`Strict-Transport-Security: max-age=31536000; includeSubDomains`** imauza browser kuti isayesere `http://` kwa chaka chathunthu!',
      bodyEn:
        'Typing a bare domain triggers an initial plaintext `http://` request before redirects unless HSTS is active. Sending `Strict-Transport-Security` instructs browsers to upgrade every request directly to `https://` locally, preventing SSL-stripping attacks.'
    }
  ],
  terminology: [
    { term: 'nosniff', english: 'Disable MIME Type Guessing', chichewa: 'Header yoletsa browser kuyesa kutsegula file ngati JavaScript ngati seva yati ndi text kapena chithunzi.' }
  ],
  syntaxNotes: 'Strict-Transport-Security: max-age=31536000; includeSubDomains | X-Content-Type-Options: nosniff',
  syntaxNotesEn: 'Pair `Referrer-Policy: strict-origin-when-cross-origin` so private URL query tokens never leak externally.',
  codeExample: `function auditSecurityHeaders(headers) {
  const issues = [];
  if (!headers["strict-transport-security"]) issues.push("Missing HSTS header");
  if (headers["x-content-type-options"] !== "nosniff") issues.push("Missing nosniff protection");
  if (!headers["referrer-policy"]) issues.push("Missing Referrer-Policy");
  return { secure: issues.length === 0, issues };
}

console.log("Dev Defaults :", auditSecurityHeaders({}));
console.log("Hardened Prod:", auditSecurityHeaders({
  "strict-transport-security": "max-age=31536000; includeSubDomains",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin"
}));`,
  lineByLine: [
    { line: 'headers["x-content-type-options"] !== "nosniff"', meaning: 'Imawonetsetsa kuti uploads zomwe zili ndi `.txt` kapena `.jpg` siziyendetsedwa ngati `<script>`.', meaningEn: 'Prevents MIME confusion attacks on user-uploaded assets.' }
  ],
  expectedOutput: 'Dev Defaults: 3 issues | Hardened Prod: secure true, []',
  practicalDemo: {
    scenarioTitle: 'Cookie Flag Auditor',
    scenarioTitleEn: 'Validating Production Session Cookie Flags',
    steps: ['Onani `Secure; HttpOnly; SameSite=Lax` ikudutsa audit.'],
    stepsEn: ['Verify session cookies carry `HttpOnly`, `Secure`, and `SameSite`.'],
    code: `const checkCookie = (c) => c.includes("HttpOnly") && c.includes("Secure") && /SameSite=(Lax|Strict)/i.test(c);\nconsole.log("Safe session?", checkCookie("sid=abc; Path=/; HttpOnly; Secure; SameSite=Lax"));`
  },
  commonMistakes: ['Kuika `SameSite=None` popanda `Secure` — browsers zamakono zimakana cookie yonseyo!'],
  commonMistakesEn: ['Sending `SameSite=None` without the mandatory `Secure` attribute, causing modern browsers to drop the cookie.'],
  troubleshooting: [
    { symptom: 'Password reset token inside URL query leaks to analytics/external links', cause: 'Unsafe `Referrer-Policy` leaked full URL path + query to third-party servers.', fix: 'Use `Referrer-Policy: strict-origin-when-cross-origin` and avoid placing secrets in URLs.' }
  ],
  exercises: [
    { prompt: 'Yesani `checkCookie("sid=123; Path=/")` kuona ngati ikuphonya security checks.', solution: `console.log(checkCookie("sid=123; Path=/"));` }
  ],
  quiz: [
    {
      question: 'Header iti ya HTTP imaletsa browser kusandutsa image/text upload kukhala executable JavaScript?',
      options: ['Cache-Control: public', 'X-Content-Type-Options: nosniff', 'ETag'],
      correctIndex: 1,
      explanation: '`nosniff` forces browsers to respect the declared `Content-Type` rather than MIME-sniffing files as scripts.'
    }
  ],
  assessment: { title: 'Transport Security Audit', prompt: 'Fotokozani ntchito ya HSTS.', passingCriteria: ['Prevents HTTP-to-HTTPS SSL stripping downgrade attacks'] },
  furtherReading: ['MDN HTTP Security Headers'],
  references: [{ label: 'MDN Strict-Transport-Security', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security', type: 'Technical Reference' }]
})

export const CS_SEC_ZERO_TRUST_SUPPLY_CHAIN = L({
  slug: 'cybersecurity-supply-chain-ssrf-timing-attacks',
  title: 'AppSec Deep Dive: Supply Chain Security, SSRF Prevention & Constant-Time Comparisons',
  titleEn: 'AppSec Deep Dive: Supply Chain Security, SSRF Prevention & Constant-Time Comparisons',
  level: 'Professional',
  duration: '28 min',
  sandboxType: 'javascript',
  introduction:
    'Kodi munamva za **SSRF (Server-Side Request Forgery)** — pamene user apereka URL ya avatar monga `http://169.254.169.254/latest/meta-data/` ndipo server yanu ikuba cloud credentials zake yokha?! Phunzirani **SSRF Private-IP Blocking**, **Software Supply Chain Integrity** (`package-lock.json` + SHA-256), ndi **Constant-Time Token Checks**.',
  introEn:
    'Defend against high-impact modern vulnerabilities in OWASP Top 10: block Server-Side Request Forgery (SSRF) probing internal/cloud metadata IPs, lock npm/pip dependencies cleanly, and defeat secret timing side-channels using constant-time byte comparison.',
  objectives: [
    'Kuletsa `localhost`, `127.0.0.1`, `10.x.x.x`, ndi `169.254.169.254` mkati mwa server-side `fetch()`.',
    'Kumvetsa chifukwa chake `a === b` imasiyana nthawi pakuyerekeza HMAC signatures (timing side-channel).'
  ],
  objectivesEn: [
    'Validate outbound webhook/image-fetch URLs against private loopback and cloud metadata CIDR blocks.',
    'Compare HMAC signatures and API keys in constant time to prevent timing attacks.'
  ],
  prerequisites: ['Cybersecurity, Auth & OWASP IDOR'],
  explanationSections: [
    {
      heading: 'Stopping Server-Side Request Forgery (OWASP A10: SSRF)',
      headingEn: 'Blocking SSRF Targets & Constant-Time Comparisons',
      body: 'Ngati backend yanu imatenga `?avatarUrl=...` kapena webhook URL kuchokera kwa user ndiyeno n’kuchita `fetch(url)`, attacker akhoza kuloza ku internal Redis (`127.0.0.1:6379`) kapena AWS/GCP Metadata (`169.254.169.254`)! Nthawi zonse tsimikizirani kuti scheme ndi `https://` yokha komanso resolved IP si private/loopback!',
      bodyEn:
        'Never let user-supplied URLs trick your backend into querying loopback (`127.0.0.1`), RFC1918 LAN (`10.0.0.0/8`, `192.168.0.0/16`), or link-local cloud metadata (`169.254.169.254`). Enforce HTTPS allowlists and reject private/reserved IPs before connecting.'
    }
  ],
  terminology: [
    { term: 'SSRF', english: 'Server-Side Request Forgery', chichewa: 'Attack yomwe imakakamiza seva yanu kuchita HTTP request kupita ku internal network kapena metadata secrets.' }
  ],
  syntaxNotes: 'Block 127.0.0.0/8, 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 169.254.169.254 | Use crypto.timingSafeEqual()',
  syntaxNotesEn: 'Use `npm ci` in CI/CD so builds strictly verify `package-lock.json` integrity hashes.',
  codeExample: `function isSafePublicUrl(rawUrl) {
  let u;
  try { u = new URL(rawUrl); } catch { return false; }
  if (u.protocol !== "https:") return false;
  const h = u.hostname.toLowerCase();
  if (h === "localhost" || h.startsWith("127.") || h.startsWith("10.") || h.startsWith("192.168.") || h === "169.254.169.254") {
    return false;
  }
  return true;
}

console.log("Safe CDN   :", isSafePublicUrl("https://cdn.softkhlome.mw/logo.png"));
console.log("AWS SSRF   :", isSafePublicUrl("http://169.254.169.254/latest/meta-data/"));
console.log("Local SSRF :", isSafePublicUrl("https://127.0.0.1:5432/"));`,
  lineByLine: [
    { line: 'h === "169.254.169.254"', meaning: 'Ikuletsa SSRF yomwe imaba cloud IAM credentials.', meaningEn: 'Blocks classic cloud instance metadata endpoint probing.' }
  ],
  expectedOutput: 'Safe CDN: true | AWS SSRF: false | Local SSRF: false',
  practicalDemo: {
    scenarioTitle: 'Constant-Time XOR Equality',
    scenarioTitleEn: 'Eliminating Early-Exit String Timing Leaks',
    steps: ['Onani comparison yomwe imayesa characters zonse popanda `break` msanga.'],
    stepsEn: ['Compare two secret digests across every character position in constant time.'],
    code: `function constantTimeMatch(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
console.log("Match:", constantTimeMatch("tok_a1b2", "tok_a1b2"), "| Mismatch:", constantTimeMatch("tok_a1b2", "tok_x999"));`
  },
  commonMistakes: ['Kugwiritsa ntchito `npm install` m’malo mwa `npm ci` mu CI/CD pipelines — zimatha kukoka ma package updates osatsimikizika!'],
  commonMistakesEn: ['Running `npm install` instead of lockfile-enforcing `npm ci` in CI/CD, risking unpinned transitive dependency drift.'],
  troubleshooting: [
    { symptom: 'SSRF bypasses hostname block using DNS rebinding or `http://2130706433` decimal IP', cause: 'Checked only literal `"localhost"` text without parsing/resolving final IP.', fix: 'Resolve DNS first, block private IPv4/IPv6 CIDR ranges at socket connect layer, and disable redirects.' }
  ],
  exercises: [
    { prompt: 'Yesani `isSafePublicUrl("https://10.0.0.5/admin")`.', solution: `console.log(isSafePublicUrl("https://10.0.0.5/admin"));` }
  ],
  quiz: [
    {
      question: 'Ngati attacker atumiza `http://169.254.169.254/latest/meta-data/` mu avatar URL field, akuyesera attack yanji?',
      options: ['CSS Injection', 'SSRF (Server-Side Request Forgery) kuba cloud server metadata/IAM tokens', 'SQL Normalisation'],
      correctIndex: 1,
      explanation: '169.254.169.254 is the cloud instance metadata IP targeted by SSRF attacks.'
    }
  ],
  assessment: { title: 'AppSec Supply Chain Audit', prompt: 'Fotokozani kusiyana kwa `npm ci` ndi `npm install`.', passingCriteria: ['npm ci enforces exact lockfile versions and integrity hashes deterministically'] },
  furtherReading: ['OWASP SSRF Prevention Cheat Sheet'],
  references: [{ label: 'OWASP SSRF Prevention Guide', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html', type: 'Technical Reference' }]
})

export const CS_GIT_REBASE_SQUASH_SIGNING = L({
  slug: 'git-merge-strategies-rebase-squash-protection',
  title: 'Team Git Governance: Merge vs Squash vs Rebase, Branch Protection & Signed Commits',
  titleEn: 'Team Git Governance: Merge vs Squash vs Rebase, Branch Protection & Signed Commits',
  level: 'Intermediate',
  duration: '24 min',
  sandboxType: 'javascript',
  introduction:
    'Pamene ma developers 6 akugwira ntchito pa repo imodzi, `main` branch ikhoza kusanduka chisokonezo cha `"wip"`, `"fix typo"`, ndi broken builds! Phunzirani **PR Merge Strategies** (`Create Merge Commit` vs `Squash and Merge` vs `Rebase`), **Protected `main` Rulesets** (mandatory CI + 1 reviewer), ndi **SSH/GPG Commit Signing**.',
  introEn:
    'Scale Git collaboration cleanly across engineering teams: pick the right Pull Request merge strategy (`Merge` vs `Squash` vs `Rebase`), lock `main` behind CI + review branch protection rules, and never rewrite pushed shared branch history.',
  objectives: [
    'Kusankha pakati pa Squash Merge (1 clean commit per feature) ndi Merge Commit.',
    'Kumvetsa Golden Rule of Rebasing: musachite `rebase` + `force-push` pa shared `main`!'
  ],
  objectivesEn: [
    'Choose Squash & Merge vs Rebase vs Merge Commits purposefully per repository workflow.',
    'Follow the Golden Rule of Rebasing and enforce CI-gated `main` branch protections.'
  ],
  prerequisites: ['Git Basics & Conflict Resolution'],
  explanationSections: [
    {
      heading: 'Why `Squash and Merge` Keeps `main` History Clean',
      headingEn: 'Merge Strategies & The Golden Rule of Rebasing',
      body: 'Pa feature branch yanu mungakhale ndi commits 12 (`"wip"`, `"fix lint"`, `"oops typo"`). Mukachita **Squash and Merge**, GitHub/GitLab imaphatikiza zonse kukhala **commit 1 yoyera** pa `main` (`feat: add Chichewa quiz toggle (#42)`)! Ndipo **musamachite `git rebase` pa shared `main`** kapena branch yomwe mnzanu watengapo kale — ngati mukufuna `force-push` pa branch yanu nokha, gwiritsani ntchito `--force-with-lease`!',
      bodyEn:
        'Feature branches accumulate messy WIP saves; Squash & Merge collapses an entire PR into one atomic, cleanly reverted commit on `main`. Never rebase public/shared branches (`main`)—when rebasing personal PR branches, always use safer `--force-with-lease` over `--force`.'
    }
  ],
  terminology: [
    { term: 'Squash & Merge', english: 'Single-Commit PR Collapse', chichewa: 'Kuphatikiza ma commits onse a feature branch kukhala commit imodzi yoyera ikalowa mu `main`.' }
  ],
  syntaxNotes: 'git push --force-with-lease origin feat/my-pr | NEVER git push --force origin main',
  syntaxNotesEn: 'Require passing CI checks (`lint`, `test`, `build`) and at least 1 approving reviewer before merging to `main`.',
  codeExample: `function checkPrMergeGate(pr) {
  const blockers = [];
  if (!pr.ciPassed) blockers.push("CI checks failing");
  if (pr.approvals < 1) blockers.push("Needs 1+ peer review");
  if (pr.hasConflicts) blockers.push("Resolve merge conflicts");
  return { mergeable: blockers.length === 0, blockers };
}

console.log("Blocked PR:", checkPrMergeGate({ ciPassed: true, approvals: 0, hasConflicts: false }));
console.log("Ready PR  :", checkPrMergeGate({ ciPassed: true, approvals: 1, hasConflicts: false }));`,
  lineByLine: [
    { line: 'if (pr.approvals < 1)', meaning: 'Branch protection imaletsa kudzi-approve nokha popanda reviewer.', meaningEn: 'Enforces peer code review before production integration.' }
  ],
  expectedOutput: 'Blocked PR: Needs 1+ peer review | Ready PR: mergeable true',
  practicalDemo: {
    scenarioTitle: 'Squash History Simulation',
    scenarioTitleEn: 'Collapsing 4 WIP Commits Into 1 Clean Feature Commit',
    steps: ['Onani mbiri ya `main` ikukhala yoyera ndi squash merge.'],
    stepsEn: ['Compare noisy WIP log against single atomic Squashed commit.'],
    code: `const wip = ["wip", "fix css", "oops missing import", "tests pass"];\nconsole.log("Squashed on main ->", ["feat(quiz): add bilingual toggle (#18) [collapsed " + wip.length + " WIPs]"]);`
  },
  commonMistakes: ['Kugwiritsa ntchito `git push --force` pa shared branch — kufufuta ntchito ya mnzanu yomwe sanayikoke!'],
  commonMistakesEn: ['Running raw `git push --force` instead of `--force-with-lease`, silently overwriting teammates’ commits.'],
  troubleshooting: [
    { symptom: 'Rebasing shared branch caused duplicate commits for teammates', cause: 'Rebased a branch others already pulled and built commits on.', fix: 'Restrict `git rebase` to unmerged private PR branches and coordinate before pushing.' }
  ],
  exercises: [
    { prompt: 'Yesani `checkPrMergeGate({ ciPassed: false, approvals: 2, hasConflicts: true })`.', solution: `console.log(checkPrMergeGate({ ciPassed: false, approvals: 2, hasConflicts: true }));` }
  ],
  quiz: [
    {
      question: 'Pambuyo pa `git rebase` pa personal PR branch yanu, lamulo lotetezeka lopititsira ku GitHub ndi liti?',
      options: ['`git push --force origin main`', '`git push --force-with-lease origin feat/branch`', '`git reset --hard`'],
      correctIndex: 1,
      explanation: '`--force-with-lease` aborts if anyone else pushed unexpected commits to that remote branch.'
    }
  ],
  assessment: { title: 'Git Governance Audit', prompt: 'Fotokozani ubwino wa Squash & Merge.', passingCriteria: ['Clean linear `main` history and effortless single-commit PR rollback (`git revert`)'] },
  furtherReading: ['Pro Git Book — Rebasing & Branch Workflows'],
  references: [{ label: 'Git Official Rebase Docs', url: 'https://git-scm.com/docs/git-rebase', type: 'Technical Reference' }]
})

export const CS_TEST_CONTRACT_FUZZ_LOAD = L({
  slug: 'testing-latency-percentiles-p95-contract-load',
  title: 'Production QA Engineering: API Contract Tests & Measuring Tail Latency (`p50` vs `p95`/`p99`)',
  titleEn: 'Production QA Engineering: API Contract Tests & Measuring Tail Latency (`p50` vs `p95`/`p99`)',
  level: 'Advanced',
  duration: '26 min',
  sandboxType: 'javascript',
  introduction:
    'Ngati average response time ndi `50ms`, kodi app yanu ikuyenda bwino? Osati nthawi zonse! Ngati 5% ya users amadikira `4,200ms` (**`p95` tail latency**), makasitomala amasiya kugwiritsa ntchito app! Phunzirani kupima **`p50` / `p95` / `p99` percentiles**, kupanga **Contract Schema Checks**, ndi **Playwright Network Stubbing**.',
  introEn:
    'Move beyond naive averages in QA and performance testing: measure `p50`, `p95`, and `p99` tail-latency distributions, detect breaking backend-to-frontend JSON drift early via Contract Tests, and verify UI resilience under simulated 3G/offline responses.',
  objectives: [
    'Kuwerengera `p50` (median) ndi `p95` tail latency kuchokera ku sorted request timings.',
    'Kumvetsa Contract Testing yoteteza Frontend ku breaking API changes.'
  ],
  objectivesEn: [
    'Compute `p50`, `p95`, and `p99` latency percentiles accurately rather than trusting misleading averages.',
    'Validate shared JSON response contracts so backend refactors cannot silently crash clients.'
  ],
  prerequisites: ['Software Testing, AAA & Mocking'],
  explanationSections: [
    {
      heading: 'Why Averages Lie: Watch `p95` and `p99` Tail Latency',
      headingEn: 'Percentile Latency Metrics (`p50` / `p95` / `p99`) & Contract Safety',
      body: 'Ngati requests 95 zitenga `20ms` koma 5 zitenga `3000ms` chifukwa cha GC pause kapena unindexed SQL query, average imawoneka `169ms` yokha! Koma **`p95` = `3000ms`** ikuwonetsa kuti 1 mwa ma users 20 aliwonse akukumana ndi kuchedwa kwakukulu!',
      bodyEn:
        'Arithmetic means mask severe outliers. Sorting response durations and reading the 95th (`p95`) and 99th (`p99`) percentiles exposes slow queries and cold-start spikes hurting real users.'
    }
  ],
  terminology: [
    { term: 'p95 Latency', english: '95th Percentile Latency', chichewa: 'Nthawi yomwe 95% ya ma requests onse imatha kutsika pansi pake (5% amachedwa kuposa pamenepa).' }
  ],
  syntaxNotes: 'sorted[Math.ceil(0.95 * sorted.length) - 1]',
  syntaxNotesEn: 'Pair `p95` SLO assertions with schema contract checks in CI staging smoke suites.',
  codeExample: `function latencyReport(samplesMs) {
  const s = [...samplesMs].sort((a, b) => a - b);
  const pct = (p) => s[Math.max(0, Math.ceil((p / 100) * s.length) - 1)];
  const avg = Math.round(s.reduce((a, b) => a + b, 0) / s.length);
  return { avgMs: avg, p50Ms: pct(50), p95Ms: pct(95), p99Ms: pct(99) };
}

const timings = [18, 22, 24, 19, 25, 21, 20, 23, 27, 22, 19, 24, 21, 20, 26, 23, 22, 25, 19, 2400];
console.log("Telemetry:", latencyReport(timings));`,
  lineByLine: [
    { line: 'const s = [...samplesMs].sort((a, b) => a - b)', meaning: 'Kusort kumafunika pasadakhale poyerekeza percentiles molondola.', meaningEn: 'Non-mutating numeric sort prepares accurate percentile indexing.' }
  ],
  expectedOutput: 'Telemetry: avgMs 141, p50Ms 22, p95Ms 27, p99Ms 2400',
  practicalDemo: {
    scenarioTitle: 'Consumer API Contract Check',
    scenarioTitleEn: 'Validating Required JSON Keys & Types',
    steps: ['Tsimikizirani kuti `/api/v1/course` ikupereka `{ id: number, slug: string }`.'],
    stepsEn: ['Catch missing or mis-typed response properties automatically.'],
    code: `const verifyContract = (p) => typeof p.id === "number" && typeof p.slug === "string";\nconsole.log("Valid contract?", verifyContract({ id: 1, slug: "python" }), "| Broken?", verifyContract({ id: "1", slug: "python" }));`
  },
  commonMistakes: ['Kuyesa load tests pa localhost popanda realistic network latency kapena kujambula average okha!'],
  commonMistakesEn: ['Reporting only arithmetic mean latency in load benchmarks, hiding `p99` multi-second timeouts.'],
  troubleshooting: [
    { symptom: 'Frontend breaks in production immediately after backend PR deploy', cause: 'Backend renamed a response field with no shared contract test.', fix: 'Run automated schema/contract assertions validating API payloads against UI expectations in CI.' }
  ],
  exercises: [
    { prompt: 'Onjezerani outlier wina wa `1800` ku `timings` muone `p95Ms` ikukwera!', solution: `console.log(latencyReport([...timings, 1800]));` }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani ma SRE ndi QA engineers amayang’ana kwambiri `p95` ndi `p99` m’malo mwa average latency yokha?',
      options: ['Average imabisira outliers ochedwa omwe akuwononga experience ya users ambiri', 'Average siimagwira ntchito mu JavaScript', 'p95 imawonjezera CSS'],
      correctIndex: 0,
      explanation: 'Percentiles reveal tail latency spikes that averages smooth over and hide.'
    }
  ],
  assessment: { title: 'QA Latency Audit', prompt: 'Fotokozani kusiyana kwa `p50` ndi `p99`.', passingCriteria: ['Median typical request vs slowest 1% worst-case threshold'] },
  furtherReading: ['Playwright & Performance Testing Docs'],
  references: [{ label: 'Playwright Network & Mocking Docs', url: 'https://playwright.dev/docs/mock', type: 'Official Documentation' }]
})

export const CS_DSA_BIT_MANIP_DP_KNAPSACK = L({
  slug: 'dsa-knapsack-dp-frequency-sliding-window',
  title: 'DSA Interview Lab: 0/1 Knapsack Optimization & Hash Frequency Sliding Window',
  titleEn: 'DSA Interview Lab: 0/1 Knapsack Optimization & Hash Frequency Sliding Window',
  level: 'Advanced',
  duration: '30 min',
  sandboxType: 'python',
  introduction:
    'Tiyeni tithetse vuto lenileni ndi **0/1 Knapsack Dynamic Programming**: muli ndi budget ya `500,000 MWK` ndipo mukufuna kusankha ma projects a sukulu omwe akupereka impact yayikulu kwambiri popanda kupitirira budget! Komanso phunzirani **Frequency-Map Sliding Window** ya substrings.',
  introEn:
    'Tackle two flagship technical interview patterns: **0/1 Knapsack Dynamic Programming** (maximizing school-grant impact under a hard MWK budget cap) and **Variable-Size Sliding Window** using an `O(1)` frequency dictionary.',
  objectives: [
    'Kulemba 1D-optimized 0/1 Knapsack DP loop (backward capacity sweep!).',
    'Kuthetsa Longest Substring Without Repeating Characters mu `O(n)` time.'
  ],
  objectivesEn: [
    'Implement space-optimized `O(budget)` 0/1 Knapsack DP cleanly via reverse inner iteration.',
    'Solve distinct-character sliding window substring challenges in a single `O(n)` pass.'
  ],
  prerequisites: ['DSA Two Pointers, Heaps & Graphs'],
  explanationSections: [
    {
      heading: 'Why 1D 0/1 Knapsack Sweeps Capacity Backwards (`range(cap, cost - 1, -1)`)',
      headingEn: '0/1 Knapsack Space Optimization & Variable Sliding Windows',
      body: 'Mu 0/1 Knapsack, project iliyonse ingasankhidwe **kamodzi kokha**. Tikayendetsa loop kuchokera pamwamba mpaka pansi (`for b in range(budget, cost - 1, -1)`), sitigwiritsanso ntchito project yomweyo kawiri mkati mwa row imodzi! Ndipo mu Sliding Window, `seen[ch]` imatitsogolera moving left pointer mu `O(n)`.',
      bodyEn:
        'Iterating capacity backwards in 1D DP ensures each item contributes at most once (0/1 constraint) rather than unboundedly. For variable-width windows, track last-seen character indices in a dict to advance the left pointer strictly forward in `O(n)` total.'
    }
  ],
  terminology: [
    { term: '0/1 Knapsack', english: 'Bounded Choice Optimization', chichewa: 'Kusankha zinthu zopereka phindu lalikulu popanda kupitirira budget ndi popanda kubwereza chinthu.' }
  ],
  syntaxNotes: 'for b in range(cap, cost - 1, -1): dp[b] = max(dp[b], dp[b - cost] + value)',
  syntaxNotesEn: 'Always check `last_seen[ch] >= left` before shrinking the sliding window left edge.',
  codeExample: `# 0/1 Knapsack: Pick ICT projects within 6-unit (600k MWK) grant budget
def max_impact(costs, values, budget):
    dp = [0] * (budget + 1)
    for i in range(len(costs)):
        c, v = costs[i], values[i]
        for b in range(budget, c - 1, -1): # Backward loop prevents reusing item twice!
            if dp[b - c] + v > dp[b]:
                dp[b] = dp[b - c] + v
    return dp[budget]

# Projects: (Cost x100k MWK, Student Impact Score)
print("Max Impact Score (Budget 600k):", max_impact([2, 3, 4], [40, 55, 70], 6))`,
  lineByLine: [
    { line: 'for b in range(budget, c - 1, -1):', meaning: 'Loop yobwerera m’mbuyo imateteza 0/1 constraint mu O(budget) space.', meaningEn: 'Reverse capacity sweep enforces at-most-once item selection using a 1D array.' }
  ],
  expectedOutput: 'Max Impact Score (Budget 600k): 110',
  practicalDemo: {
    scenarioTitle: 'O(n) Longest Unique Substring',
    scenarioTitleEn: 'Variable Sliding Window With Hash Index Map',
    steps: ['Pezani substring yaitali yopanda chilembo chobwerezana.'],
    stepsEn: ['Trace linear-time window expansion and left jump cleanly.'],
    code: `def longest_unique(s):
    seen, left, best = {}, 0, 0
    for right in range(len(s)):
        ch = s[right]
        if ch in seen and seen[ch] >= left:
            left = seen[ch] + 1
        seen[ch] = right
        if right - left + 1 > best:
            best = right - left + 1
    return best

print("Unique span in 'lilongwe':", longest_unique("lilongwe"))`
  },
  commonMistakes: ['Kuyendetsa Knapsack loop kutsogolo (`range(c, budget + 1)`) — zimapanga Unbounded Knapsack ndikugula chinthu chimodzi katatu!'],
  commonMistakesEn: ['Iterating `b` forward in 1D 0/1 Knapsack, accidentally turning it into Unbounded Knapsack (multiple copies of the same item).'],
  troubleshooting: [
    { symptom: 'Sliding window `left` pointer jumps backward on older duplicate outside window', cause: 'Did not guard `seen[ch] >= left` before setting `left = seen[ch] + 1`.', fix: 'Always require `seen[ch] >= left` (or `left = max(left, seen[ch] + 1)`).' }
  ],
  exercises: [
    { prompt: 'Yesani `max_impact([1, 2, 3, 5], [20, 45, 50, 80], 5)`.', solution: `print(max_impact([1, 2, 3, 5], [20, 45, 50, 80], 5))` }
  ],
  quiz: [
    {
      question: 'Mu 1D-space 0/1 Knapsack DP, chifukwa chiyani `b` (capacity) iyenera kuyenda kuchokera ku `budget` kutsikira ku `c`?',
      options: ['Chifukwa Python imadana ndi forward loops', 'Kuti chinthu chimodzi chisagwiritsidwenso ntchito maulendo angapo mkati mwa iteration yomweyo', 'Kuti memory iwonekere bwino'],
      correctIndex: 1,
      explanation: 'Decrementing ensures `dp[b - c]` still reflects the previous item state rather than already including the current item.'
    }
  ],
  assessment: { title: 'DSA Patterns Check', prompt: 'Fotokozani time complexity ya `longest_unique`.', passingCriteria: ['O(n) time because left and right pointers each traverse the string once'] },
  furtherReading: ['CLRS Dynamic Programming & Sliding Window Patterns'],
  references: [{ label: 'Python Algorithm Patterns Reference', url: 'https://docs.python.org/3/tutorial/datastructures.html', type: 'Official Documentation' }]
})

export const CS_AI_EVALS_PRECISION_RECALL = L({
  slug: 'ai-accuracy-paradox-precision-recall-f1',
  title: 'Evaluating AI Models Safely: The Accuracy Paradox, Precision, Recall & F1 Score',
  titleEn: 'Evaluating AI Models Safely: The Accuracy Paradox, Precision, Recall & F1 Score',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'python',
  introduction:
    'Ngati model yozindikira matenda kapena fraud ili ndi **99% Accuracy**, kodi ndi yabwino? Osati ngati 1% yokha ya zochitika ndi fraud ndipo model imangonena `"SAFE"` nthawi zonse (0% Recall)! Phunzirani **Accuracy Paradox**, **Precision**, **Recall**, ndi **F1 Score** kuti musapusitsidwe ndi ma AI metrics.',
  introEn:
    'Avoid shipping useless high-accuracy AI classifiers on imbalanced datasets: learn why naive Accuracy misleads when rare events matter (fraud, medical diagnosis), and compute **Precision**, **Recall**, and harmonic **F1 Score** from Confusion Matrices.',
  objectives: [
    'Kuwerengera Precision (`TP / (TP + FP)`), Recall (`TP / (TP + FN)`), ndi F1 Score.',
    'Kusankha Recall pamwamba pa Precision pa fraud/medical screening vs spam filtering.'
  ],
  objectivesEn: [
    'Derive Precision, Recall, and F1 Score directly from Confusion Matrix counts.',
    'Beat the Accuracy Paradox by choosing decision thresholds aligned with real-world error costs.'
  ],
  prerequisites: ['AI & Neural Network Basics'],
  explanationSections: [
    {
      heading: 'Why 99% Accuracy Fails on Rare Fraud or Disease Screening',
      headingEn: 'Precision vs Recall Trade-Offs & F1 Score',
      body: 'Mu dataset ya ma mobile-money transactions 1,000 okhala ndi 10 fraud, dummy model yomwe imati `"NOT FRAUD"` kwa aliyense imapeza **99% Accuracy**, koma imaphonya 100% ya achifwamba (**Recall = 0%**)! **Precision** imayesa kuti pa zomwe tazitchula kuti fraud, zingati ndi zenizeni; **Recall** imayesa kuti pa achifwamba onse, agwidwa angati!',
      bodyEn:
        'When positives are rare (1% fraud), always predicting negative yields 99% accuracy with 0% utility. **Precision** (`TP / (TP + FP)`) minimizes false alarms; **Recall** (`TP / (TP + FN)`) minimizes missed positives; **F1** balances both via harmonic mean.'
    }
  ],
  terminology: [
    { term: 'Recall (Sensitivity)', english: 'True Positive Detection Rate', chichewa: 'Peresenti ya zinthu zenizeni (monga fraud kapena matenda) zomwe AI yazizindikira bwino.' }
  ],
  syntaxNotes: 'precision = tp / (tp + fp) | recall = tp / (tp + fn) | f1 = 2 * p * r / (p + r)',
  syntaxNotesEn: 'Tune classification probability thresholds (`0.3` vs `0.8`) rather than assuming `0.5` fits all costs.',
  codeExample: `def eval_confusion(tp, fp, fn, tn):
    acc = (tp + tn) / (tp + fp + fn + tn)
    prec = tp / (tp + fp) if (tp + fp) else 0.0
    rec = tp / (tp + fn) if (tp + fn) else 0.0
    f1 = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0
    return {"accuracy": round(acc, 3), "precision": round(prec, 3), "recall": round(rec, 3), "f1": round(f1, 3)}

print("Broken Dummy 99% :", eval_confusion(tp=0, fp=0, fn=10, tn=990))
print("Balanced Fraud AI:", eval_confusion(tp=9, fp=3, fn=1, tn=987))`,
  lineByLine: [
    { line: 'eval_confusion(tp=0, fp=0, fn=10, tn=990)', meaning: 'Ikusonyeza 0.99 Accuracy ndi 0.0 F1 pamene fraud yonse yaphonyedwa.', meaningEn: 'Demonstrates 99% accuracy alongside 0.0 recall/F1 failure.' }
  ],
  expectedOutput: 'Broken Dummy 99% : accuracy 0.99, recall 0.0, f1 0.0 | Balanced: accuracy 0.996, precision 0.75, recall 0.9, f1 0.818',
  practicalDemo: {
    scenarioTitle: 'Threshold Sensitivity Check',
    scenarioTitleEn: 'Lowering Threshold to Boost Fraud Recall',
    steps: ['Onani scores omwe amagwidwa pa threshold `0.35` vs `0.75`.'],
    stepsEn: ['Filter risk scores at conservative vs strict decision thresholds.'],
    code: `risks = [0.12, 0.42, 0.68, 0.91]\nprint("Threshold 0.35 flags:", [r for r in risks if r >= 0.35])\nprint("Threshold 0.75 flags:", [r for r in risks if r >= 0.75])`
  },
  commonMistakes: ['Kugwiritsa ntchito `accuracy_score` yokha pa imbalanced datasets (fraud, rare crop disease, churn)!'],
  commonMistakesEn: ['Optimizing plain Accuracy on severely imbalanced classes instead of Precision-Recall AUC and F1.'],
  troubleshooting: [
    { symptom: 'Spam filter marks important user invoices as spam (high False Positives)', cause: 'Decision threshold set too low, sacrificing Precision.', fix: 'Raise classification probability threshold until False Positive rate meets product SLA.' }
  ],
  exercises: [
    { prompt: 'Werengerani metrics ngati `tp=8, fp=12, fn=2, tn=978`.', solution: `print(eval_confusion(8, 12, 2, 978))` }
  ],
  quiz: [
    {
      question: 'Pa chipatala choyesa matenda owopsa (omwe kusawazindikira kuli koopsa kwambiri), metric iti yomwe tiyenera kuikondera kwambiri?',
      options: ['Accuracy yokha', 'Recall (kuti odwala enieni asapite kunyumba osazindikiridwa — zero False Negatives)', 'CSS Grid'],
      correctIndex: 1,
      explanation: 'High Recall minimizes dangerous False Negatives in medical and fraud screening.'
    }
  ],
  assessment: { title: 'AI Evaluation Audit', prompt: 'Fotokozani Accuracy Paradox m’mawu anu.', passingCriteria: ['High accuracy achieved by predicting majority class on imbalanced data while missing all minority positives'] },
  furtherReading: ['scikit-learn Classification Metrics Docs'],
  references: [{ label: 'scikit-learn Classification Metrics', url: 'https://scikit-learn.org/stable/modules/model_evaluation.html', type: 'Official Documentation' }]
})
