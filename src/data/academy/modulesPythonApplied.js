import { createLesson } from './curriculumSchema.js'
import {
  PY_STRINGS_REGEX,
  PY_LISTS_TUPLES_SETS,
  PY_DICTS_JSON,
  PY_OOP_DEEP,
  PY_FILE_AND_REF
} from './modulesPythonCore.js'
import {
  PY_DECORATORS_CONTEXT_MANAGERS,
  PY_TYPING_DATACLASSES_TESTING
} from './refProgrammingLessons.js'

const PY_MATCH_STDLIB = createLesson({
  slug: 'py-match-iterators-stdlib',
  title: 'Python match/case, Iterators, Built-in Modules (math/random/datetime), PIP & VirtualEnv',
  titleEn: 'Python match/case, Iterators, Built-in Modules (math/random/datetime), PIP & VirtualEnv',
  level: 'Intermediate',
  duration: '30 min',
  sandboxType: 'python',
  introduction:
    'Python 3.10+ ili ndi `match / case` (structural pattern matching). Komanso mudzadziwa Iterators (`iter()`/`next()`), standard library modules (`math`, `cmath`, `random`, `statistics`, `datetime`), `pip` package manager, `python -m venv` virtual environments, ndi `try...except...else...finally`.',
  introEn:
    'Master Python `match/case`, Iterators (`__iter__`/`__next__`), essential standard library modules (`math`, `cmath`, `random`, `statistics`, `datetime`), `pip` dependency pinning, isolated Virtual Environments (`venv`), and `try/except/else/finally` error handling.',
  objectives: [
    'Kulemba `match / case` zoyera m’malo mwa `if/elif/elif` zotalika.',
    'Kugwiritsa ntchito `math`, `random`, `statistics`, ndi `datetime` popanda kulemba math kuyambira pansi.',
    'Kupanga isolated Virtual Environment ndi `python -m venv .venv` ndi `pip install`.'
  ],
  objectivesEn: [
    'Replace long `if/elif` chains cleanly with `match/case` blocks.',
    'Leverage `math`, `random`, `statistics`, and `datetime` built-in modules.',
    'Isolate project dependencies via `python -m venv .venv` and `pip freeze > requirements.txt`.'
  ],
  prerequisites: ['Python Loops & Functions'],
  explanationSections: [
    {
      heading: 'match/case, Try...Except...Finally & Standard Modules',
      headingEn: 'Pattern Matching, Exception Handling & Standard Library',
      body: '`match status:` imayang’ana value iliyonse ndi `case 200:` mpaka fallback `case _:`. Mu `try / except / else / finally`, `else` imayenda ngati palibe error ndipo `finally` imayenda nthawi zonse (pochotsa kapena kutseka connections). Modules zothandiza: `math` (`sqrt`, `ceil`, `floor`, `pi`), `cmath` (complex numbers), `random` (`randint`, `choice`, `seed`), `statistics` (`mean`, `median`, `mode`, `stdev`), ndi `datetime`.',
      bodyEn:
        'Python `match/case` branches cleanly with `_` wildcard fallback. `try/except/else/finally` cleanly separates normal completion (`else`) from guaranteed cleanup (`finally`). Built-in battery modules: `math` (real math), `cmath` (complex phase/polar math), `random` (PRNG), `statistics` (`mean`, `median`, `mode`, `stdev`), and `datetime`.'
    },
    {
      heading: 'PIP & Virtual Environments (`venv`)',
      headingEn: 'Dependency Isolation with PIP & venv',
      body: 'Osayika ma packages onse mu global system Python! Pangani folder yodzipatula: `python -m venv .venv`, yambitsani ndi `source .venv/bin/activate` (Linux/macOS) kapena `.venv\\Scripts\\activate` (Windows), kenako ikani ma packages ndi `pip install pandas` ndi kusunga mndandanda mu `pip freeze > requirements.txt`.',
      bodyEn:
        'Never pollute system Python globally. Create an isolated workspace via `python -m venv .venv`, activate it, install packages (`pip install requests pandas`), and lock versions with `pip freeze > requirements.txt` for reproducible builds.'
    }
  ],
  terminology: [
    { term: 'venv', english: 'Virtual Environment', chichewa: 'Folder yodzipatula ya Python packages kuti mapulojekiti awiri asasokonezane ma versions.' },
    { term: 'pip', english: 'Package Installer for Python', chichewa: 'Chida chopangira install ma libraries kuchokera ku PyPI.' }
  ],
  syntaxNotes: 'match cmd: case "start": ... case _: ... | python -m venv .venv && pip install -r requirements.txt',
  syntaxNotesEn: 'Use `match/case` for clear dispatch and `venv` + `requirements.txt` on every project.',
  codeExample: `import math
import random
import statistics
import datetime

status = 201
match status:
    case 200 | 201:
        print("HTTP Success!")
    case 404:
        print("Not Found")
    case _:
        print("Other status")

random.seed(7)
scores = [random.randint(60, 99), 84, 91, 78, 84]
print("Today:", datetime.today())
print("Scores:", scores)
print("Mean:", round(statistics.mean(scores), 1), "| Median:", statistics.median(scores))
print("Sqrt(144):", math.sqrt(144), "| Pi:", round(math.pi, 4))`,
  lineByLine: [
    { line: 'case 200 | 201:', meaning: 'Match pattern ikuvomera 200 kapena 201 panthawi imodzi.', meaningEn: 'OR pattern matches either 200 or 201 cleanly.' },
    { line: 'statistics.mean(scores)', meaning: 'Ikugwiritsa ntchito built-in statistics module kupeza avareji.', meaningEn: 'Computes arithmetic mean directly from stdlib statistics.' }
  ],
  expectedOutput: `HTTP Success!
Today: 2026-12-02
Scores: [76, 84, 91, 78, 84]
Mean: 82.6 | Median: 84
Sqrt(144): 12.0 | Pi: 3.1416`,
  practicalDemo: {
    scenarioTitle: 'Robust Division Helper with try/except/finally',
    scenarioTitleEn: 'Safe Division Guard with try / except / finally',
    steps: ['Yesani kugawa nambala ndi 0 mkati mwa try/except.', 'Onani `finally` ikuyenda nthawi zonse.'],
    stepsEn: ['Wrap risky arithmetic in `try/except`.', 'Confirm `finally` always runs.'],
    code: `try:
    result = 100 // 0
    print("Result:", result)
except Exception as err:
    print("Caught safely:", err)
finally:
    print("Cleanup completed!")`
  },
  commonMistakes: ['Kuyiwala kuyambitsa `.venv` musanayike `pip install ...`, zomwe zimayika ma packages kunja kwa polojekiti.'],
  commonMistakesEn: ['Forgetting to activate `.venv` before running `pip install`, installing packages into global Python instead.'],
  troubleshooting: [
    {
      symptom: 'ModuleNotFoundError even after pip install',
      symptomEn: 'ModuleNotFoundError when running script',
      cause: 'Munaika ndi global `pip` pamene IDE ikugwiritsa ntchito `.venv` interpreter.',
      causeEn: 'Mismatch between the `pip` executable used for install and the Python interpreter running the script.',
      fix: 'Nthawi zonse gwiritsani ntchito `python -m pip install <pkg>` mkati mwa `.venv`.',
      fixEn: 'Always run `python -m pip install <pkg>` using the active interpreter.'
    }
  ],
  exercises: [
    {
      prompt: 'Lembani `match day:` ya `"Sat" | "Sun"` yotulutsa `"Weekend"` ndi `"Mon"` yotulutsa `"Workday"`.',
      promptEn: 'Write a `match day:` handling `"Sat" | "Sun"` as Weekend.',
      solution: `day = "Sat"\nmatch day:\n    case "Sat" | "Sun":\n        print("Weekend")\n    case _:\n        print("Workday")`
    }
  ],
  quiz: [
    {
      question: 'Command iti imapanga isolated Python Virtual Environment mu folder yotchedwa `.venv`?',
      questionEn: 'Which command creates an isolated Python virtual environment named `.venv`?',
      options: ['pip new .venv', 'python -m venv .venv', 'mkdir .venv && python'],
      optionsEn: ['pip new .venv', 'python -m venv .venv', 'mkdir .venv && python'],
      correctIndex: 1,
      explanation: '`python -m venv .venv` creates an isolated Python interpreter and site-packages directory.',
      explanationEn: 'Built-in `venv` isolates dependencies cleanly per project.'
    }
  ],
  assessment: {
    title: 'Environment & Dispatch Check',
    titleEn: 'match/case & venv Readiness',
    prompt: 'Fotokozani masitepe atatu opanga venv, kuika package, ndi kusunga `requirements.txt`.',
    promptEn: 'List the three commands to create a venv, install packages, and freeze dependencies.',
    passingCriteria: ['python -m venv', 'activate + pip install', 'pip freeze > requirements.txt'],
    passingCriteriaEn: ['venv creation', 'activation + install', 'requirements freeze']
  },
  furtherReading: ['Python 3 Docs: Virtual Environments & Packages'],
  references: [{ label: 'Python Docs: venv & pip', url: 'https://docs.python.org/3/tutorial/venv.html', type: 'Technical Reference (PSF)' }]
})

const PY_NUMPY_PANDAS_SCIPY = createLesson({
  slug: 'py-numpy-pandas-scipy',
  title: 'Data Science Ecosystem: NumPy, Pandas, SciPy & HTTP Requests',
  titleEn: 'Data Science Ecosystem: NumPy, Pandas, SciPy & HTTP Requests',
  level: 'Advanced',
  duration: '34 min',
  sandboxType: 'python',
  introduction:
    'Python ndi mfumu ya Data Science chifukwa cha **NumPy** (fast vectorized C-backed arrays), **Pandas** (tabular DataFrames zoyendetsa Excel/CSV), **SciPy** (scientific optimization ndi linear algebra), komanso **Requests** (`requests.get(url).json()`) potenga deta pa intaneti.',
  introEn:
    'Master Python’s scientific stack: NumPy ndarrays, broadcasting and vectorization, Pandas Series and DataFrames (filtering, groupby, CSV cleaning), SciPy optimization and statistical tests, plus consuming REST APIs cleanly with `requests`.',
  objectives: [
    'Kumvetsa chifukwa chomwe NumPy vectorization imathamanga 50x kuposa Python loops.',
    'Kupanga ndi kusefa Pandas DataFrames (`df[df["mwk"] > 50000]`, `groupby()`).',
    'Kudziwa ntchito za SciPy (constants, `optimize`, `stats`) ndi `requests.get(url, timeout=10)`.'
  ],
  objectivesEn: [
    'Vectorize numerical operations cleanly with NumPy ndarray patterns.',
    'Filter, transform, and aggregate tabular datasets using Pandas DataFrame patterns.',
    'Invoke SciPy numerical routines and timeout-safe `requests` HTTP calls.'
  ],
  prerequisites: ['Python Lists, Dicts & Comprehensions'],
  explanationSections: [
    {
      heading: 'NumPy ndarrays, Pandas DataFrames, SciPy & Requests',
      headingEn: 'Vectorized NumPy, Tabular Pandas, SciPy & Requests',
      body: '**NumPy**: `arr = np.array([10, 20, 30])`; `arr * 1.165` imachulukitsa zonse nthawi imodzi popanda Python loop. **Pandas**: `df = pd.read_csv("sales.csv")`; `df.groupby("city")["amount"].sum()` imasankha ndi kuunjika monga SQL! **SciPy**: `scipy.optimize.minimize` ndi `scipy.stats`. **Requests**: `resp = requests.get(url, timeout=10); resp.raise_for_status(); data = resp.json()`.',
      bodyEn:
        'NumPy packs homogeneous numeric types into contiguous C arrays (`arr.shape`, `arr.dtype`, broadcasting `prices * 1.165`). Pandas builds labeled DataFrames on top (`df.head()`, `df.dropna()`, `df.groupby()`, `df.merge()`). SciPy adds scientific optimization (`scipy.optimize`), signal/FFT, and statistical distributions (`scipy.stats`). `requests` wraps HTTP requests cleanly—always pass `timeout=`!'
    }
  ],
  terminology: [
    { term: 'Vectorization', english: 'NumPy Vectorized Ops', chichewa: 'Kuwerengera pa array yonse nthawi imodzi m’malo mwa loop ya Python.' },
    { term: 'DataFrame', english: 'Pandas 2D Table', chichewa: 'Tebulo la rows ndi columns mu Pandas lofanana ndi Excel kapena SQL table.' }
  ],
  syntaxNotes: 'import numpy as np; import pandas as pd | df.groupby("region")["sales"].sum()',
  syntaxNotesEn: 'Avoid `df.iterrows()` on large DataFrames; prefer vectorized column ops or `.groupby()`.',
  codeExample: `# Simulating NumPy vectorized math & Pandas DataFrame GroupBy in pure Python
prices = [12000, 35000, 8000, 50000]
vat_prices = [round(p * 1.165) for p in prices]
print("NumPy-style vectorized prices + VAT:", vat_prices)

rows = [
    {"city": "Lilongwe", "sales": 85000},
    {"city": "Blantyre", "sales": 62000},
    {"city": "Lilongwe", "sales": 45000}
]
grouped = {}
for r in rows:
    c = r["city"]
    grouped[c] = grouped.get(c, 0) + r["sales"]
print("Pandas-style groupby sum:", grouped)`,
  lineByLine: [
    { line: '[round(p * 1.165) for p in prices]', meaning: 'Ikufanizira NumPy vectorized array multiplication.', meaningEn: 'Simulates element-wise NumPy vector broadcasting over prices.' },
    { line: 'grouped[c] = grouped.get(c, 0) + r["sales"]', meaning: 'Ikufanizira `df.groupby("city")["sales"].sum()`.', meaningEn: 'Simulates Pandas grouped revenue aggregation.' }
  ],
  expectedOutput: `NumPy-style vectorized prices + VAT: [13980, 40775, 9320, 58250]
Pandas-style groupby sum: {"Lilongwe":130000,"Blantyre":62000}`,
  practicalDemo: {
    scenarioTitle: 'Cleaning Missing NaN Rows Before Aggregation',
    scenarioTitleEn: 'Handling Missing Values (dropna / fillna Pattern)',
    steps: ['Chotsani kapena sinthani `None` values musanawerengere avareji.'],
    stepsEn: ['Replace missing readings before computing summary metrics.'],
    code: `raw_readings = [24.5, None, 26.0, 25.5]
filled = [x if x is not None else 25.0 for x in raw_readings]
print("Cleaned (fillna):", filled, "| Avg:", sum(filled) / len(filled))`
  },
  commonMistakes: ['Kuitana `requests.get(url)` popanda `timeout=10`, zomwe zingaimitse script yanu kwamuyaya server ikachepa.'],
  commonMistakesEn: ['Calling `requests.get(url)` without `timeout=` (defaults to infinite hang).'],
  troubleshooting: [
    {
      symptom: 'SettingWithCopyWarning in Pandas',
      symptomEn: 'Pandas SettingWithCopyWarning when modifying sliced DataFrame',
      cause: 'Mukuyesa kusintha slice yomwe ingakhale view kapena copy.',
      causeEn: 'Chained indexing assignment can silently fail to update the original DataFrame.',
      fix: 'Gwiritsani ntchito `df.loc[mask, "col"] = val` kapena `.copy()`.',
      fixEn: 'Assign using explicit `df.loc[condition, col] = val` or `.copy()` first.'
    }
  ],
  exercises: [
    {
      prompt: 'Pezani cities zomwe zili ndi malonda oposa `70000` kuchokera pa `grouped`.',
      promptEn: 'Filter `grouped` to print only cities with total sales above 70000.',
      solution: `print([c for c, v in grouped.items() if v > 70000])`
    }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani NumPy array ops (`arr * 2`) zimayenda mwachangu kuposa Python `for` loop?',
      questionEn: 'Why do vectorized NumPy array operations vastly outperform Python `for` loops?',
      options: ['Zimagwiritsa ntchito CSS', 'Zimagwira ntchito mu contiguous C memory blocks popanda type-checking pa element iliyonse', 'Zimachotsa RAM'],
      optionsEn: ['Uses CSS', 'Runs in compiled C loops over contiguous typed memory without per-item Python overhead', 'Deletes RAM'],
      correctIndex: 1,
      explanation: 'NumPy pushes loops down to optimized native C/SIMD code over homogeneous memory.',
      explanationEn: 'Contiguous homogeneous memory eliminates Python interpreter dispatch per element.'
    }
  ],
  assessment: {
    title: 'Data Pipeline Check',
    titleEn: 'NumPy & Pandas ETL Checklist',
    prompt: 'Fotokozani kusiyana kwa NumPy `ndarray` ndi Pandas `DataFrame`.',
    promptEn: 'Contrast NumPy `ndarray` and Pandas `DataFrame` use cases.',
    passingCriteria: ['Homogeneous numeric tensors vs labeled mixed-type tables'],
    passingCriteriaEn: ['Covers typed math arrays vs labeled heterogeneous tables']
  },
  furtherReading: ['NumPy & Pandas Official User Guides'],
  references: [
    { label: 'NumPy User Guide', url: 'https://numpy.org/doc/stable/', type: 'Technical Reference' },
    { label: 'Pandas Documentation', url: 'https://pandas.pydata.org/docs/', type: 'Technical Reference' }
  ]
})

