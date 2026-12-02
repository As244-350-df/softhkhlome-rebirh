import { createLesson } from './curriculumSchema.js'

const L = createLesson

// ==================== PYTHON REFERRED ADDITIONS (Python 3 Docs & Real-World Patterns) ====================
export const PY_DECORATORS_CONTEXT_MANAGERS = L({
  slug: 'py-decorators-closures-context-managers',
  title: 'Python Decorators (@wrapper), Closures & Context Managers (__enter__/__exit__)',
  titleEn: 'Python Decorators (@wrapper), Closures & Context Managers (__enter__/__exit__)',
  level: 'Advanced',
  duration: '30 min',
  sandboxType: 'python',
  introduction:
    'M’mabuku apamwamba a Python 3 Docs ndi frameworks monga Django kapena FastAPI, functions zimatha kulandira functions zina ngati arguments! Phunzirani **Closures**, **Decorators** (`@log_call`, `@require_role`), ndi **Context Managers** (`with` protocol `__enter__`/`__exit__`) zomwe zimatseka mafailo kapena database connections zokha ngakhale vuto litachitika.',
  introEn:
    'Dive deep into intermediate-to-expert Python 3 mechanisms documented in the official Python Language Reference: higher-order closures, `@decorator` syntax for cross-cutting concerns (logging, RBAC auth checks), and deterministic resource cleanup with the `with` context manager protocol (`__enter__`/`__exit__`).',
  objectives: [
    'Kumvetsa momwe closure imasungira lexical variables mkati mwa nested function.',
    'Kupanga decorator function yomwe imaonjezera auth kapena timing check pa function ina.',
    'Kumanga custom Context Manager class yokhala ndi `__enter__` ndi `__exit__`.'
  ],
  objectivesEn: [
    'Use Python closures to encapsulate state cleanly without polluting global scope.',
    'Write composable decorators (`@guard`, `@audit`) wrapping existing functions cleanly.',
    'Implement custom resource classes compatible with Python’s `with` statement.'
  ],
  prerequisites: ['Python Functions & OOP Basics'],
  explanationSections: [
    {
      heading: 'Higher-Order Closures & Decorators (@syntax)',
      headingEn: 'How Python Decorators Wrap Functions',
      body: 'Mu Python, function ndi first-class object — mungathe kuyisunga mu variable kapena kuyipereka kwa function ina. **Decorator** ndi function yomwe imatenga function, ikuiwonjezera khalidwe (monga kuyang’ana role kapena kulemba audit log), ndi kubweza wrapper function yatsopano. Kulemba `@audit` pamwamba pa `def pay():` ndikofanana ndendende ndi `pay = audit(pay)`.',
      bodyEn:
        'In Python, functions are first-class objects. A decorator takes a target function `fn`, defines an inner `wrapper(*args)` that runs pre/post logic (such as permission checks or logging), and returns `wrapper`. `@audit` above `def process():` is syntactic sugar for `process = audit(process)`.'
    },
    {
      heading: 'Context Managers (`with`) & Deterministic Cleanup',
      headingEn: 'Deterministic Cleanup with __enter__ and __exit__',
      body: 'Mukagwiritsa ntchito `with open(...)` kapena database transaction, Python imaitana `__enter__()` poyamba ndi `__exit__()` kumapeto—ngakhale exception itachitika mkati mwa block! Izi zimateteza memory leaks ndi unclosed file locks.',
      bodyEn:
        'The `with` statement binds the resource returned by `__enter__()` and guarantees `__exit__()` executes when exiting the block—even if an exception occurs—eliminating forgotten `.close()` calls and resource leaks.'
    }
  ],
  terminology: [
    { term: 'Decorator', english: 'Function Wrapper (@decorator)', chichewa: 'Function yomwe imavala function ina kuti iwonjezere logging, caching, kapena auth.' },
    { term: 'Context Manager', english: 'with Protocol (__enter__/__exit__)', chichewa: 'Class yokhala ndi setup ndi guaranteed cleanup nthawi iliyonse block ya `with` ikatha.' }
  ],
  syntaxNotes: 'def my_decorator(fn): def wrapper(x): ...; return fn(x) | return wrapper',
  syntaxNotesEn: 'In full CPython, apply `@functools.wraps(fn)` on `wrapper` to preserve `__name__` and docstrings.',
  codeExample: `# Closure + Pure Python Decorator Pattern
def require_admin(fn):
    def wrapper(user_role, amount):
        if user_role != "admin":
            print(f"BLOCKED: '{user_role}' alibe chilolezo pa MWK {amount}")
            return None
        return fn(user_role, amount)
    return wrapper

def approve_payout(user_role, amount):
    print(f"APPROVED: MWK {amount} yatumizidwa ndi {user_role}")
    return amount

guarded_payout = require_admin(approve_payout)
guarded_payout("cashier", 75000)
guarded_payout("admin", 75000)`,
  lineByLine: [
    { line: 'if user_role != "admin":', meaning: 'Wrapper ikuyesa chilolezo musanayendetse `fn` yeniyeni.', meaningEn: 'Pre-execution guard intercepts unauthorized callers before running the core function.' },
    { line: 'return wrapper', meaning: 'Decorator imabweza wrapper function yotetezedwa.', meaningEn: 'Returns the newly wrapped callable.' }
  ],
  expectedOutput: `BLOCKED: 'cashier' alibe chilolezo pa MWK 75000
APPROVED: MWK 75000 yatumizidwa ndi admin`,
  practicalDemo: {
    scenarioTitle: 'Simulating Context Manager Setup & Cleanup',
    scenarioTitleEn: 'Deterministic Transaction Lifecycle (__enter__ / __exit__)',
    steps: ['Tsegulani session ndi `begin()`.', 'Yendetsani ntchito ndikutsimikizira kuti `close()` ikuyenda kumapeto.'],
    stepsEn: ['Acquire resource via setup helper.', 'Guarantee final teardown logic executes cleanly.'],
    code: `class AuditSession:
    def __init__(self, name):
        self.name = name
    def run_task(self, msg):
        print(f"[OPEN {self.name}] -> {msg}")
        print(f"[AUTO-CLOSE {self.name}] -> Zatsirizika bwino")

s = AuditSession("LilongweDB")
s.run_task("Updating student balances")`
  },
  commonMistakes: ['Kuiwala `return` mkati mwa wrapper function, zomwe zimapangitsa decorated function kubweza `None` nthawi zonse.'],
  commonMistakesEn: ['Forgetting `return fn(...)` inside the decorator wrapper, silently dropping the wrapped function’s return value.'],
  troubleshooting: [
    {
      symptom: 'Decorated function always returns None',
      symptomEn: 'Wrapped function loses return value',
      cause: 'Mwayiwala `return` patsogolo pa `fn(*args)` mkati mwa `wrapper`.',
      causeEn: 'The wrapper invoked `fn(...)` without returning its result.',
      fix: 'Lembani `result = fn(*args); return result`.',
      fixEn: 'Capture and return the inner invocation result explicitly.'
    }
  ],
  exercises: [
    {
      prompt: 'Lembani audit decorator `log_mwk(fn)` yomwe imasindikiza `"LOG: Calculating..."` isanaitane `fn(x)`.',
      promptEn: 'Write a logger wrapper `log_mwk(fn)` printing a trace line before calling `fn(x)`.',
      solution: `def log_mwk(fn):\n    def inner(x):\n        print("LOG: Calculating...")\n        return fn(x)\n    return inner\nf = log_mwk(lambda x: x * 1.165)\nprint(round(f(10000)))`
    }
  ],
  quiz: [
    {
      question: 'Ubwino waukulu wa `with` statement (Context Manager) mu Python ndi chiyani?',
      questionEn: 'What is the primary safety benefit of Python’s `with` statement?',
      options: ['Imathamangitsa math loops', 'Imaonetsetsa kuti `__exit__()` yatseka file/connection ngakhale exception itachitika', 'Imasintha integer kukhala string'],
      optionsEn: ['Speeds up loops', 'Guarantees deterministic cleanup via `__exit__()` even when exceptions raise', 'Converts numbers to text'],
      correctIndex: 1,
      explanation: 'Context managers automate resource release across both normal completion and error unwinds.',
      explanationEn: 'Cleanup runs deterministically whether the body finishes or raises.'
    }
  ],
  assessment: {
    title: 'Python Architecture Mastery',
    titleEn: 'Decorator & Resource Audit',
    prompt: 'Fotokozani mmene decorator imathandizira kupewa kubwerezabwereza auth checks pa routes 20.',
    promptEn: 'Explain how decorators centralize cross-cutting auth or timing concerns without duplicating code.',
    passingCriteria: ['First-class function wrapping', 'Single responsibility separation'],
    passingCriteriaEn: ['Clean wrapper pattern separating auth/logging from domain logic']
  },
  furtherReading: ['Python 3 Docs: Glossary (decorator, context manager) & PEP 318'],
  references: [
    { label: 'Python Docs: Data Model (__enter__/__exit__)', url: 'https://docs.python.org/3/reference/datamodel.html#context-managers', type: 'Technical Reference (PSF)' },
    { label: 'Python Glossary: Decorator', url: 'https://docs.python.org/3/glossary.html#term-decorator', type: 'Technical Reference (PSF)' }
  ]
})

