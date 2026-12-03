import { createLesson } from './curriculumSchema.js'

export const PY_STRINGS_REGEX = createLesson({
  slug: 'py-strings-formatting-regex',
  title: 'Python Strings, Slicing, f-Strings, Full String Methods & RegEx',
  titleEn: 'Python Strings, Slicing, f-Strings, Full String Methods & RegEx',
  level: 'Beginner',
  duration: '30 min',
  sandboxType: 'python',
  introduction:
    'Strings (mawu) mu Python amakonzedwa mosavuta pogwiritsa ntchito slicing (`s[a:b]`), f-strings (`f"{x:.2f}"`), escape characters, built-in string methods zoposa 35, komanso `re` (Regular Expressions) pakufufuza ma patterns monga manambala a foni kapena emails.',
  introEn:
    'Master Python strings end-to-end: slicing and negative indexing, f-strings and formatting specifiers, escape characters, the complete Python String Methods reference, and Regular Expressions (`re.findall`, `re.search`, `re.sub`, `re.split`).',
  objectives: [
    'Kucheka ndi kusintha strings pogwiritsa ntchito slicing (`s[0:5]`, `s[::-1]`) ndi `upper()`, `strip()`, `split()`, `replace()`.',
    'Kukonza output yokongola ndi `f"...{amt:.2f}"` ndi escape sequences (`\\n`, `\\t`).',
    'Kugwiritsa ntchito Python `re` (RegEx) kupeza manambala kapena emails mu text.'
  ],
  objectivesEn: [
    'Slice, reverse, strip, split, join, and normalize strings cleanly.',
    'Format numbers and currency precisely using f-strings and escape sequences.',
    'Extract and sanitize structured patterns using Python `re` regular expressions.'
  ],
  prerequisites: ['Python Basics & Variables'],
  explanationSections: [
    {
      heading: 'Slicing, Immutability & f-String Formatting',
      headingEn: 'Slicing, String Immutability & f-Strings',
      body: 'Mu Python, strings ndi immutable (sizingasinthidwe pamalo pomwepo). Method monga `s.upper()` kapena `s.replace()` imabweza string yatsopano. Slicing `s[start:stop:step]` imakulolani kutenga gawo la mawu kapena kubweza cham’mbuyo (`s[::-1]`).',
      bodyEn:
        'Python strings are immutable sequences of Unicode characters. Transformations like `.strip()`, `.upper()`, and `.replace()` always return new strings. Slice notation `s[start:stop:step]` cleanly extracts substrings or reverses text (`s[::-1]`).'
    },
    {
      heading: 'Complete Python String Methods & RegEx Quick Reference',
      headingEn: 'Complete Python String Methods & RegEx Metacharacters',
      body: 'Methods zofunika kwambiri: `capitalize()`, `casefold()`, `center()`, `count()`, `encode()`, `endswith()`, `find()`, `format()`, `index()`, `isalnum()`, `isalpha()`, `isdigit()`, `islower()`, `isspace()`, `istitle()`, `isupper()`, `join()`, `ljust()`, `lower()`, `lstrip()`, `partition()`, `replace()`, `rfind()`, `rjust()`, `rsplit()`, `rstrip()`, `split()`, `splitlines()`, `startswith()`, `strip()`, `swapcase()`, `title()`, `upper()`, `zfill()`. RegEx `re`: `\\d` (digit), `\\w` (word char), `+` (1 or more), `*` (0+), `^`/`$` (start/end).',
      bodyEn:
        'Core W3Schools String Methods Reference: case (`upper`, `lower`, `title`, `capitalize`, `casefold`, `swapcase`), search/check (`find`, `rfind`, `index`, `count`, `startswith`, `endswith`, `isalpha`, `isdigit`, `isalnum`, `isspace`), transform (`strip`, `lstrip`, `rstrip`, `replace`, `split`, `rsplit`, `splitlines`, `join`, `partition`, `zfill`, `center`, `ljust`, `rjust`, `format`, `encode`). Key `re` tokens: `\\d` digits, `\\w` alphanumeric, `\\s` whitespace, `+`, `*`, `?`, `{m,n}`, `[]` char sets.'
    }
  ],
  terminology: [
    { term: 'Slicing', english: 'Sequence Slicing s[start:stop:step]', chichewa: 'Kutenga gawo la string kapena list pogwiritsa ntchito indices.' },
    { term: 'f-String', english: 'Formatted String Literal', chichewa: 'Njira yachangu yolowetsa variables mkati mwa string pogwiritsa ntchito `f"..."`.' },
    { term: 'RegEx (re)', english: 'Regular Expression', chichewa: 'Chida chofufuzira ma pattern apadera mu text monga ma email kapena ma phone numbers.' }
  ],
  syntaxNotes: 's[start:stop:step] | f"{val}" | re.findall(r"\\d+", text) | ",".join(items)',
  syntaxNotesEn: 'Strings are immutable: assign results back (s = s.strip().lower()). Use raw strings r"..." for RegEx patterns.',
  codeExample: `import re

msg = "  Order #MW-204 from Lilongwe: MWK 48500  "
clean = msg.strip()
print("Clean:", clean.upper())
print("City slice:", clean[20:28])
print("Reversed city:", clean[20:28][::-1])

digits = re.findall("\\d+", clean)
print("Numbers via RegEx:", digits)
masked = re.sub("\\d+", "[MASKED]", clean)
print("Masked:", masked)`,
  lineByLine: [
    { line: 'msg.strip().upper()', meaning: 'Imachotsa mipata yakunja ndikusintha zilembo kukhala zazikulu.', meaningEn: 'Strips outer whitespace and uppercases characters without mutating `msg`.' },
    { line: 're.findall("\\d+", clean)', meaning: 'Imapeza manambala onse mu chiganizo pogwiritsa ntchito RegEx.', meaningEn: 'Extracts all contiguous digit sequences using Regular Expressions.' }
  ],
  expectedOutput: `Clean: ORDER #MW-204 FROM LILONGWE: MWK 48500
City slice: Lilongwe
Reversed city: ewgnoliL
Numbers via RegEx: ['204', '48500']
Masked: Order #MW-[MASKED] from Lilongwe: MWK [MASKED]`,
  practicalDemo: {
    scenarioTitle: 'Cleaning Messy CSV Phone & Name Fields',
    scenarioTitleEn: 'Sanitizing Malawian Customer Names & Contacts',
    steps: ['Chotsani extra spaces.', 'Sinthani capitalization ndi `.title()`.', 'Gwiritsani ntchito `join` kuphatikiza list.'],
    stepsEn: ['Strip messy padding.', 'Normalize Title Case.', 'Join formatted parts cleanly.'],
    code: `raw_name = "   chisomo banda   "
formatted = raw_name.strip().title()
parts = formatted.split(" ")
print(f"Customer: {formatted} | Initials: {parts[0][0]}.{parts[1][0]}.")
print("-".join(parts))`
  },
  commonMistakes: ['Kuyesa kusintha chilembo chimodzi cha string mwachindunji (`s[0] = "A"`), zomwe zimayambitsa TypeError chifukwa string ndi immutable.'],
  commonMistakesEn: ['Attempting in-place index mutation (`s[0] = "A"`), which raises TypeError because strings are immutable.'],
  troubleshooting: [
    {
      symptom: 'RegEx backslash behaves strangely inside normal string',
      symptomEn: 'Escape sequences interfere with RegEx patterns',
      cause: 'Normal string imatenga `\\n` kapena `\\t` ngati escape.',
      causeEn: 'Standard strings interpret backslashes before the regex engine.',
      fix: 'Gwiritsani ntchito raw string `r"\\d+"` mu Python yeniyeni.',
      fixEn: 'Always prefix RegEx patterns with raw string literal `r"\\d+"` in Python.'
    }
  ],
  exercises: [
    {
      prompt: 'Tengani dzina `"Blantyre-City"` ndikugawa kukhala `["Blantyre", "City"]` ndi `.split("-")`.',
      promptEn: 'Split `"Blantyre-City"` on `"-"` and print it.',
      solution: `print("Blantyre-City".split("-"))`
    }
  ],
  quiz: [
    {
      question: 'Kodi `"Malawi"[::-1]` imatulutsa chiyani mu Python?',
      questionEn: 'What does `"Malawi"[::-1]` evaluate to in Python?',
      options: ['"Malawi"', '"iwalaM"', '"Mlw"'],
      optionsEn: ['"Malawi"', '"iwalaM"', '"Mlw"'],
      correctIndex: 1,
      explanation: 'Step -1 walks the string backward from end to start.',
      explanationEn: 'A slice step of -1 reverses any sequence cleanly.'
    }
  ],
  assessment: {
    title: 'Text Normalizer & RegEx Extractor',
    titleEn: 'Text Normalizer & RegEx Extractor',
    prompt: 'Yeretsani raw text, yesani f-string summary, ndi kuchotsa manambala ndi `re.findall`.',
    promptEn: 'Clean user text using string methods and extract numeric IDs via RegEx.',
    passingCriteria: ['Uses strip/split/title', 'Uses f-string', 'Uses re module'],
    passingCriteriaEn: ['Uses string methods cleanly', 'Formats output via f-string', 'Extracts pattern via re']
  },
  furtherReading: ['Python 3 Docs: Text Sequence Type — str & re Module'],
  references: [{ label: 'Python Docs: str & re', url: 'https://docs.python.org/3/library/stdtypes.html#textseq', type: 'Technical Reference (PSF)' }]
})