const PY_DJANGO_PLAYWRIGHT = createLesson({
  slug: 'py-django-and-playwright',
  title: 'Web & Testing Modules: Django MTV Framework & Playwright Browser Automation',
  titleEn: 'Web & Testing Modules: Django MTV Framework & Playwright Browser Automation',
  level: 'Advanced',
  duration: '30 min',
  sandboxType: 'python',
  introduction:
    'Python imathandiza kumanga mawebusayiti akuluakulu ndi **Django** (Model-Template-View, ORM, Migrations, Admin panel), komanso kuyesa kapena kuchita browser automation yokha pogwiritsa ntchito **Playwright** (`page.goto()`, `page.get_by_role()`, auto-waiting assertions).',
  introEn:
    'Learn how production Python teams build full-stack web applications with Django (MTV pattern, ORM QuerySets, migrations, built-in Admin & CSRF protection) and test user flows end-to-end with Playwright headless browser automation.',
  objectives: [
    'Kumvetsa Django MTV (Model -> View -> Template + URLs) ndi ORM migrations.',
    'Kumvetsa Playwright auto-waiting locators (`get_by_role`, `get_by_label`) ndi headless assertions.'
  ],
  objectivesEn: [
    'Architect Django apps cleanly using Models, Migrations, Views, URLs, and Templates.',
    'Write resilient Playwright end-to-end browser tests without brittle `time.sleep` calls.'
  ],
  prerequisites: ['Python OOP & HTML Basics'],
  explanationSections: [
    {
      heading: 'Django MTV Architecture & Playwright Auto-Wait Testing',
      headingEn: 'Django Architecture & Playwright Automation',
      body: '**Django** (`django-admin startproject site`): **Models** amatanthauzira SQL tables mu Python classes (`python manage.py makemigrations && migrate`); **URLs** zimaloza ku **Views** zomwe zimatenga QuerySets monga `Product.objects.filter(in_stock=True)` ndikupereka ku **Templates** (`{{ product.name }}`). **Playwright**: `from playwright.sync_api import sync_playwright` imatsegula Chromium/Firefox yokha, kudikirira mpaka batani likhale visible, ndi kuyesa forms mosadalira fixed delays.',
      bodyEn:
        'Django follows Model-Template-View (MTV): Models map cleanly to relational tables via ORM and `makemigrations`/`migrate`; URLs route requests to Views; Views render auto-escaped Templates or JSON; built-in CSRF middleware & Admin Panel come batteries-included. Playwright automates real Chromium/Firefox/WebKit browsers with smart auto-waiting (`page.get_by_role("button", name="Submit").click()`) and zero flaky `sleep()` calls.'
    }
  ],
  terminology: [
    { term: 'Django ORM', english: 'Object-Relational Mapper', chichewa: 'Njira yolembera database queries ngati Python classes m’malo mwa raw SQL.' },
    { term: 'Playwright Locator', english: 'Auto-Waiting UI Selector', chichewa: 'Chida chopeza ma button kapena inputs m’browser ndikudikirira kuti chioneke musanadikire.' }
  ],
  syntaxNotes: 'python manage.py makemigrations && migrate | page.get_by_role("button", name="Save").click()',
  syntaxNotesEn: 'Use accessible Playwright locators (`get_by_role`, `get_by_label`) rather than brittle CSS paths.',
  codeExample: `# Simulating Django ORM QuerySet filtering & View context rendering
products = [
    {"id": 1, "name": "Maize Flour 20kg", "in_stock": True, "mwk": 28000},
    {"id": 2, "name": "Cooking Oil 5L", "in_stock": False, "mwk": 19500},
    {"id": 3, "name": "Sugar 2kg", "in_stock": True, "mwk": 6400}
]

def product_list_view(request_city):
    queryset = [p for p in products if p["in_stock"]]
    return {"city": request_city, "count": len(queryset), "items": queryset}

context = product_list_view("Lilongwe")
print("Django View Context:", context["city"], "| Available:", context["count"])
for p in context["items"]:
    print(" -", p["name"], "MWK", p["mwk"])`,
  lineByLine: [
    { line: '[p for p in products if p["in_stock"]]', meaning: 'Ikufanizira `Product.objects.filter(in_stock=True)` mu Django ORM.', meaningEn: 'Simulates Django ORM QuerySet `.filter(in_stock=True)`.' }
  ],
  expectedOutput: `Django View Context: Lilongwe | Available: 2
 - Maize Flour 20kg MWK 28000
 - Sugar 2kg MWK 6400`,
  practicalDemo: {
    scenarioTitle: 'Playwright Assert-Driven Test Simulation',
    scenarioTitleEn: 'Playwright Auto-Waiting Flow Trace',
    steps: ['Navigate ku `/learn/python`.', 'Verify heading ndi button readiness musanachite click.'],
    stepsEn: ['Navigate to target route.', 'Assert visible heading before user action.'],
    code: `steps = [
    "page.goto('https://softkhlome.vercel.app/learn/python')",
    "expect(page.get_by_role('heading')).to_be_visible()",
    "page.get_by_role('button', name='Run').click()"
]
for i, s in enumerate(steps, 1):
    print(f"Step {i}: {s}")`
  },
  commonMistakes: ['Kugwiritsa ntchito `time.sleep(5)` mu Playwright m’malo mwa auto-waiting `expect(locator).to_be_visible()`.'],
  commonMistakesEn: ['Using `time.sleep()` inside Playwright tests instead of web-first assertions (`expect(...).to_be_visible()`).'],
  troubleshooting: [
    {
      symptom: 'Django operational error: no such table',
      symptomEn: 'Django OperationalError: no such table after adding Model',
      cause: 'Munalemba model koma simunayendetse migrations.',
      causeEn: 'Database schema was not updated after modifying `models.py`.',
      fix: 'Yendetsani `python manage.py makemigrations` kenako `python manage.py migrate`.',
      fixEn: 'Run `python manage.py makemigrations && python manage.py migrate`.'
    }
  ],
  exercises: [
    {
      prompt: 'Sinthani `product_list_view` kuti isankhenso katundu wotsika mtengo kuposa MWK 20000.',
      promptEn: 'Filter `products` where both `in_stock` is True and `mwk < 20000`.',
      solution: `print([p["name"] for p in products if p["in_stock"] and p["mwk"] < 20000])`
    }
  ],
  quiz: [
    {
      question: 'Mu Django, commands ziti zimasintha Model changes kukhala SQL database tables?',
      questionEn: 'Which Django commands generate and apply database table migrations from Models?',
      options: ['django startapp', 'makemigrations ndi migrate', 'collectstatic'],
      optionsEn: ['django startapp', 'makemigrations and migrate', 'collectstatic'],
      correctIndex: 1,
      explanation: '`makemigrations` plans SQL changes and `migrate` applies them safely.',
      explanationEn: '`makemigrations` + `migrate` keep schema versions synchronized.'
    }
  ],
  assessment: {
    title: 'Web & E2E Blueprint',
    titleEn: 'Django MTV + Playwright Plan',
    prompt: 'Fotokozani ntchito za Model, Template, View mu Django komanso ubwino wa Playwright auto-waiting.',
    promptEn: 'Explain Django MTV roles and why Playwright locators eliminate flaky tests.',
    passingCriteria: ['Correct MTV definitions', 'Explains auto-waiting locators'],
    passingCriteriaEn: ['Covers Model/Template/View', 'Covers web-first auto-wait assertions']
  },
  furtherReading: ['Django Official Tutorial & Playwright Python Docs'],
  references: [
    { label: 'Django Docs', url: 'https://docs.djangoproject.com/', type: 'Technical Reference (BSD)' },
    { label: 'Playwright Python Docs', url: 'https://playwright.dev/python/', type: 'Technical Reference' }
  ]
})

const PY_TURTLE = createLesson({
  slug: 'py-turtle-graphics-and-games',
  title: 'Python Turtle Complete Guide: Move/Turn, Pen, Position, Colors, Shapes, Fill, Text, Events & Animation',
  titleEn: 'Python Turtle Complete Guide: Move/Turn, Pen, Position, Colors, Shapes, Fill, Text, Events & Animation',
  level: 'Intermediate',
  duration: '30 min',
  sandboxType: 'python',
  introduction:
    'Python **Turtle** (`import turtle`) ndi chida chabwino kwambiri chophunzirira geometry, coordinates, event loops, ndi animations pogwiritsa ntchito kamba wojambula pa canvas! Tikukhudza gawo lililonse: Move & Turn, Pen control, Position & Heading, Colors, Shapes & Fill, Text rendering, Keyboard/Mouse Events, Animation (`tracer`/`update`), ndi Mini-Projects.',
  introEn:
    'Cover the complete Python `turtle` graphics curriculum: Move & Turn (`forward`, `backward`, `left`, `right`), Pen control (`penup`, `pendown`, `pensize`, `speed`), Position (`goto`, `home`, `setheading`), Colors (`pencolor`, `fillcolor`), Shapes & Fills (`circle`, `begin_fill`, `end_fill`), Text (`write`), Events (`listen`, `onkey`, `onclick`), Smooth Animation (`tracer(0)` + `update()`), and geometric/game projects.',
  objectives: [
    'Kusuntha kamba pa X/Y coordinates (`goto(x, y)`, `forward()`, `left()`) ndi kusintha pen states (`penup()`, `pendown()`).',
    'Kujambula shapes zodzazidwa ndi mitundu (`begin_fill()`, `circle()`, `end_fill()`) ndi text (`write()`).',
    'Kumanga event-driven animations pogwiritsa ntchito `screen.listen()`, `onkey()`, ndi `tracer(0)`.'
  ],
  objectivesEn: [
    'Control Turtle headings, coordinates, pen widths, and fills precisely.',
    'Draw geometric polygons, circles, and text labels on canvas.',
    'Build responsive keyboard-controlled games and flicker-free animations using `tracer(0)` and `update()`.'
  ],
  prerequisites: ['Python Loops & Functions'],
  explanationSections: [
    {
      heading: 'Move/Turn, Pen, Position, Colors, Shapes, Fill & Text',
      headingEn: 'Turtle Drawing Primitives: Movement, Pen, Color & Shapes',
      body: 'Yambani ndi `t = turtle.Turtle()`. **Move & Turn**: `t.forward(100)`, `t.backward(50)`, `t.left(90)`, `t.right(45)`. **Pen**: `t.penup()` (osasokoneza mzere posuntha), `t.pendown()`, `t.pensize(3)`, `t.speed(0)`. **Position**: `t.goto(0, 120)`, `t.home()`, `t.setheading(90)`. **Colors & Fill**: `t.color("blue", "orange")`, `t.begin_fill()`, `t.circle(50)`, `t.end_fill()`. **Text**: `t.write("Malawi", font=("Arial", 16, "bold"))`.',
      bodyEn:
        'Initialize with `screen = turtle.Screen(); t = turtle.Turtle()`. Movement: `forward`/`backward`/`left`/`right` or absolute `goto(x, y)` / `home()`. Pen state: `penup()` lifts the nib while repositioning; `pendown()` resumes drawing; `pensize(n)` sets stroke thickness. Fills: wrap closed paths in `t.begin_fill() ... t.end_fill()`. Render labels cleanly with `t.write(text, align="center", font=...)`.'
    },
    {
      heading: 'Events, Smooth Animation (`tracer(0)`) & Game Projects',
      headingEn: 'Interactive Events, Tracer Animation & Projects',
      body: '**Events**: `screen.listen()`, `screen.onkey(move_up, "Up")`, `t.onclick(handle_click)`. **Animation**: Pamasewera (Snake kapena Pong), zimitsani instant auto-redraw ndi `screen.tracer(0)` ndipo mugwiritse ntchito `screen.update()` kamodzi pa frame iliyonse ndi `screen.ontimer(loop, 16)` (60 FPS) kuti screen isanyezimire!',
      bodyEn:
        'Bind controls via `screen.listen(); screen.onkey(fn, "Up")` and mouse clicks via `screen.onclick(fn)`. For smooth flicker-free animations and Turtle games (star spirals, bouncing balls, Pong), disable automatic frame flushing with `screen.tracer(0)` and explicitly call `screen.update()` once per frame inside an `ontimer()` game loop.'
    }
  ],
  terminology: [
    { term: 'Heading', english: 'Turtle Angle (0–360°)', chichewa: 'Njira yomwe kamba akulozera (0=East, 90=North, 180=West, 270=South).' },
    { term: 'tracer(0)', english: 'Manual Frame Buffering', chichewa: 'Kuletsa screen kuti isajambule step iliyonse mpaka `screen.update()` itaitanidwa.' }
  ],
  syntaxNotes: 't.begin_fill(); for _ in range(4): t.forward(80); t.left(90); t.end_fill()',
  syntaxNotesEn: 'Always call `screen.update()` when `screen.tracer(0)` is enabled, and finish scripts with `turtle.done()`.',
  codeExample: `# Simulating Turtle coordinates, heading turns, and polygon fill path!
x = 0
y = 0
angle = 0
pen_down = True
print("Turtle start:", x, y, "heading:", angle)

# Draw a triangle path (3 sides x 120 deg external turn)
steps = [100, 100, 100]
print("begin_fill('orange')")
for side in range(1, 4):
    angle = (angle + 120) % 360
    print(f"Side {side}: forward(100), left(120) -> new heading={angle} deg")
print("end_fill()")`,
  lineByLine: [
    { line: 'angle = (angle + 120) % 360', meaning: 'External angle ya polygon yofanana ndi `360 / sides` (`360 / 3 = 120`).', meaningEn: 'Computes exterior turn angle (`360 / n`) to close an n-sided polygon.' }
  ],
  expectedOutput: `Turtle start: 0 0 heading: 0
begin_fill('orange')
Side 1: forward(100), left(120) -> new heading=120 deg
Side 2: forward(100), left(120) -> new heading=240 deg
Side 3: forward(100), left(120) -> new heading=0 deg
end_fill()`,
  practicalDemo: {
    scenarioTitle: '6-Point Star & Spiral Loop Calculation',
    scenarioTitleEn: 'Calculating Geometric Hexagon Coordinates',
    steps: ['Werengerani turn angle ya Hexagon (6 sides).', 'Onani total heading rotation (`360 deg`).'],
    stepsEn: ['Compute exterior angle for a 6-sided hexagon.', 'Verify full 360-degree closure.'],
    code: `sides = 6
turn = 360 // sides
for i in range(1, sides + 1):
    print(f"Hexagon edge {i}: move 60px, turn {turn} deg")`
  },
  commonMistakes: ['Kuyiwala `screen.listen()` musanayembekezere kuti `onkey()` igwire ntchito.', 'Kuyika `while True:` loop yomwe imazimitsa Tkinter/Turtle UI thread m’malo mwa `screen.ontimer()`.'],
  commonMistakesEn: ['Forgetting `screen.listen()` before binding `onkey()`, or blocking the event loop with an infinite sleep loop instead of `ontimer()`.'],
  troubleshooting: [
    {
      symptom: 'Turtle window closes immediately after drawing finishes',
      symptomEn: 'Turtle canvas flashes and closes instantly',
      cause: 'Palibe event loop kumapeto kwa script.',
      causeEn: 'The Python process exited as soon as the last line ran.',
      fix: 'Onjezani `turtle.done()` kapena `screen.exitonclick()` kumapeto.',
      fixEn: 'Append `turtle.done()` or `screen.mainloop()` at the end of the file.'
    }
  ],
  exercises: [
    {
      prompt: 'Werengerani turn angle ya Octagon (8 sides) mu Python.',
      promptEn: 'Calculate the exterior turn angle for an 8-sided Octagon.',
      solution: `print("Octagon turn angle:", 360 // 8)`
    }
  ],
  quiz: [
    {
      question: 'Kodi `t.penup()` imachita chiyani mkati mwa Python Turtle?',
      questionEn: 'What does `t.penup()` do in Python Turtle?',
      options: ['Imathetsa program', 'Imakweza cholembera kuti kamba asasiye mzere posuntha kupita pamalo atsopano', 'Imasintha background color'],
      optionsEn: ['Exits script', 'Lifts the pen so moving leaves no line trail', 'Changes background'],
      correctIndex: 1,
      explanation: '`penup()` stops ink drawing while repositioning with `goto()` or `forward()`.',
      explanationEn: 'Always `penup()` before moving to a detached shape origin, then `pendown()`.'
    }
  ],
  assessment: {
    title: 'Turtle Mini-Game Design',
    titleEn: 'Turtle Geometry & Event Design',
    prompt: 'Fotokozani momwe `tracer(0)`, `onkey()`, ndi `update()` zimagwirira ntchito limodzi mu masewera.',
    promptEn: 'Explain how `tracer(0)`, `onkey()`, and `update()` eliminate screen flicker in Turtle games.',
    passingCriteria: ['Manual buffer flush', 'Event listener setup', 'Non-blocking loop'],
    passingCriteriaEn: ['Covers offscreen tracer(0)', 'Covers listen()+onkey()', 'Covers periodic screen.update()']
  },
  furtherReading: ['Python 3 Docs: turtle — Turtle graphics'],
  references: [{ label: 'Python Docs: turtle', url: 'https://docs.python.org/3/library/turtle.html', type: 'Technical Reference (PSF)' }]
})

