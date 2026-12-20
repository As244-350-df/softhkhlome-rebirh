import { createCourse, createLesson } from './curriculumSchema.js'

function buildCsCourse({
  slug,
  title,
  chichewaTitle,
  tagline,
  description,
  icon,
  sandboxType = 'python',
  estimatedHours = 22,
  level = 'Beginner',
  lessonSlug,
  lessonTitle,
  intro,
  objectives,
  explanationSections,
  terminology,
  syntaxNotes,
  codeExample,
  lineByLine,
  expectedOutput,
  demoTitle,
  demoCode,
  mistakes,
  troubleshoot,
  exercisePrompt,
  exerciseSolution,
  quizQuestion,
  quizOptions,
  quizCorrectIndex,
  quizExplanation,
  capstoneTitle,
  capstoneScenario,
  relatedCourses,
  references,
  sourceIds = ['cs50', 'mdn', 'owasp'],
  hasBinaryVisualizer = false
}) {
  return createCourse({
    slug,
    category: 'computer-science',
    title,
    chichewaTitle,
    tagline,
    description,
    icon,
    sandboxType,
    estimatedHours,
    prerequisites: ['Basic Computer Literacy'],
    objectives,
    relatedCourses,
    sourceIds,
    capstoneProject: {
      title: capstoneTitle,
      scenario: capstoneScenario,
      requirements: ['Clean Chichewa technical explanation', 'Working code demonstration & test checks'],
      deliverables: [`${slug}_project`]
    },
    modules: [
      {
        id: `${slug}-m1`,
        tier: level,
        title: `Gawo 1–4: ${title} Kuchokera Pachiyambi mpaka Ukadaulo`,
        lessons: [
          {
            ...createLesson({
              slug: lessonSlug,
              title: lessonTitle,
              level,
              duration: '25 min',
              sandboxType,
              introduction: intro,
              objectives,
              prerequisites: ['Basic Computer Literacy'],
              explanationSections,
              terminology,
              syntaxNotes,
              codeExample,
              lineByLine,
              expectedOutput,
              practicalDemo: {
                scenarioTitle: demoTitle,
                steps: ['Werengani code ndi kuyendetsa mu sandbox kuti muwone zotsatira.'],
                code: demoCode
              },
              commonMistakes: mistakes,
              troubleshooting: troubleshoot,
              exercises: [{ prompt: exercisePrompt, solution: exerciseSolution }],
              quiz: [
                {
                  question: quizQuestion,
                  options: quizOptions,
                  correctIndex: quizCorrectIndex,
                  explanation: quizExplanation
                }
              ],
              assessment: {
                title: `Kuyesa kwa ${title}`,
                prompt: capstoneScenario,
                passingCriteria: ['Correct conceptual explanation and runnable solution']
              },
              furtherReading: [`Official References for ${title}`],
              references
            }),
            hasBinaryVisualizer
          }
        ]
      }
    ]
  })
}