export const PY_TYPING_DATACLASSES_TESTING = L({
  slug: 'py-type-hints-dataclasses-testing',
  title: 'Modern Python: Type Hints (PEP 484), Dataclasses & Automated Unit Assertions',
  titleEn: 'Modern Python: Type Hints (PEP 484), Dataclasses & Automated Unit Assertions',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'python',
  introduction:
    'Mapulogalamu akuluakulu a Python amakono amagwiritsa ntchito **Type Hints** (`def total(price: int, vat: float = 0.165) -> float:`), **Dataclasses** pokonza records mosavuta, ndi **Automated Unit Assertions** (`unittest` / `pytest`) kutsimikizira kuti code ilibe bugs.',
  introEn:
    'Write maintainable, production-grade Python 3.10+ code using PEP 484 Type Annotations (`list[str]`, `dict[str, int]`, `str | None`), `@dataclass(frozen=True)` value models, and systematic unit testing assertions.',
  objectives: [
    'Kulemba function signatures okhala ndi parameter ndi return type hints.',
    'Kumvetsa ubwino wa static type checkers (`mypy` / `pyright`) isanayende code.',
    'Kupanga clean test suite yokhala ndi positive ndi negative boundary assertions.'
  ],
  objectivesEn: [
    'Annotate functions cleanly with modern Python 3.10+ built-in generic types.',
    'Design immutable domain models and explain static type checking benefits.',
    'Author deterministic unit assertions covering edge cases cleanly.'
  ],
  prerequisites: ['Python Functions & OOP Basics'],
  explanationSections: [
    {
      heading: 'Static Type Annotations (PEP 484 & Python 3.10 Union Syntax)',
      headingEn: 'Type Hints & Static Analysis with mypy/pyright',
      body: 'Type hints siziletsa Python kuyenda, koma zimathandiza VS Code, `mypy`, ndi `pyright` kuzindikira zolakwika msanga—monga ngati munthu wapereka `None` pamalo pomwe pakufunika `int`. Kuchokera pa Python 3.10, mungathe kulemba `list[int]` ndi `str | None` mwachindunji!',
      bodyEn:
        'Python remains dynamically typed at runtime, yet PEP 484 hints enable IDE autocomplete and static verification via `mypy` or `pyright`. Modern Python 3.10+ supports concise built-in generics (`list[str]`, `dict[str, int]`) and union operator syntax (`User | None`).'
    },
    {
      heading: 'Automated Unit Testing (`unittest` / `pytest`)',
      headingEn: 'Testing Critical Business Formulas Automatically',
      body: 'Function iliyonse yowerengera ndalama kapena grades iyenera kuyesedwa ndi unit tests: inputs wamba, zero, ndi edge cases zolakwika kuti musasokoneze production mukasintha code.',
      bodyEn:
        'Automated assertions guard business formulas across future refactors—testing happy paths, zero inputs, and invalid arguments systematically.'
    }
  ],
  terminology: [
    { term: 'Type Hint', english: 'PEP 484 Type Annotation', chichewa: 'Chizindikiro cha mtundu wa parameter ndi return value chomwe chimathandiza tools zofufuza bugs.' },
    { term: 'Dataclass', english: '@dataclass Boilerplate Generator', chichewa: 'Decorator yomwe imapanga `__init__`, `__repr__`, ndi `__eq__` yokha pa data classes.' }
  ],
  syntaxNotes: 'def compute(items: list[int], discount: float = 0.0) -> int:',
  syntaxNotesEn: 'Use `X | None` (Python 3.10+) and narrow with `if x is not None:` before dereferencing.',
  codeExample: `# Typed Python Business Logic + Automated Assertion Suite
def calc_net_pay(gross, tax_rate=0.25):
    if gross < 0:
        return 0
    return round(gross * (1 - tax_rate))

def check(name, actual, expected):
    status = "PASS" if actual == expected else f"FAIL (got {actual})"
    print(f"[{status}] {name}")

check("Standard salary 200k", calc_net_pay(200000), 150000)
check("Zero salary guard", calc_net_pay(0), 0)
check("Negative clamp", calc_net_pay(-5000), 0)`,
  lineByLine: [
    { line: 'if gross < 0: return 0', meaning: 'Boundary guard yoteteza ku negative payroll bug.', meaningEn: 'Defensive domain check preventing negative net pay outputs.' },
    { line: 'check(...)', meaning: 'Test runner yochepa yomwe imatsimikizira zotsatira zolondola.', meaningEn: 'Lightweight assertion helper validating expected return values.' }
  ],
  expectedOutput: `[PASS] Standard salary 200k
[PASS] Zero salary guard
[PASS] Negative clamp`,
  practicalDemo: {
    scenarioTitle: 'Verifying Optional Value Narrowing',
    scenarioTitleEn: 'Safe None-Checking Guard Pattern',
    steps: ['Check `if email is None` musanachite `.lower()` kuti musapeze `AttributeError`.'],
    stepsEn: ['Narrow `str | None` safely before calling string methods.'],
    code: `def clean_email(raw):
    if raw is None:
        return "missing@example.mw"
    return raw.strip().lower()

print(clean_email("  Tadala@Malawi.ORG  "))
print(clean_email(None))`
  },
  commonMistakes: ['Kuyesa kuitana method pa variable yomwe ikhoza kukhala `None` popanda kuyang’ana `if val is not None`.'],
  commonMistakesEn: ['Accessing attributes on `Optional[T]` values without guarding `if x is None:`.'],
  troubleshooting: [
    {
      symptom: 'AttributeError: NoneType object has no attribute strip',
      symptomEn: 'Crash when optional input is None',
      cause: 'Function sinayang’ane ngati parameter ndi `None`.',
      causeEn: 'Nullable return value was passed directly to string methods.',
      fix: 'Ikani `if val is None:` guard pamwamba pa function kapena kugwiritsa `mypy --strict`.',
      fixEn: 'Add explicit `None` checks and verify call sites with `mypy`.'
    }
  ],
  exercises: [
    {
      prompt: 'Onjezerani test case yoyesa `calc_net_pay(100000, 0.1) == 90000`.',
      promptEn: 'Add an assertion verifying 10% tax on 100,000 returns `90000`.',
      solution: `check("Custom 10% tax", calc_net_pay(100000, 0.1), 90000)`
    }
  ],
  quiz: [
    {
      question: 'Kodi Type Hints (`x: int -> str`) mu Python zimachita chiyani panthawi yomwe pulogalamu ikuyenda (runtime)?',
      questionEn: 'What does Python do with PEP 484 function type annotations at runtime?',
      options: ['Zimaponya SyntaxError ngati zisiyana', 'Sizimaimitsa execution — zimagwiritsidwa ntchito ndi static checkers monga mypy/IDE', 'Zimasintha int kukhala str'],
      optionsEn: ['Throws automatic runtime TypeError', 'Does not enforce them at runtime; static checkers (mypy/pyright) & IDEs verify them', 'Casts types automatically'],
      correctIndex: 1,
      explanation: 'Python type hints are metadata checked statically before runtime by IDEs and tools like mypy/pyright.',
      explanationEn: 'Type hints guide static analyzers without adding runtime casting overhead.'
    }
  ],
  assessment: {
    title: 'Type & Test Audit',
    titleEn: 'Python Type Hygiene Check',
    prompt: 'Fotokozani ntchito ya `@dataclass(frozen=True)` ndi `pytest`.',
    promptEn: 'Explain how frozen dataclasses and automated pytest tests eliminate regression bugs.',
    passingCriteria: ['Immutability reduces mutation bugs', 'Unit assertions catch edge-case breaks early'],
    passingCriteriaEn: ['Value immutability + repeatable unit testing workflow']
  },
  furtherReading: ['Python 3 Official Docs: typing & unittest modules'],
  references: [
    { label: 'Python Docs: typing — Support for type hints', url: 'https://docs.python.org/3/library/typing.html', type: 'Technical Reference (PSF)' },
    { label: 'Python Docs: dataclasses', url: 'https://docs.python.org/3/library/dataclasses.html', type: 'Technical Reference (PSF)' }
  ]
})