const PY_TKINTER = createLesson({
  slug: 'py-tkinter-desktop-gui',
  title: 'Python Tkinter Desktop GUI: Widgets, Grid/Pack Layout, Events, Canvas, ttk, Menus & To-Do App',
  titleEn: 'Python Tkinter Desktop GUI: Widgets, Grid/Pack Layout, Events, Canvas, ttk, Menus & To-Do App',
  level: 'Advanced',
  duration: '34 min',
  sandboxType: 'python',
  introduction:
    'Python imabwera ndi **Tkinter** (`import tkinter as tk`), library yopangira desktop applications za Windows, macOS, ndi Linux. Phunzirani zonse: `Label`, `Button`, `Entry`, Layout (`pack`, `grid`, `place`), Events, `Checkbutton`/`Radiobutton`, `messagebox`, `Listbox`, `Text`, `Canvas`, themed `ttk`, `Menu`, Timers (`root.after`), ndi To-Do List Desktop App.',
  introEn:
    'Build complete cross-platform desktop applications using Python Tkinter: `Label`, `Button`, `Entry`, geometry managers (`pack`, `grid`, `place`), `command` and `<Key>` events, `Checkbutton`/`Radiobutton` (`BooleanVar`/`StringVar`), `messagebox`, `Listbox`, `Text`, `Canvas`, `ttk` styled widgets, `Menu` bars, `root.after()` non-blocking timers, and a full To-Do List project architecture.',
  objectives: [
    'Kumanga GUI window yokhala ndi `Label`, `Entry`, `Button`, ndi `Listbox` pogwiritsa ntchito `grid()` / `pack()`.',
    'Kugwiritsa ntchito `ttk` widgets, `messagebox`, `Menu`, ndi `Canvas` drawings.',
    'Kusintha state mosadula GUI thread pogwiritsa ntchito `root.after(ms, callback)`.'
  ],
  objectivesEn: [
    'Compose structured Tkinter interfaces with `grid()`, `pack()`, `Label`, `Entry`, and `Button`.',
    'Bind variables (`StringVar`/`BooleanVar`) to Checkbuttons, Radiobuttons, and Listboxes cleanly.',
    'Implement `root.after()` timers and the complete To-Do List GUI architecture.'
  ],
  prerequisites: ['Python OOP & Functions'],
  explanationSections: [
    {
      heading: 'Core Widgets, Geometry Managers & State Variables',
      headingEn: 'Widgets, pack/grid/place & Reactive Tk Variables',
      body: 'Window iliyonse imayamba ndi `root = tk.Tk(); root.title("Softkhlome App")`. Widgets: `tk.Label`, `tk.Button(..., command=fn)`, `tk.Entry`, `tk.Text` (multiline), `tk.Listbox`, `tk.Canvas` (`create_rectangle`, `create_oval`), `ttk.Combobox`/`ttk.Treeview` (modern OS look), `tk.Checkbutton`/`tk.Radiobutton` yolumikizidwa ndi `tk.BooleanVar()` kapena `tk.StringVar()`. Layout: musasakanize `pack()` ndi `grid()` mkati mwa parent Frame imodzi! Timers: `root.after(1000, tick)` imasinthitsa clock popanda kuzimitsa UI.',
      bodyEn:
        'Start with `root = tk.Tk()`. Use `pack()` for linear stacking, `grid(row=r, column=c, sticky="ew")` for forms/tables, and `place()` for exact pixel overlays—never mix `pack()` and `grid()` inside the same parent frame! Bind `tk.StringVar`/`tk.BooleanVar` to `Entry`, `Checkbutton`, and `Radiobutton`. Add `tk.Menu` for File/Help bars, `tkinter.messagebox` for confirmations, `tk.Canvas` for custom graphics, and `root.after(1000, tick)` for safe periodic timers.'
    }
  ],
  terminology: [
    { term: 'mainloop()', english: 'Tkinter Event Loop', chichewa: 'Loop yomwe imasunga window yotsegula ndikumvera clicks ndi keyboard events.' },
    { term: 'ttk', english: 'Themed Tk Widgets', chichewa: 'Ma widgets amakono mu Tkinter omwe amatengera maonekedwe a Windows/macOS/Linux.' }
  ],
  syntaxNotes: 'entry.grid(row=0, column=0) | btn.config(command=add_task) | root.after(1000, update_timer)',
  syntaxNotesEn: 'Use `ttk` frames/buttons for native OS styling, and never mix `.pack()` and `.grid()` in one container.',
  codeExample: `# Simulating the state engine of a Tkinter To-Do List Desktop App
tasks = []

def add_task(title):
    clean = title.strip()
    if clean:
        tasks.append({"title": clean, "done": False})
        print(f"[Listbox INSERT]: {clean}")

def toggle_task(idx):
    if 0 <= idx < len(tasks):
        tasks[idx]["done"] = not tasks[idx]["done"]

add_task("Kumaliza Python Tkinter Project")
add_task("Kuyesa SQLite Backup")
toggle_task(0)

print("=== Rendered Listbox State ===")
for i, t in enumerate(tasks):
    mark = "[x]" if t["done"] else "[ ]"
    print(f" {i}: {mark} {t['title']}")`,
  lineByLine: [
    { line: 'tasks.append({"title": clean, "done": False})', meaning: 'Ikufanizira `listbox.insert(tk.END, clean)` kuchokera ku `entry.get()`.', meaningEn: 'Mirrors inserting validated `Entry.get()` text into a Tkinter `Listbox`.' }
  ],
  expectedOutput: `[Listbox INSERT]: Kumaliza Python Tkinter Project
[Listbox INSERT]: Kuyesa SQLite Backup
=== Rendered Listbox State ===
 0: [x] Kumaliza Python Tkinter Project
 1: [ ] Kuyesa SQLite Backup`,
  practicalDemo: {
    scenarioTitle: 'Countdown Timer Pattern (`root.after`)',
    scenarioTitleEn: 'Non-Blocking Countdown Timer Simulation',
    steps: ['Yambitsani seconds = 3.', 'Chepetsani 1 pa tick iliyonse m’malo mwa `time.sleep()`.'],
    stepsEn: ['Track remaining seconds.', 'Decrement step-by-step via non-blocking timer ticks.'],
    code: `for sec in range(3, -1, -1):
    label = f"Remaining: {sec}s" if sec > 0 else "Time Up! messagebox.showinfo()"
    print("Label.config(text=...):", label)`
  },
  commonMistakes: ['Kugwiritsa ntchito `.pack()` ndi `.grid()` mkati mwa frame kapena root window imodzi (zimayambitsa TclError hang!).', 'Kuitana `time.sleep(5)` mkati mwa button click handler.'],
  commonMistakesEn: ['Mixing `.pack()` and `.grid()` in the same container widget (causes Tkinter to freeze infinitely).', 'Calling `time.sleep()` on the GUI thread instead of `root.after()`.'],
  troubleshooting: [
    {
      symptom: 'Window freezes as "Not Responding" during long operation',
      symptomEn: 'Tkinter GUI freezes with Not Responding title',
      cause: 'Long loop kapena `time.sleep()` kapena network request yayikulu ikuyenda pa main GUI thread.',
      causeEn: 'Blocking work starves `root.mainloop()`.',
      fix: 'Gwiritsani ntchito `root.after()` pa timers kapena `threading.Thread` ya network/file tasks ndi `root.after` pobweretsa zotsatira ku UI.',
      fixEn: 'Use `root.after()` for periodic ticks or background worker threads posting updates safely to the main thread.'
    }
  ],
  exercises: [
    {
      prompt: 'Onjezerani `delete_task(idx)` yomwe imachotsa task pa `tasks.pop(idx)`.',
      promptEn: 'Write `delete_task(idx)` removing the selected item cleanly.',
      solution: `def delete_task(idx):\n    if 0 <= idx < len(tasks):\n        tasks.pop(idx)`
    }
  ],
  quiz: [
    {
      question: 'Ndi njira iti yoyenera kupangira timer kapena clock mu Tkinter popanda kuzimitsa window?',
      questionEn: 'How should you schedule recurring timer updates in Tkinter without freezing the UI?',
      options: ['while True: time.sleep(1)', 'root.after(1000, callback)', 'for i in range(1000000): pass'],
      optionsEn: ['while True: time.sleep(1)', 'root.after(1000, callback)', 'Busy waiting loop'],
      correctIndex: 1,
      explanation: '`root.after()` schedules non-blocking callbacks inside `mainloop()`.',
      explanationEn: '`root.after()` yields control cleanly back to Tkinter’s event loop.'
    }
  ],
  assessment: {
    title: 'Tkinter To-Do Architecture',
    titleEn: 'Tkinter Desktop App Blueprint',
    prompt: 'Fotokozani momwe `Entry`, `Button`, `Listbox`, `ttk`, ndi `messagebox` zimagwirira ntchito mu To-Do app.',
    promptEn: 'Describe how `Entry`, `Button`, `Listbox`, `ttk`, and `messagebox` collaborate in a To-Do GUI.',
    passingCriteria: ['Correct layout separation', 'Non-blocking event loop', 'State sync'],
    passingCriteriaEn: ['Consistent geometry manager per container', 'Clean callbacks', 'Validation messagebox']
  },
  furtherReading: ['Python 3 Docs: tkinter — Python interface to Tcl/Tk'],
  references: [{ label: 'Python Docs: tkinter', url: 'https://docs.python.org/3/library/tkinter.html', type: 'Technical Reference (PSF)' }]
})

const PY_MATPLOTLIB = createLesson({
  slug: 'py-matplotlib-visualization',
  title: 'Python Matplotlib Complete Guide: Pyplot, Markers, Lines, Subplots, Scatter, Bars, Histograms & Pie Charts',
  titleEn: 'Python Matplotlib Complete Guide: Pyplot, Markers, Lines, Subplots, Scatter, Bars, Histograms & Pie Charts',
  level: 'Advanced',
  duration: '28 min',
  sandboxType: 'python',
  introduction:
    'Kuwona deta m’masithunzi (Data Visualization) kumatsegula malingaliro. **Matplotlib** (`import matplotlib.pyplot as plt`) imagwira ntchito yonse: Line plots, Markers (`"o"`, `"*"`), Line styles (`"--"`, `linewidth`), Labels & Titles, Grid, Subplots (`plt.subplot`), Scatter plots, Bar charts (`bar`, `barh`), Histograms (`hist`), ndi Pie charts (`pie` + `legend`).',
  introEn:
    'Master Python Matplotlib visualization from Pyplot basics through publication-ready dashboards: plotting lines and custom markers, line styling, axis labels/titles/fonts, grids, multi-panel `subplot(rows, cols, idx)`, scatter correlations, vertical/horizontal bar charts, frequency histograms, and labeled pie charts.',
  objectives: [
    'Kupanga Line, Bar (`bar`/`barh`), Scatter, Histogram (`hist`), ndi Pie charts ndi `matplotlib.pyplot`.',
    'Kukongoletsa ma charts pogwiritsa ntchito `marker`, `linestyle`, `title`, `xlabel`/`ylabel`, `grid()`, ndi `legend()`.',
    'Kuphatikiza ma charts angapo mu figure imodzi pogwiritsa ntchito `plt.subplot()`.'
  ],
  objectivesEn: [
    'Choose and configure `plot`, `scatter`, `bar`/`barh`, `hist`, and `pie` accurately.',
    'Style markers, dashed/dotted lines, grids, titles, and legends clearly.',
    'Arrange multi-chart comparisons via `plt.subplot(r, c, index)`.'
  ],
  prerequisites: ['Python Lists & NumPy Basics'],
  explanationSections: [
    {
      heading: 'Chart Selection & Complete Pyplot API',
      headingEn: 'Choosing Charts & Styling Pyplot Visualizations',
      body: '`plt.plot(x, y, marker="o", linestyle="--", color="#0d6efd", linewidth=2)` imajambula trends pa nthawi. `plt.scatter(x, y, c=colors, s=sizes)` imasonyeza correlation pakati pa manambala awiri. `plt.bar` / `plt.barh` imafananiza magulu. `plt.hist(data, bins=10)` imawonetsa distribution. `plt.pie(vals, labels=names, autopct="%1.1f%%")` ikulolani kuona magawo. Gwiritsani ntchito `plt.subplot(1, 2, 1)` kuyika charts ziwiri mbali ndi mbali ndi `plt.tight_layout()` kuti titles zisalumphirane!',
      bodyEn:
        'Line (`plt.plot`): trends over time with `marker` (`o`, `*`, `s`), `linestyle` (`-`, `--`, `:`), `color`, `linewidth`. Annotations: `plt.title()`, `plt.xlabel()`, `plt.ylabel()`, `plt.grid(axis="y")`. Multi-panel layouts: `plt.subplot(rows, cols, pos)` + `plt.tight_layout()`. Correlations: `plt.scatter()`. Categories: `plt.bar()` / `plt.barh()`. Distributions: `plt.hist(data, bins=...)`. Proportions: `plt.pie(sizes, labels=..., startangle=90)` + `plt.legend()`.'
    }
  ],
  terminology: [
    { term: 'Histogram', english: 'Frequency Distribution Bins', chichewa: 'Chart yomwe imasonyeza kuchuluka kwa manambala m’magulu a bins (monga 50-60, 60-70).' },
    { term: 'Subplot', english: 'Multi-Chart Grid Panel', chichewa: 'Kuyika ma charts osiyanasiyana m’chikwangwani chimodzi pogwiritsa ntchito `plt.subplot(r, c, i)`.' }
  ],
  syntaxNotes: 'plt.plot(x, y, marker="o") | plt.bar(cats, vals) | plt.hist(data, bins=5) | plt.subplot(1, 2, 1)',
  syntaxNotesEn: 'Always call `plt.tight_layout()` before `plt.show()` or `plt.savefig()` so labels never clip.',
  codeExample: `# ASCII Bar & Scatter preview + Pyplot spec generator
months = ["Jan", "Feb", "Mar", "Apr"]
sales_k = [42, 58, 75, 91]

print("Matplotlib Bar Chart Preview (plt.barh):")
for m, val in zip(months, sales_k):
    bars = "#" * (val // 5)
    print(f" {m} | {bars} ({val}k MWK)")

print("Spec: plt.title('Q1 Lilongwe Sales'); plt.grid(axis='x'); plt.show()")`,
  lineByLine: [
    { line: 'zip(months, sales_k)', meaning: 'Ikulumikiza x labels ndi y heights ngati `plt.bar(months, sales_k)`.', meaningEn: 'Pairs X-axis category labels with Y-axis bar values.' }
  ],
  expectedOutput: `Matplotlib Bar Chart Preview (plt.barh):
 Jan | ######## (42k MWK)
 Feb | ########### (58k MWK)
 Mar | ############### (75k MWK)
 Apr | ################## (91k MWK)`,
  practicalDemo: {
    scenarioTitle: 'Histogram Binning Logic (`plt.hist`)',
    scenarioTitleEn: 'Frequency Binning Behind `plt.hist()`',
    steps: ['Gawani student marks m’magulu atatu (`<60`, `60-79`, `80+`).'],
    stepsEn: ['Count frequencies per score bin just like `plt.hist(scores, bins=3)`.'],
    code: `scores = [54, 68, 72, 85, 91, 63, 79, 88]
bins = {"<60": 0, "60-79": 0, "80+": 0}
for s in scores:
    if s < 60:
        bins["<60"] += 1
    elif s < 80:
        bins["60-79"] += 1
    else:
        bins["80+"] += 1
print("Histogram Bin Counts:", bins)`
  },
  commonMistakes: ['Kuyika mapie slices 15 pa Pie Chart imodzi (zimavuta kuwerenga — gwiritsani ntchito horizontal `barh` m’malo mwake!).'],
  commonMistakesEn: ['Cramming 12+ tiny slices into a Pie Chart instead of using a sorted horizontal bar chart (`plt.barh`).'],
  troubleshooting: [
    {
      symptom: 'Axis labels overlap across subplots',
      symptomEn: 'Overlapping subplot titles or clipped labels',
      cause: 'Default subplot spacing ndi yochepa.',
      causeEn: 'Panels collide without automatic margin adjustment.',
      fix: 'Itanani `plt.tight_layout()` kapena `fig, ax = plt.subplots(..., constrained_layout=True)`.',
      fixEn: 'Add `plt.tight_layout()` or `constrained_layout=True` before `plt.show()`.'
    }
  ],
  exercises: [
    {
      prompt: 'Onjezerani `"May"` yokhala ndi `105` mu `months` ndi `sales_k` pamwambapa.',
      promptEn: 'Append `"May"` and `105` to the bar chart preview lists.',
      solution: `months.append("May")\nsales_k.append(105)\nprint(months[-1], sales_k[-1])`
    }
  ],
  quiz: [
    {
      question: 'Chart iti ya Matplotlib ili yabwino kuwonetsa ubale pakati pa variables ziwiri zowerengeka (monga Age vs Speed)?',
      questionEn: 'Which Matplotlib plot best visualizes correlation between two continuous variables?',
      options: ['plt.pie()', 'plt.scatter()', 'plt.hist()'],
      optionsEn: ['plt.pie()', 'plt.scatter()', 'plt.hist()'],
      correctIndex: 1,
      explanation: 'Scatter plots map (x, y) pairs to reveal clusters, trends, and outliers.',
      explanationEn: '`plt.scatter(x, y)` reveals relationships and outliers across two numeric dimensions.'
    }
  ],
  assessment: {
    title: 'Visualization Critique',
    titleEn: 'Matplotlib Chart Selection Audit',
    prompt: 'Sankhani chart yoyenera pa: 1) Monthly revenue trend, 2) Exam grade distribution, 3) Regional share.',
    promptEn: 'Pick optimal Matplotlib charts for time trend, grade distribution, and category comparison.',
    passingCriteria: ['plot for trend', 'hist for distribution', 'bar/barh for categories'],
    passingCriteriaEn: ['Line for time', 'Histogram for distribution', 'Bar/Pie for category comparison']
  },
  furtherReading: ['Matplotlib Official Tutorials & Cheat Sheets'],
  references: [{ label: 'Matplotlib Documentation', url: 'https://matplotlib.org/stable/tutorials/index.html', type: 'Technical Reference (PSF)' }]
})