export const PY_LISTS_TUPLES_SETS = createLesson({
  slug: 'py-lists-tuples-sets',
  title: 'Lists, Tuples, Sets, Arrays & Full Collection Methods Reference',
  titleEn: 'Lists, Tuples, Sets, Arrays & Full Collection Methods Reference',
  level: 'Beginner',
  duration: '32 min',
  sandboxType: 'python',
  introduction:
    'Python ili ndi njira zinayi zazikulu zosungira magulu a deta: **Lists** `[...]` (ordered, mutable), **Tuples** `(...)` (ordered, immutable), **Sets** `{...}` (unordered, unique items), ndi **Dictionaries** `{k: v}`. Kumvetsa kusiyana kwake komanso methods zake ndi maziko a Python.',
  introEn:
    'Master Python collection types: Lists (ordered, mutable, comprehensions, sort/copy/join), Tuples (ordered, immutable unpacking), Sets (deduplication, union/intersection/difference), Arrays overview, and the complete W3Schools List/Tuple/Set Methods Reference.',
  objectives: [
    'Kusiyanitsa Lists `[...]`, Tuples `(...)`, ndi Sets `{...}`.',
    'Kugwiritsa ntchito unpacking pa Tuples ndi deduplication pa Sets.',
    'Kudziwa methods zofunika za Lists, Tuples, ndi Sets.'
  ],
  objectivesEn: [
    'Choose properly between Lists, Tuples, and Sets based on ordering, mutability, and uniqueness.',
    'Use tuple unpacking, list comprehensions, and set algebra (`union`, `intersection`, `difference`).'
  ],
  prerequisites: ['Python Basics & Variables'],
  explanationSections: [
    {
      heading: 'Lists, Tuples, Sets & Python Arrays Compared',
      headingEn: 'Lists vs Tuples vs Sets vs Arrays',
      body: '**List** (`[1, 2]`): ordered, allows duplicates, mutable (`append`, `insert`, `pop`, `remove`, `sort`, `reverse`, `copy`, `clear`, `extend`, `count`, `index`). **Tuple** (`(1, 2)`): ordered, immutable, fast (`count`, `index`, unpacking `a, b = pair`). **Set** (`{1, 2}`): unordered, zero duplicates (`add`, `discard`, `remove`, `union`, `intersection`, `difference`, `issubset`, `issuperset`). **Arrays**: Python lists work as dynamic arrays, while `array.array` / NumPy store typed contiguous numbers.',
      bodyEn:
        'List `[a, b]`: mutable ordered sequence (methods: `append`, `clear`, `copy`, `count`, `extend`, `index`, `insert`, `pop`, `remove`, `reverse`, `sort`). Tuple `(a, b)`: immutable ordered record supporting fast unpacking `lat, lon = coords` (methods: `count`, `index`). Set `{a, b}`: hash-backed unique collection enabling O(1) membership and math operations (`add`, `clear`, `copy`, `difference`, `discard`, `intersection`, `isdisjoint`, `issubset`, `issuperset`, `pop`, `remove`, `symmetric_difference`, `union`, `update`).'
    }
  ],
  terminology: [
    { term: 'Tuple Unpacking', english: 'Sequence Unpacking', chichewa: 'Kugawa zinthu za mu tuple mwachindunji mu ma variables osiyanasiyana (`a, b = (1, 2)`).' },
    { term: 'Set', english: 'Unique Hash Set', chichewa: 'Gulu la deta lomwe limachotsa zobwerezedwa zokha (`{1, 2, 3}`).' }
  ],
  syntaxNotes: 'list=[1,2] | tuple=(1,2) | set={1,2} | set_a.intersection(set_b)',
  syntaxNotesEn: 'Note: empty `{}` creates a dict! Always use `set()` to create an empty set.',
  codeExample: `# Lists: ordered & mutable
cities = ["Lilongwe", "Blantyre"]
cities.append("Mzuzu")
cities.insert(1, "Zomba")
cities.sort()
print("Sorted cities:", cities)

# Tuples: immutable coordinates unpacking
coords = (-13.9626, 33.7741)
lat, lon = coords
print(f"Lilongwe lat={lat}, lon={lon}")

# Sets: unique tags & set math
team_a = {"Python", "SQL", "Linux"}
team_b = {"SQL", "TypeScript", "Linux"}
print("Both teams know:", team_a.intersection(team_b))
print("All unique skills:", team_a.union(team_b))`,
  lineByLine: [
    { line: 'lat, lon = coords', meaning: 'Tuple unpacking ikugawa values za mu tuple mu variables ziwiri.', meaningEn: 'Unpacks fixed tuple elements into named variables in one statement.' },
    { line: 'team_a.intersection(team_b)', meaning: 'Ikufufuza maluso omwe ali m’magulu onse awiri.', meaningEn: 'Finds common skills present in both sets efficiently.' }
  ],
  expectedOutput: `Sorted cities: ['Blantyre', 'Lilongwe', 'Mzuzu', 'Zomba']
Lilongwe lat=-13.9626, lon=33.7741
Both teams know: {SQL, Linux}
All unique skills: {Python, SQL, Linux, TypeScript}`,
  practicalDemo: {
    scenarioTitle: 'Deduplicating Phone Numbers with Sets',
    scenarioTitleEn: 'Removing Duplicate Registrations Instantly',
    steps: ['Sinthani list yokhala ndi obwerezedwa kukhala set.', 'Bwezeraninso kukhala sorted list.'],
    stepsEn: ['Convert duplicate list to a set.', 'Return a sorted unique list.'],
    code: `phones = ["099911", "088822", "099911", "099955"]
unique = sorted(list(set(phones)))
print("Unique contacts:", len(unique), unique)`
  },
  commonMistakes: ['Kulemba `{}` kuganiza kuti ndi empty set — `{}` imapanga empty dictionary; gwiritsani ntchito `set()`.', 'Kuyesa `.append()` pa Tuple (imapereka AttributeError).'],
  commonMistakesEn: ['Writing `{}` expecting an empty set (it creates an empty `dict` — use `set()`).', 'Trying to mutate a Tuple in place.'],
  troubleshooting: [
    {
      symptom: 'List mutation affects copied variable too',
      symptomEn: 'Aliasing bug: changing b also modifies a',
      cause: 'Munalemba `b = a` m’malo mwa copy yeniyeni.',
      causeEn: 'Assignment binds a new name to the exact same list object in memory.',
      fix: 'Gwiritsani ntchito `b = a.copy()` kapena `b = a[:]`.',
      fixEn: 'Shallow-copy with `a.copy()` or `list(a)` before mutating.'
    }
  ],
  exercises: [
    {
      prompt: 'Pezani maluso omwe `team_a` ili nawo koma `team_b` ilibe pogwiritsa ntchito `.difference()`.',
      promptEn: 'Find elements in `team_a` not in `team_b` using `.difference()`.',
      solution: `print(team_a.difference(team_b))`
    }
  ],
  quiz: [
    {
      question: 'Momwe mungapangire empty Set mu Python ndi motani?',
      questionEn: 'How do you correctly initialize an empty Set in Python?',
      options: ['{}', 'set()', '[]'],
      optionsEn: ['{}', 'set()', '[]'],
      correctIndex: 1,
      explanation: '`{}` creates an empty dict; `set()` creates an empty set.',
      explanationEn: 'Empty braces `{}` always instantiate a dictionary.'
    }
  ],
  assessment: {
    title: 'Collection Choice Challenge',
    titleEn: 'Choosing Lists, Tuples, and Sets',
    prompt: 'Fotokozani nthawi yoyenera kusankha List vs Tuple vs Set mu pulogalamu.',
    promptEn: 'Explain when to choose List vs Tuple vs Set in production Python.',
    passingCriteria: ['Covers mutability, ordering, and uniqueness'],
    passingCriteriaEn: ['Covers mutability, fixed record unpacking, and uniqueness']
  },
  furtherReading: ['Python 3 Docs: Data Structures (Lists, Tuples, Sets)'],
  references: [{ label: 'Python Docs: Data Structures', url: 'https://docs.python.org/3/tutorial/datastructures.html', type: 'Technical Reference (PSF)' }]
})