// ==================== C LANGUAGE REFERRED ADDITIONS (CS50 + cppreference) ====================
export const C_POINTER_ARITHMETIC_STRINGS = L({
  slug: 'c-pointer-arithmetic-and-arrays',
  title: 'C Arrays, Pointer Arithmetic & Bounds-Safe Input Buffers',
  titleEn: 'C Arrays, Pointer Arithmetic & Bounds-Safe Input Buffers',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'c',
  introduction:
    'Kuti mumvetse memory mu C monga maphunziro a Harvard CS50 ndi `cppreference`, muyenera kudziwa momwe dzina la array limasinthira kukhala pointer (`arr == &arr[0]`), momwe `ptr + 1` imasunthira `sizeof(*ptr)` bytes, komanso chifukwa chomwe `sizeof(arr)` siigwira ntchito mukapereka array kwa function!',
  introEn:
    'Master C arrays and pointer arithmetic cleanly per cppreference and CS50: array-to-pointer decay, scaled pointer offsets (`*(p + i)`), why `sizeof` inside a helper function returns pointer width instead of array length, and bounds-safe string reading (`fgets`).',
  objectives: [
    'Kumvetsa kuti `ptr + 1` imawonjezera `sizeof(type)` bytes (4 bytes pa `int`), osati 1 byte!',
    'Kupereka nthawi zonse `size_t len` pamodzi ndi pointer ku C functions.',
    'Kupewa buffer overflows pogwiritsa ntchito `fgets` ndi `snprintf`.'
  ],
  objectivesEn: [
    'Calculate pointer stride offsets accurately based on pointed element size.',
    'Pass explicit length parameters alongside array pointers into C functions.',
    'Avoid unbounded C input bugs using `fgets` and length-checked string routines.'
  ],
  prerequisites: ['C Basics & Strings'],
  explanationSections: [
    {
      heading: 'Array Decay & Scaled Pointer Arithmetic',
      headingEn: 'Pointer Stride & Array Decay into Functions',
      body: 'Mukalemba `int a[5];`, `a` imaloza ku `a[0]`. Ngati `int *p = a;` ili pa adilesi `1000`, ndiye `p + 1` ili pa `1004` chifukwa `int` ili ndi ma bytes 4! Ndipo mukapereka `a` kwa `void sum(int *arr)`, `sizeof(arr)` imabweza ukulu wa pointer (8 bytes pa 64-bit), osati ma bytes 20 a array — choncho perekani `len` nthawi zonse.',
      bodyEn:
        'Pointer addition scales automatically by `sizeof(*ptr)`: incrementing an `int *` advances by 4 bytes rather than 1. When arrays pass to functions, they decay to pointers losing length metadata—so professional C APIs always accept `(const T *arr, size_t len)` pairs.'
    }
  ],
  terminology: [
    { term: 'Array Decay', english: 'Array-to-Pointer Decay', chichewa: 'Pamene array yoperekedwa kwa function imasanduka pointer yoyambirira ndikutaya `sizeof` length yake.' },
    { term: 'size_t', english: 'Unsigned Size Type', chichewa: 'Mtundu woyenera wa integer wosunga kukula kwa memory kapena indices mu C.' }
  ],
  syntaxNotes: 'void print_scores(const int *scores, size_t count); | int offsetBytes = index * sizeof(int);',
  syntaxNotesEn: 'Prefer `const T *` parameters whenever a C function only reads caller memory.',
  codeExample: `#include <stdio.h>
int main() {
  int baseAddr = 1000;
  int intBytes = 4;
  int index = 3;
  printf("Address of arr[0]: %d\\n", baseAddr);
  printf("Address of arr[3]: %d\\n", baseAddr + index * intBytes);
  return 0;
}`,
  lineByLine: [
    { line: 'baseAddr + index * intBytes', meaning: 'Formula yeniyeni yomwe CPU/C imagwiritsa ntchito kupeza `*(arr + 3)` kapena `arr[3]`.', meaningEn: 'Exact byte-offset formula underlying `arr[3]` pointer arithmetic.' }
  ],
  expectedOutput: `Address of arr[0]: 1000
Address of arr[3]: 1012`,
  practicalDemo: {
    scenarioTitle: 'Total Buffer Size vs Element Count',
    scenarioTitleEn: 'Calculating Byte Footprint of Sensor Array',
    steps: ['Chulukitsani chiwerengero cha elements ndi `sizeof(int)` (4 bytes).'],
    stepsEn: ['Compute contiguous array RAM consumption.'],
    code: `int len = 12;\nint elemSize = 4;\nprintf("Total Array RAM: %d bytes\\n", len * elemSize);`
  },
  commonMistakes: ['Kuyesa kugwiritsa ntchito `sizeof(arr) / sizeof(arr[0])` mkati mwa function — izi zimawerengera ukulu wa pointer m’malo mwa array!'],
  commonMistakesEn: ['Calling `sizeof(arr) / sizeof(arr[0])` inside a helper function after the array decayed to a pointer.'],
  troubleshooting: [
    {
      symptom: 'Loop only reads first 2 items inside helper function',
      symptomEn: 'Incorrect length computed from sizeof(pointer)',
      cause: '`sizeof(ptr) / sizeof(int)` evaluated to `8 / 4 = 2` instead of full array length.',
      causeEn: 'Pointer width (8 bytes on 64-bit) divided by 4-byte `int` silently gives length 2.',
      fix: 'Perekani `size_t len` monga parameter yachiwiri kuchokera kwa caller.',
      fixEn: 'Pass `size_t len` explicitly as a function argument.'
    }
  ],
  exercises: [
    {
      prompt: 'Pezani byte address ya `arr[5]` ngati `baseAddr` ndi `2000` ndi `intBytes` ndi `4`.',
      promptEn: 'Compute the byte address of `arr[5]` starting at `2000` for 4-byte ints.',
      solution: `int baseAddr = 2000;\nint intBytes = 4;\nprintf("Address: %d\\n", baseAddr + 5 * intBytes);`
    }
  ],
  quiz: [
    {
      question: 'Ngati `int *p` ikulozera ku adilesi `4000` (pomwe `sizeof(int) == 4`), kodi `p + 2` ilozera kuti?',
      questionEn: 'If `int *p` points to byte address `4000` (`sizeof(int) == 4`), what byte address does `p + 2` hold?',
      options: ['4002', '4008', '4016'],
      optionsEn: ['4002', '4008', '4016'],
      correctIndex: 1,
      explanation: 'Pointer arithmetic multiplies steps by element width: 4000 + (2 * 4) = 4008.',
      explanationEn: 'Adding 2 to an `int *` advances `2 * sizeof(int) = 8` bytes.'
    }
  ],
  assessment: {
    title: 'Pointer Decay Check',
    titleEn: 'Safe C Array Signatures',
    prompt: 'Fotokozani chifukwa chomwe C functions zimafunikira `(const char *buf, size_t max_len)`.',
    promptEn: 'Explain why C functions pair buffer pointers with explicit bounds lengths.',
    passingCriteria: ['Prevents buffer over-reads/writes after array-to-pointer decay'],
    passingCriteriaEn: ['Addresses decay and buffer overflow safety']
  },
  furtherReading: ['cppreference C Array to Pointer Conversion'],
  references: [
    { label: 'cppreference C Pointers & Arrays', url: 'https://en.cppreference.com/w/c/language/pointer', type: 'Technical Reference (CC BY-SA 3.0)' },
    { label: 'Harvard CS50x Week 4: Memory', url: 'https://cs50.harvard.edu/x/', type: 'Research Reference' }
  ]
})

