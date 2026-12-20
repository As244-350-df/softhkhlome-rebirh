// Natural, idiomatic English translations for all 91 foundational lessons across the 5 Academy tracks.
// Written in plain, clear language for complete beginners (never word-for-word literal translations).

export const FOUNDATIONAL_EN_PATCHES = {
  // ==================== PROGRAMMING ====================
  'javascript/variables': {
    titleEn: 'What Are JavaScript Variables? (let, const & Data Types)',
    introEn:
      'Think of a **variable** as a labeled storage box in your computer’s memory. You put information inside it—like a person’s name, an item price, or a score—and use the label whenever your program needs that value again.',
    objectivesEn: [
      'Understand the difference between `let` (can change) and `const` (stays fixed).',
      'Store text (`String`), numbers (`Number`), and yes/no flags (`Boolean`).',
      'Display variable values on screen using `console.log()`.'
    ],
    prerequisitesEn: ['None — perfect starting point with zero coding experience'],
    explanationSectionsEn: [
      {
        headingEn: '1. Why Do Programs Need Variables?',
        bodyEn:
          'Imagine labeling kitchen jars outside as "Sugar" or "Rice" so you immediately know what is inside. Inside a computer, memory has millions of tiny empty slots. Creating a variable gives one slot a friendly name like `city` or `totalPrice` so your code can save data and reuse it later.'
      },
      {
        headingEn: '2. When to Use const vs let',
        bodyEn:
          'Use `const` for values that should never be reassigned—like a tax rate (`0.165`) or country name (`"Malawi"`). Use `let` when a value changes over time—like a shopping cart total or game score. Avoid old `var` in modern JavaScript because it leaks outside blocks and causes subtle bugs.'
      }
    ],
    syntaxNotesEn:
      '`const name = "Tadala";` for fixed values, or `let score = 0;` for changing values. Use camelCase names like `totalAmount` and never start a variable name with a number.',
    lineByLineEn: [
      'Creates a fixed (`const`) variable named `dziko` and stores the text `"Malawi"` inside it.',
      'Creates a changeable (`let`) variable named `dzina` holding `"Brian"`.',
      'Stores the number `22` without quotes so JavaScript knows you can do math with it.',
      'Stores a `Boolean` (`true` or `false`) representing a yes/no condition.',
      'Prints the current value stored inside `dzina` to the console.'
    ],
    practicalDemoEn: {
      scenarioTitleEn: 'Market Stall Calculator: Computing Total Bag Cost in MWK',
      stepsEn: [
        'Store the fixed price of one bag in `const bagPrice`.',
        'Store how many bags the buyer wants in `let quantity`.',
        'Multiply them together and print the final cost in MWK.'
      ]
    },
    commonMistakesEn: [
      'Trying to change a `const` variable later, which triggers a `TypeError`.',
      'Forgetting quotation marks around text (e.g., writing `let city = Lilongwe` instead of `"Lilongwe"`).',
      'Starting a variable name with a digit or adding a space like `let 1name`.'
    ],
    troubleshootingEn: [
      {
        symptomEn: 'TypeError: Assignment to constant variable',
        causeEn: 'You tried to assign a new value to a variable declared with `const`.',
        fixEn: 'Change `const` to `let` if that value needs to update as the program runs.'
      },
      {
        symptomEn: 'ReferenceError: Lilongwe is not defined',
        causeEn: 'Text was written without quotation marks, so JavaScript looked for a variable with that name.',
        fixEn: 'Wrap text values inside quotes: `"Lilongwe"`.'
      }
    ],
    exercisesEn: [
      'Create three variables: `city` (`"Mzuzu"`), `season` (`"Winter"`), and `temperature` (`19`), then print all three with `console.log()`.'
    ],
    quizEn: [
      {
        questionEn: 'Which keyword should you use when a variable’s value will never be reassigned?',
        optionsEn: ['var', 'let', 'const', 'static'],
        explanationEn: '`const` locks the binding so accidental reassignment is caught right away.'
      },
      {
        questionEn: 'What does `console.log(typeof 22)` print in JavaScript?',
        optionsEn: ['"string"', '"number"', '"integer"', '"boolean"'],
        explanationEn: 'JavaScript uses the `"number"` type for both whole numbers and decimals.'
      }
    ],
    assessmentEn: {
      titleEn: 'Simple Discount Calculator Check',
      promptEn: 'Write a short script storing a phone price (`185000`), subtracting a fixed `15000` discount, and printing the final price (`170000`).',
      passingCriteriaEn: ['Uses `const` for the fixed discount', 'Uses `let` for the changing total', 'Prints `170000` accurately']
    }
  },

  'javascript/control-flow': {
    titleEn: 'Making Decisions & Repeating Tasks (if / else, for, while)',
    introEn:
      'Programs become smart when they can check a condition (“Is the score 75 or higher?”) and repeat actions without you copying the same line 100 times. Here you will learn `if / else` branches and loops.',
    objectivesEn: [
      'Compare numbers and text using `if`, `else if`, and `else`.',
      'Always use strict equality (`===`) instead of loose equality (`==`).',
      'Repeat tasks automatically using `for` and `while` loops.'
    ],
    prerequisitesEn: ['JavaScript Variables & Data Types'],
    explanationSectionsEn: [
      {
        headingEn: '1. Branching Decisions with if / else',
        bodyEn:
          'Imagine a teacher grading papers: 75 or above earns a Distinction, 50 to 74 is a Pass, and anything below needs another try. An `if / else if / else` block lets your code follow that exact decision tree.'
      },
      {
        headingEn: '2. Repeating Work with Loops',
        bodyEn:
          'Instead of typing `console.log()` 100 times by hand, a `for` loop counts from 1 to 100 or steps through a list item by item automatically.'
      }
    ],
    syntaxNotesEn:
      '`for (let i = 1; i <= 5; i++) { ... }` starts at `1`, keeps going while `i <= 5`, and adds `1` after each round.',
    lineByLineEn: [
      'Checks whether `score` is 75 or higher.',
      'Runs only if the first check was false, testing if `score` is at least 50.',
      'Repeats the block three times with `i = 1`, `i = 2`, and `i = 3`.'
    ],
    practicalDemoEn: {
      scenarioTitleEn: 'Checking Which Farmers Qualify for a Bag Bonus',
      stepsEn: ['Loop over 4 harvest counts using a `for` loop.', 'Print a bonus notice whenever a farmer brings 10 or more bags.']
    },
    commonMistakesEn: [
      'Writing `=` (assignment) instead of `===` (comparison) inside `if (...)`.',
      'Forgetting to update the counter inside a `while` loop, creating an infinite loop.'
    ],
    troubleshootingEn: [
      {
        symptomEn: 'Browser tab freezes (Infinite Loop)',
        causeEn: 'The loop condition stays `true` forever because the counter never changes.',
        fixEn: 'Double-check that your counter increments (`i++`) or updates toward stopping on every step.'
      }
    ],
    exercisesEn: ['Write a `for` loop that prints only even numbers from `2` up to `10`.'],
    quizEn: [
      {
        questionEn: 'Why is strict equality (`===`) safer than `==` in JavaScript?',
        optionsEn: [
          'It runs faster automatically',
          'It checks both the value AND the data type (so `5 !== "5"`)',
          'It only works on strings',
          'It replaces `for` loops'
        ],
        explanationEn: 'Strict equality `===` avoids confusing text `"5"` with the number `5`.'
      }
    ],
    assessmentEn: {
      titleEn: 'City Taxi Fare Rule',
      promptEn: 'Write an `if / else` check that prints `MWK 2500` for trips `<= 5km` and `MWK 5000` for longer trips.',
      passingCriteriaEn: ['Uses clean `if / else` logic', 'Prints the right MWK fare']
    }
  },

  'javascript/functions': {
    titleEn: 'Functions & Arrow Functions — Reusable Mini-Machines',
    introEn:
      'A **function** is like a mini-machine you build once and reuse anywhere. You feed it inputs, it performs a clear job, and it hands back (`return`) the answer.',
    objectivesEn: [
      'Write both traditional `function` declarations and modern arrow functions (`=>`).',
      'Pass inputs (parameters) in and send results back using `return`.'
    ],
    prerequisitesEn: ['Variables & Control Flow'],
    explanationSectionsEn: [
      {
        headingEn: 'How Parameters & return Work',
        bodyEn:
          'Think of a maize mill: you pour in maize (inputs / parameters), the mill grinds it (function body), and flour comes out (`return` value). Without `return`, the machine finishes work quietly without handing the answer back to you.'
      }
    ],
    syntaxNotesEn: '`const add = (a, b) => a + b;` returns the sum automatically when written on one line without `{}`.',
    lineByLineEn: [
      'Defines a reusable function named `perekaMoni` expecting two inputs: a name and a city.',
      'A concise arrow function that adds 16.5% VAT to any price passed in.'
    ],
    practicalDemoEn: {
      scenarioTitleEn: 'Hourly Wage Helper with a Default Rate',
      stepsEn: ['Create an arrow function multiplying hours worked by an hourly rate (defaulting to 2500 MWK).']
    },
    commonMistakesEn: ['Using curly braces `{ ... }` in an arrow function and forgetting the `return` keyword—causing it to return `undefined`.'],
    troubleshootingEn: [
      {
        symptomEn: 'Function returns `undefined` instead of my calculated answer',
        causeEn: 'The `return` statement is missing inside `{ ... }`.',
        fixEn: 'Add `return` right before the result you want to send back.'
      }
    ],
    exercisesEn: ['Write an arrow function `usdToMwk(usd)` that converts US dollars to MWK (`usd * 1750`).'],
    quizEn: [
      {
        questionEn: 'What does the `return` statement do inside a function?',
        optionsEn: [
          'Only prints text to the console',
          'Sends a value back to the caller and exits the function',
          'Creates a repeating loop'
        ],
        explanationEn: '`return` finishes the function immediately and hands the result back.'
      }
    ],
    assessmentEn: {
      titleEn: 'Invoice Helper Function',
      promptEn: 'Write a `calculateTotal(items)` function returning the total price of an array of numbers.',
      passingCriteriaEn: ['Returns the accurate sum cleanly']
    }
  },

  'javascript/closures': {
    titleEn: 'Closures, Lexical Scope & Async Promises Explained Simply',
    introEn:
      'A **closure** happens when an inner function remembers the variables created around it—even after the outer function has finished running. Combined with Promises, this unlocks private state and asynchronous code.',
    objectivesEn: [
      'Understand how inner functions remember outer scope variables (closures).',
      'Protect private variables like a bank balance using closures.',
      'Grasp how Promises represent future async results.'
    ],
    prerequisitesEn: ['Functions & Scope'],
    explanationSectionsEn: [
      {
        headingEn: 'How Does a Closure Actually Work?',
        bodyEn:
          'When you build a function inside another function, the inner function carries a private backpack (its closure) holding the outer variables it needs. Nobody outside can tamper with that balance directly—they must go through the safe helper methods you expose.'
      }
    ],
    syntaxNotesEn: '`function outer() { let count = 0; return () => ++count; }`',
    lineByLineEn: [
      'Creates a private `balance` variable hidden inside `createAccount`.',
      'An inner arrow function that remembers and updates that hidden `balance` whenever called.'
    ],
    practicalDemoEn: {
      scenarioTitleEn: 'Queue Ticket Dispenser Without Global Variables',
      stepsEn: ['Create a counter factory so each customer gets the next ticket number safely.']
    },
    commonMistakesEn: ['Assuming a closure stores a frozen snapshot—it keeps a live link to the outer variable itself.'],
    troubleshootingEn: [
      {
        symptomEn: 'Async data logs as `Promise { <pending> }`',
        causeEn: 'You logged a Promise before waiting for it to finish.',
        fixEn: 'Use `await` inside an `async` function or `.then(...)` to read the resolved value.'
      }
    ],
    exercisesEn: ['Write a `makeMultiplier(x)` closure returning a function that multiplies any number by `x`.'],
    quizEn: [
      {
        questionEn: 'What superpower does a JavaScript closure give you?',
        optionsEn: [
          'Removing CSS files automatically',
          'Keeping private variables alive and remembering outer scope safely',
          'Speeding up HTML tables'
        ],
        explanationEn: 'Closures preserve access to their surrounding lexical environment cleanly.'
      }
    ],
    assessmentEn: {
      titleEn: 'Safe Bank Balance Module',
      promptEn: 'Add a `withdraw(amount)` method to the account closure that refuses withdrawals larger than the current balance.',
      passingCriteriaEn: ['Never allows a negative balance']
    }
  },

  'javascript/professional-patterns': {
    titleEn: 'Clean Data Pipelines: map, filter, reduce & Immutability',
    introEn:
      'Instead of mutating arrays inside long nested `for` loops, professional JavaScript engineers chain `filter()`, `map()`, and `reduce()` to transform business data cleanly without accidental side effects.',
    objectivesEn: [
      'Transform, filter, and sum arrays cleanly using `map`, `filter`, and `reduce`.',
      'Avoid modifying original arrays directly (immutability).'
    ],
    prerequisitesEn: ['Closures & Objects'],
    explanationSectionsEn: [
      {
        headingEn: 'Think of Array Pipelines Like an Assembly Line',
        bodyEn:
          '`filter()` keeps only the items that pass a check, `map()` transforms each item into a new shape, and `reduce()` folds the entire list down into a single grand total—leaving the original array completely untouched.'
      }
    ],
    syntaxNotesEn: '`items.filter(x => x.qty > 0).reduce((sum, x) => sum + x.price, 0)`',
    lineByLineEn: [
      'Keeps only products with at least 1 unit sold.',
      'Adds up `price * quantity` across every sold item starting from `0`.'
    ],
    practicalDemoEn: {
      scenarioTitleEn: 'Honor Roll Filter',
      stepsEn: ['Keep students scoring 80 or above and extract just their names.']
    },
    commonMistakesEn: ['Forgetting the starting value (`0`) as the second argument to `.reduce()`.'],
    troubleshootingEn: [
      {
        symptomEn: '`reduce()` outputs `NaN` or `[object Object]`',
        causeEn: 'The initial accumulator value (`0`) was omitted, so `.reduce()` used the first object as the starting sum.',
        fixEn: 'Always pass `, 0` at the end: `.reduce((sum, item) => sum + item.price, 0)`.'
      }
    ],
    exercisesEn: ['Use `.reduce()` to find the largest number in `[1200, 8500, 4300]`.'],
    quizEn: [
      {
        questionEn: 'Which array method transforms every item into a new value while keeping the exact same array length?',
        optionsEn: ['filter', 'map', 'reduce', 'pop'],
        explanationEn: '`map()` always produces a brand-new array with one transformed item per original element.'
      }
    ],
    assessmentEn: {
      titleEn: 'POS Summary Engine',
      promptEn: 'Build a pure summary function returning `totalRevenue`, `itemCount`, and `topSellingItem` without mutating the input array.',
      passingCriteriaEn: ['Uses pure immutable transforms only']
    }
  },

  'python/basics-and-variables': {
    titleEn: 'Python Variables, Data Types, f-Strings & print()',
    introEn:
      'Python is famous for reading almost like plain English. It skips semicolons and curly braces, using clean 4-space indentation instead. In this lesson you will create your first variables, store text and numbers, and display formatted messages with `print()`.',
    objectivesEn: [
      'Create variables in Python without needing extra keywords like `let` or `var`.',
      'Tell the difference between text (`str`), whole numbers (`int`), decimals (`float`), and `bool`.',
      'Combine variables neatly inside messages using `f"..."` strings.'
    ],
    prerequisitesEn: ['None — ideal starting point for complete beginners'],
    explanationSectionsEn: [
      {
        headingEn: '1. Dynamic Typing: Python Automatically Knows the Type',
        bodyEn:
          'Unlike older languages where you must announce `int age = 20;`, in Python you simply write `age = 20` or `name = "Tadala"`. Think of `=` as putting a value inside a labeled box—Python immediately recognizes whether the box holds text (`str`), a whole number (`int`), or a decimal (`float`).'
      }
    ],
    syntaxNotesEn: '`print(f"Hello {name}")` — always place the letter `f` right before the opening quote.',
    lineByLineEn: [
      'Creates a variable `dzina` holding the string `"Tadala"`.',
      'Stores the whole number `20` inside `zaka`.',
      'Inserts variables directly into `{}` placeholders inside the `f"..."` message.'
    ],
    practicalDemoEn: {
      scenarioTitleEn: 'Simple Monthly Household Budget Calculator',
      stepsEn: ['Store your income, food, and rent expenses, then calculate the remaining balance in MWK.']
    },
    commonMistakesEn: [
      'Adding accidental leading spaces at the start of a line (`IndentationError`).',
      'Forgetting the `f` prefix before quotes when using `{variable}` inside `print()`.'
    ],
    troubleshootingEn: [
      {
        symptomEn: '`NameError: name ... is not defined`',
        causeEn: 'The variable name was misspelled, used before being created, or capitalized differently.',
        fixEn: 'Check spelling and uppercase/lowercase letters carefully (`Name` and `name` are two different variables).'
      }
    ],
    exercisesEn: ['Write a Python script calculating the area of a `40m x 25m` field and print the answer with an f-string.'],
    quizEn: [
      {
        questionEn: 'How does Python know which lines belong inside an `if` block or `def` function?',
        optionsEn: ['Curly braces `{}`', 'Indentation (usually 4 spaces)', 'Semicolons `;`'],
        explanationEn: 'Python uses consistent leading whitespace (indentation) to group code blocks.'
      }
    ],
    assessmentEn: {
      titleEn: 'Savings Calculator',
      promptEn: 'Write a short script that computes 10% savings from a salary and displays the amount cleanly in MWK.',
      passingCriteriaEn: ['Prints accurate MWK savings using an f-string']
    }
  },

  'python/lists-and-loops': {
    titleEn: 'Repeating Actions with for Loops Over Lists & Dictionaries',
    introEn:
      'Once you store multiple items inside a **List** (`["Lilongwe", "Blantyre"]`) or labeled details inside a **Dictionary** (`{"item": "Sugar", "price": 3200}`), a `for` loop lets Python visit every item automatically one by one.',
    objectivesEn: [
      'Store ordered collections in Lists (`[...]`) and labeled pairs in Dictionaries (`{key: value}`).',
      'Walk through every item cleanly using `for item in collection:` and `range()`.'
    ],
    prerequisitesEn: ['Python Variables & f-Strings'],
    explanationSectionsEn: [
      {
        headingEn: 'When to Pick a List vs a Dictionary',
        bodyEn:
          'Use a **List** when you just have an ordered lineup—like `["Maize", "Soya"]`. Use a **Dictionary** when every piece of data needs a label attached—like `{"crop": "Soya", "price": 22000}`.'
      }
    ],
    syntaxNotesEn: '`for item in my_list:` — remember the colon `:` at the end and 4 spaces inside.',
    lineByLineEn: [
      'Visits each city string inside `mizinda` one by one and assigns it to `m`.',
      'Runs the indented print line once for every city in the list.'
    ],
    practicalDemoEn: {
      scenarioTitleEn: 'Scanning Student Grades in One Loop',
      stepsEn: ['Loop over a list of exam marks and compute their total and average.']
    },
    commonMistakesEn: ['Forgetting the colon `:` at the end of the `for` line or forgetting to indent the body underneath it.'],
    troubleshootingEn: [
      {
        symptomEn: '`SyntaxError: expected ":"` or `IndentationError`',
        causeEn: 'The colon `:` after `for ... in ...` is missing, or lines underneath are not indented.',
        fixEn: 'End every `for` header with `:` and indent body lines by 4 spaces.'
      }
    ],
    exercisesEn: ['Loop through `range(1, 6)` and print the square of each number.'],
    quizEn: [
      {
        questionEn: 'Which brackets surround a Python List vs a Dictionary?',
        optionsEn: ['List uses `()` and Dict uses `[]`', 'List uses `[]` and Dict uses `{key: value}`', 'Both use `<>`'],
        explanationEn: 'Lists use square brackets `[...]`; Dictionaries use curly braces `{key: value}`.'
      }
    ],
    assessmentEn: {
      titleEn: 'Market Tally Loop',
      promptEn: 'Loop through a list of 4 prices and print the grand total.',
      passingCriteriaEn: ['Clean `for` loop summing all prices']
    }
  },

  'python/functions-and-modules': {
    titleEn: 'Writing Reusable Python Functions (def, return & Parameters)',
    introEn:
      'Whenever you find yourself copying the same Python code twice, wrap it inside a **function** with `def`. Give the function a clear name, feed in inputs, and hand back the answer with `return`.',
    objectivesEn: [
      'Define clean Python functions using `def function_name(inputs):`.',
      'Send calculated results back to the caller using `return`.'
    ],
    prerequisitesEn: ['Python Loops & Variables'],
    explanationSectionsEn: [
      {
        headingEn: 'Inside a Python Function',
        bodyEn:
          'Think of `def` as building your own custom Python command. Once defined, you can call that single name anywhere else in your program—even importing it across separate `.py` files.'
      }
    ],
    syntaxNotesEn: '`def add(a, b): return a + b`',
    lineByLineEn: ['Starts a reusable function block taking parameters and returning a computed value.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Reusable MWK VAT Calculator Function',
      stepsEn: ['Define `add_vat(amount)` once and call it on multiple prices.']
    },
    commonMistakesEn: ['Printing inside a function when you meant to `return` a number for further math.'],
    troubleshootingEn: [
      {
        symptomEn: '`TypeError: unsupported operand type(s) for +: "NoneType" and "int"`',
        causeEn: 'Your function used `print()` instead of `return`, so it gave back `None`.',
        fixEn: 'Replace or follow calculation with `return result`.'
      }
    ],
    exercisesEn: ['Write a function `greet(name)` returning `"Welcome, " + name + "!"`.'],
    quizEn: [
      {
        questionEn: 'Which keyword creates a new function in Python?',
        optionsEn: ['function', 'def', 'fn'],
        explanationEn: 'Python uses `def` (short for define) to create functions.'
      }
    ],
    assessmentEn: {
      titleEn: 'Reusable Helper Module',
      promptEn: 'Write a function converting kilograms to grams and test it with two inputs.',
      passingCriteriaEn: ['Uses `def` and `return` properly']
    }
  },

  'python/object-oriented-programming': {
    titleEn: 'Object-Oriented Python: Classes, Objects & __init__',
    introEn:
      'As programs grow bigger, bundling related data and actions together makes everything tidy. A **Class** is like a blueprint for a house; an **Object** is an actual house built from that blueprint.',
    objectivesEn: [
      'Understand the difference between a Class (blueprint) and an Object (real instance).',
      'Initialize object properties cleanly using `__init__` and `self`.'
    ],
    prerequisitesEn: ['Python Functions'],
    explanationSectionsEn: [
      {
        headingEn: 'Blueprints (`class`) and `self` Explained Simply',
        bodyEn:
          'When you draw a blueprint for a Student card (`class Student`), every card needs a `name` and `grade`. Each real student (`s1 = Student("Tadala", 90)`) gets their own independent data, while `self` simply means “this specific student object right here”.'
      }
    ],
    syntaxNotesEn: '`class Student: def __init__(self, name): self.name = name`',
    lineByLineEn: ['Defines a blueprint class and constructor method setting initial attributes on `self`.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Modeling a Shop Product Object',
      stepsEn: ['Define `Product(name, price)` with a method to apply a discount.']
    },
    commonMistakesEn: ['Forgetting `self` as the first parameter inside class methods.'],
    troubleshootingEn: [
      {
        symptomEn: '`TypeError: method() takes 1 positional argument but 2 were given`',
        causeEn: 'You omitted `self` in the method signature `def show():`.',
        fixEn: 'Always make `self` the first parameter: `def show(self):`.'
      }
    ],
    exercisesEn: ['Create a `Book(title, author)` class and instantiate one book object.'],
    quizEn: [
      {
        questionEn: 'Which special method runs automatically when you create a new Python object?',
        optionsEn: ['__start__', '__init__', '__main__'],
        explanationEn: '`__init__` initializes each newly created object instance.'
      }
    ],
    assessmentEn: {
      titleEn: 'Customer Class Design',
      promptEn: 'Create a `Customer` class storing name and balance with a `deposit(amount)` method.',
      passingCriteriaEn: ['Uses `class`, `__init__`, and `self` accurately']
    }
  },

  'c/c-basics': {
    titleEn: 'C Foundations: How C Compiles, Variables & printf()',
    introEn:
      'C is the bedrock systems language behind Linux, Windows, and microcontrollers. Before your C code runs, a **compiler** translates every line directly into fast machine instructions for your CPU.',
    objectivesEn: [
      'Understand why C programs compile through `main()` before running.',
      'Declare typed variables (`int`, `float`, `char`) and print formatted output with `printf()`.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'Why C Asks for Data Types Upfront',
        bodyEn:
          'Because C works closely with raw hardware memory, it wants to know the exact box size ahead of time (`int` for whole numbers, `double` for decimals, `char` for single letters) so it can run at blazing speed.'
      }
    ],
    syntaxNotesEn: '`int age = 21; printf("Age: %d\\n", age);`',
    lineByLineEn: ['Includes standard I/O declarations and runs the entry `main()` function returning `0`.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Printing an Itemized Receipt in C',
      stepsEn: ['Store integer quantity and total price, then print using `%d`.']
    },
    commonMistakesEn: ['Using `%d` for a floating-point decimal (use `%f`) or omitting `;` at the end of a statement.'],
    troubleshootingEn: [
      {
        symptomEn: '`expected ";" before "}" token`',
        causeEn: 'Missing semicolon `;` on the previous line.',
        fixEn: 'End every C statement with `;`.'
      }
    ],
    exercisesEn: ['Write a C `printf` line printing the sum of `15 + 25` using `%d`.'],
    quizEn: [
      {
        questionEn: 'Where does every standalone C program begin executing?',
        optionsEn: ['start()', 'main()', 'init()'],
        explanationEn: 'The OS loader always enters a C program at `int main()`.'
      }
    ],
    assessmentEn: {
      titleEn: 'C Format Specifier Check',
      promptEn: 'Print an integer and a decimal price cleanly using `printf`.',
      passingCriteriaEn: ['Matches `%d` and `%.2f` correctly']
    }
  },

  'c/pointers-and-memory': {
    titleEn: 'C Pointers & Memory Addresses Made Simple',
    introEn:
      'Think of computer RAM like a street of numbered houses. A normal variable holds the person living inside a house; a **pointer** simply holds the *house address* itself so you can visit or update it directly.',
    objectivesEn: [
      'Understand `&` (“address of”) and `*` (“value inside that address”).',
      'See why pointers enable fast arrays and dynamic memory.'
    ],
    prerequisitesEn: ['C Basics & Variables'],
    explanationSectionsEn: [
      {
        headingEn: '& vs * Without the Mystery',
        bodyEn:
          'Write `int *ptr = &x;` and read it left-to-right: `&x` asks “which house number does `x` live at?”, and `*ptr` knocks on that door to read or modify the value inside.'
      }
    ],
    syntaxNotesEn: '`int x = 10; int *p = &x; *p = 20;` updates `x` to `20`.',
    lineByLineEn: ['Stores the memory address of `x` in pointer `p` and reads back its value.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Updating a Balance Through Its Pointer',
      stepsEn: ['Inspect both the stored value and dereferenced update.']
    },
    commonMistakesEn: ['Dereferencing an uninitialized or `NULL` pointer, which crashes the program (`SIGSEGV`).'],
    troubleshootingEn: [
      {
        symptomEn: 'Segmentation Fault (core dumped)',
        causeEn: 'Your code tried reading or writing an invalid or `NULL` memory address.',
        fixEn: 'Initialize pointers to valid addresses or `NULL` and check `if (ptr != NULL)` first.'
      }
    ],
    exercisesEn: ['Assign a pointer `int *p = &score;` and update `score` through `*p = 95;`.'],
    quizEn: [
      {
        questionEn: 'Which operator gives you the memory address of a C variable?',
        optionsEn: ['*', '&', '%'],
        explanationEn: '`&` is the address-of operator; `*` dereferences a pointer.'
      }
    ],
    assessmentEn: {
      titleEn: 'Swap Two Numbers via Pointers',
      promptEn: 'Explain why `swap(int *a, int *b)` needs pointers instead of plain `int` copies.',
      passingCriteriaEn: ['Explains pass-by-reference mutation via addresses']
    }
  },

  'cpp/cpp-fundamentals': {
    titleEn: 'C++ Fundamentals: std::cout Streams, Variables & STL Basics',
    introEn:
      'C++ builds directly on C’s raw speed by adding modern type-safe streams (`std::cout`), automatic strings (`std::string`), dynamic resizable arrays (`std::vector`), and object-oriented tools.',
    objectivesEn: [
      'Print cleanly to the console using `std::cout` and `<<`.',
      'Use `std::string` and `std::vector` instead of fragile raw C character arrays.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'Why `std::cout` Beats `printf` for Beginners',
        bodyEn:
          'With `std::cout << price << endl;`, you never have to remember `%d` vs `%lf` format codes—C++ automatically knows how to print each data type safely.'
      }
    ],
    syntaxNotesEn: '`cout << "Total: " << total << endl;`',
    lineByLineEn: ['Streams text and variable values cleanly to console output ending with a newline.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Printing an Order Total with C++ Streams',
      stepsEn: ['Combine text labels and arithmetic inside `cout`.']
    },
    commonMistakesEn: ['Confusing stream output `<<` (`cout`) with stream input `>>` (`cin`).'],
    troubleshootingEn: [
      {
        symptomEn: '`cout` was not declared in this scope',
        causeEn: 'Forgot `<iostream>` or `std::` namespace prefix.',
        fixEn: 'Include `#include <iostream>` and write `std::cout`.'
      }
    ],
    exercisesEn: ['Print `25 * 40` using `cout << (25 * 40) << endl;`.'],
    quizEn: [
      {
        questionEn: 'Which C++ header gives you `std::cout` and `std::cin`?',
        optionsEn: ['<stdio.h>', '<iostream>', '<vector>'],
        explanationEn: '`<iostream>` defines standard input/output stream objects.'
      }
    ],
    assessmentEn: {
      titleEn: 'C++ STL Readiness',
      promptEn: 'Explain one major advantage of `std::vector` over fixed-size C arrays.',
      passingCriteriaEn: ['Mentions safe automatic resizing and `.size()` tracking']
    }
  },

  'java/java-oop-basics': {
    titleEn: 'Java Foundations: Classes, main() & System.out.println()',
    introEn:
      'Java’s motto is “Write Once, Run Anywhere”: the Java Virtual Machine (JVM) lets your compiled code run cleanly on Windows, macOS, Linux, and Android phones alike.',
    objectivesEn: [
      'Write a basic Java class containing the `main` entry method.',
      'Declare `String` and `int` variables and print messages cleanly.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'Everything Lives Inside a Class',
        bodyEn:
          'In Java, all code lives inside a named `class` matching its filename (`Main.java` -> `public class Main`), and execution always starts inside `public static void main(String[] args)`.'
      }
    ],
    syntaxNotesEn: '`System.out.println("Hello Malawi");` — note uppercase `S` in `System` and `String`.',
    lineByLineEn: ['Prints a complete line of text to the terminal window.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Printing a Student Fee Receipt Line',
      stepsEn: ['Store a student name and amount, then print the formatted notice.']
    },
    commonMistakesEn: ['Typing lowercase `string` instead of capitalized `String`.'],
    troubleshootingEn: [
      {
        symptomEn: 'Class name does not match filename error',
        causeEn: 'Your `public class` name differs from the `.java` file name.',
        fixEn: 'Ensure `public class Main` lives inside `Main.java`.'
      }
    ],
    exercisesEn: ['Declare `String name = "Chisomo";` and print a greeting with `System.out.println`.'],
    quizEn: [
      {
        questionEn: 'What component runs compiled Java `.class` bytecode on your computer?',
        optionsEn: ['DOM', 'JVM (Java Virtual Machine)', 'SQL'],
        explanationEn: 'The JVM translates Java bytecode into instructions for your operating system.'
      }
    ],
    assessmentEn: {
      titleEn: 'Java Class Check',
      promptEn: 'Explain the difference between a Java `class` and an `interface`.',
      passingCriteriaEn: ['Distinguishes concrete implementation vs behavior contract']
    }
  },

  'php/php-basics': {
    titleEn: 'PHP 8 Basics: $ Variables, Strings & Server Output',
    introEn:
      'PHP runs on the **web server** before a web page ever reaches the user’s browser. It prepares data, talks to databases like MySQL, and sends clean HTML back to the screen.',
    objectivesEn: [
      'Create PHP variables starting with the `$` symbol.',
      'Output text and calculated numbers using `echo`.'
    ],
    prerequisitesEn: ['HTML Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'Why Is PHP So Popular for Websites?',
        bodyEn:
          'Most affordable web hosting plans support PHP + MySQL out of the box, and platforms like WordPress and Laravel power millions of business sites worldwide.'
      }
    ],
    syntaxNotesEn: '`$price = 5000; echo "MWK " . $price;` — every variable starts with `$` and every line ends with `;`.',
    lineByLineEn: ['Creates a PHP string variable `$dzina` storing `"Mphatso"`.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Generating a Server Receipt Line',
      stepsEn: ['Store `$item` and `$qty` in PHP variables and print them with `echo`.']
    },
    commonMistakesEn: ['Forgetting the `$` prefix on a variable or forgetting the trailing semicolon `;`.'],
    troubleshootingEn: [
      {
        symptomEn: 'Undefined variable warning',
        causeEn: 'A variable name has a typo or is missing `$`.',
        fixEn: 'Verify `$name` is spelled identically everywhere.'
      }
    ],
    exercisesEn: ['Create `$city = "Lilongwe";` and print `"City: Lilongwe"` using `echo`.'],
    quizEn: [
      {
        questionEn: 'Which symbol must begin every variable name in PHP?',
        optionsEn: ['@', '$', '#'],
        explanationEn: 'All PHP variables start with a dollar sign (`$`).'
      }
    ],
    assessmentEn: {
      titleEn: 'PDO Prepared Statements Check',
      promptEn: 'Explain why PDO prepared statements stop SQL injection attacks.',
      passingCriteriaEn: ['Separates SQL command structure from untrusted user data']
    }
  },

  'typescript/types-and-interfaces': {
    titleEn: 'TypeScript Basics: Static Types & Interfaces Explained',
    introEn:
      'Imagine writing a school form where someone accidentally writes `"twenty"` in the Age box instead of `20`. TypeScript adds smart labels (`: string`, `: number`) on top of JavaScript so your editor catches those mix-ups **before** users ever open your site.',
    objectivesEn: [
      'Annotate variables with `: string`, `: number`, and `: boolean`.',
      'Describe object shapes cleanly using `interface`.'
    ],
    prerequisitesEn: ['JavaScript Variables & Objects'],
    explanationSectionsEn: [
      {
        headingEn: 'Catching Typos Before Code Even Runs',
        bodyEn:
          'TypeScript checks your types while you edit, then compiles cleanly into ordinary JavaScript so every browser can run it at full speed.'
      }
    ],
    syntaxNotesEn: '`interface Customer { name: string; balance: number; }`',
    lineByLineEn: [
      'Defines a strict contract requiring `name` (string), `score` (number), and `passed` (boolean).',
      'Creates a student object checked automatically against that `interface`.'
    ],
    practicalDemoEn: {
      scenarioTitleEn: 'Typed Product Price Check',
      stepsEn: ['Define an interface requiring a product name (`string`) and price (`number`).']
    },
    commonMistakesEn: ['Using `: any` everywhere, which turns off TypeScript’s helpful safety checks.'],
    troubleshootingEn: [
      {
        symptomEn: '`Property does not exist on type ...`',
        causeEn: 'You accessed a field name not listed inside the `interface`.',
        fixEn: 'Fix the spelling typo or add the field cleanly to the interface.'
      }
    ],
    exercisesEn: ['Write a `Car` interface with `color: string` and `year: number`.'],
    quizEn: [
      {
        questionEn: 'How does TypeScript make large web projects safer?',
        optionsEn: [
          'It deletes CSS files',
          'It catches type mismatches and typos before code runs in the browser',
          'It stores database passwords'
        ],
        explanationEn: 'Static type checking catches data-shape mistakes at compile time.'
      }
    ],
    assessmentEn: {
      titleEn: 'Generic ApiResponse<T>',
      promptEn: 'Write a generic `ApiResponse<T>` interface with `data: T` and `ok: boolean`.',
      passingCriteriaEn: ['Uses generic `<T>` parameter accurately']
    }
  },

  // ==================== WEB DEVELOPMENT ====================
  'html/semantic-html': {
    titleEn: 'HTML Structure & Semantic Tags (<header>, <main>, <footer>)',
    introEn:
      'Think of **HTML** as the skeleton and walls of a house. Instead of putting everything inside plain `<div>` boxes, **semantic tags** like `<header>`, `<nav>`, `<main>`, and `<footer>` tell both browsers and screen readers what each part of your page means.',
    objectivesEn: [
      'Organize a clean HTML5 page using `<header>`, `<main>`, `<section>`, and `<footer>`.',
      'Make pages friendly for Google search and visually impaired readers.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'Why Semantic Tags Matter',
        bodyEn:
          'Just like labeling rooms “Kitchen”, “Bedroom”, and “Entrance” helps guests navigate a building, tags like `<nav>` and `<main>` let screen readers jump straight to the page’s content.'
      }
    ],
    syntaxNotesEn: '`<header>...</header> <main>...</main> <footer>...</footer>` — use only one `<h1>` per page.',
    lineByLineEn: ['Wraps the top navigation banner, primary content region, and bottom footer cleanly.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Structuring a Local Business Homepage',
      stepsEn: ['Assemble header, main article, and footer with clean heading hierarchy.']
    },
    commonMistakesEn: ['Putting 5 different `<h1>` tags on one page or wrapping clickable links inside `<div>` instead of `<a>` / `<button>`.'],
    troubleshootingEn: [
      {
        symptomEn: 'Layout looks broken or nested awkwardly',
        causeEn: 'A closing HTML tag (`</section>` or `</div>`) was forgotten.',
        fixEn: 'Match every opening tag `<tag>` with its closing partner `</tag>`.'
      }
    ],
    exercisesEn: ['Add a `<section>` with an `<h2>` heading and a short `<p>` inside `<main>`.'],
    quizEn: [
      {
        questionEn: 'Which HTML5 tag wraps the primary unique content of a page?',
        optionsEn: ['<div>', '<main>', '<span>'],
        explanationEn: '`<main>` identifies the central content area for browsers and assistive tools.'
      }
    ],
    assessmentEn: {
      titleEn: 'Semantic Landing Page Audit',
      promptEn: 'Replace generic `<div>` tags with `<header>`, `<nav>`, `<main>`, and `<footer>`.',
      passingCriteriaEn: ['Proper HTML5 landmarks and single `<h1>`']
    }
  },

  'html/forms': {
    titleEn: 'HTML Forms, Inputs & Built-In Browser Validation',
    introEn:
      'Forms are how websites listen to visitors—letting them type their name, pick an option, or send a message. Pairing every `<input>` with a `<label>` and built-in rules like `required` prevents empty or broken submissions.',
    objectivesEn: [
      'Connect every `<input>` cleanly to a `<label for="...">`.',
      'Use `type="email"`, `required`, and `minlength` for instant validation.'
    ],
    prerequisitesEn: ['HTML Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'Accessible Labels & Smart Input Types',
        bodyEn:
          'Matching `<label for="email">` with `<input id="email" type="email">` lets users click the label text to focus the box and opens the `@` keyboard automatically on phones.'
      }
    ],
    syntaxNotesEn: '`<label for="nm">Name</label><input id="nm" type="text" required />`',
    lineByLineEn: ['Pairs an accessible label with a validated input field and submit button.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Customer Contact Form',
      stepsEn: ['Build name, email, and submit button with native browser checks.']
    },
    commonMistakesEn: ['Using `placeholder` text instead of a real `<label>` (placeholders disappear as soon as the user types!).'],
    troubleshootingEn: [
      {
        symptomEn: 'Clicking the label does not focus the input box',
        causeEn: 'The `for="..."` attribute on `<label>` does not match the input’s `id="..."`.',
        fixEn: 'Give both the exact same identifier string.'
      }
    ],
    exercisesEn: ['Add an email input (`type="email" required`) with a matching `<label>`.'],
    quizEn: [
      {
        questionEn: 'Which attribute connects a `<label>` directly to an `<input>` element?',
        optionsEn: ['class', 'for (matching input id)', 'placeholder'],
        explanationEn: '`for` matches the target input’s `id` attribute.'
      }
    ],
    assessmentEn: {
      titleEn: 'Registration Form Check',
      promptEn: 'Build a clean 3-field signup form using semantic labels and `required`.',
      passingCriteriaEn: ['All inputs properly labeled and validated']
    }
  },

  'css/flexbox-and-grid': {
    titleEn: 'CSS Box Model, Flexbox & Modern Grid Layouts',
    introEn:
      'If HTML is the skeleton of a page, **CSS** is the paint, spacing, and furniture arrangement. Understanding how every element is a rectangular box—and how Flexbox/Grid line up boxes cleanly—makes page design effortless.',
    objectivesEn: [
      'Master the 4 layers of the Box Model: Content, Padding, Border, and Margin.',
      'Align cards neatly side-by-side using Flexbox and CSS Grid.'
    ],
    prerequisitesEn: ['HTML Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'Padding vs Margin Made Crystal Clear',
        bodyEn:
          '**Padding** is breathing room *inside* a box between its text and its border; **Margin** is outer space pushing *neighboring* boxes away. Setting `box-sizing: border-box` stops padding from making boxes unexpectedly wider.'
      }
    ],
    syntaxNotesEn: '`display: flex; gap: 16px; justify-content: space-between;`',
    lineByLineEn: ['Turns a container into a flexible row with consistent spacing between children.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Two-Card Feature Row',
      stepsEn: ['Style two cards side by side using Flexbox and `gap`.']
    },
    commonMistakesEn: ['Forgetting `box-sizing: border-box`, causing padded cards to overflow horizontally on phones.'],
    troubleshootingEn: [
      {
        symptomEn: 'Cards squash together or overflow off the edge of mobile screens',
        causeEn: 'Flex row has fixed widths and no `flex-wrap: wrap`.',
        fixEn: 'Add `flex-wrap: wrap` or use CSS Grid `repeat(auto-fit, minmax(240px, 1fr))`.'
      }
    ],
    exercisesEn: ['Change `gap: 12px` to `gap: 24px` and add `border-radius: 12px` to the card preview.'],
    quizEn: [
      {
        questionEn: 'Which CSS property adds breathing space *inside* a card’s border?',
        optionsEn: ['margin', 'padding', 'z-index'],
        explanationEn: '`padding` creates inner space between content and border; `margin` is outside the border.'
      }
    ],
    assessmentEn: {
      titleEn: 'Responsive Card Row',
      promptEn: 'Center a header and line up three cards evenly using Flexbox or Grid.',
      passingCriteriaEn: ['Clean Box Model spacing and responsive wrap']
    }
  },

  'responsive-web-design/media-queries-mobile-first': {
    titleEn: 'Mobile-First Design & Responsive Media Queries',
    introEn:
      'Over 80% of people browse the web on mobile phones first. **Mobile-first design** means building a clean single-column phone layout first, then expanding into multi-column grids as screens get wider.',
    objectivesEn: [
      'Include the responsive `<meta name="viewport">` tag on every page.',
      'Use `@media (min-width: 768px)` queries to scale layouts smoothly.'
    ],
    prerequisitesEn: ['CSS Box Model & Flexbox'],
    explanationSectionsEn: [
      {
        headingEn: 'Why Mobile-First Is Easier to Maintain',
        bodyEn:
          'Starting with a clean vertical stack on mobile ensures nothing ever overflows sideways. Then you progressively enhance larger tablet and desktop views with `min-width` media queries.'
      }
    ],
    syntaxNotesEn: '`@media (min-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }`',
    lineByLineEn: ['Applies multi-column rules only once the screen reaches tablet width or wider.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Responsive Card Stack',
      stepsEn: ['Preview cards stacking cleanly on narrow screens and pairing up on wide views.']
    },
    commonMistakesEn: ['Hardcoding `width: 900px` on a container instead of `max-width: 900px; width: 100%;`.'],
    troubleshootingEn: [
      {
        symptomEn: 'Page looks zoomed out like a tiny desktop sheet on phones',
        causeEn: 'Missing viewport meta tag in HTML `<head>`.',
        fixEn: 'Add `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.'
      }
    ],
    exercisesEn: ['Change a fixed `width: 600px` rule to `max-width: 600px; width: 100%;`.'],
    quizEn: [
      {
        questionEn: 'Which media query targets tablets and laptops starting at 768px and up?',
        optionsEn: ['max-width: 400px', 'min-width: 768px', 'font-size: 768px'],
        explanationEn: '`min-width: 768px` activates styles on viewports 768px wide or larger.'
      }
    ],
    assessmentEn: {
      titleEn: 'Zero-Overflow Mobile Audit',
      promptEn: 'Describe how `max-width` and `min-width` work together for phone-to-desktop layouts.',
      passingCriteriaEn: ['Covers fluid containers and progressive breakpoints']
    }
  },

  'bootstrap/bootstrap-grid-cards': {
    titleEn: 'Bootstrap 5 Grid System (row, col-md-6) & Cards',
    introEn:
      'Bootstrap 5 saves hours of repetitive CSS by giving you a ready-made 12-column responsive grid (`container -> row -> col-*`), clean cards, navigation bars, and Light/Dark theme support out of the box.',
    objectivesEn: [
      'Nest `.container`, `.row`, and `.col-md-6` / `.col-lg-4` classes accurately.',
      'Build crisp responsive cards using spacing utilities like `p-4` and `g-4`.'
    ],
    prerequisitesEn: ['HTML & CSS Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'How the 12-Column Grid Works',
        bodyEn:
          'Imagine each `.row` divided into 12 equal slices. Placing two `.col-md-6` columns fills 6 + 6 = 12 slices side by side on medium/large screens, and automatically stacks them cleanly 1-per-row on phones!'
      }
    ],
    syntaxNotesEn: '`<div class="row g-4"><div class="col-md-6">...</div><div class="col-md-6">...</div></div>`',
    lineByLineEn: ['Wraps responsive columns inside a `.row` with `g-4` gutter spacing.'],
    practicalDemoEn: {
      scenarioTitleEn: '2-Column Feature Showcase',
      stepsEn: ['Preview responsive Bootstrap cards adapting cleanly across widths.']
    },
    commonMistakesEn: ['Placing `.col-*` elements outside a `.row` or forgetting `g-*` gutters.'],
    troubleshootingEn: [
      {
        symptomEn: 'Columns touch each other with zero gap',
        causeEn: 'No gutter class (`g-3` / `g-4`) on `.row`.',
        fixEn: 'Add `g-4` onto the parent `<div class="row g-4">`.'
      }
    ],
    exercisesEn: ['Turn a 2-column `.col-md-6` row into a 3-column `.col-md-4` grid.'],
    quizEn: [
      {
        questionEn: 'How many total columns make up one full row in Bootstrap’s grid system?',
        optionsEn: ['10', '12', '16'],
        explanationEn: 'Bootstrap uses a 12-column grid (`col-4` x 3, `col-6` x 2, etc.).'
      }
    ],
    assessmentEn: {
      titleEn: 'Bootstrap Grid Plan',
      promptEn: 'Build a responsive grid showing 1 column on phones, 2 on tablets, and 3 on laptops.',
      passingCriteriaEn: ['Uses `col-12 col-md-6 col-lg-4` correctly']
    }
  },

  'react/hooks': {
    titleEn: 'React Components, Props & useState Hook',
    introEn:
      'Instead of manually hunting down HTML tags to update screen text, React lets you break your UI into reusable **Components** (like LEGO bricks) whose screen appearance updates automatically whenever their **State** changes.',
    objectivesEn: [
      'Build functional React components returning JSX.',
      'Pass read-only data via `props` and manage interactive memory with `useState`.'
    ],
    prerequisitesEn: ['JavaScript Functions & Arrays'],
    explanationSectionsEn: [
      {
        headingEn: 'Props vs State in Plain Words',
        bodyEn:
          '**Props** are instructions handed *down* to a component from its parent (like settings on a toaster). **State** (`useState`) is a component’s own private memory (like how many times you clicked a button)—whenever you call its setter function, React re-draws just the changed UI!'
      }
    ],
    syntaxNotesEn: '`const [count, setCount] = useState(0);` — never mutate `count` directly; always call `setCount`.',
    lineByLineEn: ['Declares interactive component state and renders JSX reacting to clicks.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Interactive Click Counter Component',
      stepsEn: ['Click the button inside the live React preview and watch state update instantly.']
    },
    commonMistakesEn: ['Modifying an array or object in state directly (`items.push(x)`) instead of creating a fresh copy (`setItems([...items, x])`).'],
    troubleshootingEn: [
      {
        symptomEn: 'Screen stays frozen even though state array changed',
        causeEn: 'Mutated the existing array/object in place instead of passing a new reference.',
        fixEn: 'Always pass a new array/object: `setItems(prev => [...prev, newItem])`.'
      }
    ],
    exercisesEn: ['Add a Reset button calling `setCount(0)` to the React counter.'],
    quizEn: [
      {
        questionEn: 'Why must you use `setCount(...)` instead of writing `count = count + 1` in React?',
        optionsEn: [
          'Direct reassignment does not tell React to re-render the screen',
          'Variables cannot hold numbers in React',
          'CSS forbids `=`'
        ],
        explanationEn: 'Calling the `useState` setter triggers React to schedule a fresh UI render.'
      }
    ],
    assessmentEn: {
      titleEn: 'Interactive Counter & Toggle',
      promptEn: 'Explain when to pass data as `props` vs store it in `useState`.',
      passingCriteriaEn: ['Distinguishes parent-owned read-only inputs vs local mutable state']
    }
  },

  'vue/vue-composition-basics': {
    titleEn: 'Vue 3 Templates, ref() & Two-Way Binding (v-model)',
    introEn:
      'Vue 3 makes building reactive web pages wonderfully straightforward: write standard HTML templates, track changing values with `ref()`, and sync input boxes automatically with `v-model`.',
    objectivesEn: [
      'Create reactive state values using Vue 3 `ref()`.',
      'Bind form inputs cleanly using `v-model` and handle clicks with `@click`.'
    ],
    prerequisitesEn: ['HTML & JavaScript Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'How Reactive `ref()` Works',
        bodyEn:
          'Wrapping a value in `ref(0)` puts a tiny watcher around it. Whenever `count.value++` runs, Vue automatically refreshes any `{{ count }}` placeholders on screen.'
      }
    ],
    syntaxNotesEn: '`const name = ref(""); <input v-model="name" />`',
    lineByLineEn: ['Demonstrates reactive state updates mirrored cleanly in UI output.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Reactive Greeting Input Simulation',
      stepsEn: ['Simulate updating a reactive ref value and watching output update.']
    },
    commonMistakesEn: ['Forgetting `.value` when reading or updating a `ref()` inside `<script setup>`.'],
    troubleshootingEn: [
      {
        symptomEn: 'Updating a variable inside `<script>` shows `[object Object]` or never updates',
        causeEn: 'Updated the `ref` wrapper itself instead of `myRef.value`.',
        fixEn: 'Inside JavaScript, always read/write `myRef.value`.'
      }
    ],
    exercisesEn: ['Update the sample reactive state to double a quantity on click.'],
    quizEn: [
      {
        questionEn: 'Which Vue directive creates automatic two-way sync between an `<input>` and state?',
        optionsEn: ['v-if', 'v-model', 'v-once'],
        explanationEn: '`v-model` keeps the input element and reactive state synchronized.'
      }
    ],
    assessmentEn: {
      titleEn: 'Vue Reactivity Check',
      promptEn: 'Contrast `v-model` two-way binding with one-way `{{ }}` interpolation.',
      passingCriteriaEn: ['Accurately explains reactive input sync vs display interpolation']
    }
  },

  'angular/angular-components-di': {
    titleEn: 'Angular Components, Dependency Injection & Signals',
    introEn:
      'Angular is a batteries-included TypeScript framework used for enterprise web apps. It pairs strongly typed Components, clean Dependency Injection services, and modern fine-grained Signals.',
    objectivesEn: [
      'Understand how Angular separates Component views from injectable Services.',
      'Use `signal()` for crisp, fast reactive state updates.'
    ],
    prerequisitesEn: ['TypeScript Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'Why Dependency Injection Helps Teams',
        bodyEn:
          'Instead of every screen creating its own API client, Angular lets you define one shared Service (e.g., `OrderService`) and injects it cleanly wherever needed—making testing and maintenance much easier.'
      }
    ],
    syntaxNotesEn: '`count = signal(0); this.count.update(n => n + 1);`',
    lineByLineEn: ['Models an Angular signal-based state update cleanly in TypeScript/JS.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Signal State Counter Pattern',
      stepsEn: ['Trace initializing a signal value and updating it cleanly.']
    },
    commonMistakesEn: ['Putting heavy API fetch logic directly inside Component UI templates instead of Services.'],
    troubleshootingEn: [
      {
        symptomEn: 'Function displays `[Function]` instead of signal number in template',
        causeEn: 'Signals in Angular are read by calling them like a function: `count()`.',
        fixEn: 'Write `{{ count() }}` with parentheses.'
      }
    ],
    exercisesEn: ['Create a signal simulation that toggles an active boolean state.'],
    quizEn: [
      {
        questionEn: 'How do you read the current value inside an Angular Signal?',
        optionsEn: ['count.read', 'count()', 'get(count)'],
        explanationEn: 'Angular Signals are invoked as zero-argument functions (`count()`).'
      }
    ],
    assessmentEn: {
      titleEn: 'Angular Architecture Check',
      promptEn: 'Explain why shared data logic belongs in an injectable Service rather than a UI component.',
      passingCriteriaEn: ['Covers separation of concerns and testability']
    }
  },

  'nodejs/node-event-loop': {
    titleEn: 'Node.js Non-Blocking I/O & Backend Architecture',
    introEn:
      'Node.js takes JavaScript out of the browser and runs it on **backend servers**—letting one language power both your website frontend and your API, database queries, and file tasks.',
    objectivesEn: [
      'Understand how Node.js handles thousands of concurrent users using non-blocking I/O.',
      'Distinguish CPU-heavy work from fast asynchronous network/disk I/O.'
    ],
    prerequisitesEn: ['JavaScript Async Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'One Fast Waiter Serving Many Tables',
        bodyEn:
          'Imagine one waiter who takes Table 1’s order to the kitchen and—instead of standing idle waiting for food to cook—immediately serves Tables 2, 3, and 4. That is Node.js’s non-blocking Event Loop!'
      }
    ],
    syntaxNotesEn: '`import fs from "node:fs/promises"; const txt = await fs.readFile("data.txt", "utf8");`',
    lineByLineEn: ['Demonstrates non-blocking asynchronous completion ordering in Node.js.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Async Task Ordering Trace',
      stepsEn: ['Observe immediate tasks completing before asynchronous callbacks fire.']
    },
    commonMistakesEn: ['Calling `fs.readFileSync()` inside busy web request handlers, which blocks every visitor until the file finishes reading.'],
    troubleshootingEn: [
      {
        symptomEn: 'API slows down for all users during a single heavy request',
        causeEn: 'A synchronous loop or `Sync` file method blocked the single Event Loop thread.',
        fixEn: 'Use async `fs/promises` for I/O and Worker Threads for heavy math.'
      }
    ],
    exercisesEn: ['Trace the execution order of two synchronous logs and a `Promise.resolve().then(...)` callback.'],
    quizEn: [
      {
        questionEn: 'Why should Node.js web servers prefer `fs/promises` over `readFileSync`?',
        optionsEn: [
          'Sync methods block the Event Loop and stall all other connected users',
          'Promises take up more hard drive space',
          'Sync methods delete JSON files'
        ],
        explanationEn: 'Non-blocking async I/O keeps the Event Loop free to serve other requests.'
      }
    ],
    assessmentEn: {
      titleEn: 'Event Loop Check',
      promptEn: 'Explain the restaurant waiter analogy for Node.js non-blocking I/O.',
      passingCriteriaEn: ['Explains concurrent I/O waiting vs single-thread blocking']
    }
  },

  'expressjs/express-middleware': {
    titleEn: 'Express.js Middleware Pipeline (req, res, next)',
    introEn:
      'Express.js organizes backend web servers like an airport security & check-in line: every incoming **Request** (`req`) passes through clean **Middleware** stations (logging, auth check, JSON parsing) before reaching your final **Response** (`res`).',
    objectivesEn: [
      'Understand the three Express arguments: `req`, `res`, and `next`.',
      'Pass control smoothly down the pipeline or stop early on invalid requests.'
    ],
    prerequisitesEn: ['Node.js Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'How Middleware Connects Together',
        bodyEn:
          'Each middleware inspects or attaches info to `req` (like `req.user`) and then calls `next()` to pass the baton forward—or calls `res.status(401).json(...)` to reject unauthorized traffic immediately.'
      }
    ],
    syntaxNotesEn: '`app.use((req, res, next) => { console.log(req.url); next(); });`',
    lineByLineEn: ['Simulates sequential Express middleware execution passing `req` forward via `next()`.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Auth Guard Middleware Simulation',
      stepsEn: ['Run a request with and without a valid token to watch middleware short-circuit cleanly.']
    },
    commonMistakesEn: ['Forgetting to call either `next()` or `res.send()`/`res.json()`, leaving the browser spinning forever!'],
    troubleshootingEn: [
      {
        symptomEn: 'Browser request hangs forever and eventually times out',
        causeEn: 'A middleware neither sent a response (`res.json`) nor called `next()`.',
        fixEn: 'Ensure every execution path ends with `res.*` or invokes `next()`.'
      }
    ],
    exercisesEn: ['Add a timestamp property inside a simulated Express logger middleware.'],
    quizEn: [
      {
        questionEn: 'In Express middleware `(req, res, next)`, what happens if you forget both `next()` and `res.send()`?',
        optionsEn: ['Express automatically returns 200 OK', 'The client request hangs indefinitely', 'The server restarts'],
        explanationEn: 'Every middleware must either send a response or pass control with `next()`.'
      }
    ],
    assessmentEn: {
      titleEn: 'Middleware Order Check',
      promptEn: 'Why must `app.use(express.json())` appear *before* routes that read `req.body`?',
      passingCriteriaEn: ['Middleware runs sequentially top-to-bottom']
    }
  },

  'rest-apis/http-methods-status-codes': {
    titleEn: 'REST APIs: HTTP Verbs (GET, POST, PATCH, DELETE) & Status Codes',
    introEn:
      'A **REST API** is the polite waiter carrying structured JSON data between a mobile/web frontend and a backend database using standard HTTP verbs and clear numeric status codes.',
    objectivesEn: [
      'Pick the right HTTP verb: `GET` (read), `POST` (create), `PATCH` (update), `DELETE` (remove).',
      'Return meaningful status codes (`200`, `201`, `400`, `401`, `404`, `500`).'
    ],
    prerequisitesEn: ['JSON & Web Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'Reading Status Codes at a Glance',
        bodyEn:
          '`2xx` means Success (`200 OK`, `201 Created`). `4xx` means the Client sent something wrong (`400 Bad Input`, `401 Login Needed`, `404 Not Found`). `5xx` means the Server crashed (`500 Internal Error`).'
      }
    ],
    syntaxNotesEn: '`GET /api/products -> 200 OK | POST /api/products -> 201 Created`',
    lineByLineEn: ['Maps clean CRUD operations to standard REST verbs and HTTP response codes.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Routing Product API Requests',
      stepsEn: ['Trace GET list, POST creation, and 404 missing item handling.']
    },
    commonMistakesEn: ['Returning HTTP `200 OK` with `{ error: "Not found" }` instead of a proper `404` status code.'],
    troubleshootingEn: [
      {
        symptomEn: 'Frontend `fetch()` thinks a failed API call succeeded',
        causeEn: 'The API returned HTTP `200`, or client forgot to check `if (!res.ok)`.',
        fixEn: 'Return proper `4xx`/`5xx` statuses from the server and check `res.ok` in the client.'
      }
    ],
    exercisesEn: ['Map “Create new user” and “Item missing” to their proper HTTP verb and status code.'],
    quizEn: [
      {
        questionEn: 'Which HTTP status code means a brand-new resource was successfully created?',
        optionsEn: ['201 Created', '404 Not Found', '500 Server Error'],
        explanationEn: '`201 Created` specifically confirms successful creation (usually after `POST`).'
      }
    ],
    assessmentEn: {
      titleEn: 'REST Design Audit',
      promptEn: 'Design URL paths and verbs for listing, creating, updating, and deleting orders.',
      passingCriteriaEn: ['Uses `/orders` and `/orders/:id` cleanly without verbs in URLs']
    }
  },

  'full-stack-web-development/full-stack-architecture': {
    titleEn: 'Full-Stack Architecture: Connecting Client, Server & Database',
    introEn:
      'Every modern web application has three cooperating layers: the **Frontend** (UI in the browser), the **Backend API** (business rules, auth & security), and the **Database** (permanent storage).',
    objectivesEn: [
      'Trace a complete user action from button click -> API request -> SQL query -> UI update.',
      'Understand why secrets and validation always belong on the backend server.'
    ],
    prerequisitesEn: ['HTML/React, REST APIs & SQL Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'The 3-Tier Web Flow',
        bodyEn:
          'Never trust data coming straight from a user’s browser (anyone can open DevTools!). Your Frontend delivers a fast experience, your Backend re-validates inputs and permissions, and your Database stores clean records reliably.'
      }
    ],
    syntaxNotesEn: '`Browser UI --(JSON/HTTPS)--> Backend API --(Parameterized SQL)--> Database`',
    lineByLineEn: ['Traces validation, storage, and structured response flow across all three tiers.'],
    practicalDemoEn: {
      scenarioTitleEn: 'End-to-End Checkout Trace',
      stepsEn: ['Simulate validating an order payload on the server before saving to DB.']
    },
    commonMistakesEn: ['Putting private database passwords or payment secret keys inside frontend React/JS code!'],
    troubleshootingEn: [
      {
        symptomEn: 'CORS blocked error in browser console',
        causeEn: 'Backend did not grant cross-origin access to your frontend’s domain.',
        fixEn: 'Configure explicit allowed origin headers on the backend server.'
      }
    ],
    exercisesEn: ['List which tier (Frontend, Backend, Database) handles CSS layout, password hashing, and permanent rows.'],
    quizEn: [
      {
        questionEn: 'Where must sensitive API secret keys and authorization checks ALWAYS live?',
        optionsEn: ['Inside frontend HTML', 'Inside the backend server environment', 'Inside browser CSS'],
        explanationEn: 'Frontend code is visible to everyone; secrets and security checks must run on the server.'
      }
    ],
    assessmentEn: {
      titleEn: '3-Tier Request Blueprint',
      promptEn: 'Trace what happens step-by-step when a student submits a quiz online.',
      passingCriteriaEn: ['Covers Client -> Server validation -> Database save -> Response']
    }
  },

  // ==================== DATABASES ====================
  'database-fundamentals/tables-keys-acid': {
    titleEn: 'Database Tables, Primary Keys, Foreign Keys & ACID Explained',
    introEn:
      'A **database** stores organized information reliably in **Tables** (much like smart spreadsheets that link together). Every row gets a unique ID badge (**Primary Key**) so records never get mixed up.',
    objectivesEn: [
      'Understand rows (records), columns (fields), Primary Keys, and Foreign Keys.',
      'Grasp what ACID guarantees mean for safe money/order updates.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'Primary Keys & Foreign Keys Simply',
        bodyEn:
          'Imagine two notebooks: `Students` (each given a unique `student_id`) and `Payments`. Putting `student_id` on each row in `Payments` (a **Foreign Key**) links every payment safely back to the exact student without re-typing their address every time!'
      }
    ],
    syntaxNotesEn: '`id INT PRIMARY KEY, student_id INT REFERENCES students(id)`',
    lineByLineEn: ['Queries linked records cleanly across relational tables.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Inspecting Linked Student Records',
      stepsEn: ['Run a clean SELECT query to view table rows and columns.']
    },
    commonMistakesEn: ['Using a person’s name as a Primary Key—two people can share the exact same name! Always use a unique ID.'],
    troubleshootingEn: [
      {
        symptomEn: 'Foreign key constraint fails on INSERT',
        causeEn: 'You tried recording an order for a `student_id` that does not exist yet.',
        fixEn: 'Create the parent row first, then insert the child row referencing its valid ID.'
      }
    ],
    exercisesEn: ['Run a query selecting only `dzina` and `dera` from the `ophunzira` table.'],
    quizEn: [
      {
        questionEn: 'Why should every database table have a unique Primary Key?',
        optionsEn: [
          'To color rows blue',
          'To uniquely identify every single row even if two people share the same name',
          'To delete old files'
        ],
        explanationEn: 'A Primary Key guarantees an unmistakable unique identifier for every row.'
      }
    ],
    assessmentEn: {
      titleEn: 'Key Linking Check',
      promptEn: 'Explain the difference between a Primary Key and a Foreign Key with a school example.',
      passingCriteriaEn: ['Clear distinction between unique row ID vs cross-table link']
    }
  },

  'sql/select-where': {
    titleEn: 'SQL Basics: Reading & Filtering Data with SELECT, WHERE & ORDER BY',
    introEn:
      '**SQL** (Structured Query Language) is how you ask a database polite questions in near-English: “Show me these columns (`SELECT`), from this table (`FROM`), keeping only matching rows (`WHERE`), sorted in order (`ORDER BY`).”',
    objectivesEn: [
      'Pick exact columns cleanly with `SELECT col1, col2 FROM table`.',
      'Filter matching rows with `WHERE` and sort results using `ORDER BY`.'
    ],
    prerequisitesEn: ['Database Tables Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'Read SQL Like an English Sentence',
        bodyEn:
          'Even though we write `SELECT` first, the database thinks in logical order: first it opens the `FROM` table, keeps rows passing `WHERE`, picks your `SELECT` columns, and finally sorts with `ORDER BY`.'
      }
    ],
    syntaxNotesEn: '`SELECT name, score FROM students WHERE score >= 80 ORDER BY score DESC;`',
    lineByLineEn: ['Reads specific columns, filters rows by condition, and sorts top scores first.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Finding Top Performing Students',
      stepsEn: ['Filter rows matching a district or minimum score and sort highest-to-lowest.']
    },
    commonMistakesEn: ['Using `==` instead of single `=` inside SQL `WHERE` conditions, or forgetting quotes around text like `\'Lilongwe\'`.'],
    troubleshootingEn: [
      {
        symptomEn: 'Syntax error near `==` or unquoted text',
        causeEn: 'SQL uses single `=` for equality and single quotes `\'...\'` for strings.',
        fixEn: 'Write `WHERE dera = \'Lilongwe\'`.'
      }
    ],
    exercisesEn: ['Select all students in `ophunzira` whose `mphambu` is above `80`, sorted descending.'],
    quizEn: [
      {
        questionEn: 'Which SQL clause filters rows *before* they are sorted and returned?',
        optionsEn: ['ORDER BY', 'WHERE', 'LIMIT'],
        explanationEn: '`WHERE` filters matching rows; `ORDER BY` sorts them; `LIMIT` caps how many appear.'
      }
    ],
    assessmentEn: {
      titleEn: 'SQL Filter Check',
      promptEn: 'Write a query listing the top 3 highest-scoring rows from a table.',
      passingCriteriaEn: ['Uses `SELECT`, `ORDER BY ... DESC`, and `LIMIT 3`']
    }
  },

  'sql/joins-and-aggregations': {
    titleEn: 'Combining Tables & Totals: INNER JOIN, COUNT, SUM & GROUP BY',
    introEn:
      'Real databases split data cleanly across multiple tables so nothing duplicates. **JOIN** stitches related tables back together side-by-side, while **GROUP BY** + `COUNT`/`SUM` produces instant totals per city or category.',
    objectivesEn: [
      'Link rows from two tables cleanly using `INNER JOIN ... ON`.',
      'Summarize groups with `COUNT(*)`, `SUM()`, `AVG()`, and `GROUP BY`.'
    ],
    prerequisitesEn: ['SQL SELECT & WHERE'],
    explanationSectionsEn: [
      {
        headingEn: 'How JOIN Matches Rows Together',
        bodyEn:
          'When `malonda.ophunzira_id` equals `ophunzira.id`, `INNER JOIN` lines up the student’s name right next to the item they bought so you get complete reports from clean separate tables.'
      }
    ],
    syntaxNotesEn: '`SELECT a.name, SUM(b.price) FROM a INNER JOIN b ON a.id = b.a_id GROUP BY a.name;`',
    lineByLineEn: ['Joins matching rows across IDs and calculates totals grouped cleanly per person/district.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Total Spending Per Student Report',
      stepsEn: ['Run the live JOIN + GROUP BY query to see purchases aggregated by student.']
    },
    commonMistakesEn: ['Joining two tables without an `ON` condition (multiplying every row with every other row) or forgetting `GROUP BY` when mixing columns with `SUM()`.'],
    troubleshootingEn: [
      {
        symptomEn: 'Repeated duplicate rows or wrong inflated sums',
        causeEn: 'Missing or incorrect `ON table1.id = table2.fk_id` join condition.',
        fixEn: 'Always join explicitly on Primary Key = Foreign Key.'
      }
    ],
    exercisesEn: ['Count how many students appear in each `dera` using `GROUP BY dera`.'],
    quizEn: [
      {
        questionEn: 'Which SQL clause groups rows together before running `SUM()` or `COUNT()` per category?',
        optionsEn: ['ORDER BY', 'GROUP BY', 'DISTINCT'],
        explanationEn: '`GROUP BY` collapses rows sharing a category so aggregate functions summarize each group.'
      }
    ],
    assessmentEn: {
      titleEn: 'Multi-Table Summary Query',
      promptEn: 'Write a query showing total sales per district using `JOIN` and `GROUP BY`.',
      passingCriteriaEn: ['Valid `INNER JOIN ... ON` and `GROUP BY` aggregation']
    }
  },

  'mysql/mysql-schemas-constraints': {
    titleEn: 'MySQL Tables, Data Types & Constraints (CREATE TABLE)',
    introEn:
      'Before storing any records in MySQL, you design the table blueprint using `CREATE TABLE`. **Constraints** like `NOT NULL`, `UNIQUE`, and `CHECK` act like friendly gatekeepers preventing bad or incomplete rows.',
    objectivesEn: [
      'Choose sensible column types (`INT`, `VARCHAR`, `DECIMAL` for money).',
      'Protect data quality using `PRIMARY KEY`, `NOT NULL`, and `UNIQUE`.'
    ],
    prerequisitesEn: ['Database Fundamentals'],
    explanationSectionsEn: [
      {
        headingEn: 'Always Protect Financial Columns with DECIMAL',
        bodyEn:
          'Never store money as approximate `FLOAT`—always use `DECIMAL(12, 2)` or integer cents so totals never lose a tambala due to rounding drift.'
      }
    ],
    syntaxNotesEn: '`CREATE TABLE users (id INT PRIMARY KEY, email VARCHAR(120) UNIQUE NOT NULL);`',
    lineByLineEn: ['Defines table schema rules and queries existing records cleanly.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Creating a Sample Catalog Table in SQL Sandbox',
      stepsEn: ['Run a `CREATE TABLE`, insert rows, and verify with `SELECT`.']
    },
    commonMistakesEn: ['Using `FLOAT` for currency amounts or leaving emails without a `UNIQUE` constraint.'],
    troubleshootingEn: [
      {
        symptomEn: '`Duplicate entry for key` error on INSERT',
        causeEn: 'A `PRIMARY KEY` or `UNIQUE` value already exists in the table.',
        fixEn: 'Use a new unique ID/email or `AUTO_INCREMENT` for automatic IDs.'
      }
    ],
    exercisesEn: ['Write a `CREATE TABLE` statement for `books(id, title, price)` with `NOT NULL` on `title`.'],
    quizEn: [
      {
        questionEn: 'Which MySQL constraint stops two users from registering with the exact same email?',
        optionsEn: ['DEFAULT', 'UNIQUE', 'ORDER BY'],
        explanationEn: '`UNIQUE` rejects any duplicate value in that column.'
      }
    ],
    assessmentEn: {
      titleEn: 'Schema Blueprint Check',
      promptEn: 'Design a `customers` table preventing blank names and duplicate phone numbers.',
      passingCriteriaEn: ['Includes `PRIMARY KEY`, `NOT NULL`, and `UNIQUE`']
    }
  },

  'postgresql/postgresql-analytics-indexing': {
    titleEn: 'PostgreSQL Indexes, Aggregations & Query Performance',
    introEn:
      'PostgreSQL powers analytics-heavy apps and banks worldwide. Adding an **Index** works just like an index at the back of a textbook—letting PostgreSQL jump straight to matching rows instead of reading millions of pages cover-to-cover.',
    objectivesEn: [
      'Understand how indexes turn slow full-table scans into instant lookups.',
      'Summarize analytics cleanly with `GROUP BY`, `HAVING`, and `LIMIT`.'
    ],
    prerequisitesEn: ['SQL Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'Index Smartly—Not Blindly on Every Column',
        bodyEn:
          'Indexes speed up `SELECT ... WHERE` and `JOIN` enormously, but every extra index slightly slows down `INSERT`/`UPDATE` because the index book must stay updated too. Index columns you search or join frequently!'
      }
    ],
    syntaxNotesEn: '`CREATE INDEX idx_orders_user ON orders(user_id);`',
    lineByLineEn: ['Filters high-yield rows efficiently using sorted top-N limits.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Top Districts Analytics Query',
      stepsEn: ['Run `LIMIT` over filtered agricultural records.']
    },
    commonMistakesEn: ['Adding redundant indexes on every single column, bloating storage and slowing writes.'],
    troubleshootingEn: [
      {
        symptomEn: 'Query takes seconds on 1,000,000 rows',
        causeEn: 'No index exists on the column used in `WHERE` or `JOIN`.',
        fixEn: 'Add `CREATE INDEX idx_name ON table(column);`.'
      }
    ],
    exercisesEn: ['Write a query summing total `matumba` in the `zaulimi` table.'],
    quizEn: [
      {
        questionEn: 'What is the primary purpose of a database index?',
        optionsEn: [
          'Dramatically speed up `SELECT` searches and joins',
          'Add UI colors to tables',
          'Delete backups automatically'
        ],
        explanationEn: 'Indexes let the engine locate matching rows in milliseconds without scanning the whole table.'
      }
    ],
    assessmentEn: {
      titleEn: 'Index Planning Check',
      promptEn: 'Which column should be indexed first in `orders(id, user_id, created_at)` when fetching a user’s orders?',
      passingCriteriaEn: ['Identifies `user_id` foreign key']
    }
  },

  'sqlite/sqlite-offline-first': {
    titleEn: 'SQLite: Lightweight Single-File Database for Apps & Python',
    introEn:
      'Unlike MySQL or PostgreSQL, **SQLite** needs zero separate server—it stores your entire relational database inside a single `.db` file right inside your mobile app, desktop POS, or Python script.',
    objectivesEn: [
      'Know when to choose SQLite (single-device, offline-first) vs PostgreSQL (multi-user web server).',
      'Run fast relational SQL queries directly inside a local file.'
    ],
    prerequisitesEn: ['SQL Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'When Does SQLite Shine?',
        bodyEn:
          'SQLite is unbeatable for offline Android/iOS apps, Python tools, and local shop registers where internet can drop anytime. Enable WAL mode (`PRAGMA journal_mode=WAL;`) so reads and writes cooperate smoothly.'
      }
    ],
    syntaxNotesEn: '`PRAGMA journal_mode=WAL; SELECT * FROM malonda;`',
    lineByLineEn: ['Orders catalog rows ascending by price and returns the cheapest 3 items.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Finding Affordable Items Fast',
      stepsEn: ['Filter and sort local items cleanly using SQLite SQL syntax.']
    },
    commonMistakesEn: ['Copying a live `.db` file while another app is writing inside it without closing transactions cleanly.'],
    troubleshootingEn: [
      {
        symptomEn: '`SQLITE_BUSY: database is locked`',
        causeEn: 'Two connections tried writing simultaneously.',
        fixEn: 'Enable `PRAGMA journal_mode=WAL;` and set a busy timeout.'
      }
    ],
    exercisesEn: ['Query items priced above `MWK 20,000` cleanly.'],
    quizEn: [
      {
        questionEn: 'How does SQLite store all of its tables and indexes?',
        optionsEn: ['Only inside a remote cloud server', 'Inside a single ordinary file on disk', 'Inside CSS stylesheets'],
        explanationEn: 'SQLite stores the complete database inside one portable file.'
      }
    ],
    assessmentEn: {
      titleEn: 'Offline vs Server DB Check',
      promptEn: 'Compare when a Malawian mobile POS app should use SQLite vs PostgreSQL.',
      passingCriteriaEn: ['Covers single-device offline resilience vs multi-user server sync']
    }
  },

  'database-design/er-relationships': {
    titleEn: 'Database Relationships: One-to-Many (1:N) & Many-to-Many (M:N)',
    introEn:
      'Good database design prevents messy duplicate copies of the same customer or course info. You connect tables cleanly using **1:N** links (one student -> many orders) and **bridge/junction tables** for **Many-to-Many** links.',
    objectivesEn: [
      'Distinguish `1:1`, `1:N`, and `M:N` relationships in real apps.',
      'Build clean junction tables for Many-to-Many connections.'
    ],
    prerequisitesEn: ['Database Fundamentals'],
    explanationSectionsEn: [
      {
        headingEn: 'Solving Many-to-Many (M:N) Cleanly',
        bodyEn:
          'If one student can enroll in many courses AND one course has many students, put a middle **junction table** (`enrollments(student_id, course_id)`) linking both IDs cleanly instead of stuffing comma-separated lists into one cell!'
      }
    ],
    syntaxNotesEn: '`CREATE TABLE enrollments (id INT PRIMARY KEY, student_id INT, course_id INT);`',
    lineByLineEn: ['Creates a clean junction table connecting students to enrolled courses.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Querying Students by Enrolled Subject',
      stepsEn: ['Select matching records linked cleanly through a course identifier.']
    },
    commonMistakesEn: ['Stuffing `"python,sql,react"` inside one single text column instead of using a clean junction table.'],
    troubleshootingEn: [
      {
        symptomEn: 'Impossible to count or filter students in a specific course cleanly',
        causeEn: 'Multiple values were jammed into one comma-separated text column.',
        fixEn: 'Split them into a proper bridge/junction table.'
      }
    ],
    exercisesEn: ['Write an `INSERT` adding `student_id = 5` to course `"javascript"` in `enrollments`.'],
    quizEn: [
      {
        questionEn: 'How do relational databases model a Many-to-Many (M:N) relationship properly?',
        optionsEn: [
          'A long comma-separated text column',
          'A junction (bridge) table holding two Foreign Keys',
          'Deleting one of the tables'
        ],
        explanationEn: 'A junction table cleanly splits M:N into two tidy 1:N relationships.'
      }
    ],
    assessmentEn: {
      titleEn: 'ER Design Review',
      promptEn: 'Identify the relationship types connecting Teachers, Classes, and Students.',
      passingCriteriaEn: ['Correctly maps 1:N and M:N links']
    }
  },

  'database-normalisation/1nf-2nf-3nf': {
    titleEn: 'Database Normalisation Made Easy: 1NF, 2NF & 3NF',
    introEn:
      '**Normalisation** is organizing tables neatly so each fact lives in *one* place. If a customer’s phone number is copied onto 50 separate orders and they change their SIM card, you would have to hunt down all 50 rows—unless your tables are normalised!',
    objectivesEn: [
      'Apply 1NF (one single value per cell).',
      'Apply 2NF and 3NF so non-key columns depend strictly on the Primary Key.'
    ],
    prerequisitesEn: ['Database Design Basics'],
    explanationSectionsEn: [
      {
        headingEn: '1. First Normal Form (1NF): One Fact Per Cell',
        bodyEn:
          'Never store `"0888..., 0999..."` inside one cell. Every cell holds one atomic value.'
      },
      {
        headingEn: '2. Second & Third Normal Form (2NF & 3NF)',
        bodyEn:
          'In 2NF, every column belongs to the whole Primary Key. In 3NF, non-key details depend *only* on the Primary Key—never on another non-key column (store a customer’s city once in `Customers`, not repeated inside every `Orders` row!).'
      }
    ],
    syntaxNotesEn: '`Customers(id, name, city)` + `Orders(id, customer_id, item)`',
    lineByLineEn: ['Links orders back to the customer table so updating a city once updates every report.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Single-Place Address Update',
      stepsEn: ['See how 3NF keeps customer details synchronized everywhere automatically.']
    },
    commonMistakesEn: ['Thinking joins are “too slow”—clean 3NF schemas plus proper indexes are both fast AND bug-free.'],
    troubleshootingEn: [
      {
        symptomEn: 'Update anomaly: old phone number still shows up on older receipts',
        causeEn: 'The same phone number was duplicated across two tables.',
        fixEn: 'Normalise into 3NF with a Foreign Key reference.'
      }
    ],
    exercisesEn: ['Convert `student(id=1, phones="0888, 0999")` into clean 1NF rows.'],
    quizEn: [
      {
        questionEn: 'What does First Normal Form (1NF) forbid?',
        optionsEn: ['Primary Keys', 'Repeating groups or multiple values stuffed inside one cell', 'JOIN queries'],
        explanationEn: '1NF requires every table cell to hold a single atomic value.'
      }
    ],
    assessmentEn: {
      titleEn: '3NF Decomposition Check',
      promptEn: 'Split `Orders(order_id, customer_name, customer_phone, item_name)` into clean 3NF tables.',
      passingCriteriaEn: ['Separates Customers and Orders cleanly']
    }
  },

  'database-administration/backups-and-tuning': {
    titleEn: 'Database Administration: Backups, Restore Tests & Query Tuning',
    introEn:
      'A **Database Administrator (DBA)** is the guardian of a company’s data—making sure even if power fails or a hard drive dies, zero records are lost and queries stay lightning fast.',
    objectivesEn: [
      'Apply the 3-2-1 Backup Rule (3 copies, 2 media types, 1 offsite/cloud).',
      'Avoid `SELECT *` in production queries to keep memory fast.'
    ],
    prerequisitesEn: ['SQL & Database Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'An Untested Backup Is Not a Backup!',
        bodyEn:
          'Backing up files is only half the job—always practice restoring your backup onto a test server regularly so you know for certain the file isn’t corrupted.'
      }
    ],
    syntaxNotesEn: '`SELECT id, name, score FROM students LIMIT 5;`',
    lineByLineEn: ['Caps returned rows with `LIMIT` to protect memory and bandwidth.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Fetching Only Needed Columns',
      stepsEn: ['Replace broad `SELECT *` scans with explicit column names and limits.']
    },
    commonMistakesEn: ['Dropping columns directly in production without taking a fresh verified backup first.'],
    troubleshootingEn: [
      {
        symptomEn: 'Server disk fills up rapidly from database logs',
        causeEn: 'Write-ahead logs (WAL) are accumulating without rotation or archiving cleanup.',
        fixEn: 'Configure automated log archiving, retention limits, and disk alerts.'
      }
    ],
    exercisesEn: ['Rewrite `SELECT * FROM zaulimi` to pick exact columns with `LIMIT 2`.'],
    quizEn: [
      {
        questionEn: 'Why must DBAs regularly test restoring their database backups?',
        optionsEn: [
          'To use up extra disk space',
          'To prove the backup file actually works cleanly before a real disaster hits',
          'To speed up CPU clock'
        ],
        explanationEn: 'Only a tested restore proves a backup can recover your business in an emergency.'
      }
    ],
    assessmentEn: {
      titleEn: '3-2-1 Backup Plan',
      promptEn: 'Describe how the 3-2-1 Backup Rule protects a Lilongwe company.',
      passingCriteriaEn: ['3 copies, 2 different storage types, 1 offsite/cloud copy']
    }
  },

  'database-security/sql-injection-prevention': {
    titleEn: 'Database Security: Stopping SQL Injection with Parameterized Queries',
    introEn:
      '**SQL Injection** happens when a hacker types sneaky SQL commands into a login or search box and your app pastes their text straight into a database query. **Parameterized queries** stop this completely.',
    objectivesEn: [
      'Recognize why string-concatenated SQL (`"... " + userInput`) is dangerous.',
      'Keep user values strictly separate from SQL structure using `?` / `$1` placeholders.'
    ],
    prerequisitesEn: ['SQL Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'Commands vs Data: Never Mix Them',
        bodyEn:
          'When you use a parameterized query (`WHERE email = ?`), the database treats whatever the user typed strictly as harmless text data—never as executable SQL commands—even if someone types `\' OR 1=1 --`!'
      }
    ],
    syntaxNotesEn: '`db.execute("SELECT * FROM users WHERE email = ?", [userEmail]);`',
    lineByLineEn: ['Simulates safe parameterized filtering versus raw unescaped queries.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Safe Search Query Check',
      stepsEn: ['Inspect how bound parameters keep user input harmless.']
    },
    commonMistakesEn: ['Building SQL queries with template strings (`SELECT * FROM users WHERE id = ${id}`).'],
    troubleshootingEn: [
      {
        symptomEn: 'Security scanner flags SQL injection vulnerability',
        causeEn: 'User input was concatenated directly into a SQL string.',
        fixEn: 'Switch to parameterized prepared statements (`?` or `$1`) everywhere.'
      }
    ],
    exercisesEn: ['Convert `"SELECT * FROM users WHERE city = \'" + city + "\'"` into a parameterized `?` query.'],
    quizEn: [
      {
        questionEn: 'What is the #1 defense against SQL Injection attacks?',
        optionsEn: [
          'Hiding the form with CSS',
          'Parameterized queries (prepared statements) separating SQL code from user data',
          'Using lowercase SQL keywords'
        ],
        explanationEn: 'Prepared statements ensure user input is never parsed as SQL syntax.'
      }
    ],
    assessmentEn: {
      titleEn: 'Injection Defense Audit',
      promptEn: 'Explain why escaping quotes manually is unreliable compared to prepared statements.',
      passingCriteriaEn: ['Covers engine-level separation of query plan and parameters']
    }
  },

  // ==================== COMPUTER SCIENCE ====================
  'intro-computer-science/what-is-cs': {
    titleEn: 'What Is Computer Science? (Input, Process & Output Explained)',
    introEn:
      'Computer Science isn’t just typing code—it is the art of **breaking big problems into clear, logical steps** so a machine can follow them reliably. Every computer action follows one simple pattern: **Input -> Process -> Output**.',
    objectivesEn: [
      'Understand the universal Input -> Process -> Output cycle.',
      'See how everyday tasks follow step-by-step algorithms.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'Input -> Process -> Output Everywhere',
        bodyEn:
          'Think of making nsima or pressing buttons on an ATM: you enter your PIN and amount (**Input**), the machine checks your balance (**Process**), and dispenses cash + receipt (**Output**).'
      }
    ],
    syntaxNotesEn: '`Input (raw data) -> Process (steps/algorithm) -> Output (useful answer)`',
    lineByLineEn: ['Demonstrates receiving inputs, transforming them cleanly, and outputting results.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Tracing Input -> Process -> Output',
      stepsEn: ['Run the step-by-step calculation and watch how inputs turn into clean output.']
    },
    commonMistakesEn: ['Jumping straight into typing complex code before writing down the simple steps on paper first.'],
    troubleshootingEn: [
      {
        symptomEn: 'Program gives unexpected final result',
        causeEn: 'A step inside the Process stage has wrong logic or missing order.',
        fixEn: 'Trace your Input values one step at a time until you spot where output diverges.'
      }
    ],
    exercisesEn: ['Name the Input, Process, and Output of checking exam pass/fail status.'],
    quizEn: [
      {
        questionEn: 'What are the three core stages of every computer system?',
        optionsEn: ['Color, Font, Margin', 'Input, Process, Output', 'Click, Scroll, Close'],
        explanationEn: 'Every computation takes Inputs, Processes them via steps, and produces Outputs.'
      }
    ],
    assessmentEn: {
      titleEn: 'CS Problem Breakdown',
      promptEn: 'Break down calculating change at a shop into Input, Process, and Output.',
      passingCriteriaEn: ['Clear 3-stage breakdown']
    }
  },

  'computer-architecture/cpu-fetch-execute': {
    titleEn: 'Inside the CPU: Fetch-Decode-Execute Cycle & Memory Hierarchy',
    introEn:
      'How does a tiny silicon chip actually run your code? Billions of times every second, the CPU runs a 3-step heartbeat called **Fetch -> Decode -> Execute**, grabbing instructions from fast cache and RAM.',
    objectivesEn: [
      'Trace the 3 steps of the CPU cycle: Fetch, Decode, and Execute.',
      'Understand why Registers and CPU Cache are orders of magnitude faster than SSD disks.'
    ],
    prerequisitesEn: ['Intro to Computer Science'],
    explanationSectionsEn: [
      {
        headingEn: 'Speed Pyramid: Cache vs RAM vs SSD',
        bodyEn:
          'Think of **CPU Cache** like sticky notes right on your desk (instant), **RAM** like your open bookshelf (very fast, cleared when power turns off), and **SSD/HDD** like a storage warehouse down the street (huge, permanent, slower).'
      }
    ],
    syntaxNotesEn: '`Fetch instruction from RAM -> Decode in Control Unit -> Execute in ALU`',
    lineByLineEn: ['Simulates the Fetch-Decode-Execute instruction heartbeat cleanly.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Simulating One CPU Instruction',
      stepsEn: ['Watch an instruction fetch operands, decode an addition opcode, and update a register.']
    },
    commonMistakesEn: ['Confusing short-term working memory (RAM) with long-term file storage (SSD/HDD).'],
    troubleshootingEn: [
      {
        symptomEn: 'Computer slows to a crawl when 30 browser tabs are open',
        causeEn: 'RAM filled up, forcing the OS to swap data slowly onto disk.',
        fixEn: 'Close unused tabs/programs or upgrade RAM.'
      }
    ],
    exercisesEn: ['Order Cache, SSD, RAM, and Registers from fastest to slowest.'],
    quizEn: [
      {
        questionEn: 'Which part of the CPU actually performs arithmetic (`+`, `-`) and logic comparisons?',
        optionsEn: ['ALU (Arithmetic Logic Unit)', 'SSD Drive', 'Monitor'],
        explanationEn: 'The ALU executes arithmetic and Boolean comparisons inside the CPU.'
      }
    ],
    assessmentEn: {
      titleEn: 'CPU Cycle Check',
      promptEn: 'Trace one cycle of Fetch, Decode, and Execute in simple everyday words.',
      passingCriteriaEn: ['Accurately explains each of the 3 phases']
    }
  },

  'hardware-software/hardware-vs-software': {
    titleEn: 'Hardware vs Software, BIOS/UEFI & Device Drivers Explained',
    introEn:
      'Simply put: **Hardware** is anything physical you can touch (screen, keyboard, CPU, battery); **Software** is the invisible instructions telling that hardware what to do (Windows, Linux, browser, apps).',
    objectivesEn: [
      'Distinguish physical Hardware from Software programs.',
      'Understand how BIOS/UEFI boots the machine and how Drivers translate for hardware.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'How Drivers Connect Apps to Hardware',
        bodyEn:
          'Your browser doesn’t know how every printer brand works internally. A **Driver** acts like a bilingual translator turning a generic “Print Page” request into exact instructions your printer understands.'
      }
    ],
    syntaxNotesEn: '`Boot Firmware (UEFI) -> OS Kernel -> Drivers -> User Apps`',
    lineByLineEn: ['Classifies hardware components versus system and application software.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Startup Boot Sequence Trace',
      stepsEn: ['Trace power-on self-test (POST) through OS launch.']
    },
    commonMistakesEn: ['Assuming a malfunctioning printer is broken hardware when only its software driver is missing.'],
    troubleshootingEn: [
      {
        symptomEn: 'New Wi-Fi adapter or printer refuses to work when plugged in',
        causeEn: 'Missing or outdated OS device driver.',
        fixEn: 'Install the official driver via Windows Update / manufacturer package.'
      }
    ],
    exercisesEn: ['List 3 Hardware parts and 3 Software programs you used today.'],
    quizEn: [
      {
        questionEn: 'What role does a Device Driver play on a computer?',
        optionsEn: [
          'Translates operating system commands so a specific hardware piece works properly',
          'Cleans dust off the fan',
          'Replaces the CPU'
        ],
        explanationEn: 'Drivers bridge the OS kernel and physical hardware devices.'
      }
    ],
    assessmentEn: {
      titleEn: 'Hardware vs Software Audit',
      promptEn: 'Explain the boot chain from pressing the power button to seeing your Desktop.',
      passingCriteriaEn: ['Covers BIOS/UEFI POST -> Bootloader -> OS Kernel']
    }
  },

  'operating-systems/processes-memory-permissions': {
    titleEn: 'Operating Systems: Processes, Virtual Memory & File Permissions',
    introEn:
      'The **Operating System** (Linux, Windows, macOS, Android) is the traffic police officer of your computer—giving each running app (**Process**) its own safe slice of memory and enforcing who can read or edit files.',
    objectivesEn: [
      'Understand what a Process is and how Virtual Memory isolates apps from crashing each other.',
      'Read Linux/Unix permissions (`rwx` for Owner, Group, Others).'
    ],
    prerequisitesEn: ['Hardware vs Software'],
    explanationSectionsEn: [
      {
        headingEn: 'Why One App Crash Doesn’t Crash Everything',
        bodyEn:
          'Thanks to **Virtual Memory**, each process thinks it owns a clean private address space—so if your music player bugs out, it cannot accidentally overwrite your bank browser tab’s memory!'
      }
    ],
    syntaxNotesEn: '`chmod 755 script.sh` (`r=4, w=2, x=1` -> `7=rwx`, `5=r-x`)',
    lineByLineEn: ['Simulates checking numeric permission bits cleanly.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Decoding `rwx` Permission Masks',
      stepsEn: ['Inspect how Owner/Group/Other bits map to `chmod` digits.']
    },
    commonMistakesEn: ['Running `chmod 777` on sensitive server files, granting every user full write/execute access.'],
    troubleshootingEn: [
      {
        symptomEn: '`Permission denied` when running a shell script',
        causeEn: 'The file lacks the execute (`+x`) permission flag.',
        fixEn: 'Run `chmod +x script.sh` cleanly.'
      }
    ],
    exercisesEn: ['Decode `chmod 644` into Read/Write/Execute rights for Owner, Group, and Others.'],
    quizEn: [
      {
        questionEn: 'What does `x` represent in Linux file permissions (`rwx`)?',
        optionsEn: ['Exit', 'Execute (permission to run as a program)', 'Extra space'],
        explanationEn: '`r` = Read (4), `w` = Write (2), `x` = Execute (1).'
      }
    ],
    assessmentEn: {
      titleEn: 'OS Isolation Check',
      promptEn: 'Explain why `chmod 755` is safer than `chmod 777` on web servers.',
      passingCriteriaEn: ['Protects files against unauthorized write tampering']
    }
  },

  'binary-number-systems/binary-hex-utf8': {
    titleEn: 'Binary (0s & 1s), Hexadecimal & Text Encoding Explained',
    introEn:
      'Deep inside every microchip are billions of microscopic light switches that can only be **OFF (`0`)** or **ON (`1`)**. Using just 0s and 1s (**Binary**), computers represent every number, letter, photo, and song!',
    objectivesEn: [
      'Count in Binary (`Base-2`) using place values `1, 2, 4, 8, 16...`.',
      'See how Hexadecimal (`0-9, A-F`) shortens binary and how UTF-8 encodes letters.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'How Switches Spell Letters and Colors',
        bodyEn:
          '8 binary bits make 1 **Byte** (`0` to `255`). Standards like **ASCII/UTF-8** agree that number `65` stands for `"A"`, while CSS hex colors like `#004CF6` use shorthand Hexadecimal (`Base-16`) to pack Red, Green, and Blue brightness neatly.'
      }
    ],
    syntaxNotesEn: '`0b1010 = 8 + 2 = 10` | `1 Byte = 8 Bits`',
    lineByLineEn: ['Converts between decimal numbers, binary bits, and hex representation.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Converting Numbers into Binary Switches',
      stepsEn: ['Toggle switches (`8, 4, 2, 1`) below or run the script to inspect bit patterns.']
    },
    commonMistakesEn: ['Confusing a **bit** (single 0 or 1) with a **byte** (8 bits together).'],
    troubleshootingEn: [
      {
        symptomEn: 'Text shows weird `?` symbols across files',
        causeEn: 'File was decoded with the wrong character encoding instead of UTF-8.',
        fixEn: 'Save and read text files consistently using UTF-8.'
      }
    ],
    exercisesEn: ['Convert the decimal number `13` into 4-bit binary (`8 + 4 + 0 + 1`).'],
    quizEn: [
      {
        questionEn: 'How many bits make up 1 Byte?',
        optionsEn: ['4 bits', '8 bits', '16 bits'],
        explanationEn: 'One byte always equals 8 binary bits.'
      }
    ],
    assessmentEn: {
      titleEn: 'Binary Conversion Check',
      promptEn: 'Convert binary `0101` and `1111` to decimal numbers.',
      passingCriteriaEn: ['`0101 = 5` and `1111 = 15`']
    }
  },

  'algorithms/big-o-binary-search': {
    titleEn: 'Algorithms, Big-O Speed & Binary Search Made Visual',
    introEn:
      'An **Algorithm** is simply a step-by-step recipe. Searching a 1,000-page dictionary by checking page 1, page 2, page 3 (**Linear Search**) takes forever—splitting the middle page in half each time (**Binary Search**) finds any word in ~10 steps!',
    objectivesEn: [
      'Compare `O(n)` step-by-step scanning vs `O(log n)` divide-and-conquer speed.',
      'Trace Binary Search (`low`, `mid`, `high`) on sorted data.'
    ],
    prerequisitesEn: ['Lists & Loops'],
    explanationSectionsEn: [
      {
        headingEn: 'Why Sorted Data Unlocks Instant Search',
        bodyEn:
          'Binary Search works only on **sorted** lists: jump to the middle; if your target is smaller, throw away the entire right half immediately; if larger, throw away the left half!'
      }
    ],
    syntaxNotesEn: '`mid = Math.floor((low + high) / 2)`',
    lineByLineEn: ['Halves the remaining search range on every single comparison.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Counting Binary Search Steps vs Linear Scan',
      stepsEn: ['Run the search and see how few comparisons Binary Search needs.']
    },
    commonMistakesEn: ['Running Binary Search on an **unsorted** array, which silently misses items.'],
    troubleshootingEn: [
      {
        symptomEn: 'Binary Search returns `-1` even though the item exists',
        causeEn: 'The input list wasn’t sorted first, or `low`/`high` bounds didn’t shift past `mid`.',
        fixEn: 'Sort the list before searching and update `low = mid + 1` or `high = mid - 1`.'
      }
    ],
    exercisesEn: ['How many guesses at worst does Binary Search take to find a number from 1 to 1,024?'],
    quizEn: [
      {
        questionEn: 'What strict requirement must a list satisfy before Binary Search works reliably?',
        optionsEn: ['Every item must be a string', 'The list must already be sorted in order', 'It must contain duplicates'],
        explanationEn: 'Binary Search relies on sorted ordering to discard half the list safely each step.'
      }
    ],
    assessmentEn: {
      titleEn: 'Big-O Speed Check',
      promptEn: 'Explain why `O(log n)` scales vastly better than `O(n^2)` as users grow to 1 million.',
      passingCriteriaEn: ['Accurate growth comparison']
    }
  },

  'data-structures/stacks-queues-hashmaps': {
    titleEn: 'Core Data Structures: Stacks (LIFO), Queues (FIFO) & Hash Maps',
    introEn:
      'Choosing the right container makes code clean and fast: a **Stack** is like a pile of plates (Last In, First Out), a **Queue** is like a bank line (First In, First Out), and a **Hash Map** jumps straight to a value by its key!',
    objectivesEn: [
      'Compare Stacks (LIFO—Undo button) vs Queues (FIFO—Print jobs).',
      'See why Hash Maps give instant `O(1)` key lookups.'
    ],
    prerequisitesEn: ['Arrays & Loops'],
    explanationSectionsEn: [
      {
        headingEn: 'Matching Everyday Situations to Data Structures',
        bodyEn:
          'Browser Back button & Undo history? Use a **Stack**. Customer service ticket line? Use a **Queue**. Looking up a student phone number instantly by ID? Use a **Hash Map** (`dict` / `Map`).'
      }
    ],
    syntaxNotesEn: '`Stack: push/pop` | `Queue: enqueue/dequeue` | `Map: map.get(key)`',
    lineByLineEn: ['Demonstrates LIFO stack popping versus FIFO queue ordering.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Undo History vs Customer Line',
      stepsEn: ['Run push/pop and shift operations to observe ordering differences.']
    },
    commonMistakesEn: ['Using `array.shift()` on huge arrays as a queue—it shifts every element (`O(n)`).'],
    troubleshootingEn: [
      {
        symptomEn: 'Calling `pop()` on an empty stack returns `undefined`',
        causeEn: 'Forgot to check `stack.length > 0` before popping.',
        fixEn: 'Guard with `if (stack.length === 0) return;`.'
      }
    ],
    exercisesEn: ['Give one real-world use case each for a Stack, a Queue, and a Hash Map.'],
    quizEn: [
      {
        questionEn: 'Which data structure powers an application’s Undo (`Ctrl+Z`) history?',
        optionsEn: ['FIFO Queue', 'LIFO Stack', 'Pie Chart'],
        explanationEn: 'Undo always reverses your *most recent* action first (Last In, First Out).'
      }
    ],
    assessmentEn: {
      titleEn: 'Structure Selection Check',
      promptEn: 'Pick between Stack, Queue, or Hash Map for: print spooler, username lookup, bracket matcher.',
      passingCriteriaEn: ['Queue -> print, Hash Map -> username, Stack -> brackets']
    }
  },

  'computational-thinking/four-pillars': {
    titleEn: 'The Four Pillars of Computational Thinking',
    introEn:
      'Before touching any keyboard, great engineers think like problem solvers using four simple habits: **Decomposition** (break it small), **Pattern Recognition** (spot repeats), **Abstraction** (hide clutter), and **Algorithms** (write clear steps).',
    objectivesEn: [
      'Break overwhelming problems into small manageable pieces (Decomposition).',
      'Spot repeating patterns and focus only on essential details (Abstraction).'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'How Beginners Tackle Big Projects Calmly',
        bodyEn:
          'Building “an online school” sounds terrifying until you decompose it: 1) Login screen, 2) Course list, 3) Lesson reader, 4) Quiz check. Now every single piece feels small and doable!'
      }
    ],
    syntaxNotesEn: '`Decompose -> Find Patterns -> Abstract Details -> Design Algorithm Steps`',
    lineByLineEn: ['Walks through breaking a multi-part pricing task into clear modular steps.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Decomposing a Checkout Calculation',
      stepsEn: ['Break subtotal, tax, and discount into separate readable steps.']
    },
    commonMistakesEn: ['Trying to write the entire app in one giant messy block before sketching the subtasks.'],
    troubleshootingEn: [
      {
        symptomEn: 'Stuck staring at a blank editor screen',
        causeEn: 'Trying to solve the whole problem all at once.',
        fixEn: 'Decompose into 3 tiny steps on paper and solve just Step 1 first.'
      }
    ],
    exercisesEn: ['Decompose “Planning a trip from Blantyre to Lilongwe” into 4 small sub-tasks.'],
    quizEn: [
      {
        questionEn: 'What is “Decomposition” in Computational Thinking?',
        optionsEn: [
          'Breaking one complex problem down into smaller, simpler pieces',
          'Deleting files permanently',
          'Making fonts larger'
        ],
        explanationEn: 'Decomposition splits big challenges into small, solvable chunks.'
      }
    ],
    assessmentEn: {
      titleEn: 'Four Pillars Check',
      promptEn: 'Apply all 4 pillars briefly to building a simple library book tracker.',
      passingCriteriaEn: ['Covers Decomposition, Pattern Recognition, Abstraction & Algorithm']
    }
  },

  'oop/four-pillars-oop': {
    titleEn: 'Object-Oriented Programming: Encapsulation, Inheritance & Polymorphism',
    introEn:
      '**Object-Oriented Programming (OOP)** models code like real-world objects with shared blueprints. Its key ideas—**Encapsulation** (keeping sensitive data safe inside), **Inheritance** (reusing shared traits), and **Polymorphism** (one command working across different objects)—keep large systems organized.',
    objectivesEn: [
      'Protect internal object data using Encapsulation.',
      'Reuse shared fields safely via Inheritance and override methods via Polymorphism.'
    ],
    prerequisitesEn: ['Functions & Objects Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'Everyday OOP in Plain Language',
        bodyEn:
          '**Encapsulation**: You press a car’s gas pedal without needing to poke inside the fuel injectors. **Inheritance**: `ElectricCar` inherits wheels and steering from `Car`. **Polymorphism**: Pressing `.start()` works smoothly on both `PetrolCar` and `ElectricCar`, each doing its own startup.'
      }
    ],
    syntaxNotesEn: '`class SavingsAccount extends Account { ... }`',
    lineByLineEn: ['Defines a base blueprint class and specialized child subclass inheriting shared methods.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Polymorphic Payment Handlers',
      stepsEn: ['Call the same `.pay()` method across different payment objects.']
    },
    commonMistakesEn: ['Creating 6-level deep inheritance trees when simple composition (“has-a”) is much cleaner.'],
    troubleshootingEn: [
      {
        symptomEn: '`Must call super constructor` error in subclass',
        causeEn: 'Child class `constructor()` forgot `super(...)`.',
        fixEn: 'Call `super(...)` as the first line inside the child constructor.'
      }
    ],
    exercisesEn: ['Create a base `Animal` class and a `Dog` subclass overriding `.speak()`.'],
    quizEn: [
      {
        questionEn: 'Which OOP pillar protects an object’s internal balance from direct accidental tampering?',
        optionsEn: ['Encapsulation', 'Looping', 'CSS Specificity'],
        explanationEn: 'Encapsulation hides internal state behind safe public methods.'
      }
    ],
    assessmentEn: {
      titleEn: 'OOP Pillars Check',
      promptEn: 'Compare Inheritance (“is-a”) vs Composition (“has-a”) with a simple example.',
      passingCriteriaEn: ['Clear practical distinction']
    }
  },

  'functional-programming/pure-functions-immutability': {
    titleEn: 'Functional Programming: Pure Functions, Immutability & Higher-Order Helpers',
    introEn:
      'A **Pure Function** always gives the exact same output for the same input and never secretly alters outside variables. Combined with **Immutability** (never mutating shared objects in place), bugs drop dramatically.',
    objectivesEn: [
      'Write predictable Pure Functions with zero hidden side effects.',
      'Transform data via immutable copies rather than in-place mutation.'
    ],
    prerequisitesEn: ['JavaScript Functions & Arrays'],
    explanationSectionsEn: [
      {
        headingEn: 'Why Pure Functions Are Easy to Trust and Test',
        bodyEn:
          'Like a pocket calculator: `add(2, 3)` always equals `5`—today, tomorrow, and in any order—without secretly modifying global settings on your phone.'
      }
    ],
    syntaxNotesEn: '`const applyDiscount = (price, pct) => price * (1 - pct);`',
    lineByLineEn: ['Computes a fresh discounted total while keeping original array data untouched.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Pure Price Pipeline',
      stepsEn: ['Run immutable `.map()` over prices and verify the original list never changed.']
    },
    commonMistakesEn: ['Calling `.sort()` or `.push()` on shared state instead of non-mutating `.toSorted()` or `[...arr]`.'],
    troubleshootingEn: [
      {
        symptomEn: 'Function gives different results even with identical inputs',
        causeEn: 'It reads or mutates an outside global variable.',
        fixEn: 'Pass all required inputs explicitly as arguments and avoid touching external state.'
      }
    ],
    exercisesEn: ['Convert a function mutating a global `total` into a pure function returning the sum.'],
    quizEn: [
      {
        questionEn: 'What two traits define a Pure Function?',
        optionsEn: [
          'Same input always yields same output + zero external side effects',
          'It runs inside CSS + HTML',
          'It always modifies global variables'
        ],
        explanationEn: 'Pure functions are deterministic and side-effect free.'
      }
    ],
    assessmentEn: {
      titleEn: 'Immutability Check',
      promptEn: 'Why do modern frameworks like React strongly prefer pure updates over mutating arrays in place?',
      passingCriteriaEn: ['Enables predictable re-renders and easy debugging']
    }
  },

  'computer-networks/tcp-ip-addressing': {
    titleEn: 'Computer Networks: IP Addresses, TCP/IP & Network Diagnostics',
    introEn:
      'How does a message travel from your phone in Blantyre to a server across the ocean? Networks attach a digital mailing address (**IP Address**) and split messages into tiny numbered envelopes (**Packets**) using **TCP/IP**.',
    objectivesEn: [
      'Understand IPv4/IPv6 addresses and what network Ports (80, 443) do.',
      'Compare reliable ordered TCP vs fast UDP streaming.'
    ],
    prerequisitesEn: ['Intro CS'],
    explanationSectionsEn: [
      {
        headingEn: 'IP Addresses & Ports Made Simple',
        bodyEn:
          'Think of an **IP address** as a huge apartment building’s street address, and a **Port number** (`443` for HTTPS, `5432` for PostgreSQL) as the specific apartment door number inside that building!'
      }
    ],
    syntaxNotesEn: '`IP Address (Host) + Port (Service) | ping -> traceroute -> curl`',
    lineByLineEn: ['Demonstrates routing packets and inspecting IP + port endpoints.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Validating Local vs Public Network Addresses',
      stepsEn: ['Run a quick diagnostic inspection of local loopback vs service ports.']
    },
    commonMistakesEn: ['Confusing private local Wi-Fi IPs (`192.168.x.x`) with public internet IPs.'],
    troubleshootingEn: [
      {
        symptomEn: '`Connection refused` on port 3000',
        causeEn: 'No backend program is currently listening on that port.',
        fixEn: 'Start the server process and confirm the port number matches.'
      }
    ],
    exercisesEn: ['Identify which port web servers use for HTTPS (`443`) vs plain HTTP (`80`).'],
    quizEn: [
      {
        questionEn: 'In networking, what is the role of a Port number (like `:443`)?',
        optionsEn: [
          'Identifies which specific application/service on the server should receive the traffic',
          'Measures internet speed in MB/s',
          'Paints router lights green'
        ],
        explanationEn: 'An IP finds the computer; a Port routes traffic to the exact program running on it.'
      }
    ],
    assessmentEn: {
      titleEn: 'TCP vs UDP Check',
      promptEn: 'Why do live voice/video calls often prefer UDP while banking web pages rely on TCP?',
      passingCriteriaEn: ['Covers speed/low-latency tolerance vs guaranteed ordered delivery']
    }
  },

  'internet-technologies/dns-https-tls': {
    titleEn: 'How the Internet Works: DNS, HTTPS Encryption & Web Hosting',
    introEn:
      'When you type `softkhlome.vercel.app`, your browser uses **DNS** (the internet’s phonebook) to look up the server’s IP address, then opens a locked private tunnel (**HTTPS / TLS**) so nobody on public Wi-Fi can spy on your data.',
    objectivesEn: [
      'Trace what happens between typing a URL and seeing a web page appear.',
      'Understand why the HTTPS padlock protects privacy and verifies authenticity.'
    ],
    prerequisitesEn: ['Computer Networks Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'DNS + TLS Handshake Step by Step',
        bodyEn:
          '1) Your phone asks **DNS**: “What IP address owns `example.com`?” 2) Your browser checks the server’s **TLS Certificate** (digital ID card). 3) Both agree on secret encryption keys so every message stays scrambled to eavesdroppers!'
      }
    ],
    syntaxNotesEn: '`Domain -> DNS A/CNAME Record -> IP -> TLS Handshake -> HTTPS 200 OK`',
    lineByLineEn: ['Traces URL parsing, protocol verification, and encrypted transport checks.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Inspecting URL Components & HTTPS Security',
      stepsEn: ['Inspect protocol, hostname, and path extraction on a sample web URL.']
    },
    commonMistakesEn: ['Entering passwords or card numbers on plain `http://` pages lacking HTTPS encryption.'],
    troubleshootingEn: [
      {
        symptomEn: 'Browser shows `Your connection is not private` certificate warning',
        causeEn: 'The site’s TLS certificate expired, mismatches the domain, or your device clock is wrong.',
        fixEn: 'Check device date/time or wait for the site owner to renew their SSL/TLS certificate.'
      }
    ],
    exercisesEn: ['Break `https://softkhlome.vercel.app/learn/python` into protocol, domain, and path.'],
    quizEn: [
      {
        questionEn: 'What does DNS (Domain Name System) do when you visit a website?',
        optionsEn: [
          'Translates human domain names (like google.com) into numeric IP addresses',
          'Compresses PNG images',
          'Edits HTML fonts'
        ],
        explanationEn: 'DNS acts as the internet’s distributed phonebook resolving names to IPs.'
      }
    ],
    assessmentEn: {
      titleEn: 'HTTPS Flow Check',
      promptEn: 'Trace all steps from typing a web address until the page renders safely.',
      passingCriteriaEn: ['Covers DNS lookup -> TCP/TLS handshake -> HTTP GET -> Render']
    }
  },

  'cybersecurity/owasp-cia-triad': {
    titleEn: 'Cybersecurity Basics: CIA Triad, XSS Defense & Strong Passwords',
    introEn:
      'Cybersecurity protects people and data around three core goals (**CIA Triad**): **Confidentiality** (keep secrets private), **Integrity** (stop tampering), and **Availability** (keep systems online when needed).',
    objectivesEn: [
      'Understand Confidentiality, Integrity, and Availability with everyday examples.',
      'Defend web apps against XSS (`textContent` vs `innerHTML`) and weak passwords.'
    ],
    prerequisitesEn: ['Internet & Web Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'Stopping XSS in 10 Seconds',
        bodyEn:
          'Never inject untrusted user comments straight into `innerHTML`—browsers might run sneaky `<script>` tags hidden inside! Always render user text safely using `textContent` or React JSX escaping.'
      }
    ],
    syntaxNotesEn: '`node.textContent = untrustedText;` (safe) vs `innerHTML` (risky)',
    lineByLineEn: ['Demonstrates escaping unsafe HTML characters cleanly before display.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Sanitizing Untrusted User Strings',
      stepsEn: ['Convert dangerous `<` and `>` characters into harmless text entities.']
    },
    commonMistakesEn: ['Reusing the exact same password across email, banking, and school accounts.'],
    troubleshootingEn: [
      {
        symptomEn: 'Entered `<script>` tag executes inside a comment box',
        causeEn: 'The UI rendered raw unescaped HTML.',
        fixEn: 'Render via safe framework bindings (`{comment}`) or `.textContent` instead of `innerHTML`.'
      }
    ],
    exercisesEn: ['Map “Encrypting passwords with a hash” and “Daily database backups” to C, I, or A.'],
    quizEn: [
      {
        questionEn: 'In the cybersecurity CIA Triad, what does “Integrity” protect against?',
        optionsEn: [
          'Unauthorized secret reading',
          'Unauthorized tampering or altering of data',
          'Slow monitor brightness'
        ],
        explanationEn: 'Integrity ensures data stays accurate and unmodified in storage or transit.'
      }
    ],
    assessmentEn: {
      titleEn: 'Security Hygiene Check',
      promptEn: 'List three habits every developer and student should follow to stay safe online.',
      passingCriteriaEn: ['Unique passphrases + 2FA + safe input handling']
    }
  },

  'software-engineering/sdlc-clean-architecture': {
    titleEn: 'Software Engineering: SDLC, Agile Sprints & Clean Modular Code',
    introEn:
      'Building reliable software for real clients takes more than coding—it follows a structured **Software Development Life Cycle (SDLC)**: Plan -> Design -> Build -> Test -> Deploy -> Maintain.',
    objectivesEn: [
      'Understand the phases of SDLC and iterative Agile delivery.',
      'Write clean modular functions separated by clear responsibilities.'
    ],
    prerequisitesEn: ['Programming Basics'],
    explanationSectionsEn: [
      {
        headingEn: 'Why Modular Code Matters',
        bodyEn:
          'Instead of stuffing login, tax math, and PDF export into one 2,000-line file, clean modular architecture gives each job its own small, readable file so fixing one feature never breaks three others.'
      }
    ],
    syntaxNotesEn: '`Plan -> Design -> Build -> Test -> Deploy -> Maintain`',
    lineByLineEn: ['Separates tax calculation cleanly into a small, reusable pure helper function.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Modular Price Calculator',
      stepsEn: ['Inspect a clean single-responsibility billing helper.']
    },
    commonMistakesEn: ['Starting to write code immediately before confirming what the client actually needs (scope creep).'],
    troubleshootingEn: [
      {
        symptomEn: 'Project keeps slipping deadlines as features are added mid-build',
        causeEn: 'No written scope agreement or small sprint milestones.',
        fixEn: 'Define clear requirements upfront and ship in focused 1–2 week Agile sprints.'
      }
    ],
    exercisesEn: ['Write a clean modular `calculateVat(amount, rate = 0.165)` helper.'],
    quizEn: [
      {
        questionEn: 'How does CI/CD automation help software engineering teams?',
        optionsEn: [
          'It deletes Git history',
          'It automatically checks linting, builds, and tests before broken code ships to users',
          'It turns off HTTPS'
        ],
        explanationEn: 'CI/CD catches broken builds and failing tests automatically on every commit.'
      }
    ],
    assessmentEn: {
      titleEn: 'Agile Sprint Plan',
      promptEn: 'Outline a 2-week sprint backlog for launching a new student profile feature.',
      passingCriteriaEn: ['Covers clear small tasks + testing + deployment']
    }
  },

  'software-testing/unit-testing-assertions': {
    titleEn: 'Software Testing: Unit Tests, Assertions & Edge Cases',
    introEn:
      'Instead of clicking through 20 screens manually every time you change one line of code, **automated Unit Tests** verify your functions in milliseconds—especially tricky **edge cases** like `0`, empty text, or negative numbers.',
    objectivesEn: [
      'Write simple unit test assertions checking `actual === expected`.',
      'Test boundary numbers (`0`, `49`, `50`, `100`, `105`)—not just happy inputs.'
    ],
    prerequisitesEn: ['Functions & Control Flow'],
    explanationSectionsEn: [
      {
        headingEn: 'The Testing Pyramid',
        bodyEn:
          'Build a wide base of fast **Unit Tests** checking individual functions, a middle layer of **Integration Tests** checking modules working together, and focused **End-to-End (E2E)** checks simulating real user clicks.'
      }
    ],
    syntaxNotesEn: '`if (actual !== expected) throw new Error("Test failed");`',
    lineByLineEn: ['Asserts exact boundary values around passing/failing grade cutoffs.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Automated Regression Check',
      stepsEn: ['Run boundary assertions inside the live sandbox to verify passing logic.']
    },
    commonMistakesEn: ['Testing only “happy path” inputs and forgetting empty arrays, `0`, or invalid inputs.'],
    troubleshootingEn: [
      {
        symptomEn: 'An old bug keeps sneaking back into production',
        causeEn: 'No automated regression test was added when the bug was first fixed.',
        fixEn: 'Always write a quick unit test proving the bug stays fixed forever.'
      }
    ],
    exercisesEn: ['Add an assertion checking that `calculatePass(105)` returns `"Invalid"`.'],
    quizEn: [
      {
        questionEn: 'Which type of test verifies one individual function or calculation in isolation?',
        optionsEn: ['Unit Test', 'Manual Browser Test', 'DNS Lookup'],
        explanationEn: 'Unit tests target single functions quickly with zero external setup.'
      }
    ],
    assessmentEn: {
      titleEn: 'VAT Boundary Suite',
      promptEn: 'Write 5 test cases checking discount & VAT math including zero and negative amounts.',
      passingCriteriaEn: ['Covers normal + boundary edge cases']
    }
  },

  'version-control/git-workflow-branches': {
    titleEn: 'Git Version Control: Commits, Branches & Pull Requests',
    introEn:
      'Instead of saving messy folders named `project_final`, `project_final_2`, and `project_REAL`, **Git** acts like a smart time machine—saving clean snapshots (**commits**) and letting teams work side-by-side on separate **branches** without clashing.',
    objectivesEn: [
      'Follow the core loop: `git status` -> `git add` -> `git commit` -> `git push`.',
      'Keep main code safe by building new features on separate branches + Pull Requests.'
    ],
    prerequisitesEn: ['Basic Command Line'],
    explanationSectionsEn: [
      {
        headingEn: 'The Three Zones of Git',
        bodyEn:
          '1) **Working Directory** (files you are editing right now), 2) **Staging Area** (`git add` — items packed into the box ready to save), 3) **Repository History** (`git commit` — permanent labeled snapshot).'
      }
    ],
    syntaxNotesEn: '`git checkout -b feat/login && git add . && git commit -m "Add login"`',
    lineByLineEn: ['Demonstrates creating a clean branch snapshot with a clear commit message.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Safe Feature Branch Workflow',
      stepsEn: ['Trace branching, committing, and merging safely without overwriting teammates.']
    },
    commonMistakesEn: ['Committing huge `node_modules/` folders or `.env` API secrets to GitHub (always list them in `.gitignore`!).'],
    troubleshootingEn: [
      {
        symptomEn: '`Push rejected because remote contains work that you do not have`',
        causeEn: 'A teammate pushed newer commits before you.',
        fixEn: 'Run `git pull --rebase origin main` first, resolve any conflicts, then `git push`.'
      }
    ],
    exercisesEn: ['Write a clear, concise Git commit message describing a navbar dark-mode fix.'],
    quizEn: [
      {
        questionEn: 'Which file tells Git never to track `node_modules/` or secret `.env` files?',
        optionsEn: ['package.json', '.gitignore', 'README.md'],
        explanationEn: '`.gitignore` excludes dependencies, build artifacts, and secret files from Git tracking.'
      }
    ],
    assessmentEn: {
      titleEn: 'Branch-to-PR Workflow',
      promptEn: 'List the step-by-step Git commands from creating a feature branch to opening a Pull Request.',
      passingCriteriaEn: ['Covers branch, add, commit, push, PR']
    }
  },

  'dsa/sliding-window-dp': {
    titleEn: 'Algorithms & DSA: Two Pointers, Sliding Window & Memoization',
    introEn:
      'Brute-force loops re-check the same numbers millions of times. Smart patterns like **Sliding Window** and **Memoization** remember previous answers so programs run thousands of times faster.',
    objectivesEn: [
      'Find best consecutive windows in `O(n)` linear time using Sliding Window.',
      'Eliminate duplicate recursive work using Memoization caching.'
    ],
    prerequisitesEn: ['Arrays, Dictionaries & Loops'],
    explanationSectionsEn: [
      {
        headingEn: 'Memoization: Never Solve the Same Math Twice',
        bodyEn:
          'Imagine someone asks `27 * 43` and you work it out carefully (`1161`). If they ask `27 * 43` five seconds later, you don’t multiply again—you just remember `1161`! Storing answers in a cache dictionary (`memo`) turns slow `O(2^n)` recursion into instant `O(n)`.'
      }
    ],
    syntaxNotesEn: '`if (n in memo) return memo[n];`',
    lineByLineEn: ['Checks the cache dictionary before computing so subproblems solve at most once.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Sliding Window Best 3-Day Sales',
      stepsEn: ['Run the window scan to compute maximum consecutive sales cleanly.']
    },
    commonMistakesEn: ['Writing recursive functions without a stopping **base case** (`if (n <= 1)`), crashing with stack overflow.'],
    troubleshootingEn: [
      {
        symptomEn: '`RecursionError: maximum recursion depth exceeded`',
        causeEn: 'Missing or unreachable base case.',
        fixEn: 'Check that your base case triggers and every recursive step shrinks toward it.'
      }
    ],
    exercisesEn: ['Compute `fib(15)` using the memoized helper in the lab.'],
    quizEn: [
      {
        questionEn: 'How does Memoization speed up recursive Fibonacci calculations?',
        optionsEn: [
          'It removes base cases',
          'It saves previously solved sub-answers in memory so each is computed only once',
          'It uses CSS Grid'
        ],
        explanationEn: 'Caching overlapping subproblems slashes runtime from exponential `O(2^n)` down to `O(n)`.'
      }
    ],
    assessmentEn: {
      titleEn: 'DP & Window Optimization',
      promptEn: 'Contrast Memoization (top-down caching) with Tabulation (bottom-up loop).',
      passingCriteriaEn: ['Accurate explanation of both Dynamic Programming styles']
    }
  },

  'ai-fundamentals/ml-neural-basics': {
    titleEn: 'AI & Machine Learning Basics: How Models Learn & Responsible AI',
    introEn:
      'In normal coding, *you* write every `if/else` rule by hand. In **Machine Learning**, you feed the computer thousands of real examples so it discovers the pattern (`prediction = weight * feature + bias`) by itself!',
    objectivesEn: [
      'Tell the difference between traditional rule-based code and Machine Learning.',
      'Understand training examples, weights, bias, and why fair local data prevents AI bias.'
    ],
    prerequisitesEn: ['Basic Math & Variables'],
    explanationSectionsEn: [
      {
        headingEn: '1. How Does a Machine Learn?',
        bodyEn:
          'Show a system hundreds of past farm sizes and maize harvests, and it adjusts a `weight` number until `weight * hectares + bias` predicts future harvests closely.'
      },
      {
        headingEn: '2. Responsible AI & Local Representation',
        bodyEn:
          'If an AI model was trained without Malawian crop conditions or Chichewa speakers, its predictions will fail locally. Clean, inclusive training data and human verification are essential.'
      }
    ],
    syntaxNotesEn: '`prediction = weight * feature + bias`',
    lineByLineEn: ['Demonstrates the foundational linear prediction equation behind ML and neural nodes.'],
    practicalDemoEn: {
      scenarioTitleEn: 'Simple Harvest Yield Estimator',
      stepsEn: ['Run the linear model to estimate harvest output from farm hectares.']
    },
    commonMistakesEn: ['Blindly trusting AI outputs without human fact-checking against reliable sources.'],
    troubleshootingEn: [
      {
        symptomEn: 'Model scores 99% on practice data but fails on new real customers',
        causeEn: 'Overfitting or mismatched training data that didn’t match real users.',
        fixEn: 'Always test on a separate unseen validation set (`train_test_split`) using representative data.'
      }
    ],
    exercisesEn: ['Adjust `weight` to `48` for improved seed and predict harvest for `4` hectares.'],
    quizEn: [
      {
        questionEn: 'Which type of Machine Learning learns from examples paired with known correct answers (labels)?',
        optionsEn: ['Supervised Learning', 'Unsupervised Clustering', 'HTML Parsing'],
        explanationEn: 'Supervised Learning trains on labeled `(input -> correct answer)` pairs.'
      }
    ],
    assessmentEn: {
      titleEn: 'Responsible AI Check',
      promptEn: 'Give one reason why an AI trained only in one country might struggle elsewhere without local data.',
      passingCriteriaEn: ['Covers dataset representation and bias']
    }
  },

  // ==================== COMPUTER LITERACY (all 36 foundational lessons) ====================
  'computer-literacy-basics/computer-basics': {
    titleEn: 'Parts of a Computer, Mouse Actions & Keyboard Essentials',
    introEn:
      'Every computer—whether a laptop, desktop, or phone—has parts that take your input (**keyboard & mouse**), parts that think (**CPU & RAM**), and parts that show results (**screen & speakers**).',
    objectivesEn: [
      'Identify core computer hardware parts comfortably.',
      'Master Left Click, Right Click (menu), Double Click (open), and basic keyboard keys.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'Mouse Clicks Made Effortless',
        bodyEn:
          '**Left-click once** selects an item; **Double-click** opens a folder or program; **Right-click** opens a helpful options menu (Copy, Rename, Delete).'
      }
    ],
    syntaxNotesEn: 'Left Click = Select | Double Click = Open | Right Click = Options Menu',
    lineByLineEn: ['Interactive check verifying computer basics concepts.'],
    practicalDemoEn: { scenarioTitleEn: 'Keyboard & Mouse Practice', stepsEn: ['Review core click actions and key shortcuts.'] },
    commonMistakesEn: ['Forcing a laptop lid closed over a pen or pressing the power plug violently to turn off instead of using Shutdown.'],
    troubleshootingEn: [{ symptomEn: 'Cursor won’t move on screen', causeEn: 'Wireless mouse battery is flat or touchpad got toggled off.', fixEn: 'Check mouse power switch/battery or press touchpad toggle Fn key.' }],
    exercisesEn: ['Practice right-clicking on the desktop to view sorting and refresh options.'],
    quizEn: [{ questionEn: 'Which mouse action opens the context menu (Copy, Paste, Rename)?', optionsEn: ['Left Click', 'Right Click', 'Scroll Wheel'], explanationEn: 'Right-clicking always opens contextual options.' }],
    assessmentEn: { titleEn: 'Basics Check', promptEn: 'Explain the difference between Left Click, Double Click, and Right Click.', passingCriteriaEn: ['Accurate description of each action'] }
  },
  'computer-literacy-basics/peripherals-and-networking': {
    titleEn: 'Connecting Printers, Projectors, Bluetooth & Wi-Fi Safely',
    introEn:
      'Computers become even more useful when connected to printers, office projectors, Bluetooth speakers, and Wi-Fi networks cleanly.',
    objectivesEn: ['Connect safely to Wi-Fi and pair Bluetooth devices.', 'Switch laptop display modes (`Win + P`) for external projectors.'],
    prerequisitesEn: ['Computer Basics'],
    explanationSectionsEn: [{ headingEn: 'External Displays with Win + P', bodyEn: 'Press `Windows + P` anytime you plug in a projector to switch cleanly between **Duplicate** (same screen) and **Extend** (second desktop screen).' }],
    syntaxNotesEn: '`Win + P` = Projector Mode | Settings -> Bluetooth & Devices',
    lineByLineEn: ['Reviews device pairing and display switching workflow.'],
    practicalDemoEn: { scenarioTitleEn: 'Projector & Wi-Fi Check', stepsEn: ['Walk through checking Wi-Fi SSID and projector mode.'] },
    commonMistakesEn: ['Leaving Bluetooth discoverable everywhere or plugging USB cables upside down by force.'],
    troubleshootingEn: [{ symptomEn: 'Projector shows "No Signal"', causeEn: 'Laptop hasn’t switched output mode or cable is loose.', fixEn: 'Reseat HDMI cable firmly and press `Win + P` -> Duplicate.' }],
    exercisesEn: ['List the four display choices shown when pressing `Win + P`.'],
    quizEn: [{ questionEn: 'Which Windows shortcut lets you switch projector display modes quickly?', optionsEn: ['Ctrl + Z', 'Win + P', 'Alt + F4'], explanationEn: '`Win + P` opens the Project display switcher.' }],
    assessmentEn: { titleEn: 'Peripherals Readiness', promptEn: 'Describe how to troubleshoot an unresponsive USB printer.', passingCriteriaEn: ['Checks power, cable/Wi-Fi, and print queue'] }
  },
  'computer-literacy-basics/typing-and-navigation': {
    titleEn: 'Touch Typing, Multitasking & Display Settings',
    introEn:
      'Knowing home-row typing posture and essential shortcuts (`Alt + Tab`, `Ctrl + C/V`) lets you move smoothly between windows without hunting endlessly with the mouse.',
    objectivesEn: ['Position fingers comfortably on Home Row (`ASDF` / `JKL;`).', 'Switch active windows smoothly with `Alt + Tab`.'],
    prerequisitesEn: ['Computer Basics'],
    explanationSectionsEn: [{ headingEn: 'Tiny Shortcuts Save Hours', bodyEn: 'Feel the tiny bumps on `F` and `J`—those guide your index fingers onto Home Row without looking down at the keyboard!' }],
    syntaxNotesEn: '`Alt + Tab` (Switch Window) | `Ctrl + C` (Copy) | `Ctrl + V` (Paste)',
    lineByLineEn: ['Demonstrates essential daily multitasking shortcuts.'],
    practicalDemoEn: { scenarioTitleEn: 'Fast Window Switching', stepsEn: ['Switch between two open windows using keyboard shortcuts.'] },
    commonMistakesEn: ['Looking down at every single key instead of resting fingers on `F` and `J`.'],
    troubleshootingEn: [{ symptomEn: 'Screen text looks tiny or blurry', causeEn: 'Display scaling is set too low.', fixEn: 'Adjust Display Scaling (e.g. 125% or 150%) in System Display Settings.' }],
    exercisesEn: ['Practice copying text with `Ctrl + C` and pasting with `Ctrl + V` without touching the mouse.'],
    quizEn: [{ questionEn: 'Which two keys have tiny raised bumps to guide your fingers onto the Home Row?', optionsEn: ['Q and P', 'F and J', 'Z and M'], explanationEn: 'Every standard keyboard puts tactile ridges on `F` and `J`.' }],
    assessmentEn: { titleEn: 'Navigation Check', promptEn: 'Explain how `Alt + Tab` speeds up comparing a report and a spreadsheet.', passingCriteriaEn: ['Covers fast window switching'] }
  },
  'computer-literacy-basics/workplace-productivity-workflow': {
    titleEn: 'Modern Office Workflow: Cloud Sync, Accessibility & Ergonomics',
    introEn:
      'Working smart means protecting your posture and eyesight while ensuring important work automatically saves to cloud folders like Google Drive or OneDrive so a broken laptop never wipes out months of work.',
    objectivesEn: ['Set up automatic cloud document backup.', 'Adjust screen brightness, dark mode, and chair ergonomics safely.'],
    prerequisitesEn: ['Typing & Navigation'],
    explanationSectionsEn: [{ headingEn: 'Protect Your Body & Your Work', bodyEn: 'Keep your screen at eye level, follow the 20-20-20 eye rest rule, and always keep active project folders inside a synced cloud folder.' }],
    syntaxNotesEn: '20-20-20 Rule: Every 20 mins, look 20 ft away for 20 seconds.',
    lineByLineEn: ['Applies safe office workflow checkpoints.'],
    practicalDemoEn: { scenarioTitleEn: 'Cloud Sync & Eye-Comfort Check', stepsEn: ['Inspect automated backup hygiene steps.'] },
    commonMistakesEn: ['Saving critical office files only on the Desktop with zero cloud or USB backup.'],
    troubleshootingEn: [{ symptomEn: 'Eye strain and neck pain after long work sessions', causeEn: 'Laptop sits too low and glare is too high.', fixEn: 'Raise screen near eye height and match screen brightness to room lighting.' }],
    exercisesEn: ['List three habits that protect your documents from accidental laptop loss.'],
    quizEn: [{ questionEn: 'Why should important office folders be synced to cloud storage or backed up externally?', optionsEn: ['So lost/broken hardware never destroys your files forever', 'To make fonts italic', 'To disable Wi-Fi'], explanationEn: 'Cloud/offsite backups ensure hardware theft or crashes never erase your work.' }],
    assessmentEn: { titleEn: 'Workplace Workflow Audit', promptEn: 'Design a safe daily save-and-backup routine for a small office.', passingCriteriaEn: ['Covers local organization + automatic cloud sync'] }
  },
  'microsoft-word/formatting-documents': {
    titleEn: 'Microsoft Word Basics: Fonts, Paragraphs & Clean Alignment',
    introEn:
      'Microsoft Word turns rough notes into crisp letters, CVs, and business reports. Formatting clearly with clean fonts, consistent line spacing, and proper alignment makes documents effortless to read.',
    objectivesEn: ['Format headings, bold/italic emphasis, and line spacing cleanly.', 'Use Left, Center, and Justified alignment appropriately.'],
    prerequisitesEn: ['Typing Basics'],
    explanationSectionsEn: [{ headingEn: 'Clean Formatting Beats Flashy Colors', bodyEn: 'Pick one readable font (Calibri, Segoe UI, or Times New Roman), align body paragraphs Left, and press `Enter` *once* between paragraphs instead of hitting `Spacebar` 20 times to center titles!' }],
    syntaxNotesEn: '`Ctrl + B` Bold | `Ctrl + I` Italic | `Ctrl + E` Center | `Ctrl + S` Save',
    lineByLineEn: ['Reviews standard Word formatting keys and layout best practices.'],
    practicalDemoEn: { scenarioTitleEn: 'Formatting a Formal Business Letter', stepsEn: ['Apply bold title, clean paragraph spacing, and left-aligned body text.'] },
    commonMistakesEn: ['Using 20 spaces instead of `Tab` or Center alignment, which scrambles formatting when printed.'],
    troubleshootingEn: [{ symptomEn: 'Words jump awkwardly to different positions when opened on another PC', causeEn: 'Used manual spaces instead of proper alignment / tab stops.', fixEn: 'Turn on Show/Hide (`¶`) to spot extra spaces and use Center/Tab alignment.' }],
    exercisesEn: ['List the shortcuts for Save, Bold, Undo, and Center Align.'],
    quizEn: [{ questionEn: 'Which shortcut immediately undoes a formatting mistake in Word?', optionsEn: ['Ctrl + Z', 'Ctrl + X', 'Ctrl + P'], explanationEn: '`Ctrl + Z` reverses your last action safely.' }],
    assessmentEn: { titleEn: 'Clean Letter Check', promptEn: 'Why should you avoid pressing Spacebar repeatedly to position text horizontally?', passingCriteriaEn: ['Mentions broken alignment across printers/screens'] }
  },
  'microsoft-word/tables-images-and-layouts': {
    titleEn: 'Word Tables, Images, Margins & Page Orientation',
    introEn:
      'Use **Tables** to present budgets or schedules neatly, insert crisp **Images** with proper text wrapping, and switch between **Portrait** and **Landscape** pages whenever wide tables need room.',
    objectivesEn: ['Insert structured tables with header rows cleanly.', 'Control image wrapping (`Square` / `Tight`) and page margins.'],
    prerequisitesEn: ['Word Basics'],
    explanationSectionsEn: [{ headingEn: 'Making Images Cooperate', bodyEn: 'By default, Word treats pasted images like giant letters (`In Line with Text`). Clicking **Layout Options -> Square** lets text flow smoothly around your photo!' }],
    syntaxNotesEn: 'Insert -> Table | Picture Format -> Wrap Text -> Square | Layout -> Orientation',
    lineByLineEn: ['Demonstrates table layout and page setup workflow.'],
    practicalDemoEn: { scenarioTitleEn: 'Budget Table & Logo Placement', stepsEn: ['Organize columns clearly and switch wide sheets to Landscape.'] },
    commonMistakesEn: ['Stretching photos by their side handles instead of corner handles, distorting faces and logos.'],
    troubleshootingEn: [{ symptomEn: 'Image jumps wildly across pages when dragging', causeEn: 'Text wrapping is locked In-Line or anchored unpredictably.', fixEn: 'Set Wrap Text to `Square` or `Top and Bottom` and resize from corners only.' }],
    exercisesEn: ['Explain when to pick `Landscape` orientation instead of `Portrait`.'],
    quizEn: [{ questionEn: 'Which image drag handle preserves proportions without squashing a photo?', optionsEn: ['Top middle handle', 'Corner diagonal handle', 'Left edge handle'], explanationEn: 'Always drag corner handles to scale width and height proportionally.' }],
    assessmentEn: { titleEn: 'Layout & Table Check', promptEn: 'Describe how to format a clean invoice using a Word Table.', passingCriteriaEn: ['Covers header shading, column alignment, and totals row'] }
  },
  'microsoft-word/styles-toc-and-headers': {
    titleEn: 'Word Styles, Automatic Table of Contents & Page Numbers',
    introEn:
      'Never type a Table of Contents page-number list by hand! Applying **Heading 1 / Heading 2 Styles** lets Word generate—and update—a clickable Table of Contents in two seconds.',
    objectivesEn: ['Apply built-in `Heading 1` and `Heading 2` Styles consistently.', 'Insert an Automatic Table of Contents and clean Page Numbers.'],
    prerequisitesEn: ['Word Tables & Layouts'],
    explanationSectionsEn: [{ headingEn: 'One Click Updates 50 Pages', bodyEn: 'Changing the look of `Heading 1` updates every chapter title across a 100-page thesis automatically, and `References -> Table of Contents` builds accurate page links instantly.' }],
    syntaxNotesEn: 'Home -> Styles (Heading 1 / Heading 2) -> References -> Table of Contents',
    lineByLineEn: ['Shows how Styles drive automated Navigation Pane and TOC creation.'],
    practicalDemoEn: { scenarioTitleEn: 'Structuring a 10-Page Report', stepsEn: ['Assign Heading Styles before generating automatic TOC.'] },
    commonMistakesEn: ['Just making text bold and bigger manually—Word won’t recognize it as a Heading for the Table of Contents!'],
    troubleshootingEn: [{ symptomEn: '"No table of contents entries found" popup', causeEn: 'Titles were manually bolded instead of given `Heading 1` / `Heading 2` Styles.', fixEn: 'Select chapter headings and click `Heading 1` in the Styles gallery.' }],
    exercisesEn: ['List two benefits of using `Heading 1` instead of just setting font size 18pt + Bold.'],
    quizEn: [{ questionEn: 'What feature must you apply to chapter titles so Word can build an Automatic Table of Contents?', optionsEn: ['WordArt', 'Heading Styles (`Heading 1`, `Heading 2`)', 'Text Highlight'], explanationEn: 'Word reads Heading Styles to compile and update Tables of Contents.' }],
    assessmentEn: { titleEn: 'TOC & Header Audit', promptEn: 'How do you put `Page X of Y` in the footer while skipping the cover page?', passingCriteriaEn: ['Insert Page Number + check "Different First Page"'] }
  },
  'microsoft-word/mail-merge-and-review': {
    titleEn: 'Word Mail Merge, Track Changes & Office Review Workflow',
    introEn:
      'Need to send 200 personalized offer letters or certificates from an Excel list? **Mail Merge** fills in every name automatically, while **Track Changes** lets teammates review edits transparently.',
    objectivesEn: ['Connect an Excel recipient spreadsheet to Word via Mail Merge.', 'Review, accept, or reject teammate edits cleanly with Track Changes.'],
    prerequisitesEn: ['Word Styles & Tables'],
    explanationSectionsEn: [{ headingEn: 'Mail Merge = Personalization at Scale', bodyEn: 'Insert `<<FirstName>>` and `<<District>>` placeholders once, point Word to your Excel sheet, and generate 200 crisp custom letters in seconds.' }],
    syntaxNotesEn: 'Mailings -> Select Recipients -> Insert Merge Field | Review -> Track Changes',
    lineByLineEn: ['Models merging tabular recipient records into a letter template.'],
    practicalDemoEn: { scenarioTitleEn: 'Certificate Batch Merge', stepsEn: ['Trace inserting dynamic fields from an Excel roster.'] },
    commonMistakesEn: ['Sending out a final PDF while Track Changes redlines and comments are still visible!'],
    troubleshootingEn: [{ symptomEn: 'Merged dates or currency lose formatting', causeEn: 'Excel raw values display unformatted without Word numeric switches.', fixEn: 'Clean columns in Excel first or apply a Word field format switch.' }],
    exercisesEn: ['Describe one office task where Mail Merge saves hours of manual typing.'],
    quizEn: [{ questionEn: 'Before exporting a reviewed contract to PDF, what must you do with Track Changes?', optionsEn: ['Accept/Reject all edits and turn Track Changes off', 'Increase font size', 'Add more comments'], explanationEn: 'Clean final documents should resolve all tracked redlines and comments first.' }],
    assessmentEn: { titleEn: 'Mail Merge Plan', promptEn: 'Outline the 3 steps of creating personalized letters with Excel + Word Mail Merge.', passingCriteriaEn: ['Main document + Recipient Excel list + Merge Fields -> Finish & Merge'] }
  },
  'microsoft-excel/cells-and-basic-formulas': {
    titleEn: 'Excel Basics: Cells, Rows, Columns & Core Formulas (=SUM, =AVERAGE)',
    introEn:
      'Think of **Excel** as a super-smart calculator organized into a grid of **Columns** (`A, B, C`) and **Rows** (`1, 2, 3`). Where column `B` meets row `4` is cell `B4`—and typing `=` turns any cell into a live formula!',
    objectivesEn: [
      'Read cell addresses like `B4` and ranges like `B2:B10`.',
      'Calculate totals and averages instantly with `=SUM()`, `=AVERAGE()`, `=MIN()`, and `=MAX()`.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'The Golden Rule of Excel: Always Start Formulas with `=`',
        bodyEn:
          'If you type `SUM(B2:B5)` without `=`, Excel thinks it is plain text. Typing `=SUM(B2:B5)` tells Excel to calculate the live answer—and automatically update it whenever numbers in `B2:B5` change!'
      }
    ],
    syntaxNotesEn: '`=SUM(B2:B6)` | `=AVERAGE(B2:B6)` | `=MIN(B2:B6)` | `=MAX(B2:B6)`',
    lineByLineEn: ['Applies core spreadsheet summary formulas over numeric ranges.'],
    practicalDemoEn: { scenarioTitleEn: 'Weekly Sales Tally Sheet', stepsEn: ['Compute total, average, lowest, and highest daily sales.'] },
    commonMistakesEn: ['Adding numbers together manually (`=1200+4500`) instead of referencing cells (`=SUM(B2:B5)`).'],
    troubleshootingEn: [{ symptomEn: '`#NAME?` error appears inside cell', causeEn: 'Formula function name was misspelled (like `=SUMM(...)`).', fixEn: 'Check formula spelling and opening `=` sign.' }],
    exercisesEn: ['Write the Excel formula calculating the average of cells `C2` through `C15`.'],
    quizEn: [{ questionEn: 'Which character MUST begin every formula in Microsoft Excel?', optionsEn: ['$', '=', '#'], explanationEn: 'Every Excel formula starts with an equals sign (`=`).' }],
    assessmentEn: { titleEn: 'Basic Formulas Check', promptEn: 'Given `B2:B6` holding daily expenses, write formulas for Total and Highest Day.', passingCriteriaEn: ['`=SUM(B2:B6)` and `=MAX(B2:B6)`'] }
  },
  'microsoft-excel/if-and-conditional-logic': {
    titleEn: 'Excel Decisions: =IF, =COUNTIF, =SUMIF & Locking Cells ($)',
    introEn:
      'Excel can make smart decisions automatically! Use `=IF()` to label students “Pass” or “Retake”, `=SUMIF()` to add sales for *only* Lilongwe, and `$` locks (`$B$1`) so formulas never drift when copied down!',
    objectivesEn: [
      'Write logical formulas using `=IF(condition, true_result, false_result)`.',
      'Lock fixed tax or rate cells using `$A$1` (press `F4`) before dragging formulas.'
    ],
    prerequisitesEn: ['Excel Basic Formulas'],
    explanationSectionsEn: [
      {
        headingEn: 'Why `$B$1` Matters When Dragging Down',
        bodyEn:
          'Without `$`, dragging `=B2*E1` down turns row 2 into `=B3*E2` (empty cell `E2`!). Locking the rate with `=B2*$E$1` keeps `$E$1` pinned in place for every row!'
      }
    ],
    syntaxNotesEn: '`=IF(B2>=50, "Pass", "Fail")` | `=SUMIF(A2:A10, "Lilongwe", C2:C10)`',
    lineByLineEn: ['Evaluates conditional logic and anchored cell references cleanly.'],
    practicalDemoEn: { scenarioTitleEn: 'District Sales & Pass/Fail Grader', stepsEn: ['Test `=IF` grading and `$` tax anchoring.'] },
    commonMistakesEn: ['Forgetting quotation marks around text words inside `=IF(B2>=50, "Pass", "Fail")`.'],
    troubleshootingEn: [{ symptomEn: 'Dragged VAT column calculates `0` on rows 2 through 20', causeEn: 'Tax rate cell reference shifted downward because `$` was missing.', fixEn: 'Lock the tax cell as `$E$1` (shortcut `F4`) and re-drag.' }],
    exercisesEn: ['Write an `=IF` formula returning `"Bonus"` if sales `D2` exceed `100000`, otherwise `"Standard"`.'],
    quizEn: [{ questionEn: 'Which keyboard key quickly cycles `$` cell locking (`A1 -> $A$1`) while editing a formula?', optionsEn: ['F4', 'Esc', 'Tab'], explanationEn: 'Pressing `F4` toggles absolute `$` anchors cleanly.' }],
    assessmentEn: { titleEn: 'Conditional Formula Audit', promptEn: 'Write `=SUMIF` to sum column `C` whenever column `A` equals `"Blantyre"`.', passingCriteriaEn: ['`=SUMIF(A2:A20, "Blantyre", C2:C20)`'] }
  },
  'microsoft-excel/vlookup-and-data-validation': {
    titleEn: 'Excel Lookups (=XLOOKUP / =VLOOKUP), Sorting & Data Validation',
    introEn:
      'Instead of scrolling across 5,000 rows searching for a product price by hand, **XLOOKUP / VLOOKUP** fetches it instantly by ID, while **Data Validation** creates tidy dropdown lists stopping spelling errors before they happen.',
    objectivesEn: [
      'Match and retrieve prices or names across sheets with `=XLOOKUP()` and `=VLOOKUP(..., FALSE)`.',
      'Create dropdown validation lists so teammates enter clean consistent categories.'
    ],
    prerequisitesEn: ['Excel Conditional Logic'],
    explanationSectionsEn: [
      {
        headingEn: 'Always Ask for an Exact Match (`FALSE`)',
        bodyEn:
          'In classic `=VLOOKUP(id, table, col_num, FALSE)`, passing `FALSE` ensures Excel finds an **exact** ID match instead of guessing the nearest number!'
      }
    ],
    syntaxNotesEn: '`=XLOOKUP(A2, Catalog!A:A, Catalog!C:C, "Not Found")` | `=VLOOKUP(A2, $F$2:$H$50, 3, FALSE)`',
    lineByLineEn: ['Simulates exact-match lookup across catalog IDs and safe dropdown validation.'],
    practicalDemoEn: { scenarioTitleEn: 'Instant Product Price Lookup', stepsEn: ['Look up unit price automatically from an item code.'] },
    commonMistakesEn: ['Forgetting `FALSE` at the end of `VLOOKUP`, causing wrong approximate matches.'],
    troubleshootingEn: [{ symptomEn: '`#N/A` appears on an item you know exists', causeEn: 'Extra hidden spaces around text (`"Sugar "` vs `"Sugar"`), or unsorted approximate match.', fixEn: 'Use `TRIM()` on text and specify `FALSE` for exact match.' }],
    exercisesEn: ['Explain why `=XLOOKUP()` is safer and more flexible than older `=VLOOKUP()`.'],
    quizEn: [{ questionEn: 'What does the final `FALSE` (or `0`) argument do inside `=VLOOKUP(key, range, col, FALSE)`?', optionsEn: ['Deletes rows', 'Requires an exact match', 'Sorts alphabetically'], explanationEn: '`FALSE` guarantees exact matching rather than approximate guessing.' }],
    assessmentEn: { titleEn: 'Lookup Design Check', promptEn: 'How does Data Validation prevent `"Lilongwe"` vs `"lilongwe "` typos in district columns?', passingCriteriaEn: ['Enforces controlled dropdown values'] }
  },
  'microsoft-excel/pivot-tables-and-charts': {
    titleEn: 'Excel Pivot Tables, Charts & Business Dashboards',
    introEn:
      'A **Pivot Table** turns thousands of messy sales transactions into a clean executive summary table in under 10 seconds—without writing a single complicated formula!',
    objectivesEn: [
      'Convert raw ranges into Excel Tables (`Ctrl + T`) before inserting a Pivot Table.',
      'Drag fields into Rows, Columns, and Values to summarize revenue by region or month.'
    ],
    prerequisitesEn: ['Excel Lookups'],
    explanationSectionsEn: [
      {
        headingEn: 'Turn Data Into Decisions in 4 Drag-Drops',
        bodyEn:
          'Press `Ctrl + T` to make your data a structured Excel Table, click **Insert -> PivotTable**, drop `District` into **Rows** and `Sales (MWK)` into **Values**—done! Add a Bar or Line **PivotChart** so bosses grasp trends at a glance.'
      }
    ],
    syntaxNotesEn: '`Ctrl + T` (Excel Table) -> `Insert -> PivotTable` -> Rows / Values / Filters',
    lineByLineEn: ['Demonstrates grouping transactional rows into regional revenue summaries.'],
    practicalDemoEn: { scenarioTitleEn: 'Regional Revenue Pivot Summary', stepsEn: ['Simulate aggregating sales across districts cleanly.'] },
    commonMistakesEn: ['Leaving completely blank rows or merged cells inside raw data before building a Pivot Table.'],
    troubleshootingEn: [{ symptomEn: 'New sales rows do not appear inside the Pivot Table', causeEn: 'You haven’t clicked Refresh, or the source wasn’t an Excel Table (`Ctrl+T`).', fixEn: 'Right-click inside the Pivot Table and click **Refresh**.' }],
    exercisesEn: ['List the 4 layout boxes inside Excel’s PivotTable Fields pane.'],
    quizEn: [{ questionEn: 'If you add 20 new rows of sales data, how do you update your Pivot Table?', optionsEn: ['Recreate the workbook', 'Right-click the Pivot Table and choose Refresh', 'Change font to bold'], explanationEn: 'Pivot Tables update cleanly via **Refresh**.' }],
    assessmentEn: { titleEn: 'Executive Report Check', promptEn: 'Pick the best chart type for comparing 5 regional branches vs tracking 12 monthly sales.', passingCriteriaEn: ['Bar chart for branches, Line chart for time trend'] }
  },
  'microsoft-powerpoint/slide-design-principles': {
    titleEn: 'PowerPoint Foundations: Clean Slide Design, Layouts & Contrast',
    introEn:
      'Great slides **support** your voice—they never turn into a 500-word wall of tiny text! Keep one clear idea per slide, use strong contrast, and leave plenty of breathing space.',
    objectivesEn: ['Apply the 6x6 guideline (concise bullet points, never walls of prose).', 'Ensure high text-to-background contrast readable from the back of a hall.'],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [{ headingEn: 'People Listen or Read—Not Both at Once', bodyEn: 'Use large fonts (`24pt+` body, `36pt+` titles), crisp dark-on-light or light-on-dark contrast, and short punchy phrases so your audience focuses on *you*.' }],
    syntaxNotesEn: '1 Idea Per Slide | Font >= 24pt | High Contrast | Generous Whitespace',
    lineByLineEn: ['Reviews readable slide typography and contrast principles.'],
    practicalDemoEn: { scenarioTitleEn: 'Cleaning Up a Crowded Slide', stepsEn: ['Trim a wordy paragraph into 3 clear visual bullets.'] },
    commonMistakesEn: ['Reading word-for-word off text-crammed slides in tiny 12pt font.'],
    troubleshootingEn: [{ symptomEn: 'Slides look washed out on a bright classroom projector', causeEn: 'Low-contrast pastel colors (e.g., yellow text on white background).', fixEn: 'Use deep dark ink on crisp light slides or bright white text on deep navy/cobalt.' }],
    exercisesEn: ['Rewrite a 60-word paragraph into 3 short slide bullets (max 7 words each).'],
    quizEn: [{ questionEn: 'What minimum body font size is recommended so people in the back row can read your slide easily?', optionsEn: ['10pt', '24pt or larger', '8pt'], explanationEn: '`24pt+` ensures effortless readability across rooms and projectors.' }],
    assessmentEn: { titleEn: 'Slide Contrast Check', promptEn: 'Describe 3 rules that separate clean executive slides from cluttered ones.', passingCriteriaEn: ['Minimal text, high contrast, single message per slide'] }
  },
  'microsoft-powerpoint/slide-master-and-visuals': {
    titleEn: 'PowerPoint Slide Master, SmartArt & Data Charts',
    introEn:
      'Instead of placing your company logo onto 30 slides one by one, edit the **Slide Master** once and every slide updates together—while SmartArt and clean charts replace boring bullet lists.',
    objectivesEn: ['Update fonts, colors, and logos globally via Slide Master.', 'Turn process steps into visual SmartArt and numbers into clean charts.'],
    prerequisitesEn: ['PowerPoint Basics'],
    explanationSectionsEn: [{ headingEn: 'Control 40 Slides From One Place', bodyEn: 'Open **View -> Slide Master**, place your logo and brand colors on the top Master slide, and close Master View—every slide now looks unified and effortless.' }],
    syntaxNotesEn: 'View -> Slide Master | Insert -> SmartArt / Chart',
    lineByLineEn: ['Applies unified branding and visual diagramming workflow.'],
    practicalDemoEn: { scenarioTitleEn: 'Master Branding Update', stepsEn: ['Inspect consistent header/footer and visual hierarchy rules.'] },
    commonMistakesEn: ['Manually resizing logos slightly differently on every slide so they jump around as you click Next.'],
    troubleshootingEn: [{ symptomEn: 'Edited Slide Master, yet one slide refused to update', causeEn: 'Text formatting on that specific slide was manually overridden.', fixEn: 'Select that slide and click **Home -> Reset**.' }],
    exercisesEn: ['Explain when to edit Slide Master instead of editing individual slides.'],
    quizEn: [{ questionEn: 'Where do you place a logo so it appears identically on every slide without shifting?', optionsEn: ['Notes Page', 'Slide Master (View -> Slide Master)', 'Print Preview'], explanationEn: 'Slide Master controls global layout, fonts, and recurring brand elements.' }],
    assessmentEn: { titleEn: 'Visual Upgrade Check', promptEn: 'Convert a 4-step workflow bullet list into a visual SmartArt recommendation.', passingCriteriaEn: ['Picks Process SmartArt flow cleanly'] }
  },
  'microsoft-powerpoint/animations-transitions-and-media': {
    titleEn: 'PowerPoint Transitions, Subtle Animations & Morph Effect',
    introEn:
      'Motion should guide the audience’s eyes—not make them dizzy! Use subtle **Fade** or **Morph** transitions and simple **Appear** animations to reveal one point at a time while you speak.',
    objectivesEn: ['Reveal bullet points gradually with `Appear` / `Fade` animations.', 'Create smooth cinematic slide-to-slide motion using `Morph`.'],
    prerequisitesEn: ['PowerPoint Slide Master'],
    explanationSectionsEn: [{ headingEn: 'Less Is More With Motion', bodyEn: 'Reserve wild bounce/spin effects for rare fun moments. Professional decks rely on crisp `Fade` or `Morph` transitions so attention stays on your message.' }],
    syntaxNotesEn: 'Transitions -> Morph / Fade | Animations -> Appear -> Animation Pane',
    lineByLineEn: ['Demonstrates purposeful motion pacing across sequential slides.'],
    practicalDemoEn: { scenarioTitleEn: 'Building a Morph Highlight', stepsEn: ['Trace moving/scaling an element smoothly across two slides with Morph.'] },
    commonMistakesEn: ['Making every single word bounce, spin, and fly in slowly from opposite corners.'],
    troubleshootingEn: [{ symptomEn: 'Embedded video fails to play on the presentation laptop', causeEn: 'Video was linked externally instead of saved/embedded or compressed properly.', fixEn: 'Use File -> Info -> Compress Media / embed MP4 directly into the `.pptx`.' }],
    exercisesEn: ['Compare `Appear` vs `Bounce` animations for a formal quarterly business report.'],
    quizEn: [{ questionEn: 'Which PowerPoint transition smoothly animates matching objects from one position/size to the next between two slides?', optionsEn: ['Morph', 'Curtains', 'Origami'], explanationEn: '`Morph` interpolates matching objects smoothly across consecutive slides.' }],
    assessmentEn: { titleEn: 'Motion Restraint Audit', promptEn: 'How does revealing bullets "On Click" help speakers stay aligned with listeners?', passingCriteriaEn: ['Prevents audience from reading ahead'] }
  },
  'microsoft-powerpoint/presenter-view-and-delivery': {
    titleEn: 'Presenter View, Speaker Notes & Confident Live Delivery',
    introEn:
      '**Presenter View** gives you a secret dashboard on your laptop—showing your timer, private Speaker Notes, and upcoming next slide—while the audience sees *only* your clean full-screen slides on the projector!',
    objectivesEn: ['Use Presenter View (`Alt + F5` preview) with private Speaker Notes.', 'Export crisp backup PDFs so missing fonts never ruin a big pitch.'],
    prerequisitesEn: ['PowerPoint Transitions'],
    explanationSectionsEn: [{ headingEn: 'Always Carry a PDF Backup', bodyEn: 'Save your `.pptx` *and* export a `.pdf` copy onto a flash drive/cloud before big talks—PDFs guarantee fonts and layouts look identical on any stranger’s computer.' }],
    syntaxNotesEn: '`F5` (Start Show) | `B` (Black Screen Pause) | `Ctrl + P` (Laser/Pen)',
    lineByLineEn: ['Reviews live presentation shortcuts and backup workflow.'],
    practicalDemoEn: { scenarioTitleEn: 'Presenter Keyboard Shortcuts', stepsEn: ['Practice pressing `B` to pause slides during Q&A discussion.'] },
    commonMistakesEn: ['Reading private Speaker Notes directly onto the public slides instead of keeping notes under the slide.'],
    troubleshootingEn: [{ symptomEn: 'Custom font turned messy on the conference computer', causeEn: 'That computer lacks your font and fonts weren’t embedded or exported to PDF.', fixEn: 'Enable Embed Fonts in Save Options or bring a backup PDF.' }],
    exercisesEn: ['What key blacks out the projector screen so listeners look at you during discussion?'],
    quizEn: [{ questionEn: 'While presenting full-screen in PowerPoint, what does pressing `B` do?', optionsEn: ['Closes PowerPoint', 'Temporarily turns the audience screen black so focus returns to you', 'Makes text bold'], explanationEn: '`B` toggles a black pause screen cleanly; press `B` again to resume.' }],
    assessmentEn: { titleEn: 'Pitch Readiness Check', promptEn: 'List 3 pre-flight checks 15 minutes before presenting to clients.', passingCriteriaEn: ['Display test, PDF backup, Presenter Notes check'] }
  },
  'os-usage/desktop-and-settings': {
    titleEn: 'Operating System Basics: Desktop, Taskbar & System Settings',
    introEn:
      'Your **Desktop**, **Taskbar/Dock**, and **Settings** form the home base of your computer—letting you pin daily apps, adjust Wi-Fi and screen brightness, and customize notifications.',
    objectivesEn: ['Navigate Taskbar, Start Menu, Action Center, and Settings smoothly.', 'Pin daily apps cleanly without cluttering the desktop.'],
    prerequisitesEn: ['Computer Basics'],
    explanationSectionsEn: [{ headingEn: 'Organize Your Workspace Calmly', bodyEn: 'Pin the 4–5 apps you open daily onto the Taskbar so you launch them in one click—keeping your Desktop wallpaper clean and peaceful.' }],
    syntaxNotesEn: '`Win + I` (Windows Settings) | `Win + D` (Show Desktop)',
    lineByLineEn: ['Reviews clean OS workspace navigation and quick settings access.'],
    practicalDemoEn: { scenarioTitleEn: 'Settings Quick Tour', stepsEn: ['Trace opening Wi-Fi, Display, and Power Settings cleanly.'] },
    commonMistakesEn: ['Dumping 100 unsorted documents directly onto the Desktop screen.'],
    troubleshootingEn: [{ symptomEn: 'Taskbar disappears off the bottom of screen', causeEn: 'Auto-hide taskbar setting was switched on accidentally.', fixEn: 'Open Taskbar Settings and disable Auto-hide.' }],
    exercisesEn: ['List 3 quick shortcuts for Desktop, Settings, and Lock Screen.'],
    quizEn: [{ questionEn: 'Which shortcut immediately locks your computer screen when stepping away from your desk?', optionsEn: ['Win + L', 'Ctrl + A', 'Alt + Tab'], explanationEn: '`Win + L` locks your session instantly to protect privacy.' }],
    assessmentEn: { titleEn: 'Workspace Hygiene Check', promptEn: 'Why should important files live in organized `Documents` folders rather than scattered on the Desktop?', passingCriteriaEn: ['Clear organization and safer backup routines'] }
  },
  'os-usage/accounts-and-recovery': {
    titleEn: 'User Accounts, Permissions & System Recovery Safety',
    introEn:
      'Separate **Standard** and **Administrator** accounts protect your PC: use a Standard account for everyday browsing so sneaky malware cannot quietly install system-wide changes, while keeping recovery points ready.',
    objectivesEn: ['Compare Administrator vs Standard User accounts.', 'Know how Restore Points and Safe Mode rescue a troubled system.'],
    prerequisitesEn: ['OS Desktop Basics'],
    explanationSectionsEn: [{ headingEn: 'Principle of Least Privilege', bodyEn: 'Giving guest users separate accounts protects your private documents, browser passwords, and system settings automatically.' }],
    syntaxNotesEn: 'Settings -> Accounts | Recovery -> Reset / System Restore',
    lineByLineEn: ['Covers account isolation and clean OS recovery options.'],
    practicalDemoEn: { scenarioTitleEn: 'Account Separation Audit', stepsEn: ['Compare permissions between Admin and Standard users.'] },
    commonMistakesEn: ['Sharing one single Administrator password with everyone in an office.'],
    troubleshootingEn: [{ symptomEn: 'Computer fails to boot cleanly after a bad driver update', causeEn: 'Corrupted driver conflicts during normal startup.', fixEn: 'Boot into **Safe Mode** or roll back to the previous System Restore point.' }],
    exercisesEn: ['Explain why a shared office PC should have a separate account for each staff member.'],
    quizEn: [{ questionEn: 'Which Windows/OS startup mode loads only minimal essential drivers to help fix broken updates?', optionsEn: ['Airplane Mode', 'Safe Mode', 'Dark Mode'], explanationEn: 'Safe Mode runs minimal drivers so you can uninstall faulty software safely.' }],
    assessmentEn: { titleEn: 'Account & Recovery Check', promptEn: 'Describe how to recover safely if a newly installed driver causes crashes.', passingCriteriaEn: ['Covers Safe Mode + driver rollback / Restore Point'] }
  },
  'os-usage/task-manager-and-processes': {
    titleEn: 'Task Manager, Startup Apps & Stopping Frozen Programs',
    introEn:
      'When an app freezes completely, don’t yank out the battery! Open **Task Manager** (`Ctrl + Shift + Esc`) to inspect CPU/RAM usage, close only the stuck app cleanly, and disable slow Startup programs.',
    objectivesEn: ['Launch Task Manager (`Ctrl + Shift + Esc`) to stop frozen apps safely.', 'Speed up computer boot time by disabling unnecessary Startup apps.'],
    prerequisitesEn: ['OS Basics'],
    explanationSectionsEn: [{ headingEn: 'See What Is Slowing Your PC Down', bodyEn: 'Click the **Memory** or **CPU** column header in Task Manager to sort immediately to whichever app is hogging resources.' }],
    syntaxNotesEn: '`Ctrl + Shift + Esc` -> Processes / Performance / Startup Apps',
    lineByLineEn: ['Demonstrates diagnosing stuck processes and startup bloat.'],
    practicalDemoEn: { scenarioTitleEn: 'Diagnosing High RAM Usage', stepsEn: ['Trace identifying resource-heavy processes and disabling startup clutter.'] },
    commonMistakesEn: ['Ending unknown core Windows/OS system processes instead of the frozen app (`chrome.exe`, `WINWORD.EXE`).'],
    troubleshootingEn: [{ symptomEn: 'Laptop takes 4 minutes to boot up every morning', causeEn: 'Ten heavy apps (chat, updaters, games) auto-launch at startup.', fixEn: 'Open Task Manager -> Startup tab and disable unneeded apps.' }],
    exercisesEn: ['Give the exact keyboard shortcut that opens Task Manager directly on Windows.'],
    quizEn: [{ questionEn: 'Which Task Manager tab controls which programs automatically launch when you turn on your PC?', optionsEn: ['Performance', 'Startup Apps', 'Users'], explanationEn: 'Disabling unneeded Startup items cuts boot time dramatically.' }],
    assessmentEn: { titleEn: 'Process Triage Check', promptEn: 'What safe steps take place before holding down the physical power button on a frozen PC?', passingCriteriaEn: ['`Ctrl+Shift+Esc` -> End frozen app task cleanly'] }
  },
  'os-usage/installing-and-updating-software': {
    titleEn: 'Installing Software, Drivers & OS Updates Safely',
    introEn:
      'Downloading apps from random “free crack” popups is the #1 way laptops catch malware. Always install from official publishers or trusted App Stores, and keep OS security updates current.',
    objectivesEn: ['Verify trusted software sources and avoid fake "Download Now" ad buttons.', 'Understand why security updates patch critical vulnerabilities.'],
    prerequisitesEn: ['OS Basics'],
    explanationSectionsEn: [{ headingEn: 'Read Installer Checkboxes Carefully!', bodyEn: 'When running installers, slow down and read each screen—uncheck sneaky bundled toolbars or unwanted browser extensions before clicking Next.' }],
    syntaxNotesEn: 'Official Site / App Store -> Verify Checksum/Publisher -> Custom Install',
    lineByLineEn: ['Verifies clean software installation hygiene and update cadence.'],
    practicalDemoEn: { scenarioTitleEn: 'Safe Installer Checklist', stepsEn: ['Verify domain URL and publisher signature before installing.'] },
    commonMistakesEn: ['Clicking flashy fake green "DOWNLOAD" banner ads on search sites instead of the real developer link.'],
    troubleshootingEn: [{ symptomEn: 'Unwanted spam browser homepage appeared after installing a PDF tool', causeEn: 'Bundled adware checkbox was left ticked during Express install.', fixEn: 'Uninstall the bundled app in Settings -> Apps and reset browser homepage.' }],
    exercisesEn: ['List 2 ways to confirm a software download link is genuine before running it.'],
    quizEn: [{ questionEn: 'Why should you apply Operating System security updates regularly?', optionsEn: ['To delete personal photos', 'To patch security holes that hackers exploit', 'To drain battery faster'], explanationEn: 'Security updates seal known vulnerabilities before attackers can use them.' }],
    assessmentEn: { titleEn: 'Software Hygiene Check', promptEn: 'Describe how to safely install a program and remove an unwanted one cleanly.', passingCriteriaEn: ['Official source + Settings uninstall'] }
  },
  'internet-email/browsers-and-smart-search': {
    titleEn: 'Web Browsers, URLs & Smart Search Techniques',
    introEn:
      'A **Web Browser** (Chrome, Edge, Firefox) is your window to the internet. Understanding URLs, tabs, bookmarks, and search operators like `"exact phrase"` or `site:gov.mw` finds reliable answers in seconds.',
    objectivesEn: ['Read a web address (URL), open/pin tabs, and bookmark trusted sites.', 'Use quotes `"..."`, minus `-word`, and `site:` to search accurately.'],
    prerequisitesEn: ['Computer Basics'],
    explanationSectionsEn: [{ headingEn: 'Search Like a Researcher', bodyEn: 'Putting `"exact words"` in quotation marks forces Google to match that exact phrase; adding `filetype:pdf` finds downloadable reports and manuals right away.' }],
    syntaxNotesEn: '`"exact phrase"` | `site:gov.mw` | `filetype:pdf` | `Ctrl + T` (New Tab)',
    lineByLineEn: ['Demonstrates smart search operators and safe URL inspection.'],
    practicalDemoEn: { scenarioTitleEn: 'Narrowing Down a Search Query', stepsEn: ['Combine exact quotes and `site:` filters to cut noisy results.'] },
    commonMistakesEn: ['Typing full 15-word questions instead of crisp keywords + quotes.'],
    troubleshootingEn: [{ symptomEn: 'A web page shows broken layout or outdated cached prices', causeEn: 'Stale browser cache or lost Wi-Fi connection.', fixEn: 'Hard-refresh (`Ctrl + Shift + R`) or check Wi-Fi.' }],
    exercisesEn: ['Write a search query finding official Python PDF guides using `filetype:pdf`.'],
    quizEn: [{ questionEn: 'What does putting words inside quotation marks (`"Lilongwe water"`) do in a search engine?', optionsEn: ['Deletes the results', 'Matches only pages containing that exact phrase in order', 'Translates to French'], explanationEn: 'Quotes narrow results to exact phrase matches.' }],
    assessmentEn: { titleEn: 'Smart Search Check', promptEn: 'Explain what `https://`, the domain name, and `/learn` each mean in a URL.', passingCriteriaEn: ['Protocol + Domain Host + Page Path'] }
  },
  'internet-email/information-literacy': {
    titleEn: 'Fact-Checking Online Information & Responsible AI Use',
    introEn:
      'Not everything posted on social media or generated by AI chatbots is true! **Information Literacy** teaches you to check *who* wrote a claim, inspect the real source date, and verify facts before forwarding.',
    objectivesEn: ['Evaluate online claims using Author, Evidence, Date, and Domain checks.', 'Fact-check AI chatbot summaries against primary trusted sources.'],
    prerequisitesEn: ['Browsers & Smart Search'],
    explanationSectionsEn: [{ headingEn: 'Pause Before You Share', bodyEn: 'Scammers and clickbait sites invent urgent fake news to grab clicks. Cross-check big claims across at least two reputable sources (official ministries, universities, or established newsrooms).' }],
    syntaxNotesEn: 'SIFT Method: Stop -> Investigate source -> Find better coverage -> Trace original claim',
    lineByLineEn: ['Applies structured fact-checking heuristics before trusting online claims.'],
    practicalDemoEn: { scenarioTitleEn: 'Spotting Lookalike Domains & Fake Claims', stepsEn: ['Verify domain spelling carefully (e.g. `gov.mw` vs suspicious `free-grant-now.xyz`).'] },
    commonMistakesEn: ['Trusting forwarded WhatsApp screenshots or AI answers blindly for medical, legal, or financial decisions.'],
    troubleshootingEn: [{ symptomEn: 'An AI assistant invented a fake website link or law quote', causeEn: 'Language models predict plausible text and can “hallucinate” citations.', fixEn: 'Always open and verify primary official links yourself.' }],
    exercisesEn: ['List 3 warning signs of an unreliable rumor or scam post.'],
    quizEn: [{ questionEn: 'Why must you verify AI chatbot answers before using them in serious work?', optionsEn: ['AI can confidently invent inaccurate facts or fake citations', 'AI only works at night', 'Browsers block PDFs'], explanationEn: 'Human verification against trusted sources ensures accuracy.' }],
    assessmentEn: { titleEn: 'Fact-Check Audit', promptEn: 'Explain the SIFT fact-checking steps on an unbelievable viral claim.', passingCriteriaEn: ['Covers Stop, Investigate, Find coverage, Trace'] }
  },
  'internet-email/professional-email-etiquette': {
    titleEn: 'Professional Email Etiquette: Subject Lines, To / CC / BCC & Attachments',
    introEn:
      'A clear, respectful email opens doors to jobs and scholarships. Write a specific **Subject Line**, understand **To vs CC vs BCC**, and never send blank emails with unexplained attachments.',
    objectivesEn: ['Write polite, concise workplace emails with clear Subject lines.', 'Protect privacy across large email lists using `BCC` properly.'],
    prerequisitesEn: ['Browsers & Typing'],
    explanationSectionsEn: [{ headingEn: 'To vs CC vs BCC in 10 Seconds', bodyEn: '**To**: People who need to reply or act. **CC**: People kept in the loop visibly. **BCC**: Hidden recipients—always use BCC when emailing 30 clients or applicants so strangers don’t see each other’s private emails!' }],
    syntaxNotesEn: 'Clear Subject -> Polite Greeting -> Brief Purpose -> Action Needed -> Sign-off',
    lineByLineEn: ['Reviews email header fields and attachment safety hygiene.'],
    practicalDemoEn: { scenarioTitleEn: 'Writing a Job Application Email', stepsEn: ['Inspect a crisp professional template with clear subject and attachment mention.'] },
    commonMistakesEn: ['Writing an entire email message *inside* the Subject line or hitting **Reply All** unnecessarily to 100 people!'],
    troubleshootingEn: [{ symptomEn: 'Clicked Send and realized the PDF attachment was forgotten', causeEn: 'Attached nothing before clicking Send.', fixEn: 'Always attach files *first* before typing the recipient address!' }],
    exercisesEn: ['Write a crisp Subject line for submitting your CV for a Junior Developer role.'],
    quizEn: [{ questionEn: 'When emailing 50 newsletter subscribers who don’t know each other, which field hides their private email addresses?', optionsEn: ['To', 'CC', 'BCC'], explanationEn: '`BCC` (Blind Carbon Copy) protects recipients’ email privacy.' }],
    assessmentEn: { titleEn: 'Email Review', promptEn: 'Explain the difference between `Reply` and `Reply All` and when each is appropriate.', passingCriteriaEn: ['Avoids spamming large groups with private replies'] }
  },
  'internet-email/cloud-collaboration-and-forms': {
    titleEn: 'Cloud Collaboration: Google Drive, OneDrive, Forms & Video Calls',
    introEn:
      'Instead of emailing `Report_v1`, `Report_v2`, `Report_v3` back and forth, **Cloud Drive** lets teams edit one shared live document together—with full permission controls (`Viewer`, `Commenter`, `Editor`).',
    objectivesEn: ['Share cloud links safely with `Viewer` vs `Editor` access.', 'Run clean online meetings (mute mic when listening) and collect surveys via Forms.'],
    prerequisitesEn: ['Email Basics'],
    explanationSectionsEn: [{ headingEn: 'Pick Viewer Unless People Need to Edit', bodyEn: 'Grant **Viewer** access when sending finished reports so nobody accidentally deletes a paragraph, and grant **Editor** strictly to trusted teammates.' }],
    syntaxNotesEn: 'Viewer (Read-Only) | Commenter (Suggest) | Editor (Modify) | Mute Mic When Idle',
    lineByLineEn: ['Compares cloud sharing roles and online meeting etiquette.'],
    practicalDemoEn: { scenarioTitleEn: 'Cloud Permission Check', stepsEn: ['Pick appropriate link permissions for a client vs co-author.'] },
    commonMistakesEn: ['Setting a private payroll spreadsheet to “Anyone with the link can Edit”.'],
    troubleshootingEn: [{ symptomEn: 'Teammate sees "You need access" when clicking your Drive link', causeEn: 'File sharing is still set to Restricted.', fixEn: 'Add their specific email or adjust link permission cleanly.' }],
    exercisesEn: ['Compare `Viewer`, `Commenter`, and `Editor` permissions on a shared document.'],
    quizEn: [{ questionEn: 'Which Google Drive / OneDrive share role allows a client to read and leave notes without altering your actual text?', optionsEn: ['Editor', 'Commenter', 'Owner'], explanationEn: '`Commenter` lets reviewers add feedback notes while keeping your text intact.' }],
    assessmentEn: { titleEn: 'Cloud Team Check', promptEn: 'Give 3 etiquette habits for smooth online Zoom/Google Meet calls.', passingCriteriaEn: ['Mute when not speaking, test audio early, clear lighting'] }
  },
  'file-management/folders-and-file-explorer': {
    titleEn: 'Folders, File Paths & Clean Naming Habits',
    introEn:
      'Good **File Management** means never wasting 20 minutes hunting for an invoice. Organize files into logical **Folders** (`Work/2026/Invoices/`) with clear, dated filenames instead of `document(4).pdf`.',
    objectivesEn: ['Create logical parent/child folder trees in File Explorer / Finder.', 'Name files cleanly (`2026-03_Lilongwe_Invoice.pdf`) so they sort chronologically.'],
    prerequisitesEn: ['OS Basics'],
    explanationSectionsEn: [{ headingEn: 'YYYY-MM-DD Sorts Automatically!', bodyEn: 'Starting filenames with `2026-12-04_` makes your computer automatically line up January through December in perfect order without extra work!' }],
    syntaxNotesEn: '`C:\\Users\\Name\\Documents\\Projects\\2026-04_Budget.xlsx` | Avoid `/ \\ : * ? "` in names',
    lineByLineEn: ['Demonstrates clean folder hierarchies and sortable filename templates.'],
    practicalDemoEn: { scenarioTitleEn: 'Designing a Student Folder Tree', stepsEn: ['Arrange Courses -> Subject -> Assignments neatly.'] },
    commonMistakesEn: ['Naming ten versions `Final`, `Final2`, `Final_Last` instead of clean dates or `v1`, `v2`.'],
    troubleshootingEn: [{ symptomEn: 'File seems completely vanished after saving', causeEn: 'Saved inside `Downloads` or `Temp` instead of your `Documents` folder.', fixEn: 'Check `Downloads` / `Recent Files` and move it into your organized folder.' }],
    exercisesEn: ['Rename `notes_new_final2.docx` using a clean `YYYY-MM-DD_Topic.docx` convention.'],
    quizEn: [{ questionEn: 'Why is starting file names with `YYYY-MM-DD` (like `2026-12-04_Report.pdf`) so helpful?', optionsEn: ['It compresses file size', 'Files sort automatically in chronological calendar order', 'It encrypts PDFs'], explanationEn: 'ISO dates (`YYYY-MM-DD`) make alphabetical and chronological order identical.' }],
    assessmentEn: { titleEn: 'Folder Tree Design', promptEn: 'Design a clean 3-level folder structure for a university student or small business.', passingCriteriaEn: ['Logical top-to-bottom hierarchy'] }
  },
  'file-management/file-extensions-and-types': {
    titleEn: 'Understanding File Extensions (.docx, .pdf, .xlsx, .jpg, .mp4)',
    introEn:
      'Every file carries a short suffix after the dot—like `.pdf`, `.docx`, or `.jpg`—called a **File Extension**. That tiny tag tells your computer *which* app should open it.',
    objectivesEn: ['Recognize common document, spreadsheet, image, audio, and video extensions.', 'Know why turning on "File name extensions" in File Explorer boosts security.'],
    prerequisitesEn: ['Folders & File Explorer'],
    explanationSectionsEn: [{ headingEn: 'Spot Fake Disguised Files Immediately!', bodyEn: 'Hackers sometimes name viruses `Invoice.pdf.exe`. If file extensions are hidden, Windows only shows `Invoice.pdf`! Turning on **Show File Extensions** exposes the sneaky `.exe` immediately.' }],
    syntaxNotesEn: '`.docx` Word | `.xlsx` Excel | `.pdf` Fixed Document | `.jpg/.png` Image | `.exe` Program',
    lineByLineEn: ['Maps common extensions to file categories and safety checks.'],
    practicalDemoEn: { scenarioTitleEn: 'Extension Safety Check', stepsEn: ['Inspect safe document extensions vs executable `.exe`/`.bat` files.'] },
    commonMistakesEn: ['Renaming `.docx` manually to `.pdf` expecting it to convert—use **Save As -> PDF** instead!'],
    troubleshootingEn: [{ symptomEn: 'Double-clicking a file shows "How do you want to open this file?"', causeEn: 'Missing the app for that format, or extension was accidentally erased when renaming.', fixEn: 'Restore the proper `.pdf`/`.docx` extension or install the needed reader.' }],
    exercisesEn: ['Match `.xlsx`, `.pptx`, `.png`, and `.pdf` to what each stores.'],
    quizEn: [{ questionEn: 'If you want to send a Word CV so its layout NEVER shifts on someone else’s phone, which format should you export?', optionsEn: ['.txt', '.pdf', '.xlsx'], explanationEn: '`.pdf` locks fonts, margins, and layout identically on every device.' }],
    assessmentEn: { titleEn: 'Extension Safety Check', promptEn: 'Why is `Invoice.pdf.exe` dangerous even though it has a PDF icon?', passingCriteriaEn: ['Recognizes `.exe` is an executable program disguised as a document'] }
  },
  'file-management/zip-compression-and-usb': {
    titleEn: 'ZIP Compression, Recycle Bin & Safely Ejecting USB Drives',
    introEn:
      '**ZIP compression** packs 20 separate files into one smaller bundle easy to email, while **Safely Ejecting USB drives** makes sure your PC finishes saving before you pull the flash drive out!',
    objectivesEn: ['Compress folders into `.zip` archives and extract received ZIP files cleanly.', 'Use Safely Remove Hardware before unplugging USB drives.'],
    prerequisitesEn: ['File Extensions'],
    explanationSectionsEn: [{ headingEn: 'Extract Before Editing Inside a ZIP!', bodyEn: 'Never open and edit a file *inside* a compressed ZIP preview—always click **Extract All** first so changes actually save to a normal folder.' }],
    syntaxNotesEn: 'Right-click -> Compress to ZIP | Extract All | System Tray -> Eject USB',
    lineByLineEn: ['Walks through safe archiving and flash-drive removal habits.'],
    practicalDemoEn: { scenarioTitleEn: 'Packing & Extracting Workflow', stepsEn: ['Review Zip -> Email -> Extract All -> Eject safely.'] },
    commonMistakesEn: ['Yanking a USB drive out mid-transfer, corrupting files, or emptying Recycle Bin without checking first.'],
    troubleshootingEn: [{ symptomEn: 'Files worked inside ZIP, then edits vanished after closing', causeEn: 'Edited inside a temporary read-only ZIP view without extracting first.', fixEn: 'Always click **Extract All** before opening files from a `.zip`.' }],
    exercisesEn: ['Explain why emptying Recycle Bin frees hard drive space while deleting normally moves files there first.'],
    quizEn: [{ questionEn: 'What should you do right after downloading a `.zip` folder before editing files inside it?', optionsEn: ['Rename it to `.mp4`', 'Extract All to a normal folder', 'Pull out the USB'], explanationEn: 'Extracting unpacks real editable files into a regular folder.' }],
    assessmentEn: { titleEn: 'USB & Archive Check', promptEn: 'Explain why "Safely Eject USB" exists instead of pulling flash drives immediately.', passingCriteriaEn: ['Flushes buffered writes to prevent corruption'] }
  },
  'file-management/backup-and-search': {
    titleEn: 'Fast File Search, Disk Cleanup & Reliable Backup Strategy',
    introEn:
      'Every storage drive fails eventually—smart users assume their laptop *could* break tomorrow and follow the **3-2-1 Backup Rule** while keeping disks healthy with regular cleanup.',
    objectivesEn: ['Search files quickly by partial name, date, or type.', 'Follow the 3-2-1 Backup Strategy (local + external/cloud).'],
    prerequisitesEn: ['ZIP & USB Basics'],
    explanationSectionsEn: [{ headingEn: 'Never Keep Only 1 Copy of Irreplaceable Work', bodyEn: 'Keep **3** copies across **2** different places (laptop + external drive) with **1** copy stored offsite/in the cloud—so theft, spills, or ransomware can never wipe you out.' }],
    syntaxNotesEn: '`*.pdf` wildcard search | Storage Sense / Disk Cleanup | 3-2-1 Backup Rule',
    lineByLineEn: ['Demonstrates search wildcards and backup verification checks.'],
    practicalDemoEn: { scenarioTitleEn: 'Storage Health Check', stepsEn: ['Clean temporary Downloads/Trash before running a fresh backup.'] },
    commonMistakesEn: ['Keeping your *only* copy of a thesis or company accounts on one cheap flash drive.'],
    troubleshootingEn: [{ symptomEn: 'Disk almost full warning slows PC down', causeEn: 'Massive `Downloads` installers, old videos, and full Recycle Bin.', fixEn: 'Review large files in `Downloads`, empty Recycle Bin, and move archives to external storage.' }],
    exercisesEn: ['Write a search filter that finds all Excel spreadsheets inside a folder (`*.xlsx`).'],
    quizEn: [{ questionEn: 'In the 3-2-1 backup rule, what does the "1" stand for?', optionsEn: ['1 password total', 'At least 1 copy stored offsite or in cloud storage away from your building', '1 day per year'], explanationEn: 'An offsite/cloud copy protects data even against fire or theft.' }],
    assessmentEn: { titleEn: 'Personal Backup Plan', promptEn: 'Design a simple weekly backup checklist for your personal or business files.', passingCriteriaEn: ['Covers local organization + external/cloud copy'] }
  },
  'digital-safety/passwords-and-2fa': {
    titleEn: 'Strong Passphrases, Password Managers & Two-Factor Authentication (2FA)',
    introEn:
      'Simple passwords like `123456` or your birthday get guessed in milliseconds. Long memorable **Passphrases** (`Mango-Lilongwe-River-47!`) plus **Two-Factor Authentication (2FA)** lock hackers out even if they steal your password.',
    objectivesEn: [
      'Create strong unique passphrases instead of reusing one short password.',
      'Understand why Two-Factor Authentication (2FA) blocks 99% of account takeovers.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [
      {
        headingEn: 'Length Beats Confusing Symbols',
        bodyEn:
          'Four unrelated everyday words (`Banana!River72Chair`) are way easier for *you* to remember—and vastly harder for hacker computers to crack—than `P@ss1!`.'
      }
    ],
    syntaxNotesEn: 'Unique Passphrase per Account + Password Manager + App-based 2FA',
    lineByLineEn: ['Evaluates password length, uniqueness, and 2FA resilience.'],
    practicalDemoEn: { scenarioTitleEn: 'Comparing Weak vs Strong Passphrases', stepsEn: ['Inspect entropy differences between short reused words and unique passphrases.'] },
    commonMistakesEn: ['Using the exact same password for Gmail, Facebook, and mobile banking.'],
    troubleshootingEn: [{ symptomEn: 'Can’t log in after changing phones because 2FA app was wiped', causeEn: 'Didn’t save backup recovery codes when enabling 2FA.', fixEn: 'Store 2FA backup recovery codes safely offline or sync via encrypted manager.' }],
    exercisesEn: ['Turn a weak password like `malawi2026` into a strong 4-word passphrase pattern.'],
    quizEn: [{ questionEn: 'How does Two-Factor Authentication (2FA) protect your account?', optionsEn: ['It makes your screen brighter', 'It requires both something you know (password) AND a second verification code from your phone', 'It deletes old emails'], explanationEn: '2FA stops attackers even if your password is leaked.' }],
    assessmentEn: { titleEn: 'Account Lockdown Check', promptEn: 'Explain why password reuse is the biggest cause of hacked accounts.', passingCriteriaEn: ['Data breach on one weak site exposes every other account sharing that password'] }
  },
  'digital-safety/phishing-and-scam-detection': {
    titleEn: 'Spotting Phishing Emails, Mobile Money Scams & Social Engineering',
    introEn:
      'Hackers rarely break through firewalls when they can simply **trick a person** into handing over a PIN or clicking a fake link. Spotting fake urgency and lookalike sender addresses keeps your money and accounts safe.',
    objectivesEn: [
      'Recognize phishing red flags: artificial panic (“Urgent 24h suspension!”), fake links, and OTP requests.',
      'Protect Airtel Money / Mpamba PINs and 2FA codes strictly.'
    ],
    prerequisitesEn: ['Passwords & 2FA'],
    explanationSectionsEn: [
      {
        headingEn: 'Golden Rule: Real Banks Never Ask for Your PIN or OTP!',
        bodyEn:
          'Hover over links before clicking (`malawi-bank-verify.xyz` is NOT your bank!), never share one-time SMS codes over phone calls, and hang up and dial official support numbers directly if unsure.'
      }
    ],
    syntaxNotesEn: 'Check Sender Email -> Hover Link Domain -> Never Share PIN / OTP Codes',
    lineByLineEn: ['Checks link domains and social-engineering urgency traps.'],
    practicalDemoEn: { scenarioTitleEn: 'Inspecting Suspicious Links', stepsEn: ['Spot fake sub-domains vs genuine official domains.'] },
    commonMistakesEn: ['Panicking at a fake SMS claiming “Someone sent you MWK 500,000 by mistake, send back MWK 100,000” without checking real balance!'],
    troubleshootingEn: [{ symptomEn: 'Accidentally clicked a phishing link and typed your password', causeEn: 'Entered credentials into a spoofed login page.', fixEn: 'Immediately change that password everywhere, turn on 2FA, and alert IT/bank.' }],
    exercisesEn: ['List 3 signs inside an email showing it is a phishing trap.'],
    quizEn: [{ questionEn: 'Someone calls claiming to be mobile money support and asks for the 6-digit SMS code just sent to your phone. What should you do?', optionsEn: ['Read it quickly', 'Refuse immediately and hang up—support never needs your secret PIN or OTP', 'Post it on social media'], explanationEn: 'Legitimate support staff never ask for your PIN or one-time verification code.' }],
    assessmentEn: { titleEn: 'Scam Defense Audit', promptEn: 'Describe how to verify an unexpected "Account Suspended" email safely.', passingCriteriaEn: ['Open official app/bookmark directly rather than clicking email links'] }
  },
  'digital-safety/device-security-and-antivirus': {
    titleEn: 'Device Security: Antivirus, USB Hygiene & Screen Locks',
    introEn:
      'Your laptop and phone carry your whole digital life. Keeping **built-in Antivirus** active, scanning strange USB flash drives, and encrypting/locking screens keeps malware and snoops away.',
    objectivesEn: [
      'Enable automatic screen lock, OS firewall, and real-time malware protection.',
      'Avoid malware spread via shared USB flash drives and pirated software.'
    ],
    prerequisitesEn: ['Phishing Detection'],
    explanationSectionsEn: [{ headingEn: 'Why "Free Cracked Software" Isn’t Free', bodyEn: 'Cracked installers frequently bundle silent ransomware or password-stealers inside. Stick to built-in Windows Defender / OS protections and legitimate open-source tools.' }],
    syntaxNotesEn: 'Auto-Lock + Built-in Antivirus + Firewall ON + Scan Unknown USBs',
    lineByLineEn: ['Reviews essential endpoint protection checks.'],
    practicalDemoEn: { scenarioTitleEn: '5-Point Laptop Security Check', stepsEn: ['Verify Lock, Updates, Antivirus, Firewall, and Backup status.'] },
    commonMistakesEn: ['Disabling Windows Defender or installing three competing slow antivirus programs at once.'],
    troubleshootingEn: [{ symptomEn: 'Every folder on a USB drive turned into strange `.lnk` shortcuts', causeEn: 'USB shortcut worm malware on a public print-shop computer.', fixEn: 'Do not double-click shortcuts; run a full antivirus scan immediately.' }],
    exercisesEn: ['Explain why keeping OS Defender enabled is better than running random cracked apps.'],
    quizEn: [{ questionEn: 'What happens when ransomware infects an unbacked-up computer?', optionsEn: ['It locks/encrypts your personal files and demands money', 'It speeds up Wi-Fi', 'It cleans temporary files'], explanationEn: 'Ransomware locks access to files—which is why backups + antivirus matter.' }],
    assessmentEn: { titleEn: 'Device Lock Check', promptEn: 'List 4 everyday practices keeping a student or office laptop malware-free.', passingCriteriaEn: ['Auto-updates, official apps, USB scans, screen lock'] }
  },
  'digital-safety/public-wifi-and-privacy': {
    titleEn: 'Public Wi-Fi Safety, Privacy Settings & Your Digital Footprint',
    introEn:
      'Free café or airport Wi-Fi can let strangers on the same network peek at unencrypted traffic. Stick strictly to **HTTPS** sites, turn off file-sharing on public networks, and remember everything posted online leaves a lasting **Digital Footprint**.',
    objectivesEn: [
      'Protect logins on public Wi-Fi using HTTPS, “Public Network” mode, and avoiding sensitive banking if unsure.',
      'Manage social privacy settings thoughtfully before posting.'
    ],
    prerequisitesEn: ['Device Security'],
    explanationSectionsEn: [{ headingEn: 'Set Café Wi-Fi as "Public Network"', bodyEn: 'Selecting **Public Network** tells your OS to turn off local folder/printer sharing so strangers sitting nearby cannot browse shared files on your laptop.' }],
    syntaxNotesEn: 'Public Network Profile | HTTPS Padlock | Forget Unused Networks | Private Social Settings',
    lineByLineEn: ['Applies public Wi-Fi hardening and privacy hygiene checks.'],
    practicalDemoEn: { scenarioTitleEn: 'Public Wi-Fi Safety Checklist', stepsEn: ['Review connection settings before logging in at cafés or hotels.'] },
    commonMistakesEn: ['Leaving “Connect automatically to open Wi-Fi” switched on or marking café Wi-Fi as a trusted Home/Private network.'],
    troubleshootingEn: [{ symptomEn: 'Hotel Wi-Fi connects but web pages refuse to load', causeEn: 'Captive portal login page hasn’t popped up yet.', fixEn: 'Open a browser and visit a standard site or `neverssl.com` to trigger the hotel sign-in.' }],
    exercisesEn: ['Why should you avoid turning on "File and Printer Sharing" on café Wi-Fi?'],
    quizEn: [{ questionEn: 'When connecting to café or airport Wi-Fi, which network profile should you select?', optionsEn: ['Private / Home Network', 'Public Network', 'Admin Open'], explanationEn: '`Public Network` hides your device from neighbors and restricts open sharing.' }],
    assessmentEn: { titleEn: 'Privacy Audit', promptEn: 'Explain what a Digital Footprint is and why future employers might search it.', passingCriteriaEn: ['Covers lasting public posts and privacy controls'] }
  },
  'basic-troubleshooting/systematic-diagnosis': {
    titleEn: 'Systematic Troubleshooting: From Simple Checks to Root Fixes',
    introEn:
      'When tech stops working, don’t panic or randomly click 20 settings! Follow a calm **3-step diagnostic order**: **1) Physical check** (power/cables), **2) Software/Connection check**, **3) Clean Restart & Test**.',
    objectivesEn: [
      'Isolate problems systematically by changing ONE thing at a time.',
      'Check obvious physical connections before blaming software.'
    ],
    prerequisitesEn: ['None'],
    explanationSectionsEn: [{ headingEn: 'Check the Plug Before Reinstalling Windows!', bodyEn: 'Half of all “broken” monitors, speakers, and Wi-Fi connections are simply a loose power switch, muted volume button, or Airplane Mode left on!' }],
    syntaxNotesEn: '1. Physical (Power/Cables) -> 2. Settings/Network -> 3. Clean Restart -> 4. Reproduce & Search Exact Error',
    lineByLineEn: ['Walks step-by-step through calm IT diagnostic elimination.'],
    practicalDemoEn: { scenarioTitleEn: 'Tracing a Dead Monitor Step-by-Step', stepsEn: ['Check wall outlet -> cable -> input source -> laptop display output (`Win+P`).'] },
    commonMistakesEn: ['Changing 5 settings simultaneously so you never learn what actually fixed (or broke!) the issue.'],
    troubleshootingEn: [{ symptomEn: 'Error message flashes too fast to read', causeEn: 'Didn’t capture exact wording or screenshot.', fixEn: 'Take a quick phone photo or screenshot (`Win + Shift + S`) to read the exact error code.' }],
    exercisesEn: ['Put Power Check, Restart, and Reinstall OS in the right troubleshooting order.'],
    quizEn: [{ questionEn: 'What is the very first step when a computer desktop monitor stays completely black?', optionsEn: ['Reinstall the OS', 'Check power cable, outlet switch, and monitor cable firmly', 'Buy a new keyboard'], explanationEn: 'Always rule out simple physical power and cable issues first.' }],
    assessmentEn: { titleEn: 'Diagnostic Order Check', promptEn: 'Why should you write down or screenshot the exact error message before asking for IT help?', passingCriteriaEn: ['Exact error codes pinpoint root causes immediately'] }
  },
  'basic-troubleshooting/network-and-audio-fixes': {
    titleEn: 'Fixing Common Wi-Fi ("No Internet"), Sound & Bluetooth Issues',
    introEn:
      'Wi-Fi connected with “No Internet”, muted Zoom audio, and stubborn Bluetooth headphones are the three most common daily office hiccups—and all three follow simple 60-second fixes.',
    objectivesEn: [
      'Fix "Connected, No Internet" via Airplane toggle, forget/rejoin, or router check.',
      'Switch input/output speakers & mics cleanly when sound vanishes.'
    ],
    prerequisitesEn: ['Systematic Troubleshooting'],
    explanationSectionsEn: [{ headingEn: 'Check Which Speaker Is Selected!', bodyEn: 'Often sound works fine—your laptop simply sent audio to an unplugged Bluetooth headset or HDMI TV instead of Laptop Speakers! Clicking the volume icon -> Output Device fixes it instantly.' }],
    syntaxNotesEn: 'Wi-Fi Toggle / Forget Network -> Check Output Speaker -> Unpair/Re-pair Bluetooth',
    lineByLineEn: ['Reviews calm diagnostic checks for network and audio dropouts.'],
    practicalDemoEn: { scenarioTitleEn: '60-Second Wi-Fi & Audio Rescue', stepsEn: ['Check Airplane Mode -> Wi-Fi router -> Audio Output selector.'] },
    commonMistakesEn: ['Blaming the meeting host for broken audio while your own microphone is muted or set to the wrong headset.'],
    troubleshootingEn: [{ symptomEn: 'Wi-Fi works on your phone, yet laptop says "Connected, No Internet"', causeEn: 'Stale laptop DNS or IP lease.', fixEn: 'Turn laptop Wi-Fi off/on, or click Forget Network and enter the password fresh.' }],
    exercisesEn: ['Explain how to check if laptop sound is accidentally routing to a Bluetooth device.'],
    quizEn: [{ questionEn: 'You hear zero sound from laptop speakers even at 100% volume after watching TV via HDMI. What likely happened?', optionsEn: ['CPU burned out', 'Audio Output is still pointing to the HDMI TV or a Bluetooth headset', 'Keyboard broke'], explanationEn: 'Switching Output Device back to Built-in Speakers restores sound immediately.' }],
    assessmentEn: { titleEn: 'Network & Audio Check', promptEn: 'Write a 3-step checklist for fixing "No Internet" on a single laptop.', passingCriteriaEn: ['Covers Airplane toggle, other-device test, and router/DNS refresh'] }
  },
  'basic-troubleshooting/printers-storage-and-slow-pc': {
    titleEn: 'Fixing a Slow PC, Low Disk Space & Stuck Print Queues',
    introEn:
      'Most “old slow laptops” aren’t broken—their SSD is 99% full, 15 background apps launched at startup, or a stuck print job jammed every document behind it.',
    objectivesEn: [
      'Free at least 15–20% free disk space so the OS runs smoothly.',
      'Clear a jammed Print Queue cleanly without restarting the whole office.'
    ],
    prerequisitesEn: ['Systematic Troubleshooting'],
    explanationSectionsEn: [{ headingEn: 'Why Full Disks Make PCs Crawl', bodyEn: 'Your Operating System needs breathing room (at least 10–15% free space) for temporary memory files. Clearing old installers in `Downloads` and disabling heavy Startup apps often brings speed right back!' }],
    syntaxNotesEn: 'Free 15% Disk Space -> Disable Heavy Startup Apps -> Clear Stuck Print Queue',
    lineByLineEn: ['Identifies common causes of PC lag and printer stalls.'],
    practicalDemoEn: { scenarioTitleEn: 'Clearing a Stuck Print Job', stepsEn: ['Open Printer Queue -> Cancel stalled top document -> Check paper/tray.'] },
    commonMistakesEn: ['Sending a document to the printer 10 more times when it doesn’t print—creating a 10-copy pileup!'],
    troubleshootingEn: [{ symptomEn: 'Printer refuses to print anything new even after restarting printer', causeEn: 'One corrupted print job is blocking the Windows Print Queue.', fixEn: 'Open Printers & Scanners -> Open Print Queue -> Cancel All Documents.' }],
    exercisesEn: ['Give two harmless cleanups that immediately speed up a sluggish laptop.'],
    quizEn: [{ questionEn: 'If a printer doesn’t respond, why shouldn’t you click Print 8 more times?', optionsEn: ['It wastes ink/paper and jams the print queue even worse once cleared', 'It deletes your Word file', 'It turns off Wi-Fi'], explanationEn: 'Check the Print Queue and paper tray first instead of flooding it.' }],
    assessmentEn: { titleEn: 'Slow PC Rescue Plan', promptEn: 'List 3 reasons a laptop slows down and how to fix each safely.', passingCriteriaEn: ['Low disk space, startup bloat, too many open tabs/pending reboot'] }
  },
  'basic-troubleshooting/hardware-vs-software-escalation': {
    titleEn: 'Hardware vs Software Issues: When to Fix vs Call a Technician',
    introEn:
      'Knowing *when* to fix an issue yourself versus when to stop and call a certified hardware technician saves both your data and your wallet. Burning smells, swollen batteries, or clicking hard drives mean **power off immediately**!',
    objectivesEn: [
      'Tell software glitches apart from physical hardware damage.',
      'Back up important work immediately if a drive or battery shows warning signs.'
    ],
    prerequisitesEn: ['Basic Troubleshooting'],
    explanationSectionsEn: [{ headingEn: 'Warning Signs Requiring a Technician', bodyEn: 'Clicking hard drives, flickering cracked screens, liquid spills, swollen trackpads/batteries, or sudden burning smells are **Hardware** emergencies—power down right away and never try forcing them open without training.' }],
    syntaxNotesEn: 'App Crash/Lag = Software (Restart/Update) | Clicks/Spills/Swollen Battery = Power Off & Call Tech',
    lineByLineEn: ['Separates safe user software fixes from urgent hardware escalations.'],
    practicalDemoEn: { scenarioTitleEn: 'Triage Decision Matrix', stepsEn: ['Classify symptoms cleanly into Software Fix vs Hardware Escalation.'] },
    commonMistakesEn: ['Continuing to charge a swollen laptop battery or tilting a wet laptop upside down while still powered on!'],
    troubleshootingEn: [{ symptomEn: 'Water spilled onto laptop keyboard', causeEn: 'Conductive liquid inside live circuits.', fixEn: 'Hold power button down to shut off immediately, unplug charger, and seek technician cleaning before turning back on.' }],
    exercisesEn: ['Classify: “Browser freezes” vs “Battery pushes trackpad upward” as Software vs Hardware.'],
    quizEn: [{ questionEn: 'What should you do immediately if water spills onto a powered-on laptop?', optionsEn: ['Keep typing fast', 'Shut down immediately, unplug power, and let a technician dry/inspect it safely', 'Run Task Manager'], explanationEn: 'Cutting power immediately prevents electrical short circuits.' }],
    assessmentEn: { titleEn: 'Escalation Judgment Check', promptEn: 'Prepare a short, helpful ticket summary for an IT technician when escalating a failing laptop.', passingCriteriaEn: ['Exact symptom, error text, recent changes, and whether backup exists'] }
  }
}