const PY_ML_STATS_REGRESSION = createLesson({
  slug: 'py-ml-stats-and-regression',
  title: 'Machine Learning 1: Statistics, Distributions, Linear/Polynomial/Multiple Regression, Scaling & Train/Test',
  titleEn: 'Machine Learning 1: Statistics, Distributions, Linear/Polynomial/Multiple Regression, Scaling & Train/Test',
  level: 'Advanced',
  duration: '36 min',
  sandboxType: 'python',
  introduction:
    'Machine Learning imayamba ndi statistics komanso kuneneratu manambala (Regression)! Phunzirani Mean/Median/Mode, Standard Deviation, Percentile, Data & Normal Distributions, Scatter Plots, Linear Regression, Polynomial Regression, Multiple Regression, Feature Scaling (`StandardScaler`), ndi Train/Test Split popewa overfitting.',
  introEn:
    'Master foundational Machine Learning in Python: Mean/Median/Mode, Variance & Standard Deviation, Percentiles, Uniform & Normal (Gaussian) Distributions, Scatter correlation, Simple Linear Regression (`y = mx + b`), Polynomial Regression, Multiple Regression, Feature Scaling (Z-score standardization), and Train/Test Split validation.',
  objectives: [
    'Kuwerengera Mean, Median, Mode, Standard Deviation, ndi Percentiles.',
    'Kupanga Linear Regression (`slope`, `intercept`, R-squared) ndi Feature Scaling.',
    'Kusiyanitsa Training data vs Testing data (`80/20` split) poyesa accuracy.'
  ],
  objectivesEn: [
    'Compute descriptive statistics (mean, median, mode, stdev, percentiles) and interpret Normal Distributions.',
    'Fit Linear, Polynomial, and Multiple Regression models and standardize features.',
    'Split datasets cleanly into Train and Test sets to catch overfitting early.'
  ],
  prerequisites: ['Python Math, Statistics & NumPy'],
  explanationSections: [
    {
      heading: 'Descriptive Statistics, Distributions & Regression Models',
      headingEn: 'Stats, Distributions & Regression Family',
      body: '**Mean/Median/Mode** zikuwonetsa pakati pa deta; **Standard Deviation** (`stdev`) ikuwonetsa mmene deta yabalalikira; **Percentile** (monga 90th percentile) imapeza malo a munthu pagulu. **Normal Distribution** imakhala ngati belu (68% mkati mwa ±1 stdev). **Linear Regression** imapeza mzere wabwino kwambiri (`y = m*x + b`) pogwiritsa ntchito Least Squares; **Polynomial** imagwiritsa ntchito ma curves (`np.polyfit`); **Multiple Regression** imagwiritsa ntchito features zambiri nthawi imodzi (monga Kukula kwa Nyumba + Zipinda -> Mtengo).',
      bodyEn:
        'Central tendency (Mean, Median, Mode) + Dispersion (Variance, Standard Deviation, Percentiles) summarize datasets before training. Normal distributions follow the 68-95-99.7 rule around the mean. Regression predicts continuous values: Linear (`y = mx + b`), Polynomial (`a*x^2 + bx + c` via `np.polyfit`), and Multiple Regression (`y = b0 + b1*x1 + b2*x2`).'
    },
    {
      heading: 'Feature Scaling (`StandardScaler`) & Train/Test Split',
      headingEn: 'Feature Scaling & Train/Test Split',
      body: 'Ngati feature imodzi ili `0–5` ndipo ina ili `100,000–5,000,000`, models zambiri zimasokonezeka! **Standardization** (`z = (x - mean) / std`) imabweretsa zonse ku scale yofanana (fit scaler pa Train data YEKHA!). **Train/Test Split** (80% training, 20% unseen test) imatsimikizira kuti model ikuneneratu bwino pa deta yatsopano, osati kungoloweza (overfitting).',
      bodyEn:
        'When features span vastly different magnitudes, Z-score scaling `z = (x - mean) / stdev` puts every feature on mean=0, stdev=1—always fit scaler parameters ONLY on the Training split to avoid data leakage! Evaluating accuracy on a held-out 20% Test split prevents silent overfitting.'
    }
  ],
  terminology: [
    { term: 'Standard Deviation', english: 'Sigma (σ) Dispersion', chichewa: 'Mtunda omwe deta ikusiyana ndi avareji (Mean).' },
    { term: 'Feature Scaling', english: 'Z-Score Standardization', chichewa: 'Kusintha ma columns kukhala pa mulingo umodzi kuti ML algorithm isakondelere manambala akuluakulu.' }
  ],
  syntaxNotes: 'z = (x - mean) / stdev | y_pred = m * x + b | fit scaler ONLY on X_train',
  syntaxNotesEn: 'Fit scalers strictly on X_train, then transform both X_train and X_test using train mean/std.',
  codeExample: `import statistics

# Pure-Python Ordinary Least Squares Linear Regression (Size sqm -> Rent k MWK)
sqm = [40, 60, 80, 100, 120]
rent = [120, 175, 225, 290, 340]

mx = statistics.mean(sqm)
my = statistics.mean(rent)
num = sum([(sqm[i] - mx) * (rent[i] - my) for i in range(len(sqm))])
den = sum([(sqm[i] - mx) ** 2 for i in range(len(sqm))])
slope = num / den
intercept = my - slope * mx

print(f"Model: rent = {round(slope, 2)} * sqm + {round(intercept, 2)}")
print("Predicted 90 sqm rent (k MWK):", round(slope * 90 + intercept, 1))

# Z-Score Feature Scaling on Train Split
sd = statistics.stdev(sqm)
scaled = [round((x - mx) / sd, 2) for x in sqm]
print("Scaled sqm (Z-scores):", scaled)`,
  lineByLine: [
    { line: 'slope = num / den', meaning: 'Formula ya Least Squares linear regression yopezera m (gradient).', meaningEn: 'Exact closed-form OLS slope coefficient formula.' },
    { line: 'round((x - mx) / sd, 2)', meaning: 'Z-score standardization monga `StandardScaler().fit_transform()`.', meaningEn: 'Standardizes each feature to zero mean and unit variance.' }
  ],
  expectedOutput: `Model: rent = 2.78 * sqm + 8.0
Predicted 90 sqm rent (k MWK): 257.8
Scaled sqm (Z-scores): [-1.26, -0.63, 0.0, 0.63, 1.26]`,
  practicalDemo: {
    scenarioTitle: '80/20 Train/Test Split Verification',
    scenarioTitleEn: 'Splitting Dataset Cleanly Into Train & Test',
    steps: ['Gawani observations 10 kukhala 8 Train ndi 2 Test.'],
    stepsEn: ['Partition 10 records into 80% train and 20% unseen test sets.'],
    code: `data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
split = int(len(data) * 0.8)
train, test = data[:split], data[split:]
print("Train (80%):", train)
print("Test (20%):", test)`
  },
  commonMistakes: ['Kuchita `fit_transform` pa dataset yonse musanagawire Train/Test — izi ndi Data Leakage chifukwa test statistics zalowa mu training!'],
  commonMistakesEn: ['Fitting `StandardScaler` on the entire dataset before `train_test_split` (Data Leakage!).'],
  troubleshooting: [
    {
      symptom: '100% accuracy on Training set but terrible accuracy on real Test users',
      symptomEn: 'Overfitting: Train score high, Test score low',
      cause: 'Model ya degree yayikulu (monga Polynomial degree 15) yaloweza noise m’malo mwa pattern.',
      causeEn: 'Model capacity memorized training noise instead of generalizing.',
      fix: 'Chepetsani polynomial degree, onjezerani regularization, kapena gwiritsani ntchito deta yambiri.',
      fixEn: 'Reduce polynomial complexity, apply L2 regularization, or gather more training samples.'
    }
  ],
  exercises: [
    {
      prompt: 'Nenani mtengo wa rent pa nyumba ya `150` sqm pogwiritsa ntchito `slope * 150 + intercept`.',
      promptEn: 'Predict rent for a `150` sqm house using the fitted regression equation.',
      solution: `print("150 sqm prediction:", round(slope * 150 + intercept, 1))`
    }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani sitiyenera kuchita `scaler.fit()` pa Test Data?',
      questionEn: 'Why must you NEVER fit a Feature Scaler on the Test set?',
      options: ['Imawotcha GPU', 'Imayambitsa Data Leakage ndikukweza fake accuracy', 'Imachotsa Python'],
      optionsEn: ['Burns GPU', 'Causes Data Leakage by peeking at unseen test distributions', 'Breaks syntax'],
      correctIndex: 1,
      explanation: 'Only `X_train` statistics may be learned; `X_test` is transformed with those learned parameters.',
      explanationEn: 'Peeking at test mean/stdev invalidates true generalization benchmarks.'
    }
  ],
  assessment: {
    title: 'Regression & Scaling Audit',
    titleEn: 'Regression & Scaling Readiness',
    prompt: 'Fotokozani kusiyana pakati pa Underfitting, Good Fit, ndi Overfitting.',
    promptEn: 'Distinguish Underfitting, Optimal Fit, and Overfitting using Train vs Test errors.',
    passingCriteria: ['Underfit = both high error', 'Overfit = low train, high test error'],
    passingCriteriaEn: ['High bias vs high variance explained cleanly']
  },
  furtherReading: ['scikit-learn Preprocessing & Linear Models Docs'],
  references: [{ label: 'scikit-learn Docs', url: 'https://scikit-learn.org/stable/user_guide.html', type: 'Technical Reference (BSD)' }]
})