export const PY_DICTS_JSON = createLesson({
  slug: 'py-dictionaries-and-json',
  title: 'Python Dictionaries, Nested Data, Methods Reference & JSON',
  titleEn: 'Python Dictionaries, Nested Data, Methods Reference & JSON',
  level: 'Intermediate',
  duration: '28 min',
  sandboxType: 'python',
  introduction:
    'Dictionaries `{key: value}` amasunga deta yogwirizana ndi dzina (monga JSON objects kapena database records). Phunzirani access yolondola (`.get()`), loops pa `.items()`, dictionary methods zonse, ndi kusintha pakati pa Python dict ndi JSON strings (`json.loads` / `json.dumps`).',
  introEn:
    'Master Python Dictionaries and JSON serialization: safe lookups with `.get()`, iterating `.keys()`, `.values()`, and `.items()`, nested records, the complete Dictionary Methods reference, and converting cleanly with `json.loads` / `json.dumps`.',
  objectives: [
    'Kupewa KeyError pogwiritsa ntchito `.get(key, default)`.',
    'Kuyenda pa keys ndi values ndi `.items()` ndi nested dictionaries.',
    'Kusintha Python dicts ndi lists kukhala JSON strings ndi `json.dumps()` ndi `json.loads()`.'
  ],
  objectivesEn: [
    'Prevent KeyError crashes with `.get(key, default)` and `.update()`.',
    'Iterate cleanly over `.keys()`, `.values()`, and `.items()` including nested dicts.',
    'Serialize and parse API payloads safely with `json.dumps()` and `json.loads()`.'
  ],
  prerequisites: ['Python Collections (Lists, Tuples, Sets)'],
  explanationSections: [
    {
      heading: 'Dictionary Internals & Complete Methods Reference',
      headingEn: 'Dictionary Operations & Full Methods Reference',
      body: 'Mu Python 3.7+, dictionaries zimasunga insertion order komanso kufufuza mu O(1) hash lookup. Methods zonse za W3Schools: `clear()`, `copy()`, `fromkeys()`, `get()`, `items()`, `keys()`, `pop()`, `popitem()`, `setdefault()`, `update()`, `values()`. Pogwira ndi APIs, `json.dumps(py_dict)` imasintha kukhala JSON string ndipo `json.loads(json_str)` imabweza kukhala Python dict.',
      bodyEn:
        'Dictionaries provide O(1) hash-table lookups while preserving insertion order (Python 3.7+). Complete Dictionary Methods Reference: `clear()`, `copy()`, `fromkeys()`, `get()`, `items()`, `keys()`, `pop()`, `popitem()`, `setdefault()`, `update()`, `values()`. Use `json.dumps()` and `json.loads()` to exchange data cleanly with web APIs and files.'
    }
  ],
  terminology: [
    { term: 'Dictionary', english: 'Hash Map / Key-Value Store', chichewa: 'Gulu la deta losunga ma pairs a key ndi value.' },
    { term: 'JSON', english: 'JavaScript Object Notation', chichewa: 'Mtundu wa text wotumizira deta pakati pa servers ndi ma apps.' }
  ],
  syntaxNotes: 'user.get("role", "student") | for k, v in d.items(): | json.dumps(d)',
  syntaxNotesEn: 'Prefer `d.get("key", fallback)` over `d["key"]` when a key might be absent.',
  codeExample: `import json

student = {
    "name": "Thandiwe",
    "city": "Zomba",
    "scores": {"python": 92, "sql": 88}
}

print("City:", student.get("city"))
print("Phone (safe default):", student.get("phone", "Not Provided"))

student.update({"status": "Honors"})
for subject, mark in student["scores"].items():
    print(f"  {subject}: {mark}%")

payload = json.dumps(student)
print("Serialized JSON:", payload)
parsed = json.loads(payload)
print("Parsed back city:", parsed["city"])`,
  lineByLine: [
    { line: 'student.get("phone", "Not Provided")', meaning: 'Imabweza fallback m’malo mwa KeyError.', meaningEn: 'Returns fallback value safely when key is missing instead of throwing KeyError.' },
    { line: 'json.dumps(student)', meaning: 'Imasandulitsa Python dictionary kukhala JSON string.', meaningEn: 'Serializes the Python dict into a JSON string.' }
  ],
  expectedOutput: `City: Zomba
Phone (safe default): Not Provided
  python: 92%
  sql: 88%
Serialized JSON: {"name":"Thandiwe","city":"Zomba",...}
Parsed back city: Zomba`,
  practicalDemo: {
    scenarioTitle: 'Counting Inventory Categories Using a Dict',
    scenarioTitleEn: 'Frequency Counter Pattern with Dict .get()',
    steps: ['Yendani pa list ya katundu.', 'Onjezerani count pogwiritsa ntchito `counts.get(item, 0) + 1`.'],
    stepsEn: ['Loop over raw item logs.', 'Accumulate counts safely with `.get(k, 0) + 1`.'],
    code: `sales = ["maize", "beans", "maize", "rice", "maize", "beans"]
counts = {}
for item in sales:
    counts[item] = counts.get(item, 0) + 1
print("Sales summary:", counts)`
  },
  commonMistakes: ['Kugwiritsa ntchito `d["missing"]` m’malo mwa `d.get("missing")` pazinthu zomwe sizingapezeke.', 'Kuyesa kugwiritsa ntchito list ngati dict key (keys ziyenera kukhala immutable/hashable monga strings, ints, tuples).'],
  commonMistakesEn: ['Accessing `d[missing_key]` without checking or using `.get()`.', 'Using mutable lists as dictionary keys.'],
  troubleshooting: [
    {
      symptom: 'JSONDecodeError when parsing API response',
      symptomEn: 'json.loads fails on single-quoted text',
      cause: 'JSON yeniyeni imafuna double quotes `"..."`, osati Python single quotes `\'...\'`.',
      causeEn: 'Valid JSON strictly requires double quotes around keys and string values.',
      fix: 'Onetsetsani kuti API payload ikugwiritsa ntchito valid JSON syntax.',
      fixEn: 'Ensure valid JSON formatting with double quotes before calling `json.loads()`.'
    }
  ],
  exercises: [
    {
      prompt: 'Pezani avareji ya `student["scores"]` pogwiritsa ntchito `sum(d.values()) / len(d)`.',
      promptEn: 'Compute the average mark inside `student["scores"]` using `.values()`.',
      solution: `marks = list(student["scores"].values())\nprint("Average:", sum(marks) / len(marks))`
    }
  ],
  quiz: [
    {
      question: 'Method iti ya dictionary yomwe imapewa `KeyError` ngati key kulibe?',
      questionEn: 'Which dictionary method avoids `KeyError` when a key does not exist?',
      options: ['d.find()', 'd.get(key, default)', 'd.fetch()'],
      optionsEn: ['d.find()', 'd.get(key, default)', 'd.fetch()'],
      correctIndex: 1,
      explanation: '`.get()` returns `None` or your provided default instead of raising an exception.',
      explanationEn: '`.get(key, default)` safely handles missing keys.'
    }
  ],
  assessment: {
    title: 'API Payload Round-Trip',
    titleEn: 'Nested Dict & JSON Serialization',
    prompt: 'Pangani nested dictionary ya order ya kasitomala, kuwonjezera field ndi `.update()`, ndi kusintha kukhala JSON.',
    promptEn: 'Create a nested order dictionary, safely read optional fields, and serialize to JSON.',
    passingCriteria: ['Safe .get lookup', 'JSON dumps/loads verification'],
    passingCriteriaEn: ['Uses .get()', 'Serializes cleanly via json.dumps']
  },
  furtherReading: ['Python Docs: Mapping Types — dict & json Module'],
  references: [{ label: 'Python Docs: Dictionaries & JSON', url: 'https://docs.python.org/3/library/json.html', type: 'Technical Reference (PSF)' }]
})

