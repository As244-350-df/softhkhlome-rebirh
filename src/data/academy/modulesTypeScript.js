import { createLesson } from './curriculumSchema.js'

const L_UNION_NARROWING = createLesson({
  slug: 'discriminated-unions-and-narrowing',
  title: 'Discriminated Unions, Type Narrowing & Exhaustive never',
  titleEn: 'Discriminated Unions, Type Narrowing & Exhaustive never',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'typescript',
  introduction:
    'Akatswiri a TypeScript samagwiritsa ntchito booleans zambiri zosokoneza (monga isLoading, isError, data). M’malo mwake amamanga Discriminated Unions kuti state yolakwika isatheke ngakhale pa compile time.',
  introEn:
    'Senior TypeScript engineers eliminate impossible application states by replacing ambiguous boolean flags with Discriminated Unions and compile-time exhaustive never guards.',
  objectives: [
    'Kupanga Discriminated Unions pogwiritsa ntchito literal tag (status: "ok" | "error").',
    'Kulemba exhaustive switch pogwiritsa ntchito assertNever(x: never).'
  ],
  objectivesEn: [
    'Design impossible-state-free domain models using Discriminated Unions.',
    'Enforce compile-time exhaustiveness checking with an assertNever helper.'
  ],
  prerequisites: ['Static Types & Interfaces'],
  explanationSections: [
    {
      heading: 'Kuletsa Ma States Osayenera (Making Illegal States Unrepresentable)',
      headingEn: 'Making Illegal States Unrepresentable',
      body: 'Ngati payment response ikhoza kukhala pending, settled (yokhala ndi receiptNo), kapena failed (yokhala ndi errorCode), discriminated union imakakamiza TypeScript kuchepetsa (narrow) mtundu wake mkati mwa switch. Mukawonjezera state yatsopano mtsogolo, compiler imakuchenjezani pamalo onse omwe mwayiwala kuikonza.',
      bodyEn:
        'When a workflow can be pending, settled (carrying receiptNo), or failed (carrying errorCode), a shared literal discriminant field lets TypeScript automatically narrow the exact shape inside each branch. Adding a fourth state later immediately produces compiler errors anywhere it is left unhandled.'
    }
  ],
  terminology: [
    {
      term: 'Discriminated Union',
      english: 'Tagged Union Type',
      chichewa: 'Gulu la ma object omwe ali ndi property imodzi yofanana (monga kind kapena status) yowasiyanitsira.'
    },
    {
      term: 'never Type',
      english: 'Bottom Type (never)',
      chichewa: 'Mtundu wosonyeza kuti palibe mtengo uliwonse womwe ungafike pamalowa — wabwino pa exhaustive checks.'
    }
  ],
  syntaxNotes: 'type PaymentState = { kind: "idle" } | { kind: "paid"; ref: string } | { kind: "failed"; reason: string };',
  syntaxNotesEn: 'Use a common literal tag property ("kind" or "status") across every union member + assertNever in default branch.',
  codeExample: `type PaymentState =
  | { kind: "pending"; amountMwk: number }
  | { kind: "settled"; receiptNo: string; amountMwk: number }
  | { kind: "failed"; errorCode: string };

function renderPayment(state: PaymentState): string {
  switch (state.kind) {
    case "pending":
      return "Ikudikirira kulipira MWK " + state.amountMwk;
    case "settled":
      return "Yalipidwa! Receipt #" + state.receiptNo;
    case "failed":
      return "Yalephereka: " + state.errorCode;
  }
}

console.log(renderPayment({ kind: "settled", receiptNo: "LLW-904", amountMwk: 45000 }));
console.log(renderPayment({ kind: "failed", errorCode: "INSUFFICIENT_FUNDS" }));`,
  lineByLine: [
    {
      line: 'kind: "pending" | "settled" | "failed"',
      meaning: 'Literal tag imene TypeScript imagwiritsa ntchito kusiyanitsa ma branch.',
      meaningEn: 'Shared literal discriminant field allowing TypeScript Control Flow Analysis to narrow each branch.'
    },
    {
      line: 'switch (state.kind)',
      meaning: 'M’katikati mwa case "settled", TypeScript imadziwa kuti receiptNo ilipo.',
      meaningEn: 'Inside each case branch, only properties belonging to that variant are safely accessible.'
    }
  ],
  expectedOutput: `Yalipidwa! Receipt #LLW-904
Yalephereka: INSUFFICIENT_FUNDS`,
  practicalDemo: {
    scenarioTitle: 'API Fetch State Machine',
    scenarioTitleEn: 'Type-Safe Async UI State Machine',
    steps: ['Sinthani boolean flags kukhala Tagged Union.', 'Yesani renderView(state) pa state iliyonse.'],
    stepsEn: ['Replace isLoading/isError booleans with a Tagged Union.', 'Handle every state cleanly via switch.'],
    code: `type FetchState =
  | { status: "loading" }
  | { status: "success"; items: string[] }
  | { status: "error"; message: string };

function describeView(s: FetchState): string {
  if (s.status === "loading") return "Loading...";
  if (s.status === "error") return "Error: " + s.message;
  return "Loaded items: " + s.items.join(", ");
}

console.log(describeView({ status: "success", items: ["Maize", "Rice"] }));`
  },
  commonMistakes: ['Kugwiritsa ntchito "as SomeType" (type assertion) m’malo mwa narrowing yeniyeni.'],
  commonMistakesEn: ['Using unsafe "as SomeType" casts instead of narrowing with a discriminant check.'],
  troubleshooting: [
    {
      symptom: 'Property does not exist on union type',
      symptomEn: 'Property does not exist on union type',
      cause: 'Simunachite narrow ndi switch kapena if ("field" in obj).',
      causeEn: 'TypeScript still sees the unnarrowed union before checking the tag property.',
      fix: 'Lembani switch (state.kind) kapena type guard.',
      fixEn: 'Check the discriminant property inside if/switch before accessing variant fields.'
    }
  ],
  exercises: [
    {
      prompt: 'Onjezerani branch ya { kind: "refunded"; ref: string } mu renderPayment.',
      promptEn: 'Add a { kind: "refunded"; ref: string } branch to renderPayment.',
      solution: `case "refunded": return "Ndalama zabwezedwa: " + state.ref;`
    }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani akatswiri amagwiritsa ntchito never m’malo mwa default return?',
      questionEn: 'Why do senior engineers use an assertNever(x: never) check in the default switch branch?',
      options: ['Imafulumizitsa CSS', 'Compiler imakuchenjezani ngati state yatsopano sinakonzedwe', 'Imachotsa JSON'],
      optionsEn: ['Speeds up CSS rendering', 'Compiler errors immediately if a newly added union variant is unhandled', 'Removes JSON serialization'],
      correctIndex: 1,
      explanation: 'Any unhandled union branch cannot be assigned to never, catching bugs at compile time.',
      explanationEn: 'Any unhandled union variant fails assignability to never at compile time.'
    }
  ],
  assessment: {
    title: 'Exhaustive Payment Handler',
    titleEn: 'Exhaustive Payment State Handler',
    prompt: 'Lembani function yomwe imakonza ApiResult<T> yokhala ndi loading, data, ndi error states.',
    promptEn: 'Implement an exhaustive handler for loading | data | error without any type assertions.',
    passingCriteria: ['Zero any usage', 'Complete branch narrowing'],
    passingCriteriaEn: ['Zero any or unsafe casts', 'Complete branch narrowing with never guard']
  },
  furtherReading: ['TypeScript Handbook: Narrowing & Discriminated Unions'],
  references: [{ label: 'TypeScript Docs: Narrowing', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html', type: 'Technical Reference (CC BY 4.0)' }]
})

const L_GENERICS_CONDITIONAL = createLesson({
  slug: 'generics-mapped-conditional-types',
  title: 'Type-Level Programming: Conditional Types, infer & Mapped Types',
  titleEn: 'Type-Level Programming: Conditional Types, infer & Mapped Types',
  level: 'Professional',
  duration: '36 min',
  sandboxType: 'typescript',
  introduction:
    'Pamene mukulemba ma SDK kapena libraries akuluakulu, Conditional Types ndi Mapped Types zimakulolani kusintha ma types okha (type-level computation) kuchokera ku single source of truth.',
  introEn:
    'At Staff/Senior level, TypeScript behaves as a functional language over types. Distributive Conditional Types, pattern matching via infer, and Mapped Types let frameworks like Prisma and tRPC derive rich types automatically.',
  objectives: [
    'Kumvetsa Conditional Types (T extends U ? X : Y) ndi non-distributive [T] extends [U].',
    'Kutulutsa inner types pogwiritsa ntchito infer (monga ReturnType, UnwrapArray, Awaited).',
    'Kupanga Mapped Types okhala ndi key remapping (as) ndi +readonly / -? modifiers.'
  ],
  objectivesEn: [
    'Author Distributive Conditional Types (T extends U ? X : Y) and suppress distribution when needed.',
    'Extract nested parameter/return/element types dynamically with infer.',
    'Transform existing object contracts with Mapped Types and key remapping (as).'
  ],
  prerequisites: ['Built-In & Custom Utility Types'],
  explanationSections: [
    {
      heading: 'Pattern Matching pogwiritsa ntchito Conditional Types ndi infer',
      headingEn: 'Pattern Matching with Conditional Types and infer',
      body: 'type ElementOf<T> = T extends (infer E)[] ? E : T; imayesa ngati T ndi array. Ngati ndi array, TypeScript imagwira mtundu wa mkati nkuuika mu variable yatsopano ya type E! Ichi ndi chinsinsi cha ReturnType<T> ndi Awaited<T>.',
      bodyEn:
        'type ElementOf<T> = T extends (infer E)[] ? E : T inspects whether T matches an array shape; if it does, infer captures the inner element type E into scope. This pattern powers ReturnType<T>, Parameters<T>, and Awaited<T>.'
    },
    {
      heading: 'Key Remapping ndi Modifiers mu Mapped Types',
      headingEn: 'Mapped Type Key Remapping & Modifiers',
      body: 'Pogwiritsa ntchito [K in keyof T as "get" + Capitalize<K & string>]: () => T[K], mungasinthe object type iliyonse kukhala getter methods okhaokha pa compile time.',
      bodyEn:
        'Using [K in keyof T as ...] lets you rename keys, filter keys (returning never inside the as clause), and strip optionality (-?) or add readonly (+readonly) cleanly across an entire contract.'
    }
  ],
  terminology: [
    { term: 'infer', english: 'Conditional Type Inference', chichewa: 'Mawu omwe amavumbulutsa mtundu wobisika mkati mwa generic kapena Promise.' },
    { term: 'Distributive Conditional', english: 'Distributive Conditional Type', chichewa: 'Pamene naked T ili union (A | B), T extends X imayenda payokha pa A kenako pa B.' }
  ],
  syntaxNotes: 'type UnwrapPromise<T> = T extends Promise<infer U> ? UnwrapPromise<U> : T;',
  syntaxNotesEn: 'Wrap naked generic params in tuples ([T] extends [U]) to prevent unwanted union distribution.',
  codeExample: `type ApiMethod<Req, Res> = { req: Req; res: Res };

function createEndpoint(path: string, handler: (input: any) => any) {
  return {
    path,
    execute: (payload: any) => ({ ok: true, path, data: handler(payload) })
  };
}

const calcVat = createEndpoint("/api/vat", (p: { amount: number }) => ({
  subtotal: p.amount,
  vatMwk: Math.round(p.amount * 0.165),
  total: Math.round(p.amount * 1.165)
}));

console.log(calcVat.execute({ amount: 50000 }));`,
  lineByLine: [
    {
      line: 'createEndpoint(path, handler)',
      meaning: 'Function yomwe TypeScript ingamange generic ReturnType<typeof handler> yokha.',
      meaningEn: 'Mirrors how RPC frameworks infer handler input/output types without duplicating interfaces.'
    }
  ],
  expectedOutput: `{"ok":true,"path":"/api/vat","data":{"subtotal":50000,"vatMwk":8250,"total":58250}}`,
  practicalDemo: {
    scenarioTitle: 'Transforming DTO Keys at Type Level',
    scenarioTitleEn: 'Mapped Type Key Transformation Simulator',
    steps: ['Onani mmene prefixing/getters amapangidwira kuchokera ku schema imodzi.'],
    stepsEn: ['Derive capitalized getter methods dynamically from a base schema object.'],
    code: `function toGetters(record: Record<string, any>) {
  const getters: Record<string, () => any> = {};
  for (const key of Object.keys(record)) {
    const cap = "get" + key[0].toUpperCase() + key.slice(1);
    getters[cap] = () => record[key];
  }
  return getters;
}
const g = toGetters({ branch: "Blantyre", active: true });
console.log("getBranch():", g.getBranch(), "| getActive():", g.getActive());`
  },
  commonMistakes: ['Kuiwala kuti conditional types pa naked union T zimayenda distributive (A | B amagawanika).'],
  commonMistakesEn: ['Forgetting that naked union type arguments distribute over conditional types; wrap in [T] extends [U] when unintended.'],
  troubleshooting: [
    {
      symptom: 'Type instantiation is excessively deep and possibly infinite',
      symptomEn: 'TS2589: Type instantiation is excessively deep and possibly infinite',
      cause: 'Recursive conditional/mapped type ilibe base case yoyenera kapena ikuthamanga pa deep DOM types.',
      causeEn: 'A recursive type alias lacks a terminating base branch or recurses over huge structural types like Window.',
      fix: 'Onjezerani primitive base check (T extends Function | Date ? T : ...) kapena depth counter.',
      fixEn: 'Guard recursion with a primitive/built-in check (T extends Function | Date ? T : ...).'
    }
  ],
  exercises: [
    {
      prompt: 'Lembani runtime function ya pickKeys(obj, keys) yomwe ikufanana ndi Mapped Type Pick<T, K>.',
      promptEn: 'Implement pickKeys(obj, keys) mirroring Pick<T, K>.',
      solution: `function pickKeys(obj, keys) {\n  const out = {};\n  for (const k of keys) out[k] = obj[k];\n  return out;\n}\nconsole.log(pickKeys({ id: 1, name: "Mphatso", secret: "x" }, ["id", "name"]));`
    }
  ],
  quiz: [
    {
      question: 'Kodi [T] extends [string] imasiyana bwanji ndi T extends string pa union "a" | 1?',
      questionEn: 'How does [T] extends [string] differ from T extends string when T is "a" | 1?',
      options: ['Palibe kusiyana', '[T] extends [string] imatsekereza distribution ndikuyesa union yonse pamodzi', 'Imachotsa arrays'],
      optionsEn: ['No difference', 'Wrapping in tuples disables distribution so the entire union is tested as one unit', 'It deletes arrays'],
      correctIndex: 1,
      explanation: 'Tuples wrap naked type parameters so conditional types evaluate non-distributively.',
      explanationEn: 'Wrapping T in a tuple suppresses distributive conditional evaluation.'
    }
  ],
  assessment: {
    title: 'Recursive DeepReadonly Design',
    titleEn: 'Recursive DeepReadonly & Conditional Unwrapping',
    prompt: 'Fotokozani mmene DeepReadonly<T> imagwirira ntchito pogwiritsa ntchito Conditional + Mapped Types.',
    promptEn: 'Explain how DeepReadonly<T> combines conditional checks for primitives/functions with recursive mapped properties.',
    passingCriteria: ['Terminates on primitives/functions', 'Recurses cleanly on nested objects'],
    passingCriteriaEn: ['Terminates on primitives and functions', 'Applies readonly recursively to nested object graphs']
  },
  furtherReading: ['TypeScript Handbook: Conditional Types & Mapped Types'],
  references: [{ label: 'TypeScript Docs: Conditional Types', url: 'https://www.typescriptlang.org/docs/handbook/2/conditional-types.html', type: 'Technical Reference (CC BY 4.0)' }]
})

export const TYPESCRIPT_MASTERY_PATCH = {
  en: {
    title: 'TypeScript',
    chichewaTitle: 'TypeScript: Zero to Staff Engineer Type-System Mastery (6 Modules)',
    tagline: 'Master structural & branded types, discriminated unions, generics, utility types, infer/mapped type-level programming, tsconfig & Zod.',
    description:
      'Complete 6-module Staff-Engineer TypeScript curriculum: Structural vs Branded/Opaque types, Discriminated Unions & never, Narrowing/Predicates/asserts, Generics & Variance (in/out), All Built-in & Custom Utility Types, Conditional/infer/Mapped/Template Literal & Recursive Types, Production tsconfig hardening, .d.ts declarations & Zod runtime validation.',
    objectives: [
      'Prevent domain bugs with Branded/Opaque types, Discriminated Unions, and exhaustive never guards.',
      'Engineer reusable APIs using Generics (<T, K extends keyof T>), Variance, and Built-in/Custom Utility Types.',
      'Master Type-Level Programming: Conditional Types, infer, Key Remapping (as), Template Literals & Deep recursion.',
      'Configure strict tsconfig.json flags, satisfies, .d.ts Module Augmentation & Zod boundary schemas.'
    ],
    prerequisites: ['Solid JavaScript (ES6+)', 'Functions, Closures, Promises & Array Methods'],
    capstoneTitle: 'Production Type-Safe Financial Ledger & SDK',
    capstoneScenario:
      'Architect a strict TypeScript SDK for a Malawian mobile payments & payroll platform enforcing Branded Currency types (MWK vs USD), exhaustive transaction state machines, custom PickByType/DeepReadonly utilities, and runtime boundary parsing.',
    capstoneRequirements: [
      'Prevent mixing raw numbers with Branded MWK/USD types at compile time',
      'Exhaustive switch using never guard for Pending | Settled | Failed | Refunded states',
      'Custom PickByType<T, V> and DeepReadonly<T> utility types + strict tsconfig.json'
    ]
  },
  expertPillars: [
    {
      pillarNy: '1. Structural vs Branded Types & Narrowing',
      pillarEn: '1. Structural vs Branded Types & Narrowing',
      topicsNy: [
        'Structural Typing vs Nominal Branded Types (MwkAmount & UsdAmount)',
        'unknown vs any vs never, satisfies, ndi as const assertions',
        'Discriminated Unions, Custom Type Guards (x is T), & asserts functions'
      ],
      topicsEn: [
        'Structural vs Nominal Branded / Opaque Types (MwkAmount vs UsdAmount)',
        'unknown vs any vs never, satisfies operator & as const assertions',
        'Discriminated Unions, Type Predicates (x is T), & asserts guards'
      ]
    },
    {
      pillarNy: '2. Generics, Utility Types & Type-Level Programming',
      pillarEn: '2. Generics, Utility Types & Type-Level Programming',
      topicsNy: [
        'Generics (<T, K extends keyof T>), Variance (in/out), & Indexed Access T[K]',
        'Built-in Utility Types: Partial, Required, Pick, Omit, Record, Extract, Exclude, Awaited',
        'Conditional Types, infer, Mapped Types (as key remapping), Template Literals & DeepReadonly'
      ],
      topicsEn: [
        'Generics (<T, K extends keyof T>), Variance Annotations (in/out), & T[K]',
        'All Built-In Utility Types + Custom Cookbook (StrictOmit, Prettify, PickByType)',
        'Conditional Types, infer, Mapped Key Remapping (as), Template Literals & Recursion'
      ]
    },
    {
      pillarNy: '3. Compiler Architecture, Declarations & Runtime Safety',
      pillarEn: '3. Compiler Architecture, Declarations & Runtime Safety',
      topicsNy: [
        'Strict tsconfig: strictNullChecks, noUncheckedIndexedAccess, exactOptionalPropertyTypes',
        'Declaration Merging, Ambient .d.ts, & Third-Party Module Augmentation',
        'Runtime Schema Validation (Zod) & Compiler Performance Tuning'
      ],
      topicsEn: [
        'Hardened tsconfig.json: strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes',
        'Declaration Merging, Ambient .d.ts Modules, & Project References',
        'Runtime JSON Boundary Validation (Zod) & TypeScript Compiler Profiling'
      ]
    }
  ],
  extraModules: [
    {
      id: 'ts-mod-1-foundations',
      tier: 'Beginner',
      title: 'Gawo 1: Maziko a TypeScript, Structural Typing & Branded Types',
      titleEn: 'Module 1: TypeScript Foundations, Structural Typing & Branded Types',
      summary: 'Kumvetsa interfaces, type aliases, structural duck typing, unknown vs any, as const, ndi Branded Types.',
      summaryEn: 'Master static annotations, structural vs nominal types, Branded/Opaque IDs, unknown vs any, and as const.',
      lessons: [
        'types-and-interfaces',
        createLesson({
          slug: 'ts-structural-vs-branded-types',
          title: 'Structural Typing, unknown vs any, as const & Branded Types',
          titleEn: 'Structural Typing, unknown vs any, as const & Branded Types',
          level: 'Intermediate',
          duration: '30 min',
          sandboxType: 'typescript',
          introduction:
            'TypeScript imagwiritsa ntchito Structural Typing (ngati ma objects ali ndi mawonekedwe ofanana, akufanana!). Koma m’mabanki kapena mapulogalamu a ndalama, simukufuna kusokoneza MWK ndi USD kapena UserId ndi OrderId ngakhale zonse zili number kapena string.',
          introEn:
            'TypeScript uses Structural Typing ("duck typing"): two types with identical shapes are assignable. For mission-critical systems, senior engineers emulate Nominal safety using Branded (Opaque) Types and replace dangerous `any` with `unknown`.',
          objectives: [
            'Kusiyanitsa Structural Typing ndi Nominal Branded Types (MwkAmount vs UsdAmount).',
            'Kudziwa chifukwa chomwe `unknown` ndi otetezeka kuposa `any`.',
            'Kugwiritsa ntchito `as const` assertions kuti arrays ndi objects zisasinthanidwe.'
          ],
          objectivesEn: [
            'Prevent currency or ID mix-ups using Branded/Opaque Type intersections.',
            'Enforce type safety at runtime boundaries with `unknown` instead of `any`.',
            'Lock literal types cleanly using `as const` assertions.'
          ],
          prerequisites: ['Static Types & Interfaces'],
          explanationSections: [
            {
              heading: 'Branded (Opaque) Types: Kuteteza Ndalama ndi Ma ID',
              headingEn: 'Branded Types: Preventing Silent Primitive Mix-Ups',
              body: 'Ngati UserId ndi InvoiceId zonse zili string, function sendReceipt(id: string) silingadziwe ngati mwatumiza molakwika. Mukapanga type Mwk = number & { readonly __brand: "MWK" }, palibe mtengo wa USD kapena number wamba womwe ungakulowe popanda validation.',
              bodyEn:
                'When UserId and InvoiceId are plain strings, passing one into a parameter expecting the other compiles without warning. Adding a phantom compile-time tag property (`number & { readonly __brand: "MWK" }`) catches cross-unit bugs at zero runtime cost.'
            },
            {
              heading: 'Chifukwa Chiyani `unknown` Amagonjetsa `any`',
              headingEn: 'Why Top Engineers Ban `any` in Favor of `unknown`',
              body: '`any` imazimitsa TypeScript compiler yonse. `unknown` imalola mtengo uliwonse kulowa, koma ikukakamizani kuchita narrowing (`typeof x === "string"`) musanagwiritse ntchito.',
              bodyEn:
                '`any` silently turns off all type checking wherever it touches. `unknown` accepts any runtime input safely while forcing explicit narrowing before access.'
            }
          ],
          terminology: [
            { term: 'Structural Typing', english: 'Shape-Based Compatibility', chichewa: 'Ma types awiri amaonedwa ofanana ngati ali ndi properties ndi mitundu yofanana.' },
            { term: 'Branded Type', english: 'Nominal Opaque Intersection', chichewa: 'Primitive (number/string) yomangidwa ndi phantom property kuti isasokonezedwe ndi primitive ina.' }
          ],
          syntaxNotes: 'type Mwk = number & { readonly __brand: "MWK" };',
          syntaxNotesEn: 'Use phantom readonly __brand intersections + constructor validators to enforce nominal domains.',
          codeExample: `type MwkAmount = number & { readonly __brand: "MWK" };
type UsdAmount = number & { readonly __brand: "USD" };

function asMwk(value: number): MwkAmount {
  if (value < 0) throw new Error("MWK cannot be negative");
  return value as MwkAmount;
}

function asUsd(value: number): UsdAmount {
  if (value < 0) throw new Error("USD cannot be negative");
  return value as UsdAmount;
}

function addMwk(a: MwkAmount, b: MwkAmount): MwkAmount {
  return (a + b) as MwkAmount;
}

const rent = asMwk(250000);
const power = asMwk(42000);
console.log("Total MWK:", addMwk(rent, power));
// addMwk(rent, asUsd(50)) -> Compile-time error in TypeScript!`,
          lineByLine: [
            { line: 'number & { readonly __brand: "MWK" }', meaning: 'Phantom property yomwe imasiyanitsa MwkAmount ndi number wamba pa compile time.', meaningEn: 'Compile-time tag making MwkAmount structurally incompatible with plain numbers or UsdAmount.' },
            { line: 'asMwk(value)', meaning: 'Smart constructor yotsimikizira mtengo musanaupatse brand.', meaningEn: 'Validated constructor guaranteeing runtime invariants alongside the brand.' }
          ],
          expectedOutput: `Total MWK: 292000`,
          practicalDemo: {
            scenarioTitle: 'Handling `unknown` API JSON Payloads Safely',
            scenarioTitleEn: 'Safe Narrowing of `unknown` Payloads',
            steps: ['Pezani data ngati `unknown`.', 'Yang’anani mitundu yonse musanawerengere.'],
            stepsEn: ['Accept untrusted data as unknown.', 'Narrow types safely before reading properties.'],
            code: `function parsePriceInput(raw: unknown): number {
  if (typeof raw === "number" && Number.isFinite(raw)) return raw;
  if (typeof raw === "string") {
    const n = Number(raw);
    if (!Number.isNaN(n)) return n;
  }
  throw new Error("Invalid price payload");
}

console.log(parsePriceInput("18500"));
console.log(parsePriceInput(4500));`
          },
          commonMistakes: ['Kukonda kulemba `: any` pakufuna kuthamangitsa ntchito.'],
          commonMistakesEn: ['Reaching for `: any` on API responses, disabling downstream type safety across files.'],
          troubleshooting: [
            {
              symptom: 'Property __brand is missing in type number',
              symptomEn: 'Type number is not assignable to MwkAmount',
              cause: 'Mwatumiza plain number pamalo poyembekezera Branded Type.',
              causeEn: 'A raw number was passed where a validated Branded currency type is required.',
              fix: 'Gwiritsani ntchito validator function `asMwk(val)`.',
              fixEn: 'Construct the value through its smart validator function `asMwk(val)`.'
            }
          ],
          exercises: [
            {
              prompt: 'Pangani smart constructor ya `UserId` yomwe imatsimikizira kuti ID imayamba ndi `"USR-"`.',
              promptEn: 'Create a validated UserId smart constructor ensuring strings start with "USR-".',
              solution: `function asUserId(id: string) {\n  if (!id.startsWith("USR-")) throw new Error("Invalid UserId");\n  return id;\n}\nconsole.log(asUserId("USR-409"));`
            }
          ],
          quiz: [
            {
              question: 'Kusiyana kwakukulu pakati pa `any` ndi `unknown` ndi chiyani?',
              questionEn: 'What is the critical safety difference between `any` and `unknown`?',
              options: ['Palibe kusiyana', '`unknown` imakakamiza type narrowing musanagwiritse ntchito; `any` imazimitsa checks', '`unknown` imangogwira pa arrays'],
              optionsEn: ['None', '`unknown` enforces explicit narrowing before use; `any` disables checking', '`unknown` only applies to arrays'],
              correctIndex: 1,
              explanation: '`unknown` is the type-safe top type requiring runtime validation or narrowing.',
              explanationEn: '`unknown` preserves compiler safety by forcing checks before property access or calls.'
            }
          ],
          assessment: {
            title: 'Multi-Currency Ledger Safety',
            titleEn: 'Branded Ledger Isolation',
            prompt: 'Fotokozani chifukwa chomwe Branded Types zimakhala zero-cost pa runtime.',
            promptEn: 'Explain why Branded Type intersections incur zero runtime memory overhead.',
            passingCriteria: ['Types erased completely during TS->JS compilation', 'No wrapper objects allocated'],
            passingCriteriaEn: ['Phantom brand erased at compile time', 'Primitive value retained directly at runtime']
          },
          furtherReading: ['TypeScript Handbook: Type Compatibility & Assertions'],
          references: [{ label: 'TypeScript Docs: Type Compatibility', url: 'https://www.typescriptlang.org/docs/handbook/type-compatibility.html', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'ts-mod-2-narrowing',
      tier: 'Intermediate',
      title: 'Gawo 2: Discriminated Unions, Type Guards & Control Flow Analysis',
      titleEn: 'Module 2: Domain Modeling, Discriminated Unions & Narrowing Guards',
      summary: 'Kugwiritsa ntchito Discriminated Unions, custom type predicates (x is T), asserts functions, ndi Control Flow Analysis.',
      summaryEn: 'Design unbreakable domain state machines with Discriminated Unions, user-defined predicates, and asserts guards.',
      lessons: [
        L_UNION_NARROWING,
        createLesson({
          slug: 'ts-type-guards-asserts-predicates',
          title: 'Type Narrowing: typeof, in, Type Predicates (`x is T`) & `asserts`',
          titleEn: 'Type Narrowing: typeof, in, Type Predicates (`x is T`) & `asserts`',
          level: 'Intermediate',
          duration: '28 min',
          sandboxType: 'typescript',
          introduction:
            'Pamene mukulandira JSON kuchokera ku server kapena form, muyenera kusintha `unknown` kukhala type yeniyeni. Custom Type Predicates (`val is User`) ndi Assertion Functions (`asserts val is User`) zimatsogolera Control Flow Analysis ya TypeScript.',
          introEn:
            'Built-in `typeof` and `in` checks handle simple branching, while user-defined Type Predicates (`val is T`) and `asserts` functions encapsulate complex runtime shape validation into reusable compiler-understood guards.',
          objectives: [
            'Kugwiritsa ntchito `typeof`, `Array.isArray`, `instanceof`, ndi `in` operator.',
            'Kulemba reusable type guard function yobwezera `obj is Invoice`.',
            'Kulemba assertion function (`assertNonNull<T>`) yoponyera Error ngati value ilibe.'
          ],
          objectivesEn: [
            'Apply `typeof`, `instanceof`, `Array.isArray`, and the `in` operator accurately.',
            'Author custom type predicates (`val is TargetType`) for filtering and guards.',
            'Implement `asserts` functions that narrow subsequent lines automatically.'
          ],
          prerequisites: ['Discriminated Unions'],
          explanationSections: [
            {
              heading: 'Custom Type Predicates mu `.filter()`',
              headingEn: 'Fixing `.filter()` Type Narrowing with Type Predicates',
              body: 'Mu JavaScript, `[1, null, 2].filter(Boolean)` mu TypeScript ya kale imabweretsabe `(number | null)[]` chifukwa TS sinadziwe cholinga cha `Boolean`. Koma `const isPresent = <T>(v: T | null | undefined): v is T => v != null;` imapangitsa `.filter(isPresent)` kutulutsa `number[]` yoyera.',
              bodyEn:
                'Writing a reusable `isDefined<T>(x: T | null | undefined): x is T` predicate lets `.filter(isDefined)` automatically narrow arrays of nullable items cleanly across strict codebases.'
            }
          ],
          terminology: [
            { term: 'Type Predicate', english: 'x is Type Return Signature', chichewa: 'Return type ya boolean yomwe imauza compiler kuti ngati function ibwerera true, x ndi ya mtundu weniweni.' },
            { term: 'Assertion Function', english: 'asserts x is Type', chichewa: 'Function yomwe imaponyera Error ngati check yalephera; ikapambana, mzere wotsatira umakhala narrowed.' }
          ],
          syntaxNotes: 'function isCustomer(val: unknown): val is { id: string; name: string }',
          syntaxNotesEn: 'Predicate guards return boolean and use `param is Type`; assertion guards throw on failure and use `asserts param is Type`.',
          codeExample: `interface Customer {
  id: string;
  name: string;
}

function isCustomer(val: unknown): val is Customer {
  return (
    typeof val === "object" &&
    val !== null &&
    "id" in val &&
    "name" in val &&
    typeof (val as Customer).id === "string"
  );
}

const rawPayloads: unknown[] = [
  { id: "C-10", name: "Dalitso Banda" },
  { broken: true },
  { id: "C-11", name: "Memory Phiri" }
];

const validCustomers = rawPayloads.filter(isCustomer);
console.log("Valid customers:", validCustomers);`,
          lineByLine: [
            { line: 'val is Customer', meaning: 'Ikutsimikizira ku TypeScript kuti ma items onse obwerera pa filter ndi Customer.', meaningEn: 'Narrows validCustomers from unknown[] directly to Customer[].' }
          ],
          expectedOutput: `Valid customers: [{"id":"C-10","name":"Dalitso Banda"},{"id":"C-11","name":"Memory Phiri"}]`,
          practicalDemo: {
            scenarioTitle: 'Runtime `assertNonNull` Guard',
            scenarioTitleEn: 'Fail-Fast Assertion Guard',
            steps: ['Lembani assertExists function.', 'Onani error ikaperekedwa null.'],
            stepsEn: ['Implement assertExists.', 'Throw early when input is nullish.'],
            code: `function assertExists(val: unknown, label: string) {
  if (val === null || val === undefined) {
    throw new Error("Missing required field: " + label);
  }
  return val;
}
console.log(assertExists("MWK-902", "InvoiceRef"));`
          },
          commonMistakes: ['Kulemba `x is Customer` popanda kufufuza `val !== null` chifukwa `typeof null === "object"`.'],
          commonMistakesEn: ['Forgetting `val !== null` when checking `typeof val === "object"` in JavaScript/TypeScript.'],
          troubleshooting: [
            {
              symptom: 'TypeError: Cannot use "in" operator to search for field in null',
              symptomEn: 'Runtime error using `in` on null or primitive',
              cause: '`typeof null === "object"` mwa mbiri ya JS.',
              causeEn: '`typeof null === "object"`, causing `in` to throw if null check was skipped.',
              fix: 'Nthawi zonse yang’anani `typeof v === "object" && v !== null` kaye.',
              fixEn: 'Always guard with `typeof v === "object" && v !== null` first.'
            }
          ],
          exercises: [
            {
              prompt: 'Lembani type guard `isNumberArray(v)` yotsimikizira kuti element iliyonse ndi number.',
              promptEn: 'Write `isNumberArray(v)` verifying an array contains strictly numbers.',
              solution: `const isNumberArray = (v) => Array.isArray(v) && v.every((n) => typeof n === "number");\nconsole.log(isNumberArray([10, 20]), isNumberArray([10, "x"]));`
            }
          ],
          quiz: [
            {
              question: 'Chifukwa chiyani `typeof val === "object"` yokha siikwanira kupeza ngati val ndi plain object?',
              questionEn: 'Why is `typeof val === "object"` alone insufficient in runtime type guards?',
              options: ['`typeof null` imabwerera `"object"` ndiponso arrays ndi `"object"`', 'Imasokoneza numbers', 'Imafuna async'],
              optionsEn: ['`typeof null` evaluates to `"object"`, and arrays are also `"object"`', 'Breaks numbers', 'Requires async'],
              correctIndex: 0,
              explanation: 'You must explicitly check `val !== null` and `!Array.isArray(val)` for plain objects.',
              explanationEn: 'Checking `val !== null` prevents null pointer errors when accessing properties or `in`.'
            }
          ],
          assessment: {
            title: 'API Boundary Guard Suite',
            titleEn: 'API Boundary Guard & Asserts',
            prompt: 'Fotokozani kusiyana kwa signature pakati pa Type Predicate ndi `asserts` function.',
            promptEn: 'Compare return-type signatures and call-site behavior between `x is T` and `asserts x is T`.',
            passingCriteria: ['Boolean check vs throwing invariant assertion'],
            passingCriteriaEn: ['Conditional branch narrowing vs exception-based straight-line narrowing']
          },
          furtherReading: ['TypeScript Handbook: Narrowing with Type Predicates'],
          references: [{ label: 'TypeScript Handbook: Narrowing', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'ts-mod-3-generics',
      tier: 'Intermediate',
      title: 'Gawo 3: Generics Engineering, Constraints, keyof & Variance',
      titleEn: 'Module 3: Generics Engineering, Constraints (`extends keyof`) & Variance',
      summary: 'Kulemba ma reusable functions ndi classes pogwiritsa ntchito Generic parameters, constraints, default types, ndi in/out variance.',
      summaryEn: 'Build reusable, type-safe SDKs with Generic constraints, indexed access types (T[K]), default type parameters, and in/out variance.',
      lessons: [
        createLesson({
          slug: 'ts-generics-constraints-keyof',
          title: 'Generics Mastery: `<T, K extends keyof T>`, Indexed Access & Variance',
          titleEn: 'Generics Mastery: `<T, K extends keyof T>`, Indexed Access & Variance',
          level: 'Advanced',
          duration: '34 min',
          sandboxType: 'typescript',
          introduction:
            'Generics amalola function, interface, kapena class kugwira ntchito ndi mitundu yosiyanasiyana kwinaku ikusunga type safety 100%. M’malo molemba `any` kapena kubwereza function imodzi kwa User, Invoice, ndi Product, mumagwiritsa ntchito `<T>`.',
          introEn:
            'Generics parameterize types the same way functions parameterize values. Constraining type parameters with `<T extends ...>`, extracting property unions with `keyof`, and indexing via `T[K]` eliminate code duplication without losing strict inference.',
          objectives: [
            'Kugwiritsa ntchito `<T, K extends keyof T>` pakupeza properties mosataya types.',
            'Kumvetsa Indexed Access Types (`User["role"]` kapena `T[K]`) ndi default generics (`= Error`).',
            'Kumvetsa Variance (`in` Contravariance vs `out` Covariance).'
          ],
          objectivesEn: [
            'Constrain generic functions cleanly with `<T, K extends keyof T>` and return `T[K]`.',
            'Apply default generic type arguments and indexed lookup types (`T[number]`).',
            'Understand Covariance (`out T`) for producers vs Contravariance (`in T`) for consumers.'
          ],
          prerequisites: ['Type Guards & Discriminated Unions'],
          explanationSections: [
            {
              heading: 'Chifukwa Chake `<T, K extends keyof T>` Ndi Yofunikira',
              headingEn: 'Combining `<T, K extends keyof T>` with Indexed Access `T[K]`',
              body: 'Function `getProp<T, K extends keyof T>(obj: T, key: K): T[K]` imatsimikizira pa compile time kuti: (1) key ilipo mkati mwa obj, ndi (2) mtundu wobwerera ndi mtundu weniweni wa property imeneyo (mwachitsanzo `number` pa age, `string` pa name).',
              bodyEn:
                '`getProp<T, K extends keyof T>(obj: T, key: K): T[K]` guarantees two compile-time invariants simultaneously: callers cannot misspell keys, and TypeScript knows the exact return type corresponding to the chosen key.'
            },
            {
              heading: 'Variance (`in` & `out`) mu TypeScript 4.7+',
              headingEn: 'Understanding Type Variance (`out` Covariance vs `in` Contravariance)',
              body: '`Producer<out T>` imangobweza `T` (`() => T`) motero `Dog` ikhoza kukhala `Animal` (Covariant). `Consumer<in T>` imalandira `T` (`(x: T) => void`) motero `Consumer<Animal>` imakwanira pamene mukufuna `Consumer<Dog>` (Contravariant).',
              bodyEn:
                'Out-positions (`() => T`) are Covariant: a Producer<Dog> is assignable to Producer<Animal>. Function parameter inputs (`(x: T) => void`) are Contravariant (`in`): a handler accepting any Animal safely handles Dogs.'
            }
          ],
          terminology: [
            { term: 'keyof T', english: 'Index Type Query Operator', chichewa: 'Imapanga union ya mayina onse a ma keys a T.' },
            { term: 'T[K]', english: 'Indexed Access Type', chichewa: 'Imatenga mtundu weniweni wa property K mkati mwa T.' }
          ],
          syntaxNotes: 'function groupBy<T, K extends keyof T>(items: T[], key: K): Record<string, T[]>',
          syntaxNotesEn: 'Use <T extends object, K extends keyof T> and optional Variance annotations (interface Box<out T>).',
          codeExample: `function getField<T extends object, K extends keyof T>(record: T, key: K): T[K] {
  return record[key];
}

function groupByKey<T extends Record<string, any>>(items: T[], key: keyof T) {
  const grouped: Record<string, T[]> = {};
  for (const item of items) {
    const bucket = String(item[key]);
    if (!grouped[bucket]) grouped[bucket] = [];
    grouped[bucket].push(item);
  }
  return grouped;
}

const orders = [
  { id: "O1", district: "Lilongwe", total: 85000 },
  { id: "O2", district: "Blantyre", total: 42000 },
  { id: "O3", district: "Lilongwe", total: 64000 }
];

console.log("First district:", getField(orders[0], "district"));
console.log("Grouped:", groupByKey(orders, "district"));`,
          lineByLine: [
            { line: 'getField<T extends object, K extends keyof T>(record: T, key: K): T[K]', meaning: 'Ikufotokoza generic link pakati pa object, key, ndi return type.', meaningEn: 'Links the key parameter directly to the keys of T and narrows the return type to T[K].' }
          ],
          expectedOutput: `First district: Lilongwe
Grouped: {"Lilongwe":[...],"Blantyre":[...]}`,
          practicalDemo: {
            scenarioTitle: 'Extracting Array Element Type `T[number]`',
            scenarioTitleEn: 'Working with Tuple & Array Indexed Access',
            steps: ['Gwiritsani ntchito `as const` arrays popanga lookup dictionaries.'],
            stepsEn: ['Iterate readonly tuples safely with generic mappers.'],
            code: `const DISTRICTS = ["Lilongwe", "Blantyre", "Mzuzu", "Zomba"] as const;
function mapLabels<T extends string>(items: readonly T[], fn: (x: T) => string) {
  return items.map(fn);
}
console.log(mapLabels(DISTRICTS, (d) => d.toUpperCase()));`
          },
          commonMistakes: ['Kuika generic `<T>` pamalo pomwe T ikungogwiritsidwa ntchito kamodzi pokha (`function log<T>(x: T): void`) — m’malo mwake gwiritsani ntchito `unknown`!'],
          commonMistakesEn: ['Adding pointless single-use generics (`function log<T>(x: T): void`) instead of `unknown`. A generic should relate two or more parameters or the return type!'],
          troubleshooting: [
            {
              symptom: 'Type T is not assignable to type K',
              symptomEn: 'Cannot assign to indexed signature or type T[K]',
              cause: 'Generics zimatchedwa ndi unknown inputs mkati mwa function body.',
              causeEn: 'Writing to `obj[key]` inside a generic function fails when `T[K]` could be a strict intersection.',
              fix: 'Pezani read access pogwiritsa ntchito `T[K]` kapena konzani explicit constraint.',
              fixEn: 'Add an upper bound constraint like `T extends Record<string, unknown>`.'
            }
          ],
          exercises: [
            {
              prompt: 'Lembani generic function `pluckUnique<T>(items: T[], key: keyof T)` yotenga mitundu yosabwerezana.',
              promptEn: 'Write `pluckUnique` returning deduplicated field values from an object array.',
              solution: `function pluckUnique(items, key) {\n  return [...new Set(items.map((x) => x[key]))];\n}\nconsole.log(pluckUnique([{ c: "LLW" }, { c: "BT" }, { c: "LLW" }], "c"));`
            }
          ],
          quiz: [
            {
              question: 'Ndi liti pamene generic `<T>` imafunikiradi mu function signature?',
              questionEn: 'When is a generic type parameter `<T>` genuinely justified on a function?',
              options: ['Nthawi iliyonse', 'Pamene imalumikiza types pakati pa inputs ziwiri kapena input ndi return type', 'Pokonza CSS'],
              optionsEn: ['Always', 'When it establishes a relationship between at least two parameters or parameter and return type', 'For CSS layout'],
              correctIndex: 1,
              explanation: 'The Golden Rule of Generics: if T appears only once in parameters and not in the return type, prefer the concrete constraint or `unknown`.',
              explanationEn: 'A generic that only appears once does not relate anything and adds needless complexity.'
            }
          ],
          assessment: {
            title: 'Type-Safe Repository Class',
            titleEn: 'Generic Repository Pattern',
            prompt: 'Fotokozani interface `Repository<T extends { id: string }>` yokhala ndi `findById` ndi `save`.',
            promptEn: 'Design `Repository<T extends { id: string }>` supporting strict `findById` and `save`.',
            passingCriteria: ['Uses id constraint on T', 'Returns T | undefined cleanly'],
            passingCriteriaEn: ['Enforces { id: string } constraint on T', 'Explicitly models T | undefined return']
          },
          furtherReading: ['TypeScript Handbook: Generics & Keyof Type Operator'],
          references: [{ label: 'TypeScript Docs: Generics', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html', type: 'Technical Reference' }]
        }),
        createLesson({
          slug: 'ts-generic-async-state-patterns',
          title: 'Generic Async Patterns: ApiResult<T, E>, Pagination & Typed Fetch',
          titleEn: 'Generic Async Patterns: ApiResult<T, E>, Pagination & Typed Fetch',
          level: 'Advanced',
          duration: '30 min',
          sandboxType: 'typescript',
          introduction:
            'M’ma app akuluakulu a React ndi Node.js, ma network calls amafunika wrappers zosonyeza Success<T> kapena Failure<E>, pagination metadata, ndi default generic parameters.',
          introEn:
            'Production React and Node codebases unify async contracts using generic envelopes like `Result<T, E = Error>` and `PaginatedResponse<T>`, giving callers uniform error handling without unhandled exceptions.',
          objectives: [
            'Kupanga generic `Result<T, E = string>` Result monad pattern.',
            'Kumanga generic `Paginated<T>` response interface ndi default type args.'
          ],
          objectivesEn: [
            'Model fallible computations cleanly using a generic `Result<T, E = string>` union.',
            'Compose `Paginated<T>` response envelopes and typed async orchestrators.'
          ],
          prerequisites: ['Generics & Discriminated Unions'],
          explanationSections: [
            {
              heading: 'Result<T, E> M’malo mwa Silent Exceptions',
              headingEn: 'Result<T, E> Over Untyped Thrown Exceptions',
              body: '`throw new Error()` mu TypeScript siimaonekera mu function return type. Koma `type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E }` imakakamiza wogwiritsa ntchito kufufuza `if (!res.ok)` asanatenge `res.value`.',
              bodyEn:
                'TypeScript `catch (e)` blocks default to `unknown` because any value can be thrown. Returning a generic `Result<T, E>` encodes expected domain failures explicitly into the type signature.'
            }
          ],
          terminology: [
            { term: 'Default Type Parameter', english: 'Generic Default (E = Error)', chichewa: 'Mtundu wosankhidwa wokha ngati wogwiritsa ntchito sanapereke generic parameter yachiwiri.' },
            { term: 'Discriminated Result', english: 'Either / Result Envelope', chichewa: 'Union ya ok: true (yokhala ndi value: T) ndi ok: false (yokhala ndi error: E).' }
          ],
          syntaxNotes: 'type Result<T, E = string> = { ok: true; data: T } | { ok: false; error: E };',
          syntaxNotesEn: 'Combine Discriminated Unions with Default Generic Type Parameters (`E = Error`) for ergonomic SDKs.',
          codeExample: `type Result<T, E = string> =
  | { ok: true; data: T }
  | { ok: false; error: E };

function safeDivide(a: number, b: number): Result<number> {
  if (b === 0) return { ok: false, error: "Division by zero is forbidden" };
  return { ok: true, data: a / b };
}

function paginate<T>(items: T[], page: number, pageSize: number) {
  const start = (page - 1) * pageSize;
  return {
    page,
    totalItems: items.length,
    rows: items.slice(start, start + pageSize)
  };
}

console.log(safeDivide(100, 4));
console.log(safeDivide(100, 0));
console.log(paginate(["Jan", "Feb", "Mar", "Apr", "May"], 2, 2));`,
          lineByLine: [
            { line: 'safeDivide(a, b): Result<number>', meaning: 'Imagwiritsa ntchito default type E = string popanda kubwereza.', meaningEn: 'Uses the default E = string parameter automatically.' },
            { line: 'paginate<T>(items: T[], ...)', meaning: 'Imasunga mtundu wa elements mkati mwa rows.', meaningEn: 'Preserves exact element type T on paginated rows.' }
          ],
          expectedOutput: `{"ok":true,"data":25}
{"ok":false,"error":"Division by zero is forbidden"}
{"page":2,"totalItems":5,"rows":["Mar","Apr"]}`,
          practicalDemo: {
            scenarioTitle: 'Transforming Result Values Safely (`mapResult`)',
            scenarioTitleEn: 'Functional `mapResult` Combinator',
            steps: ['Mangani helper yomwe imasintha data ngati ok === true yokha.'],
            stepsEn: ['Implement a mapper that skips transformation on failure branches cleanly.'],
            code: `function mapResult<T, U>(res: any, fn: (v: T) => U) {
  return res.ok ? { ok: true, data: fn(res.data) } : res;
}
console.log(mapResult({ ok: true, data: 50 }, (n: number) => n * 2));
console.log(mapResult({ ok: false, error: "Network down" }, (n: number) => n * 2));`
          },
          commonMistakes: ['Kusintha error field kukhala `any` mkati mwa try/catch.'],
          commonMistakesEn: ['Typing caught errors as `any` instead of narrowing `unknown` via `err instanceof Error`.'],
          troubleshooting: [
            {
              symptom: 'res.data is possibly undefined or does not exist',
              symptomEn: 'Property data does not exist on Result<T, E>',
              cause: 'Mwayesa kutenga `res.data` musanayang’ane `if (res.ok)`.',
              causeEn: 'Accessed `res.data` before narrowing `res.ok === true`.',
              fix: 'Ikani `if (!res.ok) return;` choyamba.',
              fixEn: 'Guard with `if (!res.ok)` first.'
            }
          ],
          exercises: [
            {
              prompt: 'Lembani `parseJsonResult(str)` yobwezera `{ ok: true, data }` kapena `{ ok: false, error }`.',
              promptEn: 'Write `parseJsonResult(str)` returning a Result union instead of throwing.',
              solution: `function parseJsonResult(str) {\n  try { return { ok: true, data: JSON.parse(str) }; }\n  catch (e) { return { ok: false, error: e.message }; }\n}\nconsole.log(parseJsonResult("{bad"));`
            }
          ],
          quiz: [
            {
              question: 'Mkati mwa TypeScript `useUnknownInCatchVariables` (strict mode), mtundu wa `err` mu `catch (err)` ndi chiyani?',
              questionEn: 'With TypeScript strict mode enabled, what is the type of `err` inside `catch (err)`?',
              options: ['Error', 'any', 'unknown'],
              optionsEn: ['Error', 'any', 'unknown'],
              correctIndex: 2,
              explanation: 'Strict mode sets caught variables to `unknown` because JavaScript allows throwing strings or numbers.',
              explanationEn: '`useUnknownInCatchVariables` types `err` as `unknown` since any JS value can be thrown.'
            }
          ],
          assessment: {
            title: 'SDK Result Pipeline',
            titleEn: 'Generic Typed SDK Wrapper',
            prompt: 'Konzani `unwrapOr<T>(res: Result<T>, fallback: T): T`.',
            promptEn: 'Design `unwrapOr<T>(res: Result<T>, fallback: T): T`.',
            passingCriteria: ['Returns res.data when ok is true, fallback otherwise'],
            passingCriteriaEn: ['Narrowed branch returns T unconditionally']
          },
          furtherReading: ['TypeScript Handbook: Type Parameters & Result Patterns'],
          references: [{ label: 'TypeScript 4.4 Release Notes: unknown in catch', url: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-4.html', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'ts-mod-4-utilities',
      tier: 'Advanced',
      title: 'Gawo 4: Built-In & Custom Utility Types Mastery',
      titleEn: 'Module 4: Built-In & Custom Utility Types Cookbook',
      summary: 'Partial, Required, Readonly, Pick, Omit, Record, Extract, Exclude, NonNullable, ReturnType, Parameters, Awaited + Custom Utilities.',
      summaryEn: 'Master every standard TypeScript Utility Type and author stricter custom utilities like StrictOmit, PickByType & Prettify.',
      lessons: [
        createLesson({
          slug: 'ts-builtin-utility-types',
          title: 'All Built-In Utility Types: Pick, Omit, Record, Extract, Awaited & ReturnType',
          titleEn: 'All Built-In Utility Types: Pick, Omit, Record, Extract, Awaited & ReturnType',
          level: 'Advanced',
          duration: '32 min',
          sandboxType: 'typescript',
          introduction:
            'Osabwereza kulemba interfaces za CreateUserDTO, UpdateUserDTO, ndi UserPreview pamanja! TypeScript ili ndi Utility Types zomwe zimatenga interface imodzi nkupanga mitundu ina yonse.',
          introEn:
            'Maintaining separate interfaces for full database entities, PATCH updates, and public DTOs invites drift. TypeScript ships powerful built-in Utility Types (`Partial`, `Pick`, `Omit`, `Record`, `Exclude`, `Extract`, `ReturnType`, `Parameters`, `Awaited`) to derive everything from one model.',
          objectives: [
            'Kugwiritsa ntchito `Partial<T>`, `Required<T>`, `Readonly<T>`, `Pick<T, K>`, `Omit<T, K>`, ndi `Record<K, V>`.',
            'Kusiyanitsa Union utilities (`Exclude`, `Extract`, `NonNullable`) ndi Object utilities (`Pick`, `Omit`).',
            'Kugwiritsa ntchito `ReturnType<typeof fn>`, `Parameters<typeof fn>`, ndi `Awaited<T>`.'
          ],
          objectivesEn: [
            'Derive create/update/summary DTOs cleanly with `Partial`, `Required`, `Readonly`, `Pick`, `Omit`, and `Record`.',
            'Distinguish union filters (`Exclude`/`Extract`/`NonNullable`) from object key transformers (`Pick`/`Omit`).',
            'Extract live function signatures using `ReturnType`, `Parameters`, and recursive `Awaited`.'
          ],
          prerequisites: ['Generics & keyof'],
          explanationSections: [
            {
              heading: 'Object Utilities vs Union Utilities (Osasokoneza!)',
              headingEn: 'Pick/Omit (Object Keys) vs Extract/Exclude (Union Members)',
              body: '`Pick<User, "id" | "name">` ndi `Omit<User, "passwordHash">` zimagwira ntchito pa **Object keys**. Koma `Exclude<Role, "guest">` ndi `Extract<Event, { type: "click" }>` zimagwira ntchito pa **Union types**!',
              bodyEn:
                'A classic mistake is mixing up `Omit` and `Exclude`: `Pick`/`Omit` operate on Object property names (`keyof T`), whereas `Extract`/`Exclude` filter members out of Union types (`A | B | C`).'
            },
            {
              heading: 'Deriving Types From Existing Functions (`typeof fn`)',
              headingEn: 'Single Source of Truth via `ReturnType<typeof fn>` & `Awaited`',
              body: 'Mukakhala ndi `async function loadPayroll() { ... }`, gwiritsani ntchito `type PayrollData = Awaited<ReturnType<typeof loadPayroll>>;` m’malo molembanso interface yatsopano.',
              bodyEn:
                'Combine `Awaited<ReturnType<typeof asyncFn>>` to extract the resolved output type of any third-party or internal async function automatically.'
            }
          ],
          terminology: [
            { term: 'Record<K, V>', english: 'Typed Dictionary Mapping', chichewa: 'Imapanga object yomwe ma keys onse a union K ayenera kukhala ndi mtundu V.' },
            { term: 'Awaited<T>', english: 'Recursive Promise Unwrapper', chichewa: 'Imavumbulutsa mtundu womwe uli mkati mwa Promise<Promise<T>>.' }
          ],
          syntaxNotes: 'type PatchDto = Partial<Omit<Product, "id" | "createdAt">>;',
          syntaxNotesEn: 'Use Record<UnionKeys, Value> to guarantee exhaustive dictionary entries for every enum/union key.',
          codeExample: `interface Product {
  id: string;
  title: string;
  priceMwk: number;
  stock: number;
}

// Simulating Omit<Product, "id"> & Partial<...> at runtime
function applyProductPatch(
  existing: Product,
  patch: Record<string, any>
): Product {
  const safePatch = { ...patch };
  delete safePatch.id; // Enforce Omit<Product, "id"> discipline
  return { ...existing, ...safePatch };
}

const laptop: Product = { id: "P-100", title: "ThinkPad T14", priceMwk: 980000, stock: 5 };
const updated = applyProductPatch(laptop, { priceMwk: 950000, id: "HACKED" });
console.log("Updated Product (ID protected):", updated);`,
          lineByLine: [
            { line: 'delete safePatch.id', meaning: 'Ikufanana ndi `Partial<Omit<Product, "id">>` yoletsa kusintha primary key.', meaningEn: 'Demonstrates runtime enforcement of `Omit<Product, "id">` update contracts.' }
          ],
          expectedOutput: `Updated Product (ID protected): {"id":"P-100","title":"ThinkPad T14","priceMwk":950000,"stock":5}`,
          practicalDemo: {
            scenarioTitle: 'Exhaustive `Record<Role, number>` Permission Matrix',
            scenarioTitleEn: 'Exhaustive Dictionary via `Record<K, V>`',
            steps: ['Pezani role ya munthu mkati mwa dictionary.', 'Yesani permissions za admin ndi viewer.'],
            stepsEn: ['Verify every role key exists in the map.', 'Query permissions cleanly.'],
            code: `const ROLE_LEVELS = { admin: 3, editor: 2, viewer: 1 } as const;
console.log("Admin level:", ROLE_LEVELS["admin"], "| Keys:", Object.keys(ROLE_LEVELS));`
          },
          commonMistakes: ['Kugwiritsa ntchito `Omit<T, K>` popanda kudziwa kuti TypeScript `Omit` siyichenjeza ngati mulemba key K yomwe kulibe mu T!'],
          commonMistakesEn: ['Assuming `Omit<User, "typoKey">` warns on typos; standard `Omit` allows any `PropertyKey` unless wrapped as `StrictOmit`.'],
          troubleshooting: [
            {
              symptom: 'Omit<User, "emial"> did not throw a compiler error',
              symptomEn: 'Misspelled key inside Omit<T, K> compiles silently',
              cause: 'Built-in `Omit<T, K extends keyof any>` siimachita restrict K to `keyof T`.',
              causeEn: 'TypeScript’s built-in `Omit` accepts any `PropertyKey` by design.',
              fix: 'Pangani `type StrictOmit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>`.',
              fixEn: 'Define `type StrictOmit<T, K extends keyof T> = Omit<T, K>` to catch typos.'
            }
          ],
          exercises: [
            {
              prompt: 'Lembani statement ya Utility Type yopangira `UserSummary` yokhala ndi `id` ndi `email` okha kuchokera ku `User`.',
              promptEn: 'Write the TypeScript type expression deriving `UserSummary` with only `id` and `email` from `User`.',
              solution: `// type UserSummary = Pick<User, "id" | "email">;\nconsole.log("Use Pick<User, 'id' | 'email'>");`
            }
          ],
          quiz: [
            {
              question: 'Ndi Utility Type iti yomwe imachotsa `null` ndi `undefined` pa `string | null | undefined`?',
              questionEn: 'Which built-in utility strips `null` and `undefined` from `string | null | undefined`?',
              options: ['Required<T>', 'NonNullable<T>', 'Pick<T>'],
              optionsEn: ['Required<T>', 'NonNullable<T>', 'Pick<T>'],
              correctIndex: 1,
              explanation: '`NonNullable<T>` filters `null` and `undefined` out of any union type.',
              explanationEn: '`NonNullable<T>` is implemented as `T & {}` (or `Exclude<T, null | undefined>`).'
            }
          ],
          assessment: {
            title: 'DTO Derivation Blueprint',
            titleEn: 'Complete CRUD DTO Type Architecture',
            prompt: 'Lembani signatures za `CreateDto`, `UpdateDto`, ndi `PublicView` kuchokera ku `Employee` imodzi.',
            promptEn: 'Show how `CreateDto`, `UpdateDto`, and `PublicView` derive from one canonical `Employee` interface.',
            passingCriteria: ['Uses Omit, Partial, and Pick accurately'],
            passingCriteriaEn: ['Correctly combines Omit, Partial, and Pick with zero duplication']
          },
          furtherReading: ['TypeScript Handbook: Utility Types Reference'],
          references: [{ label: 'TypeScript Docs: Utility Types', url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html', type: 'Technical Reference' }]
        }),
        createLesson({
          slug: 'ts-custom-utility-types-cookbook',
          title: 'Custom Utility Types Cookbook: StrictOmit, Prettify & PickByType',
          titleEn: 'Custom Utility Types Cookbook: StrictOmit, Prettify & PickByType',
          level: 'Professional',
          duration: '34 min',
          sandboxType: 'typescript',
          introduction:
            'Akatswiri amapanga custom utility types zawozake kuti code ikhale yosavuta kuwerenga ndi yotetezeka: monga `Prettify<T>` yosungunula ma intersections mu IDE tooltips, `StrictOmit`, ndi `PickByType<T, ValueType>`.',
          introEn:
            'Senior engineers craft domain-tailored utilities in a shared `types.ts` module: `Prettify<T>` to flatten unreadable intersection tooltips, `StrictOmit<T, K>` to catch typos, and `PickByType<T, V>` to extract only numeric or string fields.',
          objectives: [
            'Kupanga `Prettify<T>` posonyeza clean object shapes mu IDE hover.',
            'Kumanga `StrictOmit<T, K extends keyof T>` ndi `RequiredKeys<T>`.',
            'Kugwiritsa ntchito `PickByType<T, V>` kusankha ma properties malinga ndi value type.'
          ],
          objectivesEn: [
            'Write `Prettify<T>` to flatten nested intersections for clean DX tooltips.',
            'Build `StrictOmit<T, K extends keyof T>` and `NullableFields<T>`.',
            'Author `PickByType<T, V>` using Mapped Key Remapping (`as`).'
          ],
          prerequisites: ['All Built-In Utility Types'],
          explanationSections: [
            {
              heading: 'Chifukwa Chake `Prettify<T>` Ndi Yotchuka Kwambiri',
              headingEn: 'Improving Developer Experience with `Prettify<T>`',
              body: '`type Prettify<T> = { [K in keyof T]: T[K] } & {};` imawonetsa properties zonse pamodzi mukayika mouse pa variable, m’malo mowonetsa `Pick<User, "id"> & Partial<Profile>` yovuta kuwerenga.',
              bodyEn:
                '`type Prettify<T> = { [K in keyof T]: T[K] } & {}` forces TypeScript’s hover card to resolve complex intersections into a flat object preview—saving teams hours when debugging large DTO compositions.'
            }
          ],
          terminology: [
            { term: 'Prettify<T>', english: 'Intersection Flattener Helper', chichewa: 'Utility yomwe imasonyeza ma properties onse poyera pa IDE hover tooltip.' },
            { term: 'StrictOmit<T, K>', english: 'Key-Constrained Omit', chichewa: 'Omit yomwe imatsimikizira kuti K ilidi mkati mwa T.' }
          ],
          syntaxNotes: 'type PickByType<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] };',
          syntaxNotesEn: 'Use `as T[K] extends V ? K : never` inside a Mapped Type to filter object fields by value type.',
          codeExample: `// Simulating PickByType<T, "number"> & sumNumericFields helper
function sumNumericFields(obj: Record<string, unknown>): number {
  let total = 0;
  for (const key of Object.keys(obj)) {
    const val = obj[key];
    if (typeof val === "number") total += val;
  }
  return total;
}

const payrollItem = {
  employee: "Chikondi Banda",
  basePay: 450000,
  housingAllowance: 85000,
  transportAllowance: 35000,
  verified: true
};

console.log("Total numeric compensation (MWK):", sumNumericFields(payrollItem));`,
          lineByLine: [
            { line: 'if (typeof val === "number")', meaning: 'Ikufanana ndi `PickByType<Payroll, number>` kusankha nambala zokha.', meaningEn: 'Runtime counterpart to `PickByType<Payroll, number>` selecting only numeric properties.' }
          ],
          expectedOutput: `Total numeric compensation (MWK): 570000`,
          practicalDemo: {
            scenarioTitle: 'Enforcing Strict Keys Before Patching',
            scenarioTitleEn: 'Validating Allowed Patch Keys Against Schema',
            steps: ['Lembani whitelist ya ma keys ovomerezeka.', 'Kanani keys zosadziwika.'],
            stepsEn: ['Check incoming keys against allowed list.', 'Reject typos immediately.'],
            code: `function strictPick(obj: Record<string, any>, keys: string[]) {
  const res: Record<string, any> = {};
  for (const k of keys) {
    if (!(k in obj)) throw new Error("StrictOmit/Pick error: unknown key " + k);
    res[k] = obj[k];
  }
  return res;
}
console.log(strictPick({ id: 1, name: "Mphatso" }, ["name"]));`
          },
          commonMistakes: ['Kupanga recursive deep types zomwe sizisiya pa Date, RegExp, kapena Functions.'],
          commonMistakesEn: ['Letting custom recursive utilities walk into `Date` or `Function` prototypes instead of stopping at built-in primitives.'],
          troubleshooting: [
            {
              symptom: 'Hover tooltip shows messy A & B & Omit<C, "x">',
              symptomEn: 'Unreadable composite type in IDE tooltip',
              cause: 'Intersections zimasungidwa lazily ndi compiler.',
              causeEn: 'TypeScript preserves alias names lazily until mapped.',
              fix: 'Kulungani ndi `Prettify<T>`.',
              fixEn: 'Wrap the final exported type alias in `Prettify<...>`.'
            }
          ],
          exercises: [
            {
              prompt: 'Lembani `RequireKeys<T, K extends keyof T>` pogwiritsa ntchito intersection ya `T` ndi `Required<Pick<T, K>>`.',
              promptEn: 'Show the TypeScript definition of `RequireKeys<T, K extends keyof T>`.',
              solution: `// type RequireKeys<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;\nconsole.log("RequireKeys keeps other fields as-is while forcing K required.");`
            }
          ],
          quiz: [
            {
              question: 'Mkati mwa Mapped Type `[K in keyof T as Condition ? K : never]`, kodi `never` imachita chiyani?',
              questionEn: 'Inside `[K in keyof T as Condition ? K : never]`, what does returning `never` do?',
              options: ['Imaponya error', 'Imachotsa key imeneyo mu result type', 'Imasintha key kukhala any'],
              optionsEn: ['Throws an error', 'Filters/omits that key cleanly from the resulting mapped object type', 'Turns the key into any'],
              correctIndex: 1,
              explanation: 'Key remapping filters out any key whose `as` clause evaluates to `never`.',
              explanationEn: 'Returning `never` in the key-remapping `as` clause drops that property from the output type.'
            }
          ],
          assessment: {
            title: 'Shared Enterprise `types.ts` Module',
            titleEn: 'Custom Utility Types Toolkit',
            prompt: 'Fotokozani mmene `StrictOmit`, `Prettify`, ndi `PickByType` zimachepetsera bugs.',
            promptEn: 'Explain how `StrictOmit`, `Prettify`, and `PickByType` strengthen enterprise codebases.',
            passingCriteria: ['Typo detection on Omit keys', 'Clean IDE tooltips', 'Value-based field filtering'],
            passingCriteriaEn: ['Compile-time key typo prevention', 'Readable tooltips', 'Value-type filtering']
          },
          furtherReading: ['TypeScript Handbook: Key Remapping in Mapped Types'],
          references: [{ label: 'TypeScript 4.1 Docs: Key Remapping', url: 'https://www.typescriptlang.org/docs/handbook/2/mapped-types.html', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'ts-mod-5-typelevel',
      tier: 'Professional',
      title: 'Gawo 5: Type-Level Programming (Conditional, infer, Template Literals)',
      titleEn: 'Module 5: Type-Level Programming (Conditional, infer, Template Literals & Recursion)',
      summary: 'Conditional Types, infer pattern matching, Template Literal Types, ndi Recursive Deep types.',
      summaryEn: 'Program the TypeScript type checker directly with Conditional Types, infer, Template Literal parsers, and recursive transforms.',
      lessons: [
        L_GENERICS_CONDITIONAL,
        createLesson({
          slug: 'ts-template-literals-and-recursive-types',
          title: 'Template Literal Types, Intrinsics (`Capitalize`) & Recursive Deep Types',
          titleEn: 'Template Literal Types, Intrinsics (`Capitalize`) & Recursive Deep Types',
          level: 'Professional',
          duration: '34 min',
          sandboxType: 'typescript',
          introduction:
            'Template Literal Types zimagwiritsa ntchito backtick syntax pa **ma types okha**! Zimathandiza kumanga strongly-typed event names (`onClick`, `onSubmit`), CSS tokens (`mt-4`, `p-2`), ndi REST URL parameter parsers (`/users/:id`).',
          introEn:
            'Template Literal Types bring JavaScript string interpolation into the TypeScript type system. Paired with intrinsic string manipulation types (`Capitalize`, `Uppercase`) and recursive conditional parsing, you can type-check event buses, Tailwind classes, and URL params at compile time.',
          objectives: [
            'Kupanga union combinations pogwiritsa ntchito Template Literals (`"on" + Capitalize<Event>`).',
            'Kugwiritsa ntchito `Uppercase`, `Lowercase`, `Capitalize`, ndi `Uncapitalize`.',
            'Kumvetsa Recursive URL parameter extraction ndi `DeepPartial<T>` / `DeepReadonly<T>`.'
          ],
          objectivesEn: [
            'Generate Cartesian type unions like `on${Capitalize<EventName>}` automatically.',
            'Transform casing at the type level using intrinsic helpers (`Capitalize`, `Uppercase`).',
            'Write recursive string-splitting types and depth-bounded object utilities (`DeepReadonly`).'
          ],
          prerequisites: ['Conditional Types & Mapped Types'],
          explanationSections: [
            {
              heading: 'Cartesian Product wa Ma Unions',
              headingEn: 'Automatic Union Distribution Inside Template Literals',
              body: 'Ngati `type Axis = "top" | "bottom"` ndi `type Size = 1 | 2`, ndiye `type Margin = "m-" + Axis + "-" + Size` imabala combinations zinayi zokha pa compile time! Palibe typo yomwe idzalowa.',
              bodyEn:
                'Interpolating two union types inside a Template Literal produces their full Cartesian product automatically—making typed CSS utilities, i18n keys, and event names typo-proof.'
            }
          ],
          terminology: [
            { term: 'Template Literal Type', english: 'String Pattern Type', chichewa: 'Type yopangidwa ndi template pattern monga `btn-${Size}` yomwe imayang’anira mawu.' },
            { term: 'Intrinsic Helper', english: 'Capitalize<S> / Uppercase<S>', chichewa: 'Compiler-built-in type functions zosinthira makulidwe a zilembo.' }
          ],
          syntaxNotes: 'type EventHandlerName<T extends string> = `on${Capitalize<T>}`;',
          syntaxNotesEn: 'Use `${infer Param}` inside Template Literal conditional types to parse structured strings.',
          codeExample: `// Simulating typed event bus & URL param extraction at runtime
function buildEventNames(events: string[]) {
  return events.map((e) => "on" + e[0].toUpperCase() + e.slice(1));
}

function extractRouteParams(pattern: string): string[] {
  return pattern
    .split("/")
    .filter((seg) => seg.startsWith(":"))
    .map((seg) => seg.slice(1));
}

console.log("Event handler keys:", buildEventNames(["paymentSettled", "invoiceCreated"]));
console.log("Route params:", extractRouteParams("/api/branches/:branchId/invoices/:invoiceId"));`,
          lineByLine: [
            { line: 'extractRouteParams(pattern)', meaning: 'Ikufanana ndi recursive type `ExtractParams<"/branches/:branchId">`.', meaningEn: 'Runtime mirror of recursive Template Literal inference `T extends `${string}:${infer Param}/${infer Rest}` ? ...`.' }
          ],
          expectedOutput: `Event handler keys: ["onPaymentSettled","onInvoiceCreated"]
Route params: ["branchId","invoiceId"]`,
          practicalDemo: {
            scenarioTitle: 'Runtime Counterpart to `DeepFreeze` / `DeepReadonly<T>`',
            scenarioTitleEn: 'Recursive Immutability Enforcement',
            steps: ['Freeze nested configuration recursively.', 'Verify nested protection works.'],
            stepsEn: ['Apply Object.freeze recursively just like DeepReadonly<T>.', 'Test nested stability.'],
            code: `function deepFreeze(obj: any) {
  Object.freeze(obj);
  for (const val of Object.values(obj)) {
    if (val && typeof val === "object" && !Object.isFrozen(val)) deepFreeze(val);
  }
  return obj;
}
const cfg = deepFreeze({ app: "Softkhlome", db: { port: 5432 } });
console.log("Frozen db:", Object.isFrozen(cfg.db));`
          },
          commonMistakes: ['Kupanga unions zazikulu kwambiri (monga unions 5 x 10 x 20 = 10,000+) zomwe zimaposa compiler limit ya 100,000 union elements.'],
          commonMistakesEn: ['Multiplying 4+ large unions inside one Template Literal Type, hitting TS’s 100k union-size cap.'],
          troubleshooting: [
            {
              symptom: 'Expression produces a union type that is too complex to represent (TS2590)',
              symptomEn: 'TS2590: Union type too complex to represent',
              cause: 'Cartesian explosion ya ma unions akuluakulu mkati mwa template literal.',
              causeEn: 'Too many large unions combined in one template literal caused combinatorial explosion.',
              fix: 'Gawanizani ma patterns kapena gwiritsani ntchito `${string}` kwa dynamic segments.',
              fixEn: 'Relax intermediate segments with `${string}` or validate dynamically at runtime.'
            }
          ],
          exercises: [
            {
              prompt: 'Ndi combinations zingati zomwe `type Grid = `${"sm" | "md"}-${1 | 2 | 3}`` imapanga?',
              promptEn: 'How many exact string literals does `${"sm" | "md"}-${1 | 2 | 3}` expand to?',
              solution: `console.log("2 x 3 = 6 literal combinations: sm-1, sm-2, sm-3, md-1, md-2, md-3");`
            }
          ],
          quiz: [
            {
              question: 'Kodi `Capitalize<"click">` mu TypeScript imatulutsa mtundu uti?',
              questionEn: 'What type does `Capitalize<"click">` evaluate to in TypeScript?',
              options: ['"CLICK"', '"Click"', '"click"'],
              optionsEn: ['"CLICK"', '"Click"', '"click"'],
              correctIndex: 1,
              explanation: '`Capitalize<S>` uppercases only the first character ("Click"), whereas `Uppercase<S>` uppercases every character.',
              explanationEn: '`Capitalize<S>` transforms only the leading character to uppercase.'
            }
          ],
          assessment: {
            title: 'Typed Express/Router URL Params',
            titleEn: 'Template Literal Route Param Spec',
            prompt: 'Fotokozani mmene `infer` mkati mwa Template Literal imathandizira Express/Hono/tRPC routes.',
            promptEn: 'Explain how `T extends `${string}:${infer P}/${infer R}`` powers zero-config typed routers.',
            passingCriteria: ['Correct base case and recursive branch'],
            passingCriteriaEn: ['Covers multi-segment recursion and final parameter base case']
          },
          furtherReading: ['TypeScript Docs: Template Literal Types'],
          references: [{ label: 'TypeScript Docs: Template Literal Types', url: 'https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html', type: 'Technical Reference' }]
        })
      ]
    },
    {
      id: 'ts-mod-6-architecture',
      tier: 'Professional',
      title: 'Gawo 6: Compiler Architecture (tsconfig), satisfies, .d.ts & Zod',
      titleEn: 'Module 6: Compiler Architecture (tsconfig), satisfies, .d.ts Declarations & Zod',
      summary: 'tsconfig.json strictness flags, satisfies operator, Declaration Merging, ambient .d.ts, Zod validation & TS perf.',
      summaryEn: 'Configure enterprise tsconfig.json safety flags, use satisfies, write .d.ts declarations, and bridge runtime JSON with Zod.',
      lessons: [
        createLesson({
          slug: 'ts-compiler-tsconfig-satisfies-dts',
          title: 'Compiler Hardening: tsconfig.json, satisfies, Declaration Merging & .d.ts',
          titleEn: 'Compiler Hardening: tsconfig.json, satisfies, Declaration Merging & .d.ts',
          level: 'Professional',
          duration: '34 min',
          sandboxType: 'typescript',
          introduction:
            'Kukhazikitsa TypeScript m’kampani sikungolemba code kokha; kumaphatikizapo kuumitsa `tsconfig.json`, kugwiritsa ntchito `satisfies` (TS 4.9+) kuti musataye literal autocomplete, ndi kulemba `.d.ts` ambient declarations za third-party modules.',
          introEn:
            'Production TypeScript engineering begins with a hardened `tsconfig.json`, mastery of the `satisfies` operator (preserving narrow inference while checking contracts), Declaration Merging, and authoring `.d.ts` files for untyped packages or globals.',
          objectives: [
            'Kumvetsa flags ofunikira: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `isolatedModules`.',
            'Kusiyanitsa `: Type` annotation, `as Type` cast, ndi `satisfies Type` operator.',
            'Kumvetsa Declaration Merging (`declare module`) ndi `.d.ts` ambient files.'
          ],
          objectivesEn: [
            'Enable enterprise `tsconfig` flags: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `verbatimModuleSyntax`.',
            'Choose `satisfies` over `: Type` annotations to validate shapes without widening literals.',
            'Extend third-party types safely via `declare module` and write `.d.ts` type definitions.'
          ],
          prerequisites: ['Type-Level Programming'],
          explanationSections: [
            {
              heading: 'Power of `noUncheckedIndexedAccess` & `satisfies`',
              headingEn: 'Catching `undefined` Array/Dict Crashes + Preserving Literals via `satisfies`',
              body: 'Popanda `noUncheckedIndexedAccess`, `const x = arr[99];` TypeScript imaona ngati `string` ngakhale array ili ndi elements 2 zokha! Ikayatsidwa, `arr[99]` imakhala `string | undefined`. Ndi `satisfies Palette`, mutha kutsimikizira kuti mitundu ikugwirizana ndi interface kwinaku mukusunga `palette.primary.toUpperCase()` kapena tuple types.',
              bodyEn:
                'Enabling `noUncheckedIndexedAccess` makes `arr[i]` and `dict[key]` return `T | undefined`, eliminating massive classes of runtime TypeErrors. Meanwhile, `satisfies` validates an object against a contract without erasing its exact literal keys.'
            }
          ],
          terminology: [
            { term: 'satisfies', english: 'Type-Check Without Widening', chichewa: 'Operator yomwe imatsimikizira kuti value ikutsatira interface popanda kuchotsa narrow literal type.' },
            { term: 'noUncheckedIndexedAccess', english: 'Safe Index Lookup Flag', chichewa: 'Flag ya tsconfig yomwe imawonjezera `| undefined` pa `arr[0]` kapena `dict[key]`.' }
          ],
          syntaxNotes: 'const routes = { home: "/", api: "/v1" } satisfies Record<string, string>;',
          syntaxNotesEn: 'Prefer `satisfies` for config objects; enable `strict: true` + `noUncheckedIndexedAccess: true` in tsconfig.json.',
          codeExample: `// Demonstrating satisfies literal preservation & safe indexed access discipline
const themeColors = {
  primary: "#005a8d",
  accent: "#e85d04",
  rgb: [0, 90, 141]
};

// Safe indexed access helper mirroring noUncheckedIndexedAccess
function safeGet(map: Record<string, string>, key: string): string {
  const found = map[key];
  if (found === undefined) return "#000000";
  return found.toUpperCase();
}

console.log("Primary:", safeGet({ primary: themeColors.primary }, "primary"));
console.log("Missing fallback:", safeGet({ primary: themeColors.primary }, "ghost"));`,
          lineByLine: [
            { line: 'if (found === undefined)', meaning: 'Chizolowezi chofunikira `noUncheckedIndexedAccess` ikayatsidwa.', meaningEn: 'Explicit undefined handling required by `noUncheckedIndexedAccess`.' }
          ],
          expectedOutput: `Primary: #005A8D
Missing fallback: #000000`,
          practicalDemo: {
            scenarioTitle: 'Hardened Enterprise `tsconfig.json` Template',
            scenarioTitleEn: 'Recommended Production `tsconfig.json` Settings',
            steps: ['Onani flags zofunikira pa project iliyonse ya TS.'],
            stepsEn: ['Inspect the gold-standard compilerOptions flags for production apps.'],
            code: `const recommendedTsConfig = {
  compilerOptions: {
    strict: true,
    noUncheckedIndexedAccess: true,
    exactOptionalPropertyTypes: true,
    isolatedModules: true,
    verbatimModuleSyntax: true,
    skipLibCheck: true
  }
};
console.log(recommendedTsConfig);`
          },
          commonMistakes: ['Kuyimitsa `strictNullChecks` pa codebase yakulu — zimalola `Cannot read properties of undefined` paliponse.'],
          commonMistakesEn: ['Leaving `strict` or `noUncheckedIndexedAccess` disabled, letting `undefined` bugs slip directly into production.'],
          troubleshooting: [
            {
              symptom: 'Could not find a declaration file for module untyped-lib',
              symptomEn: 'TS7016: Could not find a declaration file for module',
              cause: 'Library yakale ya JS ilibe `@types/...` kapena `.d.ts` file.',
              causeEn: 'The imported JS package lacks bundled types or `@types/*` package.',
              fix: 'Pangani `src/types/ambient.d.ts` ndikulemba `declare module "untyped-lib"`.',
              fixEn: 'Install `@types/<pkg>` or add an ambient `declare module "<pkg>"` declaration in `.d.ts`.'
            }
          ],
          exercises: [
            {
              prompt: 'Chifukwa chiyani `verbatimModuleSyntax: true` ndi yothandiza pa Vite/esbuild?',
              promptEn: 'Why is `verbatimModuleSyntax: true` recommended for Vite, esbuild, and swc?',
              solution: `console.log("It forces explicit 'import type' so single-file bundlers strip type-only imports without guessing.");`
            }
          ],
          quiz: [
            {
              question: 'Kusiyana kwa `const cfg: Palette = { ... }` ndi `const cfg = { ... } satisfies Palette` ndi chiyani?',
              questionEn: 'How does `const cfg = { ... } satisfies Palette` improve on `const cfg: Palette = { ... }`?',
              options: ['Imachotsa RAM', '`satisfies` imayang’ana interface kwinaku ikusunga literal keys/types za object yoyambirira', 'Imasintha object kukhala string'],
              optionsEn: ['Frees RAM', '`satisfies` validates against Palette while preserving the exact inferred literal keys and value types', 'Converts to string'],
              correctIndex: 1,
              explanation: 'Explicit `: Palette` widens properties to the union defined in `Palette`; `satisfies` validates without widening.',
              explanationEn: '`satisfies` verifies compatibility without erasing narrow property inference.'
            }
          ],
          assessment: {
            title: 'Production TS Config Audit',
            titleEn: 'Enterprise tsconfig Audit',
            prompt: 'Fotokozani ntchito za `strictNullChecks`, `noUncheckedIndexedAccess`, ndi `isolatedModules`.',
            promptEn: 'Explain what runtime failures each of those three tsconfig flags prevents.',
            passingCriteria: ['Accurately explains null safety, array bounds undefined, and single-file transpile safety'],
            passingCriteriaEn: ['Covers null guards, index undefined narrowing, and bundler compatibility']
          },
          furtherReading: ['TypeScript TSConfig Reference'],
          references: [{ label: 'TypeScript TSConfig Reference', url: 'https://www.typescriptlang.org/tsconfig', type: 'Technical Reference' }]
        }),
        createLesson({
          slug: 'ts-runtime-validation-zod-and-perf',
          title: 'Runtime Validation (Zod Pattern), Boundary Safety & Compiler Perf',
          titleEn: 'Runtime Validation (Zod Pattern), Boundary Safety & Compiler Perf',
          level: 'Professional',
          duration: '30 min',
          sandboxType: 'typescript',
          introduction:
            'Kumbukirani lamulo lalikulu: **Types za TypeScript zimachotsedwa zonse pamene code ikuyenda (runtime)!** Pofuna kuteteza app ku API payloads olakwika kapena `localStorage` yosinthidwa, akatswiri amagwiritsa ntchito Runtime Schemas (monga Zod) zomwe zimabala static types nthawi imodzi.',
          introEn:
            'Every TypeScript annotation disappears at runtime. To prevent crashes from mutated `localStorage`, webhook payloads, or user forms, production engineers validate untrusted inputs at boundaries using schema-first validation (the Zod `z.infer` philosophy) while keeping compiler builds fast.',
          objectives: [
            'Kumvetsa chifukwa chomwe `fetch().then(r => r.json() as MyType)` ndi ngozi yaikulu.',
            'Kumanga schema validator yomwe imayang’ana shape pa runtime.',
            'Kuchepetsa compile time ya TS pogwiritsa ntchito interfaces, `skipLibCheck`, ndi Project References.'
          ],
          objectivesEn: [
            'Understand why casting `res.json() as DTO` fails silently on malformed backend responses.',
            'Implement runtime boundary validators mirroring `z.infer<typeof Schema>`.',
            'Optimize slow `tsc` type-checking via `interface extends`, explicit return types, and Project References.'
          ],
          prerequisites: ['Compiler Hardening & tsconfig.json'],
          explanationSections: [
            {
              heading: 'Single Schema -> Runtime Validation + Static Type (`z.infer`)',
              headingEn: 'Schema-First Boundaries: Eliminating Runtime/Compile-Time Drift',
              body: 'M’malo molemba `interface User` pamodzi ndi manual `if (!u.email)` padera, schema library imodzi (Zod/Valibot) imayang’ana data yobwera kuchokera ku server ndipo `type User = z.infer<typeof UserSchema>` imakupatsani TS interface yaulere!',
              bodyEn:
                'Instead of duplicating validation code and TypeScript interfaces separately, declarative boundary schemas validate untrusted inputs at runtime and automatically infer the static TypeScript type via `infer`.'
            }
          ],
          terminology: [
            { term: 'Type Erasure', english: 'Compile-Time Type Stripping', chichewa: 'Njira yomwe ma interfaces ndi types zonse amachotsedwa pofika ku JavaScript.' },
            { term: 'Boundary Validation', english: 'Runtime Schema Parsing', chichewa: 'Kufufuza JSON kapena form input pamene ikulowa m’pulogalamu musanayigwiritse ntchito.' }
          ],
          syntaxNotes: 'type User = z.infer<typeof UserSchema>; // Validate with UserSchema.safeParse(rawJson)',
          syntaxNotesEn: 'Parse untrusted external inputs (HTTP, env vars, localStorage) at boundaries; keep internal modules pure TypeScript.',
          codeExample: `// Minimal Schema-First Runtime Validator (Zod-style safeParse)
function validateInvoice(raw: unknown) {
  if (typeof raw !== "object" || raw === null) {
    return { success: false, error: "Expected JSON object" };
  }
  const obj = raw as Record<string, unknown>;
  if (typeof obj.invoiceNo !== "string" || !obj.invoiceNo.startsWith("INV-")) {
    return { success: false, error: "invoiceNo must start with INV-" };
  }
  if (typeof obj.amountMwk !== "number" || obj.amountMwk <= 0) {
    return { success: false, error: "amountMwk must be a positive number" };
  }
  return {
    success: true,
    data: { invoiceNo: obj.invoiceNo, amountMwk: obj.amountMwk }
  };
}

console.log(validateInvoice({ invoiceNo: "INV-501", amountMwk: 85000 }));
console.log(validateInvoice({ invoiceNo: "BAD", amountMwk: -10 }));`,
          lineByLine: [
            { line: 'validateInvoice(raw: unknown)', meaning: 'Ikufufuza untrusted unknown JSON isanalowe mu business logic.', meaningEn: 'Validates untrusted boundary input safely before downstream modules consume it.' }
          ],
          expectedOutput: `{"success":true,"data":{"invoiceNo":"INV-501","amountMwk":85000}}
{"success":false,"error":"invoiceNo must start with INV-"}`,
          practicalDemo: {
            scenarioTitle: 'Environment Variable Startup Validation',
            scenarioTitleEn: 'Fail-Fast Env Var Boundary Check',
            steps: ['Yang’anani env vars pamene server ikuyambika.'],
            stepsEn: ['Validate PORT and DATABASE_URL before boot.'],
            code: `function parseEnv(env: Record<string, string | undefined>) {
  if (!env.DATABASE_URL) throw new Error("Missing DATABASE_URL");
  const port = Number(env.PORT || "3000");
  return { DATABASE_URL: env.DATABASE_URL, port };
}
console.log(parseEnv({ DATABASE_URL: "postgres://localhost/db", PORT: "8080" }));`
          },
          commonMistakes: ['Kugwiritsa ntchito `res.json() as MyDto` ndikukhulupirira kuti server sidzasintha field.'],
          commonMistakesEn: ['Casting HTTP JSON responses directly with `as` without runtime validation.'],
          troubleshooting: [
            {
              symptom: 'TypeScript build takes > 45 seconds in monorepo',
              symptomEn: 'Slow tsc type checking / IDE lag',
              cause: 'Heavy deep intersections (`&`) ndi missing explicit return types pa exported functions.',
              causeEn: 'Deeply nested `&` intersections and unannotated exported functions force exponential type expansion.',
              fix: 'Gwiritsani ntchito `interface extends`, explicit return types pa exports, ndi `composite: true` Project References.',
              fixEn: 'Prefer `interface extends` over `&`, annotate exported function returns, and enable `tsc --build` Project References.'
            }
          ],
          exercises: [
            {
              prompt: 'Onjezerani check ya `currency === "MWK" || currency === "USD"` mkati mwa `validateInvoice`.',
              promptEn: 'Add a literal union check allowing only `"MWK"` or `"USD"` currency inside `validateInvoice`.',
              solution: `console.log("Check: if (obj.currency !== 'MWK' && obj.currency !== 'USD') return { success: false, error: 'Unsupported currency' };");`
            }
          ],
          quiz: [
            {
              question: 'Chifukwa chiyani `interface A extends B` nthawi zambiri imakhala yofulumira kwa compiler kuposa `type A = B & C`?',
              questionEn: 'Why does `interface A extends B` compile faster than complex `type A = B & C` intersections?',
              options: ['Interface imagwiritsa ntchito HTML', 'Compiler imachita cache interface shapes mwachangu ndikuzindikira conflict msanga', 'Intersections sizigwira ntchito pa strings'],
              optionsEn: ['Interfaces use HTML', 'Interfaces create flat cached object symbols and detect conflicting properties immediately', 'Intersections fail on strings'],
              correctIndex: 1,
              explanation: 'TypeScript caches flat interface relationships efficiently and errors eagerly on property conflicts.',
              explanationEn: 'Named interfaces cache cleanly in tsc internals and catch conflicting overrides immediately.'
            }
          ],
          assessment: {
            title: 'Zero-Trust Boundary Architecture',
            titleEn: 'Boundary Validation & TS Perf Plan',
            prompt: 'Fotokozani njira zitatu zopangira TypeScript app kukhala yotetezeka pa runtime komanso yofulumira pa compile time.',
            promptEn: 'List three architectural practices combining runtime boundary safety with fast TypeScript builds.',
            passingCriteria: ['Schema validation at boundaries', 'interface extends + explicit exports', 'Project References'],
            passingCriteriaEn: ['Boundary parsing', 'Flat interface inheritance', 'Explicit return annotations & composite builds']
          },
          furtherReading: ['TypeScript Performance Wiki (Microsoft)'],
          references: [{ label: 'TypeScript Wiki: Performance', url: 'https://github.com/microsoft/TypeScript/wiki/Performance', type: 'Technical Reference' }]
        })
      ]
    }
  ]
}