const PY_ML_CLASSIFICATION_EVAL = createLesson({
  slug: 'py-ml-classification-clustering-eval',
  title: 'Machine Learning 2: Logistic Regression, Decision Trees, KNN, K-Means, Bagging, Grid Search & AUC-ROC',
  titleEn: 'Machine Learning 2: Logistic Regression, Decision Trees, KNN, K-Means, Bagging, Grid Search & AUC-ROC',
  level: 'Professional',
  duration: '36 min',
  sandboxType: 'python',
  introduction:
    '<p>Pitilizani Machine Learning mpaka pamlingo wapamwamba popanga ma models odalirika:</p><ul><li><strong>Classification &amp; Encoding:</strong> <strong>Logistic Regression</strong>, <strong>Decision Trees</strong>, <strong>K-Nearest Neighbors (KNN)</strong>, ndi <strong>One-Hot Encoding</strong> ya Categorical Data.</li><li><strong>Evaluation &amp; Ensembles:</strong> <strong>Confusion Matrix</strong> (<code>TP, FP, TN, FN</code>), <strong>AUC-ROC Curve</strong>, <strong>K-Fold Cross Validation</strong>, <strong>Grid Search</strong>, ndi <strong>Bootstrap Aggregation (Bagging)</strong>.</li><li><strong>Unsupervised Learning:</strong> <strong>K-Means</strong> ndi <strong>Hierarchical Clustering</strong>.</li></ul>',
  introEn:
    '<p>Master supervised classification, rigorous model evaluation, and unsupervised clustering in Python:</p><ul><li><strong>Classification &amp; Encoding:</strong> <strong>Logistic Regression</strong> (sigmoid), <strong>Decision Trees</strong> (Gini/entropy), <strong>KNN</strong>, and <strong>One-Hot Categorical Encoding</strong>.</li><li><strong>Evaluation &amp; Ensembles:</strong> <strong>Confusion Matrix</strong> (Precision/Recall/F1), <strong>AUC-ROC</strong>, <strong>K-Fold Cross Validation</strong>, <code>GridSearchCV</code>, and <strong>Bootstrap Aggregation (Bagging)</strong>.</li><li><strong>Clustering:</strong> <strong>K-Means</strong> and <strong>Hierarchical Clustering</strong>.</li></ul>',
  objectives: [
    'Kuwerengera Precision, Recall, ndi Accuracy kuchokera ku Confusion Matrix (<code>TP, FP, TN, FN</code>).',
    'Kusiyanitsa Classification (Logistic Regression, Decision Tree, KNN) vs Clustering (K-Means, Hierarchical).',
    'Kukweza kudalirika kwa model ndi K-Fold Cross Validation, Grid Search, ndi Bagging.'
  ],
  objectivesEn: [
    'Evaluate classifiers rigorously beyond raw Accuracy via Confusion Matrix, Precision, Recall, and AUC-ROC.',
    'Explain One-Hot Encoding, KNN distance voting, Bagging ensembles, and <code>GridSearchCV</code>.',
    'Cluster unlabeled records using K-Means centroids and Hierarchical linkage.'
  ],
  prerequisites: ['Machine Learning 1: Statistics & Regression'],
  explanationSections: [
    {
      heading: 'Classification Algorithms, One-Hot Encoding & Ensembles',
      headingEn: 'Logistic Regression, Decision Trees, KNN, One-Hot & Bagging',
      body: '<ul><li><strong>Logistic Regression:</strong> Imagwiritsa ntchito <em>sigmoid curve</em> kulosera probability (<code>0</code> mpaka <code>1</code>).</li><li><strong>Decision Tree:</strong> Imagawa deta m’mafuko pogwiritsa ntchito <em>Gini Impurity</em>.</li><li><strong>KNN:</strong> Imayang’ana anansi <code>K</code> apafupi kwambiri (yatsimikizirani feature scaling poyamba).</li><li><strong>Categorical Data:</strong> Mizinda monga <code>["Lilongwe", "Mzuzu"]</code> amasinthidwa kukhala binary columns (<strong>One-Hot Encoding</strong>) popewa fake numeric ordering.</li><li><strong>Bootstrap Aggregation (Bagging):</strong> Imaphunzitsa models zambiri pa random subsets (monga <em>Random Forest</em>) kuti ichepetse variance.</li></ul>',
      bodyEn:
        '<ul><li><strong>Logistic Regression:</strong> Outputs calibrated probabilities (<code>0..1</code>) via Sigmoid.</li><li><strong>Decision Trees:</strong> Partition feature spaces recursively by minimizing Gini Impurity.</li><li><strong>KNN:</strong> Classifies by majority vote among the <code>K</code> nearest neighbors (requires scaled features!).</li><li><strong>One-Hot Encoding:</strong> Converts nominal categories cleanly via <code>pd.get_dummies</code> or <code>OneHotEncoder</code>.</li><li><strong>Bagging Ensembles:</strong> Train multiple resampled trees in parallel to reduce variance dramatically.</li></ul>'
    },
    {
      heading: 'Evaluation & Clustering: Confusion Matrix, AUC-ROC, Cross-Val, Grid Search & K-Means',
      headingEn: 'Metrics (Confusion Matrix, AUC-ROC), K-Fold, Grid Search & K-Means',
      body: '<ul><li><strong>Confusion Matrix:</strong> <code>TP, FP, TN, FN</code> — <code>Precision = TP/(TP+FP)</code>, <code>Recall = TP/(TP+FN)</code>.</li><li><strong>AUC-ROC:</strong> Imayesa mmene model imasiyanitsira positive vs negative pa thresholds zonse (<code>1.0</code> = perfect, <code>0.5</code> = random guess).</li><li><strong>K-Fold Cross Validation &amp; Grid Search:</strong> Imagawa deta m’magawo <code>K</code> (5 kapena 10) ndikuyesa hyperparameter combinations zonse (<code>C</code>, <code>max_depth</code>).</li><li><strong>K-Means &amp; Hierarchical Clustering:</strong> Zimapeza magulu obisika m’deta yopanda ma labels pogwiritsa ntchito <em>Elbow Method</em>.</li></ul>',
      bodyEn:
        '<ul><li><strong>Confusion Matrix &amp; AUC-ROC:</strong> Inspect <code>TP/FP/TN/FN</code>, Precision, Recall, F1, and threshold-independent ROC ranking rather than trusting raw Accuracy on skewed datasets.</li><li><strong>K-Fold CV &amp; GridSearchCV:</strong> Tune hyperparameters safely across rotated validation folds without touching the hold-out test split.</li><li><strong>Clustering:</strong> Discover hidden structure in unlabeled data using <strong>K-Means</strong> (Elbow inertia) or <strong>Hierarchical Clustering</strong> dendrograms.</li></ul>'
    }
  ],
  terminology: [
    { term: 'Confusion Matrix', english: 'TP / FP / TN / FN Matrix', chichewa: 'Tebulo lowonetsa zomwe model yaneneratu bwino vs zomwe yalakwitsa (False Positives/Negatives).' },
    { term: 'K-Means', english: 'Centroid Clustering', chichewa: 'Unsupervised algorithm yomwe imagawa deta yopanda labels m’magulu K pafupi ndi centroids.' },
    { term: 'Bagging', english: 'Bootstrap Aggregation', chichewa: 'Kuphunzitsa models zambiri pa random samples ndi kuvota pamodzi kuti zotsatira zisalakwike.' }
  ],
  syntaxNotes: 'Precision = TP / (TP + FP) | Recall = TP / (TP + FN) | GridSearchCV + k-fold CV',
  syntaxNotesEn: 'Always pass scaled features into distance-based algorithms (KNN, K-Means, Logistic Regression).',
  codeExample: `# Pure Python Confusion Matrix + KNN Distance Classifier
actual =    [1, 1, 0, 1, 0, 0, 1, 0]
predicted = [1, 0, 0, 1, 0, 1, 1, 0]

tp = fp = tn = fn = 0
for a, p in zip(actual, predicted):
    if a == 1 and p == 1: tp += 1
    elif a == 0 and p == 1: fp += 1
    elif a == 0 and p == 0: tn += 1
    else: fn += 1

precision = tp / (tp + fp)
recall = tp / (tp + fn)
print(f"Confusion Matrix -> TP:{tp} FP:{fp} TN:{tn} FN:{fn}")
print(f"Precision: {round(precision, 2)} | Recall: {round(recall, 2)}")

# Simple 1-D K-Nearest Neighbors (K=3) prediction for score=74
samples = [(50, "Fail"), (55, "Fail"), (72, "Pass"), (78, "Pass"), (85, "Pass")]
dists = sorted([(abs(x - 74), label) for x, label in samples])
print("3 Nearest Neighbors to 74:", dists[:3])`,
  lineByLine: [
    { line: 'precision = tp / (tp + fp)', meaning: 'Kodi mwa zomwe model inati "Yes", ndi zingati zomwe zinali zoona?', meaningEn: 'Fraction of positive predictions that were actually correct.' },
    { line: 'sorted([(abs(x - 74), label)...])', meaning: 'KNN imafufuza zitsanzo K zoyandikira kwambiri ndi query point.', meaningEn: 'Ranks neighbors by distance to pick the top-K closest votes.' }
  ],
  expectedOutput: `Confusion Matrix -> TP:3 FP:1 TN:3 FN:1
Precision: 0.75 | Recall: 0.75
3 Nearest Neighbors to 74: [(2, 'Pass'), (4, 'Pass'), (11, 'Pass')]`,
  practicalDemo: {
    scenarioTitle: 'One-Hot Encoding Categorical Cities',
    scenarioTitleEn: 'One-Hot Encoding Nominal Categories',
    steps: ['Sinthani `["Lilongwe", "Blantyre", "Mzuzu"]` kukhala 0/1 indicator columns.'],
    stepsEn: ['Encode city names as binary indicator vectors without fake integer order.'],
    code: `cities = ["Lilongwe", "Mzuzu", "Blantyre"]
vocab = ["Blantyre", "Lilongwe", "Mzuzu"]
for c in cities:
    vec = [1 if v == c else 0 for v in vocab]
    print(f"{c} -> {vec}")`
  },
  commonMistakes: ['Kugwiritsa ntchito Accuracy yokha pa fraud detection pamene 99.9% ya transactions ndi valid (dummy "all-valid" model imapeza 99.9% accuracy ndi 0% Recall!).'],
  commonMistakesEn: ['Measuring imbalanced fraud/disease models by Accuracy alone instead of Recall, F1, or PR-AUC.'],
  troubleshooting: [
    {
      symptom: 'K-Means clusters change wildly across runs or skew toward large salary column',
      symptomEn: 'Distance-dominated K-Means clustering',
      cause: 'Features sizinapatsidwe `StandardScaler`, ndipo centroids sizinakhazikitsidwe ndi `random_state`.',
      causeEn: 'Unscaled large numeric columns dominate Euclidean distance.',
      fix: 'Gwiritsani ntchito `StandardScaler()` ndi `n_init="auto", random_state=42`.',
      fixEn: 'Always normalize features first and set `random_state` for reproducibility.'
    }
  ],
  exercises: [
    {
      prompt: 'Werengerani F1 Score kuchokera pa `precision` ndi `recall`: `2 * p * r / (p + r)`.',
      promptEn: 'Compute the F1 score from `precision` and `recall`.',
      solution: `f1 = (2 * precision * recall) / (precision + recall)\nprint("F1:", round(f1, 2))`
    }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani timagwiritsa ntchito One-Hot Encoding m’malo mwa `1, 2, 3` pa mizinda monga Lilongwe, Blantyre, Mzuzu?',
      questionEn: 'Why prefer One-Hot Encoding over integer labels `0, 1, 2` for nominal cities?',
      options: ['Imachepetsa RAM', 'Imapewa kupangitsa model kuganiza kuti Blantyre > Lilongwe', 'Imachotsa matplotlib'],
      optionsEn: ['Saves RAM', 'Prevents algorithms from assuming fake numerical ordering/averages between unrelated categories', 'Removes CSS'],
      correctIndex: 1,
      explanation: 'Nominal categories have no natural rank; integer codes distort linear/distance models.',
      explanationEn: 'One-Hot columns keep unordered categories mathematically equidistant.'
    }
  ],
  assessment: {
    title: 'Model Selection & Tuning',
    titleEn: 'Evaluation & Ensemble Audit',
    prompt: 'Fotokozani ntchito za Grid Search + K-Fold Cross Validation ndi Bagging.',
    promptEn: 'Explain how GridSearchCV with K-Fold prevents test leakage and why Bagging cuts variance.',
    passingCriteria: ['CV inside GridSearch', 'Bootstrap resampling variance reduction'],
    passingCriteriaEn: ['Clean hyperparameter tuning protocol', 'Ensemble averaging explanation']
  },
  furtherReading: ['scikit-learn Model Evaluation & Ensemble Docs'],
  references: [{ label: 'scikit-learn Model Selection', url: 'https://scikit-learn.org/stable/model_selection.html', type: 'Technical Reference (BSD)' }]
})

const PY_DSA_STRUCTURES = createLesson({
  slug: 'py-dsa-structures-trees-graphs',
  title: 'Python DSA 1: Arrays, Stacks, Queues, Linked Lists, Hash Tables, Trees, BST, AVL Trees & Graphs',
  titleEn: 'Python DSA 1: Arrays, Stacks, Queues, Linked Lists, Hash Tables, Trees, BST, AVL Trees & Graphs',
  level: 'Professional',
  duration: '38 min',
  sandboxType: 'python',
  introduction:
    '<p>Kuti mukhale <strong>Senior Engineer</strong> kapena mupambane ma <em>technical interviews</em>, muyenera kudziwa bwino kapangidwe ka <strong>Data Structures</strong>:</p><ul><li><strong>Linear Collections:</strong> Dynamic <code>Lists/Arrays</code>, <strong>Stacks</strong> (<mark>LIFO</mark>), <strong>Queues</strong> (<mark>FIFO</mark>), ndi <strong>Linked Lists</strong>.</li><li><strong>Hashing &amp; Hierarchies:</strong> <strong>Hash Tables</strong> (<code>O(1)</code> buckets + collisions), <strong>Trees</strong>, <strong>Binary Trees</strong>, <strong>Binary Search Trees (BST)</strong>, ndi self-balancing <strong>AVL Trees</strong> (<code>LL/RR/LR/RL</code> rotations).</li><li><strong>Networked Data:</strong> <strong>Graphs</strong> pogwiritsa ntchito <em>Adjacency Lists</em>, <code>BFS</code> ndi <code>DFS</code> traversals.</li></ul>',
  introEn:
    '<p>Build production performance and pass senior engineering interviews by mastering Python <strong>Data Structures</strong>:</p><ul><li><strong>Linear Structures:</strong> Dynamic <code>Lists/Arrays</code>, <mark>LIFO</mark> <strong>Stacks</strong>, <mark>FIFO</mark> <strong>Queues</strong> (<code>collections.deque</code>), and Singly/Doubly <strong>Linked Lists</strong>.</li><li><strong>Hashing &amp; Trees:</strong> <strong>Hash Tables</strong> (chaining &amp; probing), <strong>Binary Trees</strong>, <strong>Binary Search Trees (BST)</strong>, and self-balancing <strong>AVL Trees</strong> (<code>LL/RR/LR/RL</code> rotations).</li><li><strong>Graphs:</strong> Adjacency Lists, shortest-path <code>BFS</code>, and depth-first <code>DFS</code> traversals.</li></ul>',
  objectives: [
    'Kumanga <strong>Stack (LIFO)</strong>, <strong>Queue (FIFO)</strong>, <strong>Linked List</strong>, ndi <strong>Binary Search Tree (BST)</strong> mu Python.',
    'Kumvetsa <strong>Hash Table</strong> collisions ndi <code>O(log n)</code> guarantee ya <strong>AVL Tree</strong> rotations.',
    'Kuyendera <strong>Graphs</strong> pogwiritsa ntchito Breadth-First Search (<code>BFS</code>) ndi Depth-First Search (<code>DFS</code>).'
  ],
  objectivesEn: [
    'Implement <strong>Stacks</strong>, <strong>Queues</strong>, <strong>Linked Lists</strong>, and <strong>BST</strong> nodes cleanly in Python.',
    'Explain Hash Table collision handling and AVL Tree height balancing (<code>|BF| &lt;= 1</code>).',
    'Traverse Graphs systematically with <code>BFS</code> (Queue) and <code>DFS</code> (Recursion/Stack).'
  ],
  prerequisites: ['Python OOP & Recursion'],
  explanationSections: [
    {
      heading: 'Linear Structures & Hash Tables',
      headingEn: 'Lists/Arrays, Stacks, Queues, Linked Lists & Hash Tables',
      body: '<ul><li><strong>Array / Python List:</strong> <code>O(1)</code> index access ndi <code>O(n)</code> middle insert.</li><li><strong>Stack (LIFO):</strong> Imagwiritsa ntchito <code>append()</code> ndi <code>pop()</code> pa <em>Undo</em> ndi bracket validation.</li><li><strong>Queue (FIFO):</strong> Gwiritsani ntchito <code>collections.deque.popleft()</code> pa print jobs ndi BFS — musagwiritse <code>list.pop(0)</code> chifukwa ndi <code>O(n)</code>!</li><li><strong>Linked List:</strong> Ma nodes okhala ndi <code>data</code> ndi <code>next</code> pointer (<code>O(1)</code> head insert).</li><li><strong>Hash Table:</strong> <code>hash(key) % capacity</code> imapeza bucket mu <code>O(1)</code>; collisions zimakonzedwa ndi <em>Separate Chaining</em> kapena <em>Open Addressing</em>.</li></ul>',
      bodyEn:
        '<ul><li><strong>Dynamic Array / List:</strong> <code>O(1)</code> random indexing; <code>O(n)</code> middle shifts.</li><li><strong>Stack (LIFO):</strong> Last-In-First-Out via <code>append()</code> and <code>pop()</code>.</li><li><strong>Queue (FIFO):</strong> Always use <code>collections.deque</code> for <code>O(1)</code> <code>popleft()</code> instead of <code>O(n)</code> <code>list.pop(0)</code>.</li><li><strong>Linked List:</strong> Connects heap nodes via <code>next</code> / <code>prev</code> pointers.</li><li><strong>Hash Table:</strong> Maps keys into buckets via hash functions, resolving collisions via chaining or probing for <code>O(1)</code> average lookup.</li></ul>'
    },
    {
      heading: 'Trees, Binary Trees, BST, AVL Trees & Graphs',
      headingEn: 'Trees, BST, Self-Balancing AVL Trees & Graph Traversals',
      body: '<ul><li><strong>Binary Tree:</strong> Node iliyonse ili ndi ana osapitilira 2 (<code>left</code>, <code>right</code>).</li><li><strong>Binary Search Tree (BST):</strong> <code>left &lt; node &lt; right</code> (<em>In-order traversal</em> imatulutsa sorted values!). Ngati muika manambala motsatizana (<code>1,2,3,4,5</code>), BST imasanduka chain ya <code>O(n)</code>.</li><li><strong>AVL Tree:</strong> Imakonza kusalinganika ndi rotations (<code>LL, RR, LR, RL</code>) kuti <code>|height(left) - height(right)| &lt;= 1</code> nthawi zonse (strict <code>O(log n)</code>!).</li><li><strong>Graph Traversals:</strong> <strong>BFS</strong> imagwiritsa <code>Queue</code> kupeza shortest unweighted path; <strong>DFS</strong> imagwiritsa <code>Stack/Recursion</code> kufufuza cycles ndi reachability.</li></ul>',
      bodyEn:
        '<ul><li><strong>Binary Tree &amp; BST:</strong> Enforces <code>left &lt; node &lt; right</code>, yielding sorted keys on In-Order traversal.</li><li><strong>AVL Self-Balancing Trees:</strong> Unbalanced sequential inserts degrade BSTs to <code>O(n)</code>; AVL Trees restore <code>|balance_factor| &lt;= 1</code> via single (<code>LL/RR</code>) and double (<code>LR/RL</code>) rotations for guaranteed <code>O(log n)</code>.</li><li><strong>Graphs:</strong> Connect vertices via Adjacency Lists; use <strong>BFS</strong> for shortest unweighted paths and <strong>DFS</strong> for cycle detection and connected components.</li></ul>'
    }
  ],
  terminology: [
    { term: 'AVL Balance Factor', english: 'height(L) - height(R)', chichewa: 'Kusiyana kwa kutalika pakati pa nthambi yakumanzere ndi yakumanja (kuyenera kukhala -1, 0, kapena +1).' },
    { term: 'BFS vs DFS', english: 'Breadth vs Depth Graph Search', chichewa: 'BFS imayenda m’magawo (Queue); DFS imalowa mkati mpaka mapeto isanabwerere (Stack).' }
  ],
  syntaxNotes: 'Stack: LIFO | Queue: FIFO | BST InOrder: left -> root -> right | Graph: adj = {"A": ["B", "C"]}',
  syntaxNotesEn: 'Use `collections.deque` for O(1) FIFO queues and BFS frontier tracking.',
  codeExample: `# Python OOP Binary Search Tree + In-Order Traversal & Graph BFS
class Node:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def bst_insert(root, val):
    if root is None:
        return Node(val)
    if val < root.val:
        root.left = bst_insert(root.left, val)
    else:
        root.right = bst_insert(root.right, val)
    return root

def inorder(root, out):
    if root:
        inorder(root.left, out)
        out.append(root.val)
        inorder(root.right, out)

tree = None
for n in [50, 20, 75, 10, 35, 90]:
    tree = bst_insert(tree, n)

sorted_vals = []
inorder(tree, sorted_vals)
print("BST In-Order (Always Sorted):", sorted_vals)

# Graph Breadth-First Search (BFS) from Lilongwe
roads = {"Lilongwe": ["Dedza", "Salima"], "Dedza": ["Blantyre"], "Salima": ["Nkhotakota"], "Blantyre": [], "Nkhotakota": []}
visited = ["Lilongwe"]
queue = ["Lilongwe"]
while queue:
    curr = queue.pop(0)
    for nxt in roads[curr]:
        if nxt not in visited:
            visited.append(nxt)
            queue.append(nxt)
print("BFS Reachability Order:", visited)`,
  lineByLine: [
    { line: 'inorder(root.left, out); out.append(root.val); inorder(root.right, out)', meaning: 'Left -> Node -> Right imatulutsa manambala a BST motsatizana.', meaningEn: 'In-order traversal visits BST keys in ascending sorted order.' }
  ],
  expectedOutput: `BST In-Order (Always Sorted): [10, 20, 35, 50, 75, 90]
BFS Reachability Order: ['Lilongwe', 'Dedza', 'Salima', 'Blantyre', 'Nkhotakota']`,
  practicalDemo: {
    scenarioTitle: 'Stack Bracket Validator & Linked List Node Chain',
    scenarioTitleEn: 'LIFO Stack Validating Balanced Brackets',
    steps: ['Push `"("` pa Stack.', 'Pop pamene `")"` yafika ndi kuyang’ana ngati Stack ili yopanda kanthu kumapeto.'],
    stepsEn: ['Push opening brackets onto stack.', 'Pop and match every closing bracket cleanly.'],
    code: `expr = "((a + b) * (c - d))"
stack = []
ok = True
for ch in expr:
    if ch == "(":
        stack.append(ch)
    elif ch == ")":
        if not stack:
            ok = False
        else:
            stack.pop()
print("Balanced parentheses?", ok and len(stack) == 0)`
  },
  commonMistakes: ['Kuyiwala `visited` set mu Graph BFS/DFS, zomwe zimayambitsa infinite loop graph ikakhala ndi cycle!'],
  commonMistakesEn: ['Omitting a `visited` set during Graph BFS/DFS, causing infinite loops on cyclic graphs.'],
  troubleshooting: [
    {
      symptom: 'O(n^2) slowdown on large Queue processing',
      symptomEn: 'Queue slows down dramatically at 50k items',
      cause: 'Kugwiritsa ntchito `list.pop(0)` yomwe imasuntha elements zonse pambuyo pake.',
      causeEn: '`list.pop(0)` shifts every remaining element in memory (O(n)).',
      fix: 'Gwiritsani ntchito `from collections import deque` ndi `q.popleft()` (O(1)).',
      fixEn: 'Switch to `collections.deque` and `.popleft()` for O(1) dequeuing.'
    }
  ],
  exercises: [
    {
      prompt: 'Onjezerani `"Blantyre": ["Zomba"]` ku `roads` graph ndi kuyendetsanso BFS.',
      promptEn: 'Add `"Zomba"` reachable from `"Blantyre"` to `roads` and inspect BFS order.',
      solution: `roads["Blantyre"] = ["Zomba"]\nroads["Zomba"] = []`
    }
  ],
  quiz: [
    {
      question: 'Chifukwa chiyani AVL Tree imachita rotations ngati balance factor ipitilira 1?',
      questionEn: 'Why does an AVL Tree perform rotations whenever `|balance_factor| > 1`?',
      options: ['Kuonjezera CSS', 'Kusunga tree height pa O(log n) kuti search isagwe ku O(n)', 'Kuchotsa edges'],
      optionsEn: ['Adds CSS', 'Rebalances height to guarantee O(log n) lookup even on sorted insertions', 'Removes edges'],
      correctIndex: 1,
      explanation: 'Rotations restore height balance immediately after unbalanced insertions or deletions.',
      explanationEn: 'Balanced height preserves strict logarithmic search, insert, and delete complexity.'
    }
  ],
  assessment: {
    title: 'Data Structure Selection',
    titleEn: 'DSA Structure Choice Matrix',
    prompt: 'Fotokozani kusiyana kwa Stack vs Queue vs Hash Table vs BST vs Graph.',
    promptEn: 'Compare primary operations and use cases of Stack, Queue, Hash Table, BST, and Graph.',
    passingCriteria: ['LIFO vs FIFO', 'O(1) hash average', 'O(log n) ordered BST', 'General graph edges'],
    passingCriteriaEn: ['Accurate ordering, complexity, and domain fit for each structure']
  },
  furtherReading: ['Python Docs: collections.deque & CLRS Trees/Graphs'],
  references: [{ label: 'Python Docs: collections', url: 'https://docs.python.org/3/library/collections.html', type: 'Technical Reference (PSF)' }]
})

