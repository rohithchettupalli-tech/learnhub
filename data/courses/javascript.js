window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};
Object.assign(window.TECHSPACE_COURSES, {
  "javascript": {
    "id": "javascript",
    "title": "JavaScript",
    "category": "Programming Languages",
    "difficulty": "Beginner",
    "intro": "Master modern JavaScript from foundational syntax, arrays, and objects to DOM manipulation, async/await, Fetch API, Node.js backend basics, and the event loop.",
    "prerequisites": [
      "Basic familiarity with HTML & web browsers",
      "No prior JavaScript experience needed"
    ],
    "outcomes": [
      "Write clean ES6+ JavaScript using let/const, arrow functions, and destructuring",
      "Build interactive browser UIs with DOM events, forms, and LocalStorage",
      "Handle asynchronous workflows with Promises, async/await, and Fetch API",
      "Understand closures, prototypes, the event loop, and Node.js basics"
    ],
    "modules": [
      {
        "title": "1. JavaScript Foundations",
        "summary": "8 interactive lessons covering JavaScript Foundations",
        "lessons": [
          {
            "title": "What is JavaScript?",
            "overview": "JavaScript is the programming language of the web. HTML gives a page its structure, CSS gives it style and JavaScript gives it behaviour: reacting to clicks, validating forms, loading data and updating content without reloading.",
            "steps": [
              "Start with the core goal: JavaScript is the programming language of the web. HTML gives a page its structure, CSS gives it style and JavaScript gives it behaviour: reacting to clicks, validating forms, loading data and updating content without reloading.",
              "Study the standard syntax pattern (`What is JavaScript?`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, JavaScript!`).",
              "Avoid common pitfalls (Thinking JavaScript is only for websites. It runs almost everywhere), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "What is JavaScript? in Action",
                "lang": "JavaScript",
                "code": "const message = \"Hello, JavaScript!\";\nconsole.log(message);",
                "output": "Hello, JavaScript!",
                "lineByLine": [
                  "Line 1 (`const message = \"Hello, JavaScript!\";`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(message);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Thinking JavaScript is only for websites. It runs almost everywhere."
            ],
            "practice": "Open DevTools on any site and run `document.title` in the Console.",
            "solution": "// In the Console:\ndocument.title\n// or in code:\nconsole.log('Hello from JS');",
            "recap": "What is JavaScript? enables you to javascript is the programming language of the web. Remember: Prefer clear const/let scoping and descriptive names when using What is JavaScript?.",
            "why": "What is JavaScript? is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying What is JavaScript? in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const message = \"Hello, JavaScript!\";\nconsole.log(message);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using What is JavaScript?.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "JavaScript vs Java",
            "overview": "Despite the name, they are different languages. The name 'JavaScript' was a marketing choice in 1995. Java is compiled, statically typed and used for Android and enterprise back ends; JavaScript is dynamically typed and interpreted by browsers and Node.",
            "steps": [
              "Start with the core goal: Despite the name, they are different languages. The name 'JavaScript' was a marketing choice in 1995. Java is compiled, statically typed and used for Android and enterprise back ends; JavaScript is dynamically typed and interpreted by browsers and Node.",
              "Study the standard syntax pattern (`JavaScript vs Java`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`JavaScript`).",
              "Avoid common pitfalls (Searching for Java tutorials when you want JavaScript), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "JavaScript vs Java in Action",
                "lang": "JavaScript",
                "code": "const language = \"JavaScript\";\nconsole.log(language);",
                "output": "JavaScript",
                "lineByLine": [
                  "Line 1 (`const language = \"JavaScript\";`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(language);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Searching for Java tutorials when you want JavaScript."
            ],
            "practice": "List three differences between the two languages in your own words.",
            "solution": "// 1. JS is dynamically typed; Java is statically typed.\n// 2. JS runs in browsers/Node; Java runs on the JVM.\n// 3. JS is prototype-based; Java is class-based.\nconsole.log('Different languages, similar names');",
            "recap": "JavaScript vs Java enables you to despite the name, they are different languages. Remember: Prefer clear const/let scoping and descriptive names when using JavaScript vs Java.",
            "why": "JavaScript vs Java is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying JavaScript vs Java in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const language = \"JavaScript\";\nconsole.log(language);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using JavaScript vs Java.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Where JavaScript runs",
            "overview": "JavaScript needs an engine. Browsers have one (V8 in Chrome/Edge, SpiderMonkey in Firefox, JavaScriptCore in Safari). Node.js, Deno and Bun embed engines to run JavaScript on servers and computers.",
            "steps": [
              "Start with the core goal: JavaScript needs an engine. Browsers have one (V8 in Chrome/Edge, SpiderMonkey in Firefox, JavaScriptCore in Safari). Node.js, Deno and Bun embed engines to run JavaScript on servers and computers.",
              "Study the standard syntax pattern (`Where JavaScript runs`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `document` in Node.js or `fs` in the browser), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Where JavaScript runs in Action",
                "lang": "JavaScript",
                "code": "console.log(typeof window);   // 'object' in a browser, 'undefined' in Node\nconsole.log(typeof process);  // 'undefined' in a browser, 'object' in Node",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log(typeof window);   // 'object' in a browser, 'undefined' in Node`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`console.log(typeof process);  // 'undefined' in a browser, 'object' in Node`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `document` in Node.js or `fs` in the browser."
            ],
            "practice": "Run `typeof window` in the browser console and `typeof process` in Node.",
            "solution": "console.log(typeof window);   // 'object' in a browser, 'undefined' in Node\nconsole.log(typeof process);  // 'undefined' in a browser, 'object' in Node",
            "recap": "Where JavaScript runs enables you to javascript needs an engine. Remember: Prefer clear const/let scoping and descriptive names when using Where JavaScript runs.",
            "why": "Where JavaScript runs is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Where JavaScript runs in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log(typeof window);   // 'object' in a browser, 'undefined' in Node\nconsole.log(typeof process);  // 'undefined' in a browser, 'object' in Node",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Where JavaScript runs.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Browser console and DevTools",
            "overview": "DevTools (F12) is your built-in workshop. The Console runs JavaScript and shows messages; Elements inspects and edits HTML/CSS live; Network lists every request; Sources lets you set breakpoints.",
            "steps": [
              "Start with the core goal: DevTools (F12) is your built-in workshop. The Console runs JavaScript and shows messages; Elements inspects and edits HTML/CSS live; Network lists every request; Sources lets you set breakpoints.",
              "Study the standard syntax pattern (`Browser console and DevTools`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Forgetting that changes made in DevTools disappear on reload), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Browser console and DevTools in Action",
                "lang": "JavaScript",
                "code": "console.log('info');\nconsole.warn('careful');\nconsole.error('something broke');\nconsole.table([{ id: 1, n: 'A' }, { id: 2, n: 'B' }]);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log('info');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`console.warn('careful');`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`console.error('something broke');`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.table([{ id: 1, n: 'A' }, { id: 2, n: 'B' }]);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting that changes made in DevTools disappear on reload."
            ],
            "practice": "Open DevTools on any page, change a heading in Elements and read its text from the Console.",
            "solution": "// Elements tab: double-click the heading and edit it, then in Console:\ndocument.querySelector('h1').textContent",
            "recap": "Browser console and DevTools enables you to devtools (f12) is your built-in workshop. Remember: Prefer clear const/let scoping and descriptive names when using Browser console and DevTools.",
            "why": "Browser console and DevTools is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Browser console and DevTools in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log('info');\nconsole.warn('careful');\nconsole.error('something broke');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Browser console and DevTools.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Node.js overview",
            "overview": "Node.js runs JavaScript on your computer, with modules like `fs`, `http` and `os`, and npm for packages. Install the LTS version and check `node -v`.",
            "steps": [
              "Start with the core goal: Node.js runs JavaScript on your computer, with modules like `fs`, `http` and `os`, and npm for packages. Install the LTS version and check `node -v`.",
              "Study the standard syntax pattern (`Node.js overview`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`linux 4 CPUs (varies by machine)`).",
              "Avoid common pitfalls (Installing a non-LTS version for production work), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Node.js overview in Action",
                "lang": "JavaScript",
                "code": "const os = require('os');\nconsole.log(os.platform(), os.cpus().length + ' CPUs');",
                "output": "linux 4 CPUs (varies by machine)",
                "lineByLine": [
                  "Line 1 (`const os = require('os');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(os.platform(), os.cpus().length + ' CPUs');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Installing a non-LTS version for production work."
            ],
            "practice": "Run `node -v`, open the REPL and compute `2 ** 10`.",
            "solution": "// terminal: node -v\n// REPL: node, then type:\nconsole.log(2 ** 10); // 1024",
            "recap": "Node.js overview enables you to node. Remember: Prefer clear const/let scoping and descriptive names when using Node.js overview.",
            "why": "Node.js overview is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Node.js overview in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const os = require('os');\nconsole.log(os.platform(), os.cpus().length + ' CPUs');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Node.js overview.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Setting up VS Code",
            "overview": "VS Code is a free editor. Install Node.js, then VS Code, open a folder, create `index.js` and run it with `node index.js` in the integrated terminal (Ctrl+`).",
            "steps": [
              "Start with the core goal: VS Code is a free editor. Install Node.js, then VS Code, open a folder, create `index.js` and run it with `node index.js` in the integrated terminal (Ctrl+`).",
              "Study the standard syntax pattern (`Setting up VS Code`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`It works!`).",
              "Avoid common pitfalls (Saving the file with the wrong extension (e.g. `.txt`)), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Setting up VS Code in Action",
                "lang": "JavaScript",
                "code": "// 1. mkdir hello && cd hello && code .\n// 2. create index.js containing: console.log('It works!');\n// 3. in the terminal run: node index.js",
                "output": "It works!",
                "lineByLine": [
                  "Line 1 (Comment): 1. mkdir hello && cd hello && code .",
                  "Line 2 (Comment): 2. create index.js containing: console.log('It works!');",
                  "Line 3 (Comment): 3. in the terminal run: node index.js"
                ]
              }
            ],
            "commonErrors": [
              "Saving the file with the wrong extension (e.g. `.txt`)."
            ],
            "practice": "Create `hello.js`, print your name and run it from the terminal.",
            "solution": "// hello.js\nconsole.log('My name is Asha');\n// terminal: node hello.js",
            "recap": "Setting up VS Code enables you to vs code is a free editor. Remember: Prefer clear const/let scoping and descriptive names when using Setting up VS Code.",
            "why": "Setting up VS Code is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Setting up VS Code in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// 1. mkdir hello && cd hello && code .\n// 2. create index.js containing: console.log('It works!');\n// 3. in the terminal run: node index.js",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Setting up VS Code.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Your first JavaScript program",
            "overview": "A program is a list of instructions the engine runs top to bottom. Start with `console.log`, then add variables and a small calculation. In a web page, add `<script src=\"app.js\"></script>` before `</body>`.",
            "steps": [
              "Start with the core goal: A program is a list of instructions the engine runs top to bottom. Start with `console.log`, then add variables and a small calculation. In a web page, add `<script src=\"app.js\"></script>` before `</body>`.",
              "Study the standard syntax pattern (`Your first JavaScript program`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Typing a curly quote or missing a bracket, causing a SyntaxError), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Your first JavaScript program in Action",
                "lang": "JavaScript",
                "code": "let name = 'Asha';\nconsole.log('Hello, ' + name + '!');\nname = 'Ravi';\nconsole.log('Hello, ' + name + '!');",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`let name = 'Asha';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log('Hello, ' + name + '!');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`name = 'Ravi';`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.log('Hello, ' + name + '!');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Typing a curly quote or missing a bracket, causing a SyntaxError."
            ],
            "practice": "Store your name and age in variables and print a sentence with them.",
            "solution": "let name = 'Asha';\nlet age = 21;\nconsole.log(`${name} is ${age} years old.`);",
            "recap": "Your first JavaScript program enables you to a program is a list of instructions the engine runs top to bottom. Remember: Prefer clear const/let scoping and descriptive names when using Your first JavaScript program.",
            "why": "Your first JavaScript program is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Your first JavaScript program in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "let name = 'Asha';\nconsole.log('Hello, ' + name + '!');\nname = 'Ravi';",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Your first JavaScript program.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Comments and code style",
            "overview": "Use `//` for single-line and `/* */` for multi-line comments. Good comments explain why something is done, not what the code obviously does.",
            "steps": [
              "Start with the core goal: Use `//` for single-line and `/* */` for multi-line comments. Good comments explain why something is done, not what the code obviously does.",
              "Study the standard syntax pattern (`Comments and code style`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Leaving outdated comments that contradict the code), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Comments and code style in Action",
                "lang": "JavaScript",
                "code": "// Price after 18% tax (GST rate)\nconst price = 100;\nconst total = price * 1.18;\n/* multi-line\n   comment */\nconsole.log(total);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (Comment): Price after 18% tax (GST rate)",
                  "Line 2 (`const price = 100;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`const total = price * 1.18;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (Comment): multi-line",
                  "Line 5 (`comment */`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`console.log(total);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Leaving outdated comments that contradict the code."
            ],
            "practice": "Add comments to a snippet explaining the reason for each non-obvious line.",
            "solution": "const price = 100;\n// Total with 18% GST added\nconst total = price * 1.18;\n// Round to 2 decimals for display\nconsole.log(total.toFixed(2));",
            "recap": "Comments and code style enables you to use `//` for single-line and `/* */` for multi-line comments. Remember: Prefer clear const/let scoping and descriptive names when using Comments and code style.",
            "why": "Comments and code style is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Comments and code style in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// Price after 18% tax (GST rate)\nconst price = 100;\nconst total = price * 1.18;",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Comments and code style.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "JavaScript Foundations Hands-On Task",
          "goal": "Apply key concepts from JavaScript Foundations inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"What is JavaScript?\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "const message = \"Hello, JavaScript!\";\nconsole.log(message);",
          "expected": "Hello, JavaScript!"
        },
        "quiz": [
          {
            "q": "Where can JavaScript run today?",
            "options": [
              "Only inside Chrome",
              "In web browsers and server runtimes like Node.js",
              "Only on Windows"
            ],
            "answer": 1,
            "explanation": "JavaScript runs in every browser and on servers via Node.js, Deno, and Bun."
          }
        ]
      },
      {
        "title": "2. Variables and Data Types",
        "summary": "8 interactive lessons covering Variables and Data Types",
        "lessons": [
          {
            "title": "var, let, and const",
            "overview": "`const` creates a binding that can't be reassigned; `let` creates one that can; `var` is the old form with function scope and hoisting quirks. Use `const` by default, `let` when the value must change, and avoid `var`.",
            "steps": [
              "Start with the core goal: `const` creates a binding that can't be reassigned; `let` creates one that can; `var` is the old form with function scope and hoisting quirks. Use `const` by default, `let` when the value must change, and avoid `var`.",
              "Study the standard syntax pattern (`var, let, and const`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`12 Mia`).",
              "Avoid common pitfalls (Using `var` in loops and getting a shared variable in callbacks), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "var, let, and const in Action",
                "lang": "JavaScript",
                "code": "let score = 10;\nscore = 12;\nconst player = \"Mia\";\nconsole.log(score, player);",
                "output": "12 Mia",
                "lineByLine": [
                  "Line 1 (`let score = 10;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`score = 12;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`const player = \"Mia\";`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`console.log(score, player);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `var` in loops and getting a shared variable in callbacks."
            ],
            "practice": "Declare each kind, try to reassign it, and note which ones throw.",
            "recap": "var, let, and const enables you to `const` creates a binding that can't be reassigned; `let` creates one that can; `var` is the old form with function scope and hoisting quirks. Remember: Prefer clear const/let scoping and descriptive names when using var, let, and const.",
            "why": "var, let, and const is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying var, let, and const in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "let score = 10;\nscore = 12;\nconst player = \"Mia\";",
            "solution": "let score = 10;\nscore = 12;\nconst player = \"Mia\";\nconsole.log(score, player);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using var, let, and const.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Variable naming rules",
            "overview": "Names can contain letters, digits, `_` and `$`, can't start with a digit, can't be reserved words (`class`, `let`) and are case-sensitive. The convention is camelCase for variables and functions, PascalCase for classes and UPPER_SNAKE_CASE for constants.",
            "steps": [
              "Start with the core goal: Names can contain letters, digits, `_` and `$`, can't start with a digit, can't be reserved words (`class`, `let`) and are case-sensitive. The convention is camelCase for variables and functions, PascalCase for classes and UPPER_SNAKE_CASE for constants.",
              "Study the standard syntax pattern (`Variable naming rules`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using vague names like `data2` or `temp` throughout a program), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Variable naming rules in Action",
                "lang": "JavaScript",
                "code": "let userName = 'Asha';\nlet user_name = 'Ravi';\nconsole.log(userName !== user_name);\n// let 1st = 5;  // SyntaxError",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`let userName = 'Asha';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`let user_name = 'Ravi';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(userName !== user_name);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (Comment): let 1st = 5;  // SyntaxError"
                ]
              }
            ],
            "commonErrors": [
              "Using vague names like `data2` or `temp` throughout a program."
            ],
            "practice": "Rename `x`, `y2` and `fn1` in a small snippet to meaningful names.",
            "solution": "// Before: let x = 5, y2 = 10; function fn1(){}\nlet itemCount = 5, totalPrice = 10;\nfunction calculateTotal() {}\nconsole.log(itemCount, totalPrice);",
            "recap": "Variable naming rules enables you to names can contain letters, digits, `_` and `$`, can't start with a digit, can't be reserved words (`class`, `let`) and are case-sensitive. Remember: Prefer clear const/let scoping and descriptive names when using Variable naming rules.",
            "why": "Variable naming rules is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Variable naming rules in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "let userName = 'Asha';\nlet user_name = 'Ravi';\nconsole.log(userName !== user_name);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Variable naming rules.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Primitive data types",
            "overview": "JavaScript has seven primitives: `string`, `number`, `bigint`, `boolean`, `undefined`, `null` and `symbol`. Primitives are immutable and compared by value. Everything else (objects, arrays, functions) is an object, compared by reference.",
            "steps": [
              "Start with the core goal: JavaScript has seven primitives: `string`, `number`, `bigint`, `boolean`, `undefined`, `null` and `symbol`. Primitives are immutable and compared by value. Everything else (objects, arrays, functions) is an object, compared by reference.",
              "Study the standard syntax pattern (`Primitive data types`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`string number boolean`).",
              "Avoid common pitfalls (Mixing `number` and `bigint` in one calculation, which throws), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Primitive data types in Action",
                "lang": "JavaScript",
                "code": "const name = \"Asha\";\nconst age = 18;\nconst active = true;\nconsole.log(typeof name, typeof age, typeof active);",
                "output": "string number boolean",
                "lineByLine": [
                  "Line 1 (`const name = \"Asha\";`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const age = 18;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`const active = true;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`console.log(typeof name, typeof age, typeof active);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Mixing `number` and `bigint` in one calculation, which throws."
            ],
            "practice": "Log `typeof` for one example of each primitive.",
            "recap": "Primitive data types enables you to javascript has seven primitives: `string`, `number`, `bigint`, `boolean`, `undefined`, `null` and `symbol`. Remember: Prefer clear const/let scoping and descriptive names when using Primitive data types.",
            "why": "Primitive data types is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Primitive data types in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const name = \"Asha\";\nconst age = 18;\nconst active = true;",
            "solution": "const name = \"Asha\";\nconst age = 18;\nconst active = true;\nconsole.log(typeof name, typeof age, typeof active);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Primitive data types.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "typeof operator",
            "overview": "`typeof` returns the type of a value as a string: `'number'`, `'string'`, `'boolean'`, `'undefined'`, `'function'`, `'object'`, `'symbol'`, `'bigint'`. Two quirks: `typeof null` is `'object'`, and arrays are also `'object'`.",
            "steps": [
              "Start with the core goal: `typeof` returns the type of a value as a string: `'number'`, `'string'`, `'boolean'`, `'undefined'`, `'function'`, `'object'`, `'symbol'`, `'bigint'`. Two quirks: `typeof null` is `'object'`, and arrays are also `'object'`.",
              "Study the standard syntax pattern (`typeof operator`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `typeof x === 'object'` to detect real objects without excluding `null`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "typeof operator in Action",
                "lang": "JavaScript",
                "code": "console.log(typeof 42, typeof 'hi', typeof true);\nconsole.log(typeof undefined, typeof null);\nconsole.log(typeof [], Array.isArray([]));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log(typeof 42, typeof 'hi', typeof true);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`console.log(typeof undefined, typeof null);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(typeof [], Array.isArray([]));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `typeof x === 'object'` to detect real objects without excluding `null`."
            ],
            "practice": "Write `kind(x)` that returns 'array', 'null' or the normal typeof result.",
            "recap": "typeof operator enables you to `typeof` returns the type of a value as a string: `'number'`, `'string'`, `'boolean'`, `'undefined'`, `'function'`, `'object'`, `'symbol'`, `'bigint'`. Remember: Prefer clear const/let scoping and descriptive names when using typeof operator.",
            "why": "typeof operator is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying typeof operator in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log(typeof 42, typeof 'hi', typeof true);\nconsole.log(typeof undefined, typeof null);\nconsole.log(typeof [], Array.isArray([]));",
            "solution": "console.log(typeof 42, typeof 'hi', typeof true);\nconsole.log(typeof undefined, typeof null);\nconsole.log(typeof [], Array.isArray([]));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using typeof operator.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Undefined and null",
            "overview": "`undefined` means 'no value has been assigned'; JavaScript uses it for missing arguments, uninitialised variables and absent properties. `null` is an intentional 'no value' set by the programmer.",
            "steps": [
              "Start with the core goal: `undefined` means 'no value has been assigned'; JavaScript uses it for missing arguments, uninitialised variables and absent properties. `null` is an intentional 'no value' set by the programmer.",
              "Study the standard syntax pattern (`Undefined and null`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Checking `if (value)` when `0` or `''` are valid values), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Undefined and null in Action",
                "lang": "JavaScript",
                "code": "let a;\nconst b = null;\nconsole.log(a, b);\nconsole.log(a == b, a === b);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`let a;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const b = null;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(a, b);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log(a == b, a === b);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Checking `if (value)` when `0` or `''` are valid values."
            ],
            "practice": "Write a function that returns `null` when nothing is found and test with `??`.",
            "recap": "Undefined and null enables you to `undefined` means 'no value has been assigned'; javascript uses it for missing arguments, uninitialised variables and absent properties. Remember: Prefer clear const/let scoping and descriptive names when using Undefined and null.",
            "why": "Undefined and null is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Undefined and null in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "let a;\nconst b = null;\nconsole.log(a, b);",
            "solution": "let a;\nconst b = null;\nconsole.log(a, b);\nconsole.log(a == b, a === b);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Undefined and null.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Type conversion",
            "overview": "Explicit conversion uses `Number()`, `String()`, `Boolean()`, `parseInt` and `parseFloat`. `Number('')` is `0` and `Number('abc')` is `NaN`, while `parseInt('12px')` gives `12`.",
            "steps": [
              "Start with the core goal: Explicit conversion uses `Number()`, `String()`, `Boolean()`, `parseInt` and `parseFloat`. `Number('')` is `0` and `Number('abc')` is `NaN`, while `parseInt('12px')` gives `12`.",
              "Study the standard syntax pattern (`Type conversion`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Doing math on form input strings without converting them), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Type conversion in Action",
                "lang": "JavaScript",
                "code": "console.log(Number('42') + 1);\nconsole.log(Number('abc'));\nconsole.log(String(99) + '!');\nconsole.log(parseInt('15px'));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log(Number('42') + 1);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`console.log(Number('abc'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(String(99) + '!');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log(parseInt('15px'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Doing math on form input strings without converting them."
            ],
            "practice": "Convert `'42'`, `''`, `'4px'` and `null` to numbers and explain each result.",
            "recap": "Type conversion enables you to explicit conversion uses `number()`, `string()`, `boolean()`, `parseint` and `parsefloat`. Remember: Prefer clear const/let scoping and descriptive names when using Type conversion.",
            "why": "Type conversion is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Type conversion in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log(Number('42') + 1);\nconsole.log(Number('abc'));\nconsole.log(String(99) + '!');",
            "solution": "console.log(Number('42') + 1);\nconsole.log(Number('abc'));\nconsole.log(String(99) + '!');\nconsole.log(parseInt('15px'));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Type conversion.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Type coercion",
            "overview": "Coercion is JavaScript converting a value's type automatically. With `+`, if either side is a string, the other side becomes a string and they are joined. With `-`, `*` and `/`, both sides become numbers.",
            "steps": [
              "Start with the core goal: Coercion is JavaScript converting a value's type automatically. With `+`, if either side is a string, the other side becomes a string and they are joined. With `-`, `*` and `/`, both sides become numbers.",
              "Study the standard syntax pattern (`Type coercion`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Adding a number to input from a form. Input values are strings, so `'2' + 3` gives `'23'`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Type coercion in Action",
                "lang": "JavaScript",
                "code": "console.log('5' + 2);\nconsole.log('5' - 2);\nconsole.log(true + 1);\nconsole.log([] + {});",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log('5' + 2);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`console.log('5' - 2);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(true + 1);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log([] + {});`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Adding a number to input from a form. Input values are strings, so `'2' + 3` gives `'23'`."
            ],
            "practice": "Predict `'3' * '4'`, `[] + 1` and `true + true`, then run them and explain each result.",
            "recap": "Type coercion enables you to coercion is javascript converting a value's type automatically. Remember: Prefer clear const/let scoping and descriptive names when using Type coercion.",
            "why": "Type coercion is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Type coercion in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log('5' + 2);\nconsole.log('5' - 2);\nconsole.log(true + 1);",
            "solution": "console.log('5' + 2);\nconsole.log('5' - 2);\nconsole.log(true + 1);\nconsole.log([] + {});",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Type coercion.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Truthy and falsy values",
            "overview": "Conditions like `if (x)` don't need a real boolean. JavaScript converts the value: the falsy ones are `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined` and `NaN`. Everything else is truthy.",
            "steps": [
              "Start with the core goal: Conditions like `if (x)` don't need a real boolean. JavaScript converts the value: the falsy ones are `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined` and `NaN`. Everything else is truthy.",
              "Study the standard syntax pattern (`Truthy and falsy values`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Writing `if (arr)` to test for an empty array. Use `arr.length > 0`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Truthy and falsy values in Action",
                "lang": "JavaScript",
                "code": "for (const v of [0, '', null, 'hi', [], '0']) {\n  console.log(JSON.stringify(v), Boolean(v));\n}",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`for (const v of [0, '', null, 'hi', [], '0']) {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 2 (`console.log(JSON.stringify(v), Boolean(v));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Writing `if (arr)` to test for an empty array. Use `arr.length > 0`."
            ],
            "practice": "Write `isEmpty(value)` that returns true for `''`, `[]`, `{}`, `null` and `undefined`, but false for `0` and `false`.",
            "recap": "Truthy and falsy values enables you to conditions like `if (x)` don't need a real boolean. Remember: Prefer clear const/let scoping and descriptive names when using Truthy and falsy values.",
            "why": "Truthy and falsy values is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Truthy and falsy values in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "for (const v of [0, '', null, 'hi', [], '0']) {\n  console.log(JSON.stringify(v), Boolean(v));\n}",
            "solution": "for (const v of [0, '', null, 'hi', [], '0']) {\n  console.log(JSON.stringify(v), Boolean(v));\n}",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Truthy and falsy values.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Variables and Data Types Hands-On Task",
          "goal": "Apply key concepts from Variables and Data Types inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"var, let, and const\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "let score = 10;\nscore = 12;\nconst player = \"Mia\";\nconsole.log(score, player);",
          "expected": "12 Mia"
        },
        "quiz": [
          {
            "q": "When working with Variables and Data Types in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using var, let, and const.",
              "Using `var` in loops and getting a shared variable in callbacks.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using var, let, and const."
          },
          {
            "q": "Which concept was covered in \"var, let, and const\"?",
            "options": [
              "`const` creates a binding that can't be reassigned; `let` creates one that can; `var` is the old form with function scope and hoisting quirks.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—var, let, and const teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "3. Operators",
        "summary": "8 interactive lessons covering Operators",
        "lessons": [
          {
            "title": "Arithmetic operators",
            "overview": "Besides `+ - * /`, JavaScript has `%` (remainder), `**` (power) and `++`/`--`. The remainder operator is great for even/odd checks (`n % 2`) and wrapping around, like clock hours.",
            "steps": [
              "Start with the core goal: Besides `+ - * /`, JavaScript has `%` (remainder), `**` (power) and `++`/`--`. The remainder operator is great for even/odd checks (`n % 2`) and wrapping around, like clock hours.",
              "Study the standard syntax pattern (`Arithmetic operators`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Trusting floating-point results for exact decimal comparisons), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Arithmetic operators in Action",
                "lang": "JavaScript",
                "code": "console.log(7 % 3, 2 ** 5);\nconsole.log(0.1 + 0.2);\nconsole.log((0.1 + 0.2).toFixed(2));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log(7 % 3, 2 ** 5);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`console.log(0.1 + 0.2);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log((0.1 + 0.2).toFixed(2));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Trusting floating-point results for exact decimal comparisons."
            ],
            "practice": "Write `isEven(n)`, and compute a total with 18% tax correctly rounded to 2 decimals.",
            "recap": "Arithmetic operators enables you to besides `+ - * /`, javascript has `%` (remainder), `**` (power) and `++`/`--`. Remember: Prefer clear const/let scoping and descriptive names when using Arithmetic operators.",
            "why": "Arithmetic operators is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Arithmetic operators in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log(7 % 3, 2 ** 5);\nconsole.log(0.1 + 0.2);\nconsole.log((0.1 + 0.2).toFixed(2));",
            "solution": "console.log(7 % 3, 2 ** 5);\nconsole.log(0.1 + 0.2);\nconsole.log((0.1 + 0.2).toFixed(2));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Arithmetic operators.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Assignment operators",
            "overview": "`=` assigns; compound operators (`+=`, `-=`, `*=`, `/=`, `%=`, `**=`) update a value using itself. Newer logical assignments are `??=`, `||=` and `&&=`.",
            "steps": [
              "Start with the core goal: `=` assigns; compound operators (`+=`, `-=`, `*=`, `/=`, `%=`, `**=`) update a value using itself. Newer logical assignments are `??=`, `||=` and `&&=`.",
              "Study the standard syntax pattern (`Assignment operators`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Confusing `=` (assign) with `===` (compare) in an `if`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Assignment operators in Action",
                "lang": "JavaScript",
                "code": "let x = 10;\nx += 5;\nx *= 2;\nx++;\nconsole.log(x);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`let x = 10;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`x += 5;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`x *= 2;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`x++;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`console.log(x);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Confusing `=` (assign) with `===` (compare) in an `if`."
            ],
            "practice": "Use `??=` to give an options object default values.",
            "recap": "Assignment operators enables you to `=` assigns; compound operators (`+=`, `-=`, `*=`, `/=`, `%=`, `**=`) update a value using itself. Remember: Prefer clear const/let scoping and descriptive names when using Assignment operators.",
            "why": "Assignment operators is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Assignment operators in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "let x = 10;\nx += 5;\nx *= 2;",
            "solution": "let x = 10;\nx += 5;\nx *= 2;\nx++;\nconsole.log(x);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Assignment operators.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Comparison operators",
            "overview": "`===` (strict equality) compares value and type with no conversion. `==` (loose equality) converts types first using complicated rules, which creates surprises like `0 == ''` being true.",
            "steps": [
              "Start with the core goal: `===` (strict equality) compares value and type with no conversion. `==` (loose equality) converts types first using complicated rules, which creates surprises like `0 == ''` being true.",
              "Study the standard syntax pattern (`Comparison operators`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Comparing two objects with `===` to see whether their contents match. Compare fields, or use `JSON.stringify` for simple data), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Comparison operators in Action",
                "lang": "JavaScript",
                "code": "console.log(5 == '5', 5 === '5');\nconsole.log(0 == false, 0 === false);\nconsole.log(10 > 9, 'a' < 'b');",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log(5 == '5', 5 === '5');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`console.log(0 == false, 0 === false);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(10 > 9, 'a' < 'b');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Comparing two objects with `===` to see whether their contents match. Compare fields, or use `JSON.stringify` for simple data."
            ],
            "practice": "Predict `[] == false`, `null == 0`, `'1' === 1` and `NaN === NaN`, then run them.",
            "recap": "Comparison operators enables you to `===` (strict equality) compares value and type with no conversion. Remember: Prefer clear const/let scoping and descriptive names when using Comparison operators.",
            "why": "Comparison operators is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Comparison operators in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log(5 == '5', 5 === '5');\nconsole.log(0 == false, 0 === false);\nconsole.log(10 > 9, 'a' < 'b');",
            "solution": "console.log(5 == '5', 5 === '5');\nconsole.log(0 == false, 0 === false);\nconsole.log(10 > 9, 'a' < 'b');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Comparison operators.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Logical operators",
            "overview": "`&&`, `||` and `!` don't just return true/false: `&&` returns the first falsy operand (or the last), `||` returns the first truthy operand (or the last). This is called short-circuit evaluation: the right side runs only if needed.",
            "steps": [
              "Start with the core goal: `&&`, `||` and `!` don't just return true/false: `&&` returns the first falsy operand (or the last), `||` returns the first truthy operand (or the last). This is called short-circuit evaluation: the right side runs only if needed.",
              "Study the standard syntax pattern (`Logical operators`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Assuming `a || b` always gives a boolean), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Logical operators in Action",
                "lang": "JavaScript",
                "code": "console.log(true && 'yes');\nconsole.log(0 || 'fallback');\nconsole.log(!0);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log(true && 'yes');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`console.log(0 || 'fallback');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(!0);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Assuming `a || b` always gives a boolean."
            ],
            "practice": "Predict `0 || 'x'`, `'a' && 'b'`, `null ?? 5` and `!!'0'`, then check.",
            "recap": "Logical operators enables you to `&&`, `||` and `!` don't just return true/false: `&&` returns the first falsy operand (or the last), `||` returns the first truthy operand (or the last). Remember: Prefer clear const/let scoping and descriptive names when using Logical operators.",
            "why": "Logical operators is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Logical operators in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log(true && 'yes');\nconsole.log(0 || 'fallback');\nconsole.log(!0);",
            "solution": "console.log(true && 'yes');\nconsole.log(0 || 'fallback');\nconsole.log(!0);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Logical operators.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Nullish coalescing",
            "overview": "`a ?? b` returns `b` only when `a` is `null` or `undefined`. It was added because `||` treats every falsy value as missing, including `0`, `''` and `false`, which are often valid.",
            "steps": [
              "Start with the core goal: `a ?? b` returns `b` only when `a` is `null` or `undefined`. It was added because `||` treats every falsy value as missing, including `0`, `''` and `false`, which are often valid.",
              "Study the standard syntax pattern (`Nullish coalescing`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `||` for a default and accidentally replacing a real `0`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Nullish coalescing in Action",
                "lang": "JavaScript",
                "code": "const count = 0;\nconsole.log(count || 10);  // 10 (wrong)\nconsole.log(count ?? 10);  // 0 (right)",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const count = 0;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(count || 10);  // 10 (wrong)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(count ?? 10);  // 0 (right)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `||` for a default and accidentally replacing a real `0`."
            ],
            "practice": "Write `getVolume(settings)` returning `settings.volume` or 50, and make sure a volume of 0 is respected.",
            "recap": "Nullish coalescing enables you to `a ?? b` returns `b` only when `a` is `null` or `undefined`. Remember: Prefer clear const/let scoping and descriptive names when using Nullish coalescing.",
            "why": "Nullish coalescing is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Nullish coalescing in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const count = 0;\nconsole.log(count || 10);  // 10 (wrong)\nconsole.log(count ?? 10);  // 0 (right)",
            "solution": "const count = 0;\nconsole.log(count || 10);  // 10 (wrong)\nconsole.log(count ?? 10);  // 0 (right)",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Nullish coalescing.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Optional chaining",
            "overview": "Reading a property of `undefined` throws a `TypeError`. `?.` prevents that by stopping the chain and returning `undefined` as soon as something is `null` or `undefined`.",
            "steps": [
              "Start with the core goal: Reading a property of `undefined` throws a `TypeError`. `?.` prevents that by stopping the chain and returning `undefined` as soon as something is `null` or `undefined`.",
              "Study the standard syntax pattern (`Optional chaining`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Chaining `?.` everywhere, which makes broken data look normal), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Optional chaining in Action",
                "lang": "JavaScript",
                "code": "const user = { profile: { city: 'Chittoor' } };\nconsole.log(user.profile?.city);\nconsole.log(user.address?.street);\nconsole.log(user.greet?.());",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const user = { profile: { city: 'Chittoor' } };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(user.profile?.city);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(user.address?.street);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log(user.greet?.());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Chaining `?.` everywhere, which makes broken data look normal."
            ],
            "practice": "Given nested API data with some missing parts, print each user's city or 'Unknown' without errors.",
            "recap": "Optional chaining enables you to reading a property of `undefined` throws a `typeerror`. Remember: Prefer clear const/let scoping and descriptive names when using Optional chaining.",
            "why": "Optional chaining is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Optional chaining in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const user = { profile: { city: 'Chittoor' } };\nconsole.log(user.profile?.city);\nconsole.log(user.address?.street);",
            "solution": "const user = { profile: { city: 'Chittoor' } };\nconsole.log(user.profile?.city);\nconsole.log(user.address?.street);\nconsole.log(user.greet?.());",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Optional chaining.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Ternary operator",
            "overview": "`condition ? valueIfTrue : valueIfFalse` is an expression, so it can be used inside template strings, arguments and returns, unlike `if` statements.",
            "steps": [
              "Start with the core goal: `condition ? valueIfTrue : valueIfFalse` is an expression, so it can be used inside template strings, arguments and returns, unlike `if` statements.",
              "Study the standard syntax pattern (`Ternary operator`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Nesting ternaries three levels deep), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Ternary operator in Action",
                "lang": "JavaScript",
                "code": "const age = 20;\nconst label = age >= 18 ? 'adult' : 'minor';\nconsole.log(label);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const age = 20;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const label = age >= 18 ? 'adult' : 'minor';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(label);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Nesting ternaries three levels deep."
            ],
            "practice": "Write a function returning 'Adult', 'Teen' or 'Child' using one clear structure.",
            "recap": "Ternary operator enables you to `condition ? valueiftrue : valueiffalse` is an expression, so it can be used inside template strings, arguments and returns, unlike `if` statements. Remember: Prefer clear const/let scoping and descriptive names when using Ternary operator.",
            "why": "Ternary operator is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Ternary operator in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const age = 20;\nconst label = age >= 18 ? 'adult' : 'minor';\nconsole.log(label);",
            "solution": "const age = 20;\nconst label = age >= 18 ? 'adult' : 'minor';\nconsole.log(label);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Ternary operator.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Operator precedence",
            "overview": "Precedence decides which operator runs first: grouping `()`, then `**`, then `* / %`, then `+ -`, then comparisons, then `&&`, then `||`, then `??` and assignment. `&&` binds tighter than `||`.",
            "steps": [
              "Start with the core goal: Precedence decides which operator runs first: grouping `()`, then `**`, then `* / %`, then `+ -`, then comparisons, then `&&`, then `||`, then `??` and assignment. `&&` binds tighter than `||`.",
              "Study the standard syntax pattern (`Operator precedence`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Expecting `a || b && c` to run left to right), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Operator precedence in Action",
                "lang": "JavaScript",
                "code": "console.log(2 + 3 * 4);\nconsole.log((2 + 3) * 4);\nconsole.log(true || false && false);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log(2 + 3 * 4);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`console.log((2 + 3) * 4);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(true || false && false);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Expecting `a || b && c` to run left to right."
            ],
            "practice": "Predict `2 + 3 * 4 ** 2` and `true || false && false`, then check.",
            "recap": "Operator precedence enables you to precedence decides which operator runs first: grouping `()`, then `**`, then `* / %`, then `+ -`, then comparisons, then `&&`, then `||`, then `??` and assignment. Remember: Prefer clear const/let scoping and descriptive names when using Operator precedence.",
            "why": "Operator precedence is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Operator precedence in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log(2 + 3 * 4);\nconsole.log((2 + 3) * 4);\nconsole.log(true || false && false);",
            "solution": "console.log(2 + 3 * 4);\nconsole.log((2 + 3) * 4);\nconsole.log(true || false && false);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Operator precedence.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Operators Hands-On Task",
          "goal": "Apply key concepts from Operators inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"Arithmetic operators\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "console.log(7 % 3, 2 ** 5);\nconsole.log(0.1 + 0.2);\nconsole.log((0.1 + 0.2).toFixed(2));",
          "expected": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
        },
        "quiz": [
          {
            "q": "When working with Operators in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using Arithmetic operators.",
              "Trusting floating-point results for exact decimal comparisons.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using Arithmetic operators."
          },
          {
            "q": "Which concept was covered in \"Arithmetic operators\"?",
            "options": [
              "Besides `+ - * /`, JavaScript has `%` (remainder), `**` (power) and `++`/`--`.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—Arithmetic operators teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "4. Control Flow",
        "summary": "7 interactive lessons covering Control Flow",
        "lessons": [
          {
            "title": "if, else if, else",
            "overview": "Branches are tested in order and only the first true one runs. Because of that, put specific conditions first and the broadest last. `else` catches everything left.",
            "steps": [
              "Start with the core goal: Branches are tested in order and only the first true one runs. Because of that, put specific conditions first and the broadest last. `else` catches everything left.",
              "Study the standard syntax pattern (`if, else if, else`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Ordering conditions badly, so a broad test hides a more specific one), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "if, else if, else in Action",
                "lang": "JavaScript",
                "code": "const marks = 72;\nif (marks >= 90) console.log('A');\nelse if (marks >= 70) console.log('B');\nelse console.log('C');",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const marks = 72;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`if (marks >= 90) console.log('A');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`else if (marks >= 70) console.log('B');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`else console.log('C');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Ordering conditions badly, so a broad test hides a more specific one."
            ],
            "practice": "Write `grade(marks)` that returns A, B, C or Fail, and handles invalid input first.",
            "recap": "if, else if, else enables you to branches are tested in order and only the first true one runs. Remember: Prefer clear const/let scoping and descriptive names when using if, else if, else.",
            "why": "if, else if, else is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying if, else if, else in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const marks = 72;\nif (marks >= 90) console.log('A');\nelse if (marks >= 70) console.log('B');",
            "solution": "const marks = 72;\nif (marks >= 90) console.log('A');\nelse if (marks >= 70) console.log('B');\nelse console.log('C');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using if, else if, else.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "switch statement",
            "overview": "`switch` compares a value against several `case` labels using strict equality and runs the matching block. Without `break`, execution 'falls through' into the next case, which is sometimes useful for grouping.",
            "steps": [
              "Start with the core goal: `switch` compares a value against several `case` labels using strict equality and runs the matching block. Without `break`, execution 'falls through' into the next case, which is sometimes useful for grouping.",
              "Study the standard syntax pattern (`switch statement`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Forgetting `break`, so several cases run), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "switch statement in Action",
                "lang": "JavaScript",
                "code": "const day = 3;\nswitch (day) {\n  case 1: console.log('Mon'); break;\n  case 3: console.log('Wed'); break;\n  default: console.log('Other');\n}",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const day = 3;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`switch (day) {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`case 1: console.log('Mon'); break;`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`case 3: console.log('Wed'); break;`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`default: console.log('Other');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting `break`, so several cases run."
            ],
            "practice": "Write `dayType(n)` returning 'weekend' for 6 and 7 using fall-through, 'weekday' otherwise.",
            "recap": "switch statement enables you to `switch` compares a value against several `case` labels using strict equality and runs the matching block. Remember: Prefer clear const/let scoping and descriptive names when using switch statement.",
            "why": "switch statement is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying switch statement in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const day = 3;\nswitch (day) {\n  case 1: console.log('Mon'); break;",
            "solution": "const day = 3;\nswitch (day) {\n  case 1: console.log('Mon'); break;\n  case 3: console.log('Wed'); break;\n  default: console.log('Other');\n}",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using switch statement.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "for loop",
            "overview": "A classic `for` has three parts: initialisation, condition and update. It's best when you need the index or a known count. `for...of` iterates values of arrays and strings; `for...in` iterates object keys.",
            "steps": [
              "Start with the core goal: A classic `for` has three parts: initialisation, condition and update. It's best when you need the index or a known count. `for...of` iterates values of arrays and strings; `for...in` iterates object keys.",
              "Study the standard syntax pattern (`for loop`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `<=` with `array.length` and reading past the end), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "for loop in Action",
                "lang": "JavaScript",
                "code": "for (let i = 1; i <= 3; i++) console.log('Round', i);\nfor (const fruit of ['apple', 'mango']) console.log(fruit);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`for (let i = 1; i <= 3; i++) console.log('Round', i);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`for (const fruit of ['apple', 'mango']) console.log(fruit);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `<=` with `array.length` and reading past the end."
            ],
            "practice": "Print the multiplication table of 7, then the sum of an array using `for...of`.",
            "recap": "for loop enables you to a classic `for` has three parts: initialisation, condition and update. Remember: Prefer clear const/let scoping and descriptive names when using for loop.",
            "why": "for loop is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying for loop in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "for (let i = 1; i <= 3; i++) console.log('Round', i);\nfor (const fruit of ['apple', 'mango']) console.log(fruit);",
            "solution": "for (let i = 1; i <= 3; i++) console.log('Round', i);\nfor (const fruit of ['apple', 'mango']) console.log(fruit);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using for loop.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "while loop",
            "overview": "`while (condition)` repeats while its condition is true and checks before every pass, so it may never run. It's ideal when you don't know the number of repetitions in advance, such as reading until data runs out.",
            "steps": [
              "Start with the core goal: `while (condition)` repeats while its condition is true and checks before every pass, so it may never run. It's ideal when you don't know the number of repetitions in advance, such as reading until data runs out.",
              "Study the standard syntax pattern (`while loop`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Forgetting to update the variable, creating an infinite loop), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "while loop in Action",
                "lang": "JavaScript",
                "code": "let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n--;\n}\nconsole.log('Go!');",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`let n = 3;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`while (n > 0) {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`console.log(n);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`n--;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`console.log('Go!');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting to update the variable, creating an infinite loop."
            ],
            "practice": "Use `while` to count how many times you can halve 100 before it drops below 1.",
            "recap": "while loop enables you to `while (condition)` repeats while its condition is true and checks before every pass, so it may never run. Remember: Prefer clear const/let scoping and descriptive names when using while loop.",
            "why": "while loop is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying while loop in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "let n = 3;\nwhile (n > 0) {\n  console.log(n);",
            "solution": "let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n--;\n}\nconsole.log('Go!');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using while loop.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "do...while loop",
            "overview": "`do { ... } while (condition)` runs the body first and then checks the condition, so it always runs at least once. That suits tasks like 'ask for input until valid'.",
            "steps": [
              "Start with the core goal: `do { ... } while (condition)` runs the body first and then checks the condition, so it always runs at least once. That suits tasks like 'ask for input until valid'.",
              "Study the standard syntax pattern (`do...while loop`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using it where zero repetitions should be possible), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "do...while loop in Action",
                "lang": "JavaScript",
                "code": "let i = 10;\ndo {\n  console.log('ran with', i);\n  i++;\n} while (i < 5);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`let i = 10;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`do {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`console.log('ran with', i);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`i++;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`} while (i < 5);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Using it where zero repetitions should be possible."
            ],
            "practice": "Generate random numbers until you get one above 0.9, counting the tries.",
            "recap": "do...while loop enables you to `do { . Remember: Prefer clear const/let scoping and descriptive names when using do...while loop.",
            "why": "do...while loop is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying do...while loop in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "let i = 10;\ndo {\n  console.log('ran with', i);",
            "solution": "let i = 10;\ndo {\n  console.log('ran with', i);\n  i++;\n} while (i < 5);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using do...while loop.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "break and continue",
            "overview": "`break` leaves the nearest loop (or `switch`) immediately. `continue` skips the rest of the current iteration and moves to the next. Labels let you break out of nested loops.",
            "steps": [
              "Start with the core goal: `break` leaves the nearest loop (or `switch`) immediately. `continue` skips the rest of the current iteration and moves to the next. Labels let you break out of nested loops.",
              "Study the standard syntax pattern (`break and continue`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `continue` in `forEach`; it needs `return` instead), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "break and continue in Action",
                "lang": "JavaScript",
                "code": "for (let i = 1; i <= 6; i++) {\n  if (i === 2) continue;\n  if (i === 5) break;\n  console.log(i);\n}",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`for (let i = 1; i <= 6; i++) {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 2 (`if (i === 2) continue;`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`if (i === 5) break;`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`console.log(i);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Using `continue` in `forEach`; it needs `return` instead."
            ],
            "practice": "Print numbers 1-20, skipping multiples of 3 and stopping at 15.",
            "recap": "break and continue enables you to `break` leaves the nearest loop (or `switch`) immediately. Remember: Prefer clear const/let scoping and descriptive names when using break and continue.",
            "why": "break and continue is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying break and continue in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "for (let i = 1; i <= 6; i++) {\n  if (i === 2) continue;\n  if (i === 5) break;",
            "solution": "for (let i = 1; i <= 6; i++) {\n  if (i === 2) continue;\n  if (i === 5) break;\n  console.log(i);\n}",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using break and continue.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Nested loops",
            "overview": "A nested loop runs the inner loop completely for each iteration of the outer loop, so the total work is outer × inner. They handle grids, tables and combinations.",
            "steps": [
              "Start with the core goal: A nested loop runs the inner loop completely for each iteration of the outer loop, so the total work is outer × inner. They handle grids, tables and combinations.",
              "Study the standard syntax pattern (`Nested loops`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Reusing the same counter name in inner and outer loops), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Nested loops in Action",
                "lang": "JavaScript",
                "code": "for (let r = 1; r <= 3; r++) {\n  let row = '';\n  for (let c = 1; c <= 3; c++) row += r * c + ' ';\n  console.log(row);\n}",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`for (let r = 1; r <= 3; r++) {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 2 (`let row = '';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`for (let c = 1; c <= 3; c++) row += r * c + ' ';`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`console.log(row);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Reusing the same counter name in inner and outer loops."
            ],
            "practice": "Print a 5x5 multiplication table and a triangle of stars.",
            "recap": "Nested loops enables you to a nested loop runs the inner loop completely for each iteration of the outer loop, so the total work is outer × inner. Remember: Prefer clear const/let scoping and descriptive names when using Nested loops.",
            "why": "Nested loops is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Nested loops in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "for (let r = 1; r <= 3; r++) {\n  let row = '';\n  for (let c = 1; c <= 3; c++) row += r * c + ' ';",
            "solution": "for (let r = 1; r <= 3; r++) {\n  let row = '';\n  for (let c = 1; c <= 3; c++) row += r * c + ' ';\n  console.log(row);\n}",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Nested loops.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Control Flow Hands-On Task",
          "goal": "Apply key concepts from Control Flow inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"if, else if, else\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "const marks = 72;\nif (marks >= 90) console.log('A');\nelse if (marks >= 70) console.log('B');\nelse console.log('C');",
          "expected": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
        },
        "quiz": [
          {
            "q": "When working with Control Flow in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using if, else if, else.",
              "Ordering conditions badly, so a broad test hides a more specific one.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using if, else if, else."
          },
          {
            "q": "Which concept was covered in \"if, else if, else\"?",
            "options": [
              "Branches are tested in order and only the first true one runs.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—if, else if, else teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "5. Strings",
        "summary": "7 interactive lessons covering Strings",
        "lessons": [
          {
            "title": "Creating strings",
            "overview": "Strings can use `'single'`, `\"double\"` or `` `backticks` ``. Backticks support interpolation (`${}`) and multi-line text. Escape special characters with `\\`: `\\n` (newline), `\\t` (tab), `\\'`.",
            "steps": [
              "Start with the core goal: Strings can use `'single'`, `\"double\"` or `` `backticks` ``. Backticks support interpolation (`${}`) and multi-line text. Escape special characters with `\\`: `\\n` (newline), `\\t` (tab), `\\'`.",
              "Study the standard syntax pattern (`Creating strings`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Mixing quote types without escaping, e.g. `'It's'`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Creating strings in Action",
                "lang": "JavaScript",
                "code": "const a = 'single', b = \"double\";\nconst c = `backtick`;\nconsole.log(a, b, c);\nconsole.log('line1\\nline2');\nconsole.log('It\\'s fine');",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const a = 'single', b = \"double\";`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const c = `backtick`;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(a, b, c);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log('line1\\nline2');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`console.log('It\\'s fine');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Mixing quote types without escaping, e.g. `'It's'`."
            ],
            "practice": "Create a three-line string using a template literal.",
            "recap": "Creating strings enables you to strings can use `'single'`, `\"double\"` or `` `backticks` ``. Remember: Prefer clear const/let scoping and descriptive names when using Creating strings.",
            "why": "Creating strings is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Creating strings in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const a = 'single', b = \"double\";\nconst c = `backtick`;\nconsole.log(a, b, c);",
            "solution": "const a = 'single', b = \"double\";\nconst c = `backtick`;\nconsole.log(a, b, c);\nconsole.log('line1\\nline2');\nconsole.log('It\\'s fine');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Creating strings.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Template literals",
            "overview": "Template literals use backticks. Inside `${}` you can put any expression: variables, math, function calls or even ternaries. They also keep line breaks, so multi-line text no longer needs `\\n` or `+`.",
            "steps": [
              "Start with the core goal: Template literals use backticks. Inside `${}` you can put any expression: variables, math, function calls or even ternaries. They also keep line breaks, so multi-line text no longer needs `\\n` or `+`.",
              "Study the standard syntax pattern (`Template literals`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using normal quotes and expecting `${name}` to work. It only works inside backticks), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Template literals in Action",
                "lang": "JavaScript",
                "code": "const item = 'pen', qty = 3, price = 5;\nconsole.log(`${qty} x ${item} = ₹${qty * price}`);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const item = 'pen', qty = 3, price = 5;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(`${qty} x ${item} = ₹${qty * price}`);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using normal quotes and expecting `${name}` to work. It only works inside backticks."
            ],
            "practice": "Build an invoice line like `3 x Pen = ₹15 (tax ₹2.70)` using variables and a calculation inside `${}`.",
            "recap": "Template literals enables you to template literals use backticks. Remember: Prefer clear const/let scoping and descriptive names when using Template literals.",
            "why": "Template literals is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Template literals in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const item = 'pen', qty = 3, price = 5;\nconsole.log(`${qty} x ${item} = ₹${qty * price}`);",
            "solution": "const item = 'pen', qty = 3, price = 5;\nconsole.log(`${qty} x ${item} = ₹${qty * price}`);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Template literals.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "String indexing and length",
            "overview": "Each character has an index starting at 0: `s[0]` is the first, `s.length - 1` the last (or `s.at(-1)`). `length` counts UTF-16 units. Assigning `s[0] = 'x'` silently does nothing because strings are immutable.",
            "steps": [
              "Start with the core goal: Each character has an index starting at 0: `s[0]` is the first, `s.length - 1` the last (or `s.at(-1)`). `length` counts UTF-16 units. Assigning `s[0] = 'x'` silently does nothing because strings are immutable.",
              "Study the standard syntax pattern (`String indexing and length`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `s[s.length]`, which is `undefined`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "String indexing and length in Action",
                "lang": "JavaScript",
                "code": "const s = 'JavaScript';\nconsole.log(s[0], s.length, s.at(-1));\nconsole.log(s.charAt(4));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const s = 'JavaScript';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(s[0], s.length, s.at(-1));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(s.charAt(4));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `s[s.length]`, which is `undefined`."
            ],
            "practice": "Print the first, last and middle character of a word.",
            "recap": "String indexing and length enables you to each character has an index starting at 0: `s[0]` is the first, `s. Remember: Prefer clear const/let scoping and descriptive names when using String indexing and length.",
            "why": "String indexing and length is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying String indexing and length in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const s = 'JavaScript';\nconsole.log(s[0], s.length, s.at(-1));\nconsole.log(s.charAt(4));",
            "solution": "const s = 'JavaScript';\nconsole.log(s[0], s.length, s.at(-1));\nconsole.log(s.charAt(4));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using String indexing and length.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "String methods",
            "overview": "Strings are immutable: every method returns a new string and the original is never changed. Useful ones: `trim`, `toUpperCase`, `toLowerCase`, `slice`, `padStart`, `repeat` and `includes`.",
            "steps": [
              "Start with the core goal: Strings are immutable: every method returns a new string and the original is never changed. Useful ones: `trim`, `toUpperCase`, `toLowerCase`, `slice`, `padStart`, `repeat` and `includes`.",
              "Study the standard syntax pattern (`String methods`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Calling `s.toUpperCase()` without saving the result), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "String methods in Action",
                "lang": "JavaScript",
                "code": "const s = '  Hello JS  ';\nconsole.log(s.trim().toUpperCase());\nconsole.log(s.includes('JS'));\nconsole.log(s.trim().slice(0, 5));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const s = '  Hello JS  ';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(s.trim().toUpperCase());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(s.includes('JS'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log(s.trim().slice(0, 5));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Calling `s.toUpperCase()` without saving the result."
            ],
            "practice": "Normalise a username: trim, lowercase and replace spaces with underscores.",
            "recap": "String methods enables you to strings are immutable: every method returns a new string and the original is never changed. Remember: Prefer clear const/let scoping and descriptive names when using String methods.",
            "why": "String methods is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying String methods in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const s = '  Hello JS  ';\nconsole.log(s.trim().toUpperCase());\nconsole.log(s.includes('JS'));",
            "solution": "const s = '  Hello JS  ';\nconsole.log(s.trim().toUpperCase());\nconsole.log(s.includes('JS'));\nconsole.log(s.trim().slice(0, 5));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using String methods.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Searching strings",
            "overview": "`indexOf` returns the position of the first match or `-1`. `includes`, `startsWith` and `endsWith` return booleans and are easier to read for yes/no questions. `lastIndexOf` searches from the end.",
            "steps": [
              "Start with the core goal: `indexOf` returns the position of the first match or `-1`. `includes`, `startsWith` and `endsWith` return booleans and are easier to read for yes/no questions. `lastIndexOf` searches from the end.",
              "Study the standard syntax pattern (`Searching strings`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Writing `if (s.indexOf(x))`: index 0 is falsy and -1 is truthy), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Searching strings in Action",
                "lang": "JavaScript",
                "code": "const s = 'learn javascript';\nconsole.log(s.indexOf('java'), s.indexOf('xyz'));\nconsole.log(s.startsWith('learn'), s.endsWith('js'));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const s = 'learn javascript';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(s.indexOf('java'), s.indexOf('xyz'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(s.startsWith('learn'), s.endsWith('js'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Writing `if (s.indexOf(x))`: index 0 is falsy and -1 is truthy."
            ],
            "practice": "Check whether an email ends with '.com' and find the position of '@'.",
            "recap": "Searching strings enables you to `indexof` returns the position of the first match or `-1`. Remember: Prefer clear const/let scoping and descriptive names when using Searching strings.",
            "why": "Searching strings is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Searching strings in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const s = 'learn javascript';\nconsole.log(s.indexOf('java'), s.indexOf('xyz'));\nconsole.log(s.startsWith('learn'), s.endsWith('js'));",
            "solution": "const s = 'learn javascript';\nconsole.log(s.indexOf('java'), s.indexOf('xyz'));\nconsole.log(s.startsWith('learn'), s.endsWith('js'));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Searching strings.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Replacing and splitting",
            "overview": "`replace` changes only the first match unless you use a global regex; `replaceAll` changes every match. `split(separator)` turns a string into an array, and `join` reverses that.",
            "steps": [
              "Start with the core goal: `replace` changes only the first match unless you use a global regex; `replaceAll` changes every match. `split(separator)` turns a string into an array, and `join` reverses that.",
              "Study the standard syntax pattern (`Replacing and splitting`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Expecting `replace('a','b')` to replace all occurrences), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Replacing and splitting in Action",
                "lang": "JavaScript",
                "code": "const s = 'a-b-c';\nconsole.log(s.replace('-', '+'));\nconsole.log(s.replaceAll('-', '+'));\nconsole.log(s.split('-').reverse().join('-'));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const s = 'a-b-c';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(s.replace('-', '+'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(s.replaceAll('-', '+'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log(s.split('-').reverse().join('-'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Expecting `replace('a','b')` to replace all occurrences."
            ],
            "practice": "Turn 'hello world' into 'Hello World' using `split`, `map` and `join`.",
            "recap": "Replacing and splitting enables you to `replace` changes only the first match unless you use a global regex; `replaceall` changes every match. Remember: Prefer clear const/let scoping and descriptive names when using Replacing and splitting.",
            "why": "Replacing and splitting is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Replacing and splitting in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const s = 'a-b-c';\nconsole.log(s.replace('-', '+'));\nconsole.log(s.replaceAll('-', '+'));",
            "solution": "const s = 'a-b-c';\nconsole.log(s.replace('-', '+'));\nconsole.log(s.replaceAll('-', '+'));\nconsole.log(s.split('-').reverse().join('-'));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Replacing and splitting.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Unicode and encoding",
            "overview": "JavaScript strings are UTF-16. Common characters take one unit; emoji and some symbols take two, so `'😀'.length` is 2. Spread (`[...s]`) and `codePointAt` handle full code points.",
            "steps": [
              "Start with the core goal: JavaScript strings are UTF-16. Common characters take one unit; emoji and some symbols take two, so `'😀'.length` is 2. Spread (`[...s]`) and `codePointAt` handle full code points.",
              "Study the standard syntax pattern (`Unicode and encoding`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Counting characters with `length` for text containing emoji), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Unicode and encoding in Action",
                "lang": "JavaScript",
                "code": "const s = 'hi😀';\nconsole.log(s.length, [...s].length);\nconsole.log('A'.codePointAt(0), String.fromCodePoint(128512));\nconsole.log(encodeURIComponent('a b&c'));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const s = 'hi😀';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(s.length, [...s].length);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log('A'.codePointAt(0), String.fromCodePoint(128512));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log(encodeURIComponent('a b&c'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Counting characters with `length` for text containing emoji."
            ],
            "practice": "Compare the `length` of 'café' written two ways, then use `normalize`.",
            "recap": "Unicode and encoding enables you to javascript strings are utf-16. Remember: Prefer clear const/let scoping and descriptive names when using Unicode and encoding.",
            "why": "Unicode and encoding is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Unicode and encoding in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const s = 'hi😀';\nconsole.log(s.length, [...s].length);\nconsole.log('A'.codePointAt(0), String.fromCodePoint(128512));",
            "solution": "const s = 'hi😀';\nconsole.log(s.length, [...s].length);\nconsole.log('A'.codePointAt(0), String.fromCodePoint(128512));\nconsole.log(encodeURIComponent('a b&c'));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Unicode and encoding.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Strings Hands-On Task",
          "goal": "Apply key concepts from Strings inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"Creating strings\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "const a = 'single', b = \"double\";\nconst c = `backtick`;\nconsole.log(a, b, c);\nconsole.log('line1\\nline2');\nconsole.log('It\\'s fine');",
          "expected": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
        },
        "quiz": [
          {
            "q": "When working with Strings in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using Creating strings.",
              "Mixing quote types without escaping, e.g. `'It's'`.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using Creating strings."
          },
          {
            "q": "Which concept was covered in \"Creating strings\"?",
            "options": [
              "Strings can use `'single'`, `\"double\"` or `` `backticks` ``.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—Creating strings teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "6. Arrays",
        "summary": "12 interactive lessons covering Arrays",
        "lessons": [
          {
            "title": "Creating arrays",
            "overview": "An array is an ordered list. Create one with a literal `[]`, `Array.from` or `new Array(n).fill(x)`. Items can be of mixed types, and `length` always reflects the highest index plus one.",
            "steps": [
              "Start with the core goal: An array is an ordered list. Create one with a literal `[]`, `Array.from` or `new Array(n).fill(x)`. Items can be of mixed types, and `length` always reflects the highest index plus one.",
              "Study the standard syntax pattern (`Creating arrays`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `new Array(3).map(...)`, which skips empty slots), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Creating arrays in Action",
                "lang": "JavaScript",
                "code": "const nums = [10, 20, 30];\nconsole.log(nums.length, nums[0], nums[nums.length - 1]);\nconsole.log(Array.from({ length: 3 }, (_, i) => i * 2));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const nums = [10, 20, 30];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(nums.length, nums[0], nums[nums.length - 1]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(Array.from({ length: 3 }, (_, i) => i * 2));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `new Array(3).map(...)`, which skips empty slots."
            ],
            "practice": "Create an array of the numbers 1 to 10 using `Array.from`, and a 3x3 grid of zeros.",
            "recap": "Creating arrays enables you to an array is an ordered list. Remember: Prefer clear const/let scoping and descriptive names when using Creating arrays.",
            "why": "Creating arrays is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Creating arrays in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const nums = [10, 20, 30];\nconsole.log(nums.length, nums[0], nums[nums.length - 1]);\nconsole.log(Array.from({ length: 3 }, (_, i) => i * 2));",
            "solution": "const nums = [10, 20, 30];\nconsole.log(nums.length, nums[0], nums[nums.length - 1]);\nconsole.log(Array.from({ length: 3 }, (_, i) => i * 2));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Creating arrays.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Indexing and updating",
            "overview": "Read with `arr[i]`, update with `arr[i] = v`. Reading beyond the end gives `undefined`; writing beyond it leaves holes. `at(-1)` reads from the end.",
            "steps": [
              "Start with the core goal: Read with `arr[i]`, update with `arr[i] = v`. Reading beyond the end gives `undefined`; writing beyond it leaves holes. `at(-1)` reads from the end.",
              "Study the standard syntax pattern (`Indexing and updating`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Setting `arr[arr.length + 5]`, which creates empty slots), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Indexing and updating in Action",
                "lang": "JavaScript",
                "code": "const a = ['x', 'y', 'z'];\na[1] = 'Y';\nconsole.log(a, a.indexOf('z'), a.includes('q'));\nconsole.log(a.at(-1));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const a = ['x', 'y', 'z'];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`a[1] = 'Y';`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`console.log(a, a.indexOf('z'), a.includes('q'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log(a.at(-1));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Setting `arr[arr.length + 5]`, which creates empty slots."
            ],
            "practice": "Replace the second item of an array and read the last item with `at(-1)`.",
            "recap": "Indexing and updating enables you to read with `arr[i]`, update with `arr[i] = v`. Remember: Prefer clear const/let scoping and descriptive names when using Indexing and updating.",
            "why": "Indexing and updating is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Indexing and updating in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const a = ['x', 'y', 'z'];\na[1] = 'Y';\nconsole.log(a, a.indexOf('z'), a.includes('q'));",
            "solution": "const a = ['x', 'y', 'z'];\na[1] = 'Y';\nconsole.log(a, a.indexOf('z'), a.includes('q'));\nconsole.log(a.at(-1));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Indexing and updating.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Array methods: push and pop",
            "overview": "`push` and `pop` work at the end of an array; `unshift` and `shift` at the start. All change the original array and return something: `push` returns the new length, `pop` returns the removed item.",
            "steps": [
              "Start with the core goal: `push` and `pop` work at the end of an array; `unshift` and `shift` at the start. All change the original array and return something: `push` returns the new length, `pop` returns the removed item.",
              "Study the standard syntax pattern (`Array methods: push and pop`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using the return value of `push` as if it were the array), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Array methods: push and pop in Action",
                "lang": "JavaScript",
                "code": "const a = [1, 2];\na.push(3);\nconsole.log(a);\nconsole.log(a.pop(), a);\na.unshift(0);\nconsole.log(a);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const a = [1, 2];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`a.push(3);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`console.log(a);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log(a.pop(), a);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`a.unshift(0);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`console.log(a);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using the return value of `push` as if it were the array."
            ],
            "practice": "Reverse a string using a stack built with `push` and `pop`.",
            "recap": "Array methods: push and pop enables you to `push` and `pop` work at the end of an array; `unshift` and `shift` at the start. Remember: Prefer clear const/let scoping and descriptive names when using Array methods: push and pop.",
            "why": "Array methods: push and pop is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Array methods: push and pop in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const a = [1, 2];\na.push(3);\nconsole.log(a);",
            "solution": "const a = [1, 2];\na.push(3);\nconsole.log(a);\nconsole.log(a.pop(), a);\na.unshift(0);\nconsole.log(a);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Array methods: push and pop.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "slice and splice",
            "overview": "The names are similar but the behaviour is different. `slice(start, end)` copies a section and leaves the original unchanged. `splice(start, deleteCount, ...items)` changes the original by removing and/or inserting items, and returns what it removed.",
            "steps": [
              "Start with the core goal: The names are similar but the behaviour is different. `slice(start, end)` copies a section and leaves the original unchanged. `splice(start, deleteCount, ...items)` changes the original by removing and/or inserting items, and returns what it removed.",
              "Study the standard syntax pattern (`slice and splice`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `splice` when you only want a copy. It modifies your data), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "slice and splice in Action",
                "lang": "JavaScript",
                "code": "const a = [1, 2, 3, 4, 5];\nconsole.log(a.slice(1, 3), a);\na.splice(1, 2, 'x');\nconsole.log(a);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const a = [1, 2, 3, 4, 5];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(a.slice(1, 3), a);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`a.splice(1, 2, 'x');`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.log(a);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `splice` when you only want a copy. It modifies your data."
            ],
            "practice": "Remove the middle item of `[1,2,3,4,5]` with `splice`, then do the same without mutating using `slice` and spread.",
            "recap": "slice and splice enables you to the names are similar but the behaviour is different. Remember: Prefer clear const/let scoping and descriptive names when using slice and splice.",
            "why": "slice and splice is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying slice and splice in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const a = [1, 2, 3, 4, 5];\nconsole.log(a.slice(1, 3), a);\na.splice(1, 2, 'x');",
            "solution": "const a = [1, 2, 3, 4, 5];\nconsole.log(a.slice(1, 3), a);\na.splice(1, 2, 'x');\nconsole.log(a);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using slice and splice.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "forEach",
            "overview": "`forEach` calls a function for each item, giving you `(item, index, array)`. It returns `undefined`, so it is only for side effects like logging or updating the page.",
            "steps": [
              "Start with the core goal: `forEach` calls a function for each item, giving you `(item, index, array)`. It returns `undefined`, so it is only for side effects like logging or updating the page.",
              "Study the standard syntax pattern (`forEach`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `await` inside `forEach` and expecting it to wait), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "forEach in Action",
                "lang": "JavaScript",
                "code": "['a', 'b'].forEach((item, index) => {\n  console.log(index, item);\n});",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`['a', 'b'].forEach((item, index) => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`console.log(index, item);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`});`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Using `await` inside `forEach` and expecting it to wait."
            ],
            "practice": "Print each item with its number, then rewrite the loop with `for...of` and `break` on a condition.",
            "recap": "forEach enables you to `foreach` calls a function for each item, giving you `(item, index, array)`. Remember: Prefer clear const/let scoping and descriptive names when using forEach.",
            "why": "forEach is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying forEach in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "['a', 'b'].forEach((item, index) => {\n  console.log(index, item);\n});",
            "solution": "['a', 'b'].forEach((item, index) => {\n  console.log(index, item);\n});",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using forEach.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "map",
            "overview": "`map` creates a new array by transforming each item with a callback. The result always has the same length as the original, and the original is not changed.",
            "steps": [
              "Start with the core goal: `map` creates a new array by transforming each item with a callback. The result always has the same length as the original, and the original is not changed.",
              "Study the standard syntax pattern (`map`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`[2, 4, 6]`).",
              "Avoid common pitfalls (Using `map` just to loop, ignoring the result. Use `forEach`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "map in Action",
                "lang": "JavaScript",
                "code": "const numbers = [1, 2, 3];\nconst doubled = numbers.map(n => n * 2);\nconsole.log(doubled);",
                "output": "[2, 4, 6]",
                "lineByLine": [
                  "Line 1 (`const numbers = [1, 2, 3];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const doubled = numbers.map(n => n * 2);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(doubled);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `map` just to loop, ignoring the result. Use `forEach`."
            ],
            "practice": "Turn an array of users into an array of their names, then into `<li>` strings.",
            "recap": "map enables you to `map` creates a new array by transforming each item with a callback. Remember: Prefer clear const/let scoping and descriptive names when using map.",
            "why": "map is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying map in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const numbers = [1, 2, 3];\nconst doubled = numbers.map(n => n * 2);\nconsole.log(doubled);",
            "solution": "const numbers = [1, 2, 3];\nconst doubled = numbers.map(n => n * 2);\nconsole.log(doubled);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using map.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "filter",
            "overview": "`filter` keeps items for which the callback returns a truthy value and returns a new, shorter (or equal) array. The original stays unchanged.",
            "steps": [
              "Start with the core goal: `filter` keeps items for which the callback returns a truthy value and returns a new, shorter (or equal) array. The original stays unchanged.",
              "Study the standard syntax pattern (`filter`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`[2, 4]`).",
              "Avoid common pitfalls (Returning the item instead of a boolean, which keeps falsy items out unexpectedly), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "filter in Action",
                "lang": "JavaScript",
                "code": "const numbers = [1, 2, 3, 4];\nconst even = numbers.filter(n => n % 2 === 0);\nconsole.log(even);",
                "output": "[2, 4]",
                "lineByLine": [
                  "Line 1 (`const numbers = [1, 2, 3, 4];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const even = numbers.filter(n => n % 2 === 0);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(even);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Returning the item instead of a boolean, which keeps falsy items out unexpectedly."
            ],
            "practice": "From a list of numbers keep the even ones that are greater than 10.",
            "recap": "filter enables you to `filter` keeps items for which the callback returns a truthy value and returns a new, shorter (or equal) array. Remember: Prefer clear const/let scoping and descriptive names when using filter.",
            "why": "filter is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying filter in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const numbers = [1, 2, 3, 4];\nconst even = numbers.filter(n => n % 2 === 0);\nconsole.log(even);",
            "solution": "const numbers = [1, 2, 3, 4];\nconst even = numbers.filter(n => n % 2 === 0);\nconsole.log(even);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using filter.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "find and findIndex",
            "overview": "`find` returns the first item whose callback returns true, or `undefined`. `findIndex` returns its position, or `-1`. They stop at the first match, so they're efficient. `some` and `every` return booleans.",
            "steps": [
              "Start with the core goal: `find` returns the first item whose callback returns true, or `undefined`. `findIndex` returns its position, or `-1`. They stop at the first match, so they're efficient. `some` and `every` return booleans.",
              "Study the standard syntax pattern (`find and findIndex`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `filter(...)[0]` instead of `find`, which processes the whole array), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "find and findIndex in Action",
                "lang": "JavaScript",
                "code": "const users = [{ id: 1, n: 'Ana' }, { id: 2, n: 'Raj' }];\nconsole.log(users.find(u => u.id === 2));\nconsole.log(users.findIndex(u => u.id === 9));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const users = [{ id: 1, n: 'Ana' }, { id: 2, n: 'Raj' }];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(users.find(u => u.id === 2));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(users.findIndex(u => u.id === 9));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `filter(...)[0]` instead of `find`, which processes the whole array."
            ],
            "practice": "Find the first user older than 30, and check whether every user has an email.",
            "recap": "find and findIndex enables you to `find` returns the first item whose callback returns true, or `undefined`. Remember: Prefer clear const/let scoping and descriptive names when using find and findIndex.",
            "why": "find and findIndex is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying find and findIndex in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const users = [{ id: 1, n: 'Ana' }, { id: 2, n: 'Raj' }];\nconsole.log(users.find(u => u.id === 2));\nconsole.log(users.findIndex(u => u.id === 9));",
            "solution": "const users = [{ id: 1, n: 'Ana' }, { id: 2, n: 'Raj' }];\nconsole.log(users.find(u => u.id === 2));\nconsole.log(users.findIndex(u => u.id === 9));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using find and findIndex.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "reduce",
            "overview": "`reduce` folds an array into a single value. The callback receives an accumulator and the current item, and returns the new accumulator. The second argument is the starting value.",
            "steps": [
              "Start with the core goal: `reduce` folds an array into a single value. The callback receives an accumulator and the current item, and returns the new accumulator. The second argument is the starting value.",
              "Study the standard syntax pattern (`reduce`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`9`).",
              "Avoid common pitfalls (Forgetting the initial value, which breaks on empty arrays), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "reduce in Action",
                "lang": "JavaScript",
                "code": "const numbers = [2, 3, 4];\nconst total = numbers.reduce((sum, n) => sum + n, 0);\nconsole.log(total);",
                "output": "9",
                "lineByLine": [
                  "Line 1 (`const numbers = [2, 3, 4];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const total = numbers.reduce((sum, n) => sum + n, 0);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(total);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting the initial value, which breaks on empty arrays."
            ],
            "practice": "Count how often each letter appears in a word using `reduce`.",
            "recap": "reduce enables you to `reduce` folds an array into a single value. Remember: Prefer clear const/let scoping and descriptive names when using reduce.",
            "why": "reduce is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying reduce in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const numbers = [2, 3, 4];\nconst total = numbers.reduce((sum, n) => sum + n, 0);\nconsole.log(total);",
            "solution": "const numbers = [2, 3, 4];\nconst total = numbers.reduce((sum, n) => sum + n, 0);\nconsole.log(total);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using reduce.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "sort and reverse",
            "overview": "`sort()` changes the array in place and, by default, compares items as strings, so `[10, 9, 1].sort()` gives `[1, 10, 9]`. For numbers, pass a compare function: negative means `a` comes first, positive means `b` comes first.",
            "steps": [
              "Start with the core goal: `sort()` changes the array in place and, by default, compares items as strings, so `[10, 9, 1].sort()` gives `[1, 10, 9]`. For numbers, pass a compare function: negative means `a` comes first, positive means `b` comes first.",
              "Study the standard syntax pattern (`sort and reverse`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Forgetting the compare function and sorting numbers alphabetically), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "sort and reverse in Action",
                "lang": "JavaScript",
                "code": "const n = [10, 9, 1];\nconsole.log([...n].sort());\nconsole.log([...n].sort((a, b) => a - b));\nconsole.log([...n].reverse());",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const n = [10, 9, 1];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log([...n].sort());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log([...n].sort((a, b) => a - b));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log([...n].reverse());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting the compare function and sorting numbers alphabetically."
            ],
            "practice": "Sort an array of people by age, then by name for equal ages, without changing the original array.",
            "recap": "sort and reverse enables you to `sort()` changes the array in place and, by default, compares items as strings, so `[10, 9, 1]. Remember: Prefer clear const/let scoping and descriptive names when using sort and reverse.",
            "why": "sort and reverse is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying sort and reverse in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const n = [10, 9, 1];\nconsole.log([...n].sort());\nconsole.log([...n].sort((a, b) => a - b));",
            "solution": "const n = [10, 9, 1];\nconsole.log([...n].sort());\nconsole.log([...n].sort((a, b) => a - b));\nconsole.log([...n].reverse());",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using sort and reverse.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Array destructuring",
            "overview": "Array destructuring assigns by position: `const [a, b] = arr`. Skip items with extra commas, give defaults with `=`, and collect the rest with `...rest`.",
            "steps": [
              "Start with the core goal: Array destructuring assigns by position: `const [a, b] = arr`. Skip items with extra commas, give defaults with `=`, and collect the rest with `...rest`.",
              "Study the standard syntax pattern (`Array destructuring`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Assuming a value exists at that index. Add defaults for safety), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Array destructuring in Action",
                "lang": "JavaScript",
                "code": "const [first, , third = 'none'] = ['x', 'y'];\nconsole.log(first, third);\nlet p = 1, q = 2;\n[p, q] = [q, p];\nconsole.log(p, q);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const [first, , third = 'none'] = ['x', 'y'];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(first, third);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`let p = 1, q = 2;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`[p, q] = [q, p];`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`console.log(p, q);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Assuming a value exists at that index. Add defaults for safety."
            ],
            "practice": "Swap two variables, then take the first two items and the rest of an array.",
            "recap": "Array destructuring enables you to array destructuring assigns by position: `const [a, b] = arr`. Remember: Prefer clear const/let scoping and descriptive names when using Array destructuring.",
            "why": "Array destructuring is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Array destructuring in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const [first, , third = 'none'] = ['x', 'y'];\nconsole.log(first, third);\nlet p = 1, q = 2;",
            "solution": "const [first, , third = 'none'] = ['x', 'y'];\nconsole.log(first, third);\nlet p = 1, q = 2;\n[p, q] = [q, p];\nconsole.log(p, q);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Array destructuring.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Spread and rest with arrays",
            "overview": "Spread expands an array in place: `[...a, ...b]` merges, `[...a]` copies. Rest collects leftovers in destructuring or parameters: `const [first, ...rest] = arr`.",
            "steps": [
              "Start with the core goal: Spread expands an array in place: `[...a, ...b]` merges, `[...a]` copies. Rest collects leftovers in destructuring or parameters: `const [first, ...rest] = arr`.",
              "Study the standard syntax pattern (`Spread and rest with arrays`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Expecting a deep copy from `[...arr]`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Spread and rest with arrays in Action",
                "lang": "JavaScript",
                "code": "const a = [1, 2], b = [...a, 3];\nconst [head, ...tail] = b;\nconsole.log(b, head, tail);\nconst copy = [...a]; copy.push(9);\nconsole.log(a, copy);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const a = [1, 2], b = [...a, 3];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const [head, ...tail] = b;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(b, head, tail);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`const copy = [...a]; copy.push(9);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`console.log(a, copy);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Expecting a deep copy from `[...arr]`."
            ],
            "practice": "Merge two arrays, then split the first item from the rest.",
            "recap": "Spread and rest with arrays enables you to spread expands an array in place: `[. Remember: Prefer clear const/let scoping and descriptive names when using Spread and rest with arrays.",
            "why": "Spread and rest with arrays is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Spread and rest with arrays in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const a = [1, 2], b = [...a, 3];\nconst [head, ...tail] = b;\nconsole.log(b, head, tail);",
            "solution": "const a = [1, 2], b = [...a, 3];\nconst [head, ...tail] = b;\nconsole.log(b, head, tail);\nconst copy = [...a]; copy.push(9);\nconsole.log(a, copy);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Spread and rest with arrays.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Arrays Hands-On Task",
          "goal": "Apply key concepts from Arrays inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"Creating arrays\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "const nums = [10, 20, 30];\nconsole.log(nums.length, nums[0], nums[nums.length - 1]);\nconsole.log(Array.from({ length: 3 }, (_, i) => i * 2));",
          "expected": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
        },
        "quiz": [
          {
            "q": "When working with Arrays in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using Creating arrays.",
              "Using `new Array(3).map(...)`, which skips empty slots.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using Creating arrays."
          },
          {
            "q": "Which concept was covered in \"Creating arrays\"?",
            "options": [
              "An array is an ordered list.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—Creating arrays teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "7. Objects",
        "summary": "7 interactive lessons covering Objects",
        "lessons": [
          {
            "title": "Object literals and properties",
            "overview": "An object groups related values under names. Add or change properties by assignment, remove them with `delete`, and test with `in` or `hasOwn`. Property names are strings (or symbols).",
            "steps": [
              "Start with the core goal: An object groups related values under names. Add or change properties by assignment, remove them with `delete`, and test with `in` or `hasOwn`. Property names are strings (or symbols).",
              "Study the standard syntax pattern (`Object literals and properties`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Thinking `const obj` makes the object immutable), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Object literals and properties in Action",
                "lang": "JavaScript",
                "code": "const car = { brand: 'Tata', year: 2022 };\ncar.color = 'blue';\ndelete car.year;\nconsole.log(car);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const car = { brand: 'Tata', year: 2022 };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`car.color = 'blue';`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`delete car.year;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.log(car);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Thinking `const obj` makes the object immutable."
            ],
            "practice": "Create a `book` object, add a property, delete one and check with `'title' in book`.",
            "recap": "Object literals and properties enables you to an object groups related values under names. Remember: Prefer clear const/let scoping and descriptive names when using Object literals and properties.",
            "why": "Object literals and properties is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Object literals and properties in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const car = { brand: 'Tata', year: 2022 };\ncar.color = 'blue';\ndelete car.year;",
            "solution": "const car = { brand: 'Tata', year: 2022 };\ncar.color = 'blue';\ndelete car.year;\nconsole.log(car);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Object literals and properties.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Accessing properties",
            "overview": "Dot notation (`obj.name`) is for fixed names; bracket notation (`obj[key]`) is for dynamic names or ones with spaces/symbols. Missing properties give `undefined`.",
            "steps": [
              "Start with the core goal: Dot notation (`obj.name`) is for fixed names; bracket notation (`obj[key]`) is for dynamic names or ones with spaces/symbols. Missing properties give `undefined`.",
              "Study the standard syntax pattern (`Accessing properties`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `obj.key` when `key` is a variable), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Accessing properties in Action",
                "lang": "JavaScript",
                "code": "const o = { name: 'Asha', 'home town': 'Chittoor' };\nconst key = 'name';\nconsole.log(o.name, o[key], o['home town']);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const o = { name: 'Asha', 'home town': 'Chittoor' };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const key = 'name';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(o.name, o[key], o['home town']);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `obj.key` when `key` is a variable."
            ],
            "practice": "Read a property using a variable name and a name containing a space.",
            "recap": "Accessing properties enables you to dot notation (`obj. Remember: Prefer clear const/let scoping and descriptive names when using Accessing properties.",
            "why": "Accessing properties is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Accessing properties in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const o = { name: 'Asha', 'home town': 'Chittoor' };\nconst key = 'name';\nconsole.log(o.name, o[key], o['home town']);",
            "solution": "const o = { name: 'Asha', 'home town': 'Chittoor' };\nconst key = 'name';\nconsole.log(o.name, o[key], o['home town']);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Accessing properties.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Methods and this",
            "overview": "A method is a function stored on an object. When you call `obj.method()`, JavaScript sets `this` to `obj`, so the method can read and change the object's own data.",
            "steps": [
              "Start with the core goal: A method is a function stored on an object. When you call `obj.method()`, JavaScript sets `this` to `obj`, so the method can read and change the object's own data.",
              "Study the standard syntax pattern (`Methods and this`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Passing `obj.method` as a callback and getting `undefined` for `this`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Methods and this in Action",
                "lang": "JavaScript",
                "code": "const user = {\n  name: 'Asha',\n  hi() { return 'Hi ' + this.name; }\n};\nconsole.log(user.hi());",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const user = {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`name: 'Asha',`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`hi() { return 'Hi ' + this.name; }`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`};`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`console.log(user.hi());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Passing `obj.method` as a callback and getting `undefined` for `this`."
            ],
            "practice": "Create a `counter` object with `count` and `inc()`. Then pass `counter.inc` to `setTimeout` and fix it with `bind`.",
            "recap": "Methods and this enables you to a method is a function stored on an object. Remember: Prefer clear const/let scoping and descriptive names when using Methods and this.",
            "why": "Methods and this is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Methods and this in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const user = {\n  name: 'Asha',\n  hi() { return 'Hi ' + this.name; }",
            "solution": "const user = {\n  name: 'Asha',\n  hi() { return 'Hi ' + this.name; }\n};\nconsole.log(user.hi());",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Methods and this.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Nested objects",
            "overview": "Objects can hold objects and arrays, such as `user.address.city` or `user.orders[0].total`. Chain accesses, using `?.` where parts may be missing, and destructure deep values: `const { address: { city } } = user`.",
            "steps": [
              "Start with the core goal: Objects can hold objects and arrays, such as `user.address.city` or `user.orders[0].total`. Chain accesses, using `?.` where parts may be missing, and destructure deep values: `const { address: { city } } = user`.",
              "Study the standard syntax pattern (`Nested objects`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Changing a nested object in a 'copy' and altering the original), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Nested objects in Action",
                "lang": "JavaScript",
                "code": "const user = { name: 'Asha', address: { city: 'Chittoor', geo: { lat: 13.2 } }, tags: ['a', 'b'] };\nconsole.log(user.address.geo.lat, user.tags[1]);\nconst { address: { city } } = user;\nconsole.log(city, user.job?.title);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const user = { name: 'Asha', address: { city: 'Chittoor', geo: { lat: 13.2 } }, tags: ['a', 'b'] };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(user.address.geo.lat, user.tags[1]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`const { address: { city } } = user;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`console.log(city, user.job?.title);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Changing a nested object in a 'copy' and altering the original."
            ],
            "practice": "Update a nested value immutably using spread at each level.",
            "recap": "Nested objects enables you to objects can hold objects and arrays, such as `user. Remember: Prefer clear const/let scoping and descriptive names when using Nested objects.",
            "why": "Nested objects is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Nested objects in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const user = { name: 'Asha', address: { city: 'Chittoor', geo: { lat: 13.2 } }, tags: ['a', 'b'] };\nconsole.log(user.address.geo.lat, user.tags[1]);\nconst { address: { city } } = user;",
            "solution": "const user = { name: 'Asha', address: { city: 'Chittoor', geo: { lat: 13.2 } }, tags: ['a', 'b'] };\nconsole.log(user.address.geo.lat, user.tags[1]);\nconst { address: { city } } = user;\nconsole.log(city, user.job?.title);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Nested objects.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Object.keys, values, entries",
            "overview": "These static methods turn objects into arrays so you can use array tools. `keys` gives names, `values` gives values and `entries` gives `[key, value]` pairs. `Object.fromEntries` converts pairs back to an object.",
            "steps": [
              "Start with the core goal: These static methods turn objects into arrays so you can use array tools. `keys` gives names, `values` gives values and `entries` gives `[key, value]` pairs. `Object.fromEntries` converts pairs back to an object.",
              "Study the standard syntax pattern (`Object.keys, values, entries`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Looping with `for...in`, which also visits inherited properties), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Object.keys, values, entries in Action",
                "lang": "JavaScript",
                "code": "const o = { a: 1, b: 2 };\nconsole.log(Object.keys(o));\nconsole.log(Object.values(o));\nfor (const [k, v] of Object.entries(o)) console.log(k, v);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const o = { a: 1, b: 2 };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(Object.keys(o));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(Object.values(o));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`for (const [k, v] of Object.entries(o)) console.log(k, v);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Looping with `for...in`, which also visits inherited properties."
            ],
            "practice": "Double every value in `{ a: 1, b: 2, c: 3 }` using `entries` and `fromEntries`.",
            "recap": "Object.keys, values, entries enables you to these static methods turn objects into arrays so you can use array tools. Remember: Prefer clear const/let scoping and descriptive names when using Object.keys, values, entries.",
            "why": "Object.keys, values, entries is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Object.keys, values, entries in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const o = { a: 1, b: 2 };\nconsole.log(Object.keys(o));\nconsole.log(Object.values(o));",
            "solution": "const o = { a: 1, b: 2 };\nconsole.log(Object.keys(o));\nconsole.log(Object.values(o));\nfor (const [k, v] of Object.entries(o)) console.log(k, v);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Object.keys, values, entries.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Object destructuring",
            "overview": "Object destructuring reads properties by name: `const { a, b } = obj`. Rename with `a: x`, default with `a = 1`, go deeper with nesting and gather leftovers with `...rest`.",
            "steps": [
              "Start with the core goal: Object destructuring reads properties by name: `const { a, b } = obj`. Rename with `a: x`, default with `a = 1`, go deeper with nesting and gather leftovers with `...rest`.",
              "Study the standard syntax pattern (`Object destructuring`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Destructuring from `undefined`. Provide `= {}` as a fallback), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Object destructuring in Action",
                "lang": "JavaScript",
                "code": "const user = { name: 'Asha', age: 25 };\nconst { name, age: years, role = 'guest' } = user;\nconsole.log(name, years, role);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const user = { name: 'Asha', age: 25 };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const { name, age: years, role = 'guest' } = user;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(name, years, role);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Destructuring from `undefined`. Provide `= {}` as a fallback."
            ],
            "practice": "Write a function taking `{ name, role = 'user', tags = [] }` and returning a summary string.",
            "recap": "Object destructuring enables you to object destructuring reads properties by name: `const { a, b } = obj`. Remember: Prefer clear const/let scoping and descriptive names when using Object destructuring.",
            "why": "Object destructuring is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Object destructuring in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const user = { name: 'Asha', age: 25 };\nconst { name, age: years, role = 'guest' } = user;\nconsole.log(name, years, role);",
            "solution": "const user = { name: 'Asha', age: 25 };\nconst { name, age: years, role = 'guest' } = user;\nconsole.log(name, years, role);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Object destructuring.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Object copying",
            "overview": "Objects are stored by reference. `const b = a` doesn't copy anything; both names point to the same object, so changing one changes the other.",
            "steps": [
              "Start with the core goal: Objects are stored by reference. `const b = a` doesn't copy anything; both names point to the same object, so changing one changes the other.",
              "Study the standard syntax pattern (`Object copying`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using spread and assuming nested objects were copied too), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Object copying in Action",
                "lang": "JavaScript",
                "code": "const a = { x: 1, nested: { y: 2 } };\nconst shallow = { ...a };\nconst deep = structuredClone(a);\na.nested.y = 99;\nconsole.log(shallow.nested.y, deep.nested.y);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const a = { x: 1, nested: { y: 2 } };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const shallow = { ...a };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`const deep = structuredClone(a);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`a.nested.y = 99;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`console.log(shallow.nested.y, deep.nested.y);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using spread and assuming nested objects were copied too."
            ],
            "practice": "Copy an object with a nested array three ways (assignment, spread, structuredClone), mutate the nested array, and compare.",
            "recap": "Object copying enables you to objects are stored by reference. Remember: Prefer clear const/let scoping and descriptive names when using Object copying.",
            "why": "Object copying is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Object copying in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const a = { x: 1, nested: { y: 2 } };\nconst shallow = { ...a };\nconst deep = structuredClone(a);",
            "solution": "const a = { x: 1, nested: { y: 2 } };\nconst shallow = { ...a };\nconst deep = structuredClone(a);\na.nested.y = 99;\nconsole.log(shallow.nested.y, deep.nested.y);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Object copying.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Objects Hands-On Task",
          "goal": "Apply key concepts from Objects inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"Object literals and properties\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "const car = { brand: 'Tata', year: 2022 };\ncar.color = 'blue';\ndelete car.year;\nconsole.log(car);",
          "expected": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
        },
        "quiz": [
          {
            "q": "When working with Objects in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using Object literals and properties.",
              "Thinking `const obj` makes the object immutable.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using Object literals and properties."
          },
          {
            "q": "Which concept was covered in \"Object literals and properties\"?",
            "options": [
              "An object groups related values under names.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—Object literals and properties teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "8. Functions",
        "summary": "11 interactive lessons covering Functions",
        "lessons": [
          {
            "title": "Function declarations",
            "overview": "A declaration starts with `function name(params)`. It is hoisted, so you can call it before its definition. Declarations describe reusable steps: give them one clear job and a verb name like `calculateTotal`.",
            "steps": [
              "Start with the core goal: A declaration starts with `function name(params)`. It is hoisted, so you can call it before its definition. Declarations describe reusable steps: give them one clear job and a verb name like `calculateTotal`.",
              "Study the standard syntax pattern (`Function declarations`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Forgetting `return` and getting `undefined`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Function declarations in Action",
                "lang": "JavaScript",
                "code": "console.log(add(2, 3));\nfunction add(a, b) {\n  return a + b;\n}",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log(add(2, 3));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`function add(a, b) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return a + b;`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting `return` and getting `undefined`."
            ],
            "practice": "Write `average(numbers)` handling an empty array safely.",
            "recap": "Function declarations enables you to a declaration starts with `function name(params)`. Remember: Prefer clear const/let scoping and descriptive names when using Function declarations.",
            "why": "Function declarations is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Function declarations in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log(add(2, 3));\nfunction add(a, b) {\n  return a + b;",
            "solution": "console.log(add(2, 3));\nfunction add(a, b) {\n  return a + b;\n}",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Function declarations.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Function expressions",
            "overview": "A function expression creates a function as a value, usually stored in a variable: `const f = function () {}`. Unlike declarations it's not hoisted, so it can only be used after its line.",
            "steps": [
              "Start with the core goal: A function expression creates a function as a value, usually stored in a variable: `const f = function () {}`. Unlike declarations it's not hoisted, so it can only be used after its line.",
              "Study the standard syntax pattern (`Function expressions`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Calling an expression before defining it), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Function expressions in Action",
                "lang": "JavaScript",
                "code": "const square = function (n) {\n  return n * n;\n};\nconsole.log(square(4));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const square = function (n) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`return n * n;`): Sends the computed result back cleanly to the caller.",
                  "Line 3 (`};`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.log(square(4));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Calling an expression before defining it."
            ],
            "practice": "Store three math functions in an object and call them by name.",
            "recap": "Function expressions enables you to a function expression creates a function as a value, usually stored in a variable: `const f = function () {}`. Remember: Prefer clear const/let scoping and descriptive names when using Function expressions.",
            "why": "Function expressions is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Function expressions in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const square = function (n) {\n  return n * n;\n};",
            "solution": "const square = function (n) {\n  return n * n;\n};\nconsole.log(square(4));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Function expressions.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Arrow functions",
            "overview": "Arrow functions are a shorter syntax: `(a, b) => a + b`. With one parameter parentheses are optional, and with a single expression the `return` is implicit. Returning an object literal needs parentheses: `() => ({ a: 1 })`.",
            "steps": [
              "Start with the core goal: Arrow functions are a shorter syntax: `(a, b) => a + b`. With one parameter parentheses are optional, and with a single expression the `return` is implicit. Returning an object literal needs parentheses: `() => ({ a: 1 })`.",
              "Study the standard syntax pattern (`Arrow functions`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`8`).",
              "Avoid common pitfalls (Using an arrow function as an object method that relies on `this`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Arrow functions in Action",
                "lang": "JavaScript",
                "code": "const double = number => number * 2;\nconsole.log(double(4));",
                "output": "8",
                "lineByLine": [
                  "Line 1 (`const double = number => number * 2;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(double(4));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using an arrow function as an object method that relies on `this`."
            ],
            "practice": "Rewrite three normal functions as arrows, one returning an object.",
            "recap": "Arrow functions enables you to arrow functions are a shorter syntax: `(a, b) => a + b`. Remember: Prefer clear const/let scoping and descriptive names when using Arrow functions.",
            "why": "Arrow functions is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Arrow functions in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const double = number => number * 2;\nconsole.log(double(4));",
            "solution": "const double = number => number * 2;\nconsole.log(double(4));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Arrow functions.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Parameters and return",
            "overview": "Parameters are placeholders; arguments are the actual values you pass. Missing arguments are `undefined`. `return` ends the function and gives back a value; without it you get `undefined`.",
            "steps": [
              "Start with the core goal: Parameters are placeholders; arguments are the actual values you pass. Missing arguments are `undefined`. `return` ends the function and gives back a value; without it you get `undefined`.",
              "Study the standard syntax pattern (`Parameters and return`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Writing code after `return`, which never runs), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Parameters and return in Action",
                "lang": "JavaScript",
                "code": "function area(w, h) {\n  return w * h;\n}\nfunction noReturn() {}\nconsole.log(area(3, 4), noReturn());",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`function area(w, h) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`return w * h;`): Sends the computed result back cleanly to the caller.",
                  "Line 3 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`function noReturn() {}`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`console.log(area(3, 4), noReturn());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Writing code after `return`, which never runs."
            ],
            "practice": "Write `minMax(arr)` returning an object with `min` and `max`.",
            "recap": "Parameters and return enables you to parameters are placeholders; arguments are the actual values you pass. Remember: Prefer clear const/let scoping and descriptive names when using Parameters and return.",
            "why": "Parameters and return is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Parameters and return in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "function area(w, h) {\n  return w * h;\n}",
            "solution": "function area(w, h) {\n  return w * h;\n}\nfunction noReturn() {}\nconsole.log(area(3, 4), noReturn());",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Parameters and return.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Default parameters",
            "overview": "Default values apply only when the argument is `undefined` (not `null`, `0` or `''`). They can use earlier parameters and even call functions.",
            "steps": [
              "Start with the core goal: Default values apply only when the argument is `undefined` (not `null`, `0` or `''`). They can use earlier parameters and even call functions.",
              "Study the standard syntax pattern (`Default parameters`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Expecting a default to apply when `null` is passed), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Default parameters in Action",
                "lang": "JavaScript",
                "code": "function greet(name = 'friend') {\n  return `Hi, ${name}`;\n}\nconsole.log(greet());\nconsole.log(greet('Ravi'));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`function greet(name = 'friend') {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`return `Hi, ${name}`;`): Sends the computed result back cleanly to the caller.",
                  "Line 3 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.log(greet());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`console.log(greet('Ravi'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Expecting a default to apply when `null` is passed."
            ],
            "practice": "Write `makeUser(name, role = 'guest', created = new Date())` and test with missing and `null` arguments.",
            "recap": "Default parameters enables you to default values apply only when the argument is `undefined` (not `null`, `0` or `''`). Remember: Prefer clear const/let scoping and descriptive names when using Default parameters.",
            "why": "Default parameters is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Default parameters in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "function greet(name = 'friend') {\n  return `Hi, ${name}`;\n}",
            "solution": "function greet(name = 'friend') {\n  return `Hi, ${name}`;\n}\nconsole.log(greet());\nconsole.log(greet('Ravi'));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Default parameters.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Rest parameters",
            "overview": "`...args` collects all remaining arguments into a real array. It must be last. This lets functions accept any number of inputs, like `sum(1, 2, 3)`.",
            "steps": [
              "Start with the core goal: `...args` collects all remaining arguments into a real array. It must be last. This lets functions accept any number of inputs, like `sum(1, 2, 3)`.",
              "Study the standard syntax pattern (`Rest parameters`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Putting the rest parameter before others, which is a syntax error), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Rest parameters in Action",
                "lang": "JavaScript",
                "code": "function sum(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconsole.log(sum(1, 2, 3, 4));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`function sum(...nums) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`return nums.reduce((a, b) => a + b, 0);`): Sends the computed result back cleanly to the caller.",
                  "Line 3 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.log(sum(1, 2, 3, 4));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Putting the rest parameter before others, which is a syntax error."
            ],
            "practice": "Write `maxOf(...nums)` and call it with an array using spread.",
            "recap": "Rest parameters enables you to `. Remember: Prefer clear const/let scoping and descriptive names when using Rest parameters.",
            "why": "Rest parameters is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Rest parameters in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "function sum(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}",
            "solution": "function sum(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconsole.log(sum(1, 2, 3, 4));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Rest parameters.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Callbacks",
            "overview": "A callback is just a function you hand to other code so it can call you back at the right moment: after a click, after a timer, after each array item. Callbacks can be synchronous (`forEach`) or asynchronous (`setTimeout`).",
            "steps": [
              "Start with the core goal: A callback is just a function you hand to other code so it can call you back at the right moment: after a click, after a timer, after each array item. Callbacks can be synchronous (`forEach`) or asynchronous (`setTimeout`).",
              "Study the standard syntax pattern (`Callbacks`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Calling the callback immediately with parentheses: `setTimeout(run(), 100)` runs it now. Pass `run` or `() => run()`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Callbacks in Action",
                "lang": "JavaScript",
                "code": "function repeat(n, action) {\n  for (let i = 0; i < n; i++) action(i);\n}\nrepeat(3, i => console.log('call', i));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`function repeat(n, action) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`for (let i = 0; i < n; i++) action(i);`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`repeat(3, i => console.log('call', i));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Calling the callback immediately with parentheses: `setTimeout(run(), 100)` runs it now. Pass `run` or `() => run()`."
            ],
            "practice": "Write `retry(fn, times)` that calls `fn` up to `times` times until it doesn't throw.",
            "recap": "Callbacks enables you to a callback is just a function you hand to other code so it can call you back at the right moment: after a click, after a timer, after each array item. Remember: Prefer clear const/let scoping and descriptive names when using Callbacks.",
            "why": "Callbacks is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Callbacks in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "function repeat(n, action) {\n  for (let i = 0; i < n; i++) action(i);\n}",
            "solution": "function repeat(n, action) {\n  for (let i = 0; i < n; i++) action(i);\n}\nrepeat(3, i => console.log('call', i));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Callbacks.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Scope",
            "overview": "Scope decides where a variable can be seen. There are three levels: global (everywhere), function (inside one function) and block (inside `{}`). `let` and `const` respect blocks; `var` only respects functions.",
            "steps": [
              "Start with the core goal: Scope decides where a variable can be seen. There are three levels: global (everywhere), function (inside one function) and block (inside `{}`). `let` and `const` respect blocks; `var` only respects functions.",
              "Study the standard syntax pattern (`Scope`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Declaring a variable inside an `if` with `var` and expecting it to stay inside the block. It leaks to the whole function), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Scope in Action",
                "lang": "JavaScript",
                "code": "const g = 'global';\nfunction f() {\n  const local = 'local';\n  if (true) { let block = 'block'; }\n  return g + ' ' + local + ' ' + typeof block;\n}\nconsole.log(f());",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const g = 'global';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`function f() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`const local = 'local';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`if (true) { let block = 'block'; }`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 5 (`return g + ' ' + local + ' ' + typeof block;`): Sends the computed result back cleanly to the caller.",
                  "Line 6 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Declaring a variable inside an `if` with `var` and expecting it to stay inside the block. It leaks to the whole function."
            ],
            "practice": "Declare the same name in three nested scopes and log it at each level to see which value wins (shadowing).",
            "recap": "Scope enables you to scope decides where a variable can be seen. Remember: Prefer clear const/let scoping and descriptive names when using Scope.",
            "why": "Scope is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Scope in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const g = 'global';\nfunction f() {\n  const local = 'local';",
            "solution": "const g = 'global';\nfunction f() {\n  const local = 'local';\n  if (true) { let block = 'block'; }\n  return g + ' ' + local + ' ' + typeof block;\n}\nconsole.log(f());",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Scope.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Closures",
            "overview": "A closure is a function bundled together with the variables from the place where it was created. Normally a function's local variables disappear when it finishes. But if an inner function still refers to them, JavaScript keeps them alive.",
            "steps": [
              "Start with the core goal: A closure is a function bundled together with the variables from the place where it was created. Normally a function's local variables disappear when it finishes. But if an inner function still refers to them, JavaScript keeps them alive.",
              "Study the standard syntax pattern (`Closures`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Creating functions in a loop with `var`: every function shares the same variable, so they all see its final value. Use `let`, which creates a new variable per iteration), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Closures in Action",
                "lang": "JavaScript",
                "code": "function counter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = counter();\nconsole.log(next(), next(), next());",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`function counter() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`let count = 0;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return () => ++count;`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`const next = counter();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 6 (`console.log(next(), next(), next());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Creating functions in a loop with `var`: every function shares the same variable, so they all see its final value. Use `let`, which creates a new variable per iteration."
            ],
            "practice": "Write `makeAdder(n)` that returns a function adding `n` to its argument. Then build a `bankAccount()` closure with private `balance` and `deposit`/`getBalance` functions.",
            "recap": "Closures enables you to a closure is a function bundled together with the variables from the place where it was created. Remember: Prefer clear const/let scoping and descriptive names when using Closures.",
            "why": "Closures is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Closures in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "function counter() {\n  let count = 0;\n  return () => ++count;",
            "solution": "function counter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = counter();\nconsole.log(next(), next(), next());",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Closures.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Recursion",
            "overview": "A recursive function solves a problem by calling itself on a smaller version of the same problem. Every recursive function needs two parts: a base case that stops the process and a recursive step that moves toward it.",
            "steps": [
              "Start with the core goal: A recursive function solves a problem by calling itself on a smaller version of the same problem. Every recursive function needs two parts: a base case that stops the process and a recursive step that moves toward it.",
              "Study the standard syntax pattern (`Recursion`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Forgetting the base case, causing infinite recursion), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Recursion in Action",
                "lang": "JavaScript",
                "code": "function factorial(n) {\n  if (n <= 1) return 1;   // base case\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(5));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`function factorial(n) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`if (n <= 1) return 1;   // base case`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`return n * factorial(n - 1);`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`console.log(factorial(5));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting the base case, causing infinite recursion."
            ],
            "practice": "Write a recursive `sumTo(n)`, then `flatten(array)` for arbitrarily nested arrays.",
            "recap": "Recursion enables you to a recursive function solves a problem by calling itself on a smaller version of the same problem. Remember: Prefer clear const/let scoping and descriptive names when using Recursion.",
            "why": "Recursion is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Recursion in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "function factorial(n) {\n  if (n <= 1) return 1;   // base case\n  return n * factorial(n - 1);",
            "solution": "function factorial(n) {\n  if (n <= 1) return 1;   // base case\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(5));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Recursion.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Higher-order functions",
            "overview": "A higher-order function either accepts a function as an argument or returns one. Functions are values in JavaScript, so you can pass them around like numbers.",
            "steps": [
              "Start with the core goal: A higher-order function either accepts a function as an argument or returns one. Functions are values in JavaScript, so you can pass them around like numbers.",
              "Study the standard syntax pattern (`Higher-order functions`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Forgetting to return a value inside a `map` callback written with braces. It produces an array of `undefined`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Higher-order functions in Action",
                "lang": "JavaScript",
                "code": "const times = n => x => x * n;\nconst triple = times(3);\nconsole.log(triple(5));\nconsole.log([1, 2, 3].map(triple));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const times = n => x => x * n;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const triple = times(3);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(triple(5));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log([1, 2, 3].map(triple));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting to return a value inside a `map` callback written with braces. It produces an array of `undefined`."
            ],
            "practice": "Write `compose(f, g)` that returns a function running `g` then `f`. Test it with `trim` and `toUpperCase`.",
            "recap": "Higher-order functions enables you to a higher-order function either accepts a function as an argument or returns one. Remember: Prefer clear const/let scoping and descriptive names when using Higher-order functions.",
            "why": "Higher-order functions is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Higher-order functions in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const times = n => x => x * n;\nconst triple = times(3);\nconsole.log(triple(5));",
            "solution": "const times = n => x => x * n;\nconst triple = times(3);\nconsole.log(triple(5));\nconsole.log([1, 2, 3].map(triple));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Higher-order functions.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Functions Hands-On Task",
          "goal": "Apply key concepts from Functions inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"Function declarations\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "console.log(add(2, 3));\nfunction add(a, b) {\n  return a + b;\n}",
          "expected": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
        },
        "quiz": [
          {
            "q": "When working with Functions in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using Function declarations.",
              "Forgetting `return` and getting `undefined`.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using Function declarations."
          },
          {
            "q": "Which concept was covered in \"Function declarations\"?",
            "options": [
              "A declaration starts with `function name(params)`.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—Function declarations teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "9. Modern JavaScript",
        "summary": "9 interactive lessons covering Modern JavaScript",
        "lessons": [
          {
            "title": "Destructuring",
            "overview": "Destructuring unpacks values from arrays or objects into variables in one line. Arrays unpack by position, objects unpack by property name.",
            "steps": [
              "Start with the core goal: Destructuring unpacks values from arrays or objects into variables in one line. Arrays unpack by position, objects unpack by property name.",
              "Study the standard syntax pattern (`Destructuring`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Destructuring `null` or `undefined`, which throws. Give a default: `const { a } = obj ?? {}`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Destructuring in Action",
                "lang": "JavaScript",
                "code": "const { a, b } = { a: 1, b: 2 };\nconst [x, y] = [10, 20];\nconst show = ({ id, tag }) => id + tag;\nconsole.log(a + b, x + y, show({ id: 7, tag: '#js' }));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const { a, b } = { a: 1, b: 2 };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const [x, y] = [10, 20];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`const show = ({ id, tag }) => id + tag;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`console.log(a + b, x + y, show({ id: 7, tag: '#js' }));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Destructuring `null` or `undefined`, which throws. Give a default: `const { a } = obj ?? {}`."
            ],
            "practice": "Write `describe({ name, age = 18, city: town = 'unknown' })` and call it with different objects.",
            "recap": "Destructuring enables you to destructuring unpacks values from arrays or objects into variables in one line. Remember: Prefer clear const/let scoping and descriptive names when using Destructuring.",
            "why": "Destructuring is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Destructuring in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const { a, b } = { a: 1, b: 2 };\nconst [x, y] = [10, 20];\nconst show = ({ id, tag }) => id + tag;",
            "solution": "const { a, b } = { a: 1, b: 2 };\nconst [x, y] = [10, 20];\nconst show = ({ id, tag }) => id + tag;\nconsole.log(a + b, x + y, show({ id: 7, tag: '#js' }));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Destructuring.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Spread syntax",
            "overview": "Spread (`...`) expands an iterable or object where several values are expected: function arguments, array literals and object literals. It creates shallow copies and merges, without mutating the originals.",
            "steps": [
              "Start with the core goal: Spread (`...`) expands an iterable or object where several values are expected: function arguments, array literals and object literals. It creates shallow copies and merges, without mutating the originals.",
              "Study the standard syntax pattern (`Spread syntax`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Assuming spread makes a deep copy), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Spread syntax in Action",
                "lang": "JavaScript",
                "code": "const a = [1, 2], b = [3];\nconsole.log([...a, ...b, 4]);\nconsole.log({ ...{ x: 1, y: 2 }, y: 9 });\nconsole.log(Math.max(...a));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const a = [1, 2], b = [3];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log([...a, ...b, 4]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log({ ...{ x: 1, y: 2 }, y: 9 });`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log(Math.max(...a));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Assuming spread makes a deep copy."
            ],
            "practice": "Merge default settings with user settings and add a new array item without mutation.",
            "recap": "Spread syntax enables you to spread (`. Remember: Prefer clear const/let scoping and descriptive names when using Spread syntax.",
            "why": "Spread syntax is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Spread syntax in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const a = [1, 2], b = [3];\nconsole.log([...a, ...b, 4]);\nconsole.log({ ...{ x: 1, y: 2 }, y: 9 });",
            "solution": "const a = [1, 2], b = [3];\nconsole.log([...a, ...b, 4]);\nconsole.log({ ...{ x: 1, y: 2 }, y: 9 });\nconsole.log(Math.max(...a));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Spread syntax.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Rest syntax",
            "overview": "Rest (`...name`) collects the remaining items into an array (or object when destructuring). It must come last. In functions it replaces the old `arguments` object.",
            "steps": [
              "Start with the core goal: Rest (`...name`) collects the remaining items into an array (or object when destructuring). It must come last. In functions it replaces the old `arguments` object.",
              "Study the standard syntax pattern (`Rest syntax`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Placing rest in the middle of a parameter list), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Rest syntax in Action",
                "lang": "JavaScript",
                "code": "const [first, ...others] = [1, 2, 3];\nconst { id, ...info } = { id: 5, n: 'A', age: 9 };\nconsole.log(first, others, id, info);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const [first, ...others] = [1, 2, 3];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const { id, ...info } = { id: 5, n: 'A', age: 9 };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(first, others, id, info);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Placing rest in the middle of a parameter list."
            ],
            "practice": "Write `logAll(first, ...others)` that prints the first value and the count of the rest.",
            "recap": "Rest syntax enables you to rest (`. Remember: Prefer clear const/let scoping and descriptive names when using Rest syntax.",
            "why": "Rest syntax is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Rest syntax in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const [first, ...others] = [1, 2, 3];\nconst { id, ...info } = { id: 5, n: 'A', age: 9 };\nconsole.log(first, others, id, info);",
            "solution": "const [first, ...others] = [1, 2, 3];\nconst { id, ...info } = { id: 5, n: 'A', age: 9 };\nconsole.log(first, others, id, info);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Rest syntax.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Enhanced object literals",
            "overview": "Modern literals have shorthand properties (`{ name }`), shorthand methods (`{ greet() {} }`) and computed keys (`{ [key]: value }`). They make configuration objects and dynamic data concise.",
            "steps": [
              "Start with the core goal: Modern literals have shorthand properties (`{ name }`), shorthand methods (`{ greet() {} }`) and computed keys (`{ [key]: value }`). They make configuration objects and dynamic data concise.",
              "Study the standard syntax pattern (`Enhanced object literals`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using a computed key without brackets), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Enhanced object literals in Action",
                "lang": "JavaScript",
                "code": "const name = 'Asha', key = 'score';\nconst o = {\n  name,\n  [key + '1']: 90,\n  hi() { return 'Hi ' + this.name; }\n};\nconsole.log(o, o.hi());",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const name = 'Asha', key = 'score';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const o = {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`name,`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`[key + '1']: 90,`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`hi() { return 'Hi ' + this.name; }`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`};`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Using a computed key without brackets."
            ],
            "practice": "Build an object with a computed key from a variable and a shorthand method.",
            "recap": "Enhanced object literals enables you to modern literals have shorthand properties (`{ name }`), shorthand methods (`{ greet() {} }`) and computed keys (`{ [key]: value }`). Remember: Prefer clear const/let scoping and descriptive names when using Enhanced object literals.",
            "why": "Enhanced object literals is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Enhanced object literals in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const name = 'Asha', key = 'score';\nconst o = {\n  name,",
            "solution": "const name = 'Asha', key = 'score';\nconst o = {\n  name,\n  [key + '1']: 90,\n  hi() { return 'Hi ' + this.name; }\n};\nconsole.log(o, o.hi());",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Enhanced object literals.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Modules: import and export",
            "overview": "A module is a file with its own scope. `export` makes values available; `import` pulls them in. Named exports (`export const a`) are imported with braces; a default export (`export default`) is imported without.",
            "steps": [
              "Start with the core goal: A module is a file with its own scope. `export` makes values available; `import` pulls them in. Named exports (`export const a`) are imported with braces; a default export (`export default`) is imported without.",
              "Study the standard syntax pattern (`Modules: import and export`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`3 3.14`).",
              "Avoid common pitfalls (Importing a default export with braces), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Modules: import and export in Action",
                "lang": "JavaScript",
                "code": "// math.js\nexport const PI = 3.14;\nexport default function add(a, b) { return a + b; }\n\n// app.js\nimport add, { PI } from './math.js';\nconsole.log(add(1, 2), PI);",
                "output": "3 3.14",
                "lineByLine": [
                  "Line 1 (Comment): math.js",
                  "Line 2 (`export const PI = 3.14;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`export default function add(a, b) { return a + b; }`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (Comment): app.js",
                  "Line 5 (`import add, { PI } from './math.js';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 6 (`console.log(add(1, 2), PI);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Importing a default export with braces."
            ],
            "practice": "Split a helper function into `utils.js` and import it into `main.js`.",
            "solution": "// utils.js\nexport const double = n => n * 2;\n// main.js\nimport { double } from './utils.js';\nconsole.log(double(4));",
            "recap": "Modules: import and export enables you to a module is a file with its own scope. Remember: Prefer clear const/let scoping and descriptive names when using Modules: import and export.",
            "why": "Modules: import and export is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Modules: import and export in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// math.js\nexport const PI = 3.14;\nexport default function add(a, b) { return a + b; }",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Modules: import and export.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Classes",
            "overview": "A class is a template for creating objects with the same structure and behaviour. `constructor` runs on `new` and sets up each instance with `this`. Methods defined in the class are shared by all instances.",
            "steps": [
              "Start with the core goal: A class is a template for creating objects with the same structure and behaviour. `constructor` runs on `new` and sets up each instance with `this`. Methods defined in the class are shared by all instances.",
              "Study the standard syntax pattern (`Classes`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Calling a class without `new`, which throws a TypeError), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Classes in Action",
                "lang": "JavaScript",
                "code": "class Dog {\n  constructor(name) { this.name = name; }\n  speak() { return `${this.name} says woof`; }\n}\nconsole.log(new Dog('Bruno').speak());",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`class Dog {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`constructor(name) { this.name = name; }`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`speak() { return `${this.name} says woof`; }`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`console.log(new Dog('Bruno').speak());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Calling a class without `new`, which throws a TypeError."
            ],
            "practice": "Create a `BankAccount` class with private balance, `deposit`, `withdraw` that rejects overdrafts, and a `balance` getter.",
            "recap": "Classes enables you to a class is a template for creating objects with the same structure and behaviour. Remember: Prefer clear const/let scoping and descriptive names when using Classes.",
            "why": "Classes is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Classes in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "class Dog {\n  constructor(name) { this.name = name; }\n  speak() { return `${this.name} says woof`; }",
            "solution": "class Dog {\n  constructor(name) { this.name = name; }\n  speak() { return `${this.name} says woof`; }\n}\nconsole.log(new Dog('Bruno').speak());",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Classes.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Getters and setters",
            "overview": "A getter runs code when a property is read; a setter runs when it is assigned. They let you validate input, compute values on demand and keep internal data private while keeping a simple `obj.prop` interface.",
            "steps": [
              "Start with the core goal: A getter runs code when a property is read; a setter runs when it is assigned. They let you validate input, compute values on demand and keep internal data private while keeping a simple `obj.prop` interface.",
              "Study the standard syntax pattern (`Getters and setters`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Naming the setter's backing field the same as the property, causing infinite recursion), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Getters and setters in Action",
                "lang": "JavaScript",
                "code": "class Temp {\n  #c = 0;\n  get f() { return this.#c * 1.8 + 32; }\n  set c(v) { if (v < -273) throw Error('too cold'); this.#c = v; }\n}\nconst t = new Temp(); t.c = 100;\nconsole.log(t.f);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`class Temp {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): c = 0;",
                  "Line 3 (`get f() { return this.#c * 1.8 + 32; }`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`set c(v) { if (v < -273) throw Error('too cold'); this.#c = v; }`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`const t = new Temp(); t.c = 100;`): Declares the binding or reusable function cleanly before executing the logic below."
                ]
              }
            ],
            "commonErrors": [
              "Naming the setter's backing field the same as the property, causing infinite recursion."
            ],
            "practice": "Make a `Rectangle` class with `width`, `height` and a read-only `area` getter.",
            "recap": "Getters and setters enables you to a getter runs code when a property is read; a setter runs when it is assigned. Remember: Prefer clear const/let scoping and descriptive names when using Getters and setters.",
            "why": "Getters and setters is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Getters and setters in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "class Temp {\n  #c = 0;\n  get f() { return this.#c * 1.8 + 32; }",
            "solution": "class Temp {\n  #c = 0;\n  get f() { return this.#c * 1.8 + 32; }\n  set c(v) { if (v < -273) throw Error('too cold'); this.#c = v; }\n}\nconst t = new Temp(); t.c = 100;\nconsole.log(t.f);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Getters and setters.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Inheritance",
            "overview": "Inheritance lets a child class reuse and extend a parent class. `class Child extends Parent` links them. The child's constructor must call `super(...)` before using `this`.",
            "steps": [
              "Start with the core goal: Inheritance lets a child class reuse and extend a parent class. `class Child extends Parent` links them. The child's constructor must call `super(...)` before using `this`.",
              "Study the standard syntax pattern (`Inheritance`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `this` in the child's constructor before calling `super()`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Inheritance in Action",
                "lang": "JavaScript",
                "code": "class Animal { speak() { return 'sound'; } }\nclass Cat extends Animal {\n  speak() { return super.speak() + ': meow'; }\n}\nconsole.log(new Cat().speak());",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`class Animal { speak() { return 'sound'; } }`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`class Cat extends Animal {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`speak() { return super.speak() + ': meow'; }`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`console.log(new Cat().speak());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `this` in the child's constructor before calling `super()`."
            ],
            "practice": "Create `Shape` with `area()`, then `Circle` and `Rectangle` that override it. Print each area.",
            "recap": "Inheritance enables you to inheritance lets a child class reuse and extend a parent class. Remember: Prefer clear const/let scoping and descriptive names when using Inheritance.",
            "why": "Inheritance is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Inheritance in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "class Animal { speak() { return 'sound'; } }\nclass Cat extends Animal {\n  speak() { return super.speak() + ': meow'; }",
            "solution": "class Animal { speak() { return 'sound'; } }\nclass Cat extends Animal {\n  speak() { return super.speak() + ': meow'; }\n}\nconsole.log(new Cat().speak());",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Inheritance.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Static methods",
            "overview": "`static` members belong to the class, not its instances. Call them as `ClassName.method()`. Use them for utilities and factory methods related to the class, such as `Date.now()` or `Array.isArray()`.",
            "steps": [
              "Start with the core goal: `static` members belong to the class, not its instances. Call them as `ClassName.method()`. Use them for utilities and factory methods related to the class, such as `Date.now()` or `Array.isArray()`.",
              "Study the standard syntax pattern (`Static methods`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Calling a static method on an instance), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Static methods in Action",
                "lang": "JavaScript",
                "code": "class MathX {\n  static double(n) { return n * 2; }\n}\nconsole.log(MathX.double(21));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`class MathX {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`static double(n) { return n * 2; }`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.log(MathX.double(21));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Calling a static method on an instance."
            ],
            "practice": "Add `static fromString('Asha,25')` to a `Person` class that returns a new instance.",
            "recap": "Static methods enables you to `static` members belong to the class, not its instances. Remember: Prefer clear const/let scoping and descriptive names when using Static methods.",
            "why": "Static methods is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Static methods in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "class MathX {\n  static double(n) { return n * 2; }\n}",
            "solution": "class MathX {\n  static double(n) { return n * 2; }\n}\nconsole.log(MathX.double(21));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Static methods.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Modern JavaScript Hands-On Task",
          "goal": "Apply key concepts from Modern JavaScript inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"Destructuring\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "const { a, b } = { a: 1, b: 2 };\nconst [x, y] = [10, 20];\nconst show = ({ id, tag }) => id + tag;\nconsole.log(a + b, x + y, show({ id: 7, tag: '#js' }));",
          "expected": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
        },
        "quiz": [
          {
            "q": "When working with Modern JavaScript in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using Destructuring.",
              "Destructuring `null` or `undefined`, which throws. Give a default: `const { a } = obj ?? {}`.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using Destructuring."
          },
          {
            "q": "Which concept was covered in \"Destructuring\"?",
            "options": [
              "Destructuring unpacks values from arrays or objects into variables in one line.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—Destructuring teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "10. DOM and Browser",
        "summary": "10 interactive lessons covering DOM and Browser",
        "lessons": [
          {
            "title": "What is the DOM?",
            "overview": "The Document Object Model is the browser's live, tree-shaped representation of your HTML. Every tag becomes an element node, text becomes a text node, and the whole tree hangs from `document`.",
            "steps": [
              "Start with the core goal: The Document Object Model is the browser's live, tree-shaped representation of your HTML. Every tag becomes an element node, text becomes a text node, and the whole tree hangs from `document`.",
              "Study the standard syntax pattern (`What is the DOM?`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Page title, number of body children, HTML`).",
              "Avoid common pitfalls (Running DOM code before the page has loaded. Put scripts at the end of `body` or use `defer`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "What is the DOM? in Action",
                "lang": "JavaScript",
                "code": "console.log(document.title);\nconsole.log(document.body.children.length);\nconsole.log(document.documentElement.tagName);",
                "output": "Page title, number of body children, HTML",
                "lineByLine": [
                  "Line 1 (`console.log(document.title);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`console.log(document.body.children.length);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(document.documentElement.tagName);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Running DOM code before the page has loaded. Put scripts at the end of `body` or use `defer`."
            ],
            "practice": "In DevTools, log `document.body.children` and `document.title`, then change the title.",
            "solution": "console.log(document.body.children, document.title);\ndocument.title = 'Changed!';",
            "recap": "What is the DOM? enables you to the document object model is the browser's live, tree-shaped representation of your html. Remember: Prefer clear const/let scoping and descriptive names when using What is the DOM?.",
            "why": "What is the DOM? is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying What is the DOM? in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log(document.title);\nconsole.log(document.body.children.length);\nconsole.log(document.documentElement.tagName);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using What is the DOM?.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Selecting elements",
            "overview": "`querySelector(css)` returns the first match and `querySelectorAll(css)` returns all matches as a static list. You use normal CSS selectors: `#id`, `.class`, `tag`, `[attr]`.",
            "steps": [
              "Start with the core goal: `querySelector(css)` returns the first match and `querySelectorAll(css)` returns all matches as a static list. You use normal CSS selectors: `#id`, `.class`, `tag`, `[attr]`.",
              "Study the standard syntax pattern (`Selecting elements`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Old text`).",
              "Avoid common pitfalls (Using a selector that doesn't match and then reading a property of `null`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Selecting elements in Action",
                "lang": "JavaScript",
                "code": "// HTML: <p id=\"message\">Old text</p>\nconst paragraph = document.querySelector(\"#message\");\nconsole.log(paragraph.textContent);",
                "output": "Old text",
                "lineByLine": [
                  "Line 1 (Comment): HTML: <p id=\"message\">Old text</p>",
                  "Line 2 (`const paragraph = document.querySelector(\"#message\");`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(paragraph.textContent);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using a selector that doesn't match and then reading a property of `null`."
            ],
            "practice": "Select all `li` elements and log their text; then select the first one by class.",
            "solution": "const items = document.querySelectorAll('li');\nitems.forEach(li => console.log(li.textContent));\nconst first = document.querySelector('.item');",
            "recap": "Selecting elements enables you to `queryselector(css)` returns the first match and `queryselectorall(css)` returns all matches as a static list. Remember: Prefer clear const/let scoping and descriptive names when using Selecting elements.",
            "why": "Selecting elements is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Selecting elements in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// HTML: <p id=\"message\">Old text</p>\nconst paragraph = document.querySelector(\"#message\");\nconsole.log(paragraph.textContent);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Selecting elements.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Changing text and HTML",
            "overview": "`textContent` replaces an element's text and treats everything as plain text, which is safe. `innerHTML` parses a string as HTML, which is powerful but dangerous if the string contains user input, because it enables XSS attacks.",
            "steps": [
              "Start with the core goal: `textContent` replaces an element's text and treats everything as plain text, which is safe. `innerHTML` parses a string as HTML, which is powerful but dangerous if the string contains user input, because it enables XSS attacks.",
              "Study the standard syntax pattern (`Changing text and HTML`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Heading text changes on the page`).",
              "Avoid common pitfalls (Inserting user input with `innerHTML`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Changing text and HTML in Action",
                "lang": "JavaScript",
                "code": "const h = document.querySelector('h1');\nh.textContent = 'Hello DOM';\nh.innerHTML = '<em>Styled</em> title';",
                "output": "Heading text changes on the page",
                "lineByLine": [
                  "Line 1 (`const h = document.querySelector('h1');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`h.textContent = 'Hello DOM';`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`h.innerHTML = '<em>Styled</em> title';`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Inserting user input with `innerHTML`."
            ],
            "practice": "Write a function that shows a user's name in a heading safely, then try a name containing `<b>` tags.",
            "solution": "function showName(name) {\n  document.querySelector('h1').textContent = name; // safe: tags stay plain text\n}\nshowName('<b>Asha</b>');",
            "recap": "Changing text and HTML enables you to `textcontent` replaces an element's text and treats everything as plain text, which is safe. Remember: Prefer clear const/let scoping and descriptive names when using Changing text and HTML.",
            "why": "Changing text and HTML is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Changing text and HTML in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const h = document.querySelector('h1');\nh.textContent = 'Hello DOM';\nh.innerHTML = '<em>Styled</em> title';",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Changing text and HTML.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Changing styles and classes",
            "overview": "The cleanest way to change looks is to toggle CSS classes with `classList.add`, `remove`, `toggle` and `contains`. This keeps design in CSS and logic in JavaScript.",
            "steps": [
              "Start with the core goal: The cleanest way to change looks is to toggle CSS classes with `classList.add`, `remove`, `toggle` and `contains`. This keeps design in CSS and logic in JavaScript.",
              "Study the standard syntax pattern (`Changing styles and classes`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`The box gets/loses the 'active' class and turns gold`).",
              "Avoid common pitfalls (Writing `style.background-color` with a hyphen. Use camelCase), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Changing styles and classes in Action",
                "lang": "JavaScript",
                "code": "const box = document.querySelector('.box');\nbox.classList.toggle('active');\nbox.style.backgroundColor = 'gold';",
                "output": "The box gets/loses the 'active' class and turns gold",
                "lineByLine": [
                  "Line 1 (`const box = document.querySelector('.box');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`box.classList.toggle('active');`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`box.style.backgroundColor = 'gold';`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Writing `style.background-color` with a hyphen. Use camelCase."
            ],
            "practice": "Make a button that toggles dark mode by toggling a class on `body`.",
            "solution": "document.querySelector('#toggle').addEventListener('click', () => {\n  document.body.classList.toggle('dark');\n});",
            "recap": "Changing styles and classes enables you to the cleanest way to change looks is to toggle css classes with `classlist. Remember: Prefer clear const/let scoping and descriptive names when using Changing styles and classes.",
            "why": "Changing styles and classes is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Changing styles and classes in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const box = document.querySelector('.box');\nbox.classList.toggle('active');\nbox.style.backgroundColor = 'gold';",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Changing styles and classes.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Creating and removing elements",
            "overview": "`document.createElement('li')` builds an element in memory. Set its text and attributes, then attach it with `append`, `prepend` or `insertBefore`. It only appears once it's attached.",
            "steps": [
              "Start with the core goal: `document.createElement('li')` builds an element in memory. Set its text and attributes, then attach it with `append`, `prepend` or `insertBefore`. It only appears once it's attached.",
              "Study the standard syntax pattern (`Creating and removing elements`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`A new list item appears and disappears after 2 seconds`).",
              "Avoid common pitfalls (Creating an element but forgetting to append it), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Creating and removing elements in Action",
                "lang": "JavaScript",
                "code": "const li = document.createElement('li');\nli.textContent = 'New item';\ndocument.querySelector('ul').append(li);\nsetTimeout(() => li.remove(), 2000);",
                "output": "A new list item appears and disappears after 2 seconds",
                "lineByLine": [
                  "Line 1 (`const li = document.createElement('li');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`li.textContent = 'New item';`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`document.querySelector('ul').append(li);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`setTimeout(() => li.remove(), 2000);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Creating an element but forgetting to append it."
            ],
            "practice": "Add a button that appends a new list item each click, with a delete button inside each item.",
            "solution": "const ul = document.querySelector('ul');\ndocument.querySelector('#add').onclick = () => {\n  const li = document.createElement('li');\n  li.textContent = 'Item ';\n  const del = document.createElement('button');\n  del.textContent = 'Delete';\n  del.onclick = () => li.remove();\n  li.append(del);\n  ul.append(li);\n};",
            "recap": "Creating and removing elements enables you to `document. Remember: Prefer clear const/let scoping and descriptive names when using Creating and removing elements.",
            "why": "Creating and removing elements is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Creating and removing elements in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const li = document.createElement('li');\nli.textContent = 'New item';\ndocument.querySelector('ul').append(li);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Creating and removing elements.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Events and event listeners",
            "overview": "`addEventListener(type, handler)` runs your function when something happens: click, input, keydown, submit. You can attach many listeners to the same element, and remove one with `removeEventListener` using the same function reference.",
            "steps": [
              "Start with the core goal: `addEventListener(type, handler)` runs your function when something happens: click, input, keydown, submit. You can attach many listeners to the same element, and remove one with `removeEventListener` using the same function reference.",
              "Study the standard syntax pattern (`Events and event listeners`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Click the button to see “Button clicked!” in the console.`).",
              "Avoid common pitfalls (Passing `handler()` with parentheses, which runs it immediately), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Events and event listeners in Action",
                "lang": "JavaScript",
                "code": "// HTML: <button id=\"hello\">Click</button>\ndocument.querySelector(\"#hello\").addEventListener(\"click\", () => {\n  console.log(\"Button clicked!\");\n});",
                "output": "Click the button to see “Button clicked!” in the console.",
                "lineByLine": [
                  "Line 1 (Comment): HTML: <button id=\"hello\">Click</button>",
                  "Line 2 (`document.querySelector(\"#hello\").addEventListener(\"click\", () => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`console.log(\"Button clicked!\");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`});`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Passing `handler()` with parentheses, which runs it immediately."
            ],
            "practice": "Count clicks on a button and display the total on the page.",
            "solution": "let count = 0;\ndocument.querySelector('#hello').addEventListener('click', () => {\n  count++;\n  document.querySelector('#total').textContent = count;\n});",
            "recap": "Events and event listeners enables you to `addeventlistener(type, handler)` runs your function when something happens: click, input, keydown, submit. Remember: Prefer clear const/let scoping and descriptive names when using Events and event listeners.",
            "why": "Events and event listeners is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Events and event listeners in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// HTML: <button id=\"hello\">Click</button>\ndocument.querySelector(\"#hello\").addEventListener(\"click\", () => {\n  console.log(\"Button clicked!\");",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Events and event listeners.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Event object",
            "overview": "The event object tells you what happened: `type`, `target` (where it started), `currentTarget` (where the listener is), `key` for keyboard events and `clientX`/`clientY` for mouse position.",
            "steps": [
              "Start with the core goal: The event object tells you what happened: `type`, `target` (where it started), `currentTarget` (where the listener is), `key` for keyboard events and `clientX`/`clientY` for mouse position.",
              "Study the standard syntax pattern (`Event object`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`keydown a`).",
              "Avoid common pitfalls (Confusing `target` with `currentTarget` in delegated handlers), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Event object in Action",
                "lang": "JavaScript",
                "code": "document.addEventListener('keydown', e => {\n  console.log(e.type, e.key);\n  if (e.key === 'Enter') e.preventDefault();\n});",
                "output": "keydown a",
                "lineByLine": [
                  "Line 1 (`document.addEventListener('keydown', e => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`console.log(e.type, e.key);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`if (e.key === 'Enter') e.preventDefault();`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`});`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Confusing `target` with `currentTarget` in delegated handlers."
            ],
            "practice": "Log the key for each keypress and prevent the default action when 'Enter' is pressed in an input.",
            "solution": "input.addEventListener('keydown', e => {\n  console.log(e.key);\n  if (e.key === 'Enter') e.preventDefault();\n});",
            "recap": "Event object enables you to the event object tells you what happened: `type`, `target` (where it started), `currenttarget` (where the listener is), `key` for keyboard events and `clientx`/`clienty` for mouse position. Remember: Prefer clear const/let scoping and descriptive names when using Event object.",
            "why": "Event object is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Event object in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "document.addEventListener('keydown', e => {\n  console.log(e.type, e.key);\n  if (e.key === 'Enter') e.preventDefault();",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Event object.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Event bubbling and delegation",
            "overview": "When you click an element, the event runs on it, then 'bubbles' up through each parent to the document. So a click on a button inside a list also reaches the list.",
            "steps": [
              "Start with the core goal: When you click an element, the event runs on it, then 'bubbles' up through each parent to the document. So a click on a button inside a list also reaches the list.",
              "Study the standard syntax pattern (`Event bubbling and delegation`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Logs the text of whichever <li> you click`).",
              "Avoid common pitfalls (Adding a listener to every item in a long list, and missing items added dynamically), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Event bubbling and delegation in Action",
                "lang": "JavaScript",
                "code": "document.querySelector('ul').addEventListener('click', e => {\n  if (e.target.matches('li')) console.log(e.target.textContent);\n});",
                "output": "Logs the text of whichever <li> you click",
                "lineByLine": [
                  "Line 1 (`document.querySelector('ul').addEventListener('click', e => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`if (e.target.matches('li')) console.log(e.target.textContent);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`});`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Adding a listener to every item in a long list, and missing items added dynamically."
            ],
            "practice": "Build a list where clicking any item, including newly added ones, toggles a 'done' class using one listener.",
            "solution": "document.querySelector('ul').addEventListener('click', e => {\n  const li = e.target.closest('li');\n  if (li) li.classList.toggle('done');\n});",
            "recap": "Event bubbling and delegation enables you to when you click an element, the event runs on it, then 'bubbles' up through each parent to the document. Remember: Prefer clear const/let scoping and descriptive names when using Event bubbling and delegation.",
            "why": "Event bubbling and delegation is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Event bubbling and delegation in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "document.querySelector('ul').addEventListener('click', e => {\n  if (e.target.matches('li')) console.log(e.target.textContent);\n});",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Event bubbling and delegation.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Forms and validation",
            "overview": "Listen to the form's `submit` event, call `preventDefault()` and read values from the fields. Validate before using them: required text, email format, password length.",
            "steps": [
              "Start with the core goal: Listen to the form's `submit` event, call `preventDefault()` and read values from the fields. Validate before using them: required text, email format, password length.",
              "Study the standard syntax pattern (`Forms and validation`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Shows 'Valid' or 'Invalid email'`).",
              "Avoid common pitfalls (Validating only on the client and trusting the data on the server), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Forms and validation in Action",
                "lang": "JavaScript",
                "code": "form.addEventListener('submit', e => {\n  e.preventDefault();\n  const email = form.email.value.trim();\n  msg.textContent = /^\\S+@\\S+\\.\\S+$/.test(email) ? 'Valid' : 'Invalid email';\n});",
                "output": "Shows 'Valid' or 'Invalid email'",
                "lineByLine": [
                  "Line 1 (`form.addEventListener('submit', e => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`e.preventDefault();`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`const email = form.email.value.trim();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`msg.textContent = /^\\S+@\\S+\\.\\S+$/.test(email) ? 'Valid' : 'Invalid email';`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`});`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Validating only on the client and trusting the data on the server."
            ],
            "practice": "Build a signup form that shows an error message under each invalid field.",
            "solution": "form.addEventListener('submit', e => {\n  e.preventDefault();\n  const email = form.email.value.trim();\n  form.querySelector('.err').textContent =\n    email.includes('@') ? '' : 'Enter a valid email';\n});",
            "recap": "Forms and validation enables you to listen to the form's `submit` event, call `preventdefault()` and read values from the fields. Remember: Prefer clear const/let scoping and descriptive names when using Forms and validation.",
            "why": "Forms and validation is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Forms and validation in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "form.addEventListener('submit', e => {\n  e.preventDefault();\n  const email = form.email.value.trim();",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Forms and validation.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "LocalStorage and SessionStorage",
            "overview": "Both store string key-value pairs in the browser. `localStorage` stays until cleared; `sessionStorage` lasts for the tab. Each gives about 5 MB per site.",
            "steps": [
              "Start with the core goal: Both store string key-value pairs in the browser. `localStorage` stays until cleared; `sessionStorage` lasts for the tab. Each gives about 5 MB per site.",
              "Study the standard syntax pattern (`LocalStorage and SessionStorage`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha`).",
              "Avoid common pitfalls (Storing an object directly and getting '[object Object]'), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "LocalStorage and SessionStorage in Action",
                "lang": "JavaScript",
                "code": "localStorage.setItem('user', JSON.stringify({ n: 'Asha' }));\nconst u = JSON.parse(localStorage.getItem('user'));\nconsole.log(u.n);\nlocalStorage.removeItem('user');",
                "output": "Asha",
                "lineByLine": [
                  "Line 1 (`localStorage.setItem('user', JSON.stringify({ n: 'Asha' }));`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`const u = JSON.parse(localStorage.getItem('user'));`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(u.n);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`localStorage.removeItem('user');`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Storing an object directly and getting '[object Object]'."
            ],
            "practice": "Save a theme choice ('dark' or 'light') and re-apply it when the page loads.",
            "solution": "const saved = localStorage.getItem('theme') || 'light';\ndocument.body.dataset.theme = saved;\nbtn.onclick = () => {\n  const next = document.body.dataset.theme === 'dark' ? 'light' : 'dark';\n  document.body.dataset.theme = next;\n  localStorage.setItem('theme', next);\n};",
            "recap": "LocalStorage and SessionStorage enables you to both store string key-value pairs in the browser. Remember: Prefer clear const/let scoping and descriptive names when using LocalStorage and SessionStorage.",
            "why": "LocalStorage and SessionStorage is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying LocalStorage and SessionStorage in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "localStorage.setItem('user', JSON.stringify({ n: 'Asha' }));\nconst u = JSON.parse(localStorage.getItem('user'));\nconsole.log(u.n);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using LocalStorage and SessionStorage.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "DOM and Browser Hands-On Task",
          "goal": "Apply key concepts from DOM and Browser inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"What is the DOM?\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "console.log(document.title);\nconsole.log(document.body.children.length);\nconsole.log(document.documentElement.tagName);",
          "expected": "Page title, number of body children, HTML"
        },
        "quiz": [
          {
            "q": "When working with DOM and Browser in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using What is the DOM?.",
              "Running DOM code before the page has loaded. Put scripts at the end of `body` or use `defer`.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using What is the DOM?."
          },
          {
            "q": "Which concept was covered in \"What is the DOM?\"?",
            "options": [
              "The Document Object Model is the browser's live, tree-shaped representation of your HTML.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—What is the DOM? teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "11. Asynchronous JavaScript",
        "summary": "10 interactive lessons covering Asynchronous JavaScript",
        "lessons": [
          {
            "title": "Synchronous vs asynchronous",
            "overview": "Synchronous code runs line by line; each step waits for the previous one. Asynchronous operations (timers, network, files) start now and finish later, so the program continues in the meantime.",
            "steps": [
              "Start with the core goal: Synchronous code runs line by line; each step waits for the previous one. Asynchronous operations (timers, network, files) start now and finish later, so the program continues in the meantime.",
              "Study the standard syntax pattern (`Synchronous vs asynchronous`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Reading a result on the next line after starting an async call), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Synchronous vs asynchronous in Action",
                "lang": "JavaScript",
                "code": "console.log('A');\nsetTimeout(() => console.log('C (later)'), 0);\nconsole.log('B');",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log('A');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`setTimeout(() => console.log('C (later)'), 0);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log('B');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Reading a result on the next line after starting an async call."
            ],
            "practice": "Predict the order of three logs mixed with a `setTimeout`, then verify.",
            "recap": "Synchronous vs asynchronous enables you to synchronous code runs line by line; each step waits for the previous one. Remember: Prefer clear const/let scoping and descriptive names when using Synchronous vs asynchronous.",
            "why": "Synchronous vs asynchronous is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Synchronous vs asynchronous in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log('A');\nsetTimeout(() => console.log('C (later)'), 0);\nconsole.log('B');",
            "solution": "console.log('A');\nsetTimeout(() => console.log('C (later)'), 0);\nconsole.log('B');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Synchronous vs asynchronous.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "setTimeout and setInterval",
            "overview": "`setTimeout(fn, ms)` schedules `fn` to run once after at least `ms` milliseconds. `setInterval(fn, ms)` repeats until you stop it. Both return an ID for `clearTimeout` and `clearInterval`.",
            "steps": [
              "Start with the core goal: `setTimeout(fn, ms)` schedules `fn` to run once after at least `ms` milliseconds. `setInterval(fn, ms)` repeats until you stop it. Both return an ID for `clearTimeout` and `clearInterval`.",
              "Study the standard syntax pattern (`setTimeout and setInterval`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Expecting code after `setTimeout` to wait for it), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "setTimeout and setInterval in Action",
                "lang": "JavaScript",
                "code": "console.log('start');\nsetTimeout(() => console.log('after 500ms'), 500);\nconsole.log('end');",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log('start');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`setTimeout(() => console.log('after 500ms'), 500);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log('end');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Expecting code after `setTimeout` to wait for it."
            ],
            "practice": "Build a countdown that prints 3, 2, 1, 'Go!' using `setInterval` and stops itself.",
            "recap": "setTimeout and setInterval enables you to `settimeout(fn, ms)` schedules `fn` to run once after at least `ms` milliseconds. Remember: Prefer clear const/let scoping and descriptive names when using setTimeout and setInterval.",
            "why": "setTimeout and setInterval is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying setTimeout and setInterval in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log('start');\nsetTimeout(() => console.log('after 500ms'), 500);\nconsole.log('end');",
            "solution": "console.log('start');\nsetTimeout(() => console.log('after 500ms'), 500);\nconsole.log('end');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using setTimeout and setInterval.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Callback patterns",
            "overview": "Callbacks are used for events, timers and Node APIs. Node's convention is error-first: `(err, data)`. Check `err` first and return early.",
            "steps": [
              "Start with the core goal: Callbacks are used for events, timers and Node APIs. Node's convention is error-first: `(err, data)`. Check `err` first and return early.",
              "Study the standard syntax pattern (`Callback patterns`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Ignoring the error argument), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Callback patterns in Action",
                "lang": "JavaScript",
                "code": "function getUser(id, cb) {\n  setTimeout(() => id > 0 ? cb(null, { id }) : cb(new Error('bad id')), 100);\n}\ngetUser(1, (err, u) => console.log(err ?? u));\ngetUser(-1, (err, u) => console.log(err.message));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`function getUser(id, cb) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`setTimeout(() => id > 0 ? cb(null, { id }) : cb(new Error('bad id')), 100);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`getUser(1, (err, u) => console.log(err ?? u));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`getUser(-1, (err, u) => console.log(err.message));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Ignoring the error argument."
            ],
            "practice": "Convert a nested three-step callback chain into three named functions.",
            "solution": "const getUser = (id, cb) => setTimeout(() => cb({ id }), 0);\nconst step2 = user => console.log('got', user.id);\nconst step1 = id => getUser(id, step2);\nstep1(7);",
            "recap": "Callback patterns enables you to callbacks are used for events, timers and node apis. Remember: Prefer clear const/let scoping and descriptive names when using Callback patterns.",
            "why": "Callback patterns is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Callback patterns in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "function getUser(id, cb) {\n  setTimeout(() => id > 0 ? cb(null, { id }) : cb(new Error('bad id')), 100);\n}",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Callback patterns.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Promises",
            "overview": "A promise is an object for a value that isn't ready yet. It's `pending` at first and then becomes `fulfilled` (with a value) or `rejected` (with an error). Once settled, it never changes.",
            "steps": [
              "Start with the core goal: A promise is an object for a value that isn't ready yet. It's `pending` at first and then becomes `fulfilled` (with a value) or `rejected` (with an error). Once settled, it never changes.",
              "Study the standard syntax pattern (`Promises`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Finished (asynchronously)`).",
              "Avoid common pitfalls (Creating promises that never call `resolve` or `reject`, leaving them pending forever), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Promises in Action",
                "lang": "JavaScript",
                "code": "const task = Promise.resolve(\"Finished\");\ntask.then(result => console.log(result));",
                "output": "Finished (asynchronously)",
                "lineByLine": [
                  "Line 1 (`const task = Promise.resolve(\"Finished\");`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`task.then(result => console.log(result));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Creating promises that never call `resolve` or `reject`, leaving them pending forever."
            ],
            "practice": "Write `delay(ms)` returning a promise and use it to print three messages one second apart.",
            "recap": "Promises enables you to a promise is an object for a value that isn't ready yet. Remember: Prefer clear const/let scoping and descriptive names when using Promises.",
            "why": "Promises is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Promises in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const task = Promise.resolve(\"Finished\");\ntask.then(result => console.log(result));",
            "solution": "const task = Promise.resolve(\"Finished\");\ntask.then(result => console.log(result));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Promises.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "then, catch, finally",
            "overview": "A promise represents a future result. `.then(onSuccess)` runs when it resolves, `.catch(onError)` when it rejects and `.finally(fn)` either way. Each of them returns a new promise, so you can chain steps.",
            "steps": [
              "Start with the core goal: A promise represents a future result. `.then(onSuccess)` runs when it resolves, `.catch(onError)` when it rejects and `.finally(fn)` either way. Each of them returns a new promise, so you can chain steps.",
              "Study the standard syntax pattern (`then, catch, finally`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Forgetting to `return` a promise inside `.then`, so the chain doesn't wait for it), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "then, catch, finally in Action",
                "lang": "JavaScript",
                "code": "Promise.reject(new Error('Oops'))\n  .then(v => console.log('ok', v))\n  .catch(e => console.log('caught:', e.message))\n  .finally(() => console.log('done'));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`Promise.reject(new Error('Oops'))`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`.then(v => console.log('ok', v))`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`.catch(e => console.log('caught:', e.message))`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`.finally(() => console.log('done'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting to `return` a promise inside `.then`, so the chain doesn't wait for it."
            ],
            "practice": "Chain three `.then` steps that double a number, then make one throw and handle it in `.catch`.",
            "recap": "then, catch, finally enables you to a promise represents a future result. Remember: Prefer clear const/let scoping and descriptive names when using then, catch, finally.",
            "why": "then, catch, finally is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying then, catch, finally in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "Promise.reject(new Error('Oops'))\n  .then(v => console.log('ok', v))\n  .catch(e => console.log('caught:', e.message))",
            "solution": "Promise.reject(new Error('Oops'))\n  .then(v => console.log('ok', v))\n  .catch(e => console.log('caught:', e.message))\n  .finally(() => console.log('done'));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using then, catch, finally.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "async and await",
            "overview": "An `async` function always returns a promise. Inside it, `await` pauses that function until a promise settles and gives you its value, so async code reads like synchronous code. Rejections become exceptions you can catch with `try/catch`.",
            "steps": [
              "Start with the core goal: An `async` function always returns a promise. Inside it, `await` pauses that function until a promise settles and gives you its value, so async code reads like synchronous code. Rejections become exceptions you can catch with `try/catch`.",
              "Study the standard syntax pattern (`async and await`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Done`).",
              "Avoid common pitfalls (Awaiting in sequence when requests are independent, making the page slow), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "async and await in Action",
                "lang": "JavaScript",
                "code": "async function main() {\n  const result = await Promise.resolve(\"Done\");\n  console.log(result);\n}\nmain();",
                "output": "Done",
                "lineByLine": [
                  "Line 1 (`async function main() {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`const result = await Promise.resolve(\"Done\");`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(result);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`main();`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Awaiting in sequence when requests are independent, making the page slow."
            ],
            "practice": "Convert a `.then` chain to `async/await` with `try/catch`.",
            "recap": "async and await enables you to an `async` function always returns a promise. Remember: Prefer clear const/let scoping and descriptive names when using async and await.",
            "why": "async and await is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying async and await in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "async function main() {\n  const result = await Promise.resolve(\"Done\");\n  console.log(result);",
            "solution": "async function main() {\n  const result = await Promise.resolve(\"Done\");\n  console.log(result);\n}\nmain();",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using async and await.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Fetch API",
            "overview": "`fetch(url, options)` makes HTTP requests and returns a promise for a `Response`. Call `.json()` or `.text()` to read the body (also a promise). Options set the `method`, `headers` and `body`.",
            "steps": [
              "Start with the core goal: `fetch(url, options)` makes HTTP requests and returns a promise for a `Response`. Call `.json()` or `.text()` to read the body (also a promise). Options set the `method`, `headers` and `body`.",
              "Study the standard syntax pattern (`Fetch API`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Logs the returned JSON object if the request succeeds.`).",
              "Avoid common pitfalls (Forgetting to `await res.json()`, getting a promise instead of data), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Fetch API in Action",
                "lang": "JavaScript",
                "code": "fetch(\"https://jsonplaceholder.typicode.com/todos/1\")\n  .then(response => {\n    if (!response.ok) throw new Error(\"Request failed\");\n    return response.json();\n  })\n  .then(data => console.log(data))\n  .catch(error => console.error(error));",
                "output": "Logs the returned JSON object if the request succeeds.",
                "lineByLine": [
                  "Line 1 (`fetch(\"https://jsonplaceholder.typicode.com/todos/1\")`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`.then(response => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`if (!response.ok) throw new Error(\"Request failed\");`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`return response.json();`): Sends the computed result back cleanly to the caller.",
                  "Line 5 (`})`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`.then(data => console.log(data))`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting to `await res.json()`, getting a promise instead of data."
            ],
            "practice": "Fetch a public JSON API, display three fields and handle an error state.",
            "solution": "fetch('https://jsonplaceholder.typicode.com/todos/1')\n  .then(r => r.json())\n  .then(d => console.log(d.id, d.title, d.completed))\n  .catch(() => console.log('Something went wrong'));",
            "recap": "Fetch API enables you to `fetch(url, options)` makes http requests and returns a promise for a `response`. Remember: Prefer clear const/let scoping and descriptive names when using Fetch API.",
            "why": "Fetch API is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Fetch API in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "fetch(\"https://jsonplaceholder.typicode.com/todos/1\")\n  .then(response => {\n    if (!response.ok) throw new Error(\"Request failed\");",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Fetch API.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Handling HTTP errors",
            "overview": "`fetch` only rejects its promise when the network itself fails. A server response such as 404 or 500 is still a successful fetch, so you must check `response.ok` (true for status 200-299).",
            "steps": [
              "Start with the core goal: `fetch` only rejects its promise when the network itself fails. A server response such as 404 or 500 is still a successful fetch, so you must check `response.ok` (true for status 200-299).",
              "Study the standard syntax pattern (`Handling HTTP errors`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`HTTP 404`).",
              "Avoid common pitfalls (Assuming a failed request throws automatically, then trying to use an error page as data), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Handling HTTP errors in Action",
                "lang": "JavaScript",
                "code": "async function load(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  return res.json();\n}\nload('/missing').catch(e => console.log(e.message));",
                "output": "HTTP 404",
                "lineByLine": [
                  "Line 1 (`async function load(url) {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`const res = await fetch(url);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`if (!res.ok) throw new Error('HTTP ' + res.status);`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`return res.json();`): Sends the computed result back cleanly to the caller.",
                  "Line 5 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`load('/missing').catch(e => console.log(e.message));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Assuming a failed request throws automatically, then trying to use an error page as data."
            ],
            "practice": "Write `getJSON(url)` that throws on non-OK status and handles network failure with a clear message.",
            "solution": "async function getJSON(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error('HTTP ' + res.status);\n    return await res.json();\n  } catch (e) {\n    throw new Error('Request failed: ' + e.message);\n  }\n}",
            "recap": "Handling HTTP errors enables you to `fetch` only rejects its promise when the network itself fails. Remember: Prefer clear const/let scoping and descriptive names when using Handling HTTP errors.",
            "why": "Handling HTTP errors is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Handling HTTP errors in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "async function load(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('HTTP ' + res.status);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Handling HTTP errors.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "JSON data",
            "overview": "JSON is the standard format for APIs. `JSON.parse` converts text to data and throws on invalid input; `JSON.stringify` does the reverse (the third argument adds indentation). Dates become strings; functions and `undefined` are removed.",
            "steps": [
              "Start with the core goal: JSON is the standard format for APIs. `JSON.parse` converts text to data and throws on invalid input; `JSON.stringify` does the reverse (the third argument adds indentation). Dates become strings; functions and `undefined` are removed.",
              "Study the standard syntax pattern (`JSON data`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Assuming every field in a response exists), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "JSON data in Action",
                "lang": "JavaScript",
                "code": "const text = '[{\"n\":\"Asha\",\"age\":25},{\"n\":\"Ravi\"}]';\nconst users = JSON.parse(text);\nconsole.log(users.map(u => `${u.n} (${u.age ?? 'n/a'})`));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const text = '[{\"n\":\"Asha\",\"age\":25},{\"n\":\"Ravi\"}]';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const users = JSON.parse(text);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(users.map(u => `${u.n} (${u.age ?? 'n/a'})`));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Assuming every field in a response exists."
            ],
            "practice": "Parse a JSON string of products and compute the total price.",
            "solution": "const products = JSON.parse('[{\"name\":\"Pen\",\"price\":10},{\"name\":\"Book\",\"price\":90}]');\nconsole.log(products.reduce((sum, p) => sum + p.price, 0)); // 100",
            "recap": "JSON data enables you to json is the standard format for apis. Remember: Prefer clear const/let scoping and descriptive names when using JSON data.",
            "why": "JSON data is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying JSON data in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const text = '[{\"n\":\"Asha\",\"age\":25},{\"n\":\"Ravi\"}]';\nconst users = JSON.parse(text);\nconsole.log(users.map(u => `${u.n} (${u.age ?? 'n/a'})`));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using JSON data.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Promise.all",
            "overview": "`Promise.all([p1, p2, ...])` starts nothing itself; it waits for promises you've already started. It resolves with an array of results in the same order, even if they finish in a different order.",
            "steps": [
              "Start with the core goal: `Promise.all([p1, p2, ...])` starts nothing itself; it waits for promises you've already started. It resolves with an array of results in the same order, even if they finish in a different order.",
              "Study the standard syntax pattern (`Promise.all`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `await` in a loop for independent requests, which runs them one at a time), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Promise.all in Action",
                "lang": "JavaScript",
                "code": "const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.all([wait(300, 'a'), wait(100, 'b')])\n  .then(r => console.log(r));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`Promise.all([wait(300, 'a'), wait(100, 'b')])`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`.then(r => console.log(r));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `await` in a loop for independent requests, which runs them one at a time."
            ],
            "practice": "Fetch three simulated delays in parallel, and measure the total time vs sequential.",
            "recap": "Promise.all enables you to `promise. Remember: Prefer clear const/let scoping and descriptive names when using Promise.all.",
            "why": "Promise.all is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Promise.all in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.all([wait(300, 'a'), wait(100, 'b')])\n  .then(r => console.log(r));",
            "solution": "const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\nPromise.all([wait(300, 'a'), wait(100, 'b')])\n  .then(r => console.log(r));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Promise.all.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Asynchronous JavaScript Hands-On Task",
          "goal": "Apply key concepts from Asynchronous JavaScript inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"Synchronous vs asynchronous\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "console.log('A');\nsetTimeout(() => console.log('C (later)'), 0);\nconsole.log('B');",
          "expected": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
        },
        "quiz": [
          {
            "q": "When working with Asynchronous JavaScript in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using Synchronous vs asynchronous.",
              "Reading a result on the next line after starting an async call.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using Synchronous vs asynchronous."
          },
          {
            "q": "Which concept was covered in \"Synchronous vs asynchronous\"?",
            "options": [
              "Synchronous code runs line by line; each step waits for the previous one.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—Synchronous vs asynchronous teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "12. Error Handling and Debugging",
        "summary": "6 interactive lessons covering Error Handling and Debugging",
        "lessons": [
          {
            "title": "Syntax and runtime errors",
            "overview": "A syntax error means the code isn't valid JavaScript, so nothing runs: missing brackets, bad commas. A runtime error happens while the code runs: `ReferenceError` (unknown name), `TypeError` (wrong type, e.g. calling `undefined`), `RangeError`.",
            "steps": [
              "Start with the core goal: A syntax error means the code isn't valid JavaScript, so nothing runs: missing brackets, bad commas. A runtime error happens while the code runs: `ReferenceError` (unknown name), `TypeError` (wrong type, e.g. calling `undefined`), `RangeError`.",
              "Study the standard syntax pattern (`Syntax and runtime errors`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Ignoring the line number in the message), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Syntax and runtime errors in Action",
                "lang": "JavaScript",
                "code": "try { new Function('let = ;'); } catch (e) { console.log(e.name); }\ntry { missingVar; } catch (e) { console.log(e.name); }\ntry { const n = 1; n(); } catch (e) { console.log(e.name); }",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`try { new Function('let = ;'); } catch (e) { console.log(e.name); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`try { missingVar; } catch (e) { console.log(e.name); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`try { const n = 1; n(); } catch (e) { console.log(e.name); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Ignoring the line number in the message."
            ],
            "practice": "Deliberately cause a ReferenceError, a TypeError and a RangeError, and read each message.",
            "solution": "try { undefinedVar; } catch (e) { console.log(e.name + ': ' + e.message); }\ntry { null.x; } catch (e) { console.log(e.name + ': ' + e.message); }\ntry { new Array(-1); } catch (e) { console.log(e.name + ': ' + e.message); }",
            "recap": "Syntax and runtime errors enables you to a syntax error means the code isn't valid javascript, so nothing runs: missing brackets, bad commas. Remember: Prefer clear const/let scoping and descriptive names when using Syntax and runtime errors.",
            "why": "Syntax and runtime errors is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Syntax and runtime errors in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "try { new Function('let = ;'); } catch (e) { console.log(e.name); }\ntry { missingVar; } catch (e) { console.log(e.name); }\ntry { const n = 1; n(); } catch (e) { console.log(e.name); }",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Syntax and runtime errors.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "try and catch",
            "overview": "Errors happen: bad JSON, missing data, failed requests. Without handling, one error stops the whole script. A `try` block runs risky code; if it throws, JavaScript jumps to `catch` and gives you the error object.",
            "steps": [
              "Start with the core goal: Errors happen: bad JSON, missing data, failed requests. Without handling, one error stops the whole script. A `try` block runs risky code; if it throws, JavaScript jumps to `catch` and gives you the error object.",
              "Study the standard syntax pattern (`try and catch`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Writing an empty `catch {}`. At minimum log the error), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "try and catch in Action",
                "lang": "JavaScript",
                "code": "try {\n  JSON.parse('{bad json}');\n} catch (err) {\n  console.log('Failed:', err.name);\n}\nconsole.log('still running');",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`try {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 2 (`JSON.parse('{bad json}');`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`} catch (err) {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.log('Failed:', err.name);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`console.log('still running');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Writing an empty `catch {}`. At minimum log the error."
            ],
            "practice": "Write `safeParse(text, fallback)` that returns the parsed JSON or the fallback if parsing fails.",
            "recap": "try and catch enables you to errors happen: bad json, missing data, failed requests. Remember: Prefer clear const/let scoping and descriptive names when using try and catch.",
            "why": "try and catch is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying try and catch in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "try {\n  JSON.parse('{bad json}');\n} catch (err) {",
            "solution": "try {\n  JSON.parse('{bad json}');\n} catch (err) {\n  console.log('Failed:', err.name);\n}\nconsole.log('still running');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using try and catch.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "throw",
            "overview": "`throw` stops the current function and sends an error up to the nearest `catch`. Throw `Error` objects (not strings), because they carry a message and a stack trace.",
            "steps": [
              "Start with the core goal: `throw` stops the current function and sends an error up to the nearest `catch`. Throw `Error` objects (not strings), because they carry a message and a stack trace.",
              "Study the standard syntax pattern (`throw`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Throwing plain strings, which have no stack trace), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "throw in Action",
                "lang": "JavaScript",
                "code": "function div(a, b) {\n  if (b === 0) throw new Error('Cannot divide by zero');\n  return a / b;\n}\ntry { div(1, 0); } catch (e) { console.log(e.message); }",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`function div(a, b) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`if (b === 0) throw new Error('Cannot divide by zero');`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`return a / b;`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`try { div(1, 0); } catch (e) { console.log(e.message); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Throwing plain strings, which have no stack trace."
            ],
            "practice": "Write `setAge(n)` that throws for negative or non-numeric input, and catch it.",
            "recap": "throw enables you to `throw` stops the current function and sends an error up to the nearest `catch`. Remember: Prefer clear const/let scoping and descriptive names when using throw.",
            "why": "throw is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying throw in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "function div(a, b) {\n  if (b === 0) throw new Error('Cannot divide by zero');\n  return a / b;",
            "solution": "function div(a, b) {\n  if (b === 0) throw new Error('Cannot divide by zero');\n  return a / b;\n}\ntry { div(1, 0); } catch (e) { console.log(e.message); }",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using throw.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "finally",
            "overview": "`finally` runs after `try` and `catch` no matter what, even when you `return` or throw inside them. That makes it right for cleanup: closing files, hiding spinners, releasing locks.",
            "steps": [
              "Start with the core goal: `finally` runs after `try` and `catch` no matter what, even when you `return` or throw inside them. That makes it right for cleanup: closing files, hiding spinners, releasing locks.",
              "Study the standard syntax pattern (`finally`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Putting cleanup only in `try`, so it's skipped when an error occurs), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "finally in Action",
                "lang": "JavaScript",
                "code": "try {\n  console.log('working');\n  throw new Error('x');\n} catch {\n  console.log('failed');\n} finally {\n  console.log('cleanup');\n}",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`try {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 2 (`console.log('working');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`throw new Error('x');`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`} catch {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`console.log('failed');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`} finally {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Putting cleanup only in `try`, so it's skipped when an error occurs."
            ],
            "practice": "Simulate loading: show 'Loading…', fetch something that fails, show the error, and always print 'Done'.",
            "recap": "finally enables you to `finally` runs after `try` and `catch` no matter what, even when you `return` or throw inside them. Remember: Prefer clear const/let scoping and descriptive names when using finally.",
            "why": "finally is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying finally in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "try {\n  console.log('working');\n  throw new Error('x');",
            "solution": "try {\n  console.log('working');\n  throw new Error('x');\n} catch {\n  console.log('failed');\n} finally {\n  console.log('cleanup');\n}",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using finally.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Debugging with DevTools",
            "overview": "Use a method: reproduce the bug, find where reality differs from your expectation, form a hypothesis and test it. Tools: `console.log`, the Sources tab with breakpoints, the Network tab for requests and the Elements tab for the DOM.",
            "steps": [
              "Start with the core goal: Use a method: reproduce the bug, find where reality differs from your expectation, form a hypothesis and test it. Tools: `console.log`, the Sources tab with breakpoints, the Network tab for requests and the Elements tab for the DOM.",
              "Study the standard syntax pattern (`Debugging with DevTools`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Changing code randomly instead of understanding the cause), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Debugging with DevTools in Action",
                "lang": "JavaScript",
                "code": "function total(items) {\n  let sum = 0;\n  for (const i of items) {\n    // debugger;  // uncomment to pause here\n    sum += i.price;\n  }\n  return sum;\n}\nconsole.log(total([{ price: 5 }, { price: 7 }]));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`function total(items) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`let sum = 0;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`for (const i of items) {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (Comment): debugger;  // uncomment to pause here",
                  "Line 5 (`sum += i.price;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Changing code randomly instead of understanding the cause."
            ],
            "practice": "Set a breakpoint inside a loop and step through it, watching the running total.",
            "solution": "function total(items) {\n  let sum = 0;\n  for (const n of items) {\n    debugger; // pauses here; watch `sum` and `n`, press F10 to step\n    sum += n;\n  }\n  return sum;\n}\nconsole.log(total([1, 2, 3]));",
            "recap": "Debugging with DevTools enables you to use a method: reproduce the bug, find where reality differs from your expectation, form a hypothesis and test it. Remember: Prefer clear const/let scoping and descriptive names when using Debugging with DevTools.",
            "why": "Debugging with DevTools is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Debugging with DevTools in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "function total(items) {\n  let sum = 0;\n  for (const i of items) {",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Debugging with DevTools.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Breakpoints and console methods",
            "overview": "Set a breakpoint by clicking a line number in Sources. Step over (F10), step into (F11), step out (Shift+F11) and resume (F8). Conditional breakpoints pause only when an expression is true; the `debugger` statement pauses in code.",
            "steps": [
              "Start with the core goal: Set a breakpoint by clicking a line number in Sources. Step over (F10), step into (F11), step out (Shift+F11) and resume (F8). Conditional breakpoints pause only when an expression is true; the `debugger` statement pauses in code.",
              "Study the standard syntax pattern (`Breakpoints and console methods`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Leaving `debugger` and noisy logs in production code), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Breakpoints and console methods in Action",
                "lang": "JavaScript",
                "code": "console.group('Order');\nconsole.table([{ item: 'pen', qty: 2 }]);\nconsole.assert(1 === 2, 'math is broken');\nconsole.groupEnd();",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.group('Order');`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`console.table([{ item: 'pen', qty: 2 }]);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`console.assert(1 === 2, 'math is broken');`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.groupEnd();`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Leaving `debugger` and noisy logs in production code."
            ],
            "practice": "Use `console.time` to compare a `for` loop with `reduce` on a large array.",
            "solution": "const big = Array.from({ length: 100000 }, (_, i) => i);\nconsole.time('for');\nlet a = 0; for (let i = 0; i < big.length; i++) a += big[i];\nconsole.timeEnd('for');\nconsole.time('reduce');\nconsole.log(big.reduce((x, y) => x + y, 0));\nconsole.timeEnd('reduce');",
            "recap": "Breakpoints and console methods enables you to set a breakpoint by clicking a line number in sources. Remember: Prefer clear const/let scoping and descriptive names when using Breakpoints and console methods.",
            "why": "Breakpoints and console methods is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Breakpoints and console methods in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.group('Order');\nconsole.table([{ item: 'pen', qty: 2 }]);\nconsole.assert(1 === 2, 'math is broken');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Breakpoints and console methods.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Error Handling and Debugging Hands-On Task",
          "goal": "Apply key concepts from Error Handling and Debugging inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"Syntax and runtime errors\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "try { new Function('let = ;'); } catch (e) { console.log(e.name); }\ntry { missingVar; } catch (e) { console.log(e.name); }\ntry { const n = 1; n(); } catch (e) { console.log(e.name); }",
          "expected": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
        },
        "quiz": [
          {
            "q": "When working with Error Handling and Debugging in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using Syntax and runtime errors.",
              "Ignoring the line number in the message.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using Syntax and runtime errors."
          },
          {
            "q": "Which concept was covered in \"Syntax and runtime errors\"?",
            "options": [
              "A syntax error means the code isn't valid JavaScript, so nothing runs: missing brackets, bad commas.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—Syntax and runtime errors teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "13. JavaScript in Practice",
        "summary": "8 interactive lessons covering JavaScript in Practice",
        "lessons": [
          {
            "title": "JSON",
            "overview": "JSON is a text format for sending data. It looks like a JavaScript object but is stricter: keys need double quotes, no trailing commas, no comments, and only strings, numbers, booleans, `null`, arrays and objects are allowed.",
            "steps": [
              "Start with the core goal: JSON is a text format for sending data. It looks like a JavaScript object but is stricter: keys need double quotes, no trailing commas, no comments, and only strings, numbers, booleans, `null`, arrays and objects are allowed.",
              "Study the standard syntax pattern (`JSON`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Parsing a JSON string that uses single quotes, which isn't valid JSON), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "JSON in Action",
                "lang": "JavaScript",
                "code": "const text = JSON.stringify({ id: 1, tags: ['js'] });\nconsole.log(text);\nconsole.log(JSON.parse(text).tags[0]);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const text = JSON.stringify({ id: 1, tags: ['js'] });`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(text);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(JSON.parse(text).tags[0]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Parsing a JSON string that uses single quotes, which isn't valid JSON."
            ],
            "practice": "Convert an object with a date and a function to JSON and see what is lost. Then parse it back.",
            "recap": "JSON enables you to json is a text format for sending data. Remember: Prefer clear const/let scoping and descriptive names when using JSON.",
            "why": "JSON is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying JSON in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const text = JSON.stringify({ id: 1, tags: ['js'] });\nconsole.log(text);\nconsole.log(JSON.parse(text).tags[0]);",
            "solution": "const text = JSON.stringify({ id: 1, tags: ['js'] });\nconsole.log(text);\nconsole.log(JSON.parse(text).tags[0]);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using JSON.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Date and Math",
            "overview": "`new Date()` creates the current moment, and `new Date(y, monthIndex, d)` a specific one. Months start at 0! Use `getFullYear`, `getDay`, `toISOString` and `Intl.DateTimeFormat` for display.",
            "steps": [
              "Start with the core goal: `new Date()` creates the current moment, and `new Date(y, monthIndex, d)` a specific one. Months start at 0! Use `getFullYear`, `getDay`, `toISOString` and `Intl.DateTimeFormat` for display.",
              "Study the standard syntax pattern (`Date and Math`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Forgetting that January is month 0), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Date and Math in Action",
                "lang": "JavaScript",
                "code": "const d = new Date(2026, 0, 15);\nconsole.log(d.getFullYear(), d.getMonth() + 1);\nconsole.log(Math.round(2.5), Math.floor(-2.5), Math.max(3, 9));\nconsole.log(Math.floor(Math.random() * 6) + 1);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const d = new Date(2026, 0, 15);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(d.getFullYear(), d.getMonth() + 1);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log(Math.round(2.5), Math.floor(-2.5), Math.max(3, 9));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log(Math.floor(Math.random() * 6) + 1);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting that January is month 0."
            ],
            "practice": "Calculate the number of days until the next New Year.",
            "recap": "Date and Math enables you to `new date()` creates the current moment, and `new date(y, monthindex, d)` a specific one. Remember: Prefer clear const/let scoping and descriptive names when using Date and Math.",
            "why": "Date and Math is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Date and Math in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const d = new Date(2026, 0, 15);\nconsole.log(d.getFullYear(), d.getMonth() + 1);\nconsole.log(Math.round(2.5), Math.floor(-2.5), Math.max(3, 9));",
            "solution": "const d = new Date(2026, 0, 15);\nconsole.log(d.getFullYear(), d.getMonth() + 1);\nconsole.log(Math.round(2.5), Math.floor(-2.5), Math.max(3, 9));\nconsole.log(Math.floor(Math.random() * 6) + 1);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Date and Math.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Regular expressions",
            "overview": "A regular expression (regex) describes a pattern of text. Common pieces: `\\d` digits, `\\w` word characters, `.` any character, `+` one or more, `*` zero or more, `?` optional, `^`/`$` start/end, `[]` sets and `()` groups.",
            "steps": [
              "Start with the core goal: A regular expression (regex) describes a pattern of text. Common pieces: `\\d` digits, `\\w` word characters, `.` any character, `+` one or more, `*` zero or more, `?` optional, `^`/`$` start/end, `[]` sets and `()` groups.",
              "Study the standard syntax pattern (`Regular expressions`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Forgetting `^` and `$`, so a pattern matches part of the text and passes bad input), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Regular expressions in Action",
                "lang": "JavaScript",
                "code": "const re = /\\d{3}/g;\nconsole.log(re.test('abc123'));\nconsole.log('a1b22c333'.match(/\\d+/g));\nconsole.log(/^\\S+@\\S+\\.\\S+$/.test('me@mail.com'));",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const re = /\\d{3}/g;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(re.test('abc123'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`console.log('a1b22c333'.match(/\\d+/g));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log(/^\\S+@\\S+\\.\\S+$/.test('me@mail.com'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting `^` and `$`, so a pattern matches part of the text and passes bad input."
            ],
            "practice": "Write a regex to validate a 10-digit phone number, then extract all hashtags from a sentence.",
            "recap": "Regular expressions enables you to a regular expression (regex) describes a pattern of text. Remember: Prefer clear const/let scoping and descriptive names when using Regular expressions.",
            "why": "Regular expressions is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Regular expressions in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const re = /\\d{3}/g;\nconsole.log(re.test('abc123'));\nconsole.log('a1b22c333'.match(/\\d+/g));",
            "solution": "const re = /\\d{3}/g;\nconsole.log(re.test('abc123'));\nconsole.log('a1b22c333'.match(/\\d+/g));\nconsole.log(/^\\S+@\\S+\\.\\S+$/.test('me@mail.com'));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Regular expressions.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Map and Set",
            "overview": "A `Map` stores key-value pairs like an object, but keys can be any type and the insertion order is guaranteed. It has `get`, `set`, `has`, `delete` and `size`.",
            "steps": [
              "Start with the core goal: A `Map` stores key-value pairs like an object, but keys can be any type and the insertion order is guaranteed. It has `get`, `set`, `has`, `delete` and `size`.",
              "Study the standard syntax pattern (`Map and Set`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using `map[key]` syntax on a Map. Use `map.get(key)`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Map and Set in Action",
                "lang": "JavaScript",
                "code": "const m = new Map([['a', 1]]);\nm.set('b', 2);\nconsole.log(m.get('b'), m.size);\nconsole.log([...new Set([1, 2, 2, 3, 3])]);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const m = new Map([['a', 1]]);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`m.set('b', 2);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`console.log(m.get('b'), m.size);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log([...new Set([1, 2, 2, 3, 3])]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `map[key]` syntax on a Map. Use `map.get(key)`."
            ],
            "practice": "Count how often each word appears in a sentence using a Map, then list the unique words with a Set.",
            "recap": "Map and Set enables you to a `map` stores key-value pairs like an object, but keys can be any type and the insertion order is guaranteed. Remember: Prefer clear const/let scoping and descriptive names when using Map and Set.",
            "why": "Map and Set is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Map and Set in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const m = new Map([['a', 1]]);\nm.set('b', 2);\nconsole.log(m.get('b'), m.size);",
            "solution": "const m = new Map([['a', 1]]);\nm.set('b', 2);\nconsole.log(m.get('b'), m.size);\nconsole.log([...new Set([1, 2, 2, 3, 3])]);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Map and Set.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Error objects",
            "overview": "`new Error('message')` creates an error with `name`, `message` and `stack`. Built-ins include `TypeError`, `RangeError` and `SyntaxError`. Extend `Error` for custom types and check with `instanceof`.",
            "steps": [
              "Start with the core goal: `new Error('message')` creates an error with `name`, `message` and `stack`. Built-ins include `TypeError`, `RangeError` and `SyntaxError`. Extend `Error` for custom types and check with `instanceof`.",
              "Study the standard syntax pattern (`Error objects`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Throwing strings instead of Error objects), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Error objects in Action",
                "lang": "JavaScript",
                "code": "class AppError extends Error {}\ntry { null.x; } catch (e) { console.log(e.name); }\ntry { throw new AppError('custom'); }\ncatch (e) { console.log(e instanceof Error, e.message); }",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`class AppError extends Error {}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`try { null.x; } catch (e) { console.log(e.name); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`try { throw new AppError('custom'); }`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`catch (e) { console.log(e instanceof Error, e.message); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Throwing strings instead of Error objects."
            ],
            "practice": "Create `ValidationError` extending `Error` and catch it separately.",
            "recap": "Error objects enables you to `new error('message')` creates an error with `name`, `message` and `stack`. Remember: Prefer clear const/let scoping and descriptive names when using Error objects.",
            "why": "Error objects is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Error objects in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "class AppError extends Error {}\ntry { null.x; } catch (e) { console.log(e.name); }\ntry { throw new AppError('custom'); }",
            "solution": "class AppError extends Error {}\ntry { null.x; } catch (e) { console.log(e.name); }\ntry { throw new AppError('custom'); }\ncatch (e) { console.log(e instanceof Error, e.message); }",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Error objects.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "ES modules",
            "overview": "ES modules are the standard module system. In Node, use `.mjs` or set `\"type\": \"module\"`. They support top-level `await`, strict mode and static `import` analysis, which lets tools remove unused code.",
            "steps": [
              "Start with the core goal: ES modules are the standard module system. In Node, use `.mjs` or set `\"type\": \"module\"`. They support top-level `await`, strict mode and static `import` analysis, which lets tools remove unused code.",
              "Study the standard syntax pattern (`ES modules`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Asha`).",
              "Avoid common pitfalls (Forgetting the `.js` extension in Node), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "ES modules in Action",
                "lang": "JavaScript",
                "code": "// index.html: <script type=\"module\" src=\"app.js\"></script>\nimport { greet } from './utils.js';\nconsole.log(greet('Asha'));",
                "output": "Hello, Asha",
                "lineByLine": [
                  "Line 1 (Comment): index.html: <script type=\"module\" src=\"app.js\"></script>",
                  "Line 2 (`import { greet } from './utils.js';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`console.log(greet('Asha'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting the `.js` extension in Node."
            ],
            "practice": "Convert a CommonJS project to ES modules.",
            "solution": "// package.json: { \"type\": \"module\" }\n// before: const fs = require('fs');\nimport fs from 'node:fs';\n// before: module.exports = fn;\nexport default function fn() {}",
            "recap": "ES modules enables you to es modules are the standard module system. Remember: Prefer clear const/let scoping and descriptive names when using ES modules.",
            "why": "ES modules is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying ES modules in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// index.html: <script type=\"module\" src=\"app.js\"></script>\nimport { greet } from './utils.js';\nconsole.log(greet('Asha'));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using ES modules.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "npm and package.json",
            "overview": "`package.json` describes your project: name, version, scripts and dependencies. `npm install` reads it and downloads packages into `node_modules`; `package-lock.json` records exact versions so everyone gets the same tree.",
            "steps": [
              "Start with the core goal: `package.json` describes your project: name, version, scripts and dependencies. `npm install` reads it and downloads packages into `node_modules`; `package-lock.json` records exact versions so everyone gets the same tree.",
              "Study the standard syntax pattern (`npm and package.json`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`npm start runs node index.js`).",
              "Avoid common pitfalls (Committing `node_modules` to git. Add it to `.gitignore`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "npm and package.json in Action",
                "lang": "JavaScript",
                "code": "// npm init -y && npm install express\n{\n  \"name\": \"demo\",\n  \"type\": \"module\",\n  \"scripts\": { \"start\": \"node index.js\" },\n  \"dependencies\": { \"express\": \"^4.19.0\" }\n}",
                "output": "npm start runs node index.js",
                "lineByLine": [
                  "Line 1 (Comment): npm init -y && npm install express",
                  "Line 2 (`{`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`\"name\": \"demo\",`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`\"type\": \"module\",`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`\"scripts\": { \"start\": \"node index.js\" },`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`\"dependencies\": { \"express\": \"^4.19.0\" }`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Committing `node_modules` to git. Add it to `.gitignore`."
            ],
            "practice": "Run `npm init -y`, add a `start` script and run it.",
            "solution": "// npm init -y\n// package.json -> \"scripts\": { \"start\": \"node index.js\" }\n// npm start",
            "recap": "npm and package.json enables you to `package. Remember: Prefer clear const/let scoping and descriptive names when using npm and package.json.",
            "why": "npm and package.json is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying npm and package.json in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// npm init -y && npm install express\n{\n  \"name\": \"demo\",",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using npm and package.json.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Environment variables in Node.js",
            "overview": "`process.env` holds environment variables as strings. Convert numbers explicitly: `Number(process.env.PORT)`. Provide defaults with `??` and fail early if required values are missing.",
            "steps": [
              "Start with the core goal: `process.env` holds environment variables as strings. Convert numbers explicitly: `Number(process.env.PORT)`. Provide defaults with `??` and fail early if required values are missing.",
              "Study the standard syntax pattern (`Environment variables in Node.js`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Listening on 8080`).",
              "Avoid common pitfalls (Committing `.env` to git), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Environment variables in Node.js in Action",
                "lang": "JavaScript",
                "code": "const port = Number(process.env.PORT) || 3000;\nconsole.log('Listening on', port);\n// PORT=8080 node app.js",
                "output": "Listening on 8080",
                "lineByLine": [
                  "Line 1 (`const port = Number(process.env.PORT) || 3000;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log('Listening on', port);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (Comment): PORT=8080 node app.js"
                ]
              }
            ],
            "commonErrors": [
              "Committing `.env` to git."
            ],
            "practice": "Read `PORT` and `NODE_ENV` and print different messages in each mode.",
            "solution": "const port = Number(process.env.PORT) || 3000;\nif (process.env.NODE_ENV === 'production') console.log('Prod on', port);\nelse console.log('Dev on', port);",
            "recap": "Environment variables in Node.js enables you to `process. Remember: Prefer clear const/let scoping and descriptive names when using Environment variables in Node.js.",
            "why": "Environment variables in Node.js is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Environment variables in Node.js in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const port = Number(process.env.PORT) || 3000;\nconsole.log('Listening on', port);\n// PORT=8080 node app.js",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Environment variables in Node.js.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "JavaScript in Practice Hands-On Task",
          "goal": "Apply key concepts from JavaScript in Practice inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"JSON\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "const text = JSON.stringify({ id: 1, tags: ['js'] });\nconsole.log(text);\nconsole.log(JSON.parse(text).tags[0]);",
          "expected": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
        },
        "quiz": [
          {
            "q": "When working with JavaScript in Practice in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using JSON.",
              "Parsing a JSON string that uses single quotes, which isn't valid JSON.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using JSON."
          },
          {
            "q": "Which concept was covered in \"JSON\"?",
            "options": [
              "JSON is a text format for sending data.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—JSON teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "14. Node.js and Backend Basics",
        "summary": "11 interactive lessons covering Node.js and Backend Basics",
        "lessons": [
          {
            "title": "What is Node.js?",
            "overview": "Node.js is a runtime that lets you run JavaScript outside a browser. It is built on Chrome's V8 engine and adds APIs for files, networking and processes instead of the DOM.",
            "steps": [
              "Start with the core goal: Node.js is a runtime that lets you run JavaScript outside a browser. It is built on Chrome's V8 engine and adds APIs for files, networking and processes instead of the DOM.",
              "Study the standard syntax pattern (`What is Node.js?`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Node version: v22.x`).",
              "Avoid common pitfalls (Writing code that blocks the event loop, which delays every request), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "What is Node.js? in Action",
                "lang": "JavaScript",
                "code": "// save as hello.js, run: node hello.js\nconsole.log('Node version:', process.version);",
                "output": "Node version: v22.x",
                "lineByLine": [
                  "Line 1 (Comment): save as hello.js, run: node hello.js",
                  "Line 2 (`console.log('Node version:', process.version);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Writing code that blocks the event loop, which delays every request."
            ],
            "practice": "Run `node -v`, then write a script that prints `process.platform`.",
            "solution": "// node -v\nconsole.log(process.platform);",
            "recap": "What is Node.js? enables you to node. Remember: Prefer clear const/let scoping and descriptive names when using What is Node.js?.",
            "why": "What is Node.js? is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying What is Node.js? in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// save as hello.js, run: node hello.js\nconsole.log('Node version:', process.version);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using What is Node.js?.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Running scripts with Node",
            "overview": "Run a file with `node file.js`. Command-line arguments are in `process.argv` (the first two entries are Node and the script path). Use `process.exit(code)` to stop with an exit code.",
            "steps": [
              "Start with the core goal: Run a file with `node file.js`. Command-line arguments are in `process.argv` (the first two entries are Node and the script path). Use `process.exit(code)` to stop with an exit code.",
              "Study the standard syntax pattern (`Running scripts with Node`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Asha`).",
              "Avoid common pitfalls (Forgetting that `process.argv[0]` and `[1]` aren't your arguments), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Running scripts with Node in Action",
                "lang": "JavaScript",
                "code": "// node greet.js Asha\nconst name = process.argv[2] ?? 'world';\nconsole.log(`Hello, ${name}`);",
                "output": "Hello, Asha",
                "lineByLine": [
                  "Line 1 (Comment): node greet.js Asha",
                  "Line 2 (`const name = process.argv[2] ?? 'world';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(`Hello, ${name}`);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting that `process.argv[0]` and `[1]` aren't your arguments."
            ],
            "practice": "Write a script that takes two numbers as arguments and prints their sum.",
            "solution": "// sum.js  ->  node sum.js 4 6\nconst [a, b] = process.argv.slice(2).map(Number);\nconsole.log(a + b);",
            "recap": "Running scripts with Node enables you to run a file with `node file. Remember: Prefer clear const/let scoping and descriptive names when using Running scripts with Node.",
            "why": "Running scripts with Node is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Running scripts with Node in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// node greet.js Asha\nconst name = process.argv[2] ?? 'world';\nconsole.log(`Hello, ${name}`);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Running scripts with Node.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "CommonJS and ES modules",
            "overview": "CommonJS (`require`, `module.exports`) is Node's original, synchronous module system. ES modules (`import`, `export`) are the official standard, support top-level `await` and work in browsers too.",
            "steps": [
              "Start with the core goal: CommonJS (`require`, `module.exports`) is Node's original, synchronous module system. ES modules (`import`, `export`) are the official standard, support top-level `await` and work in browsers too.",
              "Study the standard syntax pattern (`CommonJS and ES modules`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Both load the fs module`).",
              "Avoid common pitfalls (Mixing `require` and `import` in the same file), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "CommonJS and ES modules in Action",
                "lang": "JavaScript",
                "code": "// CommonJS\nconst fs = require('fs');\nmodule.exports = { read: fs.readFileSync };\n// ES module\nimport { readFileSync } from 'node:fs';\nexport { readFileSync as read };",
                "output": "Both load the fs module",
                "lineByLine": [
                  "Line 1 (Comment): CommonJS",
                  "Line 2 (`const fs = require('fs');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`module.exports = { read: fs.readFileSync };`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (Comment): ES module",
                  "Line 5 (`import { readFileSync } from 'node:fs';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 6 (`export { readFileSync as read };`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Mixing `require` and `import` in the same file."
            ],
            "practice": "Convert a small CommonJS file to ES modules and run it.",
            "solution": "// CommonJS: const add = (a, b) => a + b; module.exports = { add };\n// ESM:\nexport const add = (a, b) => a + b;\nimport { add } from './math.js';",
            "recap": "CommonJS and ES modules enables you to commonjs (`require`, `module. Remember: Prefer clear const/let scoping and descriptive names when using CommonJS and ES modules.",
            "why": "CommonJS and ES modules is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying CommonJS and ES modules in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// CommonJS\nconst fs = require('fs');\nmodule.exports = { read: fs.readFileSync };",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using CommonJS and ES modules.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "npm packages",
            "overview": "`npm install pkg` adds a runtime dependency, `-D` a development one. Packages live in `node_modules`; versions are recorded in `package.json` and `package-lock.json`. Use `npx` to run package tools without installing.",
            "steps": [
              "Start with the core goal: `npm install pkg` adds a runtime dependency, `-D` a development one. Packages live in `node_modules`; versions are recorded in `package.json` and `package-lock.json`. Use `npx` to run package tools without installing.",
              "Study the standard syntax pattern (`npm packages`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`[[1,2],[3,4]]`).",
              "Avoid common pitfalls (Installing packages for tiny tasks that a few lines can do), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "npm packages in Action",
                "lang": "JavaScript",
                "code": "// npm install lodash\n// npm install -D nodemon\nimport _ from 'lodash';\nconsole.log(_.chunk([1, 2, 3, 4], 2));",
                "output": "[[1,2],[3,4]]",
                "lineByLine": [
                  "Line 1 (Comment): npm install lodash",
                  "Line 2 (Comment): npm install -D nodemon",
                  "Line 3 (`import _ from 'lodash';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 4 (`console.log(_.chunk([1, 2, 3, 4], 2));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Installing packages for tiny tasks that a few lines can do."
            ],
            "practice": "Install `lodash`, use `_.chunk`, then remove it with `npm uninstall`.",
            "solution": "// npm install lodash\nimport _ from 'lodash';\nconsole.log(_.chunk([1, 2, 3, 4, 5], 2)); // [[1,2],[3,4],[5]]\n// npm uninstall lodash",
            "recap": "npm packages enables you to `npm install pkg` adds a runtime dependency, `-d` a development one. Remember: Prefer clear const/let scoping and descriptive names when using npm packages.",
            "why": "npm packages is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying npm packages in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// npm install lodash\n// npm install -D nodemon\nimport _ from 'lodash';",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using npm packages.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "File system basics",
            "overview": "The `fs` module reads and writes files. The promise version (`node:fs/promises`) works with `async/await` and doesn't block the event loop. The synchronous versions (`readFileSync`) are fine at startup but bad in servers.",
            "steps": [
              "Start with the core goal: The `fs` module reads and writes files. The promise version (`node:fs/promises`) works with `async/await` and doesn't block the event loop. The synchronous versions (`readFileSync`) are fine at startup but bad in servers.",
              "Study the standard syntax pattern (`File system basics`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hi`).",
              "Avoid common pitfalls (Using `readFileSync` inside request handlers), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "File system basics in Action",
                "lang": "JavaScript",
                "code": "import { readFile, writeFile } from 'node:fs/promises';\nawait writeFile('note.txt', 'Hi');\nconsole.log(await readFile('note.txt', 'utf8'));",
                "output": "Hi",
                "lineByLine": [
                  "Line 1 (`import { readFile, writeFile } from 'node:fs/promises';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`await writeFile('note.txt', 'Hi');`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`console.log(await readFile('note.txt', 'utf8'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using `readFileSync` inside request handlers."
            ],
            "practice": "Write a script that reads a JSON file, adds a field and saves it back.",
            "solution": "import { readFile, writeFile } from 'node:fs/promises';\nconst data = JSON.parse(await readFile('data.json', 'utf8'));\ndata.updated = true;\nawait writeFile('data.json', JSON.stringify(data, null, 2));",
            "recap": "File system basics enables you to the `fs` module reads and writes files. Remember: Prefer clear const/let scoping and descriptive names when using File system basics.",
            "why": "File system basics is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying File system basics in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "import { readFile, writeFile } from 'node:fs/promises';\nawait writeFile('note.txt', 'Hi');\nconsole.log(await readFile('note.txt', 'utf8'));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using File system basics.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "HTTP server basics",
            "overview": "`http.createServer(handler)` calls your handler for every request with `req` (method, URL, headers) and `res`. You set a status code and headers with `res.writeHead`, then finish with `res.end(body)`.",
            "steps": [
              "Start with the core goal: `http.createServer(handler)` calls your handler for every request with `req` (method, URL, headers) and `res`. You set a status code and headers with `res.writeHead`, then finish with `res.end(body)`.",
              "Study the standard syntax pattern (`HTTP server basics`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Visit http://localhost:3000 → Hello from Node`).",
              "Avoid common pitfalls (Forgetting `res.end()`, so the browser waits forever), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "HTTP server basics in Action",
                "lang": "JavaScript",
                "code": "import http from 'node:http';\nhttp.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain' });\n  res.end('Hello from Node');\n}).listen(3000);",
                "output": "Visit http://localhost:3000 → Hello from Node",
                "lineByLine": [
                  "Line 1 (`import http from 'node:http';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`http.createServer((req, res) => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`res.writeHead(200, { 'Content-Type': 'text/plain' });`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`res.end('Hello from Node');`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}).listen(3000);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Forgetting `res.end()`, so the browser waits forever."
            ],
            "practice": "Create a server returning 'Home' on `/` and a JSON object on `/api`, and 404 for everything else.",
            "solution": "import http from 'node:http';\nhttp.createServer((req, res) => {\n  if (req.url === '/') { res.end('Home'); }\n  else if (req.url === '/api') {\n    res.setHeader('Content-Type', 'application/json');\n    res.end(JSON.stringify({ ok: true }));\n  } else { res.statusCode = 404; res.end('Not found'); }\n}).listen(3000);",
            "recap": "HTTP server basics enables you to `http. Remember: Prefer clear const/let scoping and descriptive names when using HTTP server basics.",
            "why": "HTTP server basics is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying HTTP server basics in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "import http from 'node:http';\nhttp.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain' });",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using HTTP server basics.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Express.js introduction",
            "overview": "Express is a minimal web framework for Node. It adds routing (`app.get`, `app.post`), middleware (functions that run for each request, such as `express.json()`) and convenient helpers like `res.json` and `res.status`.",
            "steps": [
              "Start with the core goal: Express is a minimal web framework for Node. It adds routing (`app.get`, `app.post`), middleware (functions that run for each request, such as `express.json()`) and convenient helpers like `res.json` and `res.status`.",
              "Study the standard syntax pattern (`Express.js introduction`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Visit http://localhost:3000 → Hello Express`).",
              "Avoid common pitfalls (Registering routes before `express.json()` and getting an empty `req.body`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Express.js introduction in Action",
                "lang": "JavaScript",
                "code": "import express from 'express';\nconst app = express();\napp.get('/', (req, res) => res.send('Hello Express'));\napp.listen(3000);",
                "output": "Visit http://localhost:3000 → Hello Express",
                "lineByLine": [
                  "Line 1 (`import express from 'express';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`const app = express();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`app.get('/', (req, res) => res.send('Hello Express'));`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`app.listen(3000);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Registering routes before `express.json()` and getting an empty `req.body`."
            ],
            "practice": "Create an Express app with `/` and `/about` routes and a 404 handler.",
            "solution": "import express from 'express';\nconst app = express();\napp.get('/', (req, res) => res.send('Home'));\napp.get('/about', (req, res) => res.send('About'));\napp.use((req, res) => res.status(404).send('Not found'));\napp.listen(3000);",
            "recap": "Express.js introduction enables you to express is a minimal web framework for node. Remember: Prefer clear const/let scoping and descriptive names when using Express.js introduction.",
            "why": "Express.js introduction is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Express.js introduction in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "import express from 'express';\nconst app = express();\napp.get('/', (req, res) => res.send('Hello Express'));",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Express.js introduction.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Routes and request/response",
            "overview": "A route pairs an HTTP method with a path. Dynamic parts like `/users/:id` appear in `req.params`; query strings (`?q=js`) in `req.query`; JSON bodies in `req.body`.",
            "steps": [
              "Start with the core goal: A route pairs an HTTP method with a path. Dynamic parts like `/users/:id` appear in `req.params`; query strings (`?q=js`) in `req.query`; JSON bodies in `req.body`.",
              "Study the standard syntax pattern (`Routes and request/response`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"id\":\"5\",\"q\":\"js\"}`).",
              "Avoid common pitfalls (Sending two responses, which throws 'Cannot set headers after they are sent'), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Routes and request/response in Action",
                "lang": "JavaScript",
                "code": "app.get('/users/:id', (req, res) => {\n  res.json({ id: req.params.id, q: req.query.q });\n});\n// GET /users/5?q=js",
                "output": "{\"id\":\"5\",\"q\":\"js\"}",
                "lineByLine": [
                  "Line 1 (`app.get('/users/:id', (req, res) => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`res.json({ id: req.params.id, q: req.query.q });`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`});`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (Comment): GET /users/5?q=js"
                ]
              }
            ],
            "commonErrors": [
              "Sending two responses, which throws 'Cannot set headers after they are sent'."
            ],
            "practice": "Add `GET /users/:id` that returns a user or a 404 JSON error.",
            "solution": "app.get('/users/:id', (req, res) => {\n  const user = users.find(u => u.id === Number(req.params.id));\n  if (!user) return res.status(404).json({ error: 'User not found' });\n  res.json(user);\n});",
            "recap": "Routes and request/response enables you to a route pairs an http method with a path. Remember: Prefer clear const/let scoping and descriptive names when using Routes and request/response.",
            "why": "Routes and request/response is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Routes and request/response in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "app.get('/users/:id', (req, res) => {\n  res.json({ id: req.params.id, q: req.query.q });\n});",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Routes and request/response.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "REST API basics",
            "overview": "REST organises an API around resources with consistent URLs and HTTP methods: `GET /todos` lists, `GET /todos/1` reads one, `POST /todos` creates, `PUT`/`PATCH` updates and `DELETE` removes.",
            "steps": [
              "Start with the core goal: REST organises an API around resources with consistent URLs and HTTP methods: `GET /todos` lists, `GET /todos/1` reads one, `POST /todos` creates, `PUT`/`PATCH` updates and `DELETE` removes.",
              "Study the standard syntax pattern (`REST API basics`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`201 Created with the new todo`).",
              "Avoid common pitfalls (Using verbs in URLs like `/getUsers` instead of `GET /users`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "REST API basics in Action",
                "lang": "JavaScript",
                "code": "app.get('/todos', (req, res) => res.json(todos));\napp.post('/todos', (req, res) => {\n  todos.push(req.body);\n  res.status(201).json(req.body);\n});\napp.delete('/todos/:id', (req, res) => res.sendStatus(204));",
                "output": "201 Created with the new todo",
                "lineByLine": [
                  "Line 1 (`app.get('/todos', (req, res) => res.json(todos));`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`app.post('/todos', (req, res) => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`todos.push(req.body);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`res.status(201).json(req.body);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`});`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`app.delete('/todos/:id', (req, res) => res.sendStatus(204));`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Using verbs in URLs like `/getUsers` instead of `GET /users`."
            ],
            "practice": "Design the routes and status codes for a simple 'notes' API on paper, then implement them.",
            "solution": "// GET /notes -> 200 | GET /notes/:id -> 200 or 404\n// POST /notes -> 201 | PUT /notes/:id -> 200 or 404 | DELETE /notes/:id -> 204\napp.post('/notes', (req, res) => {\n  const note = { id: Date.now(), ...req.body };\n  notes.push(note);\n  res.status(201).json(note);\n});",
            "recap": "REST API basics enables you to rest organises an api around resources with consistent urls and http methods: `get /todos` lists, `get /todos/1` reads one, `post /todos` creates, `put`/`patch` updates and `delete` removes. Remember: Prefer clear const/let scoping and descriptive names when using REST API basics.",
            "why": "REST API basics is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying REST API basics in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "app.get('/todos', (req, res) => res.json(todos));\napp.post('/todos', (req, res) => {\n  todos.push(req.body);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using REST API basics.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Environment variables",
            "overview": "Environment variables keep configuration and secrets out of source code: ports, database URLs, API keys. Read them with `process.env.NAME`; values are always strings.",
            "steps": [
              "Start with the core goal: Environment variables keep configuration and secrets out of source code: ports, database URLs, API keys. Read them with `process.env.NAME`; values are always strings.",
              "Study the standard syntax pattern (`Environment variables`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Key loaded: 6 chars`).",
              "Avoid common pitfalls (Committing real secrets to a public repository), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Environment variables in Action",
                "lang": "JavaScript",
                "code": "// .env: API_KEY=abc123\nconst key = process.env.API_KEY;\nif (!key) throw new Error('API_KEY missing');\nconsole.log('Key loaded:', key.length, 'chars');",
                "output": "Key loaded: 6 chars",
                "lineByLine": [
                  "Line 1 (Comment): .env: API_KEY=abc123",
                  "Line 2 (`const key = process.env.API_KEY;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`if (!key) throw new Error('API_KEY missing');`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`console.log('Key loaded:', key.length, 'chars');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Committing real secrets to a public repository."
            ],
            "practice": "Make a server that reads `PORT` and fails with a clear message if `API_KEY` is missing.",
            "solution": "if (!process.env.API_KEY) {\n  console.error('Missing API_KEY');\n  process.exit(1);\n}\nconst port = process.env.PORT || 3000;",
            "recap": "Environment variables enables you to environment variables keep configuration and secrets out of source code: ports, database urls, api keys. Remember: Prefer clear const/let scoping and descriptive names when using Environment variables.",
            "why": "Environment variables is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Environment variables in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// .env: API_KEY=abc123\nconst key = process.env.API_KEY;\nif (!key) throw new Error('API_KEY missing');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Environment variables.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Backend project structure",
            "overview": "Separate responsibilities: `routes` map URLs to handlers, `controllers` handle requests, `services` contain business logic, `models` talk to data, `middleware` holds shared checks. Configuration comes from environment variables.",
            "steps": [
              "Start with the core goal: Separate responsibilities: `routes` map URLs to handlers, `controllers` handle requests, `services` contain business logic, `models` talk to data, `middleware` holds shared checks. Configuration comes from environment variables.",
              "Study the standard syntax pattern (`Backend project structure`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Each layer has one responsibility`).",
              "Avoid common pitfalls (Putting all logic inside route handlers), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Backend project structure in Action",
                "lang": "JavaScript",
                "code": "// npm init -y\nproject/\n  src/\n    routes/todos.js\n    controllers/todoController.js\n    services/todoService.js\n    app.js\n  .env\n  package.json",
                "output": "Each layer has one responsibility",
                "lineByLine": [
                  "Line 1 (Comment): npm init -y",
                  "Line 2 (`project/`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`src/`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`routes/todos.js`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`controllers/todoController.js`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`services/todoService.js`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Putting all logic inside route handlers."
            ],
            "practice": "Sketch a folder layout for a 'notes' API and say where validation belongs.",
            "solution": "// notes-api/\n//   src/routes/notes.js         (URL -> handler)\n//   src/controllers/notes.js    (logic)\n//   src/middleware/validate.js  <- validation goes here, before controllers\n//   server.js, .env, package.json",
            "recap": "Backend project structure enables you to separate responsibilities: `routes` map urls to handlers, `controllers` handle requests, `services` contain business logic, `models` talk to data, `middleware` holds shared checks. Remember: Prefer clear const/let scoping and descriptive names when using Backend project structure.",
            "why": "Backend project structure is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Backend project structure in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// npm init -y\nproject/\n  src/",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Backend project structure.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Node.js and Backend Basics Hands-On Task",
          "goal": "Apply key concepts from Node.js and Backend Basics inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"What is Node.js?\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "// save as hello.js, run: node hello.js\nconsole.log('Node version:', process.version);",
          "expected": "Node version: v22.x"
        },
        "quiz": [
          {
            "q": "When working with Node.js and Backend Basics in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using What is Node.js?.",
              "Writing code that blocks the event loop, which delays every request.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using What is Node.js?."
          },
          {
            "q": "Which concept was covered in \"What is Node.js?\"?",
            "options": [
              "Node.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—What is Node.js? teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "15. Advanced Concepts",
        "summary": "11 interactive lessons covering Advanced Concepts",
        "lessons": [
          {
            "title": "Execution context",
            "overview": "When code runs, JavaScript creates an execution context holding the variables, `this` and a link to the outer scope. There's a global context and one for each function call. They're managed on the call stack.",
            "steps": [
              "Start with the core goal: When code runs, JavaScript creates an execution context holding the variables, `this` and a link to the outer scope. There's a global context and one for each function call. They're managed on the call stack.",
              "Study the standard syntax pattern (`Execution context`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Believing variables can't be used before their line; `var` and functions can (hoisting)), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Execution context in Action",
                "lang": "JavaScript",
                "code": "var a = 1;\nfunction outer() {\n  var a = 2;\n  function inner() { return a; }\n  return inner();\n}\nconsole.log(outer(), a);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`var a = 1;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`function outer() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`var a = 2;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`function inner() { return a; }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`return inner();`): Sends the computed result back cleanly to the caller.",
                  "Line 6 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Believing variables can't be used before their line; `var` and functions can (hoisting)."
            ],
            "practice": "Draw the call stack for three nested function calls.",
            "solution": "function c() { console.log('c'); }\nfunction b() { c(); }\nfunction a() { b(); }\na();\n// stack: global -> a -> b -> c, then c, b, a pop off",
            "recap": "Execution context enables you to when code runs, javascript creates an execution context holding the variables, `this` and a link to the outer scope. Remember: Prefer clear const/let scoping and descriptive names when using Execution context.",
            "why": "Execution context is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Execution context in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "var a = 1;\nfunction outer() {\n  var a = 2;",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Execution context.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Call stack",
            "overview": "The call stack records which function is currently running and where to return. Calling a function pushes a frame on top; returning pops it off. JavaScript can only run the top frame.",
            "steps": [
              "Start with the core goal: The call stack records which function is currently running and where to return. Calling a function pushes a frame on top; returning pops it off. JavaScript can only run the top frame.",
              "Study the standard syntax pattern (`Call stack`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Reading only the top line of a stack trace. The calling functions often show the real cause), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Call stack in Action",
                "lang": "JavaScript",
                "code": "function a() { return b(); }\nfunction b() { return c(); }\nfunction c() { return new Error().stack.split('\\n').length > 1; }\nconsole.log(a());\ntry { (function f() { f(); })(); } catch (e) { console.log(e.name); }",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`function a() { return b(); }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`function b() { return c(); }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`function c() { return new Error().stack.split('\\n').length > 1; }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`console.log(a());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`try { (function f() { f(); })(); } catch (e) { console.log(e.name); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Reading only the top line of a stack trace. The calling functions often show the real cause."
            ],
            "practice": "Write three functions calling each other and throw an error at the end. Read the stack trace from top to bottom.",
            "recap": "Call stack enables you to the call stack records which function is currently running and where to return. Remember: Prefer clear const/let scoping and descriptive names when using Call stack.",
            "why": "Call stack is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Call stack in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "function a() { return b(); }\nfunction b() { return c(); }\nfunction c() { return new Error().stack.split('\\n').length > 1; }",
            "solution": "function a() { return b(); }\nfunction b() { return c(); }\nfunction c() { return new Error().stack.split('\\n').length > 1; }\nconsole.log(a());\ntry { (function f() { f(); })(); } catch (e) { console.log(e.name); }",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Call stack.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Hoisting",
            "overview": "Before running a scope, JavaScript scans it and registers declarations. This is called hoisting. It looks as if declarations move to the top, though nothing physically moves.",
            "steps": [
              "Start with the core goal: Before running a scope, JavaScript scans it and registers declarations. This is called hoisting. It looks as if declarations move to the top, though nothing physically moves.",
              "Study the standard syntax pattern (`Hoisting`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Assuming `var x = 5` is hoisted with its value. Only the declaration is hoisted; the assignment stays in place), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Hoisting in Action",
                "lang": "JavaScript",
                "code": "console.log(typeof hello);\nfunction hello() {}\nconsole.log(v);\nvar v = 5;",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log(typeof hello);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`function hello() {}`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(v);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`var v = 5;`): Declares the binding or reusable function cleanly before executing the logic below."
                ]
              }
            ],
            "commonErrors": [
              "Assuming `var x = 5` is hoisted with its value. Only the declaration is hoisted; the assignment stays in place."
            ],
            "practice": "Predict what each `console.log` prints, then add a `let` version and see the ReferenceError.",
            "recap": "Hoisting enables you to before running a scope, javascript scans it and registers declarations. Remember: Prefer clear const/let scoping and descriptive names when using Hoisting.",
            "why": "Hoisting is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Hoisting in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log(typeof hello);\nfunction hello() {}\nconsole.log(v);",
            "solution": "console.log(typeof hello);\nfunction hello() {}\nconsole.log(v);\nvar v = 5;",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Hoisting.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Lexical environment",
            "overview": "A lexical environment stores a scope's variables and a reference to its parent. 'Lexical' means scope is decided by where code is written. Name lookup walks up the chain until found, or throws a `ReferenceError`.",
            "steps": [
              "Start with the core goal: A lexical environment stores a scope's variables and a reference to its parent. 'Lexical' means scope is decided by where code is written. Name lookup walks up the chain until found, or throws a `ReferenceError`.",
              "Study the standard syntax pattern (`Lexical environment`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Expecting a function to see variables of whoever called it), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Lexical environment in Action",
                "lang": "JavaScript",
                "code": "const x = 'global';\nfunction outer() {\n  const x = 'outer';\n  return () => x;\n}\nfunction test() {\n  const x = 'test';\n  return outer()();\n}\nconsole.log(test());",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const x = 'global';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`function outer() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`const x = 'outer';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`return () => x;`): Sends the computed result back cleanly to the caller.",
                  "Line 5 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`function test() {`): Declares the binding or reusable function cleanly before executing the logic below."
                ]
              }
            ],
            "commonErrors": [
              "Expecting a function to see variables of whoever called it."
            ],
            "practice": "Predict which `x` is used in a function defined in one scope and called from another.",
            "solution": "const x = 'global';\nfunction show() { console.log(x); }\nfunction run() { const x = 'local'; show(); }\nrun(); // 'global' (scope is where the function was defined)",
            "recap": "Lexical environment enables you to a lexical environment stores a scope's variables and a reference to its parent. Remember: Prefer clear const/let scoping and descriptive names when using Lexical environment.",
            "why": "Lexical environment is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Lexical environment in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const x = 'global';\nfunction outer() {\n  const x = 'outer';",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Lexical environment.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Prototype chain",
            "overview": "Every object has a hidden link to another object, its prototype. When you read a property that isn't on the object itself, JavaScript follows the link and looks there, then at that object's prototype, and so on until `null`. This is the prototype chain.",
            "steps": [
              "Start with the core goal: Every object has a hidden link to another object, its prototype. When you read a property that isn't on the object itself, JavaScript follows the link and looks there, then at that object's prototype, and so on until `null`. This is the prototype chain.",
              "Study the standard syntax pattern (`Prototype chain`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Putting a method inside the constructor, creating a new copy for every object. Define it in the class body instead), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Prototype chain in Action",
                "lang": "JavaScript",
                "code": "const animal = { eats: true };\nconst dog = Object.create(animal);\ndog.barks = true;\nconsole.log(dog.eats, Object.getPrototypeOf(dog) === animal);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const animal = { eats: true };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const dog = Object.create(animal);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`dog.barks = true;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.log(dog.eats, Object.getPrototypeOf(dog) === animal);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Putting a method inside the constructor, creating a new copy for every object. Define it in the class body instead."
            ],
            "practice": "Create `animal`, then `dog = Object.create(animal)`. Add `speak` to `animal` and call it on `dog`. Then override it on `dog`.",
            "recap": "Prototype chain enables you to every object has a hidden link to another object, its prototype. Remember: Prefer clear const/let scoping and descriptive names when using Prototype chain.",
            "why": "Prototype chain is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Prototype chain in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const animal = { eats: true };\nconst dog = Object.create(animal);\ndog.barks = true;",
            "solution": "const animal = { eats: true };\nconst dog = Object.create(animal);\ndog.barks = true;\nconsole.log(dog.eats, Object.getPrototypeOf(dog) === animal);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Prototype chain.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "this binding",
            "overview": "The value of `this` depends on how a function is called: as a method (`obj.f()`), plainly (`f()`), with `new`, or with `call`, `apply` and `bind`. In strict mode a plain call gives `undefined`.",
            "steps": [
              "Start with the core goal: The value of `this` depends on how a function is called: as a method (`obj.f()`), plainly (`f()`), with `new`, or with `call`, `apply` and `bind`. In strict mode a plain call gives `undefined`.",
              "Study the standard syntax pattern (`this binding`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using an arrow function as an object method and expecting `this` to be the object), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "this binding in Action",
                "lang": "JavaScript",
                "code": "const u = { n: 'Asha' };\nfunction hi() { return 'Hi ' + this.n; }\nconsole.log(hi.call(u));\nconst bound = hi.bind({ n: 'Ravi' });\nconsole.log(bound());",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const u = { n: 'Asha' };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`function hi() { return 'Hi ' + this.n; }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(hi.call(u));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`const bound = hi.bind({ n: 'Ravi' });`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`console.log(bound());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Using an arrow function as an object method and expecting `this` to be the object."
            ],
            "practice": "Write an object with a method that uses `setTimeout`. Make it print `this.name` correctly using an arrow function.",
            "recap": "this binding enables you to the value of `this` depends on how a function is called: as a method (`obj. Remember: Prefer clear const/let scoping and descriptive names when using this binding.",
            "why": "this binding is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying this binding in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const u = { n: 'Asha' };\nfunction hi() { return 'Hi ' + this.n; }\nconsole.log(hi.call(u));",
            "solution": "const u = { n: 'Asha' };\nfunction hi() { return 'Hi ' + this.n; }\nconsole.log(hi.call(u));\nconst bound = hi.bind({ n: 'Ravi' });\nconsole.log(bound());",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using this binding.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Event loop",
            "overview": "JavaScript runs your code on a single thread, one task at a time. So how does a timer or a network request not freeze the page? The browser (or Node) handles that waiting outside the engine and queues a callback when the work is done.",
            "steps": [
              "Start with the core goal: JavaScript runs your code on a single thread, one task at a time. So how does a timer or a network request not freeze the page? The browser (or Node) handles that waiting outside the engine and queues a callback when the work is done.",
              "Study the standard syntax pattern (`Event loop`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Believing `setTimeout(fn, 0)` runs immediately. It runs after the current code and all pending microtasks), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Event loop in Action",
                "lang": "JavaScript",
                "code": "console.log('1 sync');\nsetTimeout(() => console.log('4 timeout'), 0);\nPromise.resolve().then(() => console.log('3 promise'));\nconsole.log('2 sync');",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`console.log('1 sync');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`setTimeout(() => console.log('4 timeout'), 0);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`Promise.resolve().then(() => console.log('3 promise'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log('2 sync');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Believing `setTimeout(fn, 0)` runs immediately. It runs after the current code and all pending microtasks."
            ],
            "practice": "Predict the printed order of: sync log, `setTimeout`, `Promise.then`, `queueMicrotask`, sync log. Then run it and check.",
            "recap": "Event loop enables you to javascript runs your code on a single thread, one task at a time. Remember: Prefer clear const/let scoping and descriptive names when using Event loop.",
            "why": "Event loop is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Event loop in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "console.log('1 sync');\nsetTimeout(() => console.log('4 timeout'), 0);\nPromise.resolve().then(() => console.log('3 promise'));",
            "solution": "console.log('1 sync');\nsetTimeout(() => console.log('4 timeout'), 0);\nPromise.resolve().then(() => console.log('3 promise'));\nconsole.log('2 sync');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Event loop.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Microtasks and macrotasks",
            "overview": "After running a task, JavaScript runs every microtask (promise callbacks, `queueMicrotask`) before the next macrotask (`setTimeout`, I/O, events, rendering). So promises beat timers even with 0 ms delay.",
            "steps": [
              "Start with the core goal: After running a task, JavaScript runs every microtask (promise callbacks, `queueMicrotask`) before the next macrotask (`setTimeout`, I/O, events, rendering). So promises beat timers even with 0 ms delay.",
              "Study the standard syntax pattern (`Microtasks and macrotasks`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Expecting `setTimeout(fn, 0)` to run before a resolved promise), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Microtasks and macrotasks in Action",
                "lang": "JavaScript",
                "code": "setTimeout(() => console.log('macro'), 0);\nqueueMicrotask(() => console.log('micro 1'));\nPromise.resolve().then(() => console.log('micro 2'));\nconsole.log('sync');",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`setTimeout(() => console.log('macro'), 0);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`queueMicrotask(() => console.log('micro 1'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`Promise.resolve().then(() => console.log('micro 2'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`console.log('sync');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Expecting `setTimeout(fn, 0)` to run before a resolved promise."
            ],
            "practice": "Predict and verify the order of sync code, a timer, a promise and `queueMicrotask`.",
            "recap": "Microtasks and macrotasks enables you to after running a task, javascript runs every microtask (promise callbacks, `queuemicrotask`) before the next macrotask (`settimeout`, i/o, events, rendering). Remember: Prefer clear const/let scoping and descriptive names when using Microtasks and macrotasks.",
            "why": "Microtasks and macrotasks is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Microtasks and macrotasks in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "setTimeout(() => console.log('macro'), 0);\nqueueMicrotask(() => console.log('micro 1'));\nPromise.resolve().then(() => console.log('micro 2'));",
            "solution": "setTimeout(() => console.log('macro'), 0);\nqueueMicrotask(() => console.log('micro 1'));\nPromise.resolve().then(() => console.log('micro 2'));\nconsole.log('sync');",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Microtasks and macrotasks.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Iterators and generators",
            "overview": "An iterable has `[Symbol.iterator]()` returning an iterator with `next()`. `for...of`, spread and destructuring use it. A generator function (`function*`) produces one with `yield`, pausing between values and producing them lazily.",
            "steps": [
              "Start with the core goal: An iterable has `[Symbol.iterator]()` returning an iterator with `next()`. `for...of`, spread and destructuring use it. A generator function (`function*`) produces one with `yield`, pausing between values and producing them lazily.",
              "Study the standard syntax pattern (`Iterators and generators`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Spreading an infinite generator, hanging the program), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Iterators and generators in Action",
                "lang": "JavaScript",
                "code": "function* count(n) {\n  for (let i = 1; i <= n; i++) yield i;\n}\nfor (const v of count(3)) console.log(v);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`function* count(n) {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`for (let i = 1; i <= n; i++) yield i;`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`for (const v of count(3)) console.log(v);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Spreading an infinite generator, hanging the program."
            ],
            "practice": "Write a generator for the Fibonacci sequence and take the first 10 values.",
            "recap": "Iterators and generators enables you to an iterable has `[symbol. Remember: Prefer clear const/let scoping and descriptive names when using Iterators and generators.",
            "why": "Iterators and generators is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Iterators and generators in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "function* count(n) {\n  for (let i = 1; i <= n; i++) yield i;\n}",
            "solution": "function* count(n) {\n  for (let i = 1; i <= n; i++) yield i;\n}\nfor (const v of count(3)) console.log(v);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Iterators and generators.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "WeakMap and WeakSet",
            "overview": "`WeakMap` and `WeakSet` hold object keys weakly: if nothing else references a key, it can be garbage-collected along with its value. Keys must be objects; they're not iterable and have no `size`.",
            "steps": [
              "Start with the core goal: `WeakMap` and `WeakSet` hold object keys weakly: if nothing else references a key, it can be garbage-collected along with its value. Keys must be objects; they're not iterable and have no `size`.",
              "Study the standard syntax pattern (`WeakMap and WeakSet`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Using them when you need to iterate or count entries (use Map/Set)), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "WeakMap and WeakSet in Action",
                "lang": "JavaScript",
                "code": "const meta = new WeakMap();\nlet el = { id: 1 };\nmeta.set(el, { clicks: 3 });\nconsole.log(meta.get(el), meta.has({}));\nel = null; // entry can now be collected",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const meta = new WeakMap();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`let el = { id: 1 };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`meta.set(el, { clicks: 3 });`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.log(meta.get(el), meta.has({}));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`el = null; // entry can now be collected`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Using them when you need to iterate or count entries (use Map/Set)."
            ],
            "practice": "Store private data for DOM-like objects in a WeakMap.",
            "solution": "const meta = new WeakMap();\nconst obj = {};\nmeta.set(obj, { secret: 42 });\nconsole.log(meta.get(obj).secret);",
            "recap": "WeakMap and WeakSet enables you to `weakmap` and `weakset` hold object keys weakly: if nothing else references a key, it can be garbage-collected along with its value. Remember: Prefer clear const/let scoping and descriptive names when using WeakMap and WeakSet.",
            "why": "WeakMap and WeakSet is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying WeakMap and WeakSet in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const meta = new WeakMap();\nlet el = { id: 1 };\nmeta.set(el, { clicks: 3 });",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using WeakMap and WeakSet.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Memory and garbage collection",
            "overview": "JavaScript frees memory automatically for values that are no longer reachable from roots (globals, the call stack). The collector uses mark-and-sweep.",
            "steps": [
              "Start with the core goal: JavaScript frees memory automatically for values that are no longer reachable from roots (globals, the call stack). The collector uses mark-and-sweep.",
              "Study the standard syntax pattern (`Memory and garbage collection`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Adding listeners repeatedly without removing them), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Memory and garbage collection in Action",
                "lang": "JavaScript",
                "code": "let big = new Array(1000).fill('x');\nbig = null; // unreachable, collectable\nconst timer = setInterval(() => {}, 1000);\nclearInterval(timer); // always clean up\nconsole.log('cleaned up');",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`let big = new Array(1000).fill('x');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`big = null; // unreachable, collectable`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`const timer = setInterval(() => {}, 1000);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`clearInterval(timer); // always clean up`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`console.log('cleaned up');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Adding listeners repeatedly without removing them."
            ],
            "practice": "Use DevTools Memory tab to take a heap snapshot before and after creating many objects.",
            "solution": "// DevTools > Memory > Heap snapshot (before)\nlet big = Array.from({ length: 1e5 }, () => ({ v: 'x' }));\n// take a snapshot (after), then:\nbig = null; // let GC collect it and snapshot again\nconsole.log('done');",
            "recap": "Memory and garbage collection enables you to javascript frees memory automatically for values that are no longer reachable from roots (globals, the call stack). Remember: Prefer clear const/let scoping and descriptive names when using Memory and garbage collection.",
            "why": "Memory and garbage collection is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Memory and garbage collection in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "let big = new Array(1000).fill('x');\nbig = null; // unreachable, collectable\nconst timer = setInterval(() => {}, 1000);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Memory and garbage collection.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Advanced Concepts Hands-On Task",
          "goal": "Apply key concepts from Advanced Concepts inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"Execution context\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "var a = 1;\nfunction outer() {\n  var a = 2;\n  function inner() { return a; }\n  return inner();\n}\nconsole.log(outer(), a);",
          "expected": "Run this snippet in the Techspace Playground or Browser Console to inspect the output."
        },
        "quiz": [
          {
            "q": "When working with Advanced Concepts in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using Execution context.",
              "Believing variables can't be used before their line; `var` and functions can (hoisting).",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using Execution context."
          },
          {
            "q": "Which concept was covered in \"Execution context\"?",
            "options": [
              "When code runs, JavaScript creates an execution context holding the variables, `this` and a link to the outer scope.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—Execution context teaches that exact JavaScript concept."
          }
        ]
      },
      {
        "title": "16. Projects and Interview Practice",
        "summary": "8 interactive lessons covering Projects and Interview Practice",
        "lessons": [
          {
            "title": "Interactive counter",
            "overview": "A counter stores a number and changes it when a user clicks controls. This small browser example uses a button and updates the displayed count.",
            "examples": [
              {
                "title": "Interactive counter in Action",
                "lang": "JavaScript",
                "code": "// HTML: <button id=\"count\">Count: 0</button>\nlet count = 0;\ndocument.querySelector(\"#count\").addEventListener(\"click\", event => {\n  count++;\n  event.currentTarget.textContent = `Count: ${count}`;\n});",
                "output": "Each click increases the displayed count by one.",
                "lineByLine": [
                  "Line 1 (Comment): HTML: <button id=\"count\">Count: 0</button>",
                  "Line 2 (`let count = 0;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`document.querySelector(\"#count\").addEventListener(\"click\", event => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`count++;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`event.currentTarget.textContent = `Count: ${count}`;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`});`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Updating a variable but forgetting to refresh the display."
            ],
            "practice": "Add a step size input and prevent the counter from going below zero.",
            "solution": "let count = 0;\nconst step = () => Number(stepInput.value) || 1;\nplus.onclick = () => { count += step(); show.textContent = count; };\nminus.onclick = () => { count = Math.max(0, count - step()); show.textContent = count; };",
            "recap": "Interactive counter enables you to a counter stores a number and changes it when a user clicks controls. Remember: Prefer clear const/let scoping and descriptive names when using Interactive counter.",
            "why": "Interactive counter is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "steps": [
              "Start with the core goal: A counter stores a number and changes it when a user clicks controls. This small browser example uses a button and updates the displayed count.",
              "Study the standard syntax pattern (`Interactive counter`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Each click increases the displayed count by one.`).",
              "Avoid common pitfalls (Updating a variable but forgetting to refresh the display), then try the Practice Exercise below before moving on."
            ],
            "useCases": [
              "Applying Interactive counter in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "// HTML: <button id=\"count\">Count: 0</button>\nlet count = 0;\ndocument.querySelector(\"#count\").addEventListener(\"click\", event => {",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Interactive counter.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "To-do list",
            "overview": "A to-do list teaches state and rendering: keep tasks in an array, write one `render()` function that rebuilds the list from the array, and call it after every change. This pattern is the idea behind frameworks like React.",
            "steps": [
              "Start with the core goal: A to-do list teaches state and rendering: keep tasks in an array, write one `render()` function that rebuilds the list from the array, and call it after every change. This pattern is the idea behind frameworks like React.",
              "Study the standard syntax pattern (`To-do list`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Add items; click one to remove it`).",
              "Avoid common pitfalls (Changing the DOM directly without updating the array, so the two disagree), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "To-do list in Action",
                "lang": "JavaScript",
                "code": "const todos = [];\nconst render = () => {\n  list.innerHTML = '';\n  todos.forEach((t, i) => {\n    const li = document.createElement('li');\n    li.textContent = t;\n    li.onclick = () => { todos.splice(i, 1); render(); };\n    list.append(li);\n  });\n};\nadd.onclick = () => { if (t.value.trim()) { todos.push(t.value.trim()); t.value = ''; render(); } };",
                "output": "Add items; click one to remove it",
                "lineByLine": [
                  "Line 1 (`const todos = [];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const render = () => {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`list.innerHTML = '';`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`todos.forEach((t, i) => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`const li = document.createElement('li');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 6 (`li.textContent = t;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Changing the DOM directly without updating the array, so the two disagree."
            ],
            "practice": "Add a 'done' toggle and a counter showing remaining tasks.",
            "solution": "const todos = [{ text: 'Learn JS', done: false }, { text: 'Practice', done: false }];\ntodos[0].done = !todos[0].done;\nconsole.log(todos.filter(t => !t.done).length + ' left');",
            "recap": "To-do list enables you to a to-do list teaches state and rendering: keep tasks in an array, write one `render()` function that rebuilds the list from the array, and call it after every change. Remember: Prefer clear const/let scoping and descriptive names when using To-do list.",
            "why": "To-do list is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying To-do list in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const todos = [];\nconst render = () => {\n  list.innerHTML = '';",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using To-do list.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Quiz application",
            "overview": "A quiz is data plus a loop of state changes: questions in an array, an index for the current question and a score. Each answer updates the score and advances the index; when the index runs out, show the result.",
            "steps": [
              "Start with the core goal: A quiz is data plus a loop of state changes: questions in an array, an index for the current question and a score. Each answer updates the score and advances the index; when the index runs out, show the result.",
              "Study the standard syntax pattern (`Quiz application`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Shows the question and counts correct answers`).",
              "Avoid common pitfalls (Hard-coding each question into HTML), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Quiz application in Action",
                "lang": "JavaScript",
                "code": "const qs = [{ q: '2 + 2?', o: ['3', '4'], a: 1 }];\nlet i = 0, score = 0;\nfunction show() {\n  q.textContent = qs[i].q;\n  opts.innerHTML = '';\n  qs[i].o.forEach((txt, n) => {\n    const b = document.createElement('button');\n    b.textContent = txt;\n    b.onclick = () => { if (n === qs[i].a) score++; score_el.textContent = score; };\n    opts.append(b);\n  });\n}\nshow();",
                "output": "Shows the question and counts correct answers",
                "lineByLine": [
                  "Line 1 (`const qs = [{ q: '2 + 2?', o: ['3', '4'], a: 1 }];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`let i = 0, score = 0;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`function show() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`q.textContent = qs[i].q;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`opts.innerHTML = '';`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`qs[i].o.forEach((txt, n) => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Hard-coding each question into HTML."
            ],
            "practice": "Add a timer and show the correct answer after each response.",
            "solution": "const qs = [{ q: '2 + 2?', o: ['3', '4'], a: 1 }];\nlet score = 0;\nfunction answer(i) {\n  if (i === qs[0].a) score++;\n  else console.log('Correct answer: ' + qs[0].o[qs[0].a]);\n  console.log('Score', score);\n}\nanswer(0);",
            "recap": "Quiz application enables you to a quiz is data plus a loop of state changes: questions in an array, an index for the current question and a score. Remember: Prefer clear const/let scoping and descriptive names when using Quiz application.",
            "why": "Quiz application is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Quiz application in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const qs = [{ q: '2 + 2?', o: ['3', '4'], a: 1 }];\nlet i = 0, score = 0;\nfunction show() {",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Quiz application.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Weather app with Fetch",
            "overview": "This project uses `fetch` on a real public API. Steps: call the URL, check `ok`, parse JSON, display values and handle errors with `try/catch`. Show a loading message so users know something is happening.",
            "steps": [
              "Start with the core goal: This project uses `fetch` on a real public API. Steps: call the URL, check `ok`, parse JSON, display values and handle errors with `try/catch`. Show a loading message so users know something is happening.",
              "Study the standard syntax pattern (`Weather app with Fetch`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`e.g. 29°C, wind 12 km/h`).",
              "Avoid common pitfalls (Not handling a failed request, leaving the UI stuck on 'Loading'), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Weather app with Fetch in Action",
                "lang": "JavaScript",
                "code": "async function weather(lat, lon) {\n  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;\n  const res = await fetch(url);\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  const { current_weather: w } = await res.json();\n  out.textContent = `${w.temperature}°C, wind ${w.windspeed} km/h`;\n}\nweather(13.2, 79.1).catch(e => out.textContent = e.message);",
                "output": "e.g. 29°C, wind 12 km/h",
                "lineByLine": [
                  "Line 1 (`async function weather(lat, lon) {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`const res = await fetch(url);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`if (!res.ok) throw new Error('HTTP ' + res.status);`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 5 (`const { current_weather: w } = await res.json();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 6 (`out.textContent = `${w.temperature}°C, wind ${w.windspeed} km/h`;`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Not handling a failed request, leaving the UI stuck on 'Loading'."
            ],
            "practice": "Add a city input using Open-Meteo's geocoding API.",
            "solution": "async function city(name) {\n  const g = await fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(name));\n  const { results } = await g.json();\n  return weather(results[0].latitude, results[0].longitude);\n}",
            "recap": "Weather app with Fetch enables you to this project uses `fetch` on a real public api. Remember: Prefer clear const/let scoping and descriptive names when using Weather app with Fetch.",
            "why": "Weather app with Fetch is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Weather app with Fetch in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "async function weather(lat, lon) {\n  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;\n  const res = await fetch(url);",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Weather app with Fetch.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Notes app with LocalStorage",
            "overview": "Persisting data is the next step after state: save the array as JSON on every change and load it at startup inside `try/catch`. Remember storage holds only strings and is per-browser.",
            "steps": [
              "Start with the core goal: Persisting data is the next step after state: save the array as JSON on every change and load it at startup inside `try/catch`. Remember storage holds only strings and is per-browser.",
              "Study the standard syntax pattern (`Notes app with LocalStorage`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Notes stay after you refresh the page`).",
              "Avoid common pitfalls (Saving objects without `JSON.stringify`), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Notes app with LocalStorage in Action",
                "lang": "JavaScript",
                "code": "let notes = JSON.parse(localStorage.getItem('notes') || '[]');\nfunction draw() { list.innerHTML = notes.map(n => `<li>${n.replace(/</g, '&lt;')}</li>`).join(''); }\nsave.onclick = () => {\n  notes.push(n.value); n.value = '';\n  localStorage.setItem('notes', JSON.stringify(notes));\n  draw();\n};\ndraw();",
                "output": "Notes stay after you refresh the page",
                "lineByLine": [
                  "Line 1 (`let notes = JSON.parse(localStorage.getItem('notes') || '[]');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`function draw() { list.innerHTML = notes.map(n => `<li>${n.replace(/</g, '&lt;')}</li>`).join(''); }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`save.onclick = () => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`notes.push(n.value); n.value = '';`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`localStorage.setItem('notes', JSON.stringify(notes));`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`draw();`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values."
                ]
              }
            ],
            "commonErrors": [
              "Saving objects without `JSON.stringify`."
            ],
            "practice": "Add delete buttons and save after each deletion.",
            "solution": "let notes = JSON.parse(localStorage.getItem('notes') || '[]');\nfunction remove(id) {\n  notes = notes.filter(n => n.id !== id);\n  localStorage.setItem('notes', JSON.stringify(notes));\n  render();\n}",
            "recap": "Notes app with LocalStorage enables you to persisting data is the next step after state: save the array as json on every change and load it at startup inside `try/catch`. Remember: Prefer clear const/let scoping and descriptive names when using Notes app with LocalStorage.",
            "why": "Notes app with LocalStorage is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Notes app with LocalStorage in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "let notes = JSON.parse(localStorage.getItem('notes') || '[]');\nfunction draw() { list.innerHTML = notes.map(n => `<li>${n.replace(/</g, '&lt;')}</li>`).join(''); }\nsave.onclick = () => {",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Notes app with LocalStorage.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Form validation project",
            "overview": "Good validation is checked on submit, specific and friendly. Collect all problems in an array, display them together and only proceed when it's empty. Always validate again on the server.",
            "steps": [
              "Start with the core goal: Good validation is checked on submit, specific and friendly. Collect all problems in an array, display them together and only proceed when it's empty. Always validate again on the server.",
              "Study the standard syntax pattern (`Form validation project`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Shows errors, or 'All good!'`).",
              "Avoid common pitfalls (Showing only the first error, forcing users to fix problems one by one), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Form validation project in Action",
                "lang": "JavaScript",
                "code": "form.addEventListener('submit', e => {\n  e.preventDefault();\n  const err = {};\n  if (form.name.value.trim().length < 2) err.name = 'Name too short';\n  if (!/^\\S+@\\S+\\.\\S+$/.test(form.email.value)) err.email = 'Invalid email';\n  if (form.pw.value.length < 8) err.pw = 'Min 8 characters';\n  document.querySelector('#errors').textContent = Object.values(err).join(' · ') || 'All good!';\n});",
                "output": "Shows errors, or 'All good!'",
                "lineByLine": [
                  "Line 1 (`form.addEventListener('submit', e => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`e.preventDefault();`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`const err = {};`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`if (form.name.value.trim().length < 2) err.name = 'Name too short';`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 5 (`if (!/^\\S+@\\S+\\.\\S+$/.test(form.email.value)) err.email = 'Invalid email';`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 6 (`if (form.pw.value.length < 8) err.pw = 'Min 8 characters';`): Controls execution flow by checking a condition, iterating items, or handling errors safely."
                ]
              }
            ],
            "commonErrors": [
              "Showing only the first error, forcing users to fix problems one by one."
            ],
            "practice": "Show each message next to its own field and highlight it in red.",
            "solution": "form.addEventListener('submit', e => {\n  e.preventDefault();\n  for (const f of form.querySelectorAll('input')) {\n    const bad = !f.value.trim();\n    f.style.borderColor = bad ? 'red' : '';\n    f.nextElementSibling.textContent = bad ? f.name + ' is required' : '';\n  }\n});",
            "recap": "Form validation project enables you to good validation is checked on submit, specific and friendly. Remember: Prefer clear const/let scoping and descriptive names when using Form validation project.",
            "why": "Form validation project is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Form validation project in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "form.addEventListener('submit', e => {\n  e.preventDefault();\n  const err = {};",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Form validation project.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "Mini REST API",
            "overview": "A REST API is the backend side of the earlier projects. With Express you define routes for each action: list, create, update and delete. Keep data in memory first, then swap in a database later without changing the routes.",
            "steps": [
              "Start with the core goal: A REST API is the backend side of the earlier projects. With Express you define routes for each action: list, create, update and delete. Keep data in memory first, then swap in a database later without changing the routes.",
              "Study the standard syntax pattern (`Mini REST API`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`POST /notes {\"text\":\"hi\"} → 201 {\"id\":1,\"text\":\"hi\"}`).",
              "Avoid common pitfalls (Not calling `express.json()`, so `req.body` is undefined), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "Mini REST API in Action",
                "lang": "JavaScript",
                "code": "import express from 'express';\nconst app = express(); app.use(express.json());\nlet notes = [], id = 1;\napp.get('/notes', (req, res) => res.json(notes));\napp.post('/notes', (req, res) => {\n  const n = { id: id++, text: req.body.text }; notes.push(n); res.status(201).json(n);\n});\napp.delete('/notes/:id', (req, res) => {\n  notes = notes.filter(n => n.id != req.params.id); res.sendStatus(204);\n});\napp.listen(3000);",
                "output": "POST /notes {\"text\":\"hi\"} → 201 {\"id\":1,\"text\":\"hi\"}",
                "lineByLine": [
                  "Line 1 (`import express from 'express';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`const app = express(); app.use(express.json());`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`let notes = [], id = 1;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`app.get('/notes', (req, res) => res.json(notes));`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`app.post('/notes', (req, res) => {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`const n = { id: id++, text: req.body.text }; notes.push(n); res.status(201).json(n);`): Declares the binding or reusable function cleanly before executing the logic below."
                ]
              }
            ],
            "commonErrors": [
              "Not calling `express.json()`, so `req.body` is undefined."
            ],
            "practice": "Add `PUT /notes/:id` and return 404 if the note does not exist.",
            "solution": "import express from 'express';\nconst app = express(); app.use(express.json());\nconst notes = [];\napp.put('/notes/:id', (req, res) => {\n  const n = notes.find(n => n.id === Number(req.params.id));\n  if (!n) return res.status(404).json({ error: 'Not found' });\n  Object.assign(n, req.body);\n  res.json(n);\n});",
            "recap": "Mini REST API enables you to a rest api is the backend side of the earlier projects. Remember: Prefer clear const/let scoping and descriptive names when using Mini REST API.",
            "why": "Mini REST API is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying Mini REST API in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "import express from 'express';\nconst app = express(); app.use(express.json());\nlet notes = [], id = 1;",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using Mini REST API.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          },
          {
            "title": "JavaScript coding challenges",
            "overview": "Challenges build problem-solving speed. Use a routine: restate the problem, pick examples (including edge cases), write the simplest solution, test, then improve. Common themes: strings, arrays, counting and recursion.",
            "steps": [
              "Start with the core goal: Challenges build problem-solving speed. Use a routine: restate the problem, pick examples (including edge cases), write the simplest solution, test, then improve. Common themes: strings, arrays, counting and recursion.",
              "Study the standard syntax pattern (`JavaScript coding challenges`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run this snippet in the Techspace Playground or Browser Console to inspect the output.`).",
              "Avoid common pitfalls (Jumping into code before understanding edge cases such as empty input), then try the Practice Exercise below before moving on."
            ],
            "examples": [
              {
                "title": "JavaScript coding challenges in Action",
                "lang": "JavaScript",
                "code": "const fizz = n => n % 15 === 0 ? 'FizzBuzz' : n % 3 === 0 ? 'Fizz' : n % 5 === 0 ? 'Buzz' : n;\nconsole.log([1, 3, 5, 15].map(fizz));\nconst isPal = s => { const t = s.toLowerCase().replace(/[^a-z0-9]/g, ''); return t === [...t].reverse().join(''); };\nconsole.log(isPal('A man, a plan, a canal: Panama'));\nconst vowels = s => (s.match(/[aeiou]/gi) || []).length;\nconsole.log(vowels('JavaScript'));\nconsole.log([...new Set([1, 2, 2, 3, 3])].length !== 5);",
                "output": "Run this snippet in the Techspace Playground or Browser Console to inspect the output.",
                "lineByLine": [
                  "Line 1 (`const fizz = n => n % 15 === 0 ? 'FizzBuzz' : n % 3 === 0 ? 'Fizz' : n % 5 === 0 ? 'Buzz' : n;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log([1, 3, 5, 15].map(fizz));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`const isPal = s => { const t = s.toLowerCase().replace(/[^a-z0-9]/g, ''); return t === [...t].reverse().join(''); };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`console.log(isPal('A man, a plan, a canal: Panama'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`const vowels = s => (s.match(/[aeiou]/gi) || []).length;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 6 (`console.log(vowels('JavaScript'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately."
                ]
              }
            ],
            "commonErrors": [
              "Jumping into code before understanding edge cases such as empty input."
            ],
            "practice": "Solve: two-sum, anagram check and first non-repeating character.",
            "solution": "const twoSum = (a, t) => { const m = new Map(); for (let i = 0; i < a.length; i++) { if (m.has(t - a[i])) return [m.get(t - a[i]), i]; m.set(a[i], i); } };\nconst isAnagram = (a, b) => [...a].sort().join('') === [...b].sort().join('');\nconst firstUnique = s => [...s].find(c => s.indexOf(c) === s.lastIndexOf(c));\nconsole.log(twoSum([2, 7, 11], 9), isAnagram('listen', 'silent'), firstUnique('aabbc'));",
            "recap": "JavaScript coding challenges enables you to challenges build problem-solving speed. Remember: Prefer clear const/let scoping and descriptive names when using JavaScript coding challenges.",
            "why": "JavaScript coding challenges is an essential building block in JavaScript. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects.",
            "useCases": [
              "Applying JavaScript coding challenges in day-to-day JavaScript development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "syntax": "const fizz = n => n % 15 === 0 ? 'FizzBuzz' : n % 3 === 0 ? 'Fizz' : n % 5 === 0 ? 'Buzz' : n;\nconsole.log([1, 3, 5, 15].map(fizz));\nconst isPal = s => { const t = s.toLowerCase().replace(/[^a-z0-9]/g, ''); return t === [...t].reverse().join(''); };",
            "bestPractices": [
              "Prefer clear const/let scoping and descriptive names when using JavaScript coding challenges.",
              "Test boundary inputs and inspect console output in the Techspace Playground."
            ]
          }
        ],
        "practicalTask": {
          "title": "Projects and Interview Practice Hands-On Task",
          "goal": "Apply key concepts from Projects and Interview Practice inside the interactive JavaScript Sandbox.",
          "steps": [
            "Review the syntax and example in \"Interactive counter\".",
            "Open the JavaScript Sandbox in Techspace Playground and run the starter snippet.",
            "Modify at least two values or conditions and verify the updated console output."
          ],
          "starter": "// HTML: <button id=\"count\">Count: 0</button>\nlet count = 0;\ndocument.querySelector(\"#count\").addEventListener(\"click\", event => {\n  count++;\n  event.currentTarget.textContent = `Count: ${count}`;\n});",
          "expected": "Each click increases the displayed count by one."
        },
        "quiz": [
          {
            "q": "When working with Projects and Interview Practice in modern JavaScript, which practice is recommended?",
            "options": [
              "Prefer clear const/let scoping and descriptive names when using Interactive counter.",
              "Updating a variable but forgetting to refresh the display.",
              "Ignore browser console errors and deploy untested code",
              "Use global var declarations everywhere inside functions"
            ],
            "answer": 0,
            "explain": "Correct! Prefer clear const/let scoping and descriptive names when using Interactive counter."
          },
          {
            "q": "Which concept was covered in \"Interactive counter\"?",
            "options": [
              "A counter stores a number and changes it when a user clicks controls.",
              "Configuring hardware PLC ladder contacts.",
              "Writing VHDL FPGA clock flip-flops.",
              "Compiling x86 assembly interrupts manually."
            ],
            "answer": 0,
            "explain": "That's right—Interactive counter teaches that exact JavaScript concept."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Interactive Quiz & Score Tracker App",
        "difficulty": "Beginner",
        "description": "Build a multi-question quiz web app with live score tracking, instant answer feedback, and high-score saving in LocalStorage.",
        "skills": [
          "Arrays & Objects",
          "DOM Manipulation",
          "Events",
          "LocalStorage"
        ],
        "requirements": [
          "Render one question at a time from a structured array.",
          "Highlight correct vs incorrect options immediately.",
          "Show final score and persist best score in LocalStorage."
        ],
        "setup": "Works directly in any browser or inside the Techspace Playground.",
        "plan": [
          "Store questions as an array of { q, options, answer } objects.",
          "Track currentIndex and score variables cleanly.",
          "Bind click handlers via event delegation on the options container.",
          "Save bestScore to localStorage.getItem/setItem."
        ],
        "starterCode": "const questions = [\n  { q: 'Which keyword declares a block-scoped constant?', options: ['var', 'const', 'let'], answer: 1 }\n];\nlet idx = 0, score = 0;\nconsole.log('Loaded questions:', questions.length);",
        "explanation": "Keeping state in plain JS variables and re-rendering the DOM from state avoids fragile DOM scraping.",
        "expectedResult": "A responsive, zero-dependency quiz app with replay button and persistent high score.",
        "extensions": [
          "Add a countdown timer per question.",
          "Load questions asynchronously with fetch()."
        ]
      },
      {
        "title": "Weather & City Explorer with Fetch API",
        "difficulty": "Intermediate",
        "description": "Fetch real-time weather forecasts from the public Open-Meteo API using async/await, handle network errors, and cache recent cities.",
        "skills": [
          "async/await",
          "Fetch API",
          "JSON",
          "Error Handling",
          "DOM"
        ],
        "requirements": [
          "Search any city and display temperature and wind speed.",
          "Show loading spinner and clear error message on failed requests.",
          "Remember the last 5 searched cities in LocalStorage."
        ],
        "setup": "Uses the free Open-Meteo API (no API key required!).",
        "plan": [
          "Geocode city name using geocoding-api.open-meteo.com.",
          "Fetch forecast coordinates with try/catch and response.ok check.",
          "Render results dynamically and update recent search chips."
        ],
        "starterCode": "async function getWeather(lat, lon) {\n  const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  return res.json();\n}",
        "explanation": "Checking res.ok is essential because fetch() only rejects on network failures, not HTTP 404/500 responses.",
        "expectedResult": "Instant weather cards for any city worldwide with resilient error handling.",
        "extensions": [
          "Add 7-day forecast charts.",
          "Support geolocation auto-detect."
        ]
      },
      {
        "title": "RESTful Notes API with Node.js & Express",
        "difficulty": "Advanced",
        "description": "Create a backend REST API in Node.js + Express supporting JSON CRUD routes, input validation, and structured error middleware.",
        "skills": [
          "Node.js",
          "Express.js",
          "REST APIs",
          "Middleware",
          "Async Error Handling"
        ],
        "requirements": [
          "Implement GET, POST, PATCH, and DELETE /api/notes endpoints.",
          "Validate request bodies and return proper 400/404/201 HTTP status codes.",
          "Separate routes and error-handling middleware cleanly."
        ],
        "setup": "Run npm init -y && npm install express in a Node 18+ folder.",
        "plan": [
          "Initialize Express with express.json() middleware.",
          "Create an in-memory or JSON-file store for notes.",
          "Add centralized error middleware (err, req, res, next)."
        ],
        "starterCode": "import express from 'express';\nconst app = express();\napp.use(express.json());\nconst notes = [];\napp.get('/api/notes', (req, res) => res.json(notes));\napp.post('/api/notes', (req, res) => {\n  const note = { id: Date.now(), text: String(req.body.text || '') };\n  notes.push(note);\n  res.status(201).json(note);\n});\napp.listen(3000);",
        "explanation": "express.json() parses incoming JSON payloads into req.body, while returning HTTP 201 signals resource creation.",
        "expectedResult": "A working local REST API testable with curl, Postman, or fetch() from your frontend.",
        "extensions": [
          "Persist notes in SQLite or MongoDB.",
          "Add search query filtering (?q=...)."
        ]
      }
    ]
  }
});
