import { stripFormatting } from '../../utils/formatText.js'

/**
 * Generates a gentle, complete-beginner ("explain like I am brand new") mental model,
 * everyday analogy, 3 plain step-by-step actions, and structured data for an interactive
 * <ConceptDiagram /> figure for every lesson across all 54 Academy courses.
 */

function cleanText(val = '') {
  return stripFormatting(String(val || '')).trim()
}

function detectDiagramType(lesson, course) {
  const slug = (lesson.slug || '').toLowerCase()
  const title = `${lesson.titleEn || ''} ${lesson.title || ''}`.toLowerCase()
  const modId = (lesson.moduleId || '').toLowerCase()
  const blob = `${slug} ${title} ${modId}`
  const cat = course?.category || 'programming'

  if (/^intro-what-is|^what-is-/.test(slug) || /\bwhat is\b|\bkodi .* ndi chiyani\b/.test(title)) {
    return 'what-is-intro'
  }
  if (/(box-model|flexbox|css-grid|layout|html|dom|jsx|semantic|responsive|media-quer|container-quer|bootstrap)/.test(blob) && cat === 'web-development') {
    return 'web-dom-box'
  }
  if (cat === 'databases' || /(sql|select|where|join|table|normalis|1nf|2nf|3nf|bcnf|index|mvcc|transaction|acid|crud|schema)/.test(blob)) {
    return 'database-sql'
  }
  if (/(variable|let|const|data-type|datatype|primitive|casting|number|boolean|truthiness|coercion|types-and-interfaces)/.test(blob)) {
    return 'variables'
  }
  if (/(string|fstring|f-string|slicing|regex|template-literal|text-formatting)/.test(blob)) {
    return 'strings'
  }
  if (/(loop|while|for-of|range-enumerate|iterator|generator|comprehension|iteration)/.test(blob)) {
    return 'loops'
  }
  if (/(if-else|if\/else|control-flow|condition|match-case|switch|operator|comparison|logical|narrowing)/.test(blob)) {
    return 'control-flow'
  }
  if (/(function|arrow|lambda|closure|scope|args|kwargs|return|callback|hook|middleware|formula|xlookup|vlookup|sumif)/.test(blob)) {
    return 'functions'
  }
  if (/(list|tuple|set|dict|array|collection|json|map-set|weakmap|destructuring|spread|hash-table|stack|queue|linked-list)/.test(blob)) {
    return 'collections'
  }
  if (/(oop|class|object|inheritance|encapsulation|polymorphism|dataclass|prototype|constructor)/.test(blob)) {
    return 'oop'
  }
  if (cat === 'web-development') {
    return 'web-dom-box'
  }
  return 'step-pipeline'
}