const PY_DSA_SEARCH_SORT = createLesson({
  slug: 'py-dsa-search-and-sorting',
  title: 'Python DSA 2: Linear/Binary Search & All 7 Sorts (Bubble, Selection, Insertion, Quick, Counting, Radix, Merge)',
  titleEn: 'Python DSA 2: Linear/Binary Search & All 7 Sorts (Bubble, Selection, Insertion, Quick, Counting, Radix, Merge)',
  level: 'Professional',
  duration: '38 min',
  sandboxType: 'python',
  introduction:
    '<p>Phunzirani algorithms zonse za <strong>Search</strong> ndi <strong>Sorting</strong> m’maphunziro a Computer Science mu Python:</p><ul><li><strong>Searching:</strong> <strong>Linear Search</strong> (<code>O(n)</code>) ndi <strong>Binary Search</strong> (<code>O(log n)</code>).</li><li><strong>Quadratic Sorts:</strong> <strong>Bubble Sort</strong>, <strong>Selection Sort</strong>, ndi <strong>Insertion Sort</strong>.</li><li><strong>Fast Divide &amp; Conquer &amp; Linear Sorts:</strong> <strong>Quick Sort</strong>, <strong>Merge Sort</strong> (<code>O(n log n)</code>), <strong>Counting Sort</strong>, ndi <strong>Radix Sort</strong> (<code>O(n + k)</code>).</li></ul>',
  introEn:
    '<p>Master every core DSA Search &amp; Sort algorithm in Python:</p><ul><li><strong>Search:</strong> <strong>Linear Search</strong> (<code>O(n)</code>) and <strong>Binary Search</strong> (<code>O(log n)</code>).</li><li><strong>Comparison Sorts:</strong> <strong>Bubble</strong>, <strong>Selection</strong>, <strong>Insertion</strong>, <strong>Merge Sort</strong>, and <strong>Quick Sort</strong>.</li><li><strong>Linear Non-Comparison Sorts:</strong> <strong>Counting Sort</strong> and <strong>Radix Sort</strong> (<code>O(n + k)</code>).</li></ul>',
  objectives: [
    'Kulemba Linear Search ndi Binary Search (<code>O(log n)</code>) mu Python.',
    'Kumvetsa Bubble, Selection, ndi Insertion Sort (<code>O(n^2)</code>) ndi nthawi yomwe Insertion Sort ili yofulumira (nearly-sorted!).',
    'Kulemba Quick Sort, Merge Sort (<code>O(n log n)</code>), Counting Sort, ndi Radix Sort (<code>O(nk)</code>).'
  ],
  objectivesEn: [
    'Implement Binary Search without off-by-one infinite loops.',
    'Compare <code>O(n²)</code> sorts (Bubble, Selection, Insertion) against <code>O(n log n)</code> Quick &amp; Merge Sort.',
    'Implement non-comparison linear-time Counting Sort and Radix Sort for bounded integers.'
  ],
  prerequisites: ['Python DSA 1 & Recursion'],
  explanationSections: [
    {
      heading: 'Search & Quadratic Sorts (Linear, Binary, Bubble, Selection, Insertion)',
      headingEn: 'Searching & Quadratic Comparison Sorts',
      body: '<ul><li><strong>Linear Search:</strong> <code>O(n)</code>, imagwira pa unsorted arrays.</li><li><strong>Binary Search:</strong> <code>O(log n)</code>, imafuna sorted array.</li><li><strong>Bubble &amp; Selection Sort:</strong> <code>O(n²)</code>; Selection Sort imachepetsa writes.</li><li><strong>Insertion Sort:</strong> <code>O(n²)</code> worst case koma <mark>O(n)</mark> pa ma arrays otsala pang’ono kukonzedwa — <em>Python Timsort</em> imagwiritsa ntchito Insertion Sort pa subarrays zazing’ono!</li></ul>',
      bodyEn:
        '<ul><li><strong>Linear vs Binary Search:</strong> Sequential <code>O(n)</code> scan vs halving sorted ranges in <code>O(log n)</code>.</li><li><strong>Bubble &amp; Selection Sort:</strong> Quadratic <code>O(n²)</code> passes (Selection Sort minimizes total swaps).</li><li><strong>Insertion Sort:</strong> Reaches <mark>O(n)</mark> on nearly sorted data and powers Python <code>Timsort</code> on small runs.</li></ul>'
    },
    {
      heading: 'Divide-and-Conquer & Non-Comparison Sorts (Merge, Quick, Counting, Radix)',
      headingEn: 'Merge Sort, Quick Sort, Counting Sort & Radix Sort',
      body: '<ul><li><strong>Merge Sort:</strong> <code>O(n log n)</code> nthawi zonse, stable, imagwiritsa ntchito <code>O(n)</code> extra memory.</li><li><strong>Quick Sort:</strong> <code>O(n log n)</code> average, in-place partition kuzungulira <code>pivot</code>.</li><li><strong>Counting Sort:</strong> <code>O(n + k)</code> popanda kuyerekeza (<code>&lt;</code> / <code>&gt;</code>) pogwiritsa ntchito frequency array.</li><li><strong>Radix Sort:</strong> Imasankha digit ndi digit kuyambira <em>ones &rarr; tens &rarr; hundreds</em> pogwiritsa ntchito stable Counting Sort (<code>O(d * (n + 10))</code>).</li></ul>',
      bodyEn:
        '<ul><li><strong>Merge Sort:</strong> Guaranteed <code>O(n log n)</code>, stable, <code>O(n)</code> auxiliary buffer.</li><li><strong>Quick Sort:</strong> Cache-friendly in-place pivot partitioning (<code>O(n log n)</code> average).</li><li><strong>Counting &amp; Radix Sort:</strong> Break the <code>n log n</code> comparison floor by tallying integer frequencies digit-by-digit in linear time.</li></ul>'
    }
  ],
  terminology: [
    { term: 'Stable Sort', english: 'Order-Preserving Sort', chichewa: 'Sort yomwe imasunga dongosolo loyambirira la zinthu zokhala ndi mtengo wofanana.' },
    { term: 'Divide & Conquer', english: 'Recursive Split & Combine', chichewa: 'Kugawa vuto lalikulu m’magawo ang’onoang’ono, kukonza, ndikuphatikizanso (Merge/Quick Sort).' }
  ],
  syntaxNotes: 'Binary Search: O(log n) | Insertion: O(n) nearly-sorted | Merge: O(n log n) stable | Counting/Radix: O(n+k)',
  syntaxNotesEn: 'Built-in `sorted()` / `.sort()` in CPython uses Timsort (Merge + Insertion hybrid).',
  codeExample: `# Merge Sort O(n log n) + Binary Search O(log n) + Quick Sort
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    return merged + left[i:] + right[j:]

def binary_search(arr, target):
    lo = 0
    hi = len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

nums = [42, 7, 19, 85, 3, 51]
sorted_nums = merge_sort(nums)
print("Merge Sorted:", sorted_nums)
print("Index of 51:", binary_search(sorted_nums, 51))`,
  lineByLine: [
    { line: 'mid = len(arr) // 2', meaning: 'Ikugawa list pakati ndi integer floor division.', meaningEn: 'Splits array cleanly into two halves for divide-and-conquer recursion.' },
    { line: 'mid = (lo + hi) // 2', meaning: 'Binary Search imayang’ana pakati kuti ichotse theka la array.', meaningEn: 'Checks midpoint to halve the remaining search interval each iteration.' }
  ],
  expectedOutput: `Merge Sorted: [3, 7, 19, 42, 51, 85]
Index of 51: 4`,
  practicalDemo: {
    scenarioTitle: 'Counting Sort O(n + k) & Radix Digit Pass Concept',
    scenarioTitleEn: 'Non-Comparison Counting Sort in Action',
    steps: ['Werengerani frequency ya nambala iliyonse kuchokera 0 mpaka max.', 'Mangani sorted list popanda `a < b` comparisons!'],
    stepsEn: ['Count occurrences of each bounded integer.', 'Reconstruct sorted output directly in O(n + k).'],
    code: `raw = [4, 2, 2, 8, 3, 3, 1]
max_v = max(raw)
counts = [0] * (max_v + 1)
for x in raw:
    counts[x] += 1
result = []
for val in range(len(counts)):
    for _ in range(counts[val]):
        result.append(val)
print("Counting Sorted:", result)`
  },
  commonMistakes: ['Kuyesa Binary Search pa unsorted list (imapereka -1 ngakhale chinthucho chilipo!).'],
  commonMistakesEn: ['Running Binary Search on an unsorted list (gives false negatives).'],
  troubleshooting: [
    {
      symptom: 'Infinite loop in Binary Search',
      symptomEn: 'Binary Search loops forever on 2 elements',
      cause: 'Munalemba `lo = mid` m’malo mwa `lo = mid + 1`.',
      causeEn: 'Failing to advance past `mid` traps a 2-element window indefinitely.',
      fix: 'Nthawi zonse sinthani `lo = mid + 1` ndi `hi = mid - 1`.',
      fixEn: 'Always move strictly past `mid`: `lo = mid + 1` and `hi = mid - 1`.'
    }
  ],
  exercises: [
    {
      prompt: 'Lembani `insertion_sort(arr)` ya `[9, 5, 1, 4]` mu Python.',
      promptEn: 'Implement `insertion_sort([9, 5, 1, 4])` cleanly.',
      solution: `a = [9, 5, 1, 4]\nfor i in range(1, len(a)):\n    key = a[i]\n    j = i - 1\n    while j >= 0 and a[j] > key:\n        a[j + 1] = a[j]\n        j -= 1\n    a[j + 1] = key\nprint(a)`
    }
  ],
  quiz: [
    {
      question: 'Sorting algorithm iti imathamanga O(n + k) popanda kuyerekeza elements ndi `<` kapena `>`?',
      questionEn: 'Which sorting algorithm sorts bounded integers in O(n + k) without element-to-element comparisons?',
      options: ['Quick Sort', 'Merge Sort', 'Counting Sort'],
      optionsEn: ['Quick Sort', 'Merge Sort', 'Counting Sort'],
      correctIndex: 2,
      explanation: 'Counting Sort (and Radix Sort using it) counts value frequencies directly without comparisons.',
      explanationEn: 'Counting Sort breaks the O(n log n) comparison limit by indexing integer frequencies directly.'
    }
  ],
  assessment: {
    title: 'Sort Algorithm Selector',
    titleEn: 'Algorithm Complexity Matrix',
    prompt: 'Sankhani sort yoyenera pa: 1) Small nearly-sorted array, 2) Guaranteed O(n log n) stable, 3) Zip codes (5 digits).',
    promptEn: 'Pick optimal sorts for: 1) nearly-sorted, 2) guaranteed stable O(n log n), 3) bounded 5-digit zip codes.',
    passingCriteria: ['Insertion Sort', 'Merge Sort', 'Radix/Counting Sort'],
    passingCriteriaEn: ['Insertion Sort -> Merge Sort -> Radix/Counting Sort']
  },
  furtherReading: ['Python Docs: Sorting HOW TO'],
  references: [{ label: 'Python Sorting HOWTO', url: 'https://docs.python.org/3/howto/sorting.html', type: 'Technical Reference (PSF)' }]
})