export const CS_COURSES = [
  // 1. Introduction to Computer Science
  buildCsCourse({
    slug: 'intro-computer-science',
    title: 'Introduction to Computer Science',
    chichewaTitle: 'Sayansi ya Makompyuta: Abstraction, Logic & Problem Solving',
    tagline: 'Mmene makompyuta amalingalira, kusunga deta, ndi kuthetsa mavuto a dziko lenileni.',
    description: 'Phunzirani Input-Process-Output, binary abstraction, algorithms, ndi computational problem solving.',
    icon: 'bi-cpu',
    sandboxType: 'python',
    estimatedHours: 24,
    level: 'Beginner',
    lessonSlug: 'what-is-cs',
    lessonTitle: 'Kodi Computer Science ndi chiyani? (Input, Process, Output)',
    intro: 'Computer Science si kungophunzira kugwiritsa ntchito foni kapena laptop—ndi sayansi yothetsera mavuto pogwiritsa ntchito njira zomveka (algorithms) zomwe makompyuta amatha kuzitsatira.',
    objectives: ['Kumvetsa Input -> Process -> Output.', 'Kumvetsa Abstraction ndi Algorithms.'],
    explanationSections: [
      { heading: 'Input, Process, Output Model', body: 'Chochitika chilichonse mu kompyuta—kuchokera pa calculator mpaka WhatsApp—chimalandira Input (zolemba/dinani), chimakonza Process (CPU), ndikupereka Output (zotsatira pa screen).' }
    ],
    terminology: [
      { term: 'Abstraction', english: 'Abstraction', chichewa: 'Kubisa zinthu zovuta zamkati ndikusiya mawonekedwe osavuta kugwiritsa ntchito.' },
      { term: 'Bit', english: 'Binary Digit (0 or 1)', chichewa: 'Chigawo chaching’ono kwambiri cha deta chomwe chingakhale 0 (Off) kapena 1 (On).' }
    ],
    syntaxNotes: 'Input -> Algorithm Process -> Output',
    codeExample: `def konza_zotsatira(mphambu):
    if mphambu >= 50:
        return "Wapambana"
    return "Yambiraninso"

print("Chisomo:", konza_zotsatira(84))
print("Dalitso:", konza_zotsatira(42))`,
    lineByLine: [{ line: 'def konza_zotsatira(mphambu):', meaning: 'Function imalandira Input (mphambu), imapanga Process, nkubweza Output.' }],
    expectedOutput: `Chisomo: Wapambana\nDalitso: Yambiraninso`,
    demoTitle: 'Abstraction mu Sukulu ku Lilongwe',
    demoCode: `ophunzira = [78, 88, 92]\nprint("Avareji:", round(sum(ophunzira)/len(ophunzira), 1))`,
    mistakes: ['Kuganiza kuti Computer Science ndi kukonza makompyuta okha osati logic ndi software engineering.'],
    troubleshoot: [{ symptom: 'Pulogalamu ikubweza zotsatira zolakwika', cause: 'Logical order ya algorithm siyolondola.', fix: 'Lembani ndondomeko pa pepala (pseudocode) musanalembe code.' }],
    exercisePrompt: 'Sinthani threshold ya pasisi kuchoka pa 50 kupita pa 60.',
    exerciseSolution: `if mphambu >= 60: return "Wapambana"`,
    quizQuestion: 'Chigawo chaching’ono kwambiri cha memory mu kompyuta ndi chiti?',
    quizOptions: ['Byte', 'Bit (0 kapena 1)', 'Kilobyte'],
    quizCorrectIndex: 1,
    quizExplanation: 'Bit imodzi ndi 0 kapena 1; bits 8 zimapanga Byte imodzi.',
    capstoneTitle: 'Student Admission Decision Logic',
    capstoneScenario: 'Lembani algorithm yoyesa wophunzira kutengera mphambu ya Mathematics ndi English.',
    relatedCourses: ['binary-number-systems', 'computational-thinking', 'algorithms'],
    references: [{ label: 'Harvard CS50x Curriculum Reference', url: 'https://cs50.harvard.edu/x/', type: 'Research Reference (CC BY-NC-SA 4.0)' }],
    hasBinaryVisualizer: true
  }),

  // 2. Computer Architecture
  buildCsCourse({
    slug: 'computer-architecture',
    title: 'Computer Architecture',
    chichewaTitle: 'Kapangidwe ka Kompyuta: CPU, ALU, Registers & Cache',
    tagline: 'Mmene Processor (CPU) imatengera malamulo kuchokera ku RAM ndikuwagwiritsa ntchito.',
    description: 'Phunzirani Von Neumann Architecture, Fetch-Decode-Execute cycle, L1/L2/L3 Cache, ndi Memory hierarchy.',
    icon: 'bi-motherboard',
    sandboxType: 'python',
    estimatedHours: 22,
    level: 'Intermediate',
    lessonSlug: 'cpu-fetch-execute',
    lessonTitle: 'Fetch-Decode-Execute Cycle, ALU ndi Memory Hierarchy',
    intro: 'CPU (Central Processing Unit) ndi ubongo wa kompyuta. Kuti iwerenge kapena kuwerengera manambala, imagwiritsa ntchito Registers (othamanga kwambiri), Cache, ndi RAM.',
    objectives: ['Kumvetsa Fetch-Decode-Execute cycle.', 'Kusiyanitsa Registers, Cache, RAM, ndi SSD.'],
    explanationSections: [
      { heading: 'Von Neumann Architecture', body: 'Malamulo a pulogalamu ndi deta yonse zimasungidwa mu memory imodzi (RAM). Control Unit imatenga lamulo (Fetch), imamasulira (Decode), ndipo ALU (Arithmetic Logic Unit) imagwira masamu kapena logic (Execute).' }
    ],
    terminology: [
      { term: 'ALU', english: 'Arithmetic Logic Unit', chichewa: 'Gawo la CPU lomwe limawerengera masamu (+, -, *, /) ndi kuyerekeza (<, >, ==).' },
      { term: 'Cache', english: 'CPU Cache (L1/L2/L3)', chichewa: 'Memory yaying’ono koma yothamanga kwambiri mkati mwa CPU.' }
    ],
    syntaxNotes: 'Registers (<1ns) -> L1/L2 Cache (~4ns) -> RAM (~80ns) -> NVMe SSD (~50,000ns)',
    codeExample: `registers = {"R1": 45000, "R2": 3}
# ALU Execute: R3 = R1 * R2
registers["R3"] = registers["R1"] * registers["R2"]
print("Instruction: MUL R1, R2 -> R3 =", registers["R3"])`,
    lineByLine: [{ line: 'registers["R3"] = registers["R1"] * registers["R2"]', meaning: 'Imayerekeza ALU kuchulukitsa zomwe zili mu registers ziwiri.' }],
    expectedOutput: `Instruction: MUL R1, R2 -> R3 = 135000`,
    demoTitle: 'Kuyerekeza Liwiro la Memory',
    demoCode: `speeds = {"L1_Cache_ns": 1, "RAM_ns": 80, "SSD_ns": 50000}\nprint("SSD ndi yochedwa ku RAM maulendo:", speeds["SSD_ns"] // speeds["RAM_ns"])`,
    mistakes: ['Kuganiza kuti SSD yayikulu imalowa m’malo mwa RAM—CPU imafuna RAM kuti igwire ntchito mwachangu.'],
    troubleshoot: [{ symptom: 'Kompyuta ikuyenda pang’ono mukatsegula mapulogalamu ambiri', cause: 'RAM yadzaza ndipo OS ikugwiritsa ntchito SSD (swap).', fix: 'Tsekani mapulogalamu osafunikira kapena onjezerani RAM.' }],
    exercisePrompt: 'Pangani instruction yowonjezera R1 + 10000 mu R4.',
    exerciseSolution: `registers["R4"] = registers["R1"] + 10000\nprint(registers["R4"])`,
    quizQuestion: 'Ndi gawo liti la CPU lomwe limachita masamu ndi logic?',
    quizOptions: ['ALU (Arithmetic Logic Unit)', 'SSD', 'HDMI Port'],
    quizCorrectIndex: 0,
    quizExplanation: 'ALU ndi yomwe imachita arithmetic ndi logical operations.',
    capstoneTitle: 'Toy CPU Instruction Simulator',
    capstoneScenario: 'Lembani mini Python simulator yomwe imayendetsa LOAD, ADD, ndi PRINT instructions.',
    relatedCourses: ['hardware-software', 'operating-systems', 'c'],
    references: [{ label: 'Harvard CS50x Hardware & Memory', url: 'https://cs50.harvard.edu/x/', type: 'Research Reference' }]
  }),

  // 3. Computer Hardware & Software
  buildCsCourse({
    slug: 'hardware-software',
    title: 'Computer Hardware & Software',
    chichewaTitle: 'Hardware & Software: Ziwalo za Kompyuta, Drivers & Firmware',
    tagline: 'Kudziwa ziwalo za kompyuta (Motherboard, CPU, RAM, SSD) ndi kusiyana kwa System vs Application Software.',
    description: 'Phunzirani ziwalo za mkati mwa kompyuta, BIOS/UEFI firmware, device drivers, ndi kasankhidwe ka laptop yabwino.',
    icon: 'bi-pc-display',
    sandboxType: 'javascript',
    estimatedHours: 16,
    level: 'Beginner',
    lessonSlug: 'hardware-vs-software',
    lessonTitle: 'Ziwalo za Hardware, BIOS/UEFI, Drivers & Software',
    intro: 'Kompyuta imagwira ntchito chifukwa cha mgwirizano wa Hardware (ziwalo zokhudzika monga keyboard ndi CPU) ndi Software (mapulogalamu omwe amauza hardware chochita).',
    objectives: ['Kusiyanitsa Hardware, Firmware, System Software, ndi Application Software.', 'Kuzindikira RAM vs Storage (HDD vs SSD).'],
    explanationSections: [
      { heading: 'SSD vs HDD', body: 'SSD (Solid State Drive) ilibe ziwalo zozungulira, imayenda mwachangu maulendo 5–10 kuposa HDD yakale ndipo siwonongeka msanga laptop ikagwedezeka.' }
    ],
    terminology: [
      { term: 'Firmware (UEFI/BIOS)', english: 'UEFI / BIOS', chichewa: 'Software yoyamba kuyambitsa hardware musanayambe Windows kapena Linux.' },
      { term: 'Device Driver', english: 'Device Driver', chichewa: 'Pulogalamu yomasulira pakati pa Operating System ndi hardware monga printer kapena Wi-Fi card.' }
    ],
    syntaxNotes: 'Hardware -> BIOS/UEFI -> OS Kernel -> Drivers -> Applications',
    codeExample: `const laptopSpecs = {
  cpu: "Intel Core i5 / Ryzen 5",
  ramGb: 16,
  storage: "512GB NVMe SSD",
  recommendedForCoding: true
};
console.log("Laptop Yabwino ya Coding:", JSON.stringify(laptopSpecs));`,
    lineByLine: [{ line: 'storage: "512GB NVMe SSD"', meaning: 'SSD imafulumizitsa Windows, Linux, ndi VS Code.' }],
    expectedOutput: `Laptop Yabwino ya Coding: {"cpu":"Intel Core i5 / Ryzen 5","ramGb":16,"storage":"512GB NVMe SSD","recommendedForCoding":true}`,
    demoTitle: 'Boot Sequence Check',
    demoCode: `console.log(["1. Power On", "2. UEFI POST", "3. OS Bootloader", "4. Desktop Ready"].join(" -> "));`,
    mistakes: ['Kugula laptop ya 4GB RAM ndi HDD yakale pa software development, yomwe imacedwa kwambiri.'],
    troubleshoot: [{ symptom: 'Wi-Fi kapena Audio silikugwira ntchito pambuyo poika Windows', cause: 'Device driver sinayikidwe.', fix: 'Ikani official vendor driver kapena Windows Update.' }],
    exercisePrompt: 'Lembani object ya specs za desktop ya ofesi.',
    exerciseSolution: `console.log({ ramGb: 8, storage: "256GB SSD", upsBackup: true });`,
    quizQuestion: 'Kodi BIOS kapena UEFI imagwira ntchito yanji?',
    quizOptions: ['Imalemba ma emails', 'Imayesa hardware (POST) ndikuyambitsa Operating System', 'Imachotsa ma virus okha'],
    quizCorrectIndex: 1,
    quizExplanation: 'UEFI/BIOS imatsimikizira ziwalo musanayambe Operating System.',
    capstoneTitle: 'Hardware Procurement Guide ya Sukulu',
    capstoneScenario: 'Lembani spec checklist yokonzekera ma lab computers a ku sekondale.',
    relatedCourses: ['computer-architecture', 'operating-systems', 'basic-troubleshooting'],
    sourceIds: ['cs50', 'mdn', 'linux-man-pages'],
    references: [{ label: 'MDN: How computers & browsers fit together', url: 'https://developer.mozilla.org/en-US/docs/Learn', type: 'Technical Reference' }]
  }),

  // 4. Operating Systems
  buildCsCourse({
    slug: 'operating-systems',
    title: 'Operating Systems',
    chichewaTitle: 'Operating Systems: Processes, Memory, File Systems & Linux CLI',
    tagline: 'Mmene Windows, Linux, ndi macOS zimayang’anira CPU, RAM, ndi files.',
    description: 'Phunzirani Kernel vs User Space, processes ndi threads scheduling, virtual memory, file permissions, ndi Linux shell commands.',
    icon: 'bi-window-stack',
    sandboxType: 'python',
    estimatedHours: 24,
    level: 'Intermediate',
    lessonSlug: 'processes-memory-permissions',
    lessonTitle: 'Processes, Virtual Memory, File Systems & Permissions',
    intro: 'Operating System (OS) ndi woyang’anira wamkulu wa kompyuta. Imagawa nthawi ya CPU pakati pa mapulogalamu (scheduling) ndikuletsa app imodzi kuwononga memory ya app ina.',
    objectives: ['Kumvetsa Kernel, Process, ndi Thread.', 'Kumvetsa File Permissions (rwx) ndi Linux CLI.'],
    explanationSections: [
      { heading: 'Kernel & Process Isolation', body: 'Ngati browser yanu itasokonekera, OS imateteza mapulogalamu ena kuti asagwe nawo chifukwa process iliyonse ili ndi Virtual Memory yakeyake.' }
    ],
    terminology: [
      { term: 'Kernel', english: 'OS Kernel', chichewa: 'Mtima wa Operating System womwe umayang’anira CPU, RAM, ndi Hardware.' },
      { term: 'Process / Thread', english: 'Process & Thread', chichewa: 'Pulogalamu yomwe ikuyenda (process) ndi njira yamkati yochitira ntchito nthawi imodzi (thread).' }
    ],
    syntaxNotes: 'Linux Permissions: chmod 755 script.sh (Owner=rwx, Group=rx, Others=rx)',
    codeExample: `processes = [
    {"pid": 101, "name": "browser", "ram_mb": 650},
    {"pid": 102, "name": "vscode", "ram_mb": 420},
    {"pid": 103, "name": "node_api", "ram_mb": 95}
]
total_ram = sum([p["ram_mb"] for p in processes])
print("RAM yogwiritsidwa ntchito (MB):", total_ram)`,
    lineByLine: [{ line: 'pid: 101', meaning: 'Process ID yapadera yomwe OS imapatsa pulogalamu iliyonse.' }],
    expectedOutput: `RAM yogwiritsidwa ntchito (MB): 1165`,
    demoTitle: 'Linux chmod Permission Decoder',
    demoCode: `print("7 = Read(4)+Write(2)+Execute(1) -> rwx")`,
    mistakes: ['Kupereka chmod 777 pa production server files, zomwe zimapatsa aliyense chilolezo chosintha code.'],
    troubleshoot: [{ symptom: 'Permission denied pa Linux CLI', cause: 'File ilibe execute bit kapena user alibe chilolezo.', fix: 'Gwiritsani ntchito chmod +x file.sh.' }],
    exercisePrompt: 'Werengerani RAM ngati node_api ikutenga 150MB m’malo mwa 95MB.',
    exerciseSolution: `print(650 + 420 + 150)`,
    quizQuestion: 'Kodi chmod 755 imatanthauza chiyani kwa Owner (7)?',
    quizOptions: ['Read okha', 'Read, Write ndi Execute (4+2+1)', 'Palibe chilolezo'],
    quizCorrectIndex: 1,
    quizExplanation: 'Read=4, Write=2, Execute=1; 4+2+1=7.',
    capstoneTitle: 'Linux Server Setup Checklist',
    capstoneScenario: 'Konzani ndondomeko ya users, SSH keys, ndi directory permissions pa Ubuntu web server.',
    relatedCourses: ['computer-architecture', 'cybersecurity', 'nodejs'],
    sourceIds: ['linux-man-pages', 'cs50', 'owasp'],
    references: [{ label: 'Ubuntu / Linux Documentation', url: 'https://help.ubuntu.com/', type: 'Technical Reference' }]
  }),

  // 5. Binary & Number Systems
  buildCsCourse({
    slug: 'binary-number-systems',
    title: 'Binary & Number Systems',
    chichewaTitle: 'Binary, Hexadecimal, Two’s Complement & UTF-8',
    tagline: 'Kumvetsa momwe 0 ndi 1 zimasinthira kukhala manambala, zilembo (UTF-8), ndi mitundu.',
    description: 'Phunzirani Base-2 (Binary), Base-10 (Decimal), Base-16 (Hex), ASCII/UTF-8 text encoding, ndi RGB hex colors.',
    icon: 'bi-123',
    sandboxType: 'javascript',
    estimatedHours: 16,
    level: 'Beginner',
    lessonSlug: 'binary-hex-utf8',
    lessonTitle: 'Binary (Base-2), Hexadecimal (Base-16) & Text Encoding',
    intro: 'Kompyuta imangomvetsa magetsi ozimitsa (0) ndi oyaka (1). Zonse zomwe timaona—mawu a Chichewa, zithunzi, nyimbo, ndi ndalama—zimasandutsidwa kukhala binary bits.',
    objectives: ['Kusintha Decimal kukhala Binary ndi Hexadecimal.', 'Kumvetsa ASCII ndi UTF-8 pa mawu.'],
    explanationSections: [
      { heading: 'Place Values za Binary (Powers of 2)', body: 'Mu Decimal timawerenga ma 1, 10, 100. Mu Binary timawerenga ma powers of 2: 128, 64, 32, 16, 8, 4, 2, 1. Mwachitsanzo 13 ndi 8 + 4 + 1 = 00001101.' }
    ],
    terminology: [
      { term: 'Hexadecimal', english: 'Base-16 System (0-9, A-F)', chichewa: 'Njira yofupikitsira binary (1 hex digit = 4 bits), yogwiritsidwa ntchito pa mitundu ya CSS monga #0d6efd.' },
      { term: 'UTF-8', english: 'Unicode Transformation Format 8-bit', chichewa: 'Standard yapadziko lonse yosungira zilembo zonse za zilankhulo kuphatikizapo Chichewa ndi ma emoji.' }
    ],
    syntaxNotes: '(25).toString(2) -> "11001" | (255).toString(16) -> "ff"',
    codeExample: `const nambala = 42;
console.log("Decimal:", nambala);
console.log("Binary (Base-2):", nambala.toString(2));
console.log("Hexadecimal (Base-16):", nambala.toString(16).toUpperCase());
console.log("ASCII code ya 'A':", "A".charCodeAt(0));`,
    lineByLine: [{ line: 'nambala.toString(2)', meaning: 'Imasintha nambala ya Decimal kukhala Binary string.' }],
    expectedOutput: `Decimal: 42\nBinary (Base-2): 101010\nHexadecimal (Base-16): 2A\nASCII code ya 'A': 65`,
    demoTitle: 'CSS Color Hex Decoder',
    demoCode: `console.log("Red 13 in hex:", (13).toString(16).padStart(2, "0"));`,
    mistakes: ['Kuiwala kuti Hexadecimal imagwiritsa ntchito A=10, B=11, C=12, D=13, E=14, F=15.'],
    troubleshoot: [{ symptom: 'Garbled characters pa webusayiti', cause: 'Missing <meta charset="UTF-8" />.', fix: 'Ikani <meta charset="UTF-8" /> pamwamba pa <head>.' }],
    exercisePrompt: 'Sinthani nambala 255 kukhala Binary ndi Hexadecimal pogwiritsa ntchito JavaScript.',
    exerciseSolution: `console.log((255).toString(2), (255).toString(16));`,
    quizQuestion: 'Kodi 1 Byte ili ndi bits zingati?',
    quizOptions: ['4 bits', '8 bits', '16 bits'],
    quizCorrectIndex: 1,
    quizExplanation: '1 Byte = 8 bits, yomwe imasunga manambala kuchoka pa 0 mpaka 255 (256 values).',
    capstoneTitle: 'Interactive Binary Converter Tool',
    capstoneScenario: 'Yesani Binary Visualizer pansipa kuti musinthe manambala ndi zilembo nthawi yomweyo.',
    relatedCourses: ['intro-computer-science', 'computer-architecture', 'css'],
    references: [{ label: 'MDN: UTF-8 Glossary', url: 'https://developer.mozilla.org/en-US/docs/Glossary/UTF-8', type: 'Technical Reference' }],
    hasBinaryVisualizer: true
  }),

  // 6. Algorithms
  buildCsCourse({
    slug: 'algorithms',
    title: 'Algorithms',
    chichewaTitle: 'Algorithms: Big-O Complexity, Searching & Sorting',
    tagline: 'Kupanga njira zothamanga zothetsera mavuto a deta yaikulu.',
    description: 'Phunzirani Linear Search, Binary Search, Big-O (O(1), O(log n), O(n), O(n log n)), Bubble/Merge Sort, ndi Recursion.',
    icon: 'bi-diagram-3-fill',
    sandboxType: 'python',
    estimatedHours: 30,
    level: 'Intermediate',
    lessonSlug: 'big-o-binary-search',
    lessonTitle: 'Big-O Complexity ndi Binary Search Algorithm',
    intro: 'Algorithm ndi ndondomeko yolondola yothetsera vuto. Kusankha algorithm yabwino kungasinthe nthawi yofufuza deta kuchoka pa mphindi 10 kutsika ku milliseconds zochepa.',
    objectives: ['Kumvetsa O(n) vs O(log n).', 'Kulemba Binary Search mu Python.'],
    explanationSections: [
      { heading: 'Chifukwa chiyani Binary Search ili yothamanga?', body: 'Ngati mndandanda wasanjidwa, Binary Search imagawa pakati nthawi zonse. Pa mayina 1,000,000, Linear Search ingatenge mayeso 1,000,000 (O(n)), koma Binary Search imangotenga mayeso ~20 okha (O(log n))!' }
    ],
    terminology: [{ term: 'Big-O Notation', english: 'Time Complexity', chichewa: 'Muyezo womwe umasonyeza mmene nthawi ya algorithm imakulira pamene deta ikukula.' }],
    syntaxNotes: 'mid = (low + high) // 2',
    codeExample: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    steps = 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if arr[mid] == target:
            return f"Yapezeka pa index {mid} m'masitepe {steps}"
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return "Sinapezeke"

manambala = [10, 22, 35, 48, 60, 75, 88, 95]
print(binary_search(manambala, 75))`,
    lineByLine: [{ line: 'mid = (low + high) // 2', meaning: 'Imayang’ana pakati pa malo otsala nthawi zonse.' }],
    expectedOutput: `Yapezeka pa index 5 m'masitepe 2`,
    demoTitle: 'Kuyerekeza Linear vs Binary Steps',
    demoCode: `print("Linear worst-case pa 1024 items: 1024 | Binary worst-case: 10")`,
    mistakes: ['Kuyendetsa Binary Search pa list yomwe sinasanjidwe (unsorted).'],
    troubleshoot: [{ symptom: 'Binary Search sinapeze chinthu chomwe chilipo', cause: 'Array sinasanjidwe kuchoka pa chaching’ono kupita ku chachikulu.', fix: 'Sankhani list.sort() poyamba.' }],
    exercisePrompt: 'Fufuzani 22 mu manambala ndipo onani masitepe angati.',
    exerciseSolution: `print(binary_search([10, 22, 35, 48, 60, 75, 88, 95], 22))`,
    quizQuestion: 'Kodi Time Complexity ya Binary Search ndi iti?',
    quizOptions: ['O(1)', 'O(log n)', 'O(n^2)'],
    quizCorrectIndex: 1,
    quizExplanation: 'Chifukwa imachepetsa malo ofufuzira ndi theka pa sitepe iliyonse, nthawi yake ndi O(log n).',
    capstoneTitle: 'Price Lookup Engine',
    capstoneScenario: 'Lembani sorted price search yogwiritsa ntchito Binary Search.',
    relatedCourses: ['data-structures', 'dsa', 'python'],
    sourceIds: ['cs50', 'python-docs', 'freecodecamp'],
    references: [{ label: 'Harvard CS50x Week 3: Algorithms', url: 'https://cs50.harvard.edu/x/', type: 'Research Reference' }]
  }),

  // 7. Data Structures
  buildCsCourse({
    slug: 'data-structures',
    title: 'Data Structures',
    chichewaTitle: 'Data Structures: Arrays, Stacks, Queues, Hash Maps & Graphs',
    tagline: 'Momwe tingasungire deta mu memory kuti tiziipeza ndi kuikonza mwachangu.',
    description: 'Phunzirani Arrays, Linked Lists, Stacks (LIFO), Queues (FIFO), Hash Tables (O(1)), Trees, ndi Graphs.',
    icon: 'bi-boxes',
    sandboxType: 'javascript',
    estimatedHours: 30,
    level: 'Intermediate',
    lessonSlug: 'stacks-queues-hashmaps',
    lessonTitle: 'Stacks (LIFO), Queues (FIFO) & Hash Maps',
    intro: 'Data structure ndi njira yokonzera deta mu memory. Kusankha structure yolondola—monga Queue pa mzere wa banki kapena Hash Map pa lookup—ndiko maziko a engineering.',
    objectives: ['Kusiyanitsa Stack (LIFO) ndi Queue (FIFO).', 'Kumvetsa O(1) lookup mu Hash Maps.'],
    explanationSections: [
      { heading: 'Stack vs Queue m’moyo wathu wa tsiku ndi tsiku', body: 'Stack ili ngati mbale zosanjikana: yomaliza pamwamba imatengedwa yoyamba (LIFO — Undo button). Queue ili ngati mzere wa anthu ku banki: woyamba kufika amalandiridwa woyamba (FIFO).' }
    ],
    terminology: [
      { term: 'FIFO / LIFO', english: 'First-In First-Out / Last-In First-Out', chichewa: 'Queue imatumikira woyamba kulowa; Stack imatumikira womaliza kulowa.' }
    ],
    syntaxNotes: 'const queue = []; queue.push(item); queue.shift();',
    codeExample: `// Queue ya makasitomala ku Banki (FIFO)
const mzere = [];
mzere.push("Kasitomala 1: Chisomo");
mzere.push("Kasitomala 2: Mphatso");
mzere.push("Kasitomala 3: Tadala");

console.log("Woyamba kutumikiridwa:", mzere.shift());
console.log("Otsala pa mzere:", mzere);`,
    lineByLine: [{ line: 'mzere.shift()', meaning: 'Imachotsa ndi kutumikira munthu woyamba amene anafika pamzere.' }],
    expectedOutput: `Woyamba kutumikiridwa: Kasitomala 1: Chisomo\nOtsala pa mzere: ["Kasitomala 2: Mphatso","Kasitomala 3: Tadala"]`,
    demoTitle: 'O(1) Hash Map Lookup',
    demoCode: `const prices = new Map([["Shuga", 3200], ["Mafuta", 11500]]);\nconsole.log("Mtengo wa Shuga:", prices.get("Shuga"));`,
    mistakes: ['Kufufuza mu array yayikulu nthawi zonse m’malo mosintha kukhala Map kapena Set pa O(1) lookup.'],
    troubleshoot: [{ symptom: 'Browser ikuchedwa kufufuza duplicates mu 50,000 items', cause: 'Nested O(n^2) loops.', fix: 'Gwiritsani ntchito new Set() kuti ikhale O(n).' }],
    exercisePrompt: 'Yesani Stack pogwiritsa ntchito .push() ndi .pop() kuchotsa chinthu chomaliza.',
    exerciseSolution: `const s = ["A", "B", "C"]; console.log("Popped:", s.pop());`,
    quizQuestion: 'Kodi Browser Back Button kapena Ctrl+Z Undo imagwiritsa ntchito data structure iti?',
    quizOptions: ['Queue (FIFO)', 'Stack (LIFO)', 'Graph'],
    quizCorrectIndex: 1,
    quizExplanation: 'Zochita zomaliza zimabwerera poyamba pogwiritsa ntchito Stack (LIFO).',
    capstoneTitle: 'Clinic Patient Triage Queue',
    capstoneScenario: 'Pangani priority + FIFO queue system ya chipatala.',
    relatedCourses: ['algorithms', 'dsa', 'javascript'],
    sourceIds: ['cs50', 'mdn', 'freecodecamp'],
    references: [{ label: 'MDN JavaScript Data Structures', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures', type: 'Technical Reference' }]
  }),

  // 8. Computational Thinking
  buildCsCourse({
    slug: 'computational-thinking',
    title: 'Computational Thinking',
    chichewaTitle: 'Kuganiza Monga Katswiri: Decomposition, Patterns & Logic',
    tagline: 'Kugawanitsa mavuto akuluakulu kukhala tizigawo tating’ono totheka mosavuta.',
    description: 'Phunzirani 4 pillars za Computational Thinking: Decomposition, Pattern Recognition, Abstraction, ndi Algorithm Design.',
    icon: 'bi-lightbulb',
    sandboxType: 'python',
    estimatedHours: 14,
    level: 'Beginner',
    lessonSlug: 'four-pillars',
    lessonTitle: 'Nsanami Zinayi za Computational Thinking',
    intro: 'Musanayambe kulemba code iliyonse, katswiri wa software amaphwanya vuto lalikulu kukhala magawo ang’onoang’ono omveka.',
    objectives: ['Kugwiritsa ntchito Decomposition, Pattern Recognition, Abstraction, ndi Algorithms.'],
    explanationSections: [
      { heading: 'Kugwiritsa Ntchito pa Vuto la Sukulu', body: 'Kumanga School System kumawoneka kovuta, koma ndi Decomposition timagawa kukhala: 1) Kulembetsa Ophunzira, 2) Kuwerengera Fees, 3) Kulemba Ma Reports.' }
    ],
    terminology: [{ term: 'Decomposition', english: 'Problem Decomposition', chichewa: 'Kugawa vuto lalikulu kukhala tizigawo tating’ono tating’ono.' }],
    syntaxNotes: '1. Decompose -> 2. Pattern -> 3. Abstract -> 4. Algorithm',
    codeExample: `def werengera_fees_zonse(ophunzira, fee_pa_mmodzi):
    return ophunzira * fee_pa_mmodzi

print("Form 1 Fees (30 pupils): MWK", werengera_fees_zonse(30, 45000))`,
    lineByLine: [{ line: 'def werengera_fees_zonse(...)', meaning: 'Pattern yowerengera fees iliyonse m’njira imodzi yosavuta.' }],
    expectedOutput: `Form 1 Fees (30 pupils): MWK 1350000`,
    demoTitle: 'Pattern Recognition pa Malonda',
    demoCode: `for m in ["Lilongwe", "Blantyre"]:\n    print(f"Checking stock in {m}")`,
    mistakes: ['Kuyesa kulemba code yonse pamodzi popanda kupanga mapu a magawo ake.'],
    troubleshoot: [{ symptom: 'Mukulimbana ndi vuto lalikulu osadziwa poyambira', cause: 'Simunagawe vutolo m’magawo.', fix: 'Lembani sub-tasks 3 zing’ono zoyambira.' }],
    exercisePrompt: 'Gawani vuto la "Kumanga Bus Booking App" m’magawo atatu.',
    exerciseSolution: `print("1. Route Search, 2. Seat Selection, 3. Payment Receipt")`,
    quizQuestion: 'Ndi gawo liti lomwe limagawa vuto lalikulu kukhala tizigawo tating’ono?',
    quizOptions: ['Decomposition', 'Compilation', 'Encryption'],
    quizCorrectIndex: 0,
    quizExplanation: 'Decomposition imaphwanya mavuto akuluakulu kukhala ang’onoang’ono.',
    capstoneTitle: 'School Workflow Blueprint',
    capstoneScenario: 'Lembani decomposition plan ya agricultural market app.',
    relatedCourses: ['intro-computer-science', 'algorithms', 'software-engineering'],
    references: [{ label: 'freeCodeCamp Computational Thinking Concepts', url: 'https://www.freecodecamp.org/learn/', type: 'Research Reference' }]
  }),

  // 9. Object-Oriented Programming
  buildCsCourse({
    slug: 'oop',
    title: 'Object-Oriented Programming',
    chichewaTitle: 'OOP: Encapsulation, Inheritance, Polymorphism & SOLID',
    tagline: 'Kupanga ma code modules aakulu okhazikika pogwiritsa ntchito Classes ndi SOLID principles.',
    description: 'Phunzirani 4 pillars za OOP (Encapsulation, Inheritance, Polymorphism, Abstraction) ndi SOLID design principles.',
    icon: 'bi-diagram-2-fill',
    sandboxType: 'javascript',
    estimatedHours: 24,
    level: 'Intermediate',
    lessonSlug: 'four-pillars-oop',
    lessonTitle: 'Encapsulation, Inheritance & Polymorphism',
    intro: 'Object-Oriented Programming imalumikiza deta ndi zochita zake pamodzi mkati mwa Objects kuti code ikhale yosavuta kusamalira.',
    objectives: ['Kumvetsa Encapsulation, Inheritance, Polymorphism, ndi Abstraction.'],
    explanationSections: [
      { heading: '4 Pillars of OOP', body: 'Encapsulation: Kubisa deta yamkati. Inheritance: Class ya ana kutenga makhalidwe kuchokera ku class ya makolo. Polymorphism: Method imodzi kuchita mosiyana kutengera mtundu wa object.' }
    ],
    terminology: [{ term: 'Polymorphism', english: 'Polymorphism', chichewa: 'Mphamvu yoti ma objects osiyana ayankhe method yofanana munjira zawozapadera.' }],
    syntaxNotes: 'class Malipiro {} class Mlimi extends Munthu {}',
    codeExample: `class Munthu {
  constructor(dzina) { this.dzina = dzina; }
  ntchito() { return this.dzina + " akugwira ntchito."; }
}
class Mlimi extends Munthu {
  ntchito() { return this.dzina + " akulima chimanga ku Kasungu."; }
}
console.log(new Munthu("Chisomo").ntchito());
console.log(new Mlimi("Kondwani").ntchito());`,
    lineByLine: [{ line: 'class Mlimi extends Munthu', meaning: 'Inheritance: Mlimi amalandira properties za Munthu ndikusintha ntchito() (Polymorphism).' }],
    expectedOutput: `Chisomo akugwira ntchito.\nKondwani akulima chimanga ku Kasungu.`,
    demoTitle: 'Encapsulation',
    demoCode: `class Wallet { #bal = 0; add(v){ this.#bal += v; } get(){ return this.#bal; } }\nconst w = new Wallet(); w.add(5000); console.log(w.get());`,
    mistakes: ['Kupanga inheritance yozama kwambiri (5+ levels) m’malo mogwiritsa ntchito Composition.'],
    troubleshoot: [{ symptom: 'TypeError pa subclass constructor', cause: 'Mwayiwala kuitana super().', fix: 'Ikani super(...) pamzere woyamba wa constructor.' }],
    exercisePrompt: 'Pangani class ya Mphunzitsi extends Munthu yokhala ndi ntchito() yake.',
    exerciseSolution: `class Mphunzitsi extends Munthu { ntchito(){ return this.dzina + " akuphunzitsa Python."; } }`,
    quizQuestion: 'Ndi OOP pillar iti yomwe imabisa internal state kuti isasinthidwe mopanda chilolezo?',
    quizOptions: ['Encapsulation', 'Syntax', 'Hosting'],
    quizCorrectIndex: 0,
    quizExplanation: 'Encapsulation imateteza internal state mkati mwa class.',
    capstoneTitle: 'School Roles Class Hierarchy',
    capstoneScenario: 'Pangani Person -> Student / Teacher hierarchy ndi role methods.',
    relatedCourses: ['java', 'cpp', 'typescript', 'software-engineering'],
    sourceIds: ['mdn', 'oracle-java', 'python-docs'],
    references: [{ label: 'MDN: Object-oriented programming concepts', url: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/Object-oriented_programming', type: 'Technical Reference' }]
  }),

  // 10. Functional Programming
  buildCsCourse({
    slug: 'functional-programming',
    title: 'Functional Programming',
    chichewaTitle: 'Functional Programming: Pure Functions, Immutability & Composition',
    tagline: 'Kulemba code yopanda side-effects zosayembekezereka komanso yosavuta kuyesa.',
    description: 'Phunzirani pure functions, immutability, higher-order functions (map, filter, reduce), ndi function composition.',
    icon: 'bi-infinity',
    sandboxType: 'javascript',
    estimatedHours: 20,
    level: 'Advanced',
    lessonSlug: 'pure-functions-immutability',
    lessonTitle: 'Pure Functions, Immutability & Higher-Order Functions',
    intro: 'Mu Functional Programming, function yabwino ikalandira inputs zofanana, nthawi zonse imabweza output yofanana popanda kusintha zinthu kunja kwake (zero side effects).',
    objectives: ['Kusiyanitsa pure vs impure functions.', 'Kugwiritsa ntchito map/filter popanda mutating state.'],
    explanationSections: [{ heading: 'Immutability mu React ndi Redux', body: 'React imadalira pure rendering ndi immutable updates ([...arr, item]) kuti idziwe mwachangu zomwe zasintha.' }],
    terminology: [{ term: 'Pure Function', english: 'Pure Function', chichewa: 'Function yopanda side effects yomwe imangodalira pa arguments zake zokha.' }],
    syntaxNotes: 'const addTax = (price) => price * 1.165;',
    codeExample: `const mitengo = [1000, 2500, 4000];
const ndiVat = mitengo.map((p) => Math.round(p * 1.165));

console.log("Yoyambirira (sinasinthe):", mitengo);
console.log("Yatsopano ndi VAT:", ndiVat);`,
    lineByLine: [{ line: 'mitengo.map(...)', meaning: 'Imapanga array yatsopano popanda kusintha array yoyambirira.' }],
    expectedOutput: `Yoyambirira (sinasinthe): [1000,2500,4000]\nYatsopano ndi VAT: [1165,2913,4660]`,
    demoTitle: 'Function Composition',
    demoCode: `const double = x => x * 2; const addTen = x => x + 10;\nconsole.log(addTen(double(5)));`,
    mistakes: ['Kugwiritsa ntchito array.sort() mwachindunji popanda [...array].sort(), zomwe zimasintha array yoyambirira!'],
    troubleshoot: [{ symptom: 'React UI siikuyankha pambuyo pa state update', cause: 'Mwasintha object/array in-place.', fix: 'Pangani shallow copy ndi spread syntax [...items].' }],
    exercisePrompt: 'Lembani pure function calculateDiscount(price, pct) yomwe imabweza mtengo wochepetsedwa.',
    exerciseSolution: `const calculateDiscount = (p, pct) => p - (p * pct) / 100;\nconsole.log(calculateDiscount(20000, 10));`,
    quizQuestion: 'Kodi Pure Function imasankhika bwanji?',
    quizOptions: ['Imasintha global variables nthawi zonse', 'Imabweza output yofanana pa inputs zofanana popanda side effects', 'Imagwira ndi SQL okha'],
    quizCorrectIndex: 1,
    quizExplanation: 'Pure functions zilibe side effects ndipo zidalira pa inputs zokha.',
    capstoneTitle: 'Immutable Data Pipeline',
    capstoneScenario: 'Lembani analytics pipeline yogwiritsa ntchito pure functions zokha.',
    relatedCourses: ['javascript', 'react', 'typescript'],
    sourceIds: ['freecodecamp', 'mdn', 'python-docs'],
    references: [{ label: 'freeCodeCamp Functional Programming', url: 'https://www.freecodecamp.org/learn/', type: 'Research Reference' }]
  }),

  // 11. Computer Networks
  buildCsCourse({
    slug: 'computer-networks',
    title: 'Computer Networks',
    chichewaTitle: 'Ma Network a Kompyuta: IP, TCP/IP, Routers & Diagnostics',
    tagline: 'Momwe makompyuta ndi mafoni zimalankhulirana kudzera pa Wi-Fi, Fiber, ndi Mobile Data.',
    description: 'Phunzirani LAN/WAN, OSI & TCP/IP 4-layer model, IPv4/IPv6 addressing, routers, ndi ping/traceroute.',
    icon: 'bi-router',
    sandboxType: 'javascript',
    estimatedHours: 22,
    level: 'Intermediate',
    lessonSlug: 'tcp-ip-addressing',
    lessonTitle: 'TCP/IP Model, IP Addresses & Network Diagnostics',
    intro: 'Internet ndi ma network akumakampani zimagwira ntchito pogawa deta m’maphukusi ang’onoang’ono (packets) okhala ndi adilesi ya amene akutumiza ndi amene akulandira (IP Address).',
    objectives: ['Kumvetsa TCP vs UDP.', 'Kumvetsa IPv4 addresses ndi LAN vs WAN.'],
    explanationSections: [{ heading: 'TCP vs UDP', body: 'TCP imatsimikizira kuti packet iliyonse yafika moyenera (web, email, banking), pamene UDP imathamanga popanda kuyembekezera kubwereza (live video calls, gaming).' }],
    terminology: [{ term: 'IP Address', english: 'Internet Protocol Address', chichewa: 'Nambala yodziwira chipangizo chilichonse pa network (monga 192.168.1.15).' }],
    syntaxNotes: 'Application -> Transport (TCP/UDP) -> Internet (IP) -> Network Access',
    codeExample: `const packet = {
  sourceIp: "192.168.1.10",
  destIp: "104.18.2.45",
  protocol: "TCP",
  port: 443,
  payload: "HTTPS Request"
};
console.log("Routing Packet:", JSON.stringify(packet));`,
    lineByLine: [{ line: 'port: 443', meaning: 'Port 443 ndi khomo lovomerezeka la HTTPS encrypted web traffic.' }],
    expectedOutput: `Routing Packet: {"sourceIp":"192.168.1.10","destIp":"104.18.2.45","protocol":"TCP","port":443,"payload":"HTTPS Request"}`,
    demoTitle: 'Port Reference',
    demoCode: `console.log({ HTTP: 80, HTTPS: 443, SSH: 22, PostgreSQL: 5432 });`,
    mistakes: ['Kutsegula database port (5432/3306) pa public internet popanda firewall.'],
    troubleshoot: [{ symptom: 'No internet connection ngakhale Wi-Fi yalumikizidwa', cause: 'DNS kapena Default Gateway issue.', fix: 'Yesani ping 8.8.8.8 kutsimikiza ngati ndi DNS kapena ISP.' }],
    exercisePrompt: 'Lembani packet object ya SSH pa port 22.',
    exerciseSolution: `console.log({ protocol: "TCP", port: 22, service: "SSH" });`,
    quizQuestion: 'Ndi protocol iti yomwe imatsimikizira kuti packets zonse za webusayiti zafika popanda kutayika?',
    quizOptions: ['UDP', 'TCP', 'HTML'],
    quizCorrectIndex: 1,
    quizExplanation: 'TCP imapereka reliable, ordered delivery pogwiritsa ntchito acknowledgements.',
    capstoneTitle: 'Office LAN Design Plan',
    capstoneScenario: 'Konzani IP subnet plan ya ofesi yokhala ndi PCs 20, Wi-Fi router, ndi printer.',
    relatedCourses: ['internet-technologies', 'cybersecurity', 'operating-systems'],
    sourceIds: ['mdn', 'cs50', 'owasp'],
    references: [{ label: 'MDN: How the Internet works', url: 'https://developer.mozilla.org/en-US/docs/Learn/Common_questions/Web_mechanics/How_does_the_Internet_work', type: 'Technical Reference' }]
  }),

  // 12. Internet Technologies
  buildCsCourse({
    slug: 'internet-technologies',
    title: 'Internet Technologies',
    chichewaTitle: 'Ukadaulo wa Intaneti: DNS, HTTP/HTTPS, TLS & Hosting',
    tagline: 'Chomwe chimachitika masekondi ochepa mukalemba softkhlome.vercel.app mu browser.',
    description: 'Phunzirani DNS resolution, HTTPS TLS encryption, CDNs, caching headers, ndi domain management (.mw / .com).',
    icon: 'bi-globe',
    sandboxType: 'javascript',
    estimatedHours: 18,
    level: 'Intermediate',
    lessonSlug: 'dns-https-tls',
    lessonTitle: 'DNS Resolution, HTTPS Encryption & Web Hosting',
    intro: 'Mukalemba dzina la webusayiti, DNS imamasulira dzinalo kukhala IP address, TLS imateteza njira ndi encryption, ndipo seva imatumiza HTML, CSS, ndi JavaScript.',
    objectives: ['Kumvetsa DNS A/CNAME/TXT records.', 'Kumvetsa HTTPS/TLS certificates ndi CDN caching.'],
    explanationSections: [{ heading: 'DNS ndi Phonebook ya Intaneti', body: 'Anthu timakumbukira softkhlome.vercel.app koma makompyuta amagwiritsa ntchito IP addresses. DNS imagwira ntchito yosinthira dzina kukhala IP.' }],
    terminology: [{ term: 'TLS / SSL', english: 'Transport Layer Security', chichewa: 'Chitetezo chomwe chimabisira deta yomwe ikuyenda pakati pa browser ndi seva (chizindikiro cha padlock).' }],
    syntaxNotes: 'Browser -> DNS Lookup -> TCP + TLS Handshake -> HTTP GET -> HTML Response',
    codeExample: `const dnsRecords = [
  { type: "A", host: "@", value: "199.36.158.100" },
  { type: "CNAME", host: "www", value: "softkhlome.vercel.app" },
  { type: "TXT", host: "@", value: "google-site-verification=..." }
];
console.log("DNS Setup:", dnsRecords);`,
    lineByLine: [{ line: 'type: "A"', meaning: 'Imaloza domain ku IPv4 address ya seva.' }],
    expectedOutput: `DNS Setup: [{"type":"A","host":"@","value":"199.36.158.100"},...]`,
    demoTitle: 'HTTPS Verification Flow',
    demoCode: `console.log("Step 1: DNS -> Step 2: TLS Certificate Check -> Step 3: Encrypted GET /");`,
    mistakes: ['Kugwiritsa ntchito HTTP yopanda S (unencrypted) pa login forms.'],
    troubleshoot: [{ symptom: 'Your connection is not private', cause: 'SSL/TLS certificate yatha nthawi kapena sinakonzedwe pa domain.', fix: 'Yatsani Let’s Encrypt / Firebase managed SSL.' }],
    exercisePrompt: 'Fotokozani kusiyana kwa A record ndi CNAME record.',
    exerciseSolution: `console.log("A points to IP; CNAME points to another domain name.");`,
    quizQuestion: 'Kodi DNS imachita chiyani pa intaneti?',
    quizOptions: ['Imasunga zithunzi za CSS', 'Imamasulira domain name kukhala IP address', 'Imapanga SQL queries'],
    quizCorrectIndex: 1,
    quizExplanation: 'DNS (Domain Name System) imasandutsa dzina monga softkhlome.vercel.app kukhala IP address.',
    capstoneTitle: 'Custom Domain DNS Blueprint',
    capstoneScenario: 'Konzani DNS records za webusayiti ndi email pa .mw domain.',
    relatedCourses: ['computer-networks', 'rest-apis', 'cybersecurity'],
    sourceIds: ['mdn', 'freecodecamp', 'owasp'],
    references: [{ label: 'MDN: An overview of HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', type: 'Technical Reference' }]
  }),

  // 13. Cybersecurity
  buildCsCourse({
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    chichewaTitle: 'Chitetezo cha Pa Intaneti: CIA Triad, OWASP Top 10 & Defence',
    tagline: 'Kuteteza mapulogalamu, ma akaunti, ndi mabungwe ku Malawi ku ma cyber attacks.',
    description: 'Phunzirani CIA Triad, phishing & social engineering, MFA, OWASP Top 10 (XSS, CSRF, Injection), ndi incident response.',
    icon: 'bi-shield-check',
    sandboxType: 'javascript',
    estimatedHours: 24,
    level: 'Intermediate',
    lessonSlug: 'owasp-cia-triad',
    lessonTitle: 'CIA Triad, XSS Defence & Password Security',
    intro: 'Cybersecurity imateteza Confidentiality (chinsinsi), Integrity (kusasokonezedwa kwa deta), ndi Availability (kupezeka kwa dongosolo nthawi zonse).',
    objectives: ['Kumvetsa CIA Triad.', 'Kupewa XSS (Cross-Site Scripting) pogwiritsa ntchito safe escaping.'],
    explanationSections: [{ heading: 'Cross-Site Scripting (XSS)', body: 'Ngati muika input ya munthu mwachindunji mu innerHTML, attacker akhoza kuika <script> yoba cookies. Nthawi zonse gwiritsani ntchito textContent kapena React JSX escaping.' }],
    terminology: [{ term: 'XSS', english: 'Cross-Site Scripting', chichewa: 'Kuika JavaScript yoyipa mkati mwa webusayiti yomwe imayenda pa browser ya anthu ena.' }],
    syntaxNotes: 'el.textContent = untrustedInput; (Never el.innerHTML = untrustedInput)',
    codeExample: `function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const attack = '<script>stealCookies()</script>';
console.log("Safe escaped output:", escapeHtml(attack));`,
    lineByLine: [{ line: '.replace(/</g, "&lt;")', meaning: 'Imasandutsa < kukhala &lt; kuti browser isaone ngati executable <script> tag.' }],
    expectedOutput: `Safe escaped output: &lt;script&gt;stealCookies()&lt;/script&gt;`,
    demoTitle: 'Password Strength Checker',
    demoCode: `const isStrong = (pw) => pw.length >= 12 && /[A-Z]/.test(pw) && /[0-9]/.test(pw);\nconsole.log("Strong password?", isStrong("Lilongwe2026!Safe"));`,
    mistakes: ['Kugwiritsa ntchito password imodzi pa email, banki, ndi social media.'],
    troubleshoot: [{ symptom: 'Phishing SMS yopempha PIN ya Airtel Money / Mpamba', cause: 'Social engineering scam.', fix: 'Musapereke PIN kapena OTP kwa aliyense—mabanki ndi telecoms samapempha PIN.' }],
    exercisePrompt: 'Yesani escapeHtml() pa string yokhala ndi <img onerror="alert(1)">.',
    exerciseSolution: `console.log(escapeHtml('<img onerror="alert(1)">'));`,
    quizQuestion: 'Kodi njira yabwino yoletsa XSS mukawonetsa text ya user ndi iti?',
    quizOptions: ['Gwiritsani ntchito innerHTML', 'Gwiritsani ntchito textContent kapena JSX escaping', 'Bisani mu CSS'],
    quizCorrectIndex: 1,
    quizExplanation: 'textContent ndi React automatic escaping sizimayendetsa HTML/JS tags.',
    capstoneTitle: 'Web App Security Audit',
    capstoneScenario: 'Yesani fomu yanu pa XSS, SQLi, HTTPS, ndi password length.',
    relatedCourses: ['database-security', 'digital-safety', 'full-stack-web-development'],
    sourceIds: ['owasp', 'mdn', 'freecodecamp'],
    references: [{ label: 'OWASP Top Ten Web Security Risks', url: 'https://owasp.org/www-project-top-ten/', type: 'Technical Reference (CC BY-SA 4.0)' }]
  }),

  // 14. Software Engineering
  buildCsCourse({
    slug: 'software-engineering',
    title: 'Software Engineering',
    chichewaTitle: 'Software Engineering: SDLC, Agile, Clean Code & CI/CD',
    tagline: 'Momwe magulu a akadaulo amapangira software yokhalitsa kuchokera pa idea mpaka production.',
    description: 'Phunzirani SDLC, Agile sprints, requirements gathering, modular design, code reviews, ndi CI/CD pipelines.',
    icon: 'bi-kanban',
    sandboxType: 'javascript',
    estimatedHours: 22,
    level: 'Professional',
    lessonSlug: 'sdlc-clean-architecture',
    lessonTitle: 'SDLC, Agile Sprints & Modular Clean Code',
    intro: 'Software Engineering si kungolemba code yomwe imagwira ntchito lero; ndi kulemba code yomwe gulu lina lingathe kumvetsa, kuyesa, ndi kukonza pakatha zaka ziwiri.',
    objectives: ['Kumvetsa SDLC phases.', 'Kugwiritsa ntchito Single Responsibility Principle.'],
    explanationSections: [{ heading: 'Agile Iterative Delivery', body: 'M’malo modikira miyezi 12 musanawonetse kasitomala chilichonse, Agile imagwira ntchito m’masabata 1–2 (sprints) ndi kuwonetsa zotsatira zokhazikika.' }],
    terminology: [{ term: 'CI/CD', english: 'Continuous Integration / Continuous Deployment', chichewa: 'Makina omwe amayesa lint, tests, ndi build yokha nthawi iliyonse mukasankha git push.' }],
    syntaxNotes: 'Plan -> Design -> Build -> Test -> Deploy -> Monitor',
    codeExample: `// Modular Separation of Concerns
function formatMwk(amount) {
  return "MWK " + Number(amount).toLocaleString("en-US");
}
function createInvoiceLine(item, qty, unitPrice) {
  return { item, total: formatMwk(qty * unitPrice) };
}
console.log(createInvoiceLine("Hosting Year 1", 1, 120000));`,
    lineByLine: [{ line: 'function formatMwk(amount)', meaning: 'Single-purpose helper function yosavuta kugwiritsanso ntchito.' }],
    expectedOutput: `{ item: "Hosting Year 1", total: "MWK 120,000" }`,
    demoTitle: 'Code Review Checklist',
    demoCode: `console.log(["Clear names", "Zero duplicated logic", "Error handling", "Tests included"]);`,
    mistakes: ['Kuyamba coding popanda kufunsa kasitomala zofunika zenizeni (requirements).'],
    troubleshoot: [{ symptom: 'Scope creep (kasitomala akungowonjezera zinthu pa budget yomweyo)', cause: 'Palibe written scope definition.', fix: 'Fotokozani scope doc ndi change-request process musanayambe.' }],
    exercisePrompt: 'Lembani modular function calculateVat(amount, rate = 0.165).',
    exerciseSolution: `const calculateVat = (a, r = 0.165) => Math.round(a * r); console.log(calculateVat(100000));`,
    quizQuestion: 'Kodi CI/CD imathandiza bwanji magulu a software?',
    quizOptions: ['Imachotsa Git', 'Imayesa build, lint, ndi automated tests musanatumize ku production', 'Imasintha passwords'],
    quizCorrectIndex: 1,
    quizExplanation: 'CI/CD imaletsa broken builds kufika pa live users.',
    capstoneTitle: 'Project Engineering Plan',
    capstoneScenario: 'Konzani Agile sprint backlog ya Softkhlome Academy.',
    relatedCourses: ['version-control', 'software-testing', 'full-stack-web-development'],
    sourceIds: ['odin', 'freecodecamp', 'git-docs'],
    references: [{ label: 'The Odin Project Engineering Practices', url: 'https://www.theodinproject.com/', type: 'Research Reference (Non-Commercial)' }]
  }),

  // 15. Software Testing
  buildCsCourse({
    slug: 'software-testing',
    title: 'Software Testing',
    chichewaTitle: 'Software Testing: Unit, Integration & Edge-Case Assertions',
    tagline: 'Kutsimikizira kuti pulogalamu yanu siyisweka ikagwiritsidwa ntchito ndi makasitomala.',
    description: 'Phunzirani Testing Pyramid (Unit, Integration, E2E), writing assertions, edge cases, ndi regression prevention.',
    icon: 'bi-check2-circle',
    sandboxType: 'javascript',
    estimatedHours: 18,
    level: 'Intermediate',
    lessonSlug: 'unit-testing-assertions',
    lessonTitle: 'Unit Testing, Assertions & Boundary Edge Cases',
    intro: 'Software testing imatsimikizira kuti code yanu imayankha moyenera—kuphatikizapo pamene munthu walemba zero, nambala yosayenera, kapena mawu opanda kanthu.',
    objectives: ['Kulemba unit test assertions.', 'Kuyesa edge cases (0, negative, null).'],
    explanationSections: [{ heading: 'Testing Pyramid', body: 'Unit tests zambiri zothamanga pansi, Integration tests pakati, ndi End-to-End (E2E) tests zochepa zofunikira pamwamba.' }],
    terminology: [{ term: 'Assertion', english: 'Test Assertion', chichewa: 'Chitsimikizo chakuti actual output ikufanana ndendende ndi expected output.' }],
    syntaxNotes: 'if (actual !== expected) throw new Error(...)',
    codeExample: `function calculatePass(score) {
  if (typeof score !== "number" || score < 0 || score > 100) return "Invalid";
  return score >= 50 ? "Pass" : "Fail";
}

function assertEqual(actual, expected, testName) {
  if (actual === expected) console.log("PASS:", testName);
  else console.error("FAIL:", testName, "expected", expected, "got", actual);
}

assertEqual(calculatePass(50), "Pass", "Boundary 50 passes");
assertEqual(calculatePass(49), "Fail", "Boundary 49 fails");
assertEqual(calculatePass(-5), "Invalid", "Negative score rejected");`,
    lineByLine: [{ line: 'assertEqual(calculatePass(50), "Pass", ...)', meaning: 'Imayesa boundary value ya 50.' }],
    expectedOutput: `PASS: Boundary 50 passes\nPASS: Boundary 49 fails\nPASS: Negative score rejected`,
    demoTitle: 'Regression Check',
    demoCode: `console.log("Running 3 automated assertions -> 100% passed");`,
    mistakes: ['Kuyesa "happy path" yokha popanda kuyesa invalid inputs kapena boundary numbers (0, 49, 50, 100).'],
    troubleshoot: [{ symptom: 'Bug yomwe inakonzedwa kale yabwereranso', cause: 'Palibe regression test.', fix: 'Lembani unit test pa bug iliyonse yomwe mwakonza.' }],
    exercisePrompt: 'Onjezerani assertion yoyesa calculatePass(105) === "Invalid".',
    exerciseSolution: `assertEqual(calculatePass(105), "Invalid", "Score > 100 rejected");`,
    quizQuestion: 'Ndi mtundu uti wa test womwe umayesa function imodzi payokha?',
    quizOptions: ['Unit Test', 'Manual UI Test', 'DNS Test'],
    quizCorrectIndex: 0,
    quizExplanation: 'Unit tests zimayesa function kapena module imodzi yokha mwachangu.',
    capstoneTitle: 'Invoice Calculator Test Suite',
    capstoneScenario: 'Lembani unit tests 5 za discount ndi VAT calculations.',
    relatedCourses: ['software-engineering', 'javascript', 'python'],
    sourceIds: ['playwright-docs', 'freecodecamp', 'mdn'],
    references: [{ label: 'freeCodeCamp Quality Assurance Curriculum', url: 'https://www.freecodecamp.org/learn/', type: 'Research Reference' }]
  }),

  // 16. Version Control
  buildCsCourse({
    slug: 'version-control',
    title: 'Version Control (Git & GitHub)',
    chichewaTitle: 'Git & GitHub: Commits, Branches, Merge Conflicts & PRs',
    tagline: 'Kusunga mbiri ya code yanu ndi kugwira ntchito pamodzi ndi ma developers ena.',
    description: 'Phunzirani git init, status, add, commit, branching, merging, kuthetsa merge conflicts, ndi GitHub Pull Requests.',
    icon: 'bi-git',
    sandboxType: 'javascript',
    estimatedHours: 16,
    level: 'Beginner',
    lessonSlug: 'git-workflow-branches',
    lessonTitle: 'Git Workflow: Commits, Feature Branches & Pull Requests',
    intro: 'Git imateteza ntchito yanu. M’malo mosunga ma folders monga final_v1, final_v2, final_REAL, Git imasunga snapshot iliyonse (commit) ndi kulola gulu kupanga features pa branches zosiyana.',
    objectives: ['Kugwiritsa ntchito git status, add, commit, ndi push.', 'Kumvetsa feature branches ndi Pull Requests.'],
    explanationSections: [{ heading: '3 States of Git', body: 'Working Directory (zomwe mwasintha) -> Staging Area (git add) -> Repository History (git commit).' }],
    terminology: [{ term: 'Branch', english: 'Git Branch', chichewa: 'Mzere wosiyana wachitukuko womwe umalola kupanga feature popanda kusokoneza main code.' }],
    syntaxNotes: 'git checkout -b feat/login -> git add . -> git commit -m "Add login"',
    codeExample: `const gitCommands = [
  { cmd: "git init", purpose: "Kuyambitsa Git repository yatsopano" },
  { cmd: "git status", purpose: "Kuona ma files amene asintha" },
  { cmd: "git add .", purpose: "Kuika zosintha mu Staging Area" },
  { cmd: "git commit -m 'Add Chichewa quiz'", purpose: "Kusunga snapshot mu history" },
  { cmd: "git checkout -b feat/academy", purpose: "Kupanga branch yatsopano" }
];
gitCommands.forEach(c => console.log(c.cmd + " -> " + c.purpose));`,
    lineByLine: [{ line: 'git commit -m ...', meaning: 'Imasunga snapshot yokhala ndi uthenga womveka.' }],
    expectedOutput: `git init -> Kuyambitsa Git repository yatsopano\n...`,
    demoTitle: 'Resolving Merge Conflicts',
    demoCode: `console.log("1. Open conflicted file -> 2. Choose valid code -> 3. Remove <<< === >>> markers -> 4. git add & commit");`,
    mistakes: ['Kuika node_modules/ kapena .env secrets mkati mwa Git commit (nthawi zonse ikani mu .gitignore!).'],
    troubleshoot: [{ symptom: 'Push rejected because remote contains work', cause: 'Anthu ena anatumiza commits ku GitHub.', fix: 'Yendetsani git pull --rebase origin main kenako git push.' }],
    exercisePrompt: 'Lembani commit message yoyera ya kusintha kwa navbar.',
    exerciseSolution: `console.log('git commit -m "Add Learn Academy link to navigation bar"');`,
    quizQuestion: 'Ndi file iti yomwe imauza Git kuti isatenge node_modules kapena .env files?',
    quizOptions: ['package.json', '.gitignore', 'README.md'],
    quizCorrectIndex: 1,
    quizExplanation: '.gitignore imaletsa ma files a local secrets ndi build artifacts kulowa mu Git.',
    capstoneTitle: 'Team PR Workflow',
    capstoneScenario: 'Fotokozani sitepe ndi sitepe kuchoka pa git branch mpaka GitHub Pull Request review.',
    relatedCourses: ['software-engineering', 'software-testing', 'full-stack-web-development'],
    sourceIds: ['git-docs', 'github-docs', 'odin'],
    references: [{ label: 'Git Official Documentation', url: 'https://git-scm.com/doc', type: 'Technical Reference (GPLv2)' }, { label: 'GitHub Docs', url: 'https://docs.github.com/', type: 'Technical Reference (CC BY 4.0)' }]
  }),

  // 17. Data Structures and Algorithms (Combined Intensive)
  buildCsCourse({
    slug: 'dsa',
    title: 'Data Structures & Algorithms',
    chichewaTitle: 'DSA Intensive: Trees, Dynamic Programming & Interviews',
    tagline: 'Kuphatikiza Algorithms ndi Data Structures pa mayeso a ntchito za engineering.',
    description: 'Phunzirani Two Pointers, Sliding Window, Hash Maps, Recursion, Trees, BFS/DFS, ndi Dynamic Programming.',
    icon: 'bi-braces-asterisk',
    sandboxType: 'python',
    estimatedHours: 38,
    level: 'Advanced',
    lessonSlug: 'sliding-window-dp',
    lessonTitle: 'Two Pointers, Sliding Window & Memoization (DP)',
    intro: 'DSA Intensive imakukonzekeretsani ma technical interviews a makampani akuluakulu ndi kupanga software yothamanga kwambiri.',
    objectives: ['Kugwiritsa ntchito Sliding Window kupeza maximum sum mu O(n).', 'Kumvetsa Memoization mu Dynamic Programming.'],
    explanationSections: [{ heading: 'Memoization (Caching Results)', body: 'M’malo mowerengera Fibonacci kapena njira yofanana maulendo mamiliyoni mu recursion, memoization imasunga yankho lomwe lapezedwa kale mu dictionary.' }],
    terminology: [{ term: 'Memoization', english: 'Top-Down Dynamic Programming', chichewa: 'Kusunga mayankho a sub-problems mu dictionary kuti asabwerezedwenso.' }],
    syntaxNotes: 'memo = {}; if n in memo: return memo[n]',
    codeExample: `memo = {}
def fib(n):
    if n <= 1:
        return n
    if n in memo:
        return memo[n]
    memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]

print("Fibonacci(10):", fib(10))
print("Fibonacci(25):", fib(25))`,
    lineByLine: [{ line: 'if n in memo: return memo[n]', meaning: 'Imapewa kubwerezabwereza computation yofanana, kutsitsa nthawi kuchoka ku O(2^n) mpaka O(n).' }],
    expectedOutput: `Fibonacci(10): 55\nFibonacci(25): 75025`,
    demoTitle: 'Sliding Window Max Sales',
    demoCode: `sales = [4000, 9000, 2000, 12000, 5000]\nprint("Best 2-day sum:", max([sales[i]+sales[i+1] for i in range(4)]))`,
    mistakes: ['Recursion yopanda base case (if n <= 1), zomwe zimabweretsa Maximum recursion depth exceeded.'],
    troubleshoot: [{ symptom: 'RecursionError', cause: 'Base case palibe kapena siifikidwa.', fix: 'Tsimikizirani kuti base case ikukwaniritsidwa pa gawo lirilonse.' }],
    exercisePrompt: 'Werengerani fib(15) pogwiritsa ntchito memoization function pamwambapa.',
    exerciseSolution: `print(fib(15))`,
    quizQuestion: 'Chifukwa chiyani Memoization imafulumizitsa Fibonacci recursion?',
    quizOptions: ['Imachotsa base case', 'Imasunga zotsatira za sub-problems mu memory kuti isawerengerenso', 'Imayenda mu CSS'],
    quizCorrectIndex: 1,
    quizExplanation: 'Memoization imasandutsa O(2^n) kukhala O(n).',
    capstoneTitle: 'Optimal Delivery Route Planner',
    capstoneScenario: 'Pezani max profit / shortest path pogwiritsa ntchito memoization.',
    relatedCourses: ['algorithms', 'data-structures', 'python'],
    sourceIds: ['cs50', 'freecodecamp', 'python-docs'],
    references: [{ label: 'freeCodeCamp JS Algorithms & Data Structures', url: 'https://www.freecodecamp.org/learn/', type: 'Research Reference' }]
  }),

  // 18. Artificial Intelligence Fundamentals
  buildCsCourse({
    slug: 'ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    chichewaTitle: 'Artificial Intelligence: Machine Learning, Neural Nets & Ethics',
    tagline: 'Mmene AI imagwirira ntchito pa zaulimi, zaumoyo, ndi maphunziro ku Malawi.',
    description: 'Phunzirani Supervised vs Unsupervised Learning, Linear Regression intuition, Neural Networks, LLMs, ndi Responsible AI Ethics.',
    icon: 'bi-stars',
    sandboxType: 'python',
    estimatedHours: 24,
    level: 'Advanced',
    lessonSlug: 'ml-neural-basics',
    lessonTitle: 'Machine Learning, Linear Prediction & Responsible AI',
    intro: 'Artificial Intelligence (AI) ndi sayansi yophunzitsa makina kuona machitidwe (patterns) kuchokera ku deta ndi kupanga zisankho kapena ma predictions. Ku Malawi, AI ingathandize kulosera matenda a mbeu kapena nyengo.',
    objectives: ['Kusiyanitsa Rule-Based Code vs Machine Learning.', 'Kumvetsa Training Data, Weights, Bias, ndi AI Ethics.'],
    explanationSections: [
      { heading: 'Kodi Machine Learning imaphunzira bwanji?', body: 'Mu traditional code timalemba malamulo pamanja. Mu Machine Learning timapereka zitsanzo zambiri (training data) ndipo model imapeza weights zomwe zikugwirizana ndi deta.' },
      { heading: 'Responsible AI & Bias', body: 'Ngati deta yophunzitsira ilibe chitsanzo cha alimi a ku Malawi kapena mawu a Chichewa, AI idzapanga zolakwika. Chifukwa chake deta yoyera komanso yophatikiza anthu onse ndi yofunika.' }
    ],
    terminology: [
      { term: 'Supervised Learning', english: 'Supervised ML', chichewa: 'Kuphunzitsa model pogwiritsa ntchito deta yokhala ndi mayankho olondola (labels).' },
      { term: 'Hallucination / Bias', english: 'LLM Hallucination & Bias', chichewa: 'Pamene AI imatulutsa yankho lomveka bwino koma losalondola—choncho munthu ayenera kutsimikizira.' }
    ],
    syntaxNotes: 'prediction = weight * feature + bias',
    codeExample: `# Chitsanzo cha Linear Prediction: Kulosera Matumba a Chimanga kuchokera pa Mahekitala
weight = 42   # Avareji ya matumba pa hekitala imodzi
bias = 5      # Maziko

for mahekitala in [1, 2, 3, 5]:
    zokolola = weight * mahekitala + bias
    print(f"Mahekitala {mahekitala} -> Zokolola zoyembekezeredwa: {zokolola} matumba")`,
    lineByLine: [{ line: 'zokolola = weight * mahekitala + bias', meaning: 'Linear model equation y = mx + b yomwe ili maziko a regression ndi neural networks.' }],
    expectedOutput: `Mahekitala 1 -> Zokolola zoyembekezeredwa: 47 matumba\nMahekitala 2 -> Zokolola zoyembekezeredwa: 89 matumba\nMahekitala 3 -> Zokolola zoyembekezeredwa: 131 matumba\nMahekitala 5 -> Zokolola zoyembekezeredwa: 215 matumba`,
    demoTitle: 'Simple Threshold Classifier',
    demoCode: `def classify_soil(moisture):\n    return "Thirani madzi" if moisture < 30 else "Chinyontho chili bwino"\nprint(classify_soil(22))`,
    mistakes: ['Kudalira mayankho a AI popanda kuyesa ndi verifiable sources (human-in-the-loop verification).'],
    troubleshoot: [{ symptom: 'Model ikupanga zolakwika pa real-world users', cause: 'Training data siikufanana ndi anthu enieni kapena ili ndi overfitting.', fix: 'Sonkhanitsani deta yoyenera (train/test split) ndi kupewa bias.' }],
    exercisePrompt: 'Sinthani weight kukhala 48 pa mbewu yabwino ndi kuwerengera mahekitala 4.',
    exerciseSolution: `print(48 * 4 + 5)`,
    quizQuestion: 'Ndi mtundu uti wa Machine Learning womwe umaphunzitsidwa ndi deta yokhala ndi mayankho olondola (labeled examples)?',
    quizOptions: ['Supervised Learning', 'Unsupervised Clustering', 'HTML Parsing'],
    quizCorrectIndex: 0,
    quizExplanation: 'Supervised Learning imagwiritsa ntchito labeled pairs (input -> expected output).',
    capstoneTitle: 'Maize Yield Advisor Prototype',
    capstoneScenario: 'Lembani decision + linear estimator yothandiza alimi ku Lilongwe.',
    relatedCourses: ['python', 'algorithms', 'data-structures'],
    sourceIds: ['scikit-learn', 'python-docs', 'freecodecamp'],
    references: [{ label: 'freeCodeCamp Machine Learning & Data Analysis', url: 'https://www.freecodecamp.org/learn/', type: 'Research Reference' }]
  })
]