export function buildBeginnerGuideAndDiagram(lesson, course, language = 'ny') {
  const isEn = language === 'en'
  const courseName = isEn ? (course?.en?.title || course?.title || 'this subject') : (course?.title || 'phunziroli')
  const lessonTitle = cleanText(isEn ? (lesson.titleEn || lesson.title) : (lesson.title || lesson.titleEn))
  const firstTerm = lesson.terminology?.[0]
  const keyTerm = cleanText(firstTerm?.term || lessonTitle)
  const termHint = cleanText(isEn ? (firstTerm?.english || '') : (firstTerm?.chichewa || ''))
  const diagramType = detectDiagramType(lesson, course)

  const courseSlug = course?.slug || 'python'

  if (diagramType === 'what-is-intro') {
    return {
      whatIsIt: isEn
        ? `Think of ${courseName} as a friendly toolbox built for one clear job: helping people tell computers what to do in an organized way. You do not need to memorize anything today—we start by seeing what ${courseName} creates in everyday life.`
        : `Taganizirani **${courseName}** ngati bokosi la zida zothandizira kompyuta kumvetsa ndi kuchita ntchito yanu mosavuta. Simufunikira kuloweza malamulo ovuta tsiku loyamba—choyamba tiwona zomwe imathandiza anthu kupanga tsiku ndi tsiku.`,
      realLifeAnalogy: isEn
        ? `Just like learning to cook starts by tasting a finished dish and seeing the kitchen tools before memorizing recipes, learning ${courseName} starts by seeing what it builds and running one tiny command.`
        : `Monga kuphunzira kuphika kumayamba ndi kudziwa zida za m’khitchini ndi kuwona chakudya chophikidwa kale, kuphunzira **${courseName}** kumayamba ndi kuwona zotsatira zake zenizeni ndi kuyesa mzere umodzi wochepa.`,
      howItWorksSteps: isEn
        ? [
            `Step 1 — You write or pick a clear instruction in ${courseName}.`,
            `Step 2 — The computer (or browser/app) reads your instruction line by line.`,
            `Step 3 — You immediately see the result on screen and refine it step by step.`
          ]
        : [
            `Sitepe 1 — Mumalemba kapena kusankha malangizo osavuta mu ${courseName}.`,
            `Sitepe 2 — Kompyuta kapena pulogalamu imawerenga malangizowo mzere umodzi pambuyo pa mzake.`,
            `Sitepe 3 — Zotsatira zimaonekera pa screen nthawi yomweyo kuti muwone ngati zayenda bwino.`
          ],
      diagramType: 'what-is-intro',
      diagramTitle: isEn ? `How ${courseName} Works From Idea to Result` : `Momwe ${courseName} Imasinthira Maganizo Kukhala Zotsatira`,
      diagramData: {
        courseName,
        courseSlug,
        category: course?.category || 'programming',
        expectedOutput: cleanText(lesson.expectedOutput || 'Hello World!')
      }
    }
  }

  if (diagramType === 'variables') {
    return {
      whatIsIt: isEn
        ? `A variable is simply a named storage box in the computer’s memory. Instead of remembering numbers like "memory slot #84920", you give the box a friendly label like \`name\` or \`price\` and put a value inside.`
        : `Variable ndi bokosi losungira deta mkati mwa memory ya kompyuta lomwe mumalipatsa dzina lomveka. M’malo moloweza malo a nambala yovuta m’kompyuta, mumangopatsa bokosi dzina monga \`dzina\` kapena \`mtengo\` ndikuyikamo chinthu.`,
      realLifeAnalogy: isEn
        ? `Imagine three kitchen jars labeled "Sugar", "Flour", and "Salt". The label tells you what the jar is for, and you can check or refill what is inside whenever you cook.`
        : `Taganizirani mabotolo atatu m’khitchini olembedwa "Shuga", "Ufa", ndi "Mchere". Dzinalo limakuthandizani kudziwa zomwe zili mkati popanda kutsegula botolo lililonse.`,
      howItWorksSteps: isEn
        ? [
            `Pick a clear box label (for example, \`student_name\` or \`score\`).`,
            `Store a value inside it using \`=\` (text in quotes like \`"Tadala"\`, numbers plain like \`2500\`).`,
            `Use that label later to read, print, or update what is stored inside.`
          ]
        : [
            `Sankhani dzina lomveka la bokosi (monga \`dzina\` kapena \`mphambu\`).`,
            `Ikani chinthu mkati pogwiritsa ntchito \`=\` (mawu mkati mwa quotes \`"Tadala"\`, manambala opanda quotes \`2500\`).`,
            `Gwiritsani ntchito dzinalo pakuwerengera, kuwonetsa pa screen, kapena kusintha zomwe zili mkati.`
          ],
      diagramType: 'variables',
      diagramTitle: isEn ? 'Interactive Memory Boxes (Click a Box to Inspect Its Type & Value)' : 'Mabokosi a Memory (Dinani Bokosi Kuti Muwone Mtundu ndi Deta Yake)',
      diagramData: { courseSlug }
    }
  }

  if (diagramType === 'strings') {
    return {
      whatIsIt: isEn
        ? `A String is simply any piece of text—letters, words, spaces, or phone numbers—wrapped inside quotation marks like \`"Lilongwe"\`. Behind the scenes, the computer numbers every single letter starting from 0!`
        : `String ndi mawu alionse—zilembo, maina, mipata, kapena manambala a foni—omwe amaikidwa mkati mwa zizindikiro za quotes monga \`"Lilongwe"\`. Mkati mwa kompyuta, chilembo chilichonse chimapatsidwa nambala yake (index) kuyambira pa 0.`,
      realLifeAnalogy: isEn
        ? `Think of a string like beads threaded onto a bracelet in order. Bead #0 is the first letter, Bead #1 is the second letter, and slicing simply lifts a short section of beads without breaking the bracelet.`
        : `Taganizirani string ngati mikanda yolukidwa pamzere. Mkanda wa 0 ndi chilembo choyamba, mkanda wa 1 ndi chachiwiri, ndipo slicing imakuthandizani kutenga gawo laling’ono la mawuwo mosavuta.`,
      howItWorksSteps: isEn
        ? [
            `Wrap any text inside single \`'...'\` or double \`"..."\` quotation marks.`,
            `Count letter positions starting at \`0\` from the left (or \`-1\` from the end).`,
            `Extract clean pieces or format dynamic messages using string methods.`
          ]
        : [
            `Ikani mawu mkati mwa quotes imodzi \`'...'\` kapena ziwiri \`"..."\`.`,
            `Werengani malo a chilembo chilichonse kuyambira pa \`0\` kuchokera kumanzere.`,
            `Chekani gawo kapena yeretsani mawuwo pogwiritsa ntchito methods monga \`.strip()\` ndi \`.upper()\`.`
          ],
      diagramType: 'strings',
      diagramTitle: isEn ? 'Interactive Text Index & Slice Explorer' : 'Chithunzi Chowonetsa Malo a Zilembo ndi Slicing',
      diagramData: { word: 'LILONGWE' }
    }
  }

  if (diagramType === 'control-flow') {
    return {
      whatIsIt: isEn
        ? `Conditionals (\`if / else\`) let your program ask a Yes/No question and choose different actions depending on the answer—just like traffic lights deciding when cars stop or go.`
        : `Zisankho (\`if / else\`) zimathandiza pulogalamu yanu kufunsa funso la Inde kapena Ayi (True kapena False) nkusankha njira yoyenera yotsatira malinga ndi yankho.`,
      realLifeAnalogy: isEn
        ? `Think of walking out the door: "IF it is raining, carry an umbrella; ELSE wear sunglasses." Computers follow that exact same branching rule every time.`
        : `Monga mukatuluka m’nyumba: "NGATI kuli mvula, tengani ambulera; APO AYI valani magalasi adzuwa." Kompyuta imagwira ntchito ndi lamulo lomweli.`,
      howItWorksSteps: isEn
        ? [
            `Write a comparison or condition (for example, \`score >= 50\`).`,
            `If the condition is True, Python/JS runs the \`if\` branch and skips \`else\`.`,
            `If False, it skips \`if\` and runs the \`else\` fallback branch safely.`
          ]
        : [
            `Lembani funso loyerekeza (monga \`mphambu >= 50\`).`,
            `Ngati yankho liri True (Inde), kompyuta imatsata gawo la \`if\`.`,
            `Ngati yankho liri False (Ayi), imadumphira ku gawo la \`else\` lomwe lili pansipa.`
          ],
      diagramType: 'control-flow',
      diagramTitle: isEn ? 'Interactive Branching Flowchart (Toggle Test Input)' : 'Chithunzi cha Zisankho (Sinthani Mayankho Kuti Muwone Njira)',
      diagramData: { courseSlug }
    }
  }

  if (diagramType === 'loops') {
    return {
      whatIsIt: isEn
        ? `A Loop tells the computer: "Do this small job over and over until you finish the list or meet a stop rule." Instead of copying the same line 100 times, a 2-line loop handles it automatically.`
        : `Loop imauza kompyuta kuti: "Bwereza ntchito yaying’onoyi mpaka utamaliza mndandanda kapena lamulo loyimitsa likwaniritsidwe." M’malo molemba mzere womwewo ka 100, loop ya mizere iwiri imachita zonse zokha.`,
      realLifeAnalogy: isEn
        ? `Think of stamping attendance for 30 students: pick next student -> mark present -> move to next -> stop when the register reaches the last name.`
        : `Monga kuyitana mayina a ophunzira 30 m’kalasi: werenga dzina -> chonga kuti alipo -> pita pa dzina lotsatira -> yima pamene mndandanda watha.`,
      howItWorksSteps: isEn
        ? [
            `Start at the first item or counter value (e.g., \`item 1\`).`,
            `Check if more items remain; if yes, run the loop body once.`,
            `Move forward to the next item automatically until no items are left, then exit cleanly.`
          ]
        : [
            `Yambirani pa chinthu choyamba kapena nambala yoyambira.`,
            `Yang’anani ngati pali zina zotsala; ngati zilipo, chitaniko ntchito ya mkati mwa loop.`,
            `Pitani pa chinthu chotsatira mpaka zonse zithe, kenako nkutuluka mwadongosolo.`
          ],
      diagramType: 'loops',
      diagramTitle: isEn ? 'Interactive Loop Stepper (Step Through Each Iteration)' : 'Chithunzi cha Momwe Loop Imabwerezera (Dinani Kuti Ipite Patsogolo)',
      diagramData: { courseSlug }
    }
  }

  if (diagramType === 'functions') {
    return {
      whatIsIt: isEn
        ? `A Function is a named mini-machine that takes ingredients (inputs/arguments), performs a clear calculation inside, and hands back one finished result (\`return\`). Write it once, reuse it anywhere!`
        : `Function ndi kakina kakang’ono komwe kamalandira zofunikira (inputs), kakonza zinthu mkati, ndi kukubwezerani zotsatira zokha (\`return\`). Mumalemba kamodzi nkumagwiritsa ntchito paliponse!`,
      realLifeAnalogy: isEn
        ? `Think of a maize mill (chigayo) or blender: you pour maize or fruit in at the top (input), the blades do the hidden work inside, and flour or juice comes out cleanly (return value).`
        : `Taganizirani chigayo: mumathira chimanga pamwamba (input), makina amagaya mkati mwakachetechete, ndipo ufa woyera umatuluka pansi (return result).`,
      howItWorksSteps: isEn
        ? [
            `Define the function once with a clear verb name and parameter slots.`,
            `Pass actual input values whenever you call the function later.`,
            `Return the calculated output cleanly instead of repeating formulas everywhere.`
          ]
        : [
            `Pangani function kamodzi ndi dzina lomveka lomwe likufotokoza ntchito yake.`,
            `Tumizani zinthu (inputs) mukamatchula functionyo.`,
            `Bwezani zotsatira ndi \`return\` kuti mugwiritse ntchito pena paliponse.`
          ],
      diagramType: 'functions',
      diagramTitle: isEn ? 'Interactive Input -> Machine -> Output Diagram' : 'Chithunzi cha Function: Input -> Makina -> Output',
      diagramData: { courseSlug, lessonTitle }
    }
  }

  if (diagramType === 'collections') {
    return {
      whatIsIt: isEn
        ? `Instead of creating 50 separate variables (\`student1\`, \`student2\`, ...), a Collection stores many related items together inside one organized container—either by numbered position (List/Array) or by named label (Dictionary/Map).`
        : `M’malo mopanga ma variables 50 osiyanasiyana (\`wophunzira1\`, \`wophunzira2\`, ...), Collection imasunga zinthu zonse zokhudzana pamalo amodzi mwadongosolo—mwina pogwiritsa ntchito manambala (List/Array) kapena mayina (Dictionary/Map).`,
      realLifeAnalogy: isEn
        ? `A numbered bookshelf row \`[0, 1, 2]\` works like a List/Array, while a labeled contact book \`{"Tadala": "099...", "Chisomo": "088..."}\` works like a Dictionary/Object.`
        : `Shelf ya mabuku yokhala ndi manambala \`[0, 1, 2]\` ikufanana ndi List, pamene buku la manambala a foni \`{"Tadala": "099..."}\` likufanana ndi Dictionary.`,
      howItWorksSteps: isEn
        ? [
            `Pick a List/Array when order and position matter; pick a Map/Dictionary when looking up by name/key.`,
            `Access an item instantly by its index \`items[0]\` or key \`record["name"]\`.`,
            `Add, filter, or loop cleanly across every entry in the collection.`
          ]
        : [
            `Sankhani List/Array ngati dongosolo la manambala lili lofunika; sankhani Dictionary/Map ngati mukufufuza ndi dzina.`,
            `Tengani chinthu mwachangu pogwiritsa ntchito malo \`items[0]\` kapena dzina \`record["name"]\`.`,
            `Onjezani, fufuzani, kapena bwerezerani zonse zomwe zili m’bokosilo.`
          ],
      diagramType: 'collections',
      diagramTitle: isEn ? 'Interactive Collection Slots (Lists vs Key-Value Maps)' : 'Chithunzi cha Zosungira Magulu (Lists vs Dictionaries)',
      diagramData: { courseSlug }
    }
  }

  if (diagramType === 'oop') {
    return {
      whatIsIt: isEn
        ? `Object-Oriented Programming (OOP) lets you draw one reusable Blueprint (a **Class**) and use it to create as many independent real items (**Objects**) as your app needs—each keeping its own private data safely.`
        : `Object-Oriented Programming (OOP) imakuthandizani kujambula chitsanzo chimodzi (**Class / Blueprint**) chomwe chimapanga zinthu zambiri zenizeni (**Objects**)—chilichonse chikusunga deta yake yekha mosasokoneza china.`,
      realLifeAnalogy: isEn
        ? `A house architect draws ONE blueprint (` + '`class House`' + `), and builders construct 20 real houses (` + '`myHouse`, `schoolHouse`' + `)—same structure, different paint colors and owners.`
        : `Mamisiri amajambula mapu amodzi a nyumba (**Class**), kenako amamanga nyumba 20 zenizeni (**Objects**)—mapangidwe ofanana koma mitundu ndi eni nyumba osiyana.`,
      howItWorksSteps: isEn
        ? [
            `Create a Class blueprint describing what attributes and actions every item has.`,
            `Instantiate independent Objects from that blueprint (each keeps its own values).`,
            `Call methods directly on each object so data and behavior stay neatly bundled.`
          ]
        : [
            `Pangani Class yofotokoza zomwe chinthu chili nacho ndi zomwe chingachite.`,
            `Pangani ma Objects okhaokha kuchokera ku Class imodziyo.`,
            `Gwiritsani ntchito methods za object iliyonse kuti deta ndi ntchito zisalekanitsidwe.`
          ],
      diagramType: 'oop',
      diagramTitle: isEn ? 'Interactive Blueprint (Class) -> Objects Explorer' : 'Chithunzi cha Blueprint (Class) ndi Ma Objects Ake',
      diagramData: { courseSlug }
    }
  }

  if (diagramType === 'database-sql') {
    return {
      whatIsIt: isEn
        ? `Databases store information in neat grid tables (like super-reliable spreadsheets with rules), where each horizontal Row is one person or order, and each vertical Column is one specific detail like Name, City, or Balance.`
        : `Database imasunga deta m’matebulo okonzedwa bwino (ofanana ndi ma spreadsheet amphamvu), pomwe Mzere (Row) uliwonse ukuyimira munthu kapena oda imodzi, ndipo Column iliyonse ikusunga mfundo imodzi monga Dzina kapena Mzinda.`,
      realLifeAnalogy: isEn
        ? `Think of a tidy school attendance ledger: Columns at the top are "ID | Name | District | Score", and each student gets one neat row underneath.`
        : `Taganizirani buku lolembamo ophunzira pasukulu: pamwamba pali mitu (Columns) ya "ID | Dzina | Dera | Mphambu", ndipo mwana aliyense ali ndi mzere wake (Row).`,
      howItWorksSteps: isEn
        ? [
            `Choose which Columns you want to view (\`SELECT ...\`) and from which Table (\`FROM ...\`).`,
            `Filter only the matching rows you care about (\`WHERE ...\`) or connect tables (\`JOIN\`).`,
            `Sort, count, or protect updates inside transactions so records stay 100% accurate.`
          ]
        : [
            `Sankhani ma Columns omwe mukufuna kuwona (\`SELECT\`) ndi tebulo lake (\`FROM\`).`,
            `Sefani mizere yokhayo yomwe mukufuna (\`WHERE\`) kapena lumikizani matebulo (\`JOIN\`).`,
            `Konzekerani ndondomeko kapena werengerani ziwerengero molondola popanda kusokoneza deta.`
          ],
      diagramType: 'database-sql',
      diagramTitle: isEn ? 'Interactive Table Filter Pipeline (Toggle SQL Filter)' : 'Chithunzi cha Momwe SQL Imasefera Matebulo',
      diagramData: { lessonTitle }
    }
  }

  if (diagramType === 'web-dom-box') {
    return {
      whatIsIt: isEn
        ? `Every web page is built from nested rectangular boxes inside the browser: HTML creates the boxes (headings, cards, buttons), CSS paints their spacing, colors, and layout, and JavaScript/React updates them when users click.`
        : `Tsamba lililonse la intaneti limapangidwa ndi mabokosi oikidwa mkati mwa anzake pa browser: HTML imapanga mabokosiwo (mitu, makadi, mabatani), CSS imaikamo mitundu ndi mipata, ndipo JavaScript imasinthasintha zinthu mukadina.`,
      realLifeAnalogy: isEn
        ? `Think of building a shop display: HTML is the wooden shelves and items, CSS is the paint, spacing, and neat signs, and JavaScript is the doorbell and checkout counter responding to customers.`
        : `Monga kumanga sitolo: HTML ndi mashelefu ndi katundu, CSS ndi penti ndi kukonza malo kuti ziwoneke bwino, ndipo JavaScript ndi belu ndi komwe amalandirira makasitomala.`,
      howItWorksSteps: isEn
        ? [
            `Structure clear semantic elements or components cleanly.`,
            `Control spacing (padding, margin, border) and responsive grid columns.`,
            `Respond to user clicks, inputs, and screen sizes cleanly across phone and desktop.`
          ]
        : [
            `Mangani mabokosi kapena ma components olondola mwadongosolo.`,
            `Konzani mipata (padding, margin, border) ndi ma grid omwe amagwira pa foni ndi laptop.`,
            `Yankhani mukadina batani kapena kulemba m’ma forms mosavuta.`
          ],
      diagramType: 'web-dom-box',
      diagramTitle: isEn ? 'Interactive Web Box & Browser Flow Diagram' : 'Chithunzi cha Mabokosi a Webusayiti (HTML / CSS / UI)',
      diagramData: { lessonTitle, courseSlug }
    }
  }

  // Customized step-by-step concept flow figure tailored to THIS exact lesson
  const step1 = cleanText(lesson.lineByLine?.[0]?.line || lesson.syntaxNotes || keyTerm)
  const step2 = cleanText(lesson.lineByLine?.[0]?.meaning || lesson.explanationSections?.[0]?.heading || lessonTitle)
  const outSample = cleanText(lesson.expectedOutput || (isEn ? 'Clean, predictable result ready for users' : 'Zotsatira zolondola komanso zosavuta kumva'))

  return {
    whatIsIt: isEn
      ? `In plain words, **${lessonTitle}** focuses on \`${keyTerm}\`${termHint && termHint.toLowerCase() !== keyTerm.toLowerCase() ? ` (${termHint})` : ''}. Learning how it works step by step removes guesswork so you know *why* each line is written.`
      : `M’mawu osavuta, **${lessonTitle}** ikufotokoza za \`${keyTerm}\`${termHint ? ` (${termHint})` : ''}. Mukamvetsa ndondomeko yake sitepe ndi sitepe, simudzasokonezeka ndi zomwe zikuchitika mkati mwa kompyuta.`,
    realLifeAnalogy: isEn
      ? `Imagine following a clear 3-step recipe or checklist: gather your starting input, apply the \`${keyTerm}\` rule cleanly in the middle, and verify the finished output before moving on.`
      : `Taganizirani kutsatira ndondomeko ya masitepe atatu mosavuta: choyamba konzani zofunikira (input), chachiwiri gwiritsani ntchito \`${keyTerm}\`, ndipo chachitatu tsimikizirani zotsatira zolondola.`,
    howItWorksSteps: isEn
      ? [
          `1. Input / Setup: Prepare the starting values or state needed for ${keyTerm}.`,
          `2. Core Rule: Apply ${step1.slice(0, 65)} safely step by step.`,
          `3. Verified Result: Produce clean, reliable output without surprises.`
        ]
      : [
          `1. Poyambira (Input): Konzani deta kapena malo oyambira a ${keyTerm}.`,
          `2. Lamulo Lalikulu: Gwiritsani ntchito ${step1.slice(0, 65)} sitepe ndi sitepe.`,
          `3. Zotsatira (Output): Pezani zotsatira zoyera zopanda zolakwika.`
        ],
    diagramType: 'step-pipeline',
    diagramTitle: isEn ? `Visual Step-by-Step Flow: ${lessonTitle}` : `Chithunzi cha Ndondomeko: ${lessonTitle}`,
    diagramData: {
      courseName,
      keyTerm,
      inputLabel: isEn ? '1. Starting Input' : '1. Zoyambira (Input)',
      inputDetail: step1.slice(0, 90),
      processLabel: isEn ? `2. ${keyTerm} Action` : `2. Ntchito ya ${keyTerm}`,
      processDetail: step2.slice(0, 100),
      outputLabel: isEn ? '3. Result / Output' : '3. Zotsatira (Output)',
      outputDetail: outSample.slice(0, 90)
    }
  }
}