const PY_DATABASES = createLesson({
  slug: 'py-databases-sqlite-mysql-mongodb',
  title: 'Python Databases Complete Track: SQLite, MySQL & MongoDB (CRUD, Where, Order, Join, Drop)',
  titleEn: 'Python Databases Complete Track: SQLite, MySQL & MongoDB (CRUD, Where, Order, Join, Drop)',
  level: 'Professional',
  duration: '36 min',
  sandboxType: 'python',
  introduction:
    '<p>Python imalumikizana mosavuta ndi ma databases akulu atatu:</p><ul><li><strong>SQLite (<code>sqlite3</code>):</strong> Create Table, Insert, Select, Where, Order By, Update, Delete, Save to File, ndi Project workflows.</li><li><strong>MySQL (<code>mysql.connector</code>):</strong> Create DB/Table, Insert, Select, Where, Order By, Delete, Drop Table, Update, Limit, ndi Join.</li><li><strong>MongoDB (<code>pymongo</code>):</strong> Create DB/Collection, Insert, Find, Query, Sort, Delete, Drop Collection, Update, ndi Limit.</li></ul>',
  introEn:
    '<p>Complete Python database engineering across three major engines:</p><ul><li><strong>SQLite (<code>sqlite3</code>):</strong> Persistent local files, parameterized CRUD, and schema migrations.</li><li><strong>MySQL (<code>mysql.connector</code>):</strong> Full CRUD, <code>LIMIT</code>, <code>JOIN</code>, and <code>DROP TABLE IF EXISTS</code>.</li><li><strong>MongoDB (<code>pymongo</code>):</strong> Document collections with <code>insert_one</code>, <code>find</code>, <code>sort</code>, <code>update_one</code>, and <code>delete_many</code>.</li></ul>',
  objectives: [
    'Kuyendetsa <code>sqlite3</code> (<code>connect</code>, <code>cursor.execute</code>, <code>commit</code>, parameterized <code>?</code>) popanga CRUD apps.',
    'Kumvetsa <code>mysql.connector</code> (<code>%s</code> placeholders, <code>LIMIT</code>, <code>INNER JOIN</code>, <code>DROP TABLE IF EXISTS</code>).',
    'Kuyendetsa MongoDB documents ndi <code>pymongo</code> (<code>insert_one</code>, <code>find</code>, <code>sort</code>, <code>update_one</code>, <code>delete_one</code>).'
  ],
  objectivesEn: [
    'Execute safe parameterized SQLite queries (<code>?</code>) and MySQL queries (<code>%s</code>) with proper <code>.commit()</code> handling.',
    'Perform full CRUD, sorting, limiting, joins, and table cleanup across SQLite and MySQL.',
    'Model and query JSON-like MongoDB collections cleanly using <code>pymongo</code>.'
  ],
  prerequisites: ['Python Dictionaries, JSON & SQL Fundamentals'],
  explanationSections: [
    {
      heading: 'Python SQLite (`sqlite3`) & MySQL (`mysql.connector`) Complete Operations',
      headingEn: 'SQLite & MySQL Complete CRUD, Joins & Safety',
      body: '<ul><li><strong>SQLite Connection:</strong> Imabwera mkati mwa Python (<code>import sqlite3</code>): <code>conn = sqlite3.connect("shop.db")</code>, <code>cur = conn.cursor()</code>.</li><li><strong>Create &amp; Insert:</strong> <code>cur.execute("INSERT INTO users (name, city) VALUES (?, ?)", ("Chisomo", "Lilongwe"))</code>, kenako <code>conn.commit()</code> kuti isungidwe pa disk.</li><li><strong>MySQL &amp; Querying:</strong> <code>Select/Where/Order/Update/Delete</code> zonse zimagwiritsa ntchito <code>?</code> mu SQLite kapena <code>%s</code> mu <strong>MySQL</strong> (<code>mysql.connector</code>), kuphatikiza <code>LIMIT</code>, <code>INNER JOIN</code>, ndi <code>DROP TABLE IF EXISTS</code>.</li></ul>',
      bodyEn:
        '<ul><li><strong>SQLite (<code>sqlite3</code>):</strong> Open <code>sqlite3.connect("app.db")</code>, run parameterized DDL/DML with <code>?</code> placeholders, and call <code>conn.commit()</code> to persist writes.</li><li><strong>MySQL (<code>mysql.connector</code>):</strong> Mirrors DB-API 2.0 using <code>%s</code> placeholders alongside <code>CREATE DATABASE</code>, <code>LIMIT n</code>, <code>JOIN</code>, and <code>DROP TABLE IF EXISTS</code>.</li></ul>'
    },
    {
      heading: 'Python MongoDB (`pymongo`) Document Operations',
      headingEn: 'MongoDB Document Collections with pymongo',
      body: '<p>Mu <strong>MongoDB</strong>, deta imasungidwa ngati BSON/JSON documents m’malo mwa tables:</p><ul><li><strong>Connect:</strong> <code>client = pymongo.MongoClient("mongodb://localhost:27017/")</code>; <code>col = client["malawi_shop"]["orders"]</code>.</li><li><strong>Insert &amp; Find:</strong> <code>col.insert_one(...)</code> / <code>insert_many([...])</code> ndi <code>col.find({"city": "Blantyre"}, {"_id": 0})</code>.</li><li><strong>Sort, Update &amp; Delete:</strong> <code>col.find().sort("amount", -1).limit(5)</code>, <code>col.update_one({"id": 1}, {"$set": {"status": "PAID"}})</code>, <code>col.delete_one(...)</code>, ndi <code>col.drop()</code>.</li></ul>',
      bodyEn:
        '<p>In MongoDB (<code>pymongo</code>), Databases hold Collections of JSON/BSON documents (lazy-created on first insert):</p><ul><li><strong>Write:</strong> <code>insert_one</code> / <code>insert_many</code>, <code>update_one(filter, {"$set": ...})</code>, <code>delete_one</code> / <code>delete_many</code>, and <code>collection.drop()</code>.</li><li><strong>Query:</strong> <code>find(query, projection).sort("field", -1).limit(n)</code>.</li></ul>'
    }
  ],
  terminology: [
    { term: 'Parameterized Query', english: 'Bound SQL Placeholders (? / %s)', chichewa: 'Kulekanitsa SQL command ndi user data pofuna kuthetsa SQL Injection.' },
    { term: 'pymongo $set', english: 'MongoDB Update Operator', chichewa: 'Lamulo la MongoDB losintha field imodzi mu document popanda kufufuta fields zina.' }
  ],
  syntaxNotes: 'SQLite: cur.execute("SELECT * FROM t WHERE city=?", (c,)) | MongoDB: col.find({"city": c}).sort("amt", -1).limit(3)',
  syntaxNotesEn: 'NEVER format user input into SQL with f-strings (`f"...{user}"`); always pass parameters as tuples!',
  codeExample: `# In-memory simulation of Python SQLite + MongoDB Collection Queries
sqlite_rows = [
    {"id": 1, "name": "Chifundo", "city": "Lilongwe", "mwk": 65000},
    {"id": 2, "name": "Kondwani", "city": "Mzuzu", "mwk": 28000},
    {"id": 3, "name": "Thandiwe", "city": "Lilongwe", "mwk": 92000}
]

# SELECT * FROM orders WHERE city = ? ORDER BY mwk DESC LIMIT 2
lilongwe_top = sorted(
    [r for r in sqlite_rows if r["city"] == "Lilongwe"],
    key=lambda x: x["mwk"]
)
print("SQLite/MySQL Query Result (Asc):", lilongwe_top)

# MongoDB update_one({"id": 2}, {"$set": {"mwk": 45000}})
for doc in sqlite_rows:
    if doc["id"] == 2:
        doc["mwk"] = 45000
print("After Mongo $set Update:", [d for d in sqlite_rows if d["id"] == 2])`,
  lineByLine: [
    { line: 'if r["city"] == "Lilongwe"', meaning: 'Ikufanizira `WHERE city = ?` (SQL) ndi `col.find({"city": "Lilongwe"})` (MongoDB).', meaningEn: 'Mirrors SQL `WHERE` filtering and MongoDB `find()` queries.' }
  ],
  expectedOutput: `SQLite/MySQL Query Result (Asc): [{'id': 1, ...}, {'id': 3, ...}]
After Mongo $set Update: [{'id': 2, 'name': 'Kondwani', 'city': 'Mzuzu', 'mwk': 45000}]`,
  practicalDemo: {
    scenarioTitle: 'Parameterized Query Audit (SQL Injection Prevention)',
    scenarioTitleEn: 'Why Tuple Parameters Stop SQL Injection',
    steps: ['Yang’anani kusiyana kwa unsafe f-string vs safe parameterized tuple.'],
    stepsEn: ['Compare vulnerable string interpolation against parameterized tuples.'],
    code: `malicious = "' OR '1'='1"
safe_sql = "SELECT * FROM users WHERE name = ?"
params = (malicious,)
print("Executed safely as bound data tuple:", safe_sql, params)`
  },
  commonMistakes: ['Kugwiritsa ntchito `f"SELECT * FROM users WHERE name = \'{x}\'"` (SQL Injection vulnerability!).', 'Kuyiwala `conn.commit()` pambuyo pa `INSERT`/`UPDATE`/`DELETE` mu SQLite/MySQL (kusintha kumazimiririka!).'],
  commonMistakesEn: ['Interpolating variables directly into SQL strings via f-strings.', 'Forgetting `conn.commit()` after writes in SQLite/MySQL (changes roll back on close!).'],
  troubleshooting: [
    {
      symptom: 'Inserted rows disappear after script finishes in SQLite',
      symptomEn: 'INSERT succeeds in script but rows missing later',
      cause: 'Simunaitane `conn.commit()` kapena munatsegula `sqlite3.connect(":memory:")`.',
      causeEn: 'Either `conn.commit()` was omitted or an in-memory database was used instead of a file path.',
      fix: 'Gwiritsani ntchito `with conn:` context manager kapena `conn.commit()` ndikuwonetsa file path monga `"data.db"`.',
      fixEn: 'Use a persistent file path `"app.db"` and call `conn.commit()` (or `with conn:`).'
    }
  ],
  exercises: [
    {
      prompt: 'Chotsani record ya `id == 2` kuchokera mu `sqlite_rows` ngati `DELETE FROM ... WHERE id = 2`.',
      promptEn: 'Filter out `id == 2` from `sqlite_rows` to simulate `delete_one({"id": 2})`.',
      solution: `remaining = [r for r in sqlite_rows if r["id"] != 2]\nprint(remaining)`
    }
  ],
  quiz: [
    {
      question: 'Nchifukwa chiyani tiyenera kupereka parameters monga `(city,)` mu `cursor.execute("... WHERE city = ?", (city,))`?',
      questionEn: 'Why must values be passed as separate placeholder parameters (`?` / `%s`) to `cursor.execute()`?',
      options: ['Imafupikitsa string', 'Imateteza ku SQL Injection poonetsetsa kuti input ikuwonedwa ngati data, osati SQL code', 'Imafuna MongoDB'],
      optionsEn: ['Shorter syntax', 'Prevents SQL Injection by separating SQL structure from bound literal data', 'Required for JSON'],
      correctIndex: 1,
      explanation: 'Database drivers bind parameters safely without letting characters like quotes alter query structure.',
      explanationEn: 'Bound placeholders neutralize SQL injection payloads completely.'
    }
  ],
  assessment: {
    title: 'Multi-Database Design',
    titleEn: 'SQLite vs MySQL vs MongoDB Comparison',
    prompt: 'Fotokozani nthawi yomwe mungasankhe SQLite vs MySQL vs MongoDB mu polojekiti.',
    promptEn: 'Explain when to deploy SQLite vs MySQL vs MongoDB in production.',
    passingCriteria: ['Embedded single-node vs networked RDBMS vs flexible BSON documents'],
    passingCriteriaEn: ['Covers architectural fit and persistence models accurately']
  },
  furtherReading: ['Python Docs: sqlite3 & PyMongo Tutorials'],
  references: [{ label: 'Python Docs: sqlite3', url: 'https://docs.python.org/3/library/sqlite3.html', type: 'Technical Reference (PSF)' }]
})