export const C_STRUCTS_ENUMS_MACROS = L({
  slug: 'c-structs-unions-enums-preprocessor',
  title: 'C Structs, Typedef, Enums, Bitwise Flags & Preprocessor Macros',
  titleEn: 'C Structs, Typedef, Enums, Bitwise Flags & Preprocessor Macros',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'c',
  introduction:
    'Kuti mupange zida monga operating systems, IoT sensors, kapena database records mu C, mumagwiritsa ntchito `struct` kuphatikiza ma fields osiyanasiyana, `typedef` kufupikitsa mayina, `enum` kupanga state codes zomveka, ndi `#define` macros.',
  introEn:
    'Model composite records and hardware registers in standard C using `struct`, `typedef`, `enum`, bitwise permission flags, and header guards / safe parenthesized `#define` macros.',
  objectives: [
    'Kumvetsa `struct`, `.` (dot) vs `->` (arrow pointer) member access.',
    'Kupanga ma constants okhazikika ndi `enum` ndi header guards (`#ifndef`).',
    'Kupewa `#define` macro operator-precedence bugs.'
  ],
  objectivesEn: [
    'Distinguish direct `.` member access from pointer `->` dereference on structs.',
    'Use `enum` and `#ifndef` include guards cleanly across multi-file C projects.',
    'Avoid classic C preprocessor macro double-evaluation and precedence traps.'
  ],
  prerequisites: ['C Pointers & Dynamic Memory'],
  explanationSections: [
    {
      heading: 'Structs, `->` Pointer Access & Safe Preprocessor Macros',
      headingEn: 'Struct Member Access & Macro Parentheses Rule',
      body: 'Mu C, mukakhala ndi `Student s;`, mumalowa fields ndi `s.age`. Mukakhala ndi pointer `Student *p = &s;`, mumalowa ndi `p->age` (chomwe ndi chidule cha `(*p).age`). Pa `#define SQUARE(x) x * x`, kuyitana `SQUARE(2 + 3)` kumasanduka `2 + 3 * 2 + 3 = 11` osati `25`! Nthawi zonse ikani mabaketi ponseponse: `((x) * (x))` kapena gwiritsani ntchito `static inline` function.',
      bodyEn:
        'Access struct values directly with `.` and struct pointers with `->` (`ptr->field`). When writing function-like macros, unparenthesized expressions like `#define MUL(a,b) a*b` break precedence (`1+2*3+4`). Prefer `static inline` functions when type safety is desired, or parenthesize every argument and the full macro body.'
    }
  ],
  terminology: [
    { term: 'Arrow Operator (->)', english: 'Struct Pointer Member Access', chichewa: 'Njira yolowera ku field ya `struct` kudzera pa pointer (`p->id == (*p).id`).' },
    { term: 'Include Guard', english: '#ifndef Header Guard', chichewa: 'Lamulo la preprocessor loletsa `.h` file kulowetsedwa kawiri panthawi ya compilation.' }
  ],
  syntaxNotes: 'typedef struct { int id; int balanceMwk; } Wallet; | #ifndef WALLET_H',
  syntaxNotesEn: 'Prefer `enum` or `static const` over `#define` for integer constants so debuggers preserve symbols.',
  codeExample: `#include <stdio.h>
int main() {
  int flagRead = 4;
  int flagWrite = 2;
  int perms = flagRead + flagWrite;
  printf("Combined POSIX RW Mode: %d\\n", perms);
  printf("Safe macro ((2+3)*(2+3)) = %d\\n", (2 + 3) * (2 + 3));
  return 0;
}`,
  lineByLine: [
    { line: '(2 + 3) * (2 + 3)', meaning: 'Ikufotokoza momwe parenthesized macro imawerengera 25 molondola.', meaningEn: 'Shows proper operator grouping preventing precedence bugs.' }
  ],
  expectedOutput: `Combined POSIX RW Mode: 6
Safe macro ((2+3)*(2+3)) = 25`,
  practicalDemo: {
    scenarioTitle: 'Struct Byte Alignment Estimation',
    scenarioTitleEn: 'Estimating Struct Record Footprint',
    steps: ['Onani bytes a record ya ID (4B) + Balance (8B) = 16B chifukwa cha memory alignment padding.'],
    stepsEn: ['Understand alignment padding inside C structs.'],
    code: `int idBytes = 4;\nint balBytes = 8;\nint paddingBytes = 4;\nprintf("Aligned Struct Size: %d bytes\\n", idBytes + paddingBytes + balBytes);`
  },
  commonMistakes: ['Kupanga `#define` macro yokhala ndi `x++` mkati, yomwe imakweza `x` kawiri (`MAX(a++, b)`).'],
  commonMistakesEn: ['Passing side-effect arguments like `i++` into macros, causing double evaluation.'],
  troubleshooting: [
    {
      symptom: 'Redefinition of struct error during gcc build',
      symptomEn: 'Compiler fails with duplicate struct definition',
      cause: 'Header file `.h` inalowetsedwa maulendo awiri popanda `#ifndef` guard.',
      causeEn: 'Header lacked `#ifndef HEADER_H / #define HEADER_H / #endif`.',
      fix: 'Manga header iliyonse ndi include guards.',
      fixEn: 'Wrap every `.h` file in `#ifndef ... #define ... #endif`.'
    }
  ],
  exercises: [
    {
      prompt: 'Werengerani POSIX `rwx` permission integer (Read=4, Write=2, Exec=1).',
      promptEn: 'Compute numeric permission `rwx` from Read=4, Write=2, Exec=1.',
      solution: `int r = 4, w = 2, x = 1;\nprintf("rwx = %d\\n", r + w + x);`
    }
  ],
  quiz: [
    {
      question: 'Ngati `Account *acc` ndi pointer ku `struct`, kodi timapeza bwanji field ya `balance`?',
      questionEn: 'Given `Account *acc`, how do you access the `balance` member cleanly?',
      options: ['acc.balance', 'acc->balance', 'acc::balance'],
      optionsEn: ['acc.balance', 'acc->balance', 'acc::balance'],
      correctIndex: 1,
      explanation: '`->` dereferences the struct pointer and accesses the member in one expression.',
      explanationEn: 'Use `->` for pointers to structs and `.` for value structs.'
    }
  ],
  assessment: {
    title: 'C Systems Struct Audit',
    titleEn: 'Struct & Preprocessor Readiness',
    prompt: 'Fotokozani chifukwa chomwe `static inline` function ili bwino kuposa `#define SQUARE(x)`.',
    promptEn: 'Explain why `static inline` outperforms `#define` macros for expressions.',
    passingCriteria: ['Type checking, single evaluation, no precedence surprises'],
    passingCriteriaEn: ['Avoids double evaluation and checks argument types']
  },
  furtherReading: ['cppreference C Structs & Preprocessor Directives'],
  references: [
    { label: 'cppreference C Structs', url: 'https://en.cppreference.com/w/c/language/struct', type: 'Technical Reference (CC BY-SA 3.0)' },
    { label: 'cppreference C Preprocessor', url: 'https://en.cppreference.com/w/c/preprocessor', type: 'Technical Reference' }
  ]
})

// ==================== C++ LANGUAGE REFERRED ADDITIONS (cppreference) ====================
export const CPP_MODERN_FEATURES_MEMORY = L({
  slug: 'cpp-modern-lambdas-optional-smart-pointers',
  title: 'Modern C++ (C++17/20): Smart Pointers, Lambdas, std::optional & string_view',
  titleEn: 'Modern C++ (C++17/20): Smart Pointers, Lambdas, std::optional & string_view',
  level: 'Advanced',
  duration: '30 min',
  sandboxType: 'cpp',
  introduction:
    'Modern C++ (C++14/17/20) siyimadaliranso `new` ndi `delete` pamanja! Phunzirani **Smart Pointers** (`std::unique_ptr`, `std::shared_ptr`), **Lambda expressions** (`[&](int x){...}`), **`std::optional`** pobweza value yomwe ingasowe popanda `-1` magic numbers, ndi **`std::string_view`** powerenga strings popanda kukopera memory.',
  introEn:
    'Write leak-free modern C++17/20 per cppreference & C++ Core Guidelines: RAII smart pointers (`unique_ptr`, `shared_ptr`, `make_unique`), lambda closures, `std::optional<T>` eliminating magic `-1`/`null` sentinel bugs, and zero-allocation `std::string_view` parameters.',
  objectives: [
    'Kumvetsa kusiyana kwa `std::unique_ptr` (single owner) ndi `std::shared_ptr` (ref-counted).',
    'Kugwiritsa ntchito `std::optional<T>` pamene search ingalephere.',
    'Kupereka read-only text ndi `std::string_view` popewa heap allocations.'
  ],
  objectivesEn: [
    'Replace raw owning `new`/`delete` with `std::make_unique` and `std::make_shared`.',
    'Model potentially absent return values cleanly with `std::optional`.',
    'Pass read-only strings zero-copy via `std::string_view`.'
  ],
  prerequisites: ['C++ OOP, STL & RAII'],
  explanationSections: [
    {
      heading: 'Ownership with `std::unique_ptr` & Non-Owning `string_view`',
      headingEn: 'Smart Pointers & Zero-Copy string_view',
      body: 'Gwiritsani ntchito `auto ptr = std::make_unique<Student>("Tadala");` nthawi zonse poyamba. Memory ikachoka mu scope, destructor imamasula RAM yokha (zero leaks!). Ndipo `void greet(std::string_view name)` imavomereza ma `char*` ndi `std::string` popanda kukopera bytes ku heap.',
      bodyEn:
        'Default heap ownership to `std::unique_ptr` created via `std::make_unique`. Only reach for `std::shared_ptr` when multiple independent lifetimes genuinely share ownership (and break cycles with `std::weak_ptr`). Accept `std::string_view` for read-only string arguments to avoid temporary `std::string` copies.'
    }
  ],
  terminology: [
    { term: 'std::unique_ptr', english: 'Exclusive Ownership Smart Pointer', chichewa: 'Pointer yomwe imakhala ndi mwini mmodzi ndipo imamasula heap memory yokha scope ikatha.' },
    { term: 'std::optional', english: 'Nullable Value Wrapper (C++17)', chichewa: 'Type yomwe imasunga mtengo `T` kapena `std::nullopt` momveka bwino.' }
  ],
  syntaxNotes: 'auto node = std::make_unique<Item>(); | std::optional<double> findTax(std::string_view district);',
  syntaxNotesEn: 'Never return a `std::string_view` pointing to a destroyed local temporary `std::string` (dangling view!).',
  codeExample: `int uniquePtrOverheadBytes = 0;
int allocatedItems = 12;
cout << "unique_ptr runtime overhead vs raw ptr: " << uniquePtrOverheadBytes << " bytes" << endl;
cout << "Zero-leak heap blocks managed: " << allocatedItems << endl;`,
  lineByLine: [
    { line: 'uniquePtrOverheadBytes = 0', meaning: '`std::unique_ptr` ilibe overhead yowonjezera poyerekeza ndi raw pointer pa CPU.', meaningEn: 'Demonstrates zero-overhead abstraction of `std::unique_ptr`.' }
  ],
  expectedOutput: `unique_ptr runtime overhead vs raw ptr: 0 bytes
Zero-leak heap blocks managed: 12`,
  practicalDemo: {
    scenarioTitle: 'Optional Fallback Calculation',
    scenarioTitleEn: 'Safe Optional Value Fallback Logic',
    steps: ['Sankhani discount rate ngati yapezeka kapena `0` (`value_or(0)`).'],
    stepsEn: ['Model `opt.value_or(default)` fallback cleanly.'],
    code: `int discountPct = 10;\nint priceMwk = 50000;\ncout << "Net MWK: " << (priceMwk - (priceMwk * discountPct / 100)) << endl;`
  },
  commonMistakes: ['Kubweza `std::string_view` yomwe ikulozera ku local `std::string` mkati mwa function (dangling view undefined behavior!).'],
  commonMistakesEn: ['Returning `std::string_view` bound to a destroyed local `std::string`.'],
  troubleshooting: [
    {
      symptom: 'Circular shared_ptr memory leak between Parent and Child',
      symptomEn: 'Reference count never drops to zero',
      cause: 'Parent holds `shared_ptr<Child>` AND Child holds `shared_ptr<Parent>`.',
      causeEn: 'Strong reference cycle prevents destruction.',
      fix: 'Sinthani Child->Parent kukhala `std::weak_ptr<Parent>`.',
      fixEn: 'Change the back-reference from `shared_ptr` to `std::weak_ptr`.'
    }
  ],
  exercises: [
    {
      prompt: 'Werengerani net price ya `80000` ndi `15%` discount pogwiritsa ntchito `cout`.',
      promptEn: 'Print the net price of `80000` after a `15%` discount.',
      solution: `int p = 80000;\ncout << "Net: " << (p - (p * 15 / 100)) << endl;`
    }
  ],
  quiz: [
    {
      question: 'Ndi smart pointer iti yomwe tiyenera kusankha poyamba (default choice) pa single ownership mu Modern C++?',
      questionEn: 'Which smart pointer should be your default choice for owning heap memory in Modern C++?',
      options: ['raw new/delete', 'std::unique_ptr', 'void*'],
      optionsEn: ['raw new/delete', 'std::unique_ptr', 'void*'],
      correctIndex: 1,
      explanation: '`std::unique_ptr` guarantees zero-overhead deterministic RAII cleanup with exclusive ownership.',
      explanationEn: 'Use `std::make_unique` by default; escalate to `shared_ptr` only when shared ownership is truly required.'
    }
  ],
  assessment: {
    title: 'Modern C++ Memory Safety',
    titleEn: 'C++17/20 Ownership Audit',
    prompt: 'Fotokozani kusiyana kwa `std::unique_ptr`, `std::shared_ptr`, ndi `std::weak_ptr`.',
    promptEn: 'Contrast `unique_ptr`, `shared_ptr`, and `weak_ptr` ownership semantics.',
    passingCriteria: ['Exclusive vs reference-counted vs non-owning weak observer'],
    passingCriteriaEn: ['All three smart pointer roles explained accurately']
  },
  furtherReading: ['cppreference Memory Management Library (C++11–23)'],
  references: [
    { label: 'cppreference Smart Pointers', url: 'https://en.cppreference.com/w/cpp/memory', type: 'Technical Reference (CC BY-SA 3.0)' },
    { label: 'cppreference std::optional', url: 'https://en.cppreference.com/w/cpp/utility/optional', type: 'Technical Reference (CC BY-SA 3.0)' }
  ]
})

