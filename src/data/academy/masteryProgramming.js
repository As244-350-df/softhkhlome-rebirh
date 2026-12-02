import { createLesson } from './curriculumSchema.js'
import { TYPESCRIPT_MASTERY_PATCH } from './modulesTypeScript.js'
import { PYTHON_MASTERY_PATCH } from './modulesPythonApplied.js'
import { PROGRAMMING_OTHER_PATCHES } from './modulesProgrammingOthers.js'

export const PROGRAMMING_MASTERY = {
  typescript: TYPESCRIPT_MASTERY_PATCH,

  javascript: {
    en: {
      title: 'JavaScript',
      chichewaTitle: 'JavaScript: From Basics to Senior Engine Internals',
      tagline: 'Master the Event Loop, closures, prototypes, async concurrency, and high-performance architecture.',
      description:
        'Comprehensive JavaScript mastery from variables and control flow through V8 execution contexts, microtask vs macrotask queues, closures, WeakMap memory safety, and Web Workers.',
      objectives: [
        'Write clean modern ES2024 JavaScript with block scoping, destructuring, and immutable transforms.',
        'Master Execution Contexts, Lexical Closures, Prototypes, and `this` binding rules.',
        'Architect non-blocking async workflows using Promise combinators (`allSettled`, `race`), AbortController, and Streams.',
        'Profile and eliminate memory leaks, detached DOM nodes, and main-thread jank.'
      ],
      prerequisites: ['Basic Computer Literacy', 'HTML & CSS Fundamentals'],
      capstoneTitle: 'Zero-Dependency Client POS & Offline Ledger (MWK)',
      capstoneScenario:
        'Engineer an offline-resilient POS calculator in Lilongwe supporting tax brackets, batch discounts, inventory filters, and race-condition-free async syncing.',
      capstoneRequirements: ['Pure immutable state reducers', 'Promise.allSettled batch sync', 'Unit-verified MWK formatting']
    },
    expertPillars: [
      {
        pillarNy: '1. Engine Internals: Event Loop, Closures & Prototypes',
        pillarEn: '1. Engine Internals: Event Loop, Closures & Prototypes',
        topicsNy: [
          'Call Stack, Heap, Event Loop, Microtask Queue (`Promise.then`, `queueMicrotask`) vs Macrotask (`setTimeout`)',
          'Lexical Environment, Closures, ndi Garbage Collection reachability',
          'Prototype Chain (`[[Prototype]]`), `Object.create`, ndi explicit `this` binding (`call`/`apply`/`bind`)',
          'Memory Leaks prevention (WeakMap / WeakSet, AbortController listener cleanup)'
        ],
        topicsEn: [
          'Call Stack, Heap, Event Loop, Microtask Queue (`Promise.then`, `queueMicrotask`) vs Task Queue (`setTimeout`)',
          'Execution Contexts, Lexical Environments, Closures, and Mark-and-Sweep GC',
          'Prototypal Delegation (`[[Prototype]]`), `Object.create`, and `this` Resolution Rules',
          'Memory Leak Auditing with `WeakMap` / `WeakSet` and `AbortController` Listener Cleanup'
        ]
      },
      {
        pillarNy: '2. Modern Concurrency & Meta-Programming',
        pillarEn: '2. Modern Concurrency & Meta-Programming',
        topicsNy: [
          '`Promise.all`, `Promise.allSettled`, `Promise.any`, ndi cancellation ndi `AbortSignal`',
          'Async Generators (`for await...of`), Streams API, ndi Web Workers pa CPU-heavy computation',
          'ES Modules tree-shaking, Proxy / Reflect traps, ndi structuredClone()'
        ],
        topicsEn: [
          '`Promise.all`, `Promise.allSettled`, `Promise.any`, and Request Cancellation via `AbortSignal`',
          'Generators, Async Iterators (`for await...of`), ReadableStream/WritableStream, and Web Workers',
          'ES Modules Live Bindings & Tree-Shaking, `Proxy` / `Reflect`, and `structuredClone()`'
        ]
      }
    ],
    extraModules: PROGRAMMING_OTHER_PATCHES.javascript.extraModules,
    extraLessons: [
      createLesson({
        slug: 'event-loop-and-async-concurrency',
        title: 'Senior Mastery: Event Loop, Microtasks vs Macrotasks & Concurrency',
        titleEn: 'Senior Mastery: Event Loop, Microtasks vs Macrotasks & Concurrency',
        level: 'Professional',
        duration: '30 min',
        sandboxType: 'javascript',
        introduction:
          'Senior JavaScript developer amadziwa bwinobwino chifukwa chomwe `Promise.resolve().then(...)` imathamanga patsogolo pa `setTimeout(..., 0)`. Kumvetsa Event Loop kumapewa bugs za race conditions ndi UI freezing.',
        introEn:
          'Senior JavaScript engineers understand why microtasks drain completely before the next macrotask or paint frame. Mastering the Event Loop eliminates race conditions and main-thread jank.',
        objectives: [
          'Kuneneratu dongosolo la execution pakati pa synchronous code, Microtasks, ndi Macrotasks.',
          'Kugwiritsa ntchito `Promise.allSettled` pokonza ma API calls angapo mosasweka.'
        ],
        objectivesEn: [
          'Predict exact execution order across Call Stack, Microtasks, and Macrotasks.',
          'Handle partial network failures gracefully using `Promise.allSettled`.'
        ],
        prerequisites: ['JavaScript Closures & Functions'],
        explanationSections: [
          {
            heading: 'Microtask Queue Priority',
            body: 'Call Stack ikachoka pamenepo, browser imamaliza Microtasks ZONSE (`Promise.then`, `queueMicrotask`) isanatenge Macrotask imodzi (`setTimeout`). Ngati mutseka browser ndi `while(true)` kapena infinite microtasks, UI idzayima.',
            bodyEn:
              'After the Call Stack clears, the runtime drains the entire Microtask Queue (`Promise.then`, `queueMicrotask`, `MutationObserver`) before executing a single Macrotask (`setTimeout`, `setInterval`) or rendering a frame.'
          }
        ],
        terminology: [
          { term: 'Microtask', english: 'Microtask Queue', chichewa: 'Ntchito zachangu (monga Promise.then) zomwe zimatha Call Stack ikangoimirira.' }
        ],
        syntaxNotes: 'Promise.allSettled([p1, p2]) -> returns [{ status: "fulfilled", value } | { status: "rejected", reason }]',
        codeExample: `const order = [];
order.push("1. Sync start");

Promise.resolve().then(() => {
  order.push("3. Microtask (Promise.then)");
  console.log("Execution trace:", order);
});

order.push("2. Sync end");`,
        lineByLine: [{ line: 'Promise.resolve().then(...)', meaning: 'Ikuyikidwa mu Microtask Queue kuti ithamange pambuyo pa sync code.' }],
        expectedOutput: `Execution trace: ["1. Sync start","2. Sync end","3. Microtask (Promise.then)"]`,
        practicalDemo: {
          scenarioTitle: 'Batched Price Sync with Promise.allSettled Pattern',
          steps: ['Yesani kutolera zotsatira zopambana ndi zolephera nthawi imodzi.'],
          code: `Promise.allSettled([Promise.resolve("Lilongwe OK"), Promise.reject("Mzuzu Timeout")]).then(r => console.log(r));`
        },
        commonMistakes: ['Kuganiza kuti `async` function imathamanga pa thread ina — JavaScript ilibe threads pokhapokha mutagwiritsa ntchito Web Worker!'],
        troubleshooting: [{ symptom: 'UI ikuoneka yozizira kwa sekondi 2', cause: 'Synchronous loop yayikulu ikugwira Call Stack.', fix: 'Gawani ntchito mu chunks kapena Web Worker.' }],
        exercises: [{ prompt: 'Wonjezerani microtask yachiwiri pambuyo pa yoyamba ndikuona ndondomeko.', solution: `Promise.resolve().then(() => console.log("A")).then(() => console.log("B"));` }],
        quiz: [{ question: 'Chifukwa chiyani Promise.then imayenda patsogolo pa setTimeout(fn, 0)?', options: ['Ndi yocheperako', 'Microtasks amamalizidwa Call Stack ikasowa, asanakweze Macrotasks', 'setTimeout ndi Python'], correctIndex: 1, explanation: 'Microtasks always execute before the next Macrotask turn.' }],
        assessment: { title: 'Concurrency Audit', prompt: 'Fotokozani kusiyana pakati pa `Promise.all` ndi `Promise.allSettled`.', passingCriteria: ['Explains fail-fast vs complete settlement array'] },
        furtherReading: ['MDN: The Event Loop & Microtasks'],
        references: [{ label: 'MDN Web Docs: The Event Loop', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop', type: 'Technical Reference (CC BY-SA 2.5)' }]
      })
    ]
  },

  python: PYTHON_MASTERY_PATCH,

  c: {
    en: {
      title: 'C Programming',
      chichewaTitle: 'C: Systems Programming, Pointers & Memory Mastery',
      tagline: 'Understand how operating systems, embedded firmware, and Compilers control raw CPU and RAM.',
      description: 'Master C99/C11 pointers, heap allocation, struct alignment, bit manipulation, undefined behavior hygiene, and Valgrind/ASan memory safety.',
      objectives: ['Master pointer arithmetic, stack vs heap lifetimes, and malloc/free.', 'Prevent buffer overflows, dangling pointers, and memory leaks.'],
      prerequisites: ['Basic Computer Science']
    },
    expertPillars: [
      {
        pillarNy: '1. Systems Memory, Structs & Undefined Behavior',
        pillarEn: '1. Systems Memory, Structs & Undefined Behavior',
        topicsNy: [
          'Pointer Arithmetic, `void*`, Function Pointers, ndi `const` correctness',
          'Stack vs Heap (`malloc`/`calloc`/`realloc`/`free`) & AddressSanitizer debugging',
          'Struct Alignment/Padding, Bitwise Masks & Embedded Registers',
          'Preventing Buffer Overflows (`snprintf`, bounded buffers) & Header Guard modular builds'
        ],
        topicsEn: [
          'Pointer Arithmetic, Multi-Level Pointers, `void*`, Function Pointers, and `const` Correctness',
          'Stack vs Heap Lifetimes (`malloc`/`free`) and Zero-Leak Verification with ASan/Valgrind',
          'Struct Memory Alignment & Padding, Bitwise Register Masks, and Endianness',
          'Eliminating Undefined Behavior, Buffer Overflows (`snprintf`), and Multi-File Makefiles'
        ]
      }
    ],
    extraModules: PROGRAMMING_OTHER_PATCHES.c.extraModules,
    extraLessons: [
      createLesson({
        slug: 'c-memory-and-structs',
        title: 'Senior Mastery: Heap Lifetimes, Bitmasks & Struct Layout',
        titleEn: 'Senior Mastery: Heap Lifetimes, Bitmasks & Struct Layout',
        level: 'Professional',
        duration: '30 min',
        sandboxType: 'c',
        introduction: 'Kukonda C ndi kudziwa mmene byte iliyonse imayikidwira mu memory. Akatswiri a systems amasunga ma flags ambiri mkati mwa integer imodzi pogwiritsa ntchito bitwise operators ndi kuyika struct fields zolondola.',
        introEn: 'Systems engineers pack hardware/permission flags into single integers with bitwise masks and arrange struct fields deliberately to minimize cache misses and memory padding.',
        objectives: ['Kumvetsa bitwise flags ndi `&` / `|` operators.', 'Kuyika safe string formatting popewa buffer overflows.'],
        objectivesEn: ['Inspect bitwise flags and bitmasks cleanly.', 'Prevent overflow vulnerabilities with bounded memory access.'],
        prerequisites: ['C Pointers & Printf Basics'],
        explanationSections: [{ heading: 'Struct Padding & Cache Friendliness', body: 'Ikani ma fields akuluakulu (double, long, pointers) patsogolo pa char/short kuti compiler isaike ma padding bytes ochuluka pakati.', bodyEn: 'Order struct fields from largest alignment requirement to smallest to eliminate wasted padding bytes and fit more records per CPU cache line.' }],
        terminology: [{ term: 'Undefined Behavior (UB)', english: 'Undefined Behavior', chichewa: 'Code yolakwika monga kuwerenga out-of-bounds memory yomwe ingapereke zotsatira zosayembekezereka.' }],
        syntaxNotes: 'if (flags & PERM_WRITE) { /* allowed */ }',
        codeExample: `#include <stdio.h>
int main() {
  int permissions = 6; // Binary 110 (Read + Write)
  int canRead = (permissions & 4) != 0;
  printf("Read Permission Enabled: %d\\n", canRead);
  return 0;
}`,
        lineByLine: [{ line: 'permissions & 4', meaning: 'Bitwise AND ikuyang’ana ngati bit ya Read (4) ili ON.' }],
        expectedOutput: `Read Permission Enabled: 1`,
        practicalDemo: { scenarioTitle: 'Embedded Sensor Reading Calc', steps: ['Werengerani hardware register scaling.'], code: `int raw = 512;\nprintf("Scaled mV: %d\\n", raw * 5);` },
        commonMistakes: ['Kubweza pointer ya local variable kuchokera ku function (dangling pointer).'],
        troubleshooting: [{ symptom: 'Segmentation Fault (SIGSEGV)', cause: 'NULL pointer dereference kapena out-of-bounds write.', fix: 'Compile ndi `-Wall -Wextra -fsanitize=address`.' }],
        exercises: [{ prompt: 'Onjezerani printf yowonetsa `Write Enabled` pogwiritsa ntchito `& 2`.', solution: `printf("Write: %d\\n", (permissions & 2) != 0);` }],
        quiz: [{ question: 'Flag iti ya GCC/Clang yomwe imazindikira memory leaks ndi buffer overflows mwachangu?', options: ['-O0', '-fsanitize=address', '-static'], correctIndex: 1, explanation: 'AddressSanitizer (-fsanitize=address) catches out-of-bounds and use-after-free bugs immediately.' }],
        assessment: { title: 'Systems Memory Audit', prompt: 'Fotokozani kusiyana pakati pa Stack memory ndi Heap (`malloc`) memory.', passingCriteria: ['Explains lifetime scope and manual free responsibility'] },
        furtherReading: ['ISO C11 Memory Model & AddressSanitizer Docs'],
        references: [{ label: 'cppreference C Reference', url: 'https://en.cppreference.com/w/c', type: 'Technical Reference (CC BY-SA 3.0)' }]
      })
    ]
  },

  cpp: {
    en: {
      title: 'C++',
      chichewaTitle: 'C++: Modern C++20, RAII, Smart Pointers & High-Performance STL',
      tagline: 'Zero-overhead abstractions for game engines, financial trading systems, and native backends.',
      description: 'Master Modern C++ (C++17/20): RAII resource ownership, unique_ptr/shared_ptr, Move Semantics, Templates, Concepts, STL algorithms, and concurrency.',
      objectives: ['Adopt RAII and Smart Pointers to eliminate manual delete bugs.', 'Optimize copies away with Move Semantics and STL containers.'],
      prerequisites: ['C Basics or OOP Logic']
    },
    expertPillars: [
      {
        pillarNy: '1. Modern C++20 Ownership, Move Semantics & Templates',
        pillarEn: '1. Modern C++20 Ownership, Move Semantics & Templates',
        topicsNy: [
          'RAII (Resource Acquisition Is Initialization) ndi `std::unique_ptr` / `std::shared_ptr`',
          'Move Semantics (`std::move`), Rvalue References (`T&&`), ndi Rule of Zero / Five',
          'STL Algorithms (`std::sort`, `std::transform`), `std::string_view`, & `std::span`',
          'Templates, Concepts (`template<typename T>`), & Cache-friendly `std::vector` optimization'
        ],
        topicsEn: [
          'RAII Resource Lifetime Guarantees with `std::unique_ptr`, `std::shared_ptr`, and `std::lock_guard`',
          'Lvalues vs Rvalues (`T&&`), `std::move`, Perfect Forwarding, and Rule of Zero',
          'STL Containers Complexity, `std::string_view`, `std::span`, and Zero-Copy Slices',
          'Templates, C++20 Concepts, Constexpr Evaluation, and Multi-Threaded `std::jthread`'
        ]
      }
    ],
    extraModules: PROGRAMMING_OTHER_PATCHES.cpp.extraModules,
    extraLessons: [
      createLesson({
        slug: 'cpp-raii-and-performance',
        title: 'Senior Mastery: RAII, Smart Pointers & Zero-Overhead Abstractions',
        titleEn: 'Senior Mastery: RAII, Smart Pointers & Zero-Overhead Abstractions',
        level: 'Professional',
        duration: '30 min',
        sandboxType: 'cpp',
        introduction:
          'Modern C++ si "C with classes". Akatswiri a C++ amagwiritsa ntchito RAII kuti memory, files, ndi mutexes zitsekedwe zokha object ikangochoka mu scope — zero memory leaks!',
        introEn:
          'Modern C++ avoids raw `new`/`delete` completely. With RAII, ownership lives inside stack-scoped handles like `std::unique_ptr` so memory and locks clean up deterministically even when exceptions occur.',
        objectives: ['Kusiyanitsa `unique_ptr` (single owner) ndi `shared_ptr`.', 'Kumvetsa Rule of Zero ndi `std::vector::reserve()`.'],
        objectivesEn: ['Choose `unique_ptr` over `shared_ptr` by default.', 'Prevent vector reallocations using `.reserve()`.'],
        prerequisites: ['C++ Core Syntax & STL'],
        explanationSections: [{ heading: 'Rule of Zero & Move Efficiency', body: 'Tikagwiritsa ntchito `std::string`, `std::vector`, ndi `std::unique_ptr`, sitikuyenera kulemba custom destructor kapena copy assignment — compiler imachita zonse mosalala.', bodyEn: 'By composing STL containers and smart pointers instead of managing raw pointers, your classes follow the Rule of Zero with automatic exception-safe cleanup.' }],
        terminology: [{ term: 'RAII', english: 'Resource Acquisition Is Initialization', chichewa: 'Kulumikiza moyo wa resource (memory/file) ndi nthawi yomwe object ili mu scope.' }],
        syntaxNotes: 'auto ptr = std::make_unique<Ledger>(); // automatically freed at scope exit',
        codeExample: `int capacityReserved = 1000;
int itemCostMwk = 2500;
int batchTotal = capacityReserved * itemCostMwk;
cout << "Pre-allocated Batch Valuation: MWK " << batchTotal << endl;`,
        lineByLine: [{ line: 'capacityReserved', meaning: 'Ikufanizira `vector.reserve(1000)` yopewa heap reallocations zochuluka.' }],
        expectedOutput: `Pre-allocated Batch Valuation: MWK 2500000`,
        practicalDemo: { scenarioTitle: 'High-Frequency Pricing Benchmark', steps: ['Werengerani mtengo wa unit zochuluka popanda allocation lag.'], code: `int units = 450;\ncout << "Fast C++ Pipeline Output: " << (units * 120) << endl;` },
        commonMistakes: ['Kukopera `std::vector` ya 10MB mu function parameter (`fn(vector v)`) m’malo mwa `const std::vector<T>&`.'],
        troubleshooting: [{ symptom: 'Cyclic reference leak ndi `shared_ptr`', cause: 'Ma objects awiri akugwirana ndi `shared_ptr`.', fix: 'Gwiritsani ntchito `std::weak_ptr` pa back-reference.' }],
        exercises: [{ prompt: 'Sinthanitsani units kukhala 800 ndi kuyesa output.', solution: `int units = 800;\ncout << "Fast C++ Pipeline Output: " << (units * 120) << endl;` }],
        quiz: [{ question: 'Smart pointer iti ya C++ yomwe tizigwiritsa ntchito poyamba chifukwa ilibe reference-counting overhead?', options: ['void*', 'std::unique_ptr', 'malloc'], correctIndex: 1, explanation: 'std::unique_ptr provides exclusive ownership with zero runtime size/count overhead.' }],
        assessment: { title: 'Move Semantics Review', prompt: 'Fotokozani chifukwa chomwe `const std::string&` kapena `std::string_view` ili bwino kuposa pass-by-value.', passingCriteria: ['Avoids unnecessary heap string copies'] },
        furtherReading: ['C++ Core Guidelines: Resource Management'],
        references: [{ label: 'cppreference Smart Pointers', url: 'https://en.cppreference.com/w/cpp/memory', type: 'Technical Reference (CC BY-SA 3.0)' }]
      })
    ]
  },

  java: {
    en: {
      title: 'Java',
      chichewaTitle: 'Java: Enterprise OOP, JVM Tuning & Concurrency Mastery',
      tagline: 'Build resilient banking APIs, Android backends, and distributed enterprise services.',
      description: 'Master Java 21 OOP, Collections complexity, Streams API, Generics, Exceptions, JVM Garbage Collection, and modern Virtual Threads.',
      objectives: ['Design maintainable systems with SOLID interfaces, Records, and Sealed classes.', 'Master Collections, Streams, Optional, and non-blocking concurrency.'],
      prerequisites: ['Basic Programming Concepts']
    },
    expertPillars: [
      {
        pillarNy: '1. JVM Architecture, Concurrency & Modern Java 21',
        pillarEn: '1. JVM Architecture, Concurrency & Modern Java 21',
        topicsNy: [
          'JVM ClassLoader, Stack/Heap (Young/Old Gen), ndi G1/ZGC Garbage Collectors',
          'Modern Java: `record` classes, `sealed` interfaces, Pattern Matching, ndi `Optional<T>`',
          'Collections (`HashMap` hashCode/equals contract, `ConcurrentHashMap`, `TreeMap`)',
          'Virtual Threads (`Executors.newVirtualThreadPerTaskExecutor()`) & CompletableFuture pipelines'
        ],
        topicsEn: [
          'JVM ClassLoader, JIT Compilation, Heap Generations, and G1/ZGC Tuning',
          'Modern Java 21: Immutable `record`, `sealed` Hierarchies, Pattern Matching, and `Optional`',
          'Collections Internals (`equals`/`hashCode` contract, `ConcurrentHashMap`, Streams Collectors)',
          'High-Throughput I/O with Virtual Threads (Project Loom) and `CompletableFuture`'
        ]
      }
    ],
    extraModules: PROGRAMMING_OTHER_PATCHES.java.extraModules,
    extraLessons: [
      createLesson({
        slug: 'java-collections-and-records',
        title: 'Senior Mastery: JVM Contracts, Immutable Records & Streams Architecture',
        titleEn: 'Senior Mastery: JVM Contracts, Immutable Records & Streams Architecture',
        level: 'Professional',
        duration: '28 min',
        sandboxType: 'java',
        introduction:
          'Mu Java ya mabanki ndi makampani akuluakulu, kudziwa `equals()` vs `hashCode()`, `ConcurrentHashMap`, ndi `Optional` kumapewa bugs zofala za NullPointerException ndi race conditions.',
        introEn:
          'Production Java architectures rely on strict `equals`/`hashCode` contracts for HashMaps, immutable data-carrier `record` types, and explicit `Optional` handling instead of silent nulls.',
        objectives: ['Kumvetsa `equals()`/`hashCode()` contract.', 'Kugwiritsa ntchito immutable objects pa multi-threaded services.'],
        objectivesEn: ['Uphold the `equals`/`hashCode` invariant in collections.', 'Model immutable DTOs safely for concurrent services.'],
        prerequisites: ['Java Classes & OOP Basics'],
        explanationSections: [{ heading: 'The hashCode/equals Contract', body: 'Ngati ma objects awiri ali `a.equals(b) == true`, ndiye kuti `a.hashCode()` IYENERA kufanana ndi `b.hashCode()`. Mukaphwanya lamuloli, `HashMap` sidzapeza key yanu!', bodyEn: 'If `a.equals(b)` is true, their `hashCode()` integers MUST match; otherwise `HashMap` and `HashSet` lose entries across buckets.' }],
        terminology: [{ term: 'Record (Java)', english: 'Java Immutable Record', chichewa: 'Class yachidule ya Java yomwe imapanga fields zosasinthika, equals, ndi hashCode yokha.' }],
        syntaxNotes: 'public record InvoiceDto(String id, int amountMwk) {}',
        codeExample: `public class BankLedger {
  public static void main(String[] args) {
    String account = "LLW-00192";
    int balanceMwk = 425000;
    int depositMwk = 75000;
    System.out.println("Account: " + account);
    System.out.println("Updated Balance MWK: " + (balanceMwk + depositMwk));
  }
}`,
        lineByLine: [{ line: 'balanceMwk + depositMwk', meaning: 'Ikufanizira atomic account update calculation.' }],
        expectedOutput: `Account: LLW-00192
Updated Balance MWK: 500000`,
        practicalDemo: { scenarioTitle: 'Fee Calculation Guard', steps: ['Tsimikizirani kuti fee siyochepera zero.'], code: `int transfer = 50000;\nint fee = 500;\nSystem.out.println("Net Debited: " + (transfer + fee));` },
        commonMistakes: ['Kugwiritsa ntchito `==` poyerekeza ma `String` m’malo mwa `.equals()`.'],
        troubleshooting: [{ symptom: 'NullPointerException pa API response', cause: 'Unboxing null `Integer` kapena call pa null object.', fix: 'Gwiritsani ntchito `Objects.requireNonNull()` kapena `Optional.ofNullable()`.' }],
        exercises: [{ prompt: 'Sinthanitsani depositMwk kukhala 125000 ndi kuyesa total.', solution: `int balanceMwk = 425000;\nint depositMwk = 125000;\nSystem.out.println("Total: " + (balanceMwk + depositMwk));` }],
        quiz: [{ question: 'Chifukwa chiyani sitiyenera kugwiritsa ntchito `==` poyerekeza Strings awiri mu Java?', options: ['Syntax error', '`==` imayerekeza memory references, osati zilembo zomwe zili mkati (.equals)', 'Imachotsa RAM'], correctIndex: 1, explanation: 'Always use `.equals()` for String value equality in Java.' }],
        assessment: { title: 'Concurrency Readiness', prompt: 'Fotokozani ubwino wa Java 21 Virtual Threads pa microservice yomwe ikuchita database calls zambiri.', passingCriteria: ['Lightweight non-OS-blocking concurrency for I/O-bound workloads'] },
        furtherReading: ['Oracle Java Concurrency & Streams Guide'],
        references: [{ label: 'Oracle Java Documentation', url: 'https://docs.oracle.com/en/java/', type: 'Research Reference (Oracle Proprietary)' }]
      })
    ]
  },

  php: {
    en: {
      title: 'PHP 8',
      chichewaTitle: 'PHP 8: Modern Composer, PDO Security & Scalable Backend Engineering',
      tagline: 'Build fast, secure server-side applications, APIs, and Laravel/WordPress backends.',
      description: 'Master PHP 8.3: strict_types, PSR-4 Composer autoloading, PDO prepared statements, Argon2id password hashing, CSRF protection, and OPcache tuning.',
      objectives: ['Enable declare(strict_types=1) and modern PHP 8 types/enums.', 'Secure authentication and SQL queries against OWASP vulnerabilities.'],
      prerequisites: ['HTML Forms & Basics']
    },
    expertPillars: [
      {
        pillarNy: '1. Modern PHP 8.3, Security & Production Architecture',
        pillarEn: '1. Modern PHP 8.3, Security & Production Architecture',
        topicsNy: [
          '`declare(strict_types=1)`, Union Types, Constructor Property Promotion, ndi Backed `enum`s',
          'Composer Dependency Management, PSR-4 Autoloading, ndi PSR-12 coding standards',
          'PDO Prepared Statements (`ATTR_EMULATE_PREPARES => false`), `password_hash(..., PASSWORD_ARGON2ID)`',
          'PHP-FPM workers, OPcache JIT bytecode caching, ndi CSRF / Session fixation defense'
        ],
        topicsEn: [
          '`declare(strict_types=1)`, Union/Intersection Types, Constructor Property Promotion, and Enums',
          'Composer PSR-4 Autoloading, Namespaces, Dependency Injection Containers, and PHPStan static analysis',
          'PDO Parameterized Queries (`EMULATE_PREPARES=false`), `password_hash`/`password_verify`, and CSRF tokens',
          'PHP-FPM Pool Tuning, OPcache Bytecode Caching, and Async Queue Workers'
        ]
      }
    ],
    extraModules: PROGRAMMING_OTHER_PATCHES.php.extraModules,
    extraLessons: [
      createLesson({
        slug: 'php-security-and-modern-types',
        title: 'Senior Mastery: PDO Prepared Statements, Password Hashing & Modern PHP 8',
        titleEn: 'Senior Mastery: PDO Prepared Statements, Password Hashing & Modern PHP 8',
        level: 'Professional',
        duration: '26 min',
        sandboxType: 'php',
        introduction:
          'PHP yamakono (PHP 8.3) ili ndi strict types, Composer PSR-4, komanso chitetezo champhamvu ngati tikugwiritsa ntchito PDO prepared statements ndi `password_hash()`.',
        introEn:
          'Modern PHP 8 pairs strict typing and PSR-4 architecture with rock-solid security defaults—using non-emulated PDO prepared statements and built-in password hashing APIs.',
        objectives: ['Kupewa SQL injection pogwiritsa ntchito PDO placeholders (`:id`).', 'Kuteteza HTML output pogwiritsa ntchito `htmlspecialchars()`.'],
        objectivesEn: ['Parameterize SQL queries safely with PDO placeholders.', 'Prevent Stored/Reflected XSS with context-aware escaping.'],
        prerequisites: ['PHP Variables & Syntax'],
        explanationSections: [{ heading: 'Never Interpolate User Input Into SQL or HTML', body: 'Musayike `$_POST["email"]` mwachindunji mkati mwa SQL string kapena HTML. Gwiritsani ntchito `$stmt->execute(["email" => $email])` ku database ndi `htmlspecialchars($str, ENT_QUOTES, "UTF-8")` ku browser.', bodyEn: 'Never concatenate user input into SQL or unescaped HTML templates. Always bind parameters via PDO and escape output with `htmlspecialchars(..., ENT_QUOTES, "UTF-8")`.' }],
        terminology: [{ term: 'PSR-4', english: 'Autoloading Standard', chichewa: 'Lamulo la PHP lopezera ma classes mwachangu pogwiritsa ntchito Composer namespaces.' }],
        syntaxNotes: '$stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");',
        codeExample: `<?php
$user = "kondwani@softkhlome.mw";
$sanitized = $user;
$taxRate = 16;
echo "Verified Account: " . $sanitized;
echo "VAT Percent Active: " . $taxRate;
?>`,
        lineByLine: [{ line: '$sanitized = $user;', meaning: 'Mu production PHP timadutsa input kudzera mu `filter_var($user, FILTER_VALIDATE_EMAIL)`.' }],
        expectedOutput: `Verified Account: kondwani@softkhlome.mw
VAT Percent Active: 16`,
        practicalDemo: { scenarioTitle: 'Invoice Total Calculation', steps: ['Werengerani total ya PHP backend receipt.'], code: `<?php\n$base = 50000;\n$fee = 2500;\necho "Server Total MWK: " . ($base + $fee);\n?>` },
        commonMistakes: ['Kusunga ma passwords ndi MD5 kapena SHA1 m’malo mwa `password_hash()`.'],
        troubleshooting: [{ symptom: 'PDO still vulnerable to edge-case encoding injections', cause: 'ATTR_EMULATE_PREPARES ndi TRUE mwachisawawa.', fix: 'Ikani `PDO::ATTR_EMULATE_PREPARES => false`.' }],
        exercises: [{ prompt: 'Sinthanitsani $fee kukhala 4000 ndikusindikiza total yatsopano.', solution: `<?php\n$base = 50000;\n$fee = 4000;\necho "Total: " . ($base + $fee);\n?>` }],
        quiz: [{ question: 'Ndi function iti yoyenera kusunga ma passwords a ogwiritsa ntchito mu PHP 8?', options: ['md5($pw)', 'password_hash($pw, PASSWORD_DEFAULT)', 'base64_encode($pw)'], correctIndex: 1, explanation: 'password_hash() uses strong salted bcrypt/Argon2 adaptive hashing.' }],
        assessment: { title: 'PHP Production Checklist', prompt: 'Fotokozani ntchito ya OPcache ndi Composer PSR-4 pa production server.', passingCriteria: ['Bytecode RAM caching and automatic namespace class loading'] },
        furtherReading: ['PHP The Right Way & Official PDO Docs'],
        references: [{ label: 'PHP Manual: PDO & Password Hashing', url: 'https://www.php.net/manual/en/book.pdo.php', type: 'Technical Reference (CC BY 3.0)' }]
      })
    ]
  }
}