export function buildEducationalBlocks(lesson, course, language = 'ny') {
  if (!lesson) return []
  const isEn = language === 'en'
  const guide = lesson.beginnerGuide || buildBeginnerGuideAndDiagram(lesson, course, language)
  const blocks = []

  if (guide) {
    blocks.push({
      id: `${lesson.slug}-explanation`,
      type: 'explanation',
      title: isEn ? 'Simple Beginner Guide & Mental Model' : 'Kufotokoza Kosavuta kwa Oyamba',
      whatIsIt: guide.whatIsIt,
      realLifeAnalogy: guide.realLifeAnalogy,
      steps: guide.howItWorksSteps || []
    })

    if (guide.diagramType) {
      blocks.push({
        id: `${lesson.slug}-diagram`,
        type: 'flow-diagram',
        title: guide.diagramTitle,
        guide
      })
    }
  }

  if (lesson.codeExample) {
    blocks.push({
      id: `${lesson.slug}-code`,
      type: 'code-block',
      title: isEn
        ? `Interactive Code Example: ${cleanText(lesson.titleEn || lesson.title)}`
        : `Chitsanzo cha Code & Kufotokoza: ${cleanText(lesson.title)}`,
      code: lesson.codeExample,
      sandboxType: lesson.sandboxType || course?.sandboxType || 'javascript',
      lineByLine: lesson.lineByLine || [],
      expectedOutput: lesson.expectedOutput || '',
      solutionCode: lesson.exercises?.[0]?.solution || '',
      interactive: true
    })
  }

  return blocks
}