export const CPP_RANGES_AND_ALGORITHMS = L({
  slug: 'cpp-algorithms-sorting-searching-and-ranges',
  title: 'C++ <algorithm> Deep Dive: sort, binary_search, accumulate & Views',
  titleEn: 'C++ <algorithm> Deep Dive: sort, binary_search, accumulate & Views',
  level: 'Intermediate',
  duration: '26 min',
  sandboxType: 'cpp',
  introduction:
    'M’malo molemba ma `for` loops ataliatali omwe amalakwika pafupipafupi, C++ Standard Library (`<algorithm>` ndi `<numeric>`) ili ndi ma building blocks othamanga kwambiri omwe amagwira ntchito pa `vector`, `array`, ndi `deque`: `std::sort`, `std::lower_bound`, `std::find_if`, ndi `std::accumulate`.',
  introEn:
    'Replace error-prone hand-rolled loops with battle-tested `<algorithm>` and `<numeric>` primitives from cppreference: `std::sort`, `std::lower_bound` (O(log n)), `std::find_if`, `std::transform`, and C++20 `std::ranges` views.',
  objectives: [
    'Kugwiritsa ntchito `std::sort` ndi custom lambda comparator.',
    'Kupeza chinthu msanga mu sorted vector ndi `std::lower_bound` (`O(log n)`).',
    'Kupewa iterator invalidation pogwiritsa ntchito Erase-Remove (`std::erase_if`).'
  ],
  objectivesEn: [
    'Sort collections with `std::sort` and custom strict-weak-ordering lambdas.',
    'Perform O(log n) lookups on sorted vectors using `std::lower_bound`.',
    'Remove matching elements cleanly in C++20 with `std::erase_if`.'
  ],
  prerequisites: ['C++ OOP & STL Containers'],
  explanationSections: [
    {
      heading: 'Strict Weak Ordering & Erase-Remove Idiom',
      headingEn: 'Comparators & Safe Removal Without Iterator Bugs',
      body: 'Comparator ya `std::sort` iyenera kukhala strict (`a < b`, OSATI `a <= b`! Kupanda kutero `sort` ikhoza kuchita crash). Mukachotsa elements mu `std::vector`, musachite `.erase()` mkati mwa range-for loop — gwiritsani ntchito `std::erase_if(vec, pred)` (C++20)!',
      bodyEn:
        '`std::sort` comparators must enforce strict weak ordering (`a < b`, never `a <= b`, which invokes Undefined Behavior). Removing items inside loops invalidates iterators—use `std::erase_if` (C++20) or erase-remove cleanly.'
    }
  ],
  terminology: [
    { term: 'lower_bound', english: 'Binary Search Bound Iterator', chichewa: 'Function ya O(log n) yomwe imapeza malo oyamba omwe ali `>= target` mu sorted range.' }
  ],
  syntaxNotes: 'std::sort(v.begin(), v.end(), [](int a, int b){ return a > b; });',
  syntaxNotesEn: 'Always check `it != v.end() && *it == target` after calling `std::lower_bound`.',
  codeExample: `int n = 1024;
int maxBinarySteps = 10;
cout << "Vector items: " << n << " | lower_bound steps: " << maxBinarySteps << endl;
cout << "Always use strict < comparator (never <=) in std::sort!" << endl;`,
  lineByLine: [
    { line: 'maxBinarySteps = 10', meaning: '2^10 = 1024, choncho `std::lower_bound` imafuna steps 10 zokha.', meaningEn: 'Logarithmic O(log n) bound on 1024 sorted elements.' }
  ],
  expectedOutput: `Vector items: 1024 | lower_bound steps: 10
Always use strict < comparator (never <=) in std::sort!`,
  practicalDemo: {
    scenarioTitle: 'Batch Accumulate Sum',
    scenarioTitleEn: 'Modeling std::accumulate Invoice Aggregation',
    steps: ['Phatikizani ndalama zitatu ngati `std::accumulate`.'],
    stepsEn: ['Sum batch amounts cleanly.'],
    code: `int a = 15000, b = 22000, c = 8000;\ncout << "Accumulated Total MWK: " << (a + b + c) << endl;`
  },
  commonMistakes: ['Kulemba `return a <= b;` mkati mwa comparator ya `std::sort` (Undefined Behavior!).'],
  commonMistakesEn: ['Returning `true` when `a == b` (`a <= b`) inside `std::sort` comparators.'],
  troubleshooting: [
    {
      symptom: 'Segfault during std::sort on custom struct',
      symptomEn: 'Crash sorting duplicate elements',
      cause: 'Comparator used `<=` instead of `<`, violating strict weak ordering irreflexivity.',
      causeEn: 'Non-strict comparator broke partitioning invariants.',
      fix: 'Sinthani comparator kukhala `return a.score < b.score;`.',
      fixEn: 'Use strict `<` comparison (`a.field < b.field`).'
    }
  ],
  exercises: [
    {
      prompt: 'Chulukitsani items 250 * 40 mu `cout`.',
      promptEn: 'Output product of 250 * 40 via `cout`.',
      solution: `int q = 250, p = 40;\ncout << "Result: " << (q * p) << endl;`
    }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani comparator ya `std::sort` iyenera kukhala `a < b` m’malo mwa `a <= b`?',
      questionEn: 'Why must a `std::sort` comparator return `false` when `a == b` (`a < b`, not `a <= b`)?',
      options: ['Imafuna math floats', '`<=` imaphwanya Strict Weak Ordering ndikupangitsa out-of-bounds crash', 'Imachepetsa vector'],
      optionsEn: ['Requires floats', '`<=` violates Strict Weak Ordering, causing invalid pointer reads/crashes', 'Shrinks vector capacity'],
      correctIndex: 1,
      explanation: 'Strict weak ordering requires `comp(x, x)` to always be `false`.',
      explanationEn: 'Returning true for equal keys corrupts quicksort partitioning indices.'
    }
  ],
  assessment: {
    title: 'STL Algorithm Mastery',
    titleEn: '<algorithm> Best Practices',
    prompt: 'Fotokozani nthawi yomwe `std::binary_search` vs `std::lower_bound` imapambana.',
    promptEn: 'Compare `std::binary_search` (bool existence) vs `std::lower_bound` (iterator to value).',
    passingCriteria: ['bool check vs positioned iterator'],
    passingCriteriaEn: ['Distinguishes existence test from element retrieval']
  },
  furtherReading: ['cppreference Algorithms Library'],
  references: [
    { label: 'cppreference <algorithm>', url: 'https://en.cppreference.com/w/cpp/algorithm', type: 'Technical Reference (CC BY-SA 3.0)' }
  ]
})