export const PY_OOP_DEEP = createLesson({
  slug: 'py-oop-inheritance-encapsulation',
  title: 'Python OOP Deep Dive: Inheritance, Polymorphism, Encapsulation & Inner Classes',
  titleEn: 'Python OOP Deep Dive: Inheritance, Polymorphism, Encapsulation & Inner Classes',
  level: 'Intermediate',
  duration: '30 min',
  sandboxType: 'python',
  introduction:
    'Kupitilira `class` ndi `__init__`, Object-Oriented Python yamphamvu imagwiritsa ntchito **Inheritance** (kutengera makhalidwe kuchokera ku parent class), **Polymorphism** (method imodzi yomwe imagwira ntchito mwanjira zosiyanasiyana), **Encapsulation** (kuteteza private fields ndi `_` / `__`), **Magic Methods** (`__str__`, `__repr__`), ndi **Inner Classes**.',
  introEn:
    'Go deep into Python OOP: Inheritance and `super()`, Method Overriding and Polymorphism, Encapsulation conventions (`_protected` and `__private` name mangling), Magic/Dunder methods (`__str__`, `__repr__`, `__len__`), Class vs Instance properties, `@classmethod` / `@staticmethod`, and Inner Classes.',
  objectives: [
    'Kumanga Child classes kuchokera ku Parent classes pogwiritsa ntchito Inheritance.',
    'Kugwiritsa ntchito Polymorphism ndi Magic Methods (`__str__`).',
    'Kuteteza internal state ndi Encapsulation komanso kumvetsa Inner Classes.'
  ],
  objectivesEn: [
    'Extend base classes cleanly using Inheritance.',
    'Implement Polymorphic interfaces and custom `__str__` representations.',
    'Apply Encapsulation conventions and organize helper logic cleanly.'
  ],
  prerequisites: ['Python OOP: Classes, __init__ & self'],
  explanationSections: [
    {
      heading: 'Inheritance, Polymorphism, Encapsulation & Magic Methods',
      headingEn: 'Inheritance, Polymorphism, Encapsulation & Dunder Methods',
      body: '**Inheritance** imalola `MobilePayment` kutengera attributes kuchokera ku `Payment`. **Polymorphism** imalola `process()` kugwira ntchito mofanana pa `AirtelPay` ndi `CardPay`. **Encapsulation** imagwiritsa ntchito `_balance` (protected) kapena `__pin` (private) kuti anthu asazisinthe mwachindunji. **Magic Methods** (`__init__`, `__str__`, `__len__`, `__eq__`) zimalumikiza objects zanu ndi built-in Python syntax (`print()`, `len()`, `==`).',
      bodyEn:
        'Inheritance avoids duplicate logic across related models (`class Child(Parent):`). Polymorphism lets callers invoke the same method interface across distinct subclasses. Encapsulation guards internal fields (`_internal` / `__mangled` + getter/setter methods). Dunder/Magic methods (`__str__`, `__repr__`, `__eq__`, `__len__`, `__add__`) integrate custom objects seamlessly with Python syntax.'
    }
  ],
  terminology: [
    { term: 'Inheritance', english: 'Class Inheritance', chichewa: 'Child class kutenga properties ndi methods kuchokera ku Parent class.' },
    { term: 'Polymorphism', english: 'Polymorphic Interface', chichewa: 'Ma classes osiyanasiyana kugwiritsa ntchito dzina limodzi la method ndi zotsatira zake zoyenera.' },
    { term: 'Encapsulation', english: 'Data Hiding / Encapsulation', chichewa: 'Kubisa ndi kuteteza internal state mkati mwa class pogwiritsa ntchito methods zoyenera.' }
  ],
  syntaxNotes: 'class Child(Parent): | def __str__(self): | self._protected | Inner classes nested inside Parent',
  syntaxNotesEn: 'Use composition over deep inheritance when behaviors are orthogonal; override `__str__` for clean logging.',
  codeExample: `class Account:
    def __init__(self, owner, balance):
        self.owner = owner
        self._balance = balance

    def deposit(self, amt):
        if amt > 0:
            self._balance += amt

    def summary(self):
        return f"Account({self.owner}: MWK {self._balance})"

    def __str__(self):
        return self.summary()

class SavingsAccount(Account):
    def add_interest(self, rate):
        bonus = round(self._balance * rate)
        self._balance += bonus
        return bonus

acc = SavingsAccount("Chifundo", 100000)
acc.deposit(25000)
bonus = acc.add_interest(0.08)
print(acc)
print("Interest earned:", bonus)`,
  lineByLine: [
    { line: 'class SavingsAccount(Account):', meaning: 'SavingsAccount ikulowa mu Inheritance kuchokera ku Account.', meaningEn: 'Inherits `__init__`, `deposit`, and `__str__` directly from `Account`.' },
    { line: 'def __str__(self):', meaning: 'Magic method yomwe `print(acc)` imaitana yokha.', meaningEn: 'Dunder method invoked automatically whenever `str(acc)` or `print(acc)` runs.' }
  ],
  expectedOutput: `Account(Chifundo: MWK 135000)
Interest earned: 10000`,
  practicalDemo: {
    scenarioTitle: 'Polymorphic Payment Processors',
    scenarioTitleEn: 'Polymorphism Across Mobile Money Gateways',
    steps: ['Pangani classes ziwiri zokhala ndi method `pay(amount)`.', 'Yendetsani zonse mu loop imodzi popanda `if/else`.'],
    stepsEn: ['Define `AirtelPay` and `MpambaPay` implementing `pay(amount)`.', 'Loop polymorphically across both instances.'],
    code: `class AirtelPay:
    def pay(self, amt):
        return f"Paid MWK {amt} via Airtel Money"

class MpambaPay:
    def pay(self, amt):
        return f"Paid MWK {amt} via TNM Mpamba"

gateways = [AirtelPay(), MpambaPay()]
for gw in gateways:
    print(gw.pay(15000))`
  },
  commonMistakes: ['Kusokoneza Class Variables (zogawana pa ma objects onse) ndi Instance Variables (`self.x` mkati mwa `__init__`).'],
  commonMistakesEn: ['Defining mutable lists as class attributes instead of inside `__init__` (causing shared mutation across all instances).'],
  troubleshooting: [
    {
      symptom: 'Mutating list on one object changes all other objects',
      symptomEn: 'Shared mutable class attribute bug',
      cause: 'List inalembedwa pamwamba pa `__init__` (class level).',
      causeEn: 'Class-level mutable attributes are shared across every instance.',
      fix: 'Nthawi zonse pangani `self.items = []` mkati mwa `__init__`.',
      fixEn: 'Always initialize mutable instance fields (`self.items = []`) inside `__init__`.'
    }
  ],
  exercises: [
    {
      prompt: 'Onjezerani class ya `BankTransfer` yokhala ndi `def pay(self, amt):` ku practical exercise.',
      promptEn: 'Add a third `BankTransfer` class with `pay(self, amt)` to the polymorphic loop.',
      solution: `class BankTransfer:\n    def pay(self, amt):\n        return f"Paid MWK {amt} via Bank"\nprint(BankTransfer().pay(50000))`
    }
  ],
  quiz: [
    {
      question: 'Magic/Dunder method iti imasankha zomwe zimatuluka mukaitana `print(obj)`?',
      questionEn: 'Which Magic/Dunder method controls the human-readable output of `print(obj)`?',
      options: ['__init__', '__str__', '__del__'],
      optionsEn: ['__init__', '__str__', '__del__'],
      correctIndex: 1,
      explanation: '`__str__` returns the user-friendly string representation.',
      explanationEn: '`print(obj)` calls `obj.__str__()` automatically.'
    }
  ],
  assessment: {
    title: 'OOP Domain Modeling',
    titleEn: 'Inheritance & Polymorphism Design',
    prompt: 'Pangani parent class `Employee` ndi child class `Developer` yokhala ndi custom `__str__`.',
    promptEn: 'Design an `Employee` base class and `Developer` subclass using inheritance and `__str__`.',
    passingCriteria: ['Uses inheritance', 'Protects internal attribute', 'Overrides __str__'],
    passingCriteriaEn: ['Clean subclassing', 'Encapsulated fields', 'Human-readable __str__']
  },
  furtherReading: ['Python Docs: Classes & Data Model'],
  references: [{ label: 'Python Docs: Classes', url: 'https://docs.python.org/3/tutorial/classes.html', type: 'Technical Reference (PSF)' }]
})