const PY_HOWTOS = createLesson({
  slug: 'py-howtos-and-coding-challenges',
  title: 'Python How-Tos & Mastery Challenges: Remove Duplicates, Reverse Strings, Sum & Classic Problems',
  titleEn: 'Python How-Tos & Mastery Challenges: Remove Duplicates, Reverse Strings, Sum & Classic Problems',
  level: 'Intermediate',
  duration: '24 min',
  sandboxType: 'python',
  introduction:
    'Kuyankha mafunso ofala kwambiri a tsiku ndi tsiku mu Python m’njira yoyera (Pythonic): kuchotsa ma duplicates mu list pamene mukusunga dongosolo (`list(dict.fromkeys(items))`), kutembenuza mawu (`s[::-1]`), kuwonjezera manambala, ndi kuthana ndi coding interview problems mwachangu.',
  introEn:
    'Solve classic everyday Python tasks idiomatically: removing list duplicates while preserving original order (`dict.fromkeys()`), reversing strings cleanly (`[::-1]`), summing & validating numeric inputs, checking palindromes/anagrams, and frequency counting.',
  objectives: [
    'Kuchotsa zinthu zobwerezedwa m’list popanda kusokoneza dongosolo (`dict.fromkeys`).',
    'Kutembenuza mawu ndi lists ndi slice `[::-1]`.',
    'Kuwerengera sums, averages, ndi anagrams/palindromes cleanly.'
  ],
  objectivesEn: [
    'Deduplicate lists while preserving original order in O(n) time.',
    'Reverse strings cleanly via slicing and check palindromes/anagrams.',
    'Sum arbitrary numeric collections and validate user numeric strings.'
  ],
  prerequisites: ['Python Strings, Lists & Dictionaries'],
  explanationSections: [
    {
      heading: 'Pythonic Idioms for Classic Problems',
      headingEn: 'Clean Pythonic Patterns',
      body: '1) **Remove List Duplicates**: `set(items)` imasokoneza dongosolo; gwiritsani ntchito `list(dict.fromkeys(items))` yomwe imachotsa zobwerezedwa ndikusunga order mu O(n)! 2) **Reverse a String**: `text[::-1]`. 3) **Add Two Numbers**: sinthani strings kukhala `float()` kapena `int()` musanawonjezere (`int("5") + int("7") == 12`).',
      bodyEn:
        '1) Preserve order while deduplicating: `list(dict.fromkeys(items))` beats unordered `list(set(items))`. 2) Reverse any string in one O(n) slice: `s[::-1]`. 3) Add parsed numeric user inputs safely with `int()`/`float()` inside `try/except ValueError`.'
    }
  ],
  terminology: [
    { term: 'Pythonic', english: 'Idiomatic Python Style', chichewa: 'Kulemba code ya Python moyera, mwachidule, ndi mwachangu pogwiritsa ntchito zida zake zenizeni.' }
  ],
  syntaxNotes: 'list(dict.fromkeys(items)) | s[::-1] | sum([a, b])',
  syntaxNotesEn: 'Dictionaries preserve insertion order in Python 3.7+, making `dict.fromkeys()` ideal for deduplication.',
  codeExample: `# 1. Remove list duplicates preserving order (dict.fromkeys pattern)
cities = ["Lilongwe", "Blantyre", "Lilongwe", "Mzuzu", "Blantyre", "Zomba"]
seen = {}
unique_ordered = []
for c in cities:
    if c not in seen:
        seen[c] = True
        unique_ordered.append(c)
print("Unique Ordered:", unique_ordered)

# 2. Reverse a String & Palindrome Check
word = "Malawi"
print("Reversed:", word[::-1])
pal = "radar"
print(f"Is '{pal}' palindrome?", pal == pal[::-1])

# 3. Add Two Numbers cleanly
a, b = int("25000"), int("17500")
print("Sum MWK:", a + b)`,
  lineByLine: [
    { line: 'word[::-1]', meaning: 'Slice yosinthira chilembo chilichonse kuchokera kumapeto.', meaningEn: 'Steps backward from end to start in O(n).' }
  ],
  expectedOutput: `Unique Ordered: ['Lilongwe', 'Blantyre', 'Mzuzu', 'Zomba']
Reversed: iwalaM
Is 'radar' palindrome? True
Sum MWK: 42500`,
  practicalDemo: {
    scenarioTitle: 'Two-Sum Target Lookup (O(n) Hash Map)',
    scenarioTitleEn: 'O(n) Hash Map Two-Sum Pattern',
    steps: ['Pezani manambala awiri omwe akupanga `target = 9000` mu pass imodzi.'],
    stepsEn: ['Find two amounts summing to `target` in one O(n) pass using a lookup dictionary.'],
    code: `prices = [2000, 4000, 5000, 7500]
target = 9000
seen = {}
for idx, p in enumerate(prices):
    need = target - p
    if need in seen:
        print(f"Pair found: {need} + {p} = {target}")
    seen[p] = idx`
  },
  commonMistakes: ['Kugwiritsa ntchito `list(set(items))` pomwe dongosolo loyambirira (order) likufunika.'],
  commonMistakesEn: ['Calling `list(set(items))` and accidentally scrambling list order.'],
  troubleshooting: [
    {
      symptom: 'Adding "10" + "20" prints "1020" instead of 30',
      symptomEn: 'String concatenation instead of addition',
      cause: 'User inputs amabwera ngati strings.',
      causeEn: 'Text inputs stay `str` until explicitly cast with `int()` or `float()`.',
      fix: 'Sinthani ndi `int(a) + int(b)`.',
      fixEn: 'Convert via `int()` or `float()` inside `try/except ValueError`.'
    }
  ],
  exercises: [
    {
      prompt: 'Tembenuzani chiganizo `"Python ku Malawi"` ndi `[::-1]`.',
      promptEn: 'Reverse `"Python ku Malawi"` using slice notation.',
      solution: `print("Python ku Malawi"[::-1])`
    }
  ],
  quiz: [
    {
      question: 'Kodi `int("5") + int("7")` imatulutsa chiyani?',
      questionEn: 'What does `int("5") + int("7")` return?',
      options: ['"57"', '12', 'Error'],
      optionsEn: ['"57"', '12', 'Error'],
      correctIndex: 1,
      explanation: '`int()` converts both numeric strings into integers before addition.',
      explanationEn: 'Casting both operands yields integer sum `12`.'
    }
  ],
  assessment: {
    title: 'Daily Python Idioms Check',
    titleEn: 'Python How-To Mastery',
    prompt: 'Fotokozani chifukwa chomwe `list(dict.fromkeys(x))` ili bwino kuposa `list(set(x))`.',
    promptEn: 'Explain why `dict.fromkeys` outperforms `set` when order matters.',
    passingCriteria: ['Preserves insertion order while deduplicating in O(n)'],
    passingCriteriaEn: ['O(n) order preservation explained cleanly']
  },
  furtherReading: ['Python Docs: Built-in Types & Algorithms'],
  references: [{ label: 'Python 3 Docs', url: 'https://docs.python.org/3/', type: 'Technical Reference (PSF)' }]
})

export const PYTHON_MASTERY_PATCH = {
  en: {
    title: 'Python 3 Complete Track (Core, OOP, Data, GUI, ML, DSA & DB)',
    chichewaTitle: 'Python 3 Complete Mastery: Core to OOP, Turtle, Tkinter, Matplotlib, ML, DSA & Databases',
    tagline: 'From zero syntax and collections to OOP, File I/O, NumPy/Pandas/Django, Turtle/Tkinter/Matplotlib, Machine Learning, DSA & SQLite/MySQL/MongoDB.',
    description:
      'Complete 12-module Python curriculum modeled on official Python 3 documentation & full W3Schools tracks: Core Syntax, Strings & RegEx, Lists/Tuples/Sets/Dicts/JSON, Match/Loops/Functions/Modules/venv/Try-Except, Deep OOP, File Handling & Built-In Reference, NumPy/Pandas/SciPy/Django/Playwright, Turtle Graphics, Tkinter GUI, Matplotlib, Machine Learning, Data Structures & Sorting Algorithms, and SQLite/MySQL/MongoDB.',
    objectives: [
      'Master Python 3 syntax, collections, string/RegEx formatting, match/case, modules, pip/venv, and error handling.',
      'Architect Object-Oriented Python with __init__, inheritance, polymorphism, encapsulation, magic methods, and inner classes.',
      'Build scientific pipelines & apps with NumPy, Pandas, SciPy, Django, Playwright, Turtle, Tkinter, and Matplotlib.',
      'Implement Machine Learning, complete DSA (Trees, AVL, Graphs, All 7 Sorts), and SQLite/MySQL/MongoDB persistence.'
    ],
    prerequisites: ['Basic Computer Literacy'],
    capstoneTitle: 'End-to-End Python Analytics, GUI & Database Suite',
    capstoneScenario: 'Build a clean OOP inventory tracker backed by SQLite, statistical analysis, and automated validation.',
    capstoneRequirements: ['OOP models + JSON export', 'Statistical summary + regression check', 'Parameterized database persistence']
  },
  expertPillars: [
    {
      pillarNy: '1. Python Core, OOP, File Handling & Complete References',
      pillarEn: '1. Python Core, OOP, File Handling & Complete References',
      topicsNy: [
        'Syntax, Types, Casting, Strings/f-Strings/RegEx, Lists/Tuples/Sets/Dicts/JSON, `match/case`',
        'Functions, Iterators, `datetime`/`math`/`cmath`/`random`/`statistics`, `pip`, `venv`, `try...except`',
        'OOP (`__init__`, `self`, Inheritance, Polymorphism, Encapsulation, Dunder Methods, Inner Classes) & File I/O'
      ],
      topicsEn: [
        'Complete Basics: Syntax, Numbers, Casting, Strings, RegEx, Lists, Tuples, Sets, Dicts, JSON & match/case',
        'Functions, Iterators, Generators, Standard Modules, pip/VirtualEnv & Exception Safety',
        'Full OOP (`__init__`, Magic Methods, Inheritance, Polymorphism, Encapsulation, Inner Classes) & File Handling'
      ]
    },
    {
      pillarNy: '2. Ecosystem, GUI, Matplotlib, Machine Learning, DSA & Databases',
      pillarEn: '2. Ecosystem, GUI, Matplotlib, Machine Learning, DSA & Databases',
      topicsNy: [
        'NumPy, Pandas, SciPy, Django MTV, Playwright, Turtle Graphics, Tkinter Desktop GUI & Matplotlib Charts',
        'Machine Learning (Stats, Regressions, Scaling, Train/Test, Trees, Confusion Matrix, KNN, K-Means, Bagging, AUC-ROC)',
        'Python DSA (Stacks, Queues, Linked Lists, Hash Tables, BST, AVL, Graphs, 7 Sorts) + SQLite, MySQL & MongoDB'
      ],
      topicsEn: [
        'Libraries: NumPy, Pandas, SciPy, Django, Playwright, Turtle Animation, Tkinter To-Do App & Matplotlib',
        'Machine Learning: Statistics, Regression, Scaling, Classification, Clustering, Cross-Val, GridSearch & AUC-ROC',
        'Complete DSA (BST, AVL Trees, Graphs, 7 Sorting Algorithms) + SQLite, MySQL & MongoDB Integration'
      ]
    }
  ],
  extraModules: [
    {
      id: 'py-mod-basics',
      tier: 'Beginner',
      title: 'Gawo 1: Maziko a Python — Syntax, Output, Variables, Numbers, Strings & RegEx',
      titleEn: 'Module 1: Python Basics — Syntax, Output, Variables, Numbers, Casting, Strings & RegEx',
      summary: 'Kuyambira kuchokera pa zero: Syntax, Comments, Variables, Data Types, Numbers, Casting, Booleans, None, User Input, Operators, Slicing, String Methods ndi RegEx.',
      summaryEn: 'Intro, Get Started, Syntax, Output, Comments, Variables, Data Types, Numbers, Casting, Booleans, None, User Input, Operators, String Slicing/Methods & RegEx.',
      lessons: ['basics-and-variables', PY_STRINGS_REGEX]
    },
    {
      id: 'py-mod-collections',
      tier: 'Beginner',
      title: 'Gawo 2: Magulu a Deta — Lists, Tuples, Sets, Arrays, Dictionaries & JSON',
      titleEn: 'Module 2: Python Collections — Lists, Tuples, Sets, Arrays, Dictionaries & JSON',
      summary: 'Kusankha ndi kugwiritsa ntchito Lists, Tuples, Sets, Arrays, Dictionaries, nested data, methods reference, ndi JSON.',
      summaryEn: 'Complete mastery of Lists, Tuples, Sets, Python Arrays, Dictionaries, nested collections, full methods references, and JSON serialization.',
      lessons: [PY_LISTS_TUPLES_SETS, PY_DICTS_JSON]
    },
    {
      id: 'py-mod-flow-stdlib',
      tier: 'Intermediate',
      title: 'Gawo 3: Control Flow, Match, Loops, Functions, Iterators, Stdlib, PIP & Venv',
      titleEn: 'Module 3: Control Flow, Match, Loops, Functions, Iterators, Stdlib, PIP, Venv & Try/Except',
      summary: 'If...Else, Match/Case, While/For Loops, Range, Functions, Iterators, Modules, Dates, Math/cMath, Random, Statistics, PIP, VirtualEnv & Try...Except.',
      summaryEn: 'If...Else, Match, Loops, Functions, Iterators, Built-in Modules (datetime, math, cmath, random, statistics), PIP, VirtualEnv & Try/Except.',
      lessons: ['lists-and-loops', 'functions-and-modules', PY_MATCH_STDLIB]
    },
    {
      id: 'py-mod-oop',
      tier: 'Intermediate',
      title: 'Gawo 4: Object-Oriented Python — Classes, __init__, Magic Methods, Inheritance & Encapsulation',
      titleEn: 'Module 4: Python OOP — Classes, __init__, self, Magic Methods, Inheritance, Polymorphism & Encapsulation',
      summary: 'OOP yonse: Classes/Objects, __init__, self, Class Properties & Methods, Magic Methods, Inheritance, Polymorphism, Encapsulation & Inner Classes.',
      summaryEn: 'Complete Python OOP: Classes/Objects, __init__, self, Class vs Instance Properties/Methods, Magic Methods, Inheritance, Polymorphism, Encapsulation & Inner Classes.',
      lessons: ['object-oriented-programming', PY_OOP_DEEP]
    },
    {
      id: 'py-mod-files-ref',
      tier: 'Intermediate',
      title: 'Gawo 5: File Handling (Read/Write/Create/Delete) & Complete Python Reference',
      titleEn: 'Module 5: File Handling (Read, Write, Create, Delete) & Complete Python Reference',
      summary: 'Kutsegula, kuwerenga, kulemba, kufufuta mafailo ndi `with`, komanso Built-in Functions, File Methods, Keywords, Exceptions & Glossary.',
      summaryEn: 'File modes (r/a/w/x), context managers (`with`), safe deletion, plus complete Built-in Functions, Keywords, File Methods & Exceptions references.',
      lessons: [PY_FILE_AND_REF, PY_TYPING_DATACLASSES_TESTING]
    },
    {
      id: 'py-mod-functional-ecosystem',
      tier: 'Advanced',
      title: 'Gawo 6: Generators, Decorators, Context Managers, NumPy, Pandas, SciPy, Django & Playwright',
      titleEn: 'Module 6: Generators, Decorators, NumPy, Pandas, SciPy, Requests, Django & Playwright',
      summary: 'Streaming O(1) generators, decorators, `with` context managers, NumPy, Pandas, SciPy, HTTP Requests, Django & Playwright.',
      summaryEn: 'Functional pipelines, decorators & context managers, NumPy ndarrays, Pandas DataFrames, SciPy, Django MTV & Playwright.',
      lessons: ['python-generators-and-functional-patterns', PY_DECORATORS_CONTEXT_MANAGERS, PY_NUMPY_PANDAS_SCIPY, PY_DJANGO_PLAYWRIGHT]
    },
    {
      id: 'py-mod-gui-viz',
      tier: 'Advanced',
      title: 'Gawo 7: Python Turtle Graphics, Tkinter Desktop GUI & Matplotlib Visualization',
      titleEn: 'Module 7: Python Turtle Graphics, Tkinter Desktop GUI & Matplotlib Charts',
      summary: 'Kujambula ndi Turtle, kumanga Desktop GUI ndi Tkinter (To-Do App, Canvas, ttk, Menus, Timers), ndi kupanga ma charts ndi Matplotlib.',
      summaryEn: 'Complete Python Turtle (Move, Pen, Colors, Events, Animation), Tkinter Desktop GUI (+ To-Do Project), and Matplotlib (Plot, Scatter, Bar, Hist, Pie, Subplot).',
      lessons: [PY_TURTLE, PY_TKINTER, PY_MATPLOTLIB]
    },
    {
      id: 'py-mod-ml',
      tier: 'Professional',
      title: 'Gawo 8: Machine Learning mu Python — Statistics, Regressions, Classification, Clustering & Evaluation',
      titleEn: 'Module 8: Machine Learning — Statistics, Regression, Decision Trees, K-Means, Bagging & AUC-ROC',
      summary: 'Statistics, Distributions, Linear/Polynomial/Multiple Regression, Scaling, Train/Test, Decision Trees, Confusion Matrix, Logistic, Grid Search, K-Means, Bagging, Cross-Val, AUC-ROC & KNN.',
      summaryEn: 'End-to-end ML track: Mean/Median/Mode, StdDev, Distributions, Linear/Poly/Multiple Regression, Scaling, Train/Test, Trees, Confusion Matrix, Clustering, Logistic, Grid Search, Bagging, CV, AUC-ROC & KNN.',
      lessons: [PY_ML_STATS_REGRESSION, PY_ML_CLASSIFICATION_EVAL]
    },
    {
      id: 'py-mod-dsa',
      tier: 'Professional',
      title: 'Gawo 9: Python DSA — Data Structures, Trees/AVL/Graphs, Search & 7 Sorting Algorithms',
      titleEn: 'Module 9: Python DSA — Linear Structures, Hash Tables, BST, AVL Trees, Graphs & All 7 Sorts',
      summary: 'Lists, Stacks, Queues, Linked Lists, Hash Tables, Trees, Binary Trees, BST, AVL Trees, Graphs, Linear/Binary Search, Bubble, Selection, Insertion, Quick, Counting, Radix & Merge Sort.',
      summaryEn: 'Full Python DSA: Lists/Arrays, Stacks, Queues, Linked Lists, Hash Tables, Trees, BST, AVL Trees, Graphs (BFS/DFS), Linear/Binary Search & all 7 Sorting Algorithms.',
      lessons: [PY_DSA_STRUCTURES, PY_DSA_SEARCH_SORT]
    },
    {
      id: 'py-mod-db-howtos',
      tier: 'Professional',
      title: 'Gawo 10: Python Databases (SQLite, MySQL, MongoDB) & How-To Mastery Challenges',
      titleEn: 'Module 10: Python SQLite, MySQL, MongoDB & Classic Python How-Tos',
      summary: 'SQLite, MySQL, ndi MongoDB CRUD/Query/Sort/Join/Drop mu Python komanso Remove List Duplicates, Reverse String & Coding Challenges.',
      summaryEn: 'Complete Python SQLite, MySQL (`mysql.connector`), and MongoDB (`pymongo`) workflows plus Pythonic How-Tos (Remove Duplicates, Reverse String, Two-Sum).',
      lessons: [PY_DATABASES, PY_HOWTOS]
    }
  ]
}