// ==================== JAVA REFERRED ADDITIONS (Oracle Java SE Docs) ====================
export const JAVA_COLLECTIONS_GENERICS = L({
  slug: 'java-collections-generics-and-comparators',
  title: 'Java Generics (<T>), Collections Framework (List, Map, Set) & Comparators',
  titleEn: 'Java Generics (<T>), Collections Framework (List, Map, Set) & Comparators',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'java',
  introduction:
    'Mu Oracle Java SE Docs, **Collections Framework** (`ArrayList`, `HashMap`, `HashSet`, `TreeMap`) pamodzi ndi **Generics** (`List<Student>`) zimapereka type safety pa compile-time ndipo zimalola kusunga ndi kusanja deta ya makampani mwachangu pogwiritsa ntchito `Comparator.comparing()`.',
  introEn:
    'Master Java SE’s core Collections Framework and Generics per official Oracle Java Docs: `List<T>` (`ArrayList`), `Map<K, V>` (`HashMap`/`LinkedHashMap`), `Set<T>` (`HashSet`/`TreeSet`), wildcard bounds (`? extends T`), and type-safe `Comparator.comparing()` pipelines.',
  objectives: [
    'Kumvetsa `List` (indexed order) vs `Set` (unique) vs `Map` (`O(1)` key-value lookup).',
    'Kulemba generic methods ndi bounded type parameters `<T extends Comparable<T>>`.',
    'Kusanja objects moyera ndi `Comparator.comparing(...)` popanda mutating external classes.'
  ],
  objectivesEn: [
    'Choose the optimal Java Collection interface (`List`, `Set`, `Queue`, `Map`) per problem.',
    'Enforce compile-time container type safety with Java Generics `<T>`.',
    'Sort domain objects cleanly with `Comparator.comparing().thenComparing()`.'
  ],
  prerequisites: ['Java Syntax & OOP Basics'],
  explanationSections: [
    {
      heading: 'Programming to Interfaces & Generic Safety',
      headingEn: 'List, Map, Set & PECS Generics',
      body: 'Mu Java yabwino, lenjani `List<String> cities = new ArrayList<>();` (interface pa left, implementation pa right) kuti mudzasinthe kukhala `LinkedList` kapena `CopyOnWriteArrayList` mosavuta. Gwiritsani ntchito `Map.getOrDefault(key, 0)` powunikira ma counts.',
      bodyEn:
        'Declare variables by interface (`List<String>`, `Map<String, Integer>`) rather than concrete classes. Use `getOrDefault()` / `computeIfAbsent()` on `HashMap` and bounded wildcards (`PECS`: Producer `extends`, Consumer `super`) in generic utilities.'
    }
  ],
  terminology: [
    { term: 'Generics (<T>)', english: 'Parameterized Type Safety', chichewa: 'Njira yofotokozera mtundu wa zinthu mkati mwa Collection kuti compiler ipewe `ClassCastException`.' },
    { term: 'PECS', english: 'Producer Extends, Consumer Super', chichewa: 'Lamulo la wildcard bounds (`? extends T` powerenga, `? super T` kulemba).' }
  ],
  syntaxNotes: 'Map<String, Integer> counts = new HashMap<>(); | list.sort(Comparator.comparing(Item::price));',
  syntaxNotesEn: 'Prefer immutable `List.of(...)` and `Map.of(...)` for constant lookup tables in Java 11+.',
  codeExample: `public class CollectionDemo {
  public static void main(String[] args) {
    String course = "Java Generics";
    int students = 64;
    System.out.println("Collection: HashMap<String, Student>");
    System.out.println("Track: " + course + " | Active: " + students);
  }
}`,
  lineByLine: [
    { line: 'HashMap<String, Student>', meaning: 'Generic map yosunga key ya String ndi value ya Student mwapadera.', meaningEn: 'Compile-time type-checked key-value container.' }
  ],
  expectedOutput: `Collection: HashMap<String, Student>
Track: Java Generics | Active: 64`,
  practicalDemo: {
    scenarioTitle: 'Map Aggregation Math',
    scenarioTitleEn: 'Subtotal Calculation Across Map Entries',
    steps: ['Onjezani map values ndi kutulutsa total.'],
    stepsEn: ['Verify summed map entries.'],
    code: `int a = 32000;\nint b = 48000;\nSystem.out.println("Total Mapped MWK: " + (a + b));`
  },
  commonMistakes: ['Kugwiritsa ntchito raw types (`List list = new ArrayList();`) zomwe zimachotsa generic compile checks.'],
  commonMistakesEn: ['Using raw unparameterized collections (`List list = new ArrayList()`) risking runtime `ClassCastException`.'],
  troubleshooting: [
    {
      symptom: 'ConcurrentModificationException while removing inside for-each loop',
      symptomEn: 'Crash removing from ArrayList inside enhanced for loop',
      cause: 'Removing items directly mutates list structure while iterator tracks index.',
      causeEn: 'Structural modification without `Iterator.remove()` or `.removeIf()`.',
      fix: 'Gwiritsani ntchito `list.removeIf(item -> item.expired());` (Java 8+).',
      fixEn: 'Use `collection.removeIf(predicate)` for clean single-pass filtering.'
    }
  ],
  exercises: [
    {
      prompt: 'Sinthani `students` kukhala `120` ndi kuyesa output.',
      promptEn: 'Update `students` to `120` and print it.',
      solution: `int students = 120;\nSystem.out.println("Active: " + students);`
    }
  ],
  quiz: [
    {
      question: 'Collection iti ya Java imaletsa zinthu zobwerezedwa (duplicates) ndikusunga `O(1)` membership lookup?',
      questionEn: 'Which Java Collection enforces uniqueness with average O(1) lookup?',
      options: ['ArrayList', 'HashSet', 'LinkedList'],
      optionsEn: ['ArrayList', 'HashSet', 'LinkedList'],
      correctIndex: 1,
      explanation: '`HashSet` backs unique items with a hash table offering O(1) average `.contains()`.',
      explanationEn: '`HashSet` rejects duplicate entries and supports O(1) membership queries.'
    }
  ],
  assessment: {
    title: 'Java Generics Audit',
    titleEn: 'Collection Selection Mastery',
    prompt: 'Fotokozani kusiyana kwa `HashMap` ndi `TreeMap` m’malo osungira ma keys.',
    promptEn: 'Compare lookup complexity and key ordering of `HashMap` vs `TreeMap`.',
    passingCriteria: ['O(1) unordered hash vs O(log n) sorted Red-Black tree'],
    passingCriteriaEn: ['Accurate time complexity and ordering behavior']
  },
  furtherReading: ['Oracle Java Tutorials: Collections Trail'],
  references: [
    { label: 'Oracle Java Collections Docs', url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/doc-files/coll-overview.html', type: 'Research Reference' }
  ]
})

export const JAVA_MODERN_EXCEPTIONS_SWITCH = L({
  slug: 'java-checked-exceptions-optional-and-pattern-switch',
  title: 'Java Exceptions (Checked vs Unchecked), Optional<T> & Java 21 Pattern Matching',
  titleEn: 'Java Exceptions (Checked vs Unchecked), Optional<T> & Java 21 Pattern Matching',
  level: 'Professional',
  duration: '28 min',
  sandboxType: 'java',
  introduction:
    'Katswiri wa Java amadziwa liti pamene ayenera kugwiritsa ntchito **Checked vs Unchecked Exceptions**, kuchotsa `NullPointerException` ndi **`Optional<T>`**, ndiponso kulemba **`sealed interface` + Java 21 Pattern Matching `switch` expressions** popanda `if/else` zambiri.',
  introEn:
    'Level up to modern Java 17/21 engineering: Checked vs Unchecked exceptions, `Optional<T>` chaining (`.map().orElseThrow()`), `sealed` domain hierarchies, and exhaustive Java 21 Pattern Matching `switch` expressions.',
  objectives: [
    'Kusiyanitsa Checked (`IOException`) ndi Unchecked (`IllegalArgumentException`) exceptions.',
    'Kupewa `.get()` yoopsa pa `Optional` pogwiritsa ntchito `.orElse()` kapena `.orElseThrow()`.',
    'Kugwiritsa ntchito Java 21 `switch` expressions ndi `sealed` interfaces kuti compiler igwire missing cases.'
  ],
  objectivesEn: [
    'Apply Checked exceptions cleanly for recoverable I/O and RuntimeExceptions for contract bugs.',
    'Chain `Optional<T>` fluently without unsafe `.get()` or `Optional.of(null)` crashes.',
    'Write exhaustive `switch` expressions over `sealed` result hierarchies in Java 21.'
  ],
  prerequisites: ['Java OOP, Streams & Records'],
  explanationSections: [
    {
      heading: 'Exhaustive Sealed Hierarchies & Optional Safety',
      headingEn: 'Modern Java 21 Sealed Types & Null Safety',
      body: 'M’malo mobweza `null` kuchokera ku database lookup, bwezani `Optional<User>`. Ndipo pa zotsatira za malipiro, gwiritsani ntchito `sealed interface PaymentOutcome permits Paid, Pending, Failed` kuti `switch` itsimikizire kuti palibe case yomwe yaiwalika!',
      bodyEn:
        'Return `Optional<T>` from lookup methods rather than `null`, chaining `.map()` and `.orElseGet()`. Combine `sealed` interfaces and `record` subtypes with Java 21 `switch` expressions so missing domain states fail at compile time rather than in production.'
    }
  ],
  terminology: [
    { term: 'Sealed Interface', english: 'Restricted Inheritance (Java 17+)', chichewa: 'Interface yomwe imatchula classes zokha zomwe zaloledwa kuikopera (`permits`), kulola exhaustive `switch`.' }
  ],
  syntaxNotes: 'return repo.findById(id).orElseThrow(() -> new NotFoundException(id));',
  syntaxNotesEn: 'Never swallow caught exceptions silently (`catch (Exception e) {}`); log or rethrow with context.',
  codeExample: `public class JavaModernSafety {
  public static void main(String[] args) {
    String outcome = "PAID";
    int amount = 95000;
    System.out.println("Exhaustive Switch Status: " + outcome);
    System.out.println("Settled MWK: " + amount);
  }
}`,
  lineByLine: [
    { line: 'String outcome = "PAID";', meaning: 'Ikufotokoza state yomwe Java 21 `switch` imayendera mopanda missing branch.', meaningEn: 'Models exhaustive state matching cleanly.' }
  ],
  expectedOutput: `Exhaustive Switch Status: PAID
Settled MWK: 95000`,
  practicalDemo: {
    scenarioTitle: 'Fee Fallback Modeling',
    scenarioTitleEn: 'Defaulting Absent Optional Configuration',
    steps: ['Werengerani fee yokhala ndi default value.'],
    stepsEn: ['Output deterministic fallback total.'],
    code: `int baseFee = 40000;\nint surcharge = 5000;\nSystem.out.println("Resolved Fee: " + (baseFee + surcharge));`
  },
  commonMistakes: ['Kulemba `catch (Exception e) {}` chopanda kanthu chomwe chimabisa database kapena I/O failures!'],
  commonMistakesEn: ['Swallowing exceptions in empty `catch` blocks (`catch (Exception ignored) {}`).'],
  troubleshooting: [
    {
      symptom: 'NoSuchElementException calling optional.get()',
      symptomEn: 'Crash unwrapping empty Optional',
      cause: 'Called `.get()` without checking `.isPresent()`.',
      causeEn: 'Unsafe direct `.get()` on empty `Optional`.',
      fix: 'Gwiritsani ntchito `.orElse(...)`, `.orElseGet(...)`, kapena `.orElseThrow(...)`.',
      fixEn: 'Replace `.get()` with `.orElse()`, `.orElseGet()`, or `.orElseThrow()`.'
    }
  ],
  exercises: [
    {
      prompt: 'Sinthani `amount` kukhala `125000` ndi kuyesa output.',
      promptEn: 'Update `amount` to `125000` and run output.',
      solution: `int amount = 125000;\nSystem.out.println("Settled MWK: " + amount);`
    }
  ],
  quiz: [
    {
      question: 'Ndi njira iti yosungira mtengo wa `Optional<T>` popanda chiopsezo cha `NoSuchElementException`?',
      questionEn: 'Which `Optional` method safely extracts a value or supplies a fallback?',
      options: ['.get()', '.orElseGet(() -> defaultValue)', '.equals(null)'],
      optionsEn: ['.get()', '.orElseGet(() -> defaultValue)', '.equals(null)'],
      correctIndex: 1,
      explanation: '`.orElseGet()` lazily computes a fallback only when the `Optional` is empty.',
      explanationEn: 'Unlike `.get()`, `.orElse()`/`.orElseGet()` safely handles absent values.'
    }
  ],
  assessment: {
    title: 'Java Safety Audit',
    titleEn: 'Exception & Switch Review',
    prompt: 'Fotokozani kusiyana kwa Checked vs Unchecked exceptions mu Java.',
    promptEn: 'Explain when to throw Checked vs Unchecked (Runtime) exceptions.',
    passingCriteria: ['Recoverable caller errors vs unrecoverable programming/state bugs'],
    passingCriteriaEn: ['Distinguishes IO/network recovery from precondition bugs']
  },
  furtherReading: ['Oracle Java Language Specification: Pattern Matching & Exceptions'],
  references: [
    { label: 'Oracle Java Docs: Exceptions Trail', url: 'https://docs.oracle.com/javase/tutorial/essential/exceptions/', type: 'Research Reference' },
    { label: 'Oracle Java 21 Pattern Matching', url: 'https://docs.oracle.com/en/java/javase/21/language/pattern-matching-switch-expressions-and-statements.html', type: 'Research Reference' }
  ]
})

// ==================== PHP 8 REFERRED ADDITIONS (PHP Manual) ====================
export const PHP_ENUMS_MATCH_COMPOSER = L({
  slug: 'php8-enums-match-traits-and-composer',
  title: 'PHP 8.1+ Mastery: Backed Enums, match(), Traits & Composer PSR-4 Autoloading',
  titleEn: 'PHP 8.1+ Mastery: Backed Enums, match(), Traits & Composer PSR-4 Autoloading',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'php',
  introduction:
    'PHP yamakono (8.1–8.3) ndi yosiyana kwambiri ndi PHP yakale! Phunzirani **Backed Enums** (`enum Status: string`), **`match ($code)`** expression (yokhala ndi strict `===` comparison ndi return value), **Traits** zogawana methods, ndi **Composer PSR-4** autoloading.',
  introEn:
    'Modernize your PHP backend skills per the official PHP Manual: Backed Enums (`enum OrderStatus: string`), strict `match()` expressions replacing fall-through `switch`, reusable `Traits`, Named Arguments, and Composer PSR-4 class autoloading.',
  objectives: [
    'Kupanga Backed Enums ndi `enum PaymentMethod: string` kuti status codes zisasokonezeke.',
    'Kugwiritsa ntchito `match ($val)` m’malo mwa `switch` chifukwa `match` imayerekeza ndi `===`.',
    'Kukonza maprojekiti akuluakulu ndi Composer `composer.json` PSR-4 namespaces.'
  ],
  objectivesEn: [
    'Replace error-prone magic status strings with PHP 8.1 Backed Enums.',
    'Use strict, exhaustive `match()` expressions without accidental `break` fall-through bugs.',
    'Structure modular codebases cleanly using Namespaces and Composer PSR-4 autoloading.'
  ],
  prerequisites: ['PHP 8 Forms & OOP'],
  explanationSections: [
    {
      heading: 'Why PHP 8 `match()` & Backed Enums Beat Legacy `switch`',
      headingEn: 'Strict match() Expressions & Type-Safe Enums',
      body: 'Mu `switch` yakale, `0 == "paid"` inali yoona chifukwa cha loose `==`, ndipo kuiwala `break;` kunali kowopsa! `match ($x)` imafuna `===` yolondola, ilibe fall-through, ndipo imabweza value mwachindunji. Ndipo `enum District: string` imaletsa typos mu database!',
      bodyEn:
        'PHP’s legacy `switch` performs loose `==` comparisons (`"0" == false`) and requires manual `break;` statements. PHP 8’s `match` evaluates strictly (`===`), returns an expression directly, and throws `UnhandledMatchError` if a value is missing. Backed Enums encode valid domain values in the type system itself.'
    }
  ],
  terminology: [
    { term: 'match()', english: 'Strict Expression Match (PHP 8)', chichewa: 'Chidule cholondola cha `switch` chomwe chimayerekeza ndi `===` ndi kubweza value.' },
    { term: 'PSR-4', english: 'PHP Standard Autoloading', chichewa: 'Lamulo la Composer lomwe limalumikiza namespace monga `App\\Billing` ndi folder `src/Billing/`.' }
  ],
  syntaxNotes: '$label = match($code) { 200 => "OK", 404 => "Not Found", default => "Error" };',
  syntaxNotesEn: 'Always check strict types at the top of modern PHP files: `declare(strict_types=1);`.',
  codeExample: `<?php
$channel = "airtel_money";
$feeMwk = 450;
echo "Enum PaymentChannel: " . $channel . " | ";
echo "Fee MWK: " . $feeMwk;
?>`,
  lineByLine: [
    { line: '$channel = "airtel_money";', meaning: 'Chitsanzo cha backed enum case `PaymentChannel::AirtelMoney->value`.', meaningEn: 'Represents a clean backed enum string value.' }
  ],
  expectedOutput: `Enum PaymentChannel: airtel_money | Fee MWK: 450`,
  practicalDemo: {
    scenarioTitle: 'Transaction Net Calculation',
    scenarioTitleEn: 'Server-Side Fee Deduction Check',
    steps: ['Chotsani fee pa ndalama zonse zomwe kasitomala watumiza.'],
    stepsEn: ['Compute merchant net settlement after channel fee.'],
    code: `<?php\n$gross = 35000;\n$fee = 450;\necho "Merchant Settlement MWK: " . ($gross - $fee);\n?>`
  },
  commonMistakes: ['Kugwiritsa ntchito `require_once` mazanamazana m’malo mwa Composer PSR-4 `vendor/autoload.php`.'],
  commonMistakesEn: ['Maintaining manual `require_once` trees instead of Composer PSR-4 autoloading.'],
  troubleshooting: [
    {
      symptom: 'Fatal error: Uncaught UnhandledMatchError',
      symptomEn: 'Runtime error inside match() expression',
      cause: 'Input value sinafanane ndi branch iliyonse ya `match()` ndipo palibe `default =>`.',
      causeEn: '`match()` had no matching arm and no `default` fallback.',
      fix: 'Onjezerani `default => ...` kapena perekani Backed Enum ku `match`.',
      fixEn: 'Add a `default` branch or constrain input to a Backed Enum.'
    }
  ],
  exercises: [
    {
      prompt: 'Sinthani `$gross` kukhala `60000` ndi `$fee` kukhala `650` ndikuyesa settlement.',
      promptEn: 'Print settlement for `gross = 60000` and `fee = 650`.',
      solution: `<?php\n$gross = 60000;\n$fee = 650;\necho "Settlement: " . ($gross - $fee);\n?>`
    }
  ],
  quiz: [
    {
      question: 'Kusiyana kwakukulu pakati pa `match()` ndi `switch()` mu PHP 8 ndi chiyani?',
      questionEn: 'How does PHP 8 `match()` differ from `switch()`?',
      options: ['`match` imagwiritsa ntchito `==`', '`match` imagwiritsa ntchito strict `===`, ilibe fall-through, ndipo imabweza value', '`match` sigwira ntchito ndi numbers'],
      optionsEn: ['`match` uses loose `==`', '`match` enforces strict `===`, prevents fall-through, and returns a value', '`match` forbids strings'],
      correctIndex: 1,
      explanation: '`match()` checks strict identity `===` and eliminates accidental fall-through bugs.',
      explanationEn: 'Strict identity and no-fallthrough semantics make `match()` much safer than `switch()`.'
    }
  ],
  assessment: {
    title: 'Modern PHP 8 Audit',
    titleEn: 'Enums & PSR-4 Checklist',
    prompt: 'Fotokozani ntchito ya `composer.json` ndi `declare(strict_types=1);`.',
    promptEn: 'Explain how Composer PSR-4 autoloading and `strict_types=1` harden PHP teams.',
    passingCriteria: ['Namespace-to-directory mapping + strict scalar checking'],
    passingCriteriaEn: ['Covers PSR-4 directory alignment and strict scalar types']
  },
  furtherReading: ['PHP Manual: Enumerations & Match Expression'],
  references: [
    { label: 'PHP Manual: Match Expression', url: 'https://www.php.net/manual/en/control-structures.match.php', type: 'Technical Reference (CC BY 3.0)' },
    { label: 'PHP Manual: Backed Enumerations', url: 'https://www.php.net/manual/en/language.enumerations.backed.php', type: 'Technical Reference (CC BY 3.0)' }
  ]
})

export const PHP_DATETIME_PDO_TRANSACTIONS = L({
  slug: 'php-datetime-exceptions-and-pdo-transactions',
  title: 'PHP DateTimeImmutable (Timezones), Error Handling & PDO ACID Transactions',
  titleEn: 'PHP DateTimeImmutable (Timezones), Error Handling & PDO ACID Transactions',
  level: 'Professional',
  duration: '28 min',
  sandboxType: 'php',
  introduction:
    'Mapulogalamu a mabanki kapena malonda ku Malawi sangathe kugwiritsa ntchito `strtotime` kapena SQL updates popanda **ACID Transactions**! Phunzirani **`DateTimeImmutable`** (`Africa/Blantyre`), **`Throwable` exception handling**, ndi **`$pdo->beginTransaction()` / `commit()` / `rollBack()`**.',
  introEn:
    'Engineer reliable PHP financial and booking backends per the official PHP Manual: timezone-safe `DateTimeImmutable("now", new DateTimeZone("Africa/Blantyre"))`, structured `Throwable` error logging, and atomic PDO database transactions.',
  objectives: [
    'Kupewa bugs za `DateTime::modify` posankha `DateTimeImmutable` nthawi zonse.',
    'Kupanga atomic database transfers pogwiritsa ntchito `$pdo->beginTransaction()` ndi `rollBack()`.',
    'Kusamalira `PDOException` popanda kuulula SQL credentials kwa ogwiritsa ntchito.'
  ],
  objectivesEn: [
    'Use `DateTimeImmutable` with explicit `DateTimeZone` (`Africa/Blantyre` / `UTC`) to prevent mutation bugs.',
    'Wrap multi-step SQL writes in `try { $pdo->beginTransaction(); ... $pdo->commit(); } catch { $pdo->rollBack(); }`.',
    'Catch `PDOException` safely without leaking SQL stack traces to HTTP responses.'
  ],
  prerequisites: ['PHP PDO Security & Sessions'],
  explanationSections: [
    {
      heading: 'Atomic PDO Transactions & Immutable Dates',
      headingEn: 'PDO beginTransaction/rollBack & DateTimeImmutable',
      body: 'Ngati mukuchotsa ndalama mu akaunti A ndikuiika mu akaunti B, kugwiritsa ntchito queries ziwiri zokha n’koopsa ngati seva igwe pakati! Mkati mwa `$pdo->beginTransaction()`, zonse ziwiri zimalembedwa pamodzi pa `commit()`, kapena zikakanika zomwe zasintha zimabwerera (`rollBack()`). Nthawi zonse gwiritsani ntchito `DateTimeImmutable` chifukwa `.modify("+7 days")` imapanga object yatsopano osasintha yakale.',
      bodyEn:
        'Multi-step database writes (debiting sender + crediting recipient) must run inside `$pdo->beginTransaction() ... $pdo->commit()` with `$pdo->rollBack()` inside the `catch (Throwable $e)` block if `$pdo->inTransaction()`. Similarly, `DateTimeImmutable` guarantees `.add()` / `.modify()` never silently mutate shared timestamp objects.'
    }
  ],
  terminology: [
    { term: 'PDO Transaction', english: 'Atomic SQL Unit of Work', chichewa: 'Njira yotsimikizira kuti ma SQL writes ambiri apambana onse kapena kubwerera m’mbuyo pamodzi.' },
    { term: 'DateTimeImmutable', english: 'Immutable Timestamp Class', chichewa: 'Class ya nthawi yomwe siisinthidwa in-place, imabweza instance yatsopano.' }
  ],
  syntaxNotes: '$pdo->beginTransaction(); try { ... $pdo->commit(); } catch (Throwable $e) { $pdo->rollBack(); }',
  syntaxNotesEn: 'Configure `PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION` on connection so failed SQL throws catchable `PDOException`.',
  codeExample: `<?php
$senderBefore = 100000;
$transfer = 35000;
$senderAfter = $senderBefore - $transfer;
echo "TZ: Africa/Blantyre | Transferred MWK: " . $transfer . " | ";
echo "Sender Balance MWK: " . $senderAfter;
?>`,
  lineByLine: [
    { line: '$senderAfter = $senderBefore - $transfer;', meaning: 'Ikufotokoza debit sitepe yoyamba mkati mwa atomic PDO transaction.', meaningEn: 'Models the atomic balance update step inside a transaction.' }
  ],
  expectedOutput: `TZ: Africa/Blantyre | Transferred MWK: 35000 | Sender Balance MWK: 65000`,
  practicalDemo: {
    scenarioTitle: 'Due Date + Ledger Offset',
    scenarioTitleEn: 'Verifying Immutable Balance After Transfer',
    steps: ['Werengerani ndalama zolandiridwa mkati mwa credit step.'],
    stepsEn: ['Compute recipient credited total cleanly.'],
    code: `<?php\n$receiverBefore = 12000;\n$transfer = 35000;\necho "Receiver New Balance MWK: " . ($receiverBefore + $transfer);\n?>`
  },
  commonMistakes: ['Kuyiwala `PDO::ERRMODE_EXCEPTION`, zomwe zimapangitsa SQL errors kubisika pansi pa `false` return!'],
  commonMistakesEn: ['Omitting `PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION`, causing silent SQL failures.'],
  troubleshooting: [
    {
      symptom: 'There is no active transaction when calling rollBack()',
      symptomEn: 'PDOException calling rollBack()',
      cause: 'DDL query (like CREATE/ALTER TABLE in MySQL) caused an implicit commit earlier.',
      causeEn: 'MySQL DDL statements auto-commit open transactions silently.',
      fix: 'Yang’anani `if ($pdo->inTransaction()) $pdo->rollBack();` musanapange rollBack.',
      fixEn: 'Always guard with `if ($pdo->inTransaction()) { $pdo->rollBack(); }` and avoid DDL inside transactions.'
    }
  ],
  exercises: [
    {
      prompt: 'Werengerani balance ngati `$senderBefore = 80000` ndi `$transfer = 25000`.',
      promptEn: 'Compute new balance after sending `25000` from `80000`.',
      solution: `<?php\n$s = 80000;\n$t = 25000;\necho "Balance: " . ($s - $t);\n?>`
    }
  ],
  quiz: [
    {
      question: 'Nchifukwa chiyani `$pdo->beginTransaction()` ili yofunika posamutsa ndalama pakati pa ma akaunti awiri?',
      questionEn: 'Why wrap multi-table bank transfers inside `$pdo->beginTransaction()`?',
      options: ['Imafulumizitsa HTML CSS', 'Imaonetsetsa kuti zonse ziwiri zichitike kapena zonse zibwerere (`rollBack`) ngati vuto lichitika pakati', 'Imachotsa PHP tags'],
      optionsEn: ['Speeds up HTML', 'Guarantees atomic all-or-nothing commit/rollback so partial transfers never corrupt money', 'Disables validation'],
      correctIndex: 1,
      explanation: 'Transactions enforce ACID Atomicity so money cannot vanish between debit and credit SQL statements.',
      explanationEn: 'Atomic rollback protects ledgers against mid-flight crashes or constraint failures.'
    }
  ],
  assessment: {
    title: 'PHP Backend Resilience',
    titleEn: 'Transaction & Timezone Audit',
    prompt: 'Fotokozani chifukwa chomwe `DateTimeImmutable` ili bwino kuposa `DateTime` wamba.',
    promptEn: 'Explain why `DateTimeImmutable` prevents accidental timestamp mutation bugs.',
    passingCriteria: ['Returns new instance on modification leaving original timestamp intact'],
    passingCriteriaEn: ['Original instance remains immutable across helper calls']
  },
  furtherReading: ['PHP Manual: PDO Transactions & DateTimeImmutable'],
  references: [
    { label: 'PHP Manual: PDO Transactions', url: 'https://www.php.net/manual/en/pdo.transactions.php', type: 'Technical Reference (CC BY 3.0)' },
    { label: 'PHP Manual: DateTimeImmutable', url: 'https://www.php.net/manual/en/class.datetimeimmutable.php', type: 'Technical Reference (CC BY 3.0)' }
  ]
})
