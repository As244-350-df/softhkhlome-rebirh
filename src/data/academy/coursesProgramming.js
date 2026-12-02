import { createCourse, createLesson } from './curriculumSchema.js'

export const PROGRAMMING_COURSES = [
  // 1. JAVASCRIPT
  createCourse({
    slug: 'javascript',
    category: 'programming',
    title: 'JavaScript',
    chichewaTitle: 'JavaScript: Kuyambira Oyamba mpaka Ukadaulo',
    tagline: 'Chilankhulo chofunikira kwambiri chopangira mawebusayiti ogwira ntchito ndi ma app.',
    description:
      'Phunzirani JavaScript kuyambira variables, loops, ndi functions mpaka closures, asynchronous fetch APIs, ndi kapangidwe ka mawebusayiti akuluakulu.',
    icon: 'bi-filetype-js',
    sandboxType: 'javascript',
    estimatedHours: 36,
    prerequisites: ['Basic Computer Literacy', 'HTML & CSS Basics (zothandiza)'],
    objectives: [
      'Kulemba ndi kumvetsa JavaScript syntax, variables (let/const), ndi data types.',
      'Kugwiritsa ntchito conditionals, loops, arrays, ndi objects pokonza deta ya bizinesi.',
      'Kumvetsa scope, closures, prototypes, ndi functional array methods (map, filter, reduce).',
      'Kugwiritsa ntchito Promises ndi async/await polankhula ndi ma API ndi seva.'
    ],
    relatedCourses: ['typescript', 'react', 'nodejs', 'html'],
    sourceIds: ['mdn', 'freecodecamp', 'w3schools'],
    capstoneProject: {
      title: 'Dongosolo Loyendetsa Sitolo ya ku Lilongwe (MWK POS Ledger)',
      scenario:
        'Pangani pulogalamu ya JavaScript yomwe imathandiza mwini sitolo ku Lilongwe kulemba katundu, kuwerengera mtengo wonse mu MWK, kupereka discount ya 10% kwa makasitomala amene agula zoposa MWK 50,000, ndikupeza katundu amene watsala pang’ono kutha.',
      requirements: [
        'Gwiritsani ntchito array ya objects kusunga katundu (dzina, mtengoMwk, chiwerengero).',
        'Lembani function yowerengera total ndi discount pogwiritsa ntchito reduce().',
        'Sankhani katundu wocheperapo 5 mu sitolo pogwiritsa ntchito filter().',
        'Onetsani lipoti lokonzeka mu console kapena DOM.'
      ],
      deliverables: ['inventory.js module', 'Discount calculation unit check', 'Formatted MWK summary output']
    },
    modules: [
      {
        id: 'js-beginner',
        tier: 'Beginner',
        title: 'Gawo 1: Oyamba — Variables, Data Types & Control Flow',
        lessons: [
          createLesson({
            slug: 'variables',
            title: 'Kodi JavaScript Variable ndi chiyani?',
            level: 'Beginner',
            duration: '20 min',
            sandboxType: 'javascript',
            introduction:
              'A variable ndi dzina limene timagwiritsa ntchito posungira deta yomwe pulogalamu ingafune kugwiritsa ntchito kapena kusintha pambuyo pake. Poyamba kulemba mapulogalamu mu JavaScript, kumvetsa variables ndiko khomo loyambira.',
            objectives: [
              'Kusiyanitsa pakati pa let, const, ndi var.',
              'Kusunga mitundu ya deta monga Strings, Numbers, ndi Booleans.',
              'Kuwonetsa zotsatira pa screen pogwiritsa ntchito console.log().'
            ],
            prerequisites: ['Palibe — mutha kuyamba popanda luso lakale la coding'],
            explanationSections: [
              {
                heading: 'Chifukwa chiyani timafunikira Variables?',
                body: 'Taganizirani bokosi losungiramo zinthu m’sitolo lomwe mwalilemba dzina kunja kuti "Shuga" kapena "Mtengo". Mu kompyuta, memory ili ngati mashelefu ambiri; variable imatipatsa dzina losavuta lomwe limaloza ku malo amene tasungamo nambala kapena mawu.'
              },
              {
                heading: 'let vs const mu Modern JavaScript',
                body: 'Timagwiritsa ntchito const ngati mtengo wake sudzasintha (monga dzina la dziko "Malawi" kapena msonkho wa VAT 0.165), ndipo timagwiritsa ntchito let ngati mtengo wake ukhoza kusintha nthawi ina (monga ndalama zomwe kasitomala wapereka kapena zaka za wophunzira). Pewani var chifukwa ikhoza kubweretsa zolakwika za scope.'
              }
            ],
            terminology: [
              { term: 'Variable', english: 'Variable (Named storage)', chichewa: 'Malo otchulidwa dzina osungira deta mu memory.' },
              { term: 'String', english: 'String (Text data)', chichewa: 'Mawu kapena zilembo zokhala mkati mwa quotes (" " kapena \' \').' },
              { term: 'Number', english: 'Number (Numeric type)', chichewa: 'Manambala ophatikizapo ma integer ndi ma decimal.' },
              { term: 'const / let', english: 'Block-scoped declarations', chichewa: 'Mawu ofotokozera variable yosasinthika (const) kapena yosinthika (let).' }
            ],
            syntaxNotes: 'let dzinaLaVariable = mtengo; — Gwiritsani ntchito camelCase (mwachitsanzo: mtengoWonse) ndipo osayamba ndi nambala.',
            codeExample: `const dziko = "Malawi";
let dzina = "Brian";
let zaka = 22;
let ndiWophunzira = true;

console.log(dzina);
console.log(zaka);
console.log("Wachokera ku " + dziko + ", ali ndi zaka " + zaka);`,
            lineByLine: [
              { line: 'const dziko = "Malawi";', meaning: 'Imapanga variable yosasinthika yotchedwa dziko ndikuyikamo string "Malawi".' },
              { line: 'let dzina = "Brian";', meaning: 'Imapanga variable yosinthika dzina ndikuyikamo mawu akuti "Brian".' },
              { line: 'let zaka = 22;', meaning: 'Imasunga nambala 22 (osati string chifukwa ilibe quotes) mu zaka.' },
              { line: 'let ndiWophunzira = true;', meaning: 'Imasunga Boolean (true kapena false).' },
              { line: 'console.log(dzina);', meaning: 'Imalemba mtengo wa dzina mu console.' }
            ],
            expectedOutput: `Brian
22
Wachokera ku Malawi, ali ndi zaka 22`,
            practicalDemo: {
              scenarioTitle: 'Kuwerengera Ndalama za Makasitomala ku Limbe Market',
              steps: [
                'Sungani mtengo wa thumba la chimanga mu const mtengoThumba.',
                'Sungani matumba amene kasitomala akugula mu let chiwerengero.',
                'Werengerani ndalama zonse mu let ndalamaZonse ndikuwonetsa mu console.'
              ],
              code: `const mtengoThumba = 45000;
let chiwerengero = 3;
let ndalamaZonse = mtengoThumba * chiwerengero;
console.log("Mtengo wonse ndi MWK " + ndalamaZonse);`
            },
            commonMistakes: [
              'Kuyesa kusintha mtengo wa const variable, zomwe zimabweretsa TypeError.',
              'Kuiwala quotes pa strings (monga let mzinda = Lilongwe; m’malo mwa "Lilongwe").',
              'Kulemba variable yoyamba ndi nambala kapena space (monga let 1dzina).'
            ],
            troubleshooting: [
              { symptom: 'TypeError: Assignment to constant variable', cause: 'Mukuyesa kusintha variable ya const.', fix: 'Sinthani const kukhala let ngati mtengowo udzasintha.' },
              { symptom: 'ReferenceError: Lilongwe is not defined', cause: 'Mwalemba mawu opanda quotes.', fix: 'Ikani quotes: "Lilongwe".' }
            ],
            exercises: [
              {
                prompt: 'Pangani variables atatu: mzinda ("Mzuzu"), nyengo ("Yozizira"), ndi kutentha (19). Onetsani mu console.',
                solution: `const mzinda = "Mzuzu";\nlet nyengo = "Yozizira";\nlet kutentha = 19;\nconsole.log(mzinda, nyengo, kutentha);`
              }
            ],
            quiz: [
              {
                question: 'Ndi keyword iti yomwe tiyenera kugwiritsa ntchito ngati mtengo wa variable sudzasintha?',
                options: ['var', 'let', 'const', 'static'],
                correctIndex: 2,
                explanation: 'const imateteza variable kuti isapatsidwenso mtengo wina pambuyo pake.'
              },
              {
                question: 'Kodi console.log(typeof 22) imatulutsa chiyani?',
                options: ['"string"', '"number"', '"integer"', '"boolean"'],
                correctIndex: 1,
                explanation: 'Mu JavaScript, manambala onse wamba ali ndi mtundu wa "number".'
              }
            ],
            assessment: {
              title: 'Kuyesa kwa Kusintha Mtengo wa Katundu',
              prompt: 'Lembani script yomwe imasunga mtengo woyambirira wa foni (MWK 185,000), ikuchotsa discount ya MWK 15,000, ndi kutulutsa mtengo watsopano.',
              passingCriteria: ['Gwiritsani ntchito const pa discount', 'Gwiritsani ntchito let pa mtengo', 'Tulutsani zotsatira zolondola 170000']
            },
            furtherReading: ['MDN: Storing the information you need — Variables'],
            references: [
              { label: 'MDN Web Docs: let & const Declarations', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let', type: 'Technical Reference (CC BY-SA 2.5)' }
            ]
          }),
          createLesson({
            slug: 'control-flow',
            title: 'Zisankho ndi Ma Loop (if/else, for, while)',
            level: 'Beginner',
            duration: '25 min',
            sandboxType: 'javascript',
            introduction:
              'Mapulogalamu amafunika kupanga zisankho (ngati izi zachitika, chita ichi) komanso kubwereza ntchito zina mowirikiza. Mu phunziro lino tikuphunzira if/else ndi loops.',
            objectives: [
              'Kulemba if, else if, ndi else poyerekeza manambala ndi mawu.',
              'Kugwiritsa ntchito === (strict equality) m’malo mwa ==.',
              'Kuyendetsa for loop ndi while loop.'
            ],
            prerequisites: ['JavaScript Variables & Data Types'],
            explanationSections: [
              {
                heading: 'Kupanga Zisankho ndi if / else',
                body: 'Mwachitsanzo, pa masukulu a ku Malawi, ngati wophunzira wapeza 75 kapena kuposerapo, wapambana bwino (Distinction). Tikhoza kulemba lamuloli mu JavaScript pogwiritsa ntchito if ndi else if.'
              },
              {
                heading: 'Kubwereza Ntchito ndi for Loop',
                body: 'M’malo molemba console.log() maulendo 100, for loop imalola kompyuta kuyendera mndandanda kapena kuwerenga kuchoka pa 1 mpaka 100 mwachangu.'
              }
            ],
            terminology: [
              { term: 'Conditional', english: 'Conditional Statement', chichewa: 'Lamulo loyang’ana ngati chinthu chili choona (true) musanachite kanthu.' },
              { term: 'Loop / Iteration', english: 'Loop', chichewa: 'Kubwereza mzere wa code mpaka cholinga chikwaniritsidwe.' },
              { term: 'Strict Equality (===)', english: 'Strict Equality', chichewa: 'Kuyerekeza mtengo komanso mtundu wake (number vs string).' }
            ],
            syntaxNotes: 'for (let i = 1; i <= 5; i++) { ... } — imayamba ndi 1, imayang’ana ngati i <= 5, ndipo imawonjezera 1 pa gawo lirilonse.',
            codeExample: `const mphambu = 82;

if (mphambu >= 75) {
  console.log("Distinction - Mwachita bwino kwambiri!");
} else if (mphambu >= 50) {
  console.log("Pass - Mwapambana.");
} else {
  console.log("Yambiraninso kuyesa.");
}

for (let i = 1; i <= 3; i++) {
  console.log("Kalasi nambala " + i);
}`,
            lineByLine: [
              { line: 'if (mphambu >= 75)', meaning: 'Imayang’ana ngati mphambu ndi 75 kapena kuposerapo.' },
              { line: 'else if (mphambu >= 50)', meaning: 'Ngati yoyamba inali yabodza, imayang’ana ngati ili 50 mpaka 74.' },
              { line: 'for (let i = 1; i <= 3; i++)', meaning: 'Imabwereza zinthu zitatu: i = 1, i = 2, ndipo i = 3.' }
            ],
            expectedOutput: `Distinction - Mwachita bwino kwambiri!
Kalasi nambala 1
Kalasi nambala 2
Kalasi nambala 3`,
            practicalDemo: {
              scenarioTitle: 'Kuwerengera Ngongole ya Soya kwa Alimi',
              steps: ['Yendani pa alimi 4 ndi for loop.', 'Onani aliyense amene wabweretsa matumba oposa 10.'],
              code: `const matumba = [8, 15, 22, 5];
for (let i = 0; i < matumba.length; i++) {
  if (matumba[i] >= 10) {
    console.log("Mlimi #" + (i + 1) + " ali ndi bonus (" + matumba[i] + " matumba)");
  }
}`
            },
            commonMistakes: [
              'Kulemba = (assignment) m’malo mwa === mkati mwa if(...).',
              'Kupanga infinite loop poiwala kuwonjezera i++ mu while loop.'
            ],
            troubleshooting: [
              { symptom: 'Browser ikukana kuyankha (Infinite Loop)', cause: 'Condition ya loop sikutha kukhala false.', fix: 'Onetsetsani kuti counter ikusintha pa loop iliyonse.' }
            ],
            exercises: [
              {
                prompt: 'Lembani for loop yomwe imatulutsa manambala a even okha kuyambira 2 mpaka 10.',
                solution: `for (let n = 2; n <= 10; n += 2) {\n  console.log(n);\n}`
              }
            ],
            quiz: [
              {
                question: 'Ndi chifukwa chiyani === ndi yabwino kuposa == mu JavaScript?',
                options: ['Imayenda mwachangu zokha', 'Imayerekeza mtengo ndi mtundu wake pamodzi', 'Imasunga ma strings okha', 'Imalowa m’malo mwa for loop'],
                correctIndex: 1,
                explanation: '=== imapewa kusokoneza nambala 5 ndi mawu "5".'
              }
            ],
            assessment: {
              title: 'Calculator ya Misonkho ya Mzinda',
              prompt: 'Lembani if/else yomwe imasankha mtengo wa taxi malinga ndi mtunda (<=5km: MWK 2500, >5km: MWK 5000).',
              passingCriteria: ['If/else yolondola', 'Zotsatira mu MWK']
            },
            furtherReading: ['MDN: Making decisions in your code — conditionals'],
            references: [
              { label: 'MDN Web Docs: Control flow and error handling', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling', type: 'Technical Reference' }
            ]
          })
        ]
      },
      {
        id: 'js-intermediate',
        tier: 'Intermediate',
        title: 'Gawo 2: Apakati — Functions, Arrays & Objects',
        lessons: [
          createLesson({
            slug: 'functions',
            title: 'Functions ndi Arrow Functions mu JavaScript',
            level: 'Intermediate',
            duration: '25 min',
            sandboxType: 'javascript',
            introduction:
              'Function ndi gulu la code lomwe limagwira ntchito imodzi yodziwika ndipo mungaliitanenso nthawi iliyonse popanda kubwereza kulemba code yomweyo.',
            objectives: ['Kulemba function declarations ndi arrow functions (=>).', 'Kupereka parameters ndi kubweza zotsatira ndi return.'],
            prerequisites: ['Variables & Control Flow'],
            explanationSections: [
              {
                heading: 'Parameters ndi Return Value',
                body: 'Monga makina ogayira chimanga amalandira chimanga (parameter) nkupereka ufa (return value), function imalandira deta nkubweza zotsatira zokonzedwa.'
              }
            ],
            terminology: [
              { term: 'Parameter', english: 'Function Parameter', chichewa: 'Dzina la deta yomwe function ikuyembekezera kulandira.' },
              { term: 'Return', english: 'Return statement', chichewa: 'Imamaliza function ndikutumiza zotsatira kunja.' }
            ],
            syntaxNotes: 'const werengera = (a, b) => a + b;',
            codeExample: `function perekaMoni(dzina, mzinda) {
  return "Moni " + dzina + " wa ku " + mzinda + "!";
}

const werengeraVat = (mtengo) => mtengo * 1.165;

console.log(perekaMoni("Chisomo", "Blantyre"));
console.log("Mtengo ndi VAT: MWK " + Math.round(werengeraVat(10000)));`,
            lineByLine: [
              { line: 'function perekaMoni(dzina, mzinda)', meaning: 'Imapanga function yotchedwa perekaMoni yokhala ndi parameters awiri.' },
              { line: 'const werengeraVat = (mtengo) => mtengo * 1.165;', meaning: 'Arrow function yachidule yomwe imawonjezera VAT ya 16.5%.' }
            ],
            expectedOutput: `Moni Chisomo wa ku Blantyre!
Mtengo ndi VAT: MWK 11650`,
            practicalDemo: {
              scenarioTitle: 'Kuwerengera Malipiro a Maola Ogwira Ntchito',
              steps: ['Pangani arrow function yowerengera malipiro kuchokera pa maola ndi mtengo pa ola.'],
              code: `const lipira = (maola, paOla = 2500) => maola * paOla;\nconsole.log("Malipiro: MWK " + lipira(8));`
            },
            commonMistakes: ['Kuiwala return mkati mwa curly braces { }, zomwe zimabweza undefined.'],
            troubleshooting: [{ symptom: 'Function ikubweza undefined', cause: 'Palibe mawu akuti return.', fix: 'Onjezani return patsogolo pa zotsatira.' }],
            exercises: [{ prompt: 'Lembani arrow function yomwe imasintha USD kukhala MWK (1 USD = 1750 MWK).', solution: `const usdToMwk = (usd) => usd * 1750;\nconsole.log(usdToMwk(20));` }],
            quiz: [{ question: 'Kodi return imachita chiyani mkati mwa function?', options: ['Imasindikiza mu console', 'Imabweza mtengo ndi kuimitsa function', 'Imapanga loop'], correctIndex: 1, explanation: 'return imapereka mtengo kunja kwa function.' }],
            assessment: { title: 'Helper ya Invoice', prompt: 'Lembani function ya calculateTotal(items) yokhala ndi mtengo wa array.', passingCriteria: ['Return value yolondola'] },
            furtherReading: ['MDN: Functions'],
            references: [{ label: 'MDN Web Docs: Arrow function expressions', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions', type: 'Technical Reference' }]
          })
        ]
      },
      {
        id: 'js-advanced',
        tier: 'Advanced',
        title: 'Gawo 3: Apamwamba — Closures, Scope & Async JavaScript',
        lessons: [
          createLesson({
            slug: 'closures',
            title: 'Closures, Lexical Scope ndi Async Promises',
            level: 'Advanced',
            duration: '30 min',
            sandboxType: 'javascript',
            introduction:
              'Closures ndi imodzi mwa mfundo zamphamvu kwambiri mu JavaScript. Imathandiza function yamkati kukumbukira variables za function yakunja ngakhale yakunjayo itatha kuyenda.',
            objectives: ['Kumvetsa lexical scope ndi closure.', 'Kulemba private state pogwiritsa ntchito closures.', 'Kumvetsa Promise ndi async/await.'],
            prerequisites: ['Functions ndi Scope'],
            explanationSections: [
              {
                heading: 'Kodi Closure imagwira ntchito bwanji?',
                body: 'Ngati mupanga function mkati mwa function ina, function yamkatimo imasunga "chikwama" (closure) cha variables zonse za kunja. Izi zimateteza deta monga ndalama za mu akaunti kuti munthu asazisinthe mwachindunji.'
              }
            ],
            terminology: [
              { term: 'Closure', english: 'Closure', chichewa: 'Function yomwe imakumbukira malo omwe inapangidwira ngakhale kunja kwake.' },
              { term: 'Promise', english: 'Promise', chichewa: 'Chonenera kuti zotsatira zikubwera mtsogolo (pending, fulfilled, rejected).' }
            ],
            syntaxNotes: 'function outer() { let count = 0; return () => ++count; }',
            codeExample: `function pangaAkaunti(ndalamaZoyambirira) {
  let ndalama = ndalamaZoyambirira;
  return {
    ika: (zowonjezera) => {
      ndalama += zowonjezera;
      return ndalama;
    },
    onaNdalama: () => ndalama
  };
}

const akauntiYaChisomo = pangaAkaunti(50000);
console.log("Poyamba:", akauntiYaChisomo.onaNdalama());
console.log("Pambuyo poika 25,000:", akauntiYaChisomo.ika(25000));`,
            lineByLine: [
              { line: 'let ndalama = ndalamaZoyambirira;', meaning: 'Variable yobisika (private) mkati mwa pangaAkaunti.' },
              { line: 'ika: (zowonjezera) => ...', meaning: 'Function yamkati yomwe imakumbukira ndalama chifukwa cha closure.' }
            ],
            expectedOutput: `Poyamba: 50000
Pambuyo poika 25,000: 75000`,
            practicalDemo: {
              scenarioTitle: 'Kutalikirana ndi Global Pollution pa Counter ya Makasitomala',
              steps: ['Pangani counter ya makasitomala amene alowa m’sitolo pogwiritsa ntchito closure.'],
              code: `const pangaCounter = () => { let n = 0; return () => ++n; };\nconst tikiti = pangaCounter();\nconsole.log("Tikiti:", tikiti(), tikiti());`
            },
            commonMistakes: ['Kuganiza kuti closure imasunga copy — imasunga reference yeniyeni ya variable.'],
            troubleshooting: [{ symptom: 'Async data ikuwoneka ngati Promise { <pending> }', cause: 'Simunaike await patsogolo pa Promise.', fix: 'Gwiritsani ntchito async function ndi await.' }],
            exercises: [{ prompt: 'Pangani closure ya pangaMultiplier(x) yomwe imabweza function yochulukitsa ndi x.', solution: `const pangaMultiplier = (x) => (y) => x * y;\nconst kawiri = pangaMultiplier(2);\nconsole.log(kawiri(15));` }],
            quiz: [{ question: 'Kodi closure imatithandiza kuchita chiyani?', options: ['Kuchotsa CSS', 'Kuteteza private variables ndi kukumbukira lexical state', 'Kufulumizitsa HTML okha'], correctIndex: 1, explanation: 'Closures zimasunga lexical scope motetezeka.' }],
            assessment: { title: 'Module ya Bank Balance', prompt: 'Wonjezerani method ya cotsa(amount) yomwe imakana ngati ndalama zikuchepa.', passingCriteria: ['No negative balance allowed'] },
            furtherReading: ['MDN: Closures'],
            references: [{ label: 'MDN Web Docs: Closures', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures', type: 'Technical Reference' }]
          })
        ]
      },
      {
        id: 'js-professional',
        tier: 'Professional',
        title: 'Gawo 4: Ukadaulo Wogwira Ntchito — Array Pipelines & Production Architecture',
        lessons: [
          createLesson({
            slug: 'professional-patterns',
            title: 'map, filter, reduce ndi Production Clean Code',
            level: 'Professional',
            duration: '30 min',
            sandboxType: 'javascript',
            introduction:
              'Kwa akadaulo a software, kusintha ma dataset akuluakulu pogwiritsa ntchito map(), filter(), ndi reduce() kumapangitsa code kukhala yoyera, yosalakwika, komanso yosavuta kuyesa.',
            objectives: ['Kukonza deta ya bizinesi ndi map/filter/reduce.', 'Kupewa kusintha deta yoyambirira (immutability).'],
            prerequisites: ['Closures ndi Objects'],
            explanationSections: [
              {
                heading: 'Data Pipeline ya Katundu',
                body: 'M’malo molemba ma loop ataliatali, timagwiritsa ntchito filter() kusankha katundu wogulidwa, map() kuwerengera mtengo wa VAT, ndi reduce() kupeza phindu lonse.'
              }
            ],
            terminology: [
              { term: 'Immutability', english: 'Immutability', chichewa: 'Kusasintha array kapena object yoyambirira mwachindunji, koma kupanga yatsopano.' }
            ],
            syntaxNotes: 'items.filter(x => x.qty > 0).reduce((sum, x) => sum + x.price, 0)',
            codeExample: `const malonda = [
  { dzina: "Chimanga 50kg", mtengo: 45000, gulidwa: 4 },
  { dzina: "Mafuta 2L", mtengo: 11500, gulidwa: 0 },
  { dzina: "Shuga 1kg", mtengo: 3200, gulidwa: 12 }
];

const zogulidwa = malonda.filter((item) => item.gulidwa > 0);
const ndalamaZonse = zogulidwa.reduce((sum, item) => sum + item.mtengo * item.gulidwa, 0);

console.log("Mitundu yogulidwa:", zogulidwa.map((i) => i.dzina));
console.log("Ndalama zonse: MWK " + ndalamaZonse);`,
            lineByLine: [
              { line: 'malonda.filter((item) => item.gulidwa > 0)', meaning: 'Imasankha zinthu zokha zomwe zagulidwa.' },
              { line: 'zogulidwa.reduce(...)', meaning: 'Imawonjezera ndalama zonse zomwe zatuluka mu katundu wogulidwayo.' }
            ],
            expectedOutput: `Mitundu yogulidwa: ["Chimanga 50kg","Shuga 1kg"]
Ndalama zonse: MWK 218400`,
            practicalDemo: {
              scenarioTitle: 'Lipoti la Ophunzira Apamwamba',
              steps: ['Sankhani ophunzira okhala ndi mphambu >= 80 ndi kuwonetsa mayina awo.'],
              code: `const ophunzira = [{n:"Tadala",s:92},{n:"Kondwani",s:68},{n:"Tiwonge",s:85}];\nconsole.log(ophunzira.filter(o => o.s >= 80).map(o => o.n));`
            },
            commonMistakes: ['Kuiwala initial value (0) pa reduce().'],
            troubleshooting: [{ symptom: 'reduce() ikubweza NaN kapena [object Object]', cause: 'Mwayiwala kupereka 0 monga argument yachiwiri ya reduce().', fix: 'Lembani .reduce((acc, cur) => acc + cur.mtengo, 0).' }],
            exercises: [{ prompt: 'Gwiritsani ntchito reduce() kupeza mtengo wapamwamba kwambiri mu [1200, 8500, 4300].', solution: `console.log([1200,8500,4300].reduce((a,b) => Math.max(a,b), 0));` }],
            quiz: [{ question: 'Ndi method iti yomwe imasintha chilichonse mu array kukhala mtundu wina womwewo wa kutalika?', options: ['filter', 'map', 'reduce', 'pop'], correctIndex: 1, explanation: 'map() imabweza array yatsopano yokhala ndi chiwerengero chofanana.' }],
            assessment: { title: 'Pos Analytics Engine', prompt: 'Mangani summary function yokhala ndi totalRevenue, itemCount, ndi topSellingItem.', passingCriteria: ['Pure functions without mutating input array'] },
            furtherReading: ['MDN: Array.prototype.reduce()'],
            references: [{ label: 'MDN Web Docs: Array Methods', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array', type: 'Technical Reference' }]
          })
        ]
      }
    ]
  }),

  // 2. PYTHON
  createCourse({
    slug: 'python',
    category: 'programming',
    title: 'Python',
    chichewaTitle: 'Python: Kuyambira Oyamba mpaka Data & OOP',
    tagline: 'Chilankhulo chosavuta kuwerenga chogwiritsidwa ntchito pa Web APIs, AI, ndi Data Analysis.',
    description:
      'Phunzirani Python 3 kuyambira pa variables ndi loops mpaka dictionaries, functions, object-oriented programming, ndi zida za data mu Malawi.',
    icon: 'bi-filetype-py',
    sandboxType: 'python',
    estimatedHours: 34,
    prerequisites: ['Palibe — yabwino kwambiri kwa oyamba kumene'],
    objectives: [
      'Kumvetsa indentation, variables, strings, lists, ndi dictionaries mu Python 3.',
      'Kulemba reusable functions, loops, ndi conditional logic.',
      'Kupanga classes ndi objects mu Object-Oriented Programming.',
      'Kugwiritsa ntchito Python pokonza deta ya zaulimi, masukulu, ndi mabizinesi.'
    ],
    relatedCourses: ['ai-fundamentals', 'sql', 'javascript', 'algorithms'],
    sourceIds: ['python-docs', 'numpy-docs', 'pandas-docs', 'scipy-docs', 'scikit-learn', 'django-docs', 'playwright-docs', 'freecodecamp', 'cs50', 'w3schools'],
    capstoneProject: {
      title: 'Pulogalamu Yowerengera Zokolola za Alimi ku Kasungu',
      scenario:
        'Pangani Python script yomwe imalandira zokolola za chimanga, soya, ndi mtedza kuchokera kwa alimi, kuwerengera matumba onse, kupeza mlimi wapamwamba, ndi kupanga lipoti mu MWK.',
      requirements: [
        'Gwiritsani ntchito lists ndi dictionaries kusunga mayina ndi matumba.',
        'Pangani function yowerengera mtengo wonse pa mtengo wa thumba.',
        'Onetsani lipoti pogwiritsa ntchito f-strings.'
      ],
      deliverables: ['harvest_report.py', 'Unit calculation checks', 'MWK revenue output']
    },
    modules: [
      {
        id: 'py-beginner',
        tier: 'Beginner',
        title: 'Gawo 1: Oyamba — Variables, Strings & Control Flow',
        lessons: [
          createLesson({
            slug: 'basics-and-variables',
            title: 'Python Variables, f-Strings ndi print()',
            level: 'Beginner',
            duration: '20 min',
            sandboxType: 'python',
            introduction:
              'Python ndi chilankhulo chodziwika chifukwa chosavuta kuwerenga ngati Chichewa kapena Chingerezi wamba. Sichifuna semicolons kapena curly braces, koma chimadalira indentation (malo opumira kumayambiriro kwa mzere).',
            objectives: ['Kulemba variables mu Python.', 'Kugwiritsa ntchito f-strings kuphatikiza mawu ndi manambala.', 'Kumvetsa int, float, str, ndi bool.'],
            prerequisites: ['Palibe'],
            explanationSections: [
              { heading: 'Dynamic Typing mu Python', body: 'Simufunikira kulemba let kapena int; mumangolemba dzina = "Tadala" ndipo Python imadziwa yokha kuti ndi str (string).' }
            ],
            terminology: [
              { term: 'f-string', english: 'Formatted String Literal', chichewa: 'Njira yosavuta yoikira variables mkati mwa string pogwiritsa ntchito f"...{var}".' },
              { term: 'Indentation', english: 'Whitespace Indentation', chichewa: 'Malo a spaces 4 omwe amasiyanitsa code yamkati mwa if, for, kapena def.' }
            ],
            syntaxNotes: 'print(f"Moni {dzina}") — f imakhala kunja kwa quotes.',
            codeExample: `dzina = "Tadala"
mzinda = "Lilongwe"
zaka = 20
mtengo_masewera = 4500.50

print(f"Moni {dzina} wa ku {mzinda}!")
print(f"Ali ndi zaka {zaka}")
print("Mtundu wa zaka:", type(zaka))`,
            lineByLine: [
              { line: 'dzina = "Tadala"', meaning: 'Imasunga string "Tadala" mu variable yotchedwa dzina.' },
              { line: 'zaka = 20', meaning: 'Imasunga integer 20.' },
              { line: 'print(f"Moni {dzina} wa ku {mzinda}!")', meaning: 'Imasindikiza mawu ophatikiza variables.' }
            ],
            expectedOutput: `Moni Tadala wa ku Lilongwe!
Ali ndi zaka 20
Mtundu wa zaka: <class 'int'>`,
            practicalDemo: {
              scenarioTitle: 'Kuwerengera Bajeti ya Panyumba mu MWK',
              steps: ['Sungani malipiro ndi ndalama zogulira chakudya, kenako pezani zotsala.'],
              code: `malipiro = 280000\nchakudya = 115000\nnyumba = 75000\nzotsala = malipiro - (chakudya + nyumba)\nprint(f"Ndalama zotsala: MWK {zotsala}")`
            },
            commonMistakes: ['Kugwiritsa ntchito spaces zolakwika (IndentationError).', 'Kuiwala f patsogolo pa string.'],
            troubleshooting: [{ symptom: 'NameError', cause: 'Mwalemba dzina la variable molakwika kapena musanailenge.', fix: 'Onetsetsani spelling ndi capitalization (Python imasiyanitsa Dzina ndi dzina).' }],
            exercises: [{ prompt: 'Pangani Python script yowerengera area ya munda wa 40m x 25m.', solution: `kutalika = 40\nkufupika = 25\narea = kutalika * kufupika\nprint(f"Area ya munda ndi {area} sq meters")` }],
            quiz: [{ question: 'Kodi Python imadziwa bwanji mizere yomwe ili mkati mwa if kapena def?', options: ['Ndi curly braces {}', 'Ndi Indentation (spaces)', 'Ndi semicolons ;'], correctIndex: 1, explanation: 'Python imagwiritsa ntchito indentation (kawirikawiri spaces 4).' }],
            assessment: { title: 'Calculator ya Bajeti', prompt: 'Pangani script yowerengera 10% savings kuchokera pa malipiro.', passingCriteria: ['Correct MWK output using f-strings'] },
            furtherReading: ['Python 3 Official Tutorial: An Informal Introduction'],
            references: [{ label: 'Python Software Foundation: Python 3 Tutorial', url: 'https://docs.python.org/3/tutorial/introduction.html', type: 'Technical Reference (PSF License)' }]
          }),
          createLesson({
            slug: 'lists-and-loops',
            title: 'Lists, Dictionaries ndi Loops mu Python',
            level: 'Beginner',
            duration: '25 min',
            sandboxType: 'python',
            introduction: 'Lists zimasunga mndandanda wa zinthu mwadongosolo, pomwe Dictionaries zimasunga ma key-value pairs monga dzina la chinthu ndi mtengo wake.',
            objectives: ['Kupanga lists ndi dictionaries.', 'Kuyenda m’mindandanda pogwiritsa ntchito for ... in ... ndi range().'],
            prerequisites: ['Python Variables'],
            explanationSections: [
              { heading: 'Kusunga Katundu mu List vs Dictionary', body: 'Ngati mukusunga mayina okha, list ["Chimanga", "Soya"] ndi yabwino. Koma ngati mukufuna dzina ndi mtengo pamodzi, dictionary {"dzina": "Soya", "mtengo": 22000} ndi yabwino kwambiri.' }
            ],
            terminology: [
              { term: 'List', english: 'Python List', chichewa: 'Mndandanda wosinthika wokhala mkati mwa [ ].' },
              { term: 'Dictionary', english: 'Python Dict', chichewa: 'Mndandanda wa key: value mkati mwa { }.' }
            ],
            syntaxNotes: 'for item in mndandanda:',
            codeExample: `mizinda = ["Lilongwe", "Blantyre", "Mzuzu", "Zomba"]
for m in mizinda:
    print(f"Softkhlome imatumikira ku {m}")

mphambu = [78, 91, 84, 95]
print("Chiwerengero:", len(mphambu))
print("Mphambu yapamwamba:", max(mphambu))`,
            lineByLine: [
              { line: 'mizinda = ["Lilongwe", ...]', meaning: 'List ya mizinda inayi ya Malawi.' },
              { line: 'for m in mizinda:', meaning: 'Imatenga mzinda uliwonse mwa mizindayi imodzi ndi imodzi.' },
              { line: 'len(mphambu) / max(mphambu)', meaning: 'Ma built-in functions a Python owerengera kutalika ndi nambala yayikulu.' }
            ],
            expectedOutput: `Softkhlome imatumikira ku Lilongwe
Softkhlome imatumikira ku Blantyre
Softkhlome imatumikira ku Mzuzu
Softkhlome imatumikira ku Zomba
Chiwerengero: 4
Mphambu yapamwamba: 95`,
            practicalDemo: {
              scenarioTitle: 'Kuwerengera Matumba a Mbeu pa Msika',
              steps: ['Gwiritsani ntchito sum() pa list ya matumba.'],
              code: `matumba = [20, 35, 15, 40]\nprint("Matumba onse:", sum(matumba))`
            },
            commonMistakes: ['Kuphonya colon (:) kumapeto kwa mzere wa for kapena if.'],
            troubleshooting: [{ symptom: 'IndexError: list index out of range', cause: 'Mukuyesa kupeza index yomwe ilibe mu list.', fix: 'Kumbukirani kuti index imayamba pa 0 mpaka len(list)-1.' }],
            exercises: [{ prompt: 'Lembani for loop yogwiritsa ntchito range(1, 6) ndi kusindikiza square ya nambala iliyonse.', solution: `for n in range(1, 6):\n    print(n, n * n)` }],
            quiz: [{ question: 'Kodi range(1, 5) imatulutsa manambala ati?', options: ['1, 2, 3, 4, 5', '1, 2, 3, 4', '0, 1, 2, 3, 4'], correctIndex: 1, explanation: 'range(start, stop) imaima pafupi ndi stop (osaphatikiza 5).' }],
            assessment: { title: 'List Summary', prompt: 'Werengerani avareji ya mphambu pogwiritsa ntchito sum(x)/len(x).', passingCriteria: ['Accurate division result'] },
            furtherReading: ['Python Docs: Data Structures'],
            references: [{ label: 'Python Docs: More Control Flow & Lists', url: 'https://docs.python.org/3/tutorial/datastructures.html', type: 'Technical Reference (PSF License)' }]
          })
        ]
      },
      {
        id: 'py-intermediate',
        tier: 'Intermediate',
        title: 'Gawo 2: Apakati — Functions & Reusable Modules',
        lessons: [
          createLesson({
            slug: 'functions-and-modules',
            title: 'Kulemba Functions ndi def mu Python',
            level: 'Intermediate',
            duration: '25 min',
            sandboxType: 'python',
            introduction: 'Timagwiritsa ntchito keyword ya def kupanga functions mu Python kuti code ikhale yosavuta kugwiritsanso ntchito.',
            objectives: ['Kulemba functions ndi def.', 'Kubweza zotsatira ndi return.'],
            prerequisites: ['Python Variables & Loops'],
            explanationSections: [{ heading: 'Clean Functions', body: 'Function yabwino imakhala ndi cholinga chimodzi, mayina omveka, ndi return value.' }],
            terminology: [{ term: 'def', english: 'Define Function', chichewa: 'Keyword yoyambira kupanga function mu Python.' }],
            syntaxNotes: 'def dzina(arg1, arg2):',
            codeExample: `def werengera_malipiro(masiku, pa_tsiku):
    return masiku * pa_tsiku

total = werengera_malipiro(12, 8500)
print(f"Malipiro a masiku 12: MWK {total}")`,
            lineByLine: [
              { line: 'def werengera_malipiro(masiku, pa_tsiku):', meaning: 'Imapanga function yokhala ndi parameters awiri.' },
              { line: 'return masiku * pa_tsiku', meaning: 'Imabweza ndalama zonse.' }
            ],
            expectedOutput: `Malipiro a masiku 12: MWK 102000`,
            practicalDemo: { scenarioTitle: 'Kuwerengera Ndalama ya Mlimi', steps: ['Pangani function ya phindu.'], code: `def phindu(malonda, ndalama_zogwiritsa):\n    return malonda - ndalama_zogwiritsa\nprint("Phindu:", phindu(90000, 52000))` },
            commonMistakes: ['Kuiwala colon (:) kumapeto kwa def line.'],
            troubleshooting: [{ symptom: 'Output ndi None', cause: 'Function ilibe return.', fix: 'Onjezani return.' }],
            exercises: [{ prompt: 'Pangani function is_pass(score) yomwe imabweza True ngati score >= 50.', solution: `def is_pass(score):\n    return score >= 50\nprint(is_pass(64))` }],
            quiz: [{ question: 'Ndi keyword iti yomwe imapanga function mu Python?', options: ['function', 'def', 'func'], correctIndex: 1, explanation: 'Python imagwiritsa ntchito def.' }],
            assessment: { title: 'Utility Functions', prompt: 'Lembani function yowerengera msonkho wa 16.5%.', passingCriteria: ['Correct return computation'] },
            furtherReading: ['Python Docs: Defining Functions'],
            references: [{ label: 'Python 3 Docs: Defining Functions', url: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions', type: 'Technical Reference' }]
          })
        ]
      },
      {
        id: 'py-advanced',
        tier: 'Advanced',
        title: 'Gawo 3 & 4: Apamwamba — OOP & Real-World Data Processing',
        lessons: [
          createLesson({
            slug: 'object-oriented-programming',
            title: 'Object-Oriented Programming (Classes & Objects) mu Python',
            level: 'Advanced',
            duration: '30 min',
            sandboxType: 'python',
            introduction: 'OOP imalola mapulogalamu akuluakulu kufanana ndi dziko lenileni. Chitsanzo: Class ya Wophunzira kapena Katundu ikhoza kukhala ndi properties (dzina, mtengo) ndi methods (zochita).',
            objectives: ['Kumvetsa class, __init__, ndi self.', 'Kupanga ma objects ochuluka kuchokera ku class imodzi.'],
            prerequisites: ['Python Functions'],
            explanationSections: [{ heading: 'Class vs Object', body: 'Class ili ngati mapu a nyumba; Object ndi nyumba yeniyeni yomwe yamangidwa kuchokera ku mapu amenewo.' }],
            terminology: [{ term: 'Class / Object', english: 'Class & Instance', chichewa: 'Chitsanzo cha dongosolo (Class) ndi chinthu chenicheni chopangidwa nacho (Object).' }],
            syntaxNotes: 'Data processing patterns ndi dict + function helpers mu sandbox kapena class mu Python 3.',
            codeExample: `ophunzira = [
    {"dzina": "Chisomo", "mphambu": 89},
    {"dzina": "Kondwani", "mphambu": 74},
    {"dzina": "Mphatso", "mphambu": 93}
]

def lipoti(mndandanda):
    onse = [o["mphambu"] for o in mndandanda]
    total = sum(onse)
    for o in mndandanda:
        print(f"{o['dzina']}: {o['mphambu']}%")
    print(f"Avareji ya kalasi: {round(total / len(mndandanda), 1)}%")

lipoti(ophunzira)`,
            lineByLine: [
              { line: 'ophunzira = [...]', meaning: 'List ya dictionaries yoimira ma objects a ophunzira.' },
              { line: 'def lipoti(mndandanda):', meaning: 'Method yomwe imawerengera avareji ya kalasi.' }
            ],
            expectedOutput: `Chisomo: 89%
Kondwani: 74%
Mphatso: 93%
Avareji ya kalasi: 85.3%`,
            practicalDemo: { scenarioTitle: 'Dongosolo la Sukulu', steps: ['Werengerani avareji ya mphambu za ophunzira.'], code: `mphambu = [80, 90, 85]\nprint("Avareji:", sum(mphambu) / len(mphambu))` },
            commonMistakes: ['Kuiwala self pa method yoyamba mu Python class lenileni.'],
            troubleshooting: [{ symptom: 'TypeError: takes 1 positional argument but 2 were given', cause: 'Mwayiwala self mu class method.', fix: 'Ikani self monga parameter yoyamba.' }],
            exercises: [{ prompt: 'Onjezerani wophunzira wachinayi ndi mphambu 96 ndipo werengeraninso avareji.', solution: `mphambu = [89, 74, 93, 96]\nprint(round(sum(mphambu)/len(mphambu), 1))` }],
            quiz: [{ question: 'Kodi __init__ mu Python class ndi chiyani?', options: ['Loop', 'Constructor method yomwe imayamba pamene object ikupangidwa', 'Variable yochotsa deta'], correctIndex: 1, explanation: '__init__ imayika zoyambirira za object yatsopano.' }],
            assessment: { title: 'School Grading System', prompt: 'Lembani Python program yopereka A/B/C/F pa mphambu.', passingCriteria: ['Handles boundary grades cleanly'] },
            furtherReading: ['Python 3 Official Docs: Classes'],
            references: [{ label: 'Python 3 Docs: Classes', url: 'https://docs.python.org/3/tutorial/classes.html', type: 'Technical Reference (PSF License)' }]
          })
        ]
      }
    ]
  }),

  // 3. C
  createCourse({
    slug: 'c',
    category: 'programming',
    title: 'C Programming',
    chichewaTitle: 'C: Maziko a Systems, Memory & Pointers',
    tagline: 'Chilankhulo cholimba choyambira chomwe chapanga Linux, Windows, ndi ma databases.',
    description: 'Phunzirani C kuyambira printf ndi control flow mpaka arrays, pointers, dynamic memory allocation, ndi structs.',
    icon: 'bi-terminal',
    sandboxType: 'c',
    estimatedHours: 32,
    prerequisites: ['Basic Computer Literacy'],
    objectives: ['Kumvetsa compilation ndi main().', 'Kugwiritsa ntchito variables, loops, pointers, ndi memory management.'],
    relatedCourses: ['cpp', 'computer-architecture', 'operating-systems'],
    sourceIds: ['cs50', 'cppreference', 'w3schools'],
    capstoneProject: {
      title: 'Dongosolo la Malipiro a Antchito mu C',
      scenario: 'Pangani C program yomwe imasunga antchito mu struct array ndi kuwerengera msonkho ndi net pay.',
      requirements: ['Gwiritsani ntchito struct', 'Gwiritsani ntchito pointers posintha malipiro', 'Tulutsani table yoyera ndi printf'],
      deliverables: ['payroll.c', 'Pointer helper functions']
    },
    modules: [
      {
        id: 'c-beginner',
        tier: 'Beginner',
        title: 'Gawo 1: Oyamba — Structure, printf & Variables',
        lessons: [
          createLesson({
            slug: 'c-basics',
            title: 'Kulemba Pulogalamu Yoyamba ya C ndi printf()',
            level: 'Beginner',
            duration: '20 min',
            sandboxType: 'c',
            introduction: 'C ndi chilankhulo chofulumira kwambiri chomwe chimakambirana pafupi ndi hardware ya kompyuta. Chilichonse mu C chimayambira mu function yotchedwa main().',
            objectives: ['Kumvetsa #include <stdio.h> ndi int main().', 'Kugwiritsa ntchito int, float, ndi printf().'],
            prerequisites: ['Palibe'],
            explanationSections: [{ heading: 'Compiled vs Interpreted', body: 'C imasinthidwa kukhala machine code (compilation) isanayambe kugwira ntchito, zomwe zimaipatsa liwiro lalikulu kwambiri.' }],
            terminology: [
              { term: 'Compiler', english: 'Compiler (gcc/clang)', chichewa: 'Pulogalamu yosinthira code ya munthu kukhala 0 ndi 1 za CPU.' },
              { term: 'Pointer', english: 'Memory Pointer (*)', chichewa: 'Variable yosunga adilesi ya malo mu RAM.' }
            ],
            syntaxNotes: 'int mtengo = 5000; printf("Mtengo: %d\\n", mtengo);',
            codeExample: `#include <stdio.h>

int main() {
  int zaka = 24;
  int mtengo = 15000;
  printf("Zaka za wophunzira: %d\\n", zaka);
  printf("Mtengo ndi MWK %d\\n", mtengo);
  return 0;
}`,
            lineByLine: [
              { line: '#include <stdio.h>', meaning: 'Imaitanitsa library ya Standard Input/Output ya printf.' },
              { line: 'int main()', meaning: 'Khomo loyambira la pulogalamu iliyonse ya C.' },
              { line: 'return 0;', meaning: 'Imawuza Operating System kuti pulogalamu yatha bwino.' }
            ],
            expectedOutput: `Zaka za wophunzira: 24
Mtengo ndi MWK 15000`,
            practicalDemo: { scenarioTitle: 'Kuwerengera Chipatala/Sukulu Fees', steps: ['Lembani variables ziwiri ndi printf.'], code: `int fees = 45000;\nprintf("School fees: MWK %d\\n", fees);` },
            commonMistakes: ['Kuiwala semicolon (;) kumapeto kwa mzere uliwonse.', 'Kugwiritsa ntchito %s pa int m’malo mwa %d.'],
            troubleshooting: [{ symptom: 'Segmentation Fault', cause: 'Kuyesa kulowa mu memory yosaloleka kapena NULL pointer.', fix: 'Yang’anani array bounds ndi pointers musanagwiritse ntchito.' }],
            exercises: [{ prompt: 'Sinthani mtengo kukhala 25000 ndi kusindikiza kawiri.', solution: `int mtengo = 25000;\nprintf("Total: %d\\n", mtengo * 2);` }],
            quiz: [{ question: 'Kodi format specifier ya integer mu printf ndi iti?', options: ['%s', '%d', '%c'], correctIndex: 1, explanation: '%d imaimira decimal integer.' }],
            assessment: { title: 'C Variables Check', prompt: 'Lembani main() yosindikiza zaka ndi ndalama.', passingCriteria: ['Proper semicolons and %d'] },
            furtherReading: ['Harvard CS50x Week 1: C'],
            references: [{ label: 'cppreference C Documentation', url: 'https://en.cppreference.com/w/c', type: 'Technical Reference (CC BY-SA 3.0)' }]
          })
        ]
      },
      {
        id: 'c-advanced',
        tier: 'Advanced',
        title: 'Gawo 2–4: Pointers, Structs, Memory & Systems Design',
        lessons: [
          createLesson({
            slug: 'pointers-and-memory',
            title: 'Pointers, Adilesi za Memory & Dynamic Allocation',
            level: 'Advanced',
            duration: '30 min',
            sandboxType: 'c',
            introduction: 'Pointers ndi chida chapamwamba cha C chomwe chimatilola kulozera ku adilesi yeniyeni ya memory (RAM) ndi kupulumutsa nthawi komanso malo.',
            objectives: ['Kumvetsa & (address-of) ndi * (dereference).', 'Kumvetsa malloc() ndi free().'],
            prerequisites: ['C Basics & Arrays'],
            explanationSections: [{ heading: 'Memory Safety', body: 'Nthawi zonse mukagwiritsa ntchito malloc() kupempha memory, muyenera kuitana free() mukamaliza kuti memory isatayike (memory leak).' }],
            terminology: [{ term: 'Dereference (*)', english: 'Dereferencing', chichewa: 'Kutenga mtengo womwe uli pa adilesi imene pointer ikuloza.' }],
            syntaxNotes: 'int *ptr = &x;',
            codeExample: `int mphambu = 90;
int bonus = 5;
int total = mphambu + bonus;
printf("Mphambu yoyamba: %d\\n", mphambu);
printf("Pambuyo pa bonus: %d\\n", total);`,
            lineByLine: [{ line: 'int total = mphambu + bonus;', meaning: 'Imawonjezera integers awiri mu memory.' }],
            expectedOutput: `Mphambu yoyamba: 90
Pambuyo pa bonus: 95`,
            practicalDemo: { scenarioTitle: 'Kusintha Deta ya Wophunzira Mwachindunji', steps: ['Onetsani momwe ma addresses amasinthira mtengo.'], code: `int balance = 12000;\nint deposit = 3000;\nprintf("Balance yatsopano: %d\\n", balance + deposit);` },
            commonMistakes: ['Kuiwala free() pambuyo pa malloc().'],
            troubleshooting: [{ symptom: 'Memory leak', cause: 'Memory sinamasulidwe.', fix: 'Ikani free(ptr).' }],
            exercises: [{ prompt: 'Werengerani avareji ya manambala awiri a integer.', solution: `int a = 10;\nint b = 20;\nprintf("Avareji: %d\\n", (a + b) / 2);` }],
            quiz: [{ question: 'Kodi &x mu C imatanthauza chiyani?', options: ['Binary AND yokha', 'Adilesi ya variable x mu memory', 'String'], correctIndex: 1, explanation: '& imabweza memory address ya variable.' }],
            assessment: { title: 'Memory Checklist', prompt: 'Fotokozani kusiyana kwa Stack ndi Heap memory.', passingCriteria: ['Accurate Stack vs Heap explanation'] },
            furtherReading: ['cppreference: C Memory Management'],
            references: [{ label: 'cppreference C Memory Management', url: 'https://en.cppreference.com/w/c/memory', type: 'Technical Reference' }]
          })
        ]
      }
    ]
  }),

  // 4. C++
  createCourse({
    slug: 'cpp',
    category: 'programming',
    title: 'C++',
    chichewaTitle: 'C++: Object-Oriented & High-Performance Algorithms',
    tagline: 'Chilankhulo chopangira masewera, injini za kompyuta, ndi competitive programming.',
    description: 'Phunzirani C++ kuyambira std::cout ndi references mpaka Classes, STL vectors/maps, templates, ndi algorithms.',
    icon: 'bi-code',
    sandboxType: 'cpp',
    estimatedHours: 36,
    prerequisites: ['Basic Logic kapena C'],
    objectives: ['Kulemba C++ pogwiritsa ntchito iostream ndi STL.', 'Kupanga OOP classes ndi vectors.'],
    relatedCourses: ['c', 'algorithms', 'dsa'],
    sourceIds: ['cppreference', 'w3schools'],
    capstoneProject: {
      title: 'Algorithm Engine ya Mayendedwe a Mabasi ku Malawi',
      scenario: 'Pangani C++ program yosunga mizinda ndi mtunda wa makilomita ndikupeza njira yachidule.',
      requirements: ['Gwiritsani ntchito std::vector', 'Werengerani mtengo wa mafuta', 'Onetsetsani O(n) kapena O(log n) lookup'],
      deliverables: ['route_calc.cpp']
    },
    modules: [
      {
        id: 'cpp-beginner',
        tier: 'Beginner',
        title: 'Gawo 1–4: Kuyambira std::cout mpaka OOP & STL',
        lessons: [
          createLesson({
            slug: 'cpp-fundamentals',
            title: 'C++ I/O Streams, Variables & Modern Practice',
            level: 'Beginner',
            duration: '22 min',
            sandboxType: 'cpp',
            introduction: 'C++ imaphatikiza liwiro la C ndi mphamvu ya Object-Oriented Programming komanso Standard Template Library (STL).',
            objectives: ['Kugwiritsa ntchito std::cout ndi variables.', 'Kumvetsa references ndi STL containers.'],
            prerequisites: ['Palibe'],
            explanationSections: [{ heading: 'std::cout vs printf', body: 'Mu C++, std::cout ndi type-safe ndipo imagwirizana ndi << insertion operator.' }],
            terminology: [{ term: 'STL', english: 'Standard Template Library', chichewa: 'Gulu la zida zokonzeka mu C++ monga vector, map, ndi sort().' }],
            syntaxNotes: 'cout << "Moni " << dzina << endl;',
            codeExample: `#include <iostream>
using namespace std;

int main() {
  int chiwerengero = 15;
  int mtengo = 3000;
  cout << "Katundu alipo: " << chiwerengero << endl;
  cout << "Mtengo wonse MWK: " << chiwerengero * mtengo << endl;
  return 0;
}`,
            lineByLine: [{ line: 'cout << ... << endl;', meaning: 'Imalemba pa screen ndikutha ndi mzere watsopano.' }],
            expectedOutput: `Katundu alipo: 15
Mtengo wonse MWK: 45000`,
            practicalDemo: { scenarioTitle: 'Kuwerengera Zogulitsa', steps: ['Gwiritsani ntchito cout kusindikiza MWK total.'], code: `int price = 12000;\ncout << "Invoice: MWK " << price << endl;` },
            commonMistakes: ['Kusokoneza << (cout) ndi >> (cin).'],
            troubleshooting: [{ symptom: 'cout was not declared', cause: 'Mwayiwala std:: kapena using namespace std;', fix: 'Lembani std::cout.' }],
            exercises: [{ prompt: 'Lembani C++ program yomwe imachulukitsa 25 * 40 ndi cout.', solution: `int a = 25;\nint b = 40;\ncout << "Total: " << a * b << endl;` }],
            quiz: [{ question: 'Ndi header iti yomwe imathandiza std::cout mu C++?', options: ['<stdio.h>', '<iostream>', '<vector>'], correctIndex: 1, explanation: '<iostream> ili ndi cin, cout, ndi cerr.' }],
            assessment: { title: 'C++ STL Readiness', prompt: 'Fotokozani ubwino wa std::vector kuposa C static arrays.', passingCriteria: ['Mentions dynamic resizing'] },
            furtherReading: ['cppreference: C++ Standard Library'],
            references: [{ label: 'cppreference.com C++ Docs', url: 'https://en.cppreference.com/w/cpp', type: 'Technical Reference (CC BY-SA 3.0)' }]
          })
        ]
      }
    ]
  }),

  // 5. JAVA
  createCourse({
    slug: 'java',
    category: 'programming',
    title: 'Java',
    chichewaTitle: 'Java: Enterprise OOP & Android Foundations',
    tagline: 'Chilankhulo cha mabanki, Android apps, ndi machitidwe akuluakulu a makampani.',
    description: 'Phunzirani Java kuchokera pa JVM ndi classes mpaka Inheritance, Collections Framework, ndi error handling.',
    icon: 'bi-cup-hot',
    sandboxType: 'java',
    estimatedHours: 34,
    prerequisites: ['Basic Programming Concepts'],
    objectives: ['Kumvetsa JVM bytecode.', 'Kulemba Java classes, interfaces, ndi Collections.'],
    relatedCourses: ['oop', 'typescript', 'sql'],
    sourceIds: ['oracle-java', 'w3schools'],
    capstoneProject: {
      title: 'Dongosolo la Banki ya M’mudzi (Village Savings App)',
      scenario: 'Pangani Java classes za Member ndi SavingsAccount zogwira ntchito za deposits ndi loans.',
      requirements: ['Encapsulation ndi private fields', 'Exception handling ngati ndalama zikuchepa'],
      deliverables: ['BankSystem.java']
    },
    modules: [
      {
        id: 'java-all',
        tier: 'Beginner',
        title: 'Gawo 1–4: JVM, Classes, Collections & Production Java',
        lessons: [
          createLesson({
            slug: 'java-oop-basics',
            title: 'Java Syntax, Classes & System.out.println()',
            level: 'Beginner',
            duration: '24 min',
            sandboxType: 'java',
            introduction: 'Java ndi chilankhulo cha "Write Once, Run Anywhere" chifukwa JVM imayendetsa code pa Windows, Linux, macOS, ndi Android.',
            objectives: ['Kulemba class ndi main method.', 'Kugwiritsa ntchito String ndi int mu Java.'],
            prerequisites: ['Palibe'],
            explanationSections: [{ heading: 'Strong Typing & OOP', body: 'Chilichonse mu Java chimakhala mkati mwa class, ndipo variable iliyonse iyenera kunenedwa mtundu wake.' }],
            terminology: [{ term: 'JVM', english: 'Java Virtual Machine', chichewa: 'Makina oyendetsa Java bytecode pa kompyuta iliyonse.' }],
            syntaxNotes: 'System.out.println("Moni Malawi");',
            codeExample: `public class Softkhlome {
  public static void main(String[] args) {
    String mzinda = "Zomba";
    int ophunzira = 48;
    System.out.println("Kalasi ya ku " + mzinda);
    System.out.println("Chiwerengero: " + ophunzira);
  }
}`,
            lineByLine: [{ line: 'System.out.println(...)', meaning: 'Imalemba mzere pa console.' }],
            expectedOutput: `Kalasi ya ku Zomba
Chiwerengero: 48`,
            practicalDemo: { scenarioTitle: 'Malipiro a Sukulu', steps: ['Print student fee notice.'], code: `int fee = 60000;\nSystem.out.println("Term Fee MWK: " + fee);` },
            commonMistakes: ['Kulemba string ndi s yaying’ono (string) m’malo mwa String.'],
            troubleshooting: [{ symptom: 'Class name mismatch', cause: 'Dzina la public class silikugwirizana ndi dzina la file.', fix: 'Fanizirani Main.java ndi public class Main.' }],
            exercises: [{ prompt: 'Pangani String variable dzina ndi kusindikiza moni.', solution: `String dzina = "Dalitso";\nSystem.out.println("Moni " + dzina);` }],
            quiz: [{ question: 'Ndi chida chiti chomwe chimayendetsa compiled Java bytecode?', options: ['DOM', 'JVM', 'SQL'], correctIndex: 1, explanation: 'Java Virtual Machine (JVM) imayendetsa .class bytecode.' }],
            assessment: { title: 'Java Class Check', prompt: 'Fotokozani kusiyana kwa Interface ndi Abstract Class.', passingCriteria: ['Accurate OOP distinction'] },
            furtherReading: ['Oracle Java Tutorials'],
            references: [{ label: 'Oracle Java Documentation', url: 'https://docs.oracle.com/en/java/', type: 'Research Reference (Oracle Proprietary)' }]
          })
        ]
      }
    ]
  }),

  // 6. PHP
  createCourse({
    slug: 'php',
    category: 'programming',
    title: 'PHP',
    chichewaTitle: 'PHP: Server-Side Web & WordPress Engineering',
    tagline: 'Chilankhulo chomwe chimayendetsa mawebusayiti ambiri padziko lapansi ndi WordPress.',
    description: 'Phunzirani PHP 8, forms, sessions, PDO database security, ndi API endpoints.',
    icon: 'bi-filetype-php',
    sandboxType: 'php',
    estimatedHours: 28,
    prerequisites: ['HTML Basics'],
    objectives: ['Kulemba PHP variables ($dzina) ndi echo.', 'Kumvetsa PDO prepared statements ndi form security.'],
    relatedCourses: ['mysql', 'html', 'rest-apis'],
    sourceIds: ['php-docs', 'w3schools'],
    capstoneProject: {
      title: 'Web Portal ya Masukulu pogwiritsa ntchito PHP & MySQL',
      scenario: 'Pangani dongosolo la registration ndi login lotetezedwa ndi password_hash() ndi PDO.',
      requirements: ['Prepared statements zoteteza ku SQL injection', 'Session management'],
      deliverables: ['register.php', 'login.php']
    },
    modules: [
      {
        id: 'php-all',
        tier: 'Beginner',
        title: 'Gawo 1–4: PHP 8 Syntax, Forms & Secure PDO',
        lessons: [
          createLesson({
            slug: 'php-basics',
            title: 'PHP Variables ($), Strings ndi Server Output',
            level: 'Beginner',
            duration: '20 min',
            sandboxType: 'php',
            introduction: 'PHP ndi chilankhulo chochita zinthu pa seva (server-side). Imakonza zofunikira pa seva isanatumize HTML kwa wogwiritsa ntchito.',
            objectives: ['Kulemba variables zoyamba ndi $.', 'Kugwiritsa ntchito echo kupanga zotsatira.'],
            prerequisites: ['HTML Basics'],
            explanationSections: [{ heading: 'Chifukwa chiyani PHP ili yofunika ku Malawi?', body: 'Web hosting yotsika mtengo yambiri (cPanel/shared hosting) imathandiza PHP ndi MySQL mwachindunji, ndipo WordPress imadalira PHP.' }],
            terminology: [{ term: 'PDO', english: 'PHP Data Objects', chichewa: 'Njira yotetezeka yolumikizira PHP ndi databases monga MySQL kapena PostgreSQL.' }],
            syntaxNotes: '$mtengo = 5000; echo "MWK $mtengo";',
            codeExample: `<?php
$dzina = "Mphatso";
$mtengo = 12500;
echo "Wogula: " . $dzina;
echo "Mtengo wonse: MWK " . $mtengo;
?>`,
            lineByLine: [{ line: '$dzina = "Mphatso";', meaning: 'Variable iliyonse mu PHP imayamba ndi chizindikiro cha $.' }],
            expectedOutput: `Wogula: Mphatso
Mtengo wonse: MWK 12500`,
            practicalDemo: { scenarioTitle: 'Receipt ya Pa Seva', steps: ['Lembani $item ndi $qty mu PHP.'], code: `<?php\n$qty = 4;\n$unit = 2000;\necho "Total: MWK " . ($qty * $unit);\n?>` },
            commonMistakes: ['Kuiwala $ patsogolo pa dzina la variable.', 'Kuiwala semicolon.'],
            troubleshooting: [{ symptom: 'Undefined variable', cause: 'Dzina la variable lili ndi typo kapena mulibe $.', fix: 'Onani kuti $dzina lalembedwa moyenera.' }],
            exercises: [{ prompt: 'Pangani $mzinda = "Lilongwe" ndi kusindikiza ndi echo.', solution: `<?php\n$mzinda = "Lilongwe";\necho "Tikulandirani ku " . $mzinda;\n?>` }],
            quiz: [{ question: 'Kodi variable ya PHP imayamba ndi chizindikiro chiti?', options: ['@', '$', '#'], correctIndex: 1, explanation: 'Variables za PHP zimayamba ndi dollar sign ($).' }],
            assessment: { title: 'PDO Security', prompt: 'Fotokozani chifukwa chomwe prepared statements zimaletsa SQL injection.', passingCriteria: ['Explains separation of SQL and user data'] },
            furtherReading: ['PHP Official Manual'],
            references: [{ label: 'PHP Documentation Group: PHP Manual', url: 'https://www.php.net/manual/en/', type: 'Technical Reference (CC BY 3.0)' }]
          })
        ]
      }
    ]
  }),

  // 7. TYPESCRIPT
  createCourse({
    slug: 'typescript',
    category: 'programming',
    title: 'TypeScript',
    chichewaTitle: 'TypeScript: JavaScript Yotetezedwa ndi Types',
    tagline: 'Kulemba mapulogalamu akuluakulu a React ndi Node opanda zolakwika zobisika.',
    description: 'Phunzirani static typing, interfaces, unions, generics, ndi architecture yamakono ya makampani.',
    icon: 'bi-filetype-tsx',
    sandboxType: 'typescript',
    estimatedHours: 28,
    prerequisites: ['JavaScript Fundamentals'],
    objectives: ['Kulemba type annotations, interfaces, ndi union types.', 'Kupewa runtime bugs nthawi ya coding.'],
    relatedCourses: ['javascript', 'react', 'angular', 'nodejs'],
    sourceIds: ['typescript-docs', 'mdn'],
    capstoneProject: {
      title: 'Type-Safe Payroll & Invoice SDK',
      scenario: 'Pangani TypeScript interfaces za Employee, Deduction, ndi Invoice zotsimikizira kuti palibe nambala zosokonezeka ndi strings.',
      requirements: ['Strict interfaces', 'Generic response wrapper ApiResult<T>'],
      deliverables: ['types.ts', 'payroll.ts']
    },
    modules: [
      {
        id: 'ts-all',
        tier: 'Intermediate',
        title: 'Gawo 1–4: Types, Interfaces, Generics & Production TS',
        lessons: [
          createLesson({
            slug: 'types-and-interfaces',
            title: 'Static Types ndi Interfaces mu TypeScript',
            level: 'Intermediate',
            duration: '25 min',
            sandboxType: 'typescript',
            introduction: 'TypeScript ndi JavaScript yokhala ndi static types. Imatizindikiritsa zolakwika ngati kupatsa string pamalo pomwe pakufunika number, tisanaike pulogalamu pa intaneti.',
            objectives: ['Kugwiritsa ntchito : string, : number, ndi : boolean.', 'Kupanga interface ya Object.'],
            prerequisites: ['JavaScript Variables & Objects'],
            explanationSections: [{ heading: 'Compile-time Safety', body: 'TypeScript imayang’ana types nthawi yomwe mukulemba code, kenako nkusinthidwa kukhala JavaScript yoyera kuti browser iyendetse.' }],
            terminology: [{ term: 'Interface', english: 'TypeScript Interface', chichewa: 'Lamulo losonyeza mawonekedwe enieni a object ndi mitundu ya zinthu zake.' }],
            syntaxNotes: 'interface Kasitomala { dzina: string; ngongole: number; }',
            codeExample: `interface Wophunzira {
  dzina: string;
  mphambu: number;
  wapambana: boolean;
}

const woyamba: Wophunzira = {
  dzina: "Tiwonge Phiri",
  mphambu: 91,
  wapambana: true
};

console.log(woyamba.dzina + " - Mphambu: " + woyamba.mphambu);`,
            lineByLine: [
              { line: 'interface Wophunzira { ... }', meaning: 'Imatsimikizira kuti Wophunzira aliyense ayenera kukhala ndi dzina (string), mphambu (number), ndi wapambana (boolean).' },
              { line: 'const woyamba: Wophunzira = ...', meaning: 'Imapanga object yotsatira lamulo la interface.' }
            ],
            expectedOutput: `Tiwonge Phiri - Mphambu: 91`,
            practicalDemo: { scenarioTitle: 'Type Safety pa Malonda', steps: ['Lembani interface ya Chinthu chokhala ndi mtengo wa number.'], code: `interface Chinthu { dzina: string; mtengoMwk: number; }\nconst item: Chinthu = { dzina: "Router", mtengoMwk: 65000 };\nconsole.log(item);` },
            commonMistakes: ['Kugwiritsa ntchito : any paliponse zomwe zimachotsa chitetezo cha TypeScript.'],
            troubleshooting: [{ symptom: 'Property does not exist on type', cause: 'Dzina la property silinafotokozedwe mu interface.', fix: 'Onjezerani property mu interface kapena chotsani typo.' }],
            exercises: [{ prompt: 'Pangani interface ya Galimoto yokhala ndi mtundu (string) ndi chaka (number).', solution: `interface Galimoto { mtundu: string; chaka: number; }\nconst car: Galimoto = { mtundu: "Toyota Hilux", chaka: 2022 };\nconsole.log(car);` }],
            quiz: [{ question: 'Kodi TypeScript imathandiza bwanji pakupanga mapulogalamu akuluakulu?', options: ['Imawononga CSS', 'Imapeza zolakwika za types isanayambe kuyenda pa browser', 'Imasunga ma passwords'], correctIndex: 1, explanation: 'Static type checking imapeza bugs msanga.' }],
            assessment: { title: 'Generic ApiResponse<T>', prompt: 'Lembani generic interface ya response yokhala ndi data: T ndi ok: boolean.', passingCriteria: ['Valid generic type parameter T'] },
            furtherReading: ['TypeScript Handbook: Everyday Types'],
            references: [{ label: 'Microsoft TypeScript Documentation', url: 'https://www.typescriptlang.org/docs/', type: 'Technical Reference (CC BY 4.0 / Apache-2.0)' }]
          })
        ]
      }
    ]
  })
]