export const PY_FILE_AND_REF = createLesson({
  slug: 'py-file-handling-and-reference',
  title: 'Python File Handling (Read/Write/Create/Delete) & Complete Language Reference',
  titleEn: 'Python File Handling (Read/Write/Create/Delete) & Complete Language Reference',
  level: 'Intermediate',
  duration: '30 min',
  sandboxType: 'python',
  introduction:
    'Mapulogalamu enieni amawerenga ndi kusunga mafailo pa disk. Mu phunziro lino tikuphunzira Python File Handling (`open()`, modes `r/a/w/x`, `with` context manager, `read()`, `readline()`, `os.remove`), komanso **Complete Reference** ya Python Built-in Functions, Keywords, File Methods, Exceptions, ndi Glossary.',
  introEn:
    'Master Python File Handling end-to-end: opening, reading (`read`, `readline`, line iteration), writing/appending/creating (`w`, `a`, `x`), binary mode (`rb`/`wb`), safe resource closing via `with`, deleting safely (`os.path.exists` + `os.remove`), PLUS complete reference tables for Built-in Functions, Keywords, File Methods, and Exceptions.',
  objectives: [
    'Kusiyanitsa file modes: `"r"` (Read), `"a"` (Append), `"w"` (Overwrite/Write), `"x"` (Exclusive Create).',
    'Kugwiritsa ntchito `with open(...) as f:` kuti mafailo atsekedwe okha ngakhale pali errors.',
    'Kugwiritsa ntchito Python Built-in Functions, File Methods, ndi Exception hierarchy.'
  ],
  objectivesEn: [
    'Select proper `open()` modes (`r`, `a`, `w`, `x`, `t`, `b`) and UTF-8 encoding.',
    'Always manage file descriptors cleanly via `with open(...) as f:` context managers.',
    'Reference core Built-in Functions, Keywords, File Methods, and standard Exceptions.'
  ],
  prerequisites: ['Python Functions, Modules & Try/Except'],
  explanationSections: [
    {
      heading: 'File Modes, Context Managers (`with`) & Deletion Safety',
      headingEn: 'File Modes (`r`, `a`, `w`, `x`), Reading, Writing & Safe Deletion',
      body: 'Nthawi zonse tsegulani mafailo pogwiritsa ntchito `with open("report.txt", "r", encoding="utf-8") as f:`. Mode `"w"` imafufuta zomwe zinalimo kale; `"a"` imawonjezera kumapeto; `"x"` imapanga file yatsopano yokha ndipo imapereka FileExistsError ngati ilipo kale. Musanafufute ndi `os.remove(path)`, yang’anani kaye ndi `if os.path.exists(path):`.',
      bodyEn:
        'Always open files inside a `with open(path, mode, encoding="utf-8") as f:` block so Python automatically closes the OS file handle even if an error occurs mid-read. Modes: `"r"` read (error if missing), `"a"` append (creates if missing), `"w"` write/truncate (creates or overwrites), `"x"` exclusive create (errors if exists). Check `os.path.exists(path)` before `os.remove(path)` or `os.rmdir(folder)`.'
    },
    {
      heading: 'Complete W3Schools Python Built-In Functions, File Methods, Keywords & Exceptions Reference',
      headingEn: 'Python Built-In Functions, Keywords, File Methods & Exceptions Reference',
      body: '**File Methods**: `close()`, `flush()`, `read()`, `readable()`, `readline()`, `readlines()`, `seek()`, `tell()`, `truncate()`, `writable()`, `write()`, `writelines()`. **Core Built-in Functions**: `abs()`, `all()`, `any()`, `bin()`, `bool()`, `chr()`, `dict()`, `dir()`, `divmod()`, `enumerate()`, `filter()`, `float()`, `format()`, `getattr()`, `hasattr()`, `hash()`, `hex()`, `id()`, `input()`, `int()`, `isinstance()`, `iter()`, `len()`, `list()`, `map()`, `max()`, `min()`, `next()`, `object()`, `open()`, `ord()`, `pow()`, `print()`, `range()`, `repr()`, `reversed()`, `round()`, `set()`, `slice()`, `sorted()`, `str()`, `sum()`, `super()`, `tuple()`, `type()`, `vars()`, `zip()`. **Key Keywords**: `and`, `as`, `assert`, `async`, `await`, `break`, `class`, `continue`, `def`, `del`, `elif`, `else`, `except`, `False`, `finally`, `for`, `from`, `global`, `if`, `import`, `in`, `is`, `lambda`, `None`, `nonlocal`, `not`, `or`, `pass`, `raise`, `return`, `True`, `try`, `while`, `with`, `yield`. **Common Exceptions**: `ValueError`, `TypeError`, `KeyError`, `IndexError`, `FileNotFoundError`, `ZeroDivisionError`, `AttributeError`, `ImportError`.',
      bodyEn:
        'File Methods (`read`, `readline`, `readlines`, `write`, `writelines`, `seek`, `tell`, `flush`, `close`), Built-in Functions (`abs`, `all`, `any`, `enumerate`, `filter`, `len`, `map`, `max`, `min`, `open`, `range`, `round`, `sorted`, `sum`, `zip`, `isinstance`, `divmod`), Python Keywords (35 reserved keywords from `and`/`async`/`await` to `with`/`yield`), and Standard Exceptions (`ValueError`, `TypeError`, `KeyError`, `IndexError`, `FileNotFoundError`, `ZeroDivisionError`).'
    }
  ],
  terminology: [
    { term: 'Context Manager (with)', english: 'with open(...) Statement', chichewa: 'Lamulo lomwe limatseka file yokha ntchito ikatha.' },
    { term: 'Truncate ("w")', english: 'Overwrite Mode', chichewa: 'Mode yomwe imafufuta zomwe zinali m’file isanalembemo zatsopano.' }
  ],
  syntaxNotes: 'with open("data.txt", "w", encoding="utf-8") as f: f.write("...")',
  syntaxNotesEn: 'Always specify `encoding="utf-8"` on Windows/Linux for portable Chichewa & international characters.',
  codeExample: `# In-memory simulation of File Buffer & Built-in Reference Functions
virtual_file = []
virtual_file.append("Line 1: Lilongwe Branch - MWK 120000")
virtual_file.append("Line 2: Blantyre Branch - MWK 95000")
virtual_file.append("Line 3: Mzuzu Branch - MWK 64000")

print("=== Reading lines with enumerate() ===")
for idx, line in enumerate(virtual_file, 1):
    print(f"{idx}: {line}")

# Built-in reference functions in action
nums = [12, 4, 29, 8]
print("Sorted:", sorted(nums), "| Sum:", sum(nums), "| Any>20:", any([n > 20 for n in nums]))
print("Divmod(17, 5):", divmod(17, 5), "| Ord('A'):", ord("A"), "| Chr(66):", chr(66))`,
  lineByLine: [
    { line: 'enumerate(virtual_file, 1)', meaning: 'Imatulutsa line number ndi zomwe zili m’mzere nthawi imodzi.', meaningEn: 'Pairs each line cleanly with a 1-based line counter.' },
    { line: 'divmod(17, 5)', meaning: 'Built-in function yomwe imabweza `(quotient, remainder)`.', meaningEn: 'Returns `(3, 2)` in one efficient call.' }
  ],
  expectedOutput: `=== Reading lines with enumerate() ===
1: Line 1: Lilongwe Branch - MWK 120000
2: Line 2: Blantyre Branch - MWK 95000
3: Line 3: Mzuzu Branch - MWK 64000
Sorted: [4, 8, 12, 29] | Sum: 53 | Any>20: True
Divmod(17, 5): [3, 2] | Ord('A'): 65 | Chr(66): B`,
  practicalDemo: {
    scenarioTitle: 'Combining zip(), all(), and Exception Guards',
    scenarioTitleEn: 'Safe File Record Parsing with zip() & try/except',
    steps: ['Gwirizanitsani headers ndi row pogwiritsa ntchito `zip()`.', 'Gwirani invalid number ndi `try/except`.'],
    stepsEn: ['Pair column headers with row fields via `zip()`.', 'Catch bad numeric values gracefully.'],
    code: `headers = ["branch", "sales"]
row = ["Dedza", "75000"]
record = dict(zip(headers, row))
print("Mapped record:", record)

try:
    x = int("120")
    print("Parsed int:", x)
except ValueError as err:
    print("Parse error:", err)`
  },
  commonMistakes: ['Kuyiwala `encoding="utf-8"` kapena kugwiritsa ntchito `"w"` mode pomwe mukufuna `"a"` (zimapangitsa kutaya deta yakale!).'],
  commonMistakesEn: ['Opening files in `"w"` mode instead of `"a"` when intending to append logs (truncates existing file data!).'],
  troubleshooting: [
    {
      symptom: 'FileNotFoundError or PermissionError when opening file',
      symptomEn: 'FileNotFoundError on relative file path',
      cause: 'Current working directory ndi yosiyana kapena file inafufutidwa.',
      causeEn: 'The script runs from a different CWD or the file does not exist yet.',
      fix: 'Gwiritsani ntchito `pathlib.Path(__file__).parent` kapena `try/except FileNotFoundError`.',
      fixEn: 'Resolve absolute paths via `pathlib.Path` and handle missing files cleanly.'
    }
  ],
  exercises: [
    {
      prompt: 'Gwiritsani ntchito `zip(["a", "b"], [10, 20])` ndi kusindikiza zotsatira.',
      promptEn: 'Pair `["a", "b"]` and `[10, 20]` using `zip()` and print the list.',
      solution: `print(list(zip(["a", "b"], [10, 20])))`
    }
  ],
  quiz: [
    {
      question: 'File mode iti mu `open("log.txt", mode)` yomwe imawonjezera text kumapeto popanda kufufuta zomwe zinalipo kale?',
      questionEn: 'Which `open()` mode appends to the end of a file without erasing prior contents?',
      options: ['"w"', '"a"', '"x"'],
      optionsEn: ['"w"', '"a"', '"x"'],
      correctIndex: 1,
      explanation: '`"a"` (append) writes at EOF and preserves existing lines; `"w"` truncates.',
      explanationEn: '`"a"` appends safely; `"w"` overwrites.'
    }
  ],
  assessment: {
    title: 'Safe File I/O Audit',
    titleEn: 'Safe File I/O & Built-ins Audit',
    prompt: 'Fotokozani kusiyana pakati pa `"w"`, `"a"`, ndi `"x"` komanso chifukwa chomwe `with` ili yofunika.',
    promptEn: 'Contrast `"w"`, `"a"`, and `"x"` modes and explain why `with` prevents resource leaks.',
    passingCriteria: ['Correct modes explained', 'Context manager __exit__ closing explained'],
    passingCriteriaEn: ['Distinguishes w/a/x', 'Explains guaranteed close() on exceptions']
  },
  furtherReading: ['Python 3 Docs: Reading and Writing Files & Built-in Functions'],
  references: [{ label: 'Python Docs: Built-in Functions', url: 'https://docs.python.org/3/library/functions.html', type: 'Technical Reference (PSF)' }]
})
