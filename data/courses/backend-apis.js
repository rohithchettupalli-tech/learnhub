window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};
Object.assign(window.TECHSPACE_COURSES, {
  "nodejs": {
    "id": "nodejs",
    "title": "Node.js",
    "category": "Backend Development",
    "difficulty": "Intermediate",
    "intro": "Node.js executes JavaScript outside the browser on Chrome's V8 engine, enabling fast non-blocking network servers, APIs, and CLI tools.",
    "prerequisites": [
      "JavaScript fundamentals (functions, promises, async/await)"
    ],
    "outcomes": [
      "Read/write files with fs/promises",
      "Build HTTP servers with the built-in http module",
      "Manage npm packages and environment variables safely"
    ],
    "modules": [
      {
        "title": "1. Node.js Architecture & Event Loop",
        "summary": "Run JavaScript on servers using V8 and non-blocking async I/O.",
        "lessons": [
          {
            "title": "Node.js Architecture & Event Loop",
            "overview": "Run JavaScript on servers using V8 and non-blocking async I/O.",
            "why": "Node.js Architecture & Event Loop is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: process exposes runtime details cleanly.",
            "steps": [
              "Start with the core goal: Run JavaScript on servers using V8 and non-blocking async I/O.",
              "Study the standard syntax pattern (`console.log('Node version:', process.version);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Node version: v22.x.x`).",
              "Avoid common pitfalls (Blocking the single event loop with heavy synchronous CPU loops), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Node version:', process.version);",
            "examples": [
              {
                "title": "Node.js Architecture & Event Loop — Simple Example",
                "lang": "Node.js",
                "code": "console.log('Node version:', process.version);",
                "output": "Node version: v22.x.x",
                "lineByLine": [
                  "Line 1 (`console.log('Node version:', process.version);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: process exposes runtime details cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Node.js Architecture & Event Loop in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Blocking the single event loop with heavy synchronous CPU loops. Fix: Keep I/O asynchronous so thousands of requests share one thread."
            ],
            "bestPractices": [
              "Keep I/O asynchronous so thousands of requests share one thread."
            ],
            "recap": "Node.js Architecture & Event Loop lets you run javascript on servers using v8 and non-blocking async i/o in Node.js. Key rule to remember: Keep I/O asynchronous so thousands of requests share one thread.",
            "practice": "Print your OS platform in Node.",
            "solution": "console.log(process.platform);"
          }
        ],
        "practicalTask": {
          "title": "Node.js Architecture & Event Loop Practice",
          "goal": "Experiment with Node.js Architecture & Event Loop in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Node.js Architecture & Event Loop behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Node version:', process.version);",
          "expected": "Node version: v22.x.x"
        },
        "quiz": [
          {
            "q": "In Node.js (Node.js Architecture & Event Loop), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep I/O asynchronous so thousands of requests share one thread.",
              "Blocking the single event loop with heavy synchronous CPU loops.",
              "Skip testing edge cases and assume defaults handle Node.js Architecture & Event Loop",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep I/O asynchronous so thousands of requests share one thread."
          }
        ]
      },
      {
        "title": "2. ES Modules vs CommonJS",
        "summary": "Organize multi-file Node projects with import/export.",
        "lessons": [
          {
            "title": "ES Modules vs CommonJS",
            "overview": "Organize multi-file Node projects with import/export.",
            "why": "ES Modules vs CommonJS is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Set \"type\": \"module\" in package.json for ESM.",
            "steps": [
              "Start with the core goal: Organize multi-file Node projects with import/export.",
              "Study the standard syntax pattern (`export function add(a, b) { return a + b; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Imports add(2, 3) cleanly -> 5`).",
              "Avoid common pitfalls (Mixing require() and import in the same file carelessly), then try the Practice Exercise below before moving on."
            ],
            "syntax": "export function add(a, b) { return a + b; }",
            "examples": [
              {
                "title": "ES Modules vs CommonJS — Simple Example",
                "lang": "Node.js",
                "code": "export function add(a, b) { return a + b; }\n// import { add } from './math.js';",
                "output": "Imports add(2, 3) cleanly -> 5",
                "lineByLine": [
                  "Line 1 (`export function add(a, b) { return a + b; }`): Executes a core Node.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): import { add } from './math.js';",
                  "Key takeaway: Set \"type\": \"module\" in package.json for ESM."
                ]
              }
            ],
            "useCases": [
              "Applying ES Modules vs CommonJS in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Mixing require() and import in the same file carelessly. Fix: Include .js extensions in relative ESM imports."
            ],
            "bestPractices": [
              "Include .js extensions in relative ESM imports."
            ],
            "recap": "ES Modules vs CommonJS lets you organize multi-file node projects with import/export in Node.js. Key rule to remember: Include .js extensions in relative ESM imports.",
            "practice": "Export a default function in ESM.",
            "solution": "export default function greet() { return 'Hi'; }"
          }
        ],
        "practicalTask": {
          "title": "ES Modules vs CommonJS Practice",
          "goal": "Experiment with ES Modules vs CommonJS in Node.js.",
          "steps": [
            "Read the lesson overview and trace how ES Modules vs CommonJS behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "export function add(a, b) { return a + b; }\n// import { add } from './math.js';",
          "expected": "Imports add(2, 3) cleanly -> 5"
        },
        "quiz": [
          {
            "q": "In Node.js (ES Modules vs CommonJS), which practice should you follow to avoid common mistakes?",
            "options": [
              "Include .js extensions in relative ESM imports.",
              "Mixing require() and import in the same file carelessly.",
              "Skip testing edge cases and assume defaults handle ES Modules vs CommonJS",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Include .js extensions in relative ESM imports."
          }
        ]
      },
      {
        "title": "3. npm, package.json & Scripts",
        "summary": "Manage dependencies, semantic versions, and dev scripts.",
        "lessons": [
          {
            "title": "npm, package.json & Scripts",
            "overview": "Manage dependencies, semantic versions, and dev scripts.",
            "why": "npm, package.json & Scripts is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Node's built-in --watch restarts on file edits without nodemon.",
            "steps": [
              "Start with the core goal: Manage dependencies, semantic versions, and dev scripts.",
              "Study the standard syntax pattern (`// package.json: \"scripts\": { \"dev\": \"node --watch server.js\" }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run: npm run dev`).",
              "Avoid common pitfalls (Committing node_modules/ instead of adding it to .gitignore), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// package.json: \"scripts\": { \"dev\": \"node --watch server.js\" }",
            "examples": [
              {
                "title": "npm, package.json & Scripts — Simple Example",
                "lang": "Node.js",
                "code": "// package.json: \"scripts\": { \"dev\": \"node --watch server.js\" }\nconsole.log('Run: npm run dev');",
                "output": "Run: npm run dev",
                "lineByLine": [
                  "Line 1 (Comment): package.json: \"scripts\": { \"dev\": \"node --watch server.js\" }",
                  "Line 2 (`console.log('Run: npm run dev');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Node's built-in --watch restarts on file edits without nodemon."
                ]
              }
            ],
            "useCases": [
              "Applying npm, package.json & Scripts in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Committing node_modules/ instead of adding it to .gitignore."
            ],
            "bestPractices": [
              "Commit package-lock.json for reproducible installs."
            ],
            "recap": "npm, package.json & Scripts lets you manage dependencies, semantic versions, and dev scripts in Node.js. Key rule to remember: Commit package-lock.json for reproducible installs.",
            "practice": "Run the built-in Node file watcher.",
            "solution": "node --watch index.js"
          }
        ],
        "practicalTask": {
          "title": "npm, package.json & Scripts Practice",
          "goal": "Experiment with npm, package.json & Scripts in Node.js.",
          "steps": [
            "Read the lesson overview and trace how npm, package.json & Scripts behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// package.json: \"scripts\": { \"dev\": \"node --watch server.js\" }\nconsole.log('Run: npm run dev');",
          "expected": "Run: npm run dev"
        },
        "quiz": [
          {
            "q": "In Node.js (npm, package.json & Scripts), which practice should you follow to avoid common mistakes?",
            "options": [
              "Commit package-lock.json for reproducible installs.",
              "Committing node_modules/ instead of adding it to .gitignore.",
              "Skip testing edge cases and assume defaults handle npm, package.json & Scripts",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Commit package-lock.json for reproducible installs."
          }
        ]
      },
      {
        "title": "4. File System with fs/promises",
        "summary": "Read and write files asynchronously using node:fs/promises.",
        "lessons": [
          {
            "title": "Built-in Modules & fs/promises",
            "overview": "Node.js provides built-in modules like node:fs/promises, node:path, and node:http without external installs.",
            "why": "Async non-blocking I/O lets a single Node server handle thousands of concurrent network connections.",
            "steps": [
              "Import from 'node:fs/promises' and 'node:path'.",
              "Use async/await to read and write files.",
              "Handle missing files cleanly with try/catch."
            ],
            "syntax": "import { readFile, writeFile } from 'node:fs/promises';\nconst text = await readFile('data.txt', 'utf8');",
            "examples": [
              {
                "title": "Async JSON Config Reader",
                "lang": "JavaScript (Node)",
                "code": "import { readFile, writeFile } from 'node:fs/promises';\n\nconst cfg = { port: 3000, env: 'development' };\nawait writeFile('config.json', JSON.stringify(cfg, null, 2));\nconst loaded = JSON.parse(await readFile('config.json', 'utf8'));\nconsole.log('Server port:', loaded.port);",
                "output": "Server port: 3000",
                "lineByLine": [
                  "node:fs/promises avoids callback pyramids.",
                  "Always pass 'utf8' to get a string instead of a raw Buffer."
                ]
              }
            ],
            "useCases": [
              "Applying Built-in Modules & fs/promises in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using fs.readFileSync inside an HTTP handler, blocking all other users. Fix: Use path.join() instead of string concatenation for cross-platform file paths."
            ],
            "bestPractices": [
              "Use path.join() instead of string concatenation for cross-platform file paths."
            ],
            "recap": "Node.js pairs JavaScript async/await with built-in OS, file, and HTTP APIs.",
            "practice": "Write a Node script that reads process.env.PORT with a default of 3000.",
            "solution": "const port = Number(process.env.PORT || 3000);\nconsole.log('Listening on', port);"
          }
        ],
        "practicalTask": {
          "title": "File System with fs/promises Mini-Task",
          "goal": "Practice File System with fs/promises in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Built-in Modules & fs/promises behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import { readFile, writeFile } from 'node:fs/promises';\n\nconst cfg = { port: 3000, env: 'development' };\nawait writeFile('config.json', JSON.stringify(cfg, null, 2));\nconst loaded = JSON.parse(await readFile('config.json', 'utf8'));\nconsole.log('Server port:', loaded.port);",
          "expected": "Server port: 3000"
        },
        "quiz": [
          {
            "q": "In Node.js (File System with fs/promises), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use path.join() instead of string concatenation for cross-platform file paths.",
              "Using fs.readFileSync inside an HTTP handler, blocking all other users.",
              "Skip testing edge cases and assume defaults handle File System with fs/promises",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use path.join() instead of string concatenation for cross-platform file paths."
          }
        ]
      },
      {
        "title": "5. Working with Paths & Directories",
        "summary": "Build cross-platform file paths with node:path.",
        "lessons": [
          {
            "title": "Working with Paths & Directories",
            "overview": "Build cross-platform file paths with node:path.",
            "why": "Working with Paths & Directories is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: path.join handles OS slashes automatically.",
            "steps": [
              "Start with the core goal: Build cross-platform file paths with node:path.",
              "Study the standard syntax pattern (`import path from 'node:path';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`data/users.json (or data\\users.json on Windows)`).",
              "Avoid common pitfalls (Concatenating 'folder/' + file manually across Windows/Linux), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import path from 'node:path';",
            "examples": [
              {
                "title": "Working with Paths & Directories — Simple Example",
                "lang": "Node.js",
                "code": "import path from 'node:path';\nconsole.log(path.join('data', 'users.json'));",
                "output": "data/users.json (or data\\users.json on Windows)",
                "lineByLine": [
                  "Line 1 (`import path from 'node:path';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`console.log(path.join('data', 'users.json'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: path.join handles OS slashes automatically."
                ]
              }
            ],
            "useCases": [
              "Applying Working with Paths & Directories in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Concatenating 'folder/' + file manually across Windows/Linux. Fix: Use import.meta.dirname in Node 20.11+ for current folder path."
            ],
            "bestPractices": [
              "Use import.meta.dirname in Node 20.11+ for current folder path."
            ],
            "recap": "Working with Paths & Directories lets you build cross-platform file paths with node:path in Node.js. Key rule to remember: Use import.meta.dirname in Node 20.11+ for current folder path.",
            "practice": "Get file extension of 'notes.md'.",
            "solution": "path.extname('notes.md') // '.md'"
          }
        ],
        "practicalTask": {
          "title": "Working with Paths & Directories Practice",
          "goal": "Experiment with Working with Paths & Directories in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Working with Paths & Directories behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import path from 'node:path';\nconsole.log(path.join('data', 'users.json'));",
          "expected": "data/users.json (or data\\users.json on Windows)"
        },
        "quiz": [
          {
            "q": "In Node.js (Working with Paths & Directories), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use import.meta.dirname in Node 20.11+ for current folder path.",
              "Concatenating 'folder/' + file manually across Windows/Linux.",
              "Skip testing edge cases and assume defaults handle Working with Paths & Directories",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use import.meta.dirname in Node 20.11+ for current folder path."
          }
        ]
      },
      {
        "title": "6. Environment Variables & .env",
        "summary": "Load PORT and secrets cleanly using process.env and --env-file.",
        "lessons": [
          {
            "title": "Environment Variables & .env",
            "overview": "Load PORT and secrets cleanly using process.env and --env-file.",
            "why": "Environment Variables & .env is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Node 20.6+ reads .env natively with --env-file.",
            "steps": [
              "Start with the core goal: Load PORT and secrets cleanly using process.env and --env-file.",
              "Study the standard syntax pattern (`// node --env-file=.env app.js`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Port: 3000`).",
              "Avoid common pitfalls (Committing .env files with passwords to Git), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// node --env-file=.env app.js",
            "examples": [
              {
                "title": "Environment Variables & .env — Simple Example",
                "lang": "Node.js",
                "code": "// node --env-file=.env app.js\nconst port = Number(process.env.PORT || 3000);\nconsole.log('Port:', port);",
                "output": "Port: 3000",
                "lineByLine": [
                  "Line 1 (Comment): node --env-file=.env app.js",
                  "Line 2 (`const port = Number(process.env.PORT || 3000);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log('Port:', port);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Node 20.6+ reads .env natively with --env-file."
                ]
              }
            ],
            "useCases": [
              "Applying Environment Variables & .env in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Committing .env files with passwords to Git. Fix: Keep a .env.example template in Git with dummy values."
            ],
            "bestPractices": [
              "Keep a .env.example template in Git with dummy values."
            ],
            "recap": "Environment Variables & .env lets you load port and secrets cleanly using process.env and --env-file in Node.js. Key rule to remember: Keep a .env.example template in Git with dummy values.",
            "practice": "Read API_KEY with a safe fallback.",
            "solution": "const key = process.env.API_KEY ?? '';"
          }
        ],
        "practicalTask": {
          "title": "Environment Variables & .env Practice",
          "goal": "Experiment with Environment Variables & .env in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Environment Variables & .env behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// node --env-file=.env app.js\nconst port = Number(process.env.PORT || 3000);\nconsole.log('Port:', port);",
          "expected": "Port: 3000"
        },
        "quiz": [
          {
            "q": "In Node.js (Environment Variables & .env), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep a .env.example template in Git with dummy values.",
              "Committing .env files with passwords to Git.",
              "Skip testing edge cases and assume defaults handle Environment Variables & .env",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep a .env.example template in Git with dummy values."
          }
        ]
      },
      {
        "title": "7. Streams & Large File Processing",
        "summary": "Process huge files line-by-line without loading everything into RAM.",
        "lessons": [
          {
            "title": "Streams & Large File Processing",
            "overview": "Process huge files line-by-line without loading everything into RAM.",
            "why": "Streams & Large File Processing is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Streams keep memory usage tiny even for 5GB logs.",
            "steps": [
              "Start with the core goal: Process huge files line-by-line without loading everything into RAM.",
              "Study the standard syntax pattern (`import { createReadStream } from 'node:fs';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Streams chunks of ~64KB without memory spikes.`).",
              "Avoid common pitfalls (Calling readFile() on a 2GB CSV file), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import { createReadStream } from 'node:fs';",
            "examples": [
              {
                "title": "Streams & Large File Processing — Simple Example",
                "lang": "Node.js",
                "code": "import { createReadStream } from 'node:fs';\n// createReadStream('big.log').on('data', chunk => console.log(chunk.length));",
                "output": "Streams chunks of ~64KB without memory spikes.",
                "lineByLine": [
                  "Line 1 (`import { createReadStream } from 'node:fs';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (Comment): createReadStream('big.log').on('data', chunk => console.log(chunk.length));",
                  "Key takeaway: Streams keep memory usage tiny even for 5GB logs."
                ]
              }
            ],
            "useCases": [
              "Applying Streams & Large File Processing in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Calling readFile() on a 2GB CSV file. Fix: Use stream.pipeline() so errors and closes clean up automatically."
            ],
            "bestPractices": [
              "Use stream.pipeline() so errors and closes clean up automatically."
            ],
            "recap": "Streams & Large File Processing lets you process huge files line-by-line without loading everything into ram in Node.js. Key rule to remember: Use stream.pipeline() so errors and closes clean up automatically.",
            "practice": "Which Node function chains streams with automatic cleanup?",
            "solution": "stream/promises pipeline()"
          }
        ],
        "practicalTask": {
          "title": "Streams & Large File Processing Practice",
          "goal": "Experiment with Streams & Large File Processing in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Streams & Large File Processing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import { createReadStream } from 'node:fs';\n// createReadStream('big.log').on('data', chunk => console.log(chunk.length));",
          "expected": "Streams chunks of ~64KB without memory spikes."
        },
        "quiz": [
          {
            "q": "In Node.js (Streams & Large File Processing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use stream.pipeline() so errors and closes clean up automatically.",
              "Calling readFile() on a 2GB CSV file.",
              "Skip testing edge cases and assume defaults handle Streams & Large File Processing",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use stream.pipeline() so errors and closes clean up automatically."
          }
        ]
      },
      {
        "title": "8. Built-in HTTP Server",
        "summary": "Handle req/res routing and JSON headers with node:http.",
        "lessons": [
          {
            "title": "Creating an HTTP Server",
            "overview": "The node:http module handles incoming HTTP requests and streams JSON or HTML responses.",
            "why": "Understanding raw req/res streams explains exactly how Express and Fastify work under the hood.",
            "steps": [
              "Call http.createServer((req, res) => ...).",
              "Set statusCode and Content-Type header.",
              "End response with res.end(payload)."
            ],
            "syntax": "import http from 'node:http';\nhttp.createServer((req, res) => res.end('OK')).listen(3000);",
            "examples": [
              {
                "title": "JSON Healthcheck Server",
                "lang": "JavaScript (Node)",
                "code": "import http from 'node:http';\n\nconst server = http.createServer((req, res) => {\n  if (req.url === '/health') {\n    res.writeHead(200, { 'Content-Type': 'application/json' });\n    return res.end(JSON.stringify({ ok: true }));\n  }\n  res.writeHead(404);\n  res.end('Not found');\n});\n\nserver.listen(3000, () => console.log('Running on :3000'));",
                "output": "Running on :3000 (GET /health returns {\"ok\":true})",
                "lineByLine": [
                  "Line 1 (`import http from 'node:http';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`const server = http.createServer((req, res) => {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`if (req.url === '/health') {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`res.writeHead(200, { 'Content-Type': 'application/json' });`): Executes a core JavaScript (Node) step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`return res.end(JSON.stringify({ ok: true }));`): Sends the computed result back cleanly to the caller.",
                  "Line 6 (`}`): Executes a core JavaScript (Node) step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: res.writeHead sets both HTTP status and headers before sending the body."
                ]
              }
            ],
            "useCases": [
              "Applying Creating an HTTP Server in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting return before res.end(), causing 'Cannot set headers after they are sent'. Fix: Never hardcode secrets—read them from process.env."
            ],
            "bestPractices": [
              "Never hardcode secrets—read them from process.env."
            ],
            "recap": "http.createServer routes requests by req.url and req.method.",
            "practice": "Add a /time route returning new Date().toISOString() as JSON.",
            "solution": "if (req.url === '/time') { res.writeHead(200, {'Content-Type':'application/json'}); return res.end(JSON.stringify({ now: new Date().toISOString() })); }"
          }
        ],
        "practicalTask": {
          "title": "Built-in HTTP Server Mini-Task",
          "goal": "Practice Built-in HTTP Server in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Creating an HTTP Server behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import http from 'node:http';\n\nconst server = http.createServer((req, res) => {\n  if (req.url === '/health') {\n    res.writeHead(200, { 'Content-Type': 'application/json' });\n    return res.end(JSON.stringify({ ok: true }));\n  }\n  res.writeHead(404);\n  res.end('Not found');\n});\n\nserver.listen(3000, () => console.log('Running on :3000'));",
          "expected": "Running on :3000 (GET /health returns {\"ok\":true})"
        },
        "quiz": [
          {
            "q": "In Node.js (Built-in HTTP Server), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never hardcode secrets—read them from process.env.",
              "Forgetting return before res.end(), causing 'Cannot set headers after they are sent'.",
              "Skip testing edge cases and assume defaults handle Built-in HTTP Server",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never hardcode secrets—read them from process.env."
          }
        ]
      },
      {
        "title": "9. Handling Request Bodies & JSON",
        "summary": "Collect incoming POST chunks safely and parse JSON.",
        "lessons": [
          {
            "title": "Handling Request Bodies & JSON",
            "overview": "Collect incoming POST chunks safely and parse JSON.",
            "why": "Handling Request Bodies & JSON is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Async iteration (for await) reads request streams cleanly.",
            "steps": [
              "Start with the core goal: Collect incoming POST chunks safely and parse JSON.",
              "Study the standard syntax pattern (`// Collect chunks with for await (const chunk of req)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha`).",
              "Avoid common pitfalls (Calling JSON.parse without try/catch on invalid user payloads), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Collect chunks with for await (const chunk of req)",
            "examples": [
              {
                "title": "Handling Request Bodies & JSON — Simple Example",
                "lang": "Node.js",
                "code": "// Collect chunks with for await (const chunk of req)\nconst body = JSON.parse('{\"name\":\"Asha\"}');\nconsole.log(body.name);",
                "output": "Asha",
                "lineByLine": [
                  "Line 1 (Comment): Collect chunks with for await (const chunk of req)",
                  "Line 2 (`const body = JSON.parse('{\"name\":\"Asha\"}');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(body.name);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Async iteration (for await) reads request streams cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Handling Request Bodies & JSON in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Calling JSON.parse without try/catch on invalid user payloads. Fix: Enforce a max body byte limit to prevent memory exhaustion."
            ],
            "bestPractices": [
              "Enforce a max body byte limit to prevent memory exhaustion."
            ],
            "recap": "Handling Request Bodies & JSON lets you collect incoming post chunks safely and parse json in Node.js. Key rule to remember: Enforce a max body byte limit to prevent memory exhaustion.",
            "practice": "Return 400 when JSON.parse throws.",
            "solution": "try { JSON.parse(raw); } catch { res.writeHead(400).end('Bad JSON'); }"
          }
        ],
        "practicalTask": {
          "title": "Handling Request Bodies & JSON Practice",
          "goal": "Experiment with Handling Request Bodies & JSON in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Handling Request Bodies & JSON behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Collect chunks with for await (const chunk of req)\nconst body = JSON.parse('{\"name\":\"Asha\"}');\nconsole.log(body.name);",
          "expected": "Asha"
        },
        "quiz": [
          {
            "q": "In Node.js (Handling Request Bodies & JSON), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enforce a max body byte limit to prevent memory exhaustion.",
              "Calling JSON.parse without try/catch on invalid user payloads.",
              "Skip testing edge cases and assume defaults handle Handling Request Bodies & JSON",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enforce a max body byte limit to prevent memory exhaustion."
          }
        ]
      },
      {
        "title": "10. Events & EventEmitter",
        "summary": "Build decoupled publish/subscribe workflows with node:events.",
        "lessons": [
          {
            "title": "Events & EventEmitter",
            "overview": "Build decoupled publish/subscribe workflows with node:events.",
            "why": "Events & EventEmitter is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: HTTP servers, streams, and sockets all inherit from EventEmitter.",
            "steps": [
              "Start with the core goal: Build decoupled publish/subscribe workflows with node:events.",
              "Study the standard syntax pattern (`import { EventEmitter } from 'node:events';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Logged in: Asha`).",
              "Avoid common pitfalls (Emitting an 'error' event with no .on('error') listener (crashes Node!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import { EventEmitter } from 'node:events';",
            "examples": [
              {
                "title": "Events & EventEmitter — Simple Example",
                "lang": "Node.js",
                "code": "import { EventEmitter } from 'node:events';\nconst bus = new EventEmitter();\nbus.on('login', u => console.log('Logged in:', u));\nbus.emit('login', 'Asha');",
                "output": "Logged in: Asha",
                "lineByLine": [
                  "Line 1 (`import { EventEmitter } from 'node:events';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`const bus = new EventEmitter();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`bus.on('login', u => console.log('Logged in:', u));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`bus.emit('login', 'Asha');`): Executes a core Node.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: HTTP servers, streams, and sockets all inherit from EventEmitter."
                ]
              }
            ],
            "useCases": [
              "Applying Events & EventEmitter in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Emitting an 'error' event with no .on('error') listener (crashes Node!). Fix: Always attach an 'error' listener to EventEmitters."
            ],
            "bestPractices": [
              "Always attach an 'error' listener to EventEmitters."
            ],
            "recap": "Events & EventEmitter lets you build decoupled publish/subscribe workflows with node:events in Node.js. Key rule to remember: Always attach an 'error' listener to EventEmitters.",
            "practice": "Listen once for an event.",
            "solution": "bus.once('ready', () => console.log('Started'));"
          }
        ],
        "practicalTask": {
          "title": "Events & EventEmitter Practice",
          "goal": "Experiment with Events & EventEmitter in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Events & EventEmitter behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import { EventEmitter } from 'node:events';\nconst bus = new EventEmitter();\nbus.on('login', u => console.log('Logged in:', u));\nbus.emit('login', 'Asha');",
          "expected": "Logged in: Asha"
        },
        "quiz": [
          {
            "q": "In Node.js (Events & EventEmitter), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always attach an 'error' listener to EventEmitters.",
              "Emitting an 'error' event with no .on('error') listener (crashes Node!).",
              "Skip testing edge cases and assume defaults handle Events & EventEmitter",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always attach an 'error' listener to EventEmitters."
          }
        ]
      },
      {
        "title": "11. Child Processes & CLI Scripts",
        "summary": "Run external tools safely with execFile (not shell strings).",
        "lessons": [
          {
            "title": "Child Processes & CLI Scripts",
            "overview": "Run external tools safely with execFile (not shell strings).",
            "why": "Child Processes & CLI Scripts is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: execFile passes args as an array without invoking a shell.",
            "steps": [
              "Start with the core goal: Run external tools safely with execFile (not shell strings).",
              "Study the standard syntax pattern (`import { execFile } from 'node:child_process';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`v22.x.x`).",
              "Avoid common pitfalls (Using exec('git ' + userInput) which allows command injection), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import { execFile } from 'node:child_process';",
            "examples": [
              {
                "title": "Child Processes & CLI Scripts — Simple Example",
                "lang": "Node.js",
                "code": "import { execFile } from 'node:child_process';\nexecFile('node', ['--version'], (err, out) => console.log(out.trim()));",
                "output": "v22.x.x",
                "lineByLine": [
                  "Line 1 (`import { execFile } from 'node:child_process';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`execFile('node', ['--version'], (err, out) => console.log(out.trim()));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: execFile passes args as an array without invoking a shell."
                ]
              }
            ],
            "useCases": [
              "Applying Child Processes & CLI Scripts in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using exec('git ' + userInput) which allows command injection. Fix: Prefer execFile or spawn with shell: false."
            ],
            "bestPractices": [
              "Prefer execFile or spawn with shell: false."
            ],
            "recap": "Child Processes & CLI Scripts lets you run external tools safely with execfile (not shell strings) in Node.js. Key rule to remember: Prefer execFile or spawn with shell: false.",
            "practice": "Which option prevents shell injection in spawn?",
            "solution": "shell: false (default)"
          }
        ],
        "practicalTask": {
          "title": "Child Processes & CLI Scripts Practice",
          "goal": "Experiment with Child Processes & CLI Scripts in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Child Processes & CLI Scripts behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import { execFile } from 'node:child_process';\nexecFile('node', ['--version'], (err, out) => console.log(out.trim()));",
          "expected": "v22.x.x"
        },
        "quiz": [
          {
            "q": "In Node.js (Child Processes & CLI Scripts), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer execFile or spawn with shell: false.",
              "Using exec('git ' + userInput) which allows command injection.",
              "Skip testing edge cases and assume defaults handle Child Processes & CLI Scripts",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer execFile or spawn with shell: false."
          }
        ]
      },
      {
        "title": "12. Async Error Handling & Process Signals",
        "summary": "Handle unhandledRejections and graceful SIGTERM shutdowns.",
        "lessons": [
          {
            "title": "Async Error Handling & Process Signals",
            "overview": "Handle unhandledRejections and graceful SIGTERM shutdowns.",
            "why": "Async Error Handling & Process Signals is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Graceful shutdown finishes active requests before container restarts.",
            "steps": [
              "Start with the core goal: Handle unhandledRejections and graceful SIGTERM shutdowns.",
              "Study the standard syntax pattern (`process.on('SIGTERM', () => {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Closing server cleanly...`).",
              "Avoid common pitfalls (Leaving uncaught errors silent in async callbacks), then try the Practice Exercise below before moving on."
            ],
            "syntax": "process.on('SIGTERM', () => {",
            "examples": [
              {
                "title": "Async Error Handling & Process Signals — Simple Example",
                "lang": "Node.js",
                "code": "process.on('SIGTERM', () => {\n  console.log('Closing server cleanly...');\n  process.exit(0);\n});",
                "output": "Closing server cleanly...",
                "lineByLine": [
                  "Line 1 (`process.on('SIGTERM', () => {`): Executes a core Node.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`console.log('Closing server cleanly...');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`process.exit(0);`): Executes a core Node.js step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`});`): Executes a core Node.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Graceful shutdown finishes active requests before container restarts."
                ]
              }
            ],
            "useCases": [
              "Applying Async Error Handling & Process Signals in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Leaving uncaught errors silent in async callbacks. Fix: Wrap async operations in try/catch and close DB pools on SIGTERM."
            ],
            "bestPractices": [
              "Wrap async operations in try/catch and close DB pools on SIGTERM."
            ],
            "recap": "Async Error Handling & Process Signals lets you handle unhandledrejections and graceful sigterm shutdowns in Node.js. Key rule to remember: Wrap async operations in try/catch and close DB pools on SIGTERM.",
            "practice": "Listen for Ctrl+C (SIGINT).",
            "solution": "process.on('SIGINT', () => process.exit(0));"
          }
        ],
        "practicalTask": {
          "title": "Async Error Handling & Process Signals Practice",
          "goal": "Experiment with Async Error Handling & Process Signals in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Async Error Handling & Process Signals behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "process.on('SIGTERM', () => {\n  console.log('Closing server cleanly...');\n  process.exit(0);\n});",
          "expected": "Closing server cleanly..."
        },
        "quiz": [
          {
            "q": "In Node.js (Async Error Handling & Process Signals), which practice should you follow to avoid common mistakes?",
            "options": [
              "Wrap async operations in try/catch and close DB pools on SIGTERM.",
              "Leaving uncaught errors silent in async callbacks.",
              "Skip testing edge cases and assume defaults handle Async Error Handling & Process Signals",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Wrap async operations in try/catch and close DB pools on SIGTERM."
          }
        ]
      },
      {
        "title": "13. Built-in Test Runner (node:test)",
        "summary": "Write zero-dependency unit tests with node:test and node:assert.",
        "lessons": [
          {
            "title": "Built-in Test Runner (node:test)",
            "overview": "Write zero-dependency unit tests with node:test and node:assert.",
            "why": "Built-in Test Runner (node:test) is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Ships directly in Node 18+—run with node --test.",
            "steps": [
              "Start with the core goal: Write zero-dependency unit tests with node:test and node:assert.",
              "Study the standard syntax pattern (`import test from 'node:test';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`ok 1 - adds (pass 1, fail 0)`).",
              "Avoid common pitfalls (Using loose assert.equal instead of assert/strict), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import test from 'node:test';",
            "examples": [
              {
                "title": "Built-in Test Runner (node:test) — Simple Example",
                "lang": "Node.js",
                "code": "import test from 'node:test';\nimport assert from 'node:assert/strict';\ntest('adds', () => assert.equal(2 + 3, 5));",
                "output": "ok 1 - adds (pass 1, fail 0)",
                "lineByLine": [
                  "Line 1 (`import test from 'node:test';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`import assert from 'node:assert/strict';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`test('adds', () => assert.equal(2 + 3, 5));`): Executes a core Node.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Ships directly in Node 18+—run with node --test."
                ]
              }
            ],
            "useCases": [
              "Applying Built-in Test Runner (node:test) in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using loose assert.equal instead of assert/strict."
            ],
            "bestPractices": [
              "Import node:assert/strict for === comparisons."
            ],
            "recap": "Built-in Test Runner (node:test) lets you write zero-dependency unit tests with node:test and node:assert in Node.js. Key rule to remember: Import node:assert/strict for === comparisons.",
            "practice": "Command to run all Node tests?",
            "solution": "node --test"
          }
        ],
        "practicalTask": {
          "title": "Built-in Test Runner (node:test) Practice",
          "goal": "Experiment with Built-in Test Runner (node:test) in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Built-in Test Runner (node:test) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import test from 'node:test';\nimport assert from 'node:assert/strict';\ntest('adds', () => assert.equal(2 + 3, 5));",
          "expected": "ok 1 - adds (pass 1, fail 0)"
        },
        "quiz": [
          {
            "q": "In Node.js (Built-in Test Runner (node:test)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Import node:assert/strict for === comparisons.",
              "Using loose assert.equal instead of assert/strict.",
              "Skip testing edge cases and assume defaults handle Built-in Test Runner (node:test)",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Import node:assert/strict for === comparisons."
          }
        ]
      },
      {
        "title": "14. Security Basics in Node Backends",
        "summary": "Validate inputs, hash passwords, and limit payload sizes.",
        "lessons": [
          {
            "title": "Security Basics in Node Backends",
            "overview": "Validate inputs, hash passwords, and limit payload sizes.",
            "why": "Security Basics in Node Backends is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: node:crypto generates cryptographically secure random IDs/tokens.",
            "steps": [
              "Start with the core goal: Validate inputs, hash passwords, and limit payload sizes.",
              "Study the standard syntax pattern (`import { randomBytes } from 'node:crypto';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Token: a3f91c08b4e27109`).",
              "Avoid common pitfalls (Using Math.random() for session tokens or reset codes), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import { randomBytes } from 'node:crypto';",
            "examples": [
              {
                "title": "Security Basics in Node Backends — Simple Example",
                "lang": "Node.js",
                "code": "import { randomBytes } from 'node:crypto';\nconsole.log('Token:', randomBytes(8).toString('hex'));",
                "output": "Token: a3f91c08b4e27109",
                "lineByLine": [
                  "Line 1 (`import { randomBytes } from 'node:crypto';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`console.log('Token:', randomBytes(8).toString('hex'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: node:crypto generates cryptographically secure random IDs/tokens."
                ]
              }
            ],
            "useCases": [
              "Applying Security Basics in Node Backends in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using Math.random() for session tokens or reset codes. Fix: Always use crypto.randomBytes or crypto.randomUUID()."
            ],
            "bestPractices": [
              "Always use crypto.randomBytes or crypto.randomUUID()."
            ],
            "recap": "Security Basics in Node Backends lets you validate inputs, hash passwords, and limit payload sizes in Node.js. Key rule to remember: Always use crypto.randomBytes or crypto.randomUUID().",
            "practice": "Generate a secure UUID v4 in Node.",
            "solution": "crypto.randomUUID()"
          }
        ],
        "practicalTask": {
          "title": "Security Basics in Node Backends Practice",
          "goal": "Experiment with Security Basics in Node Backends in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Security Basics in Node Backends behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import { randomBytes } from 'node:crypto';\nconsole.log('Token:', randomBytes(8).toString('hex'));",
          "expected": "Token: a3f91c08b4e27109"
        },
        "quiz": [
          {
            "q": "In Node.js (Security Basics in Node Backends), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always use crypto.randomBytes or crypto.randomUUID().",
              "Using Math.random() for session tokens or reset codes.",
              "Skip testing edge cases and assume defaults handle Security Basics in Node Backends",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always use crypto.randomBytes or crypto.randomUUID()."
          }
        ]
      },
      {
        "title": "15. Deploying Node Services",
        "summary": "Run cleanly with health checks, structured logs, and NODE_ENV=production.",
        "lessons": [
          {
            "title": "Deploying Node Services",
            "overview": "Run cleanly with health checks, structured logs, and NODE_ENV=production.",
            "why": "Deploying Node Services is an essential building block in Node.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: JSON logs are easy to search in Docker, Render, and cloud dashboards.",
            "steps": [
              "Start with the core goal: Run cleanly with health checks, structured logs, and NODE_ENV=production.",
              "Study the standard syntax pattern (`console.log(JSON.stringify({ level: 'info', msg: 'Server ready', port: 3000 }));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"level\":\"info\",\"msg\":\"Server ready\",\"port\":3000}`).",
              "Avoid common pitfalls (Hardcoding port 3000 instead of reading process.env.PORT), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log(JSON.stringify({ level: 'info', msg: 'Server ready', port: 3000 }));",
            "examples": [
              {
                "title": "Deploying Node Services — Simple Example",
                "lang": "Node.js",
                "code": "console.log(JSON.stringify({ level: 'info', msg: 'Server ready', port: 3000 }));",
                "output": "{\"level\":\"info\",\"msg\":\"Server ready\",\"port\":3000}",
                "lineByLine": [
                  "Line 1 (`console.log(JSON.stringify({ level: 'info', msg: 'Server ready', port: 3000 }));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: JSON logs are easy to search in Docker, Render, and cloud dashboards."
                ]
              }
            ],
            "useCases": [
              "Applying Deploying Node Services in day-to-day Node.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Hardcoding port 3000 instead of reading process.env.PORT."
            ],
            "bestPractices": [
              "Always listen on process.env.PORT || 3000."
            ],
            "recap": "Deploying Node Services lets you run cleanly with health checks, structured logs, and node_env=production in Node.js. Key rule to remember: Always listen on process.env.PORT || 3000.",
            "practice": "Expose a fast /health endpoint.",
            "solution": "if (req.url === '/health') res.end('ok');"
          }
        ],
        "practicalTask": {
          "title": "Deploying Node Services Practice",
          "goal": "Experiment with Deploying Node Services in Node.js.",
          "steps": [
            "Read the lesson overview and trace how Deploying Node Services behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log(JSON.stringify({ level: 'info', msg: 'Server ready', port: 3000 }));",
          "expected": "{\"level\":\"info\",\"msg\":\"Server ready\",\"port\":3000}"
        },
        "quiz": [
          {
            "q": "In Node.js (Deploying Node Services), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always listen on process.env.PORT || 3000.",
              "Hardcoding port 3000 instead of reading process.env.PORT.",
              "Skip testing edge cases and assume defaults handle Deploying Node Services",
              "Copy code blindly without checking Node.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always listen on process.env.PORT || 3000."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Static File & JSON API Server",
        "difficulty": "Intermediate",
        "description": "Build a zero-dependency Node.js server serving JSON data and logging request durations.",
        "skills": [
          "node:http",
          "node:fs/promises",
          "Streams"
        ],
        "requirements": [
          "Route /api/items and return 404 for unknown paths.",
          "Log method, URL, and response time."
        ],
        "setup": "Node 18+ with type: module in package.json.",
        "plan": [
          "Create server.js.",
          "Handle GET /api/items from a JSON file.",
          "Measure elapsed ms per request."
        ],
        "starterCode": "const t0 = performance.now();",
        "explanation": "Zero-dependency Node teaches request lifecycles before adding frameworks.",
        "expectedResult": "Fast JSON server on localhost:3000.",
        "extensions": [
          "Add gzip compression via node:zlib."
        ]
      }
    ]
  },
  "express": {
    "id": "express",
    "title": "Express.js",
    "category": "Backend Development",
    "difficulty": "Intermediate",
    "intro": "Express.js is the minimalist Node.js web framework for building REST APIs, routing, middleware pipelines, and server-side apps.",
    "prerequisites": [
      "JavaScript & Node.js basics"
    ],
    "outcomes": [
      "Define RESTful GET/POST/PATCH/DELETE routes",
      "Compose custom middleware and JSON body parsing",
      "Centralize validation and error handling"
    ],
    "modules": [
      {
        "title": "1. Express Setup & Hello API",
        "summary": "Create your first Express server in 5 lines.",
        "lessons": [
          {
            "title": "Express Setup & Hello API",
            "overview": "Create your first Express server in 5 lines.",
            "why": "Express Setup & Hello API is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Express wraps Node's http module with clean routing helpers.",
            "steps": [
              "Start with the core goal: Create your first Express server in 5 lines.",
              "Study the standard syntax pattern (`import express from 'express';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`GET / -> Hello Express!`).",
              "Avoid common pitfalls (Forgetting app.listen() at the bottom of server.js), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import express from 'express';",
            "examples": [
              {
                "title": "Express Setup & Hello API — Simple Example",
                "lang": "Express.js",
                "code": "import express from 'express';\nconst app = express();\napp.get('/', (req, res) => res.send('Hello Express!'));",
                "output": "GET / -> Hello Express!",
                "lineByLine": [
                  "Line 1 (`import express from 'express';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`const app = express();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`app.get('/', (req, res) => res.send('Hello Express!'));`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Express wraps Node's http module with clean routing helpers."
                ]
              }
            ],
            "useCases": [
              "Applying Express Setup & Hello API in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting app.listen() at the bottom of server.js. Fix: Return JSON objects via res.json({...}) for APIs."
            ],
            "bestPractices": [
              "Return JSON objects via res.json({...}) for APIs."
            ],
            "recap": "Express Setup & Hello API lets you create your first express server in 5 lines in Express.js. Key rule to remember: Return JSON objects via res.json({...}) for APIs.",
            "practice": "Send JSON { ok: true }.",
            "solution": "app.get('/ok', (req, res) => res.json({ ok: true }));"
          }
        ],
        "practicalTask": {
          "title": "Express Setup & Hello API Practice",
          "goal": "Experiment with Express Setup & Hello API in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Express Setup & Hello API behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import express from 'express';\nconst app = express();\napp.get('/', (req, res) => res.send('Hello Express!'));",
          "expected": "GET / -> Hello Express!"
        },
        "quiz": [
          {
            "q": "In Express.js (Express Setup & Hello API), which practice should you follow to avoid common mistakes?",
            "options": [
              "Return JSON objects via res.json({...}) for APIs.",
              "Forgetting app.listen() at the bottom of server.js.",
              "Skip testing edge cases and assume defaults handle Express Setup & Hello API",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Return JSON objects via res.json({...}) for APIs."
          }
        ]
      },
      {
        "title": "2. Routes, Params & JSON Parsing",
        "summary": "Handle GET/POST routes, URL params, and express.json().",
        "lessons": [
          {
            "title": "Routes, Params & JSON Middleware",
            "overview": "Express matches HTTP method + path and passes (req, res, next) through a middleware chain.",
            "why": "Express removes boilerplate header/body parsing so you focus on business logic and clean API contracts.",
            "steps": [
              "Enable express.json().",
              "Mount routes with app.get(), app.post().",
              "Read req.params, req.query, and req.body."
            ],
            "syntax": "app.use(express.json());\napp.get('/users/:id', (req, res) => res.json({ id: req.params.id }));",
            "examples": [
              {
                "title": "Course CRUD Router",
                "lang": "JavaScript (Express)",
                "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\n\nconst courses = [{ id: 1, title: 'Express API' }];\n\napp.get('/api/courses', (req, res) => res.json(courses));\n\napp.post('/api/courses', (req, res) => {\n  const title = String(req.body.title || '').trim();\n  if (!title) return res.status(400).json({ error: 'Title required' });\n  const item = { id: courses.length + 1, title };\n  courses.push(item);\n  res.status(201).json(item);\n});",
                "output": "POST /api/courses with {\"title\":\"REST\"} returns 201 Created and {\"id\":2,\"title\":\"REST\"}.",
                "lineByLine": [
                  "express.json() populates req.body.",
                  "400 signals invalid input; 201 signals created resource."
                ]
              }
            ],
            "useCases": [
              "Applying Routes, Params & JSON Middleware in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting app.use(express.json()), leaving req.body undefined. Fix: Add a 4-argument error handler (err, req, res, next) at the bottom of your app."
            ],
            "bestPractices": [
              "Add a 4-argument error handler (err, req, res, next) at the bottom of your app."
            ],
            "recap": "Express routes + middleware turn Node into a clean REST API framework.",
            "practice": "Add a DELETE /api/courses/:id route returning 204 or 404.",
            "solution": "app.delete('/api/courses/:id', (req, res) => { const i = courses.findIndex(c => c.id == req.params.id); if (i < 0) return res.sendStatus(404); courses.splice(i, 1); res.sendStatus(204); });"
          }
        ],
        "practicalTask": {
          "title": "Routes, Params & JSON Parsing Mini-Task",
          "goal": "Practice Routes, Params & JSON Parsing in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Routes, Params & JSON Middleware behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import express from 'express';\nconst app = express();\napp.use(express.json());\n\nconst courses = [{ id: 1, title: 'Express API' }];\n\napp.get('/api/courses', (req, res) => res.json(courses));\n\napp.post('/api/courses', (req, res) => {\n  const title = String(req.body.title || '').trim();\n  if (!title) return res.status(400).json({ error: 'Title required' });\n  const item = { id: courses.length + 1, title };\n  courses.push(item);\n  res.status(201).json(item);\n});",
          "expected": "POST /api/courses with {\"title\":\"REST\"} returns 201 Created and {\"id\":2,\"title\":\"REST\"}."
        },
        "quiz": [
          {
            "q": "In Express.js (Routes, Params & JSON Parsing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add a 4-argument error handler (err, req, res, next) at the bottom of your app.",
              "Forgetting app.use(express.json()), leaving req.body undefined.",
              "Skip testing edge cases and assume defaults handle Routes, Params & JSON Parsing",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add a 4-argument error handler (err, req, res, next) at the bottom of your app."
          }
        ]
      },
      {
        "title": "3. Query Strings & Filtering",
        "summary": "Read optional ?search=&limit= parameters from req.query.",
        "lessons": [
          {
            "title": "Query Strings & Filtering",
            "overview": "Read optional ?search=&limit= parameters from req.query.",
            "why": "Query Strings & Filtering is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: req.query automatically parses URL query parameters.",
            "steps": [
              "Start with the core goal: Read optional ?search=&limit= parameters from req.query.",
              "Study the standard syntax pattern (`app.get('/items', (req, res) => {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`GET /items?q=node -> {\"query\":\"node\"}`).",
              "Avoid common pitfalls (Assuming req.query.limit is already a number (it is a string!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "app.get('/items', (req, res) => {",
            "examples": [
              {
                "title": "Query Strings & Filtering — Simple Example",
                "lang": "Express.js",
                "code": "app.get('/items', (req, res) => {\n  const q = String(req.query.q || '').toLowerCase();\n  res.json({ query: q });\n});",
                "output": "GET /items?q=node -> {\"query\":\"node\"}",
                "lineByLine": [
                  "Line 1 (`app.get('/items', (req, res) => {`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`const q = String(req.query.q || '').toLowerCase();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`res.json({ query: q });`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`});`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: req.query automatically parses URL query parameters."
                ]
              }
            ],
            "useCases": [
              "Applying Query Strings & Filtering in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Assuming req.query.limit is already a number (it is a string!). Fix: Convert and clamp numeric query values: Math.min(50, Number(req.query.limit) || 10)."
            ],
            "bestPractices": [
              "Convert and clamp numeric query values: Math.min(50, Number(req.query.limit) || 10)."
            ],
            "recap": "Query Strings & Filtering lets you read optional ?search=&limit= parameters from req.query in Express.js. Key rule to remember: Convert and clamp numeric query values: Math.min(50, Number(req.query.limit) || 10).",
            "practice": "Read ?page=2 as an integer.",
            "solution": "const page = Math.max(1, Number(req.query.page) || 1);"
          }
        ],
        "practicalTask": {
          "title": "Query Strings & Filtering Practice",
          "goal": "Experiment with Query Strings & Filtering in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Query Strings & Filtering behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "app.get('/items', (req, res) => {\n  const q = String(req.query.q || '').toLowerCase();\n  res.json({ query: q });\n});",
          "expected": "GET /items?q=node -> {\"query\":\"node\"}"
        },
        "quiz": [
          {
            "q": "In Express.js (Query Strings & Filtering), which practice should you follow to avoid common mistakes?",
            "options": [
              "Convert and clamp numeric query values: Math.min(50, Number(req.query.limit) || 10).",
              "Assuming req.query.limit is already a number (it is a string!).",
              "Skip testing edge cases and assume defaults handle Query Strings & Filtering",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Convert and clamp numeric query values: Math.min(50, Number(req.query.limit) || 10)."
          }
        ]
      },
      {
        "title": "4. Custom Middleware Pipelines",
        "summary": "Run logging, auth, or timing logic across routes with next().",
        "lessons": [
          {
            "title": "Custom Middleware Pipelines",
            "overview": "Run logging, auth, or timing logic across routes with next().",
            "why": "Custom Middleware Pipelines is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Always call next() OR send a response—never neither.",
            "steps": [
              "Start with the core goal: Run logging, auth, or timing logic across routes with next().",
              "Study the standard syntax pattern (`function timer(req, res, next) {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Attaches start timestamp and passes control to the route.`).",
              "Avoid common pitfalls (Calling next() AFTER res.json(), causing header errors), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function timer(req, res, next) {",
            "examples": [
              {
                "title": "Custom Middleware Pipelines — Simple Example",
                "lang": "Express.js",
                "code": "function timer(req, res, next) {\n  req.start = Date.now();\n  next();\n}",
                "output": "Attaches start timestamp and passes control to the route.",
                "lineByLine": [
                  "Line 1 (`function timer(req, res, next) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`req.start = Date.now();`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`next();`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Always call next() OR send a response—never neither."
                ]
              }
            ],
            "useCases": [
              "Applying Custom Middleware Pipelines in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Calling next() AFTER res.json(), causing header errors. Fix: Keep middleware focused and small."
            ],
            "bestPractices": [
              "Keep middleware focused and small."
            ],
            "recap": "Custom Middleware Pipelines lets you run logging, auth, or timing logic across routes with next() in Express.js. Key rule to remember: Keep middleware focused and small.",
            "practice": "Log HTTP method and URL in middleware.",
            "solution": "(req, res, next) => { console.log(req.method, req.url); next(); }"
          }
        ],
        "practicalTask": {
          "title": "Custom Middleware Pipelines Practice",
          "goal": "Experiment with Custom Middleware Pipelines in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Custom Middleware Pipelines behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function timer(req, res, next) {\n  req.start = Date.now();\n  next();\n}",
          "expected": "Attaches start timestamp and passes control to the route."
        },
        "quiz": [
          {
            "q": "In Express.js (Custom Middleware Pipelines), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep middleware focused and small.",
              "Calling next() AFTER res.json(), causing header errors.",
              "Skip testing edge cases and assume defaults handle Custom Middleware Pipelines",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep middleware focused and small."
          }
        ]
      },
      {
        "title": "5. Modular Routing with express.Router",
        "summary": "Split large APIs into separate route files.",
        "lessons": [
          {
            "title": "Modular Routing with express.Router",
            "overview": "Split large APIs into separate route files.",
            "why": "Modular Routing with express.Router is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Keeps server.js tiny as endpoints grow.",
            "steps": [
              "Start with the core goal: Split large APIs into separate route files.",
              "Study the standard syntax pattern (`const coursesRouter = express.Router();`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`GET /api/courses -> []`).",
              "Avoid common pitfalls (Duplicating '/api/courses' prefix inside the router too), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const coursesRouter = express.Router();",
            "examples": [
              {
                "title": "Modular Routing with express.Router — Simple Example",
                "lang": "Express.js",
                "code": "const coursesRouter = express.Router();\ncoursesRouter.get('/', (req, res) => res.json([]));\napp.use('/api/courses', coursesRouter);",
                "output": "GET /api/courses -> []",
                "lineByLine": [
                  "Line 1 (`const coursesRouter = express.Router();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`coursesRouter.get('/', (req, res) => res.json([]));`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`app.use('/api/courses', coursesRouter);`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Keeps server.js tiny as endpoints grow."
                ]
              }
            ],
            "useCases": [
              "Applying Modular Routing with express.Router in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Duplicating '/api/courses' prefix inside the router too. Fix: Mount base path once in app.use('/api/courses', router)."
            ],
            "bestPractices": [
              "Mount base path once in app.use('/api/courses', router)."
            ],
            "recap": "Modular Routing with express.Router lets you split large apis into separate route files in Express.js. Key rule to remember: Mount base path once in app.use('/api/courses', router).",
            "practice": "Mount usersRouter at /api/users.",
            "solution": "app.use('/api/users', usersRouter);"
          }
        ],
        "practicalTask": {
          "title": "Modular Routing with express.Router Practice",
          "goal": "Experiment with Modular Routing with express.Router in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Modular Routing with express.Router behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const coursesRouter = express.Router();\ncoursesRouter.get('/', (req, res) => res.json([]));\napp.use('/api/courses', coursesRouter);",
          "expected": "GET /api/courses -> []"
        },
        "quiz": [
          {
            "q": "In Express.js (Modular Routing with express.Router), which practice should you follow to avoid common mistakes?",
            "options": [
              "Mount base path once in app.use('/api/courses', router).",
              "Duplicating '/api/courses' prefix inside the router too.",
              "Skip testing edge cases and assume defaults handle Modular Routing with express.Router",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Mount base path once in app.use('/api/courses', router)."
          }
        ]
      },
      {
        "title": "6. HTTP Status Codes & REST Semantics",
        "summary": "Return accurate 200, 201, 204, 400, 401, 404, and 500 codes.",
        "lessons": [
          {
            "title": "HTTP Status Codes & REST Semantics",
            "overview": "Return accurate 200, 201, 204, 400, 401, 404, and 500 codes.",
            "why": "HTTP Status Codes & REST Semantics is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 201 signals creation; 204 signals empty delete success; 400 signals bad input.",
            "steps": [
              "Start with the core goal: Return accurate 200, 201, 204, 400, 401, 404, and 500 codes.",
              "Study the standard syntax pattern (`res.status(201).json({ id: 10, title: 'Created' });`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`HTTP 201 Created with JSON body`).",
              "Avoid common pitfalls (Returning HTTP 200 for validation errors), then try the Practice Exercise below before moving on."
            ],
            "syntax": "res.status(201).json({ id: 10, title: 'Created' });",
            "examples": [
              {
                "title": "HTTP Status Codes & REST Semantics — Simple Example",
                "lang": "Express.js",
                "code": "res.status(201).json({ id: 10, title: 'Created' });",
                "output": "HTTP 201 Created with JSON body",
                "lineByLine": [
                  "Line 1 (`res.status(201).json({ id: 10, title: 'Created' });`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 201 signals creation; 204 signals empty delete success; 400 signals bad input."
                ]
              }
            ],
            "useCases": [
              "Applying HTTP Status Codes & REST Semantics in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Returning HTTP 200 for validation errors. Fix: Return consistent { error: 'message' } JSON on 4xx/5xx responses."
            ],
            "bestPractices": [
              "Return consistent { error: 'message' } JSON on 4xx/5xx responses."
            ],
            "recap": "HTTP Status Codes & REST Semantics lets you return accurate 200, 201, 204, 400, 401, 404, and 500 codes in Express.js. Key rule to remember: Return consistent { error: 'message' } JSON on 4xx/5xx responses.",
            "practice": "Send 404 Not Found JSON.",
            "solution": "res.status(404).json({ error: 'Item not found' });"
          }
        ],
        "practicalTask": {
          "title": "HTTP Status Codes & REST Semantics Practice",
          "goal": "Experiment with HTTP Status Codes & REST Semantics in Express.js.",
          "steps": [
            "Read the lesson overview and trace how HTTP Status Codes & REST Semantics behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "res.status(201).json({ id: 10, title: 'Created' });",
          "expected": "HTTP 201 Created with JSON body"
        },
        "quiz": [
          {
            "q": "In Express.js (HTTP Status Codes & REST Semantics), which practice should you follow to avoid common mistakes?",
            "options": [
              "Return consistent { error: 'message' } JSON on 4xx/5xx responses.",
              "Returning HTTP 200 for validation errors.",
              "Skip testing edge cases and assume defaults handle HTTP Status Codes & REST Semantics",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Return consistent { error: 'message' } JSON on 4xx/5xx responses."
          }
        ]
      },
      {
        "title": "7. Input Validation Middleware",
        "summary": "Reject malformed bodies early before touching the database.",
        "lessons": [
          {
            "title": "Input Validation Middleware",
            "overview": "Reject malformed bodies early before touching the database.",
            "why": "Input Validation Middleware is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Schema libraries like Zod validate complex payloads cleanly.",
            "steps": [
              "Start with the core goal: Reject malformed bodies early before touching the database.",
              "Study the standard syntax pattern (`function requireTitle(req, res, next) {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns 400 when title is empty or missing.`).",
              "Avoid common pitfalls (Trusting req.body directly in database updates), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function requireTitle(req, res, next) {",
            "examples": [
              {
                "title": "Input Validation Middleware — Simple Example",
                "lang": "Express.js",
                "code": "function requireTitle(req, res, next) {\n  if (!req.body?.title?.trim()) return res.status(400).json({ error: 'title required' });\n  next();\n}",
                "output": "Returns 400 when title is empty or missing.",
                "lineByLine": [
                  "Line 1 (`function requireTitle(req, res, next) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`if (!req.body?.title?.trim()) return res.status(400).json({ error: 'title required' });`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`next();`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Schema libraries like Zod validate complex payloads cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Input Validation Middleware in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Trusting req.body directly in database updates. Fix: Whitelist allowed fields when reading req.body."
            ],
            "bestPractices": [
              "Whitelist allowed fields when reading req.body."
            ],
            "recap": "Input Validation Middleware lets you reject malformed bodies early before touching the database in Express.js. Key rule to remember: Whitelist allowed fields when reading req.body.",
            "practice": "Reject empty email in POST /users.",
            "solution": "if (!req.body?.email) return res.status(400).json({ error: 'email required' });"
          }
        ],
        "practicalTask": {
          "title": "Input Validation Middleware Practice",
          "goal": "Experiment with Input Validation Middleware in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Input Validation Middleware behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function requireTitle(req, res, next) {\n  if (!req.body?.title?.trim()) return res.status(400).json({ error: 'title required' });\n  next();\n}",
          "expected": "Returns 400 when title is empty or missing."
        },
        "quiz": [
          {
            "q": "In Express.js (Input Validation Middleware), which practice should you follow to avoid common mistakes?",
            "options": [
              "Whitelist allowed fields when reading req.body.",
              "Trusting req.body directly in database updates.",
              "Skip testing edge cases and assume defaults handle Input Validation Middleware",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Whitelist allowed fields when reading req.body."
          }
        ]
      },
      {
        "title": "8. Centralized Error Handling",
        "summary": "Catch errors in one 4-argument (err, req, res, next) middleware.",
        "lessons": [
          {
            "title": "Centralized Error Handling",
            "overview": "Catch errors in one 4-argument (err, req, res, next) middleware.",
            "why": "Centralized Error Handling is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Express 5 catches async route rejections automatically (in Express 4 wrap with try/catch).",
            "steps": [
              "Start with the core goal: Catch errors in one 4-argument (err, req, res, next) middleware.",
              "Study the standard syntax pattern (`app.use((err, req, res, next) => {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Turns thrown/forwarded errors into clean JSON responses.`).",
              "Avoid common pitfalls (Forgetting the 4th 'next' parameter (Express won't treat it as an error handler!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "app.use((err, req, res, next) => {",
            "examples": [
              {
                "title": "Centralized Error Handling — Simple Example",
                "lang": "Express.js",
                "code": "app.use((err, req, res, next) => {\n  console.error(err.message);\n  res.status(err.status || 500).json({ error: err.message || 'Server error' });\n});",
                "output": "Turns thrown/forwarded errors into clean JSON responses.",
                "lineByLine": [
                  "Line 1 (`app.use((err, req, res, next) => {`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`console.error(err.message);`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`res.status(err.status || 500).json({ error: err.message || 'Server error' });`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`});`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Express 5 catches async route rejections automatically (in Express 4 wrap with try/catch)."
                ]
              }
            ],
            "useCases": [
              "Applying Centralized Error Handling in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting the 4th 'next' parameter (Express won't treat it as an error handler!). Fix: Never leak stack traces to users in production."
            ],
            "bestPractices": [
              "Never leak stack traces to users in production."
            ],
            "recap": "Centralized Error Handling lets you catch errors in one 4-argument (err, req, res, next) middleware in Express.js. Key rule to remember: Never leak stack traces to users in production.",
            "practice": "Forward an error to error middleware.",
            "solution": "next(new Error('Database offline'));"
          }
        ],
        "practicalTask": {
          "title": "Centralized Error Handling Practice",
          "goal": "Experiment with Centralized Error Handling in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Centralized Error Handling behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "app.use((err, req, res, next) => {\n  console.error(err.message);\n  res.status(err.status || 500).json({ error: err.message || 'Server error' });\n});",
          "expected": "Turns thrown/forwarded errors into clean JSON responses."
        },
        "quiz": [
          {
            "q": "In Express.js (Centralized Error Handling), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never leak stack traces to users in production.",
              "Forgetting the 4th 'next' parameter (Express won't treat it as an error handler!).",
              "Skip testing edge cases and assume defaults handle Centralized Error Handling",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never leak stack traces to users in production."
          }
        ]
      },
      {
        "title": "9. CORS & Frontend Integration",
        "summary": "Allow safe cross-origin requests from React/static frontends.",
        "lessons": [
          {
            "title": "CORS & Frontend Integration",
            "overview": "Allow safe cross-origin requests from React/static frontends.",
            "why": "CORS & Frontend Integration is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prevents unauthorized third-party sites from calling credentialed APIs.",
            "steps": [
              "Start with the core goal: Allow safe cross-origin requests from React/static frontends.",
              "Study the standard syntax pattern (`import cors from 'cors';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Allows browser fetch() calls only from approved origins.`).",
              "Avoid common pitfalls (Leaving origin: '*' alongside credentials: true), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import cors from 'cors';",
            "examples": [
              {
                "title": "CORS & Frontend Integration — Simple Example",
                "lang": "Express.js",
                "code": "import cors from 'cors';\napp.use(cors({ origin: ['http://localhost:8080'] }));",
                "output": "Allows browser fetch() calls only from approved origins.",
                "lineByLine": [
                  "Line 1 (`import cors from 'cors';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`app.use(cors({ origin: ['http://localhost:8080'] }));`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Prevents unauthorized third-party sites from calling credentialed APIs."
                ]
              }
            ],
            "useCases": [
              "Applying CORS & Frontend Integration in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Leaving origin: '*' alongside credentials: true. Fix: Read allowed origins from process.env.ALLOWED_ORIGINS."
            ],
            "bestPractices": [
              "Read allowed origins from process.env.ALLOWED_ORIGINS."
            ],
            "recap": "CORS & Frontend Integration lets you allow safe cross-origin requests from react/static frontends in Express.js. Key rule to remember: Read allowed origins from process.env.ALLOWED_ORIGINS.",
            "practice": "Allow GET and POST methods in CORS.",
            "solution": "cors({ origin: 'http://localhost:8080', methods: ['GET', 'POST'] })"
          }
        ],
        "practicalTask": {
          "title": "CORS & Frontend Integration Practice",
          "goal": "Experiment with CORS & Frontend Integration in Express.js.",
          "steps": [
            "Read the lesson overview and trace how CORS & Frontend Integration behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import cors from 'cors';\napp.use(cors({ origin: ['http://localhost:8080'] }));",
          "expected": "Allows browser fetch() calls only from approved origins."
        },
        "quiz": [
          {
            "q": "In Express.js (CORS & Frontend Integration), which practice should you follow to avoid common mistakes?",
            "options": [
              "Read allowed origins from process.env.ALLOWED_ORIGINS.",
              "Leaving origin: '*' alongside credentials: true.",
              "Skip testing edge cases and assume defaults handle CORS & Frontend Integration",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Read allowed origins from process.env.ALLOWED_ORIGINS."
          }
        ]
      },
      {
        "title": "10. Security Headers & Rate Limiting",
        "summary": "Protect Express with helmet and express-rate-limit.",
        "lessons": [
          {
            "title": "Security Headers & Rate Limiting",
            "overview": "Protect Express with helmet and express-rate-limit.",
            "why": "Security Headers & Rate Limiting is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Rate limiters stop brute-force login and spam bursts.",
            "steps": [
              "Start with the core goal: Protect Express with helmet and express-rate-limit.",
              "Study the standard syntax pattern (`import helmet from 'helmet';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Adds X-Content-Type-Options, HSTS, and CSP headers automatically.`).",
              "Avoid common pitfalls (Leaving /login or /api/ai completely unthrottled), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import helmet from 'helmet';",
            "examples": [
              {
                "title": "Security Headers & Rate Limiting — Simple Example",
                "lang": "Express.js",
                "code": "import helmet from 'helmet';\napp.use(helmet());",
                "output": "Adds X-Content-Type-Options, HSTS, and CSP headers automatically.",
                "lineByLine": [
                  "Line 1 (`import helmet from 'helmet';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`app.use(helmet());`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Rate limiters stop brute-force login and spam bursts."
                ]
              }
            ],
            "useCases": [
              "Applying Security Headers & Rate Limiting in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Leaving /login or /api/ai completely unthrottled. Fix: Set express.json({ limit: '32kb' }) to block oversized payloads."
            ],
            "bestPractices": [
              "Set express.json({ limit: '32kb' }) to block oversized payloads."
            ],
            "recap": "Security Headers & Rate Limiting lets you protect express with helmet and express-rate-limit in Express.js. Key rule to remember: Set express.json({ limit: '32kb' }) to block oversized payloads.",
            "practice": "Limit JSON body size to 50kb.",
            "solution": "app.use(express.json({ limit: '50kb' }));"
          }
        ],
        "practicalTask": {
          "title": "Security Headers & Rate Limiting Practice",
          "goal": "Experiment with Security Headers & Rate Limiting in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Security Headers & Rate Limiting behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import helmet from 'helmet';\napp.use(helmet());",
          "expected": "Adds X-Content-Type-Options, HSTS, and CSP headers automatically."
        },
        "quiz": [
          {
            "q": "In Express.js (Security Headers & Rate Limiting), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set express.json({ limit: '32kb' }) to block oversized payloads.",
              "Leaving /login or /api/ai completely unthrottled.",
              "Skip testing edge cases and assume defaults handle Security Headers & Rate Limiting",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set express.json({ limit: '32kb' }) to block oversized payloads."
          }
        ]
      },
      {
        "title": "11. Serving Static Assets",
        "summary": "Serve HTML/CSS/images directly using express.static.",
        "lessons": [
          {
            "title": "Serving Static Assets",
            "overview": "Serve HTML/CSS/images directly using express.static.",
            "why": "Serving Static Assets is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Great for serving built Vite/React dist/ bundles alongside an API.",
            "steps": [
              "Start with the core goal: Serve HTML/CSS/images directly using express.static.",
              "Study the standard syntax pattern (`app.use(express.static('public'));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Serves public/index.html at '/'.`).",
              "Avoid common pitfalls (Placing secret .env or server.js inside the public/ folder), then try the Practice Exercise below before moving on."
            ],
            "syntax": "app.use(express.static('public'));",
            "examples": [
              {
                "title": "Serving Static Assets — Simple Example",
                "lang": "Express.js",
                "code": "app.use(express.static('public'));",
                "output": "Serves public/index.html at '/'.",
                "lineByLine": [
                  "Line 1 (`app.use(express.static('public'));`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Great for serving built Vite/React dist/ bundles alongside an API."
                ]
              }
            ],
            "useCases": [
              "Applying Serving Static Assets in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Placing secret .env or server.js inside the public/ folder. Fix: Keep static files in a dedicated public/ directory."
            ],
            "bestPractices": [
              "Keep static files in a dedicated public/ directory."
            ],
            "recap": "Serving Static Assets lets you serve html/css/images directly using express.static in Express.js. Key rule to remember: Keep static files in a dedicated public/ directory.",
            "practice": "Serve files from 'dist' folder.",
            "solution": "app.use(express.static('dist'));"
          }
        ],
        "practicalTask": {
          "title": "Serving Static Assets Practice",
          "goal": "Experiment with Serving Static Assets in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Serving Static Assets behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "app.use(express.static('public'));",
          "expected": "Serves public/index.html at '/'."
        },
        "quiz": [
          {
            "q": "In Express.js (Serving Static Assets), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep static files in a dedicated public/ directory.",
              "Placing secret .env or server.js inside the public/ folder.",
              "Skip testing edge cases and assume defaults handle Serving Static Assets",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep static files in a dedicated public/ directory."
          }
        ]
      },
      {
        "title": "12. Connecting SQL / MongoDB Databases",
        "summary": "Inject database queries cleanly inside controllers.",
        "lessons": [
          {
            "title": "Connecting SQL / MongoDB Databases",
            "overview": "Inject database queries cleanly inside controllers.",
            "why": "Connecting SQL / MongoDB Databases is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Separate DB helper functions from HTTP req/res formatting.",
            "steps": [
              "Start with the core goal: Inject database queries cleanly inside controllers.",
              "Study the standard syntax pattern (`// GET /api/notes -> rows from SQLite/Postgres/Mongo`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"items\":[{\"id\":1,\"text\":\"Learn Express\"}]}`).",
              "Avoid common pitfalls (Opening a new DB connection on every single route call), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// GET /api/notes -> rows from SQLite/Postgres/Mongo",
            "examples": [
              {
                "title": "Connecting SQL / MongoDB Databases — Simple Example",
                "lang": "Express.js",
                "code": "// GET /api/notes -> rows from SQLite/Postgres/Mongo\nres.json({ items: [{ id: 1, text: 'Learn Express' }] });",
                "output": "{\"items\":[{\"id\":1,\"text\":\"Learn Express\"}]}",
                "lineByLine": [
                  "Line 1 (Comment): GET /api/notes -> rows from SQLite/Postgres/Mongo",
                  "Line 2 (`res.json({ items: [{ id: 1, text: 'Learn Express' }] });`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Separate DB helper functions from HTTP req/res formatting."
                ]
              }
            ],
            "useCases": [
              "Applying Connecting SQL / MongoDB Databases in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Opening a new DB connection on every single route call. Fix: Reuse one shared connection pool at startup."
            ],
            "bestPractices": [
              "Reuse one shared connection pool at startup."
            ],
            "recap": "Connecting SQL / MongoDB Databases lets you inject database queries cleanly inside controllers in Express.js. Key rule to remember: Reuse one shared connection pool at startup.",
            "practice": "Why keep SQL queries inside a service/repository layer?",
            "solution": "Easier unit testing and cleaner route handlers."
          }
        ],
        "practicalTask": {
          "title": "Connecting SQL / MongoDB Databases Practice",
          "goal": "Experiment with Connecting SQL / MongoDB Databases in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Connecting SQL / MongoDB Databases behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// GET /api/notes -> rows from SQLite/Postgres/Mongo\nres.json({ items: [{ id: 1, text: 'Learn Express' }] });",
          "expected": "{\"items\":[{\"id\":1,\"text\":\"Learn Express\"}]}"
        },
        "quiz": [
          {
            "q": "In Express.js (Connecting SQL / MongoDB Databases), which practice should you follow to avoid common mistakes?",
            "options": [
              "Reuse one shared connection pool at startup.",
              "Opening a new DB connection on every single route call.",
              "Skip testing edge cases and assume defaults handle Connecting SQL / MongoDB Databases",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Reuse one shared connection pool at startup."
          }
        ]
      },
      {
        "title": "13. Authentication with Cookies & JWT",
        "summary": "Verify signed tokens or sessions cleanly in auth middleware.",
        "lessons": [
          {
            "title": "Authentication with Cookies & JWT",
            "overview": "Verify signed tokens or sessions cleanly in auth middleware.",
            "why": "Authentication with Cookies & JWT is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Store session tokens in HttpOnly cookies when possible to block XSS theft.",
            "steps": [
              "Start with the core goal: Verify signed tokens or sessions cleanly in auth middleware.",
              "Study the standard syntax pattern (`function requireAuth(req, res, next) {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Blocks unauthenticated calls with HTTP 401.`).",
              "Avoid common pitfalls (Storing plaintext passwords in the database (always hash with bcrypt/argon2!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function requireAuth(req, res, next) {",
            "examples": [
              {
                "title": "Authentication with Cookies & JWT — Simple Example",
                "lang": "Express.js",
                "code": "function requireAuth(req, res, next) {\n  if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });\n  next();\n}",
                "output": "Blocks unauthenticated calls with HTTP 401.",
                "lineByLine": [
                  "Line 1 (`function requireAuth(req, res, next) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`next();`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Store session tokens in HttpOnly cookies when possible to block XSS theft."
                ]
              }
            ],
            "useCases": [
              "Applying Authentication with Cookies & JWT in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Storing plaintext passwords in the database (always hash with bcrypt/argon2!). Fix: Verify token signatures with process.env.JWT_SECRET."
            ],
            "bestPractices": [
              "Verify token signatures with process.env.JWT_SECRET."
            ],
            "recap": "Authentication with Cookies & JWT lets you verify signed tokens or sessions cleanly in auth middleware in Express.js. Key rule to remember: Verify token signatures with process.env.JWT_SECRET.",
            "practice": "Return 403 when logged-in user lacks admin role.",
            "solution": "if (req.user.role !== 'admin') return res.sendStatus(403);"
          }
        ],
        "practicalTask": {
          "title": "Authentication with Cookies & JWT Practice",
          "goal": "Experiment with Authentication with Cookies & JWT in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Authentication with Cookies & JWT behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function requireAuth(req, res, next) {\n  if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });\n  next();\n}",
          "expected": "Blocks unauthenticated calls with HTTP 401."
        },
        "quiz": [
          {
            "q": "In Express.js (Authentication with Cookies & JWT), which practice should you follow to avoid common mistakes?",
            "options": [
              "Verify token signatures with process.env.JWT_SECRET.",
              "Storing plaintext passwords in the database (always hash with bcrypt/argon2!).",
              "Skip testing edge cases and assume defaults handle Authentication with Cookies & JWT",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Verify token signatures with process.env.JWT_SECRET."
          }
        ]
      },
      {
        "title": "14. Testing APIs with Supertest",
        "summary": "Verify routes and status codes without starting a live port.",
        "lessons": [
          {
            "title": "Testing APIs with Supertest",
            "overview": "Verify routes and status codes without starting a live port.",
            "why": "Testing APIs with Supertest is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Exporting app lets test runners invoke routes in milliseconds.",
            "steps": [
              "Start with the core goal: Verify routes and status codes without starting a live port.",
              "Study the standard syntax pattern (`// await request(app).get('/api/health').expect(200)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Export app separately from app.listen() for testing`).",
              "Avoid common pitfalls (Calling app.listen() inside app.js so tests fail with EADDRINUSE), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// await request(app).get('/api/health').expect(200)",
            "examples": [
              {
                "title": "Testing APIs with Supertest — Simple Example",
                "lang": "Express.js",
                "code": "// await request(app).get('/api/health').expect(200)\nconsole.log('Export app separately from app.listen() for testing');",
                "output": "Export app separately from app.listen() for testing",
                "lineByLine": [
                  "Line 1 (Comment): await request(app).get('/api/health').expect(200)",
                  "Line 2 (`console.log('Export app separately from app.listen() for testing');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Exporting app lets test runners invoke routes in milliseconds."
                ]
              }
            ],
            "useCases": [
              "Applying Testing APIs with Supertest in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Calling app.listen() inside app.js so tests fail with EADDRINUSE. Fix: Put app.listen() in server.js and export app from app.js."
            ],
            "bestPractices": [
              "Put app.listen() in server.js and export app from app.js."
            ],
            "recap": "Testing APIs with Supertest lets you verify routes and status codes without starting a live port in Express.js. Key rule to remember: Put app.listen() in server.js and export app from app.js.",
            "practice": "Expected status code for POST /api/notes?",
            "solution": "201"
          }
        ],
        "practicalTask": {
          "title": "Testing APIs with Supertest Practice",
          "goal": "Experiment with Testing APIs with Supertest in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Testing APIs with Supertest behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// await request(app).get('/api/health').expect(200)\nconsole.log('Export app separately from app.listen() for testing');",
          "expected": "Export app separately from app.listen() for testing"
        },
        "quiz": [
          {
            "q": "In Express.js (Testing APIs with Supertest), which practice should you follow to avoid common mistakes?",
            "options": [
              "Put app.listen() in server.js and export app from app.js.",
              "Calling app.listen() inside app.js so tests fail with EADDRINUSE.",
              "Skip testing edge cases and assume defaults handle Testing APIs with Supertest",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Put app.listen() in server.js and export app from app.js."
          }
        ]
      },
      {
        "title": "15. Production Logging & Deployment",
        "summary": "Run behind reverse proxies with trust proxy and clean shutdown.",
        "lessons": [
          {
            "title": "Production Logging & Deployment",
            "overview": "Run behind reverse proxies with trust proxy and clean shutdown.",
            "why": "Production Logging & Deployment is an essential building block in Express.js. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Healthcheck endpoints tell cloud platforms your server is ready.",
            "steps": [
              "Start with the core goal: Run behind reverse proxies with trust proxy and clean shutdown.",
              "Study the standard syntax pattern (`app.set('trust proxy', 1);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Correctly reads client IP behind Render/Nginx proxies.`).",
              "Avoid common pitfalls (Forgetting app.set('trust proxy', 1) when using rate-limiter behind Nginx/Render), then try the Practice Exercise below before moving on."
            ],
            "syntax": "app.set('trust proxy', 1);",
            "examples": [
              {
                "title": "Production Logging & Deployment — Simple Example",
                "lang": "Express.js",
                "code": "app.set('trust proxy', 1);\napp.get('/health', (req, res) => res.json({ ok: true }));",
                "output": "Correctly reads client IP behind Render/Nginx proxies.",
                "lineByLine": [
                  "Line 1 (`app.set('trust proxy', 1);`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`app.get('/health', (req, res) => res.json({ ok: true }));`): Executes a core Express.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Healthcheck endpoints tell cloud platforms your server is ready."
                ]
              }
            ],
            "useCases": [
              "Applying Production Logging & Deployment in day-to-day Express.js development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting app.set('trust proxy', 1) when using rate-limiter behind Nginx/Render. Fix: Log structured errors and validate env vars on boot."
            ],
            "bestPractices": [
              "Log structured errors and validate env vars on boot."
            ],
            "recap": "Production Logging & Deployment lets you run behind reverse proxies with trust proxy and clean shutdown in Express.js. Key rule to remember: Log structured errors and validate env vars on boot.",
            "practice": "Set trust proxy in Express.",
            "solution": "app.set('trust proxy', 1);"
          }
        ],
        "practicalTask": {
          "title": "Production Logging & Deployment Practice",
          "goal": "Experiment with Production Logging & Deployment in Express.js.",
          "steps": [
            "Read the lesson overview and trace how Production Logging & Deployment behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "app.set('trust proxy', 1);\napp.get('/health', (req, res) => res.json({ ok: true }));",
          "expected": "Correctly reads client IP behind Render/Nginx proxies."
        },
        "quiz": [
          {
            "q": "In Express.js (Production Logging & Deployment), which practice should you follow to avoid common mistakes?",
            "options": [
              "Log structured errors and validate env vars on boot.",
              "Forgetting app.set('trust proxy', 1) when using rate-limiter behind Nginx/Render.",
              "Skip testing edge cases and assume defaults handle Production Logging & Deployment",
              "Copy code blindly without checking Express.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Log structured errors and validate env vars on boot."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Task Manager REST API",
        "difficulty": "Intermediate",
        "description": "Build a validated Express REST API with filtering, status updates, and centralized error middleware.",
        "skills": [
          "Express Router",
          "Middleware",
          "HTTP Status Codes"
        ],
        "requirements": [
          "CRUD endpoints for /api/tasks.",
          "Input validation returning 400 on bad payloads."
        ],
        "setup": "npm install express cors",
        "plan": [
          "Create routes/tasks.js.",
          "Add validation middleware.",
          "Test with curl or fetch."
        ],
        "starterCode": "const router = express.Router();",
        "explanation": "express.Router() keeps route modules tidy as projects grow.",
        "expectedResult": "Clean REST API ready for any frontend.",
        "extensions": [
          "Connect to PostgreSQL or MongoDB."
        ]
      }
    ]
  },
  "django": {
    "id": "django",
    "title": "Django",
    "category": "Backend Development",
    "difficulty": "Intermediate",
    "intro": "Django is Python's batteries-included web framework offering an ORM, built-in admin panel, authentication, migrations, and strong security defaults.",
    "prerequisites": [
      "Python fundamentals (functions, classes, OOP)"
    ],
    "outcomes": [
      "Design database models and run migrations",
      "Write URL patterns, views, and templates",
      "Use Django Admin and built-in CSRF/SQLi protections"
    ],
    "modules": [
      {
        "title": "1. Django Philosophy & Project Setup",
        "summary": "Understand MVT (Model-View-Template) and startproject/startapp.",
        "lessons": [
          {
            "title": "Django Philosophy & Project Setup",
            "overview": "Understand MVT (Model-View-Template) and startproject/startapp.",
            "why": "Django Philosophy & Project Setup is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Each reusable feature lives in its own Django app folder.",
            "steps": [
              "Start with the core goal: Understand MVT (Model-View-Template) and startproject/startapp.",
              "Study the standard syntax pattern (`# django-admin startproject config .`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`MVT: Model -> View -> Template`).",
              "Avoid common pitfalls (Putting every model and view in the root project folder), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# django-admin startproject config .",
            "examples": [
              {
                "title": "Django Philosophy & Project Setup — Simple Example",
                "lang": "Django",
                "code": "# django-admin startproject config .\n# python manage.py startapp courses\nprint('MVT: Model -> View -> Template')",
                "output": "MVT: Model -> View -> Template",
                "lineByLine": [
                  "Line 1 (Comment): django-admin startproject config .",
                  "Line 2 (Comment): python manage.py startapp courses",
                  "Line 3 (`print('MVT: Model -> View -> Template')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Each reusable feature lives in its own Django app folder."
                ]
              }
            ],
            "useCases": [
              "Applying Django Philosophy & Project Setup in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Putting every model and view in the root project folder. Fix: Split large projects into focused apps (users, courses)."
            ],
            "bestPractices": [
              "Split large projects into focused apps (users, courses)."
            ],
            "recap": "Django Philosophy & Project Setup lets you understand mvt (model-view-template) and startproject/startapp in Django. Key rule to remember: Split large projects into focused apps (users, courses).",
            "practice": "Command to start the local Django server?",
            "solution": "python manage.py runserver"
          }
        ],
        "practicalTask": {
          "title": "Django Philosophy & Project Setup Practice",
          "goal": "Experiment with Django Philosophy & Project Setup in Django.",
          "steps": [
            "Read the lesson overview and trace how Django Philosophy & Project Setup behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# django-admin startproject config .\n# python manage.py startapp courses\nprint('MVT: Model -> View -> Template')",
          "expected": "MVT: Model -> View -> Template"
        },
        "quiz": [
          {
            "q": "In Django (Django Philosophy & Project Setup), which practice should you follow to avoid common mistakes?",
            "options": [
              "Split large projects into focused apps (users, courses).",
              "Putting every model and view in the root project folder.",
              "Skip testing edge cases and assume defaults handle Django Philosophy & Project Setup",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Split large projects into focused apps (users, courses)."
          }
        ]
      },
      {
        "title": "2. URL Routing & Path Converters",
        "summary": "Map URLs with path() and <int:id> / <slug:slug> parameters.",
        "lessons": [
          {
            "title": "URL Routing & Path Converters",
            "overview": "Map URLs with path() and <int:id> / <slug:slug> parameters.",
            "why": "URL Routing & Path Converters is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Named URLs let templates link safely via {% url 'course_detail' slug %}.",
            "steps": [
              "Start with the core goal: Map URLs with path() and <int:id> / <slug:slug> parameters.",
              "Study the standard syntax pattern (`from django.urls import path`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Matches /courses/python/ and passes slug='python'.`).",
              "Avoid common pitfalls (Hardcoding '/courses/1/' paths in templates instead of {% url %}), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from django.urls import path",
            "examples": [
              {
                "title": "URL Routing & Path Converters — Simple Example",
                "lang": "Django",
                "code": "from django.urls import path\n# path('courses/<slug:slug>/', views.course_detail, name='course_detail')",
                "output": "Matches /courses/python/ and passes slug='python'.",
                "lineByLine": [
                  "Line 1 (`from django.urls import path`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (Comment): path('courses/<slug:slug>/', views.course_detail, name='course_detail')",
                  "Key takeaway: Named URLs let templates link safely via {% url 'course_detail' slug %}."
                ]
              }
            ],
            "useCases": [
              "Applying URL Routing & Path Converters in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Hardcoding '/courses/1/' paths in templates instead of {% url %}."
            ],
            "bestPractices": [
              "Include app urls.py cleanly via include('courses.urls')."
            ],
            "recap": "URL Routing & Path Converters lets you map urls with path() and <int:id> / <slug:slug> parameters in Django. Key rule to remember: Include app urls.py cleanly via include('courses.urls').",
            "practice": "Capture an integer id in a Django path.",
            "solution": "path('items/<int:id>/', views.detail)"
          }
        ],
        "practicalTask": {
          "title": "URL Routing & Path Converters Practice",
          "goal": "Experiment with URL Routing & Path Converters in Django.",
          "steps": [
            "Read the lesson overview and trace how URL Routing & Path Converters behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from django.urls import path\n# path('courses/<slug:slug>/', views.course_detail, name='course_detail')",
          "expected": "Matches /courses/python/ and passes slug='python'."
        },
        "quiz": [
          {
            "q": "In Django (URL Routing & Path Converters), which practice should you follow to avoid common mistakes?",
            "options": [
              "Include app urls.py cleanly via include('courses.urls').",
              "Hardcoding '/courses/1/' paths in templates instead of {% url %}.",
              "Skip testing edge cases and assume defaults handle URL Routing & Path Converters",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Include app urls.py cleanly via include('courses.urls')."
          }
        ]
      },
      {
        "title": "3. Views: Function & Class-Based",
        "summary": "Return HttpResponse, render(), or JsonResponse cleanly.",
        "lessons": [
          {
            "title": "Views: Function & Class-Based",
            "overview": "Return HttpResponse, render(), or JsonResponse cleanly.",
            "why": "Views: Function & Class-Based is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Views take an HttpRequest and always return an HttpResponse.",
            "steps": [
              "Start with the core goal: Return HttpResponse, render(), or JsonResponse cleanly.",
              "Study the standard syntax pattern (`from django.http import JsonResponse`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"ok\": true}`).",
              "Avoid common pitfalls (Forgetting to return an HttpResponse from a view), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from django.http import JsonResponse",
            "examples": [
              {
                "title": "Views: Function & Class-Based — Simple Example",
                "lang": "Django",
                "code": "from django.http import JsonResponse\ndef health(request):\n    return JsonResponse({'ok': True})",
                "output": "{\"ok\": true}",
                "lineByLine": [
                  "Line 1 (`from django.http import JsonResponse`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`def health(request):`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return JsonResponse({'ok': True})`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: Views take an HttpRequest and always return an HttpResponse."
                ]
              }
            ],
            "useCases": [
              "Applying Views: Function & Class-Based in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting to return an HttpResponse from a view. Fix: Use get_object_or_404(Course, pk=id) instead of manual try/DoesNotExist."
            ],
            "bestPractices": [
              "Use get_object_or_404(Course, pk=id) instead of manual try/DoesNotExist."
            ],
            "recap": "Views: Function & Class-Based lets you return httpresponse, render(), or jsonresponse cleanly in Django. Key rule to remember: Use get_object_or_404(Course, pk=id) instead of manual try/DoesNotExist.",
            "practice": "Import helper that raises 404 when missing.",
            "solution": "from django.shortcuts import get_object_or_404"
          }
        ],
        "practicalTask": {
          "title": "Views: Function & Class-Based Practice",
          "goal": "Experiment with Views: Function & Class-Based in Django.",
          "steps": [
            "Read the lesson overview and trace how Views: Function & Class-Based behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from django.http import JsonResponse\ndef health(request):\n    return JsonResponse({'ok': True})",
          "expected": "{\"ok\": true}"
        },
        "quiz": [
          {
            "q": "In Django (Views: Function & Class-Based), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use get_object_or_404(Course, pk=id) instead of manual try/DoesNotExist.",
              "Forgetting to return an HttpResponse from a view.",
              "Skip testing edge cases and assume defaults handle Views: Function & Class-Based",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use get_object_or_404(Course, pk=id) instead of manual try/DoesNotExist."
          }
        ]
      },
      {
        "title": "4. Django Templates (DTL)",
        "summary": "Render dynamic HTML with variables, {% for %}, {% if %}, and template inheritance.",
        "lessons": [
          {
            "title": "Django Templates (DTL)",
            "overview": "Render dynamic HTML with variables, {% for %}, {% if %}, and template inheritance.",
            "why": "Django Templates (DTL) is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Django templates auto-escape {{ variables }} to stop XSS automatically.",
            "steps": [
              "Start with the core goal: Render dynamic HTML with variables, {% for %}, {% if %}, and template inheritance.",
              "Study the standard syntax pattern (`{% extends 'base.html' %}`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Renders title inside base.html layout.`).",
              "Avoid common pitfalls (Marking untrusted user text |safe), then try the Practice Exercise below before moving on."
            ],
            "syntax": "{% extends 'base.html' %}",
            "examples": [
              {
                "title": "Django Templates (DTL) — Simple Example",
                "lang": "Django",
                "code": "{% extends 'base.html' %}\n{% block content %}<h1>{{ title }}</h1>{% endblock %}",
                "output": "Renders title inside base.html layout.",
                "lineByLine": [
                  "Line 1 (`{% extends 'base.html' %}`): Executes a core Django step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`{% block content %}<h1>{{ title }}</h1>{% endblock %}`): Executes a core Django step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Django templates auto-escape {{ variables }} to stop XSS automatically."
                ]
              }
            ],
            "useCases": [
              "Applying Django Templates (DTL) in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Marking untrusted user text |safe. Fix: Keep business logic in models/views, not complex template tags."
            ],
            "bestPractices": [
              "Keep business logic in models/views, not complex template tags."
            ],
            "recap": "Django Templates (DTL) lets you render dynamic html with variables, {% for %}, {% if %}, and template inheritance in Django. Key rule to remember: Keep business logic in models/views, not complex template tags.",
            "practice": "Loop over courses in DTL.",
            "solution": "{% for c in courses %}<li>{{ c.title }}</li>{% endfor %}"
          }
        ],
        "practicalTask": {
          "title": "Django Templates (DTL) Practice",
          "goal": "Experiment with Django Templates (DTL) in Django.",
          "steps": [
            "Read the lesson overview and trace how Django Templates (DTL) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "{% extends 'base.html' %}\n{% block content %}<h1>{{ title }}</h1>{% endblock %}",
          "expected": "Renders title inside base.html layout."
        },
        "quiz": [
          {
            "q": "In Django (Django Templates (DTL)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep business logic in models/views, not complex template tags.",
              "Marking untrusted user text |safe.",
              "Skip testing edge cases and assume defaults handle Django Templates (DTL)",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep business logic in models/views, not complex template tags."
          }
        ]
      },
      {
        "title": "5. Static Files & Media Uploads",
        "summary": "Configure STATIC_URL and collectstatic for CSS/JS/images.",
        "lessons": [
          {
            "title": "Static Files & Media Uploads",
            "overview": "Configure STATIC_URL and collectstatic for CSS/JS/images.",
            "why": "Static Files & Media Uploads is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: collectstatic gathers all app assets for WhiteNoise or CDN serving.",
            "steps": [
              "Start with the core goal: Configure STATIC_URL and collectstatic for CSS/JS/images.",
              "Study the standard syntax pattern (`{% load static %}`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Loads static CSS cleanly across dev and production.`).",
              "Avoid common pitfalls (Serving MEDIA user uploads directly without validation), then try the Practice Exercise below before moving on."
            ],
            "syntax": "{% load static %}",
            "examples": [
              {
                "title": "Static Files & Media Uploads — Simple Example",
                "lang": "Django",
                "code": "{% load static %}\n<link rel=\"stylesheet\" href=\"{% static 'css/app.css' %}\">",
                "output": "Loads static CSS cleanly across dev and production.",
                "lineByLine": [
                  "Line 1 (`{% load static %}`): Executes a core Django step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`<link rel=\"stylesheet\" href=\"{% static 'css/app.css' %}\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: collectstatic gathers all app assets for WhiteNoise or CDN serving."
                ]
              }
            ],
            "useCases": [
              "Applying Static Files & Media Uploads in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Serving MEDIA user uploads directly without validation. Fix: Use WhiteNoise for simple static file serving in production."
            ],
            "bestPractices": [
              "Use WhiteNoise for simple static file serving in production."
            ],
            "recap": "Static Files & Media Uploads lets you configure static_url and collectstatic for css/js/images in Django. Key rule to remember: Use WhiteNoise for simple static file serving in production.",
            "practice": "Load static template tag.",
            "solution": "{% load static %}"
          }
        ],
        "practicalTask": {
          "title": "Static Files & Media Uploads Practice",
          "goal": "Experiment with Static Files & Media Uploads in Django.",
          "steps": [
            "Read the lesson overview and trace how Static Files & Media Uploads behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "{% load static %}\n<link rel=\"stylesheet\" href=\"{% static 'css/app.css' %}\">",
          "expected": "Loads static CSS cleanly across dev and production."
        },
        "quiz": [
          {
            "q": "In Django (Static Files & Media Uploads), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use WhiteNoise for simple static file serving in production.",
              "Serving MEDIA user uploads directly without validation.",
              "Skip testing edge cases and assume defaults handle Static Files & Media Uploads",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use WhiteNoise for simple static file serving in production."
          }
        ]
      },
      {
        "title": "6. Models & Migrations",
        "summary": "Define database tables as Python classes and migrate safely.",
        "lessons": [
          {
            "title": "Models, Migrations & ORM Queries",
            "overview": "Django Models are Python classes representing database tables; Django generates SQL migrations automatically.",
            "why": "You get parameterized queries, admin CRUD, and schema migrations out of the box.",
            "steps": [
              "Define a Model subclassing models.Model.",
              "Run python manage.py makemigrations && python manage.py migrate.",
              "Query with Course.objects.filter(published=True)."
            ],
            "syntax": "class Course(models.Model):\n    title = models.CharField(max_length=120)\n    published = models.BooleanField(default=True)",
            "examples": [
              {
                "title": "Django Model & View",
                "lang": "Python (Django)",
                "code": "# models.py\nfrom django.db import models\n\nclass Article(models.Model):\n    title = models.CharField(max_length=200)\n    created_at = models.DateTimeField(auto_now_add=True)\n\n# views.py\nfrom django.http import JsonResponse\n\ndef article_list(request):\n    data = list(Article.objects.values('id', 'title'))\n    return JsonResponse({'articles': data})",
                "output": "GET /articles/ returns {\"articles\": [{\"id\": 1, \"title\": \"Intro to Django\"}]}",
                "lineByLine": [
                  "Line 1 (Comment): models.py",
                  "Line 2 (`from django.db import models`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`class Article(models.Model):`): Executes a core Python (Django) step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`title = models.CharField(max_length=200)`): Executes a core Python (Django) step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`created_at = models.DateTimeField(auto_now_add=True)`): Executes a core Python (Django) step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (Comment): views.py",
                  "Key takeaway: Article.objects.values(...) queries only needed columns cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Models, Migrations & ORM Queries in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Editing models.py without running makemigrations & migrate. Fix: Never commit SECRET_KEY or DEBUG=True in production settings."
            ],
            "bestPractices": [
              "Never commit SECRET_KEY or DEBUG=True in production settings."
            ],
            "recap": "Django's ORM and MVT structure speed up secure database-backed development.",
            "practice": "Write a Django ORM query returning all courses ordered newest first.",
            "solution": "Course.objects.order_by('-created_at')"
          }
        ],
        "practicalTask": {
          "title": "Models & Migrations Mini-Task",
          "goal": "Practice Models & Migrations in Django.",
          "steps": [
            "Read the lesson overview and trace how Models, Migrations & ORM Queries behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# models.py\nfrom django.db import models\n\nclass Article(models.Model):\n    title = models.CharField(max_length=200)\n    created_at = models.DateTimeField(auto_now_add=True)\n\n# views.py\nfrom django.http import JsonResponse\n\ndef article_list(request):\n    data = list(Article.objects.values('id', 'title'))\n    return JsonResponse({'articles': data})",
          "expected": "GET /articles/ returns {\"articles\": [{\"id\": 1, \"title\": \"Intro to Django\"}]}"
        },
        "quiz": [
          {
            "q": "In Django (Models & Migrations), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never commit SECRET_KEY or DEBUG=True in production settings.",
              "Editing models.py without running makemigrations & migrate.",
              "Skip testing edge cases and assume defaults handle Models & Migrations",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never commit SECRET_KEY or DEBUG=True in production settings."
          }
        ]
      },
      {
        "title": "7. QuerySets: filter, exclude & Q Objects",
        "summary": "Filter database rows lazily using field lookups (__icontains, __gte).",
        "lessons": [
          {
            "title": "QuerySets: filter, exclude & Q Objects",
            "overview": "Filter database rows lazily using field lookups (__icontains, __gte).",
            "why": "QuerySets: filter, exclude & Q Objects is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: QuerySets chain cleanly and hit the DB only when evaluated.",
            "steps": [
              "Start with the core goal: Filter database rows lazily using field lookups (__icontains, __gte).",
              "Study the standard syntax pattern (`# Course.objects.filter(hours__gte=5, title__icontains='py')`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Executes parameterized SQL WHERE hours >= 5 AND title ILIKE '%py%'.`).",
              "Avoid common pitfalls (Calling len(qs) just to count rows (use qs.count() instead!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Course.objects.filter(hours__gte=5, title__icontains='py')",
            "examples": [
              {
                "title": "QuerySets: filter, exclude & Q Objects — Simple Example",
                "lang": "Django",
                "code": "# Course.objects.filter(hours__gte=5, title__icontains='py')\nprint('Lazy QuerySet evaluated only when iterated')",
                "output": "Executes parameterized SQL WHERE hours >= 5 AND title ILIKE '%py%'.",
                "lineByLine": [
                  "Line 1 (Comment): Course.objects.filter(hours__gte=5, title__icontains='py')",
                  "Line 2 (`print('Lazy QuerySet evaluated only when iterated')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: QuerySets chain cleanly and hit the DB only when evaluated."
                ]
              }
            ],
            "useCases": [
              "Applying QuerySets: filter, exclude & Q Objects in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Calling len(qs) just to count rows (use qs.count() instead!)."
            ],
            "bestPractices": [
              "Use qs.exists() instead of bool(qs) when checking presence."
            ],
            "recap": "QuerySets: filter, exclude & Q Objects lets you filter database rows lazily using field lookups (__icontains, __gte) in Django. Key rule to remember: Use qs.exists() instead of bool(qs) when checking presence.",
            "practice": "Filter courses with difficulty='Beginner'.",
            "solution": "Course.objects.filter(difficulty='Beginner')"
          }
        ],
        "practicalTask": {
          "title": "QuerySets: filter, exclude & Q Objects Practice",
          "goal": "Experiment with QuerySets: filter, exclude & Q Objects in Django.",
          "steps": [
            "Read the lesson overview and trace how QuerySets: filter, exclude & Q Objects behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Course.objects.filter(hours__gte=5, title__icontains='py')\nprint('Lazy QuerySet evaluated only when iterated')",
          "expected": "Executes parameterized SQL WHERE hours >= 5 AND title ILIKE '%py%'."
        },
        "quiz": [
          {
            "q": "In Django (QuerySets: filter, exclude & Q Objects), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use qs.exists() instead of bool(qs) when checking presence.",
              "Calling len(qs) just to count rows (use qs.count() instead!).",
              "Skip testing edge cases and assume defaults handle QuerySets: filter, exclude & Q Objects",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use qs.exists() instead of bool(qs) when checking presence."
          }
        ]
      },
      {
        "title": "8. Relationships & Avoiding N+1 Queries",
        "summary": "Use ForeignKey, ManyToManyField, select_related, and prefetch_related.",
        "lessons": [
          {
            "title": "Relationships & Avoiding N+1 Queries",
            "overview": "Use ForeignKey, ManyToManyField, select_related, and prefetch_related.",
            "why": "Relationships & Avoiding N+1 Queries is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: N+1 queries are the #1 silent Django performance bottleneck.",
            "steps": [
              "Start with the core goal: Use ForeignKey, ManyToManyField, select_related, and prefetch_related.",
              "Study the standard syntax pattern (`# Course.objects.select_related('category').all()`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Reduces 51 queries down to 1 single JOIN query.`).",
              "Avoid common pitfalls (Looping over 100 rows and accessing item.category.name without select_related), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Course.objects.select_related('category').all()",
            "examples": [
              {
                "title": "Relationships & Avoiding N+1 Queries — Simple Example",
                "lang": "Django",
                "code": "# Course.objects.select_related('category').all()\nprint('Fetches category in 1 SQL JOIN instead of N queries')",
                "output": "Reduces 51 queries down to 1 single JOIN query.",
                "lineByLine": [
                  "Line 1 (Comment): Course.objects.select_related('category').all()",
                  "Line 2 (`print('Fetches category in 1 SQL JOIN instead of N queries')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: N+1 queries are the #1 silent Django performance bottleneck."
                ]
              }
            ],
            "useCases": [
              "Applying Relationships & Avoiding N+1 Queries in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Looping over 100 rows and accessing item.category.name without select_related. Fix: Use select_related for ForeignKey/OneToOne and prefetch_related for M2M."
            ],
            "bestPractices": [
              "Use select_related for ForeignKey/OneToOne and prefetch_related for M2M."
            ],
            "recap": "Relationships & Avoiding N+1 Queries lets you use foreignkey, manytomanyfield, select_related, and prefetch_related in Django. Key rule to remember: Use select_related for ForeignKey/OneToOne and prefetch_related for M2M.",
            "practice": "Which method prefetches ForeignKey in 1 JOIN?",
            "solution": "select_related('field')"
          }
        ],
        "practicalTask": {
          "title": "Relationships & Avoiding N+1 Queries Practice",
          "goal": "Experiment with Relationships & Avoiding N+1 Queries in Django.",
          "steps": [
            "Read the lesson overview and trace how Relationships & Avoiding N+1 Queries behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Course.objects.select_related('category').all()\nprint('Fetches category in 1 SQL JOIN instead of N queries')",
          "expected": "Reduces 51 queries down to 1 single JOIN query."
        },
        "quiz": [
          {
            "q": "In Django (Relationships & Avoiding N+1 Queries), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use select_related for ForeignKey/OneToOne and prefetch_related for M2M.",
              "Looping over 100 rows and accessing item.category.name without select_related.",
              "Skip testing edge cases and assume defaults handle Relationships & Avoiding N+1 Queries",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use select_related for ForeignKey/OneToOne and prefetch_related for M2M."
          }
        ]
      },
      {
        "title": "9. Django Admin Customization",
        "summary": "Turn models into powerful staff dashboards in 5 lines.",
        "lessons": [
          {
            "title": "Django Admin Customization",
            "overview": "Turn models into powerful staff dashboards in 5 lines.",
            "why": "Django Admin Customization is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Saves weeks of building internal CRUD panels.",
            "steps": [
              "Start with the core goal: Turn models into powerful staff dashboards in 5 lines.",
              "Study the standard syntax pattern (`# @admin.register(Course)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Adds searchable table columns inside /admin.`).",
              "Avoid common pitfalls (Exposing /admin at default URL without strong staff passwords), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# @admin.register(Course)",
            "examples": [
              {
                "title": "Django Admin Customization — Simple Example",
                "lang": "Django",
                "code": "# @admin.register(Course)\n# class CourseAdmin(admin.ModelAdmin):\n#     list_display = ('title', 'difficulty')\n#     search_fields = ('title',)",
                "output": "Adds searchable table columns inside /admin.",
                "lineByLine": [
                  "Line 1 (Comment): @admin.register(Course)",
                  "Line 2 (Comment): class CourseAdmin(admin.ModelAdmin):",
                  "Line 3 (Comment): list_display = ('title', 'difficulty')",
                  "Line 4 (Comment): search_fields = ('title',)",
                  "Key takeaway: Saves weeks of building internal CRUD panels."
                ]
              }
            ],
            "useCases": [
              "Applying Django Admin Customization in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Exposing /admin at default URL without strong staff passwords. Fix: Configure list_filter and readonly_fields on Admin classes."
            ],
            "bestPractices": [
              "Configure list_filter and readonly_fields on Admin classes."
            ],
            "recap": "Django Admin Customization lets you turn models into powerful staff dashboards in 5 lines in Django. Key rule to remember: Configure list_filter and readonly_fields on Admin classes.",
            "practice": "Add search box to ModelAdmin.",
            "solution": "search_fields = ['title']"
          }
        ],
        "practicalTask": {
          "title": "Django Admin Customization Practice",
          "goal": "Experiment with Django Admin Customization in Django.",
          "steps": [
            "Read the lesson overview and trace how Django Admin Customization behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# @admin.register(Course)\n# class CourseAdmin(admin.ModelAdmin):\n#     list_display = ('title', 'difficulty')\n#     search_fields = ('title',)",
          "expected": "Adds searchable table columns inside /admin."
        },
        "quiz": [
          {
            "q": "In Django (Django Admin Customization), which practice should you follow to avoid common mistakes?",
            "options": [
              "Configure list_filter and readonly_fields on Admin classes.",
              "Exposing /admin at default URL without strong staff passwords.",
              "Skip testing edge cases and assume defaults handle Django Admin Customization",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Configure list_filter and readonly_fields on Admin classes."
          }
        ]
      },
      {
        "title": "10. Forms & ModelForms",
        "summary": "Validate user input cleanly with CSRF protection built in.",
        "lessons": [
          {
            "title": "Forms & ModelForms",
            "overview": "Validate user input cleanly with CSRF protection built in.",
            "why": "Forms & ModelForms is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Always include {% csrf_token %} inside POST forms.",
            "steps": [
              "Start with the core goal: Validate user input cleanly with CSRF protection built in.",
              "Study the standard syntax pattern (`# class CourseForm(forms.ModelForm):`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Generates HTML inputs + server validation automatically.`).",
              "Avoid common pitfalls (Setting fields = '__all__' blindly (exposes internal fields!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# class CourseForm(forms.ModelForm):",
            "examples": [
              {
                "title": "Forms & ModelForms — Simple Example",
                "lang": "Django",
                "code": "# class CourseForm(forms.ModelForm):\n#     class Meta:\n#         model = Course\n#         fields = ['title', 'difficulty']",
                "output": "Generates HTML inputs + server validation automatically.",
                "lineByLine": [
                  "Line 1 (Comment): class CourseForm(forms.ModelForm):",
                  "Line 2 (Comment): class Meta:",
                  "Line 3 (Comment): model = Course",
                  "Line 4 (Comment): fields = ['title', 'difficulty']",
                  "Key takeaway: Always include {% csrf_token %} inside POST forms."
                ]
              }
            ],
            "useCases": [
              "Applying Forms & ModelForms in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Setting fields = '__all__' blindly (exposes internal fields!). Fix: Always list explicit fields = [...] on ModelForm."
            ],
            "bestPractices": [
              "Always list explicit fields = [...] on ModelForm."
            ],
            "recap": "Forms & ModelForms lets you validate user input cleanly with csrf protection built in in Django. Key rule to remember: Always list explicit fields = [...] on ModelForm.",
            "practice": "Required template tag in every Django POST form?",
            "solution": "{% csrf_token %}"
          }
        ],
        "practicalTask": {
          "title": "Forms & ModelForms Practice",
          "goal": "Experiment with Forms & ModelForms in Django.",
          "steps": [
            "Read the lesson overview and trace how Forms & ModelForms behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# class CourseForm(forms.ModelForm):\n#     class Meta:\n#         model = Course\n#         fields = ['title', 'difficulty']",
          "expected": "Generates HTML inputs + server validation automatically."
        },
        "quiz": [
          {
            "q": "In Django (Forms & ModelForms), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always list explicit fields = [...] on ModelForm.",
              "Setting fields = '__all__' blindly (exposes internal fields!).",
              "Skip testing edge cases and assume defaults handle Forms & ModelForms",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always list explicit fields = [...] on ModelForm."
          }
        ]
      },
      {
        "title": "11. Authentication, Users & Permissions",
        "summary": "Use built-in login, logout, @login_required, and permission checks.",
        "lessons": [
          {
            "title": "Authentication, Users & Permissions",
            "overview": "Use built-in login, logout, @login_required, and permission checks.",
            "why": "Authentication, Users & Permissions is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Django hashes passwords with PBKDF2/Argon2 out of the box.",
            "steps": [
              "Start with the core goal: Use built-in login, logout, @login_required, and permission checks.",
              "Study the standard syntax pattern (`from django.contrib.auth.decorators import login_required`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Redirects guests to LOGIN_URL automatically.`).",
              "Avoid common pitfalls (Checking request.user.is_authenticated without enforcing object ownership), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from django.contrib.auth.decorators import login_required",
            "examples": [
              {
                "title": "Authentication, Users & Permissions — Simple Example",
                "lang": "Django",
                "code": "from django.contrib.auth.decorators import login_required\n# @login_required\n# def dashboard(request): ...",
                "output": "Redirects guests to LOGIN_URL automatically.",
                "lineByLine": [
                  "Line 1 (`from django.contrib.auth.decorators import login_required`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (Comment): @login_required",
                  "Line 3 (Comment): def dashboard(request): ...",
                  "Key takeaway: Django hashes passwords with PBKDF2/Argon2 out of the box."
                ]
              }
            ],
            "useCases": [
              "Applying Authentication, Users & Permissions in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Checking request.user.is_authenticated without enforcing object ownership. Fix: Filter user objects by request.user: Note.objects.filter(owner=request.user)."
            ],
            "bestPractices": [
              "Filter user objects by request.user: Note.objects.filter(owner=request.user)."
            ],
            "recap": "Authentication, Users & Permissions lets you use built-in login, logout, @login_required, and permission checks in Django. Key rule to remember: Filter user objects by request.user: Note.objects.filter(owner=request.user).",
            "practice": "Protect a view so only logged-in users enter.",
            "solution": "@login_required"
          }
        ],
        "practicalTask": {
          "title": "Authentication, Users & Permissions Practice",
          "goal": "Experiment with Authentication, Users & Permissions in Django.",
          "steps": [
            "Read the lesson overview and trace how Authentication, Users & Permissions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from django.contrib.auth.decorators import login_required\n# @login_required\n# def dashboard(request): ...",
          "expected": "Redirects guests to LOGIN_URL automatically."
        },
        "quiz": [
          {
            "q": "In Django (Authentication, Users & Permissions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Filter user objects by request.user: Note.objects.filter(owner=request.user).",
              "Checking request.user.is_authenticated without enforcing object ownership.",
              "Skip testing edge cases and assume defaults handle Authentication, Users & Permissions",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Filter user objects by request.user: Note.objects.filter(owner=request.user)."
          }
        ]
      },
      {
        "title": "12. Django REST Framework (DRF) Basics",
        "summary": "Expose clean JSON APIs with ModelSerializer and APIView.",
        "lessons": [
          {
            "title": "Django REST Framework (DRF) Basics",
            "overview": "Expose clean JSON APIs with ModelSerializer and APIView.",
            "why": "Django REST Framework (DRF) Basics is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Power React/Mobile frontends directly from your Django models.",
            "steps": [
              "Start with the core goal: Expose clean JSON APIs with ModelSerializer and APIView.",
              "Study the standard syntax pattern (`# class CourseSerializer(serializers.ModelSerializer):`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Serializes Django models cleanly to validated JSON.`).",
              "Avoid common pitfalls (Returning raw QuerySets without explicit serializer field lists), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# class CourseSerializer(serializers.ModelSerializer):",
            "examples": [
              {
                "title": "Django REST Framework (DRF) Basics — Simple Example",
                "lang": "Django",
                "code": "# class CourseSerializer(serializers.ModelSerializer):\n#     class Meta: model = Course; fields = ['id', 'title']",
                "output": "Serializes Django models cleanly to validated JSON.",
                "lineByLine": [
                  "Line 1 (Comment): class CourseSerializer(serializers.ModelSerializer):",
                  "Line 2 (Comment): class Meta: model = Course; fields = ['id', 'title']",
                  "Key takeaway: Power React/Mobile frontends directly from your Django models."
                ]
              }
            ],
            "useCases": [
              "Applying Django REST Framework (DRF) Basics in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Returning raw QuerySets without explicit serializer field lists. Fix: Add DRF pagination so list endpoints never return 100k rows at once."
            ],
            "bestPractices": [
              "Add DRF pagination so list endpoints never return 100k rows at once."
            ],
            "recap": "Django REST Framework (DRF) Basics lets you expose clean json apis with modelserializer and apiview in Django. Key rule to remember: Add DRF pagination so list endpoints never return 100k rows at once.",
            "practice": "Return DRF Response with 201.",
            "solution": "return Response(serializer.data, status=status.HTTP_201_CREATED)"
          }
        ],
        "practicalTask": {
          "title": "Django REST Framework (DRF) Basics Practice",
          "goal": "Experiment with Django REST Framework (DRF) Basics in Django.",
          "steps": [
            "Read the lesson overview and trace how Django REST Framework (DRF) Basics behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# class CourseSerializer(serializers.ModelSerializer):\n#     class Meta: model = Course; fields = ['id', 'title']",
          "expected": "Serializes Django models cleanly to validated JSON."
        },
        "quiz": [
          {
            "q": "In Django (Django REST Framework (DRF) Basics), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add DRF pagination so list endpoints never return 100k rows at once.",
              "Returning raw QuerySets without explicit serializer field lists.",
              "Skip testing edge cases and assume defaults handle Django REST Framework (DRF) Basics",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add DRF pagination so list endpoints never return 100k rows at once."
          }
        ]
      },
      {
        "title": "13. Signals, Management Commands & Tasks",
        "summary": "Add custom manage.py CLI commands cleanly.",
        "lessons": [
          {
            "title": "Signals, Management Commands & Tasks",
            "overview": "Add custom manage.py CLI commands cleanly.",
            "why": "Signals, Management Commands & Tasks is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Much cleaner than standalone scripts hacking sys.path.",
            "steps": [
              "Start with the core goal: Add custom manage.py CLI commands cleanly.",
              "Study the standard syntax pattern (`# python manage.py seed_courses`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Runs project-aware scripts with Django ORM loaded.`).",
              "Avoid common pitfalls (Hiding critical business logic inside implicit post_save signals), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# python manage.py seed_courses",
            "examples": [
              {
                "title": "Signals, Management Commands & Tasks — Simple Example",
                "lang": "Django",
                "code": "# python manage.py seed_courses\nprint('Custom management commands keep automation tidy')",
                "output": "Runs project-aware scripts with Django ORM loaded.",
                "lineByLine": [
                  "Line 1 (Comment): python manage.py seed_courses",
                  "Line 2 (`print('Custom management commands keep automation tidy')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Much cleaner than standalone scripts hacking sys.path."
                ]
              }
            ],
            "useCases": [
              "Applying Signals, Management Commands & Tasks in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Hiding critical business logic inside implicit post_save signals. Fix: Prefer explicit service functions over magic signals."
            ],
            "bestPractices": [
              "Prefer explicit service functions over magic signals."
            ],
            "recap": "Signals, Management Commands & Tasks lets you add custom manage.py cli commands cleanly in Django. Key rule to remember: Prefer explicit service functions over magic signals.",
            "practice": "Base class for custom Django CLI commands?",
            "solution": "BaseCommand"
          }
        ],
        "practicalTask": {
          "title": "Signals, Management Commands & Tasks Practice",
          "goal": "Experiment with Signals, Management Commands & Tasks in Django.",
          "steps": [
            "Read the lesson overview and trace how Signals, Management Commands & Tasks behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# python manage.py seed_courses\nprint('Custom management commands keep automation tidy')",
          "expected": "Runs project-aware scripts with Django ORM loaded."
        },
        "quiz": [
          {
            "q": "In Django (Signals, Management Commands & Tasks), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer explicit service functions over magic signals.",
              "Hiding critical business logic inside implicit post_save signals.",
              "Skip testing edge cases and assume defaults handle Signals, Management Commands & Tasks",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer explicit service functions over magic signals."
          }
        ]
      },
      {
        "title": "14. Automated Testing with TestCase",
        "summary": "Test views, models, and status codes with Django's test client.",
        "lessons": [
          {
            "title": "Automated Testing with TestCase",
            "overview": "Test views, models, and status codes with Django's test client.",
            "why": "Automated Testing with TestCase is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Django creates and destroys a clean test database automatically.",
            "steps": [
              "Start with the core goal: Test views, models, and status codes with Django's test client.",
              "Study the standard syntax pattern (`# res = self.client.get('/courses/')`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Verifies HTTP 200 and template context in an isolated test DB.`).",
              "Avoid common pitfalls (Testing against production or dev SQLite files manually), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# res = self.client.get('/courses/')",
            "examples": [
              {
                "title": "Automated Testing with TestCase — Simple Example",
                "lang": "Django",
                "code": "# res = self.client.get('/courses/')\n# self.assertEqual(res.status_code, 200)",
                "output": "Verifies HTTP 200 and template context in an isolated test DB.",
                "lineByLine": [
                  "Line 1 (Comment): res = self.client.get('/courses/')",
                  "Line 2 (Comment): self.assertEqual(res.status_code, 200)",
                  "Key takeaway: Django creates and destroys a clean test database automatically."
                ]
              }
            ],
            "useCases": [
              "Applying Automated Testing with TestCase in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Testing against production or dev SQLite files manually. Fix: Run python manage.py test before deploying."
            ],
            "bestPractices": [
              "Run python manage.py test before deploying."
            ],
            "recap": "Automated Testing with TestCase lets you test views, models, and status codes with django's test client in Django. Key rule to remember: Run python manage.py test before deploying.",
            "practice": "Check redirect status code in Django test.",
            "solution": "self.assertEqual(res.status_code, 302)"
          }
        ],
        "practicalTask": {
          "title": "Automated Testing with TestCase Practice",
          "goal": "Experiment with Automated Testing with TestCase in Django.",
          "steps": [
            "Read the lesson overview and trace how Automated Testing with TestCase behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# res = self.client.get('/courses/')\n# self.assertEqual(res.status_code, 200)",
          "expected": "Verifies HTTP 200 and template context in an isolated test DB."
        },
        "quiz": [
          {
            "q": "In Django (Automated Testing with TestCase), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run python manage.py test before deploying.",
              "Testing against production or dev SQLite files manually.",
              "Skip testing edge cases and assume defaults handle Automated Testing with TestCase",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run python manage.py test before deploying."
          }
        ]
      },
      {
        "title": "15. Production Settings & Deployment",
        "summary": "Configure ALLOWED_HOSTS, DEBUG=False, and env secrets.",
        "lessons": [
          {
            "title": "Production Settings & Deployment",
            "overview": "Configure ALLOWED_HOSTS, DEBUG=False, and env secrets.",
            "why": "Production Settings & Deployment is an essential building block in Django. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Never leave DEBUG=True in production—it leaks settings and tracebacks!",
            "steps": [
              "Start with the core goal: Configure ALLOWED_HOSTS, DEBUG=False, and env secrets.",
              "Study the standard syntax pattern (`import os`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`DEBUG: False`).",
              "Avoid common pitfalls (Committing SECRET_KEY in settings.py), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import os",
            "examples": [
              {
                "title": "Production Settings & Deployment — Simple Example",
                "lang": "Django",
                "code": "import os\nDEBUG = os.getenv('DJANGO_DEBUG', 'False') == 'True'\nprint('DEBUG:', DEBUG)",
                "output": "DEBUG: False",
                "lineByLine": [
                  "Line 1 (`import os`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`DEBUG = os.getenv('DJANGO_DEBUG', 'False') == 'True'`): Executes a core Django step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print('DEBUG:', DEBUG)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Never leave DEBUG=True in production—it leaks settings and tracebacks!"
                ]
              }
            ],
            "useCases": [
              "Applying Production Settings & Deployment in day-to-day Django development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Committing SECRET_KEY in settings.py. Fix: Run python manage.py check --deploy before shipping."
            ],
            "bestPractices": [
              "Run python manage.py check --deploy before shipping."
            ],
            "recap": "Production Settings & Deployment lets you configure allowed_hosts, debug=false, and env secrets in Django. Key rule to remember: Run python manage.py check --deploy before shipping.",
            "practice": "Which setting restricts valid domain host headers?",
            "solution": "ALLOWED_HOSTS"
          }
        ],
        "practicalTask": {
          "title": "Production Settings & Deployment Practice",
          "goal": "Experiment with Production Settings & Deployment in Django.",
          "steps": [
            "Read the lesson overview and trace how Production Settings & Deployment behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import os\nDEBUG = os.getenv('DJANGO_DEBUG', 'False') == 'True'\nprint('DEBUG:', DEBUG)",
          "expected": "DEBUG: False"
        },
        "quiz": [
          {
            "q": "In Django (Production Settings & Deployment), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run python manage.py check --deploy before shipping.",
              "Committing SECRET_KEY in settings.py.",
              "Skip testing edge cases and assume defaults handle Production Settings & Deployment",
              "Copy code blindly without checking Django output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run python manage.py check --deploy before shipping."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Course Directory with Django & Admin",
        "difficulty": "Intermediate",
        "description": "Build a searchable course catalog with Django ORM, templates, and Admin management.",
        "skills": [
          "Django MVT",
          "ORM",
          "Templates",
          "Admin"
        ],
        "requirements": [
          "Course & Category models with ForeignKey.",
          "Search filter via request.GET.get('q')."
        ],
        "setup": "pip install django && django-admin startproject techportal",
        "plan": [
          "Create courses app.",
          "Define models and run migrate.",
          "Render list and detail views."
        ],
        "starterCode": "qs = Course.objects.filter(title__icontains=q)",
        "explanation": "icontains performs case-insensitive parameterized filtering.",
        "expectedResult": "Complete server-rendered course directory.",
        "extensions": [
          "Add Django REST Framework endpoints."
        ]
      }
    ]
  },
  "flask": {
    "id": "flask",
    "title": "Flask",
    "category": "Backend Development",
    "difficulty": "Beginner",
    "intro": "Flask is a lightweight Python micro-framework giving you routing, Jinja2 templates, and request handling with full architectural freedom.",
    "prerequisites": [
      "Python basics (functions, decorators, dicts)"
    ],
    "outcomes": [
      "Define routes and dynamic URL parameters",
      "Return JSON APIs and Jinja2 HTML pages",
      "Structure modular apps with Blueprints"
    ],
    "modules": [
      {
        "title": "1. Flask Setup & First Route",
        "summary": "Create a clean Python web app in 5 lines.",
        "lessons": [
          {
            "title": "Flask Setup & First Route",
            "overview": "Create a clean Python web app in 5 lines.",
            "why": "Flask Setup & First Route is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Micro-framework simplicity lets you choose only tools you need.",
            "steps": [
              "Start with the core goal: Create a clean Python web app in 5 lines.",
              "Study the standard syntax pattern (`from flask import Flask`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`GET / -> Hello Flask!`).",
              "Avoid common pitfalls (Naming your script flask.py (shadows the installed package!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from flask import Flask",
            "examples": [
              {
                "title": "Flask Setup & First Route — Simple Example",
                "lang": "Flask",
                "code": "from flask import Flask\napp = Flask(__name__)\n@app.get('/')\ndef home(): return 'Hello Flask!'",
                "output": "GET / -> Hello Flask!",
                "lineByLine": [
                  "Line 1 (`from flask import Flask`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`app = Flask(__name__)`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`@app.get('/')`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`def home(): return 'Hello Flask!'`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Micro-framework simplicity lets you choose only tools you need."
                ]
              }
            ],
            "useCases": [
              "Applying Flask Setup & First Route in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Naming your script flask.py (shadows the installed package!). Fix: Never name files after libraries (avoid flask.py)."
            ],
            "bestPractices": [
              "Never name files after libraries (avoid flask.py)."
            ],
            "recap": "Flask Setup & First Route lets you create a clean python web app in 5 lines in Flask. Key rule to remember: Never name files after libraries (avoid flask.py).",
            "practice": "Define a GET /ping route returning 'pong'.",
            "solution": "@app.get('/ping')\ndef ping(): return 'pong'"
          }
        ],
        "practicalTask": {
          "title": "Flask Setup & First Route Practice",
          "goal": "Experiment with Flask Setup & First Route in Flask.",
          "steps": [
            "Read the lesson overview and trace how Flask Setup & First Route behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from flask import Flask\napp = Flask(__name__)\n@app.get('/')\ndef home(): return 'Hello Flask!'",
          "expected": "GET / -> Hello Flask!"
        },
        "quiz": [
          {
            "q": "In Flask (Flask Setup & First Route), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never name files after libraries (avoid flask.py).",
              "Naming your script flask.py (shadows the installed package!).",
              "Skip testing edge cases and assume defaults handle Flask Setup & First Route",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never name files after libraries (avoid flask.py)."
          }
        ]
      },
      {
        "title": "2. Routes, Dynamic URLs & JSON",
        "summary": "Handle typed URL parameters and JSON endpoints.",
        "lessons": [
          {
            "title": "App Setup, @app.route & jsonify",
            "overview": "Flask maps URL paths to Python functions using @app.route decorators.",
            "why": "Minimal overhead makes Flask ideal for microservices, ML model demos, and small APIs.",
            "steps": [
              "Create app = Flask(__name__).",
              "Decorate functions with @app.get('/path').",
              "Return JSON dicts or render_template('page.html')."
            ],
            "syntax": "from flask import Flask\napp = Flask(__name__)\n@app.get('/hello/<name>')\ndef hi(name): return {'hello': name}",
            "examples": [
              {
                "title": "Flask Tip Calculator Endpoint",
                "lang": "Python (Flask)",
                "code": "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.post('/api/total')\ndef calc_total():\n    data = request.get_json(silent=True) or {}\n    price = float(data.get('price', 0))\n    tax = float(data.get('tax', 0.1))\n    return {'total': round(price * (1 + tax), 2)}, 200",
                "output": "POST {\"price\": 100, \"tax\": 0.18} -> {\"total\": 118.0}",
                "lineByLine": [
                  "Line 1 (`from flask import Flask, request`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`app = Flask(__name__)`): Executes a core Python (Flask) step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`@app.post('/api/total')`): Executes a core Python (Flask) step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`def calc_total():`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`data = request.get_json(silent=True) or {}`): Executes a core Python (Flask) step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`price = float(data.get('price', 0))`): Executes a core Python (Flask) step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Returning a Python dict automatically serializes to JSON with application/json."
                ]
              }
            ],
            "useCases": [
              "Applying App Setup, @app.route & jsonify in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Running Flask's built-in dev server in production instead of gunicorn/waitress."
            ],
            "bestPractices": [
              "Use Blueprints to split routes across files cleanly."
            ],
            "recap": "Flask keeps routing simple while letting you choose your own database and libraries.",
            "practice": "Write a Flask GET route /square/<int:n> returning {'result': n*n}.",
            "solution": "@app.get('/square/<int:n>')\ndef sq(n): return {'result': n * n}"
          }
        ],
        "practicalTask": {
          "title": "Routes, Dynamic URLs & JSON Mini-Task",
          "goal": "Practice Routes, Dynamic URLs & JSON in Flask.",
          "steps": [
            "Read the lesson overview and trace how App Setup, @app.route & jsonify behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.post('/api/total')\ndef calc_total():\n    data = request.get_json(silent=True) or {}\n    price = float(data.get('price', 0))\n    tax = float(data.get('tax', 0.1))\n    return {'total': round(price * (1 + tax), 2)}, 200",
          "expected": "POST {\"price\": 100, \"tax\": 0.18} -> {\"total\": 118.0}"
        },
        "quiz": [
          {
            "q": "In Flask (Routes, Dynamic URLs & JSON), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Blueprints to split routes across files cleanly.",
              "Running Flask's built-in dev server in production instead of gunicorn/waitress.",
              "Skip testing edge cases and assume defaults handle Routes, Dynamic URLs & JSON",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Blueprints to split routes across files cleanly."
          }
        ]
      },
      {
        "title": "3. HTTP Methods (GET, POST, PUT, DELETE)",
        "summary": "Route REST actions cleanly with @app.get / @app.post.",
        "lessons": [
          {
            "title": "HTTP Methods (GET, POST, PUT, DELETE)",
            "overview": "Route REST actions cleanly with @app.get / @app.post.",
            "why": "HTTP Methods (GET, POST, PUT, DELETE) is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Clear HTTP methods separate read-only GET from state-changing POST/DELETE.",
            "steps": [
              "Start with the core goal: Route REST actions cleanly with @app.get / @app.post.",
              "Study the standard syntax pattern (`@app.post('/items')`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`POST /items returns 201 Created JSON.`).",
              "Avoid common pitfalls (Mutating database state inside a GET request), then try the Practice Exercise below before moving on."
            ],
            "syntax": "@app.post('/items')",
            "examples": [
              {
                "title": "HTTP Methods (GET, POST, PUT, DELETE) — Simple Example",
                "lang": "Flask",
                "code": "@app.post('/items')\ndef add_item():\n    return {'created': True}, 201",
                "output": "POST /items returns 201 Created JSON.",
                "lineByLine": [
                  "Line 1 (`@app.post('/items')`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`def add_item():`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return {'created': True}, 201`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: Clear HTTP methods separate read-only GET from state-changing POST/DELETE."
                ]
              }
            ],
            "useCases": [
              "Applying HTTP Methods (GET, POST, PUT, DELETE) in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Mutating database state inside a GET request. Fix: Return 201 on create and 204 on delete."
            ],
            "bestPractices": [
              "Return 201 on create and 204 on delete."
            ],
            "recap": "HTTP Methods (GET, POST, PUT, DELETE) lets you route rest actions cleanly with @app.get / @app.post in Flask. Key rule to remember: Return 201 on create and 204 on delete.",
            "practice": "Create a DELETE route /items/<int:id>.",
            "solution": "@app.delete('/items/<int:id>')"
          }
        ],
        "practicalTask": {
          "title": "HTTP Methods (GET, POST, PUT, DELETE) Practice",
          "goal": "Experiment with HTTP Methods (GET, POST, PUT, DELETE) in Flask.",
          "steps": [
            "Read the lesson overview and trace how HTTP Methods (GET, POST, PUT, DELETE) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "@app.post('/items')\ndef add_item():\n    return {'created': True}, 201",
          "expected": "POST /items returns 201 Created JSON."
        },
        "quiz": [
          {
            "q": "In Flask (HTTP Methods (GET, POST, PUT, DELETE)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Return 201 on create and 204 on delete.",
              "Mutating database state inside a GET request.",
              "Skip testing edge cases and assume defaults handle HTTP Methods (GET, POST, PUT, DELETE)",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Return 201 on create and 204 on delete."
          }
        ]
      },
      {
        "title": "4. Reading Request Data & Query Args",
        "summary": "Read request.args, request.form, and request.get_json().",
        "lessons": [
          {
            "title": "Reading Request Data & Query Args",
            "overview": "Read request.args, request.form, and request.get_json().",
            "why": "Reading Request Data & Query Args is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: type=int ignores invalid non-numeric values instead of crashing.",
            "steps": [
              "Start with the core goal: Read request.args, request.form, and request.get_json().",
              "Study the standard syntax pattern (`q = request.args.get('q', '').strip()`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Reads ?q=python&limit=5 safely as str and int.`).",
              "Avoid common pitfalls (Reading request.json['key'] without checking None or KeyError), then try the Practice Exercise below before moving on."
            ],
            "syntax": "q = request.args.get('q', '').strip()",
            "examples": [
              {
                "title": "Reading Request Data & Query Args — Simple Example",
                "lang": "Flask",
                "code": "q = request.args.get('q', '').strip()\nlimit = request.args.get('limit', default=10, type=int)",
                "output": "Reads ?q=python&limit=5 safely as str and int.",
                "lineByLine": [
                  "Line 1 (`q = request.args.get('q', '').strip()`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`limit = request.args.get('limit', default=10, type=int)`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: type=int ignores invalid non-numeric values instead of crashing."
                ]
              }
            ],
            "useCases": [
              "Applying Reading Request Data & Query Args in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Reading request.json['key'] without checking None or KeyError. Fix: Use request.get_json(silent=True) or {} safely."
            ],
            "bestPractices": [
              "Use request.get_json(silent=True) or {} safely."
            ],
            "recap": "Reading Request Data & Query Args lets you read request.args, request.form, and request.get_json() in Flask. Key rule to remember: Use request.get_json(silent=True) or {} safely.",
            "practice": "Read optional ?tag= query param.",
            "solution": "tag = request.args.get('tag')"
          }
        ],
        "practicalTask": {
          "title": "Reading Request Data & Query Args Practice",
          "goal": "Experiment with Reading Request Data & Query Args in Flask.",
          "steps": [
            "Read the lesson overview and trace how Reading Request Data & Query Args behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "q = request.args.get('q', '').strip()\nlimit = request.args.get('limit', default=10, type=int)",
          "expected": "Reads ?q=python&limit=5 safely as str and int."
        },
        "quiz": [
          {
            "q": "In Flask (Reading Request Data & Query Args), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use request.get_json(silent=True) or {} safely.",
              "Reading request.json['key'] without checking None or KeyError.",
              "Skip testing edge cases and assume defaults handle Reading Request Data & Query Args",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use request.get_json(silent=True) or {} safely."
          }
        ]
      },
      {
        "title": "5. Jinja2 Templates & Escaping",
        "summary": "Render dynamic HTML layouts safely with render_template().",
        "lessons": [
          {
            "title": "Jinja2 Templates & Escaping",
            "overview": "Render dynamic HTML layouts safely with render_template().",
            "why": "Jinja2 Templates & Escaping is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Template inheritance ({% extends 'base.html' %}) eliminates repeated navbars.",
            "steps": [
              "Start with the core goal: Render dynamic HTML layouts safely with render_template().",
              "Study the standard syntax pattern (`<!-- templates/hello.html -->`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Auto-escapes {{ name }} so <script> tags cannot execute.`).",
              "Avoid common pitfalls (Using |safe on user-submitted comments), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<!-- templates/hello.html -->",
            "examples": [
              {
                "title": "Jinja2 Templates & Escaping — Simple Example",
                "lang": "Flask",
                "code": "<!-- templates/hello.html -->\n<h1>Hello {{ name }}!</h1>",
                "output": "Auto-escapes {{ name }} so <script> tags cannot execute.",
                "lineByLine": [
                  "Line 1 (Comment): templates/hello.html",
                  "Line 2 (`<h1>Hello {{ name }}!</h1>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Template inheritance ({% extends 'base.html' %}) eliminates repeated navbars."
                ]
              }
            ],
            "useCases": [
              "Applying Jinja2 Templates & Escaping in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using |safe on user-submitted comments. Fix: Keep base.html navbar/footer shared across pages."
            ],
            "bestPractices": [
              "Keep base.html navbar/footer shared across pages."
            ],
            "recap": "Jinja2 Templates & Escaping lets you render dynamic html layouts safely with render_template() in Flask. Key rule to remember: Keep base.html navbar/footer shared across pages.",
            "practice": "Render index.html passing title='Techspace'.",
            "solution": "return render_template('index.html', title='Techspace')"
          }
        ],
        "practicalTask": {
          "title": "Jinja2 Templates & Escaping Practice",
          "goal": "Experiment with Jinja2 Templates & Escaping in Flask.",
          "steps": [
            "Read the lesson overview and trace how Jinja2 Templates & Escaping behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<!-- templates/hello.html -->\n<h1>Hello {{ name }}!</h1>",
          "expected": "Auto-escapes {{ name }} so <script> tags cannot execute."
        },
        "quiz": [
          {
            "q": "In Flask (Jinja2 Templates & Escaping), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep base.html navbar/footer shared across pages.",
              "Using |safe on user-submitted comments.",
              "Skip testing edge cases and assume defaults handle Jinja2 Templates & Escaping",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep base.html navbar/footer shared across pages."
          }
        ]
      },
      {
        "title": "6. Template Inheritance & Macros",
        "summary": "Share headers, footers, and reusable UI macros across Jinja2 pages.",
        "lessons": [
          {
            "title": "Template Inheritance & Macros",
            "overview": "Share headers, footers, and reusable UI macros across Jinja2 pages.",
            "why": "Template Inheritance & Macros is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Updates to the navbar apply across every route automatically.",
            "steps": [
              "Start with the core goal: Share headers, footers, and reusable UI macros across Jinja2 pages.",
              "Study the standard syntax pattern (`{% extends 'base.html' %}`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Injects body block into base.html shell.`).",
              "Avoid common pitfalls (Copy-pasting navbar HTML into 10 separate template files), then try the Practice Exercise below before moving on."
            ],
            "syntax": "{% extends 'base.html' %}",
            "examples": [
              {
                "title": "Template Inheritance & Macros — Simple Example",
                "lang": "Flask",
                "code": "{% extends 'base.html' %}\n{% block body %}<p>Courses</p>{% endblock %}",
                "output": "Injects body block into base.html shell.",
                "lineByLine": [
                  "Line 1 (`{% extends 'base.html' %}`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`{% block body %}<p>Courses</p>{% endblock %}`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Updates to the navbar apply across every route automatically."
                ]
              }
            ],
            "useCases": [
              "Applying Template Inheritance & Macros in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Copy-pasting navbar HTML into 10 separate template files. Fix: Put shared nav and footer in templates/base.html."
            ],
            "bestPractices": [
              "Put shared nav and footer in templates/base.html."
            ],
            "recap": "Template Inheritance & Macros lets you share headers, footers, and reusable ui macros across jinja2 pages in Flask. Key rule to remember: Put shared nav and footer in templates/base.html.",
            "practice": "Define a reusable Jinja macro badge(text).",
            "solution": "{% macro badge(text) %}<span>{{ text }}</span>{% endmacro %}"
          }
        ],
        "practicalTask": {
          "title": "Template Inheritance & Macros Practice",
          "goal": "Experiment with Template Inheritance & Macros in Flask.",
          "steps": [
            "Read the lesson overview and trace how Template Inheritance & Macros behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "{% extends 'base.html' %}\n{% block body %}<p>Courses</p>{% endblock %}",
          "expected": "Injects body block into base.html shell."
        },
        "quiz": [
          {
            "q": "In Flask (Template Inheritance & Macros), which practice should you follow to avoid common mistakes?",
            "options": [
              "Put shared nav and footer in templates/base.html.",
              "Copy-pasting navbar HTML into 10 separate template files.",
              "Skip testing edge cases and assume defaults handle Template Inheritance & Macros",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Put shared nav and footer in templates/base.html."
          }
        ]
      },
      {
        "title": "7. Static Files & url_for()",
        "summary": "Link CSS, JS, and routes dynamically using url_for().",
        "lessons": [
          {
            "title": "Static Files & url_for()",
            "overview": "Link CSS, JS, and routes dynamically using url_for().",
            "why": "Static Files & url_for() is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: url_for('route_fn') updates links automatically if URL paths change.",
            "steps": [
              "Start with the core goal: Link CSS, JS, and routes dynamically using url_for().",
              "Study the standard syntax pattern (`<link rel=\"stylesheet\" href=\"{{ url_for('static', filename='style.css') }}\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Generates /static/style.css accurately.`).",
              "Avoid common pitfalls (Hardcoding '/static/...' when app is mounted under a prefix), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<link rel=\"stylesheet\" href=\"{{ url_for('static', filename='style.css') }}\">",
            "examples": [
              {
                "title": "Static Files & url_for() — Simple Example",
                "lang": "Flask",
                "code": "<link rel=\"stylesheet\" href=\"{{ url_for('static', filename='style.css') }}\">",
                "output": "Generates /static/style.css accurately.",
                "lineByLine": [
                  "Line 1 (`<link rel=\"stylesheet\" href=\"{{ url_for('static', filename='style.css') }}\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: url_for('route_fn') updates links automatically if URL paths change."
                ]
              }
            ],
            "useCases": [
              "Applying Static Files & url_for() in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Hardcoding '/static/...' when app is mounted under a prefix. Fix: Always use url_for() for internal route and static links."
            ],
            "bestPractices": [
              "Always use url_for() for internal route and static links."
            ],
            "recap": "Static Files & url_for() lets you link css, js, and routes dynamically using url_for() in Flask. Key rule to remember: Always use url_for() for internal route and static links.",
            "practice": "Link to def about() using url_for.",
            "solution": "{{ url_for('about') }}"
          }
        ],
        "practicalTask": {
          "title": "Static Files & url_for() Practice",
          "goal": "Experiment with Static Files & url_for() in Flask.",
          "steps": [
            "Read the lesson overview and trace how Static Files & url_for() behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<link rel=\"stylesheet\" href=\"{{ url_for('static', filename='style.css') }}\">",
          "expected": "Generates /static/style.css accurately."
        },
        "quiz": [
          {
            "q": "In Flask (Static Files & url_for()), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always use url_for() for internal route and static links.",
              "Hardcoding '/static/...' when app is mounted under a prefix.",
              "Skip testing edge cases and assume defaults handle Static Files & url_for()",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always use url_for() for internal route and static links."
          }
        ]
      },
      {
        "title": "8. Modular Apps with Blueprints",
        "summary": "Split routes across files cleanly using Flask Blueprints.",
        "lessons": [
          {
            "title": "Modular Apps with Blueprints",
            "overview": "Split routes across files cleanly using Flask Blueprints.",
            "why": "Modular Apps with Blueprints is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Blueprints prevent app.py from growing into a 1,000-line monolith.",
            "steps": [
              "Start with the core goal: Split routes across files cleanly using Flask Blueprints.",
              "Study the standard syntax pattern (`from flask import Blueprint`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Serves /courses/ cleanly from its own module.`).",
              "Avoid common pitfalls (Forgetting app.register_blueprint(bp) in app factory), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from flask import Blueprint",
            "examples": [
              {
                "title": "Modular Apps with Blueprints — Simple Example",
                "lang": "Flask",
                "code": "from flask import Blueprint\nbp = Blueprint('courses', __name__, url_prefix='/courses')\n@bp.get('/')\ndef list_courses(): return {'items': []}",
                "output": "Serves /courses/ cleanly from its own module.",
                "lineByLine": [
                  "Line 1 (`from flask import Blueprint`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`bp = Blueprint('courses', __name__, url_prefix='/courses')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`@bp.get('/')`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`def list_courses(): return {'items': []}`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Blueprints prevent app.py from growing into a 1,000-line monolith."
                ]
              }
            ],
            "useCases": [
              "Applying Modular Apps with Blueprints in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting app.register_blueprint(bp) in app factory. Fix: Use the Application Factory pattern: def create_app():."
            ],
            "bestPractices": [
              "Use the Application Factory pattern: def create_app():."
            ],
            "recap": "Modular Apps with Blueprints lets you split routes across files cleanly using flask blueprints in Flask. Key rule to remember: Use the Application Factory pattern: def create_app():.",
            "practice": "Register a blueprint named api_bp.",
            "solution": "app.register_blueprint(api_bp)"
          }
        ],
        "practicalTask": {
          "title": "Modular Apps with Blueprints Practice",
          "goal": "Experiment with Modular Apps with Blueprints in Flask.",
          "steps": [
            "Read the lesson overview and trace how Modular Apps with Blueprints behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from flask import Blueprint\nbp = Blueprint('courses', __name__, url_prefix='/courses')\n@bp.get('/')\ndef list_courses(): return {'items': []}",
          "expected": "Serves /courses/ cleanly from its own module."
        },
        "quiz": [
          {
            "q": "In Flask (Modular Apps with Blueprints), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use the Application Factory pattern: def create_app():.",
              "Forgetting app.register_blueprint(bp) in app factory.",
              "Skip testing edge cases and assume defaults handle Modular Apps with Blueprints",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use the Application Factory pattern: def create_app():."
          }
        ]
      },
      {
        "title": "9. Error Handlers & Flash Messages",
        "summary": "Return clean JSON/HTML 404 and 500 error pages.",
        "lessons": [
          {
            "title": "Error Handlers & Flash Messages",
            "overview": "Return clean JSON/HTML 404 and 500 error pages.",
            "why": "Error Handlers & Flash Messages is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: API clients expect JSON errors even on 404/500.",
            "steps": [
              "Start with the core goal: Return clean JSON/HTML 404 and 500 error pages.",
              "Study the standard syntax pattern (`@app.errorhandler(404)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns clean JSON 404 instead of HTML tracebacks.`).",
              "Avoid common pitfalls (Returning HTML error pages on a JSON REST API), then try the Practice Exercise below before moving on."
            ],
            "syntax": "@app.errorhandler(404)",
            "examples": [
              {
                "title": "Error Handlers & Flash Messages — Simple Example",
                "lang": "Flask",
                "code": "@app.errorhandler(404)\ndef not_found(e):\n    return {'error': 'Resource not found'}, 404",
                "output": "Returns clean JSON 404 instead of HTML tracebacks.",
                "lineByLine": [
                  "Line 1 (`@app.errorhandler(404)`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`def not_found(e):`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return {'error': 'Resource not found'}, 404`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: API clients expect JSON errors even on 404/500."
                ]
              }
            ],
            "useCases": [
              "Applying Error Handlers & Flash Messages in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Returning HTML error pages on a JSON REST API. Fix: Set app.secret_key from os.environ when using flash() or sessions."
            ],
            "bestPractices": [
              "Set app.secret_key from os.environ when using flash() or sessions."
            ],
            "recap": "Error Handlers & Flash Messages lets you return clean json/html 404 and 500 error pages in Flask. Key rule to remember: Set app.secret_key from os.environ when using flash() or sessions.",
            "practice": "Register a 500 error handler.",
            "solution": "@app.errorhandler(500)\ndef server_err(e): return {'error': 'Internal error'}, 500"
          }
        ],
        "practicalTask": {
          "title": "Error Handlers & Flash Messages Practice",
          "goal": "Experiment with Error Handlers & Flash Messages in Flask.",
          "steps": [
            "Read the lesson overview and trace how Error Handlers & Flash Messages behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "@app.errorhandler(404)\ndef not_found(e):\n    return {'error': 'Resource not found'}, 404",
          "expected": "Returns clean JSON 404 instead of HTML tracebacks."
        },
        "quiz": [
          {
            "q": "In Flask (Error Handlers & Flash Messages), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set app.secret_key from os.environ when using flash() or sessions.",
              "Returning HTML error pages on a JSON REST API.",
              "Skip testing edge cases and assume defaults handle Error Handlers & Flash Messages",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set app.secret_key from os.environ when using flash() or sessions."
          }
        ]
      },
      {
        "title": "10. Sessions & Authentication Basics",
        "summary": "Store signed session state safely and hash passwords with Werkzeug.",
        "lessons": [
          {
            "title": "Sessions & Authentication Basics",
            "overview": "Store signed session state safely and hash passwords with Werkzeug.",
            "why": "Sessions & Authentication Basics is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Werkzeug ships built-in with Flask—no extra crypto dependency needed.",
            "steps": [
              "Start with the core goal: Store signed session state safely and hash passwords with Werkzeug.",
              "Study the standard syntax pattern (`from werkzeug.security import generate_password_hash, check_password_hash`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`True`).",
              "Avoid common pitfalls (Comparing plaintext passwords or keeping a hardcoded app.secret_key = '123'), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from werkzeug.security import generate_password_hash, check_password_hash",
            "examples": [
              {
                "title": "Sessions & Authentication Basics — Simple Example",
                "lang": "Flask",
                "code": "from werkzeug.security import generate_password_hash, check_password_hash\nh = generate_password_hash('secret123')\nprint(check_password_hash(h, 'secret123'))",
                "output": "True",
                "lineByLine": [
                  "Line 1 (`from werkzeug.security import generate_password_hash, check_password_hash`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`h = generate_password_hash('secret123')`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print(check_password_hash(h, 'secret123'))`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Werkzeug ships built-in with Flask—no extra crypto dependency needed."
                ]
              }
            ],
            "useCases": [
              "Applying Sessions & Authentication Basics in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Comparing plaintext passwords or keeping a hardcoded app.secret_key = '123'. Fix: Read SECRET_KEY from environment variables and set SESSION_COOKIE_HTTPONLY=True."
            ],
            "bestPractices": [
              "Read SECRET_KEY from environment variables and set SESSION_COOKIE_HTTPONLY=True."
            ],
            "recap": "Sessions & Authentication Basics lets you store signed session state safely and hash passwords with werkzeug in Flask. Key rule to remember: Read SECRET_KEY from environment variables and set SESSION_COOKIE_HTTPONLY=True.",
            "practice": "Verify a password hash.",
            "solution": "check_password_hash(stored_hash, candidate)"
          }
        ],
        "practicalTask": {
          "title": "Sessions & Authentication Basics Practice",
          "goal": "Experiment with Sessions & Authentication Basics in Flask.",
          "steps": [
            "Read the lesson overview and trace how Sessions & Authentication Basics behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from werkzeug.security import generate_password_hash, check_password_hash\nh = generate_password_hash('secret123')\nprint(check_password_hash(h, 'secret123'))",
          "expected": "True"
        },
        "quiz": [
          {
            "q": "In Flask (Sessions & Authentication Basics), which practice should you follow to avoid common mistakes?",
            "options": [
              "Read SECRET_KEY from environment variables and set SESSION_COOKIE_HTTPONLY=True.",
              "Comparing plaintext passwords or keeping a hardcoded app.secret_key = '123'.",
              "Skip testing edge cases and assume defaults handle Sessions & Authentication Basics",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Read SECRET_KEY from environment variables and set SESSION_COOKIE_HTTPONLY=True."
          }
        ]
      },
      {
        "title": "11. SQLite & SQLAlchemy with Flask",
        "summary": "Persist data safely using sqlite3 or Flask-SQLAlchemy.",
        "lessons": [
          {
            "title": "SQLite & SQLAlchemy with Flask",
            "overview": "Persist data safely using sqlite3 or Flask-SQLAlchemy.",
            "why": "SQLite & SQLAlchemy with Flask is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Parameterized ? queries keep SQL injection impossible.",
            "steps": [
              "Start with the core goal: Persist data safely using sqlite3 or Flask-SQLAlchemy.",
              "Study the standard syntax pattern (`import sqlite3`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`2`).",
              "Avoid common pitfalls (Sharing one global sqlite3 connection across threads without care), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import sqlite3",
            "examples": [
              {
                "title": "SQLite & SQLAlchemy with Flask — Simple Example",
                "lang": "Flask",
                "code": "import sqlite3\nwith sqlite3.connect(':memory:') as c:\n    print(c.execute('SELECT 1 + 1').fetchone()[0])",
                "output": "2",
                "lineByLine": [
                  "Line 1 (`import sqlite3`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`with sqlite3.connect(':memory:') as c:`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print(c.execute('SELECT 1 + 1').fetchone()[0])`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Parameterized ? queries keep SQL injection impossible."
                ]
              }
            ],
            "useCases": [
              "Applying SQLite & SQLAlchemy with Flask in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Sharing one global sqlite3 connection across threads without care. Fix: Open/close DB connections per request using Flask g and teardown_appcontext."
            ],
            "bestPractices": [
              "Open/close DB connections per request using Flask g and teardown_appcontext."
            ],
            "recap": "SQLite & SQLAlchemy with Flask lets you persist data safely using sqlite3 or flask-sqlalchemy in Flask. Key rule to remember: Open/close DB connections per request using Flask g and teardown_appcontext.",
            "practice": "Store per-request DB handle safely in Flask.",
            "solution": "flask.g.db"
          }
        ],
        "practicalTask": {
          "title": "SQLite & SQLAlchemy with Flask Practice",
          "goal": "Experiment with SQLite & SQLAlchemy with Flask in Flask.",
          "steps": [
            "Read the lesson overview and trace how SQLite & SQLAlchemy with Flask behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import sqlite3\nwith sqlite3.connect(':memory:') as c:\n    print(c.execute('SELECT 1 + 1').fetchone()[0])",
          "expected": "2"
        },
        "quiz": [
          {
            "q": "In Flask (SQLite & SQLAlchemy with Flask), which practice should you follow to avoid common mistakes?",
            "options": [
              "Open/close DB connections per request using Flask g and teardown_appcontext.",
              "Sharing one global sqlite3 connection across threads without care.",
              "Skip testing edge cases and assume defaults handle SQLite & SQLAlchemy with Flask",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Open/close DB connections per request using Flask g and teardown_appcontext."
          }
        ]
      },
      {
        "title": "12. Configuration & Application Factory",
        "summary": "Separate Dev, Test, and Prod config using create_app().",
        "lessons": [
          {
            "title": "Configuration & Application Factory",
            "overview": "Separate Dev, Test, and Prod config using create_app().",
            "why": "Configuration & Application Factory is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Makes automated testing fast and clean.",
            "steps": [
              "Start with the core goal: Separate Dev, Test, and Prod config using create_app().",
              "Study the standard syntax pattern (`def create_app(test_config=None):`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Creates isolated app instances for testing and production.`).",
              "Avoid common pitfalls (Creating global app = Flask(__name__) at import time with hardcoded prod DB), then try the Practice Exercise below before moving on."
            ],
            "syntax": "def create_app(test_config=None):",
            "examples": [
              {
                "title": "Configuration & Application Factory — Simple Example",
                "lang": "Flask",
                "code": "def create_app(test_config=None):\n    app = Flask(__name__)\n    if test_config: app.config.update(test_config)\n    return app",
                "output": "Creates isolated app instances for testing and production.",
                "lineByLine": [
                  "Line 1 (`def create_app(test_config=None):`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`app = Flask(__name__)`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`if test_config: app.config.update(test_config)`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`return app`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: Makes automated testing fast and clean."
                ]
              }
            ],
            "useCases": [
              "Applying Configuration & Application Factory in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Creating global app = Flask(__name__) at import time with hardcoded prod DB. Fix: Load config via app.config.from_prefixed_env() (FLASK_*)."
            ],
            "bestPractices": [
              "Load config via app.config.from_prefixed_env() (FLASK_*)."
            ],
            "recap": "Configuration & Application Factory lets you separate dev, test, and prod config using create_app() in Flask. Key rule to remember: Load config via app.config.from_prefixed_env() (FLASK_*).",
            "practice": "Pass TESTING=True in test_config.",
            "solution": "app = create_app({'TESTING': True})"
          }
        ],
        "practicalTask": {
          "title": "Configuration & Application Factory Practice",
          "goal": "Experiment with Configuration & Application Factory in Flask.",
          "steps": [
            "Read the lesson overview and trace how Configuration & Application Factory behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "def create_app(test_config=None):\n    app = Flask(__name__)\n    if test_config: app.config.update(test_config)\n    return app",
          "expected": "Creates isolated app instances for testing and production."
        },
        "quiz": [
          {
            "q": "In Flask (Configuration & Application Factory), which practice should you follow to avoid common mistakes?",
            "options": [
              "Load config via app.config.from_prefixed_env() (FLASK_*).",
              "Creating global app = Flask(__name__) at import time with hardcoded prod DB.",
              "Skip testing edge cases and assume defaults handle Configuration & Application Factory",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Load config via app.config.from_prefixed_env() (FLASK_*)."
          }
        ]
      },
      {
        "title": "13. CORS & Frontend Integration",
        "summary": "Allow React/browser apps to call Flask APIs via Flask-CORS.",
        "lessons": [
          {
            "title": "CORS & Frontend Integration",
            "overview": "Allow React/browser apps to call Flask APIs via Flask-CORS.",
            "why": "CORS & Frontend Integration is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prevents unknown sites from making credentialed cross-origin calls.",
            "steps": [
              "Start with the core goal: Allow React/browser apps to call Flask APIs via Flask-CORS.",
              "Study the standard syntax pattern (`# from flask_cors import CORS`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Restrict CORS origins in production`).",
              "Avoid common pitfalls (Leaving CORS(app) wide open with credentials), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# from flask_cors import CORS",
            "examples": [
              {
                "title": "CORS & Frontend Integration — Simple Example",
                "lang": "Flask",
                "code": "# from flask_cors import CORS\n# CORS(app, origins=['http://localhost:8080'])\nprint('Restrict CORS origins in production')",
                "output": "Restrict CORS origins in production",
                "lineByLine": [
                  "Line 1 (Comment): from flask_cors import CORS",
                  "Line 2 (Comment): CORS(app, origins=['http://localhost:8080'])",
                  "Line 3 (`print('Restrict CORS origins in production')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Prevents unknown sites from making credentialed cross-origin calls."
                ]
              }
            ],
            "useCases": [
              "Applying CORS & Frontend Integration in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Leaving CORS(app) wide open with credentials. Fix: Specify exact allowed frontend origins."
            ],
            "bestPractices": [
              "Specify exact allowed frontend origins."
            ],
            "recap": "CORS & Frontend Integration lets you allow react/browser apps to call flask apis via flask-cors in Flask. Key rule to remember: Specify exact allowed frontend origins.",
            "practice": "Allow CORS only on /api/* routes.",
            "solution": "CORS(app, resources={r'/api/*': {'origins': 'http://localhost:8080'}})"
          }
        ],
        "practicalTask": {
          "title": "CORS & Frontend Integration Practice",
          "goal": "Experiment with CORS & Frontend Integration in Flask.",
          "steps": [
            "Read the lesson overview and trace how CORS & Frontend Integration behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# from flask_cors import CORS\n# CORS(app, origins=['http://localhost:8080'])\nprint('Restrict CORS origins in production')",
          "expected": "Restrict CORS origins in production"
        },
        "quiz": [
          {
            "q": "In Flask (CORS & Frontend Integration), which practice should you follow to avoid common mistakes?",
            "options": [
              "Specify exact allowed frontend origins.",
              "Leaving CORS(app) wide open with credentials.",
              "Skip testing edge cases and assume defaults handle CORS & Frontend Integration",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Specify exact allowed frontend origins."
          }
        ]
      },
      {
        "title": "14. Testing Flask with test_client()",
        "summary": "Test routes and JSON payloads without starting a live server.",
        "lessons": [
          {
            "title": "Testing Flask with test_client()",
            "overview": "Test routes and JSON payloads without starting a live server.",
            "why": "Testing Flask with test_client() is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Catches broken routes and validation logic in milliseconds.",
            "steps": [
              "Start with the core goal: Test routes and JSON payloads without starting a live server.",
              "Study the standard syntax pattern (`client = app.test_client()`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Fast in-memory HTTP assertions via pytest.`).",
              "Avoid common pitfalls (Testing only manually in the browser after every change), then try the Practice Exercise below before moving on."
            ],
            "syntax": "client = app.test_client()",
            "examples": [
              {
                "title": "Testing Flask with test_client() — Simple Example",
                "lang": "Flask",
                "code": "client = app.test_client()\n# res = client.get('/api/health')\n# assert res.status_code == 200",
                "output": "Fast in-memory HTTP assertions via pytest.",
                "lineByLine": [
                  "Line 1 (`client = app.test_client()`): Executes a core Flask step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): res = client.get('/api/health')",
                  "Line 3 (Comment): assert res.status_code == 200",
                  "Key takeaway: Catches broken routes and validation logic in milliseconds."
                ]
              }
            ],
            "useCases": [
              "Applying Testing Flask with test_client() in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Testing only manually in the browser after every change. Fix: Write pytest fixtures yielding app.test_client()."
            ],
            "bestPractices": [
              "Write pytest fixtures yielding app.test_client()."
            ],
            "recap": "Testing Flask with test_client() lets you test routes and json payloads without starting a live server in Flask. Key rule to remember: Write pytest fixtures yielding app.test_client().",
            "practice": "Send JSON POST in Flask test_client.",
            "solution": "client.post('/items', json={'name': 'Book'})"
          }
        ],
        "practicalTask": {
          "title": "Testing Flask with test_client() Practice",
          "goal": "Experiment with Testing Flask with test_client() in Flask.",
          "steps": [
            "Read the lesson overview and trace how Testing Flask with test_client() behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "client = app.test_client()\n# res = client.get('/api/health')\n# assert res.status_code == 200",
          "expected": "Fast in-memory HTTP assertions via pytest."
        },
        "quiz": [
          {
            "q": "In Flask (Testing Flask with test_client()), which practice should you follow to avoid common mistakes?",
            "options": [
              "Write pytest fixtures yielding app.test_client().",
              "Testing only manually in the browser after every change.",
              "Skip testing edge cases and assume defaults handle Testing Flask with test_client()",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Write pytest fixtures yielding app.test_client()."
          }
        ]
      },
      {
        "title": "15. Production Serving with Gunicorn / Waitress",
        "summary": "Deploy Flask safely behind WSGI servers, never app.run().",
        "lessons": [
          {
            "title": "Production Serving with Gunicorn / Waitress",
            "overview": "Deploy Flask safely behind WSGI servers, never app.run().",
            "why": "Production Serving with Gunicorn / Waitress is an essential building block in Flask. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Flask's dev server handles one request reliably only for local development.",
            "steps": [
              "Start with the core goal: Deploy Flask safely behind WSGI servers, never app.run().",
              "Study the standard syntax pattern (`# Linux: gunicorn -w 4 'app:create_app()'`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Ready for production WSGI`).",
              "Avoid common pitfalls (Deploying flask run or debug=True in production (allows arbitrary code execution!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Linux: gunicorn -w 4 'app:create_app()'",
            "examples": [
              {
                "title": "Production Serving with Gunicorn / Waitress — Simple Example",
                "lang": "Flask",
                "code": "# Linux: gunicorn -w 4 'app:create_app()'\n# Windows: waitress-serve --port=8000 --call app:create_app\nprint('Ready for production WSGI')",
                "output": "Ready for production WSGI",
                "lineByLine": [
                  "Line 1 (Comment): Linux: gunicorn -w 4 'app:create_app()'",
                  "Line 2 (Comment): Windows: waitress-serve --port=8000 --call app:create_app",
                  "Line 3 (`print('Ready for production WSGI')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Flask's dev server handles one request reliably only for local development."
                ]
              }
            ],
            "useCases": [
              "Applying Production Serving with Gunicorn / Waitress in day-to-day Flask development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Deploying flask run or debug=True in production (allows arbitrary code execution!). Fix: Always run Gunicorn/Waitress with debug=False."
            ],
            "bestPractices": [
              "Always run Gunicorn/Waitress with debug=False."
            ],
            "recap": "Production Serving with Gunicorn / Waitress lets you deploy flask safely behind wsgi servers, never app.run() in Flask. Key rule to remember: Always run Gunicorn/Waitress with debug=False.",
            "practice": "Command to run 4 Gunicorn workers?",
            "solution": "gunicorn -w 4 app:app"
          }
        ],
        "practicalTask": {
          "title": "Production Serving with Gunicorn / Waitress Practice",
          "goal": "Experiment with Production Serving with Gunicorn / Waitress in Flask.",
          "steps": [
            "Read the lesson overview and trace how Production Serving with Gunicorn / Waitress behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Linux: gunicorn -w 4 'app:create_app()'\n# Windows: waitress-serve --port=8000 --call app:create_app\nprint('Ready for production WSGI')",
          "expected": "Ready for production WSGI"
        },
        "quiz": [
          {
            "q": "In Flask (Production Serving with Gunicorn / Waitress), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always run Gunicorn/Waitress with debug=False.",
              "Deploying flask run or debug=True in production (allows arbitrary code execution!).",
              "Skip testing edge cases and assume defaults handle Production Serving with Gunicorn / Waitress",
              "Copy code blindly without checking Flask output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always run Gunicorn/Waitress with debug=False."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "URL Bookmark API with Flask & SQLite",
        "difficulty": "Beginner",
        "description": "Build a RESTful bookmark manager persisting links in SQLite.",
        "skills": [
          "Flask Routing",
          "JSON",
          "sqlite3"
        ],
        "requirements": [
          "GET & POST /bookmarks.",
          "Validate URL starts with http:// or https://."
        ],
        "setup": "pip install flask",
        "plan": [
          "Initialize SQLite table.",
          "Add POST validation.",
          "Return 201 JSON on creation."
        ],
        "starterCode": "if not url.startswith(('http://', 'https://')): return {'error': 'Invalid URL'}, 400",
        "explanation": "Checking URL schemes prevents javascript: injection links.",
        "expectedResult": "Clean microservice storing bookmarks.",
        "extensions": [
          "Add HTML frontend via Jinja2."
        ]
      }
    ]
  },
  "fastapi": {
    "id": "fastapi",
    "title": "FastAPI",
    "category": "Backend Development",
    "difficulty": "Intermediate",
    "intro": "FastAPI is a modern, high-performance Python API framework leveraging type hints for automatic data validation and interactive OpenAPI documentation.",
    "prerequisites": [
      "Python functions, dictionaries, and type hints"
    ],
    "outcomes": [
      "Define Pydantic request/response models",
      "Build async endpoints with automatic Swagger UI at /docs",
      "Inject shared dependencies cleanly with Depends()"
    ],
    "modules": [
      {
        "title": "1. FastAPI Intro & OpenAPI Docs",
        "summary": "Build high-speed typed Python APIs with automatic /docs.",
        "lessons": [
          {
            "title": "FastAPI Intro & OpenAPI Docs",
            "overview": "Build high-speed typed Python APIs with automatic /docs.",
            "why": "FastAPI Intro & OpenAPI Docs is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Interactive API docs update automatically whenever code changes.",
            "steps": [
              "Start with the core goal: Build high-speed typed Python APIs with automatic /docs.",
              "Study the standard syntax pattern (`from fastapi import FastAPI`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`GET / -> {'msg': 'Hello FastAPI'} + Swagger at /docs`).",
              "Avoid common pitfalls (Forgetting uvicorn to run ASGI apps), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from fastapi import FastAPI",
            "examples": [
              {
                "title": "FastAPI Intro & OpenAPI Docs — Simple Example",
                "lang": "FastAPI",
                "code": "from fastapi import FastAPI\napp = FastAPI()\n@app.get('/')\ndef root(): return {'msg': 'Hello FastAPI'}",
                "output": "GET / -> {'msg': 'Hello FastAPI'} + Swagger at /docs",
                "lineByLine": [
                  "Line 1 (`from fastapi import FastAPI`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`app = FastAPI()`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`@app.get('/')`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`def root(): return {'msg': 'Hello FastAPI'}`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Interactive API docs update automatically whenever code changes."
                ]
              }
            ],
            "useCases": [
              "Applying FastAPI Intro & OpenAPI Docs in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting uvicorn to run ASGI apps. Fix: Run uvicorn main:app --reload during development."
            ],
            "bestPractices": [
              "Run uvicorn main:app --reload during development."
            ],
            "recap": "FastAPI Intro & OpenAPI Docs lets you build high-speed typed python apis with automatic /docs in FastAPI. Key rule to remember: Run uvicorn main:app --reload during development.",
            "practice": "Where is ReDoc served by default?",
            "solution": "/redoc"
          }
        ],
        "practicalTask": {
          "title": "FastAPI Intro & OpenAPI Docs Practice",
          "goal": "Experiment with FastAPI Intro & OpenAPI Docs in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how FastAPI Intro & OpenAPI Docs behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from fastapi import FastAPI\napp = FastAPI()\n@app.get('/')\ndef root(): return {'msg': 'Hello FastAPI'}",
          "expected": "GET / -> {'msg': 'Hello FastAPI'} + Swagger at /docs"
        },
        "quiz": [
          {
            "q": "In FastAPI (FastAPI Intro & OpenAPI Docs), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run uvicorn main:app --reload during development.",
              "Forgetting uvicorn to run ASGI apps.",
              "Skip testing edge cases and assume defaults handle FastAPI Intro & OpenAPI Docs",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run uvicorn main:app --reload during development."
          }
        ]
      },
      {
        "title": "2. Path Parameters & Type Validation",
        "summary": "Validate URL segments automatically via Python type hints.",
        "lessons": [
          {
            "title": "Path Parameters & Type Validation",
            "overview": "Validate URL segments automatically via Python type hints.",
            "why": "Path Parameters & Type Validation is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prevents bad string IDs from reaching integer DB lookups.",
            "steps": [
              "Start with the core goal: Validate URL segments automatically via Python type hints.",
              "Study the standard syntax pattern (`@app.get('/courses/{course_id}')`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`GET /courses/abc returns HTTP 422 validation error automatically.`).",
              "Avoid common pitfalls (Using untyped path params and casting int() manually inside every route), then try the Practice Exercise below before moving on."
            ],
            "syntax": "@app.get('/courses/{course_id}')",
            "examples": [
              {
                "title": "Path Parameters & Type Validation — Simple Example",
                "lang": "FastAPI",
                "code": "@app.get('/courses/{course_id}')\ndef get_course(course_id: int):\n    return {'course_id': course_id}",
                "output": "GET /courses/abc returns HTTP 422 validation error automatically.",
                "lineByLine": [
                  "Line 1 (`@app.get('/courses/{course_id}')`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`def get_course(course_id: int):`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return {'course_id': course_id}`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: Prevents bad string IDs from reaching integer DB lookups."
                ]
              }
            ],
            "useCases": [
              "Applying Path Parameters & Type Validation in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using untyped path params and casting int() manually inside every route. Fix: Add Path(ge=1) for positive ID validation."
            ],
            "bestPractices": [
              "Add Path(ge=1) for positive ID validation."
            ],
            "recap": "Path Parameters & Type Validation lets you validate url segments automatically via python type hints in FastAPI. Key rule to remember: Add Path(ge=1) for positive ID validation.",
            "practice": "Type a path param slug as string.",
            "solution": "def by_slug(slug: str): ..."
          }
        ],
        "practicalTask": {
          "title": "Path Parameters & Type Validation Practice",
          "goal": "Experiment with Path Parameters & Type Validation in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how Path Parameters & Type Validation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "@app.get('/courses/{course_id}')\ndef get_course(course_id: int):\n    return {'course_id': course_id}",
          "expected": "GET /courses/abc returns HTTP 422 validation error automatically."
        },
        "quiz": [
          {
            "q": "In FastAPI (Path Parameters & Type Validation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add Path(ge=1) for positive ID validation.",
              "Using untyped path params and casting int() manually inside every route.",
              "Skip testing edge cases and assume defaults handle Path Parameters & Type Validation",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add Path(ge=1) for positive ID validation."
          }
        ]
      },
      {
        "title": "3. Query Parameters & Pagination",
        "summary": "Declare optional filters and defaults cleanly in function signatures.",
        "lessons": [
          {
            "title": "Query Parameters & Pagination",
            "overview": "Declare optional filters and defaults cleanly in function signatures.",
            "why": "Query Parameters & Pagination is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Optional defaults make query params effortless.",
            "steps": [
              "Start with the core goal: Declare optional filters and defaults cleanly in function signatures.",
              "Study the standard syntax pattern (`@app.get('/items')`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`GET /items?limit=5 -> {'q': None, 'limit': 5}`).",
              "Avoid common pitfalls (Accepting unbounded limit=1000000), then try the Practice Exercise below before moving on."
            ],
            "syntax": "@app.get('/items')",
            "examples": [
              {
                "title": "Query Parameters & Pagination — Simple Example",
                "lang": "FastAPI",
                "code": "@app.get('/items')\ndef list_items(q: str | None = None, limit: int = 10):\n    return {'q': q, 'limit': limit}",
                "output": "GET /items?limit=5 -> {'q': None, 'limit': 5}",
                "lineByLine": [
                  "Line 1 (`@app.get('/items')`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`def list_items(q: str | None = None, limit: int = 10):`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return {'q': q, 'limit': limit}`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: Optional defaults make query params effortless."
                ]
              }
            ],
            "useCases": [
              "Applying Query Parameters & Pagination in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Accepting unbounded limit=1000000. Fix: Clamp pagination with Query(default=10, ge=1, le=100)."
            ],
            "bestPractices": [
              "Clamp pagination with Query(default=10, ge=1, le=100)."
            ],
            "recap": "Query Parameters & Pagination lets you declare optional filters and defaults cleanly in function signatures in FastAPI. Key rule to remember: Clamp pagination with Query(default=10, ge=1, le=100).",
            "practice": "Make query parameter 'tag' required.",
            "solution": "def search(tag: str): ..."
          }
        ],
        "practicalTask": {
          "title": "Query Parameters & Pagination Practice",
          "goal": "Experiment with Query Parameters & Pagination in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how Query Parameters & Pagination behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "@app.get('/items')\ndef list_items(q: str | None = None, limit: int = 10):\n    return {'q': q, 'limit': limit}",
          "expected": "GET /items?limit=5 -> {'q': None, 'limit': 5}"
        },
        "quiz": [
          {
            "q": "In FastAPI (Query Parameters & Pagination), which practice should you follow to avoid common mistakes?",
            "options": [
              "Clamp pagination with Query(default=10, ge=1, le=100).",
              "Accepting unbounded limit=1000000.",
              "Skip testing edge cases and assume defaults handle Query Parameters & Pagination",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Clamp pagination with Query(default=10, ge=1, le=100)."
          }
        ]
      },
      {
        "title": "4. Pydantic Request Validation",
        "summary": "Validate nested JSON bodies with BaseModel and Field constraints.",
        "lessons": [
          {
            "title": "Endpoints, Pydantic Models & /docs",
            "overview": "FastAPI inspects Python type hints and Pydantic BaseModel classes to validate incoming JSON and generate /docs automatically.",
            "why": "Bad payloads fail fast with clear 422 error messages before hitting your business logic or database.",
            "steps": [
              "Define a Pydantic BaseModel for request bodies.",
              "Decorate async def handlers with @app.post().",
              "Visit /docs for interactive Swagger testing."
            ],
            "syntax": "class Item(BaseModel):\n    name: str\n    price: float\n\n@app.post('/items')\nasync def create(item: Item): return item",
            "examples": [
              {
                "title": "Validated Course Enrollment API",
                "lang": "Python (FastAPI)",
                "code": "from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI(title='Techspace API')\n\nclass EnrollIn(BaseModel):\n    student: str = Field(min_length=2)\n    course_id: str\n\n@app.post('/enroll', status_code=201)\nasync def enroll(payload: EnrollIn):\n    if payload.course_id == 'blocked':\n        raise HTTPException(status_code=403, detail='Course closed')\n    return {'enrolled': True, 'student': payload.student}",
                "output": "Interactive docs available at /docs; invalid student names return HTTP 422 automatically.",
                "lineByLine": [
                  "Field(min_length=2) enforces length rules automatically.",
                  "HTTPException returns clean JSON error payloads."
                ]
              }
            ],
            "useCases": [
              "Applying Endpoints, Pydantic Models & /docs in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Running synchronous blocking requests.get() inside an async def route, stalling the event loop. Fix: Use normal def for blocking I/O or async def with httpx.AsyncClient."
            ],
            "bestPractices": [
              "Use normal def for blocking I/O or async def with httpx.AsyncClient."
            ],
            "recap": "FastAPI combines Python type hints, Pydantic validation, and OpenAPI docs into one fast framework.",
            "practice": "Write a Pydantic model UserCreate requiring age >= 13 using Field(ge=13).",
            "solution": "class UserCreate(BaseModel):\n    name: str\n    age: int = Field(ge=13)"
          }
        ],
        "practicalTask": {
          "title": "Pydantic Request Validation Mini-Task",
          "goal": "Practice Pydantic Request Validation in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how Endpoints, Pydantic Models & /docs behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI(title='Techspace API')\n\nclass EnrollIn(BaseModel):\n    student: str = Field(min_length=2)\n    course_id: str\n\n@app.post('/enroll', status_code=201)\nasync def enroll(payload: EnrollIn):\n    if payload.course_id == 'blocked':\n        raise HTTPException(status_code=403, detail='Course closed')\n    return {'enrolled': True, 'student': payload.student}",
          "expected": "Interactive docs available at /docs; invalid student names return HTTP 422 automatically."
        },
        "quiz": [
          {
            "q": "In FastAPI (Pydantic Request Validation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use normal def for blocking I/O or async def with httpx.AsyncClient.",
              "Running synchronous blocking requests.get() inside an async def route, stalling the event loop.",
              "Skip testing edge cases and assume defaults handle Pydantic Request Validation",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use normal def for blocking I/O or async def with httpx.AsyncClient."
          }
        ]
      },
      {
        "title": "5. Response Models & Filtering Secrets",
        "summary": "Strip sensitive fields like password_hash using response_model.",
        "lessons": [
          {
            "title": "Response Models & Filtering Secrets",
            "overview": "Strip sensitive fields like password_hash using response_model.",
            "why": "Response Models & Filtering Secrets is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Guarantees leaked fields never exit your API.",
            "steps": [
              "Start with the core goal: Strip sensitive fields like password_hash using response_model.",
              "Study the standard syntax pattern (`from pydantic import BaseModel`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Drops password_hash even if the DB object has it.`).",
              "Avoid common pitfalls (Returning raw SQLAlchemy/dict objects with secret fields attached), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from pydantic import BaseModel",
            "examples": [
              {
                "title": "Response Models & Filtering Secrets — Simple Example",
                "lang": "FastAPI",
                "code": "from pydantic import BaseModel\nclass UserOut(BaseModel):\n    id: int\n    name: str",
                "output": "Drops password_hash even if the DB object has it.",
                "lineByLine": [
                  "Line 1 (`from pydantic import BaseModel`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`class UserOut(BaseModel):`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`id: int`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`name: str`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Guarantees leaked fields never exit your API."
                ]
              }
            ],
            "useCases": [
              "Applying Response Models & Filtering Secrets in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Returning raw SQLAlchemy/dict objects with secret fields attached. Fix: Define separate In and Out Pydantic schemas."
            ],
            "bestPractices": [
              "Define separate In and Out Pydantic schemas."
            ],
            "recap": "Response Models & Filtering Secrets lets you strip sensitive fields like password_hash using response_model in FastAPI. Key rule to remember: Define separate In and Out Pydantic schemas.",
            "practice": "Specify response_model on @app.get.",
            "solution": "@app.get('/me', response_model=UserOut)"
          }
        ],
        "practicalTask": {
          "title": "Response Models & Filtering Secrets Practice",
          "goal": "Experiment with Response Models & Filtering Secrets in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how Response Models & Filtering Secrets behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from pydantic import BaseModel\nclass UserOut(BaseModel):\n    id: int\n    name: str",
          "expected": "Drops password_hash even if the DB object has it."
        },
        "quiz": [
          {
            "q": "In FastAPI (Response Models & Filtering Secrets), which practice should you follow to avoid common mistakes?",
            "options": [
              "Define separate In and Out Pydantic schemas.",
              "Returning raw SQLAlchemy/dict objects with secret fields attached.",
              "Skip testing edge cases and assume defaults handle Response Models & Filtering Secrets",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Define separate In and Out Pydantic schemas."
          }
        ]
      },
      {
        "title": "6. HTTPException & Custom Error Handlers",
        "summary": "Return crisp 400/404/409 JSON error details cleanly.",
        "lessons": [
          {
            "title": "HTTPException & Custom Error Handlers",
            "overview": "Return crisp 400/404/409 JSON error details cleanly.",
            "why": "HTTPException & Custom Error Handlers is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Consistent JSON error contracts make frontend error banners easy.",
            "steps": [
              "Start with the core goal: Return crisp 400/404/409 JSON error details cleanly.",
              "Study the standard syntax pattern (`from fastapi import HTTPException`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"detail\": \"Course not found\"} (HTTP 404)`).",
              "Avoid common pitfalls (Returning HTTP 200 with {'error': '...'} inside), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from fastapi import HTTPException",
            "examples": [
              {
                "title": "HTTPException & Custom Error Handlers — Simple Example",
                "lang": "FastAPI",
                "code": "from fastapi import HTTPException\n# raise HTTPException(status_code=404, detail='Course not found')",
                "output": "{\"detail\": \"Course not found\"} (HTTP 404)",
                "lineByLine": [
                  "Line 1 (`from fastapi import HTTPException`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (Comment): raise HTTPException(status_code=404, detail='Course not found')",
                  "Key takeaway: Consistent JSON error contracts make frontend error banners easy."
                ]
              }
            ],
            "useCases": [
              "Applying HTTPException & Custom Error Handlers in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Returning HTTP 200 with {'error': '...'} inside. Fix: Use status constants from fastapi.status."
            ],
            "bestPractices": [
              "Use status constants from fastapi.status."
            ],
            "recap": "HTTPException & Custom Error Handlers lets you return crisp 400/404/409 json error details cleanly in FastAPI. Key rule to remember: Use status constants from fastapi.status.",
            "practice": "Raise 409 Conflict for duplicate email.",
            "solution": "raise HTTPException(status_code=409, detail='Email exists')"
          }
        ],
        "practicalTask": {
          "title": "HTTPException & Custom Error Handlers Practice",
          "goal": "Experiment with HTTPException & Custom Error Handlers in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how HTTPException & Custom Error Handlers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from fastapi import HTTPException\n# raise HTTPException(status_code=404, detail='Course not found')",
          "expected": "{\"detail\": \"Course not found\"} (HTTP 404)"
        },
        "quiz": [
          {
            "q": "In FastAPI (HTTPException & Custom Error Handlers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use status constants from fastapi.status.",
              "Returning HTTP 200 with {'error': '...'} inside.",
              "Skip testing edge cases and assume defaults handle HTTPException & Custom Error Handlers",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use status constants from fastapi.status."
          }
        ]
      },
      {
        "title": "7. Async vs Sync Routes & Event Loop",
        "summary": "Choose async def vs normal def safely to prevent blocking.",
        "lessons": [
          {
            "title": "Async vs Sync Routes & Event Loop",
            "overview": "Choose async def vs normal def safely to prevent blocking.",
            "why": "Async vs Sync Routes & Event Loop is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: FastAPI runs plain def routes in a threadpool automatically, while async def runs directly on the event loop!",
            "steps": [
              "Start with the core goal: Choose async def vs normal def safely to prevent blocking.",
              "Study the standard syntax pattern (`@app.get('/fast')`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Handles thousands of concurrent async I/O waits smoothly.`).",
              "Avoid common pitfalls (Calling blocking requests.get() or time.sleep() inside async def), then try the Practice Exercise below before moving on."
            ],
            "syntax": "@app.get('/fast')",
            "examples": [
              {
                "title": "Async vs Sync Routes & Event Loop — Simple Example",
                "lang": "FastAPI",
                "code": "@app.get('/fast')\nasync def fast(): return {'non_blocking': True}",
                "output": "Handles thousands of concurrent async I/O waits smoothly.",
                "lineByLine": [
                  "Line 1 (`@app.get('/fast')`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`async def fast(): return {'non_blocking': True}`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: FastAPI runs plain def routes in a threadpool automatically, while async def runs directly on the event loop!"
                ]
              }
            ],
            "useCases": [
              "Applying Async vs Sync Routes & Event Loop in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Calling blocking requests.get() or time.sleep() inside async def. Fix: Use httpx.AsyncClient inside async def, or plain def for sync DB drivers."
            ],
            "bestPractices": [
              "Use httpx.AsyncClient inside async def, or plain def for sync DB drivers."
            ],
            "recap": "Async vs Sync Routes & Event Loop lets you choose async def vs normal def safely to prevent blocking in FastAPI. Key rule to remember: Use httpx.AsyncClient inside async def, or plain def for sync DB drivers.",
            "practice": "Which HTTP client supports async/await cleanly?",
            "solution": "httpx.AsyncClient"
          }
        ],
        "practicalTask": {
          "title": "Async vs Sync Routes & Event Loop Practice",
          "goal": "Experiment with Async vs Sync Routes & Event Loop in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how Async vs Sync Routes & Event Loop behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "@app.get('/fast')\nasync def fast(): return {'non_blocking': True}",
          "expected": "Handles thousands of concurrent async I/O waits smoothly."
        },
        "quiz": [
          {
            "q": "In FastAPI (Async vs Sync Routes & Event Loop), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use httpx.AsyncClient inside async def, or plain def for sync DB drivers.",
              "Calling blocking requests.get() or time.sleep() inside async def.",
              "Skip testing edge cases and assume defaults handle Async vs Sync Routes & Event Loop",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use httpx.AsyncClient inside async def, or plain def for sync DB drivers."
          }
        ]
      },
      {
        "title": "8. Dependency Injection with Depends()",
        "summary": "Share DB sessions, auth checks, and pagination cleanly.",
        "lessons": [
          {
            "title": "Dependency Injection with Depends()",
            "overview": "Share DB sessions, auth checks, and pagination cleanly.",
            "why": "Dependency Injection with Depends() is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Eliminates repeated setup/auth boilerplate across 30 routes.",
            "steps": [
              "Start with the core goal: Share DB sessions, auth checks, and pagination cleanly.",
              "Study the standard syntax pattern (`from fastapi import Depends`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Injects {'skip': 0, 'limit': 20} into any route via Depends(pagination).`).",
              "Avoid common pitfalls (Opening DB sessions manually in every route without try/finally yield cleanup), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from fastapi import Depends",
            "examples": [
              {
                "title": "Dependency Injection with Depends() — Simple Example",
                "lang": "FastAPI",
                "code": "from fastapi import Depends\ndef pagination(skip: int = 0, limit: int = 20):\n    return {'skip': skip, 'limit': limit}",
                "output": "Injects {'skip': 0, 'limit': 20} into any route via Depends(pagination).",
                "lineByLine": [
                  "Line 1 (`from fastapi import Depends`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`def pagination(skip: int = 0, limit: int = 20):`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return {'skip': skip, 'limit': limit}`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: Eliminates repeated setup/auth boilerplate across 30 routes."
                ]
              }
            ],
            "useCases": [
              "Applying Dependency Injection with Depends() in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Opening DB sessions manually in every route without try/finally yield cleanup. Fix: Use yield dependencies for automatic DB session closing."
            ],
            "bestPractices": [
              "Use yield dependencies for automatic DB session closing."
            ],
            "recap": "Dependency Injection with Depends() lets you share db sessions, auth checks, and pagination cleanly in FastAPI. Key rule to remember: Use yield dependencies for automatic DB session closing.",
            "practice": "Inject get_db generator dependency.",
            "solution": "def route(db = Depends(get_db)): ..."
          }
        ],
        "practicalTask": {
          "title": "Dependency Injection with Depends() Practice",
          "goal": "Experiment with Dependency Injection with Depends() in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how Dependency Injection with Depends() behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from fastapi import Depends\ndef pagination(skip: int = 0, limit: int = 20):\n    return {'skip': skip, 'limit': limit}",
          "expected": "Injects {'skip': 0, 'limit': 20} into any route via Depends(pagination)."
        },
        "quiz": [
          {
            "q": "In FastAPI (Dependency Injection with Depends()), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use yield dependencies for automatic DB session closing.",
              "Opening DB sessions manually in every route without try/finally yield cleanup.",
              "Skip testing edge cases and assume defaults handle Dependency Injection with Depends()",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use yield dependencies for automatic DB session closing."
          }
        ]
      },
      {
        "title": "9. Routers & Modular Project Layout",
        "summary": "Split large FastAPI apps using APIRouter.",
        "lessons": [
          {
            "title": "Routers & Modular Project Layout",
            "overview": "Split large FastAPI apps using APIRouter.",
            "why": "Routers & Modular Project Layout is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Keeps main.py minimal and clean.",
            "steps": [
              "Start with the core goal: Split large FastAPI apps using APIRouter.",
              "Study the standard syntax pattern (`from fastapi import APIRouter`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Groups endpoints neatly under 'Courses' in Swagger /docs.`).",
              "Avoid common pitfalls (Putting 30 routes into one giant main.py), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from fastapi import APIRouter",
            "examples": [
              {
                "title": "Routers & Modular Project Layout — Simple Example",
                "lang": "FastAPI",
                "code": "from fastapi import APIRouter\nrouter = APIRouter(prefix='/courses', tags=['Courses'])\n@router.get('/')\ndef all_courses(): return []",
                "output": "Groups endpoints neatly under 'Courses' in Swagger /docs.",
                "lineByLine": [
                  "Line 1 (`from fastapi import APIRouter`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`router = APIRouter(prefix='/courses', tags=['Courses'])`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`@router.get('/')`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`def all_courses(): return []`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Keeps main.py minimal and clean."
                ]
              }
            ],
            "useCases": [
              "Applying Routers & Modular Project Layout in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Putting 30 routes into one giant main.py. Fix: Organize into routers/, schemas/, models/, and services/."
            ],
            "bestPractices": [
              "Organize into routers/, schemas/, models/, and services/."
            ],
            "recap": "Routers & Modular Project Layout lets you split large fastapi apps using apirouter in FastAPI. Key rule to remember: Organize into routers/, schemas/, models/, and services/.",
            "practice": "Attach router to FastAPI app.",
            "solution": "app.include_router(router, prefix='/api')"
          }
        ],
        "practicalTask": {
          "title": "Routers & Modular Project Layout Practice",
          "goal": "Experiment with Routers & Modular Project Layout in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how Routers & Modular Project Layout behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from fastapi import APIRouter\nrouter = APIRouter(prefix='/courses', tags=['Courses'])\n@router.get('/')\ndef all_courses(): return []",
          "expected": "Groups endpoints neatly under 'Courses' in Swagger /docs."
        },
        "quiz": [
          {
            "q": "In FastAPI (Routers & Modular Project Layout), which practice should you follow to avoid common mistakes?",
            "options": [
              "Organize into routers/, schemas/, models/, and services/.",
              "Putting 30 routes into one giant main.py.",
              "Skip testing edge cases and assume defaults handle Routers & Modular Project Layout",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Organize into routers/, schemas/, models/, and services/."
          }
        ]
      },
      {
        "title": "10. Authentication (OAuth2, JWT & Hashing)",
        "summary": "Protect routes with OAuth2PasswordBearer and hashed passwords.",
        "lessons": [
          {
            "title": "Authentication (OAuth2, JWT & Hashing)",
            "overview": "Protect routes with OAuth2PasswordBearer and hashed passwords.",
            "why": "Authentication (OAuth2, JWT & Hashing) is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Verifying tokens in Depends(get_current_user) secures all private routes uniformly.",
            "steps": [
              "Start with the core goal: Protect routes with OAuth2PasswordBearer and hashed passwords.",
              "Study the standard syntax pattern (`from fastapi.security import OAuth2PasswordBearer`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Adds an interactive 'Authorize' lock button right inside /docs!`).",
              "Avoid common pitfalls (Comparing plaintext passwords or committing JWT secrets), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from fastapi.security import OAuth2PasswordBearer",
            "examples": [
              {
                "title": "Authentication (OAuth2, JWT & Hashing) — Simple Example",
                "lang": "FastAPI",
                "code": "from fastapi.security import OAuth2PasswordBearer\noauth2 = OAuth2PasswordBearer(tokenUrl='/auth/token')",
                "output": "Adds an interactive 'Authorize' lock button right inside /docs!",
                "lineByLine": [
                  "Line 1 (`from fastapi.security import OAuth2PasswordBearer`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`oauth2 = OAuth2PasswordBearer(tokenUrl='/auth/token')`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Verifying tokens in Depends(get_current_user) secures all private routes uniformly."
                ]
              }
            ],
            "useCases": [
              "Applying Authentication (OAuth2, JWT & Hashing) in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Comparing plaintext passwords or committing JWT secrets. Fix: Hash passwords with passlib/argon2 or bcrypt and store secrets in .env."
            ],
            "bestPractices": [
              "Hash passwords with passlib/argon2 or bcrypt and store secrets in .env."
            ],
            "recap": "Authentication (OAuth2, JWT & Hashing) lets you protect routes with oauth2passwordbearer and hashed passwords in FastAPI. Key rule to remember: Hash passwords with passlib/argon2 or bcrypt and store secrets in .env.",
            "practice": "Which status code signals missing/invalid Bearer token?",
            "solution": "401 Unauthorized"
          }
        ],
        "practicalTask": {
          "title": "Authentication (OAuth2, JWT & Hashing) Practice",
          "goal": "Experiment with Authentication (OAuth2, JWT & Hashing) in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how Authentication (OAuth2, JWT & Hashing) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from fastapi.security import OAuth2PasswordBearer\noauth2 = OAuth2PasswordBearer(tokenUrl='/auth/token')",
          "expected": "Adds an interactive 'Authorize' lock button right inside /docs!"
        },
        "quiz": [
          {
            "q": "In FastAPI (Authentication (OAuth2, JWT & Hashing)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Hash passwords with passlib/argon2 or bcrypt and store secrets in .env.",
              "Comparing plaintext passwords or committing JWT secrets.",
              "Skip testing edge cases and assume defaults handle Authentication (OAuth2, JWT & Hashing)",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Hash passwords with passlib/argon2 or bcrypt and store secrets in .env."
          }
        ]
      },
      {
        "title": "11. SQLAlchemy 2.0 Integration",
        "summary": "Connect FastAPI cleanly to SQLite or PostgreSQL.",
        "lessons": [
          {
            "title": "SQLAlchemy 2.0 Integration",
            "overview": "Connect FastAPI cleanly to SQLite or PostgreSQL.",
            "why": "SQLAlchemy 2.0 Integration is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prevents leaked database connections on errors.",
            "steps": [
              "Start with the core goal: Connect FastAPI cleanly to SQLite or PostgreSQL.",
              "Study the standard syntax pattern (`def get_db():`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Provides a clean per-request database session closed automatically after response.`).",
              "Avoid common pitfalls (Sharing one Session object across concurrent requests), then try the Practice Exercise below before moving on."
            ],
            "syntax": "def get_db():",
            "examples": [
              {
                "title": "SQLAlchemy 2.0 Integration — Simple Example",
                "lang": "FastAPI",
                "code": "def get_db():\n    # with Session(engine) as s: yield s\n    pass",
                "output": "Provides a clean per-request database session closed automatically after response.",
                "lineByLine": [
                  "Line 1 (`def get_db():`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (Comment): with Session(engine) as s: yield s",
                  "Line 3 (`pass`): Executes a core FastAPI step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Prevents leaked database connections on errors."
                ]
              }
            ],
            "useCases": [
              "Applying SQLAlchemy 2.0 Integration in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Sharing one Session object across concurrent requests. Fix: Keep DB queries parameterized via SQLAlchemy select()."
            ],
            "bestPractices": [
              "Keep DB queries parameterized via SQLAlchemy select()."
            ],
            "recap": "SQLAlchemy 2.0 Integration lets you connect fastapi cleanly to sqlite or postgresql in FastAPI. Key rule to remember: Keep DB queries parameterized via SQLAlchemy select().",
            "practice": "Which ORM method yields a request-scoped session?",
            "solution": "yield inside Depends(get_db)"
          }
        ],
        "practicalTask": {
          "title": "SQLAlchemy 2.0 Integration Practice",
          "goal": "Experiment with SQLAlchemy 2.0 Integration in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how SQLAlchemy 2.0 Integration behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "def get_db():\n    # with Session(engine) as s: yield s\n    pass",
          "expected": "Provides a clean per-request database session closed automatically after response."
        },
        "quiz": [
          {
            "q": "In FastAPI (SQLAlchemy 2.0 Integration), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep DB queries parameterized via SQLAlchemy select().",
              "Sharing one Session object across concurrent requests.",
              "Skip testing edge cases and assume defaults handle SQLAlchemy 2.0 Integration",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep DB queries parameterized via SQLAlchemy select()."
          }
        ]
      },
      {
        "title": "12. Background Tasks & WebSockets",
        "summary": "Offload emails/logs after sending the HTTP response immediately.",
        "lessons": [
          {
            "title": "Background Tasks & WebSockets",
            "overview": "Offload emails/logs after sending the HTTP response immediately.",
            "why": "Background Tasks & WebSockets is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Great for lightweight non-critical work like welcome emails or audit logs.",
            "steps": [
              "Start with the core goal: Offload emails/logs after sending the HTTP response immediately.",
              "Study the standard syntax pattern (`from fastapi import BackgroundTasks`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns HTTP 200 to the user immediately while write_log finishes after.`).",
              "Avoid common pitfalls (Running heavy 10-minute ML training inside BackgroundTasks (use Celery/RQ for heavy jobs)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from fastapi import BackgroundTasks",
            "examples": [
              {
                "title": "Background Tasks & WebSockets — Simple Example",
                "lang": "FastAPI",
                "code": "from fastapi import BackgroundTasks\n# bg.add_task(write_log, 'enrolled')",
                "output": "Returns HTTP 200 to the user immediately while write_log finishes after.",
                "lineByLine": [
                  "Line 1 (`from fastapi import BackgroundTasks`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (Comment): bg.add_task(write_log, 'enrolled')",
                  "Key takeaway: Great for lightweight non-critical work like welcome emails or audit logs."
                ]
              }
            ],
            "useCases": [
              "Applying Background Tasks & WebSockets in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Running heavy 10-minute ML training inside BackgroundTasks (use Celery/RQ for heavy jobs)."
            ],
            "bestPractices": [
              "Pass small primitives, not expired DB sessions, to background tasks."
            ],
            "recap": "Background Tasks & WebSockets lets you offload emails/logs after sending the http response immediately in FastAPI. Key rule to remember: Pass small primitives, not expired DB sessions, to background tasks.",
            "practice": "Add task fn(arg) to BackgroundTasks.",
            "solution": "background_tasks.add_task(fn, arg)"
          }
        ],
        "practicalTask": {
          "title": "Background Tasks & WebSockets Practice",
          "goal": "Experiment with Background Tasks & WebSockets in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how Background Tasks & WebSockets behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from fastapi import BackgroundTasks\n# bg.add_task(write_log, 'enrolled')",
          "expected": "Returns HTTP 200 to the user immediately while write_log finishes after."
        },
        "quiz": [
          {
            "q": "In FastAPI (Background Tasks & WebSockets), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pass small primitives, not expired DB sessions, to background tasks.",
              "Running heavy 10-minute ML training inside BackgroundTasks (use Celery/RQ for heavy jobs).",
              "Skip testing edge cases and assume defaults handle Background Tasks & WebSockets",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pass small primitives, not expired DB sessions, to background tasks."
          }
        ]
      },
      {
        "title": "13. CORS, Middleware & Rate Limiting",
        "summary": "Configure CORSMiddleware safely for React/Vue frontends.",
        "lessons": [
          {
            "title": "CORS, Middleware & Rate Limiting",
            "overview": "Configure CORSMiddleware safely for React/Vue frontends.",
            "why": "CORS, Middleware & Rate Limiting is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Rejects unauthorized origins cleanly.",
            "steps": [
              "Start with the core goal: Configure CORSMiddleware safely for React/Vue frontends.",
              "Study the standard syntax pattern (`from fastapi.middleware.cors import CORSMiddleware`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Allows trusted browser frontends to call your FastAPI endpoints.`).",
              "Avoid common pitfalls (Using allow_origins=['*'] together with allow_credentials=True), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from fastapi.middleware.cors import CORSMiddleware",
            "examples": [
              {
                "title": "CORS, Middleware & Rate Limiting — Simple Example",
                "lang": "FastAPI",
                "code": "from fastapi.middleware.cors import CORSMiddleware\n# app.add_middleware(CORSMiddleware, allow_origins=['http://localhost:8080'])",
                "output": "Allows trusted browser frontends to call your FastAPI endpoints.",
                "lineByLine": [
                  "Line 1 (`from fastapi.middleware.cors import CORSMiddleware`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (Comment): app.add_middleware(CORSMiddleware, allow_origins=['http://localhost:8080'])",
                  "Key takeaway: Rejects unauthorized origins cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying CORS, Middleware & Rate Limiting in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using allow_origins=['*'] together with allow_credentials=True. Fix: Explicitly list allowed origins from environment settings."
            ],
            "bestPractices": [
              "Explicitly list allowed origins from environment settings."
            ],
            "recap": "CORS, Middleware & Rate Limiting lets you configure corsmiddleware safely for react/vue frontends in FastAPI. Key rule to remember: Explicitly list allowed origins from environment settings.",
            "practice": "Add GZip or timing middleware with @app.middleware('http').",
            "solution": "@app.middleware('http')"
          }
        ],
        "practicalTask": {
          "title": "CORS, Middleware & Rate Limiting Practice",
          "goal": "Experiment with CORS, Middleware & Rate Limiting in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how CORS, Middleware & Rate Limiting behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from fastapi.middleware.cors import CORSMiddleware\n# app.add_middleware(CORSMiddleware, allow_origins=['http://localhost:8080'])",
          "expected": "Allows trusted browser frontends to call your FastAPI endpoints."
        },
        "quiz": [
          {
            "q": "In FastAPI (CORS, Middleware & Rate Limiting), which practice should you follow to avoid common mistakes?",
            "options": [
              "Explicitly list allowed origins from environment settings.",
              "Using allow_origins=['*'] together with allow_credentials=True.",
              "Skip testing edge cases and assume defaults handle CORS, Middleware & Rate Limiting",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Explicitly list allowed origins from environment settings."
          }
        ]
      },
      {
        "title": "14. Testing with TestClient & pytest",
        "summary": "Test FastAPI endpoints synchronously at high speed with httpx/TestClient.",
        "lessons": [
          {
            "title": "Testing with TestClient & pytest",
            "overview": "Test FastAPI endpoints synchronously at high speed with httpx/TestClient.",
            "why": "Testing with TestClient & pytest is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: TestClient validates both request and response schemas automatically.",
            "steps": [
              "Start with the core goal: Test FastAPI endpoints synchronously at high speed with httpx/TestClient.",
              "Study the standard syntax pattern (`from fastapi.testclient import TestClient`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Tests validation, auth, and DB routes without network sockets.`).",
              "Avoid common pitfalls (Not overriding get_db with a clean test database during tests), then try the Practice Exercise below before moving on."
            ],
            "syntax": "from fastapi.testclient import TestClient",
            "examples": [
              {
                "title": "Testing with TestClient & pytest — Simple Example",
                "lang": "FastAPI",
                "code": "from fastapi.testclient import TestClient\n# client = TestClient(app)\n# assert client.get('/health').status_code == 200",
                "output": "Tests validation, auth, and DB routes without network sockets.",
                "lineByLine": [
                  "Line 1 (`from fastapi.testclient import TestClient`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (Comment): client = TestClient(app)",
                  "Line 3 (Comment): assert client.get('/health').status_code == 200",
                  "Key takeaway: TestClient validates both request and response schemas automatically."
                ]
              }
            ],
            "useCases": [
              "Applying Testing with TestClient & pytest in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Not overriding get_db with a clean test database during tests. Fix: Use app.dependency_overrides[get_db] in pytest fixtures."
            ],
            "bestPractices": [
              "Use app.dependency_overrides[get_db] in pytest fixtures."
            ],
            "recap": "Testing with TestClient & pytest lets you test fastapi endpoints synchronously at high speed with httpx/testclient in FastAPI. Key rule to remember: Use app.dependency_overrides[get_db] in pytest fixtures.",
            "practice": "Override a dependency in FastAPI tests.",
            "solution": "app.dependency_overrides[orig] = mock_fn"
          }
        ],
        "practicalTask": {
          "title": "Testing with TestClient & pytest Practice",
          "goal": "Experiment with Testing with TestClient & pytest in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how Testing with TestClient & pytest behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "from fastapi.testclient import TestClient\n# client = TestClient(app)\n# assert client.get('/health').status_code == 200",
          "expected": "Tests validation, auth, and DB routes without network sockets."
        },
        "quiz": [
          {
            "q": "In FastAPI (Testing with TestClient & pytest), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use app.dependency_overrides[get_db] in pytest fixtures.",
              "Not overriding get_db with a clean test database during tests.",
              "Skip testing edge cases and assume defaults handle Testing with TestClient & pytest",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use app.dependency_overrides[get_db] in pytest fixtures."
          }
        ]
      },
      {
        "title": "15. Containerizing & Deploying FastAPI",
        "summary": "Run multi-worker Uvicorn/Gunicorn containers cleanly.",
        "lessons": [
          {
            "title": "Containerizing & Deploying FastAPI",
            "overview": "Run multi-worker Uvicorn/Gunicorn containers cleanly.",
            "why": "Containerizing & Deploying FastAPI is an essential building block in FastAPI. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Binding 0.0.0.0 allows Docker port mapping outside the container.",
            "steps": [
              "Start with the core goal: Run multi-worker Uvicorn/Gunicorn containers cleanly.",
              "Study the standard syntax pattern (`# CMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`FastAPI ready for Docker/Render`).",
              "Avoid common pitfalls (Running uvicorn --reload inside production containers), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# CMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]",
            "examples": [
              {
                "title": "Containerizing & Deploying FastAPI — Simple Example",
                "lang": "FastAPI",
                "code": "# CMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]\nprint('FastAPI ready for Docker/Render')",
                "output": "FastAPI ready for Docker/Render",
                "lineByLine": [
                  "Line 1 (Comment): CMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]",
                  "Line 2 (`print('FastAPI ready for Docker/Render')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Binding 0.0.0.0 allows Docker port mapping outside the container."
                ]
              }
            ],
            "useCases": [
              "Applying Containerizing & Deploying FastAPI in day-to-day FastAPI development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Running uvicorn --reload inside production containers. Fix: Use uvicorn --workers 4 (or gunicorn -k uvicorn.workers.UvicornWorker)."
            ],
            "bestPractices": [
              "Use uvicorn --workers 4 (or gunicorn -k uvicorn.workers.UvicornWorker)."
            ],
            "recap": "Containerizing & Deploying FastAPI lets you run multi-worker uvicorn/gunicorn containers cleanly in FastAPI. Key rule to remember: Use uvicorn --workers 4 (or gunicorn -k uvicorn.workers.UvicornWorker).",
            "practice": "Why bind 0.0.0.0 instead of 127.0.0.1 in Docker?",
            "solution": "127.0.0.1 only accepts loopback traffic inside the container, blocking external mapped ports."
          }
        ],
        "practicalTask": {
          "title": "Containerizing & Deploying FastAPI Practice",
          "goal": "Experiment with Containerizing & Deploying FastAPI in FastAPI.",
          "steps": [
            "Read the lesson overview and trace how Containerizing & Deploying FastAPI behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# CMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]\nprint('FastAPI ready for Docker/Render')",
          "expected": "FastAPI ready for Docker/Render"
        },
        "quiz": [
          {
            "q": "In FastAPI (Containerizing & Deploying FastAPI), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use uvicorn --workers 4 (or gunicorn -k uvicorn.workers.UvicornWorker).",
              "Running uvicorn --reload inside production containers.",
              "Skip testing edge cases and assume defaults handle Containerizing & Deploying FastAPI",
              "Copy code blindly without checking FastAPI output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use uvicorn --workers 4 (or gunicorn -k uvicorn.workers.UvicornWorker)."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "AI Prompt History API with FastAPI",
        "difficulty": "Intermediate",
        "description": "Create a typed FastAPI service storing study prompts and quiz attempts in SQLite.",
        "skills": [
          "FastAPI",
          "Pydantic",
          "Async Routes",
          "OpenAPI"
        ],
        "requirements": [
          "POST /prompts and GET /prompts.",
          "Strict response_model schemas."
        ],
        "setup": "pip install fastapi uvicorn",
        "plan": [
          "Define Pydantic models.",
          "Implement routes.",
          "Run uvicorn main:app --reload."
        ],
        "starterCode": "uvicorn main:app --reload",
        "explanation": "response_model filters out internal fields before sending responses.",
        "expectedResult": "Documented, type-safe REST backend.",
        "extensions": [
          "Add API key header dependency via Security/Depends."
        ]
      }
    ]
  },
  "graphql": {
    "id": "graphql",
    "title": "GraphQL",
    "category": "Backend Development",
    "difficulty": "Intermediate",
    "intro": "GraphQL is a strongly typed API query language that lets clients request the exact fields they need in a single request.",
    "prerequisites": [
      "JSON and basic REST API concepts"
    ],
    "outcomes": [
      "Design GraphQL schemas (Types, Queries, Mutations)",
      "Write resolvers and avoid over-fetching/under-fetching",
      "Query GraphQL APIs cleanly from clients"
    ],
    "modules": [
      {
        "title": "1. Why GraphQL vs REST",
        "summary": "Fetch exact nested fields in one request with zero over-fetching.",
        "lessons": [
          {
            "title": "Why GraphQL vs REST",
            "overview": "Fetch exact nested fields in one request with zero over-fetching.",
            "why": "Why GraphQL vs REST is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Clients declare exact response shapes.",
            "steps": [
              "Start with the core goal: Fetch exact nested fields in one request with zero over-fetching.",
              "Study the standard syntax pattern (`query { course(id: \"1\") { title } }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{ \"data\": { \"course\": { \"title\": \"GraphQL\" } } }`).",
              "Avoid common pitfalls (Assuming GraphQL replaces every simple file/webhook endpoint), then try the Practice Exercise below before moving on."
            ],
            "syntax": "query { course(id: \"1\") { title } }",
            "examples": [
              {
                "title": "Why GraphQL vs REST — Simple Example",
                "lang": "GraphQL",
                "code": "query { course(id: \"1\") { title } }",
                "output": "{ \"data\": { \"course\": { \"title\": \"GraphQL\" } } }",
                "lineByLine": [
                  "Line 1 (`query { course(id: \"1\") { title } }`): Executes a core GraphQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Clients declare exact response shapes."
                ]
              }
            ],
            "useCases": [
              "Applying Why GraphQL vs REST in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Assuming GraphQL replaces every simple file/webhook endpoint. Fix: Use GraphQL when clients have varied UI data needs."
            ],
            "bestPractices": [
              "Use GraphQL when clients have varied UI data needs."
            ],
            "recap": "Why GraphQL vs REST lets you fetch exact nested fields in one request with zero over-fetching in GraphQL. Key rule to remember: Use GraphQL when clients have varied UI data needs.",
            "practice": "Main HTTP method used by GraphQL APIs?",
            "solution": "POST /graphql"
          }
        ],
        "practicalTask": {
          "title": "Why GraphQL vs REST Practice",
          "goal": "Experiment with Why GraphQL vs REST in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Why GraphQL vs REST behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "query { course(id: \"1\") { title } }",
          "expected": "{ \"data\": { \"course\": { \"title\": \"GraphQL\" } } }"
        },
        "quiz": [
          {
            "q": "In GraphQL (Why GraphQL vs REST), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use GraphQL when clients have varied UI data needs.",
              "Assuming GraphQL replaces every simple file/webhook endpoint.",
              "Skip testing edge cases and assume defaults handle Why GraphQL vs REST",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use GraphQL when clients have varied UI data needs."
          }
        ]
      },
      {
        "title": "2. Schemas, Types & Resolvers",
        "summary": "Define Schema SDL types, Query fields, and resolver functions.",
        "lessons": [
          {
            "title": "Schema SDL, Queries & Resolvers",
            "overview": "A GraphQL schema defines Types and Queries; resolvers are functions that return the data for each field.",
            "why": "Mobile and web clients avoid receiving huge unused REST payloads or making 5 chained round-trips.",
            "steps": [
              "Define type Course { id: ID! title: String! }.",
              "Declare type Query { courses: [Course!]! }.",
              "Implement resolver functions returning matching data."
            ],
            "syntax": "type Query { course(id: ID!): Course }",
            "examples": [
              {
                "title": "Schema & Client Query",
                "lang": "GraphQL",
                "code": "# Schema\ntype Course {\n  id: ID!\n  title: String!\n  difficulty: String!\n}\ntype Query {\n  courses: [Course!]!\n}\n\n# Client Query\nquery {\n  courses {\n    id\n    title\n  }\n}",
                "output": "{ \"data\": { \"courses\": [{ \"id\": \"1\", \"title\": \"GraphQL\" }] } }",
                "lineByLine": [
                  "'!' means non-nullable.",
                  "The client requested only id and title, so difficulty is omitted from the payload."
                ]
              }
            ],
            "useCases": [
              "Applying Schema SDL, Queries & Resolvers in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "N+1 database queries inside nested field resolvers without DataLoader batching. Fix: Use DataLoader to batch repeated database lookups in nested resolvers."
            ],
            "bestPractices": [
              "Use DataLoader to batch repeated database lookups in nested resolvers."
            ],
            "recap": "GraphQL schemas give clients exact, strongly-typed control over API responses.",
            "practice": "Write a GraphQL Mutation signature addCourse(title: String!): Course!.",
            "solution": "type Mutation {\n  addCourse(title: String!): Course!\n}"
          }
        ],
        "practicalTask": {
          "title": "Schemas, Types & Resolvers Mini-Task",
          "goal": "Practice Schemas, Types & Resolvers in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Schema SDL, Queries & Resolvers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Schema\ntype Course {\n  id: ID!\n  title: String!\n  difficulty: String!\n}\ntype Query {\n  courses: [Course!]!\n}\n\n# Client Query\nquery {\n  courses {\n    id\n    title\n  }\n}",
          "expected": "{ \"data\": { \"courses\": [{ \"id\": \"1\", \"title\": \"GraphQL\" }] } }"
        },
        "quiz": [
          {
            "q": "In GraphQL (Schemas, Types & Resolvers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use DataLoader to batch repeated database lookups in nested resolvers.",
              "N+1 database queries inside nested field resolvers without DataLoader batching.",
              "Skip testing edge cases and assume defaults handle Schemas, Types & Resolvers",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use DataLoader to batch repeated database lookups in nested resolvers."
          }
        ]
      },
      {
        "title": "3. Scalar Types & Non-Null (!)",
        "summary": "Understand Int, Float, String, Boolean, ID, and [Type!]! lists.",
        "lessons": [
          {
            "title": "Scalar Types & Non-Null (!)",
            "overview": "Understand Int, Float, String, Boolean, ID, and [Type!]! lists.",
            "why": "Scalar Types & Non-Null (!) is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prevents surprise nulls in frontend components.",
            "steps": [
              "Start with the core goal: Understand Int, Float, String, Boolean, ID, and [Type!]! lists.",
              "Study the standard syntax pattern (`type User { id: ID! name: String! tags: [String!]! }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Enforces non-null array and string items.`).",
              "Avoid common pitfalls (Returning null for a field marked String! (crashes entire parent object!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "type User { id: ID! name: String! tags: [String!]! }",
            "examples": [
              {
                "title": "Scalar Types & Non-Null (!) — Simple Example",
                "lang": "GraphQL",
                "code": "type User { id: ID! name: String! tags: [String!]! }",
                "output": "Enforces non-null array and string items.",
                "lineByLine": [
                  "Line 1 (`type User { id: ID! name: String! tags: [String!]! }`): Executes a core GraphQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Prevents surprise nulls in frontend components."
                ]
              }
            ],
            "useCases": [
              "Applying Scalar Types & Non-Null (!) in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Returning null for a field marked String! (crashes entire parent object!). Fix: Make list items non-null [Course!]! when empty lists are valid."
            ],
            "bestPractices": [
              "Make list items non-null [Course!]! when empty lists are valid."
            ],
            "recap": "Scalar Types & Non-Null (!) lets you understand int, float, string, boolean, id, and [type!]! lists in GraphQL. Key rule to remember: Make list items non-null [Course!]! when empty lists are valid.",
            "practice": "Write a nullable optional bio field.",
            "solution": "bio: String"
          }
        ],
        "practicalTask": {
          "title": "Scalar Types & Non-Null (!) Practice",
          "goal": "Experiment with Scalar Types & Non-Null (!) in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Scalar Types & Non-Null (!) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "type User { id: ID! name: String! tags: [String!]! }",
          "expected": "Enforces non-null array and string items."
        },
        "quiz": [
          {
            "q": "In GraphQL (Scalar Types & Non-Null (!)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Make list items non-null [Course!]! when empty lists are valid.",
              "Returning null for a field marked String! (crashes entire parent object!).",
              "Skip testing edge cases and assume defaults handle Scalar Types & Non-Null (!)",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Make list items non-null [Course!]! when empty lists are valid."
          }
        ]
      },
      {
        "title": "4. Arguments & Input Types",
        "summary": "Pass structured arguments into queries and mutations using input types.",
        "lessons": [
          {
            "title": "Arguments & Input Types",
            "overview": "Pass structured arguments into queries and mutations using input types.",
            "why": "Arguments & Input Types is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Input types separate write payloads cleanly from output object types.",
            "steps": [
              "Start with the core goal: Pass structured arguments into queries and mutations using input types.",
              "Study the standard syntax pattern (`input CourseFilter { level: String minHours: Int }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Keeps query signatures clean as filter count grows.`).",
              "Avoid common pitfalls (Trying to pass an output 'type' directly as a mutation argument), then try the Practice Exercise below before moving on."
            ],
            "syntax": "input CourseFilter { level: String minHours: Int }",
            "examples": [
              {
                "title": "Arguments & Input Types — Simple Example",
                "lang": "GraphQL",
                "code": "input CourseFilter { level: String minHours: Int }\ntype Query { courses(filter: CourseFilter): [Course!]! }",
                "output": "Keeps query signatures clean as filter count grows.",
                "lineByLine": [
                  "Line 1 (`input CourseFilter { level: String minHours: Int }`): Executes a core GraphQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`type Query { courses(filter: CourseFilter): [Course!]! }`): Executes a core GraphQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Input types separate write payloads cleanly from output object types."
                ]
              }
            ],
            "useCases": [
              "Applying Arguments & Input Types in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Trying to pass an output 'type' directly as a mutation argument. Fix: Use 'input' keyword for complex argument objects."
            ],
            "bestPractices": [
              "Use 'input' keyword for complex argument objects."
            ],
            "recap": "Arguments & Input Types lets you pass structured arguments into queries and mutations using input types in GraphQL. Key rule to remember: Use 'input' keyword for complex argument objects.",
            "practice": "Define an input type for creating a note.",
            "solution": "input NoteInput { title: String! body: String! }"
          }
        ],
        "practicalTask": {
          "title": "Arguments & Input Types Practice",
          "goal": "Experiment with Arguments & Input Types in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Arguments & Input Types behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "input CourseFilter { level: String minHours: Int }\ntype Query { courses(filter: CourseFilter): [Course!]! }",
          "expected": "Keeps query signatures clean as filter count grows."
        },
        "quiz": [
          {
            "q": "In GraphQL (Arguments & Input Types), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 'input' keyword for complex argument objects.",
              "Trying to pass an output 'type' directly as a mutation argument.",
              "Skip testing edge cases and assume defaults handle Arguments & Input Types",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 'input' keyword for complex argument objects."
          }
        ]
      },
      {
        "title": "5. Mutations & Structured Payloads",
        "summary": "Modify server data cleanly with Mutation fields.",
        "lessons": [
          {
            "title": "Mutations & Structured Payloads",
            "overview": "Modify server data cleanly with Mutation fields.",
            "why": "Mutations & Structured Payloads is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Clients get the new ID and fields in a single round-trip.",
            "steps": [
              "Start with the core goal: Modify server data cleanly with Mutation fields.",
              "Study the standard syntax pattern (`type Mutation { createNote(input: NoteInput!): Note! }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Creates a note and returns only the fields the client requests.`).",
              "Avoid common pitfalls (Performing writes inside a Query resolver), then try the Practice Exercise below before moving on."
            ],
            "syntax": "type Mutation { createNote(input: NoteInput!): Note! }",
            "examples": [
              {
                "title": "Mutations & Structured Payloads — Simple Example",
                "lang": "GraphQL",
                "code": "type Mutation { createNote(input: NoteInput!): Note! }",
                "output": "Creates a note and returns only the fields the client requests.",
                "lineByLine": [
                  "Line 1 (`type Mutation { createNote(input: NoteInput!): Note! }`): Executes a core GraphQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Clients get the new ID and fields in a single round-trip."
                ]
              }
            ],
            "useCases": [
              "Applying Mutations & Structured Payloads in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Performing writes inside a Query resolver. Fix: Return union payload types for business validation errors."
            ],
            "bestPractices": [
              "Return union payload types for business validation errors."
            ],
            "recap": "Mutations & Structured Payloads lets you modify server data cleanly with mutation fields in GraphQL. Key rule to remember: Return union payload types for business validation errors.",
            "practice": "Write a deleteNote(id: ID!) mutation signature.",
            "solution": "deleteNote(id: ID!): Boolean!"
          }
        ],
        "practicalTask": {
          "title": "Mutations & Structured Payloads Practice",
          "goal": "Experiment with Mutations & Structured Payloads in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Mutations & Structured Payloads behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "type Mutation { createNote(input: NoteInput!): Note! }",
          "expected": "Creates a note and returns only the fields the client requests."
        },
        "quiz": [
          {
            "q": "In GraphQL (Mutations & Structured Payloads), which practice should you follow to avoid common mistakes?",
            "options": [
              "Return union payload types for business validation errors.",
              "Performing writes inside a Query resolver.",
              "Skip testing edge cases and assume defaults handle Mutations & Structured Payloads",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Return union payload types for business validation errors."
          }
        ]
      },
      {
        "title": "6. Nested Field Resolvers & Context",
        "summary": "Resolve relationships like Course.author and share DB/auth via context.",
        "lessons": [
          {
            "title": "Nested Field Resolvers & Context",
            "overview": "Resolve relationships like Course.author and share DB/auth via context.",
            "why": "Nested Field Resolvers & Context is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Unused fields cost zero database work!",
            "steps": [
              "Start with the core goal: Resolve relationships like Course.author and share DB/auth via context.",
              "Study the standard syntax pattern (`const resolvers = { Course: { author: (parent, args, ctx) => ctx.db.findUser(parent.authorId) } };`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Resolves author only if the client actually queried { author { name } }.`).",
              "Avoid common pitfalls (Storing per-request user/DB on global variables instead of context), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const resolvers = { Course: { author: (parent, args, ctx) => ctx.db.findUser(parent.authorId) } };",
            "examples": [
              {
                "title": "Nested Field Resolvers & Context — Simple Example",
                "lang": "GraphQL",
                "code": "const resolvers = { Course: { author: (parent, args, ctx) => ctx.db.findUser(parent.authorId) } };",
                "output": "Resolves author only if the client actually queried { author { name } }.",
                "lineByLine": [
                  "Line 1 (`const resolvers = { Course: { author: (parent, args, ctx) => ctx.db.findUser(parent.authorId) } };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Unused fields cost zero database work!"
                ]
              }
            ],
            "useCases": [
              "Applying Nested Field Resolvers & Context in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Storing per-request user/DB on global variables instead of context."
            ],
            "bestPractices": [
              "Inject current user & loaders into GraphQL context per request."
            ],
            "recap": "Nested Field Resolvers & Context lets you resolve relationships like course.author and share db/auth via context in GraphQL. Key rule to remember: Inject current user & loaders into GraphQL context per request.",
            "practice": "Which resolver arg holds the parent object?",
            "solution": "First argument (parent/root)"
          }
        ],
        "practicalTask": {
          "title": "Nested Field Resolvers & Context Practice",
          "goal": "Experiment with Nested Field Resolvers & Context in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Nested Field Resolvers & Context behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const resolvers = { Course: { author: (parent, args, ctx) => ctx.db.findUser(parent.authorId) } };",
          "expected": "Resolves author only if the client actually queried { author { name } }."
        },
        "quiz": [
          {
            "q": "In GraphQL (Nested Field Resolvers & Context), which practice should you follow to avoid common mistakes?",
            "options": [
              "Inject current user & loaders into GraphQL context per request.",
              "Storing per-request user/DB on global variables instead of context.",
              "Skip testing edge cases and assume defaults handle Nested Field Resolvers & Context",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Inject current user & loaders into GraphQL context per request."
          }
        ]
      },
      {
        "title": "7. Solving the N+1 Problem with DataLoader",
        "summary": "Batch and cache repeated nested lookups in a single tick.",
        "lessons": [
          {
            "title": "Solving the N+1 Problem with DataLoader",
            "overview": "Batch and cache repeated nested lookups in a single tick.",
            "why": "Solving the N+1 Problem with DataLoader is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Critical for keeping GraphQL APIs fast at scale.",
            "steps": [
              "Start with the core goal: Batch and cache repeated nested lookups in a single tick.",
              "Study the standard syntax pattern (`const userLoader = new DataLoader(ids => db.findUsersByIds(ids));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Batches 20 separate author lookups into 1 single WHERE id IN (...) query.`).",
              "Avoid common pitfalls (Creating one global DataLoader shared across different users' requests!), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const userLoader = new DataLoader(ids => db.findUsersByIds(ids));",
            "examples": [
              {
                "title": "Solving the N+1 Problem with DataLoader — Simple Example",
                "lang": "GraphQL",
                "code": "const userLoader = new DataLoader(ids => db.findUsersByIds(ids));",
                "output": "Batches 20 separate author lookups into 1 single WHERE id IN (...) query.",
                "lineByLine": [
                  "Line 1 (`const userLoader = new DataLoader(ids => db.findUsersByIds(ids));`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Critical for keeping GraphQL APIs fast at scale."
                ]
              }
            ],
            "useCases": [
              "Applying Solving the N+1 Problem with DataLoader in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Creating one global DataLoader shared across different users' requests!. Fix: Instantiate fresh DataLoaders per request inside context."
            ],
            "bestPractices": [
              "Instantiate fresh DataLoaders per request inside context."
            ],
            "recap": "Solving the N+1 Problem with DataLoader lets you batch and cache repeated nested lookups in a single tick in GraphQL. Key rule to remember: Instantiate fresh DataLoaders per request inside context.",
            "practice": "What two operations does DataLoader provide?",
            "solution": "Batching and per-request caching"
          }
        ],
        "practicalTask": {
          "title": "Solving the N+1 Problem with DataLoader Practice",
          "goal": "Experiment with Solving the N+1 Problem with DataLoader in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Solving the N+1 Problem with DataLoader behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const userLoader = new DataLoader(ids => db.findUsersByIds(ids));",
          "expected": "Batches 20 separate author lookups into 1 single WHERE id IN (...) query."
        },
        "quiz": [
          {
            "q": "In GraphQL (Solving the N+1 Problem with DataLoader), which practice should you follow to avoid common mistakes?",
            "options": [
              "Instantiate fresh DataLoaders per request inside context.",
              "Creating one global DataLoader shared across different users' requests!.",
              "Skip testing edge cases and assume defaults handle Solving the N+1 Problem with DataLoader",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Instantiate fresh DataLoaders per request inside context."
          }
        ]
      },
      {
        "title": "8. Aliases, Fragments & Variables",
        "summary": "Reuse field selections cleanly and pass dynamic query variables safely.",
        "lessons": [
          {
            "title": "Aliases, Fragments & Variables",
            "overview": "Reuse field selections cleanly and pass dynamic query variables safely.",
            "why": "Aliases, Fragments & Variables is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Never interpolate user strings directly into GraphQL query text!",
            "steps": [
              "Start with the core goal: Reuse field selections cleanly and pass dynamic query variables safely.",
              "Study the standard syntax pattern (`query GetCourse($id: ID!) { course(id: $id) { ...CourseFields } }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Reuses CourseFields cleanly with safe parameterized $id.`).",
              "Avoid common pitfalls (String-concatenating variables inside queries instead of $variables), then try the Practice Exercise below before moving on."
            ],
            "syntax": "query GetCourse($id: ID!) { course(id: $id) { ...CourseFields } }",
            "examples": [
              {
                "title": "Aliases, Fragments & Variables — Simple Example",
                "lang": "GraphQL",
                "code": "query GetCourse($id: ID!) { course(id: $id) { ...CourseFields } }\nfragment CourseFields on Course { id title }",
                "output": "Reuses CourseFields cleanly with safe parameterized $id.",
                "lineByLine": [
                  "Line 1 (`query GetCourse($id: ID!) { course(id: $id) { ...CourseFields } }`): Executes a core GraphQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`fragment CourseFields on Course { id title }`): Executes a core GraphQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Never interpolate user strings directly into GraphQL query text!"
                ]
              }
            ],
            "useCases": [
              "Applying Aliases, Fragments & Variables in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "String-concatenating variables inside queries instead of $variables."
            ],
            "bestPractices": [
              "Use fragments to keep UI components co-located with their fields."
            ],
            "recap": "Aliases, Fragments & Variables lets you reuse field selections cleanly and pass dynamic query variables safely in GraphQL. Key rule to remember: Use fragments to keep UI components co-located with their fields.",
            "practice": "Rename a field in a GraphQL query using an alias.",
            "solution": "first: course(id: \"1\") { title }"
          }
        ],
        "practicalTask": {
          "title": "Aliases, Fragments & Variables Practice",
          "goal": "Experiment with Aliases, Fragments & Variables in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Aliases, Fragments & Variables behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "query GetCourse($id: ID!) { course(id: $id) { ...CourseFields } }\nfragment CourseFields on Course { id title }",
          "expected": "Reuses CourseFields cleanly with safe parameterized $id."
        },
        "quiz": [
          {
            "q": "In GraphQL (Aliases, Fragments & Variables), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use fragments to keep UI components co-located with their fields.",
              "String-concatenating variables inside queries instead of $variables.",
              "Skip testing edge cases and assume defaults handle Aliases, Fragments & Variables",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use fragments to keep UI components co-located with their fields."
          }
        ]
      },
      {
        "title": "9. Unions, Interfaces & Enums",
        "summary": "Model polymorphic search results and fixed status enums.",
        "lessons": [
          {
            "title": "Unions, Interfaces & Enums",
            "overview": "Model polymorphic search results and fixed status enums.",
            "why": "Unions, Interfaces & Enums is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Interfaces share common fields across Node types cleanly.",
            "steps": [
              "Start with the core goal: Model polymorphic search results and fixed status enums.",
              "Study the standard syntax pattern (`enum Difficulty { BEGINNER INTERMEDIATE ADVANCED }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Restricts difficulty strictly to valid enum values.`).",
              "Avoid common pitfalls (Returning arbitrary magic strings instead of GraphQL Enums), then try the Practice Exercise below before moving on."
            ],
            "syntax": "enum Difficulty { BEGINNER INTERMEDIATE ADVANCED }",
            "examples": [
              {
                "title": "Unions, Interfaces & Enums — Simple Example",
                "lang": "GraphQL",
                "code": "enum Difficulty { BEGINNER INTERMEDIATE ADVANCED }",
                "output": "Restricts difficulty strictly to valid enum values.",
                "lineByLine": [
                  "Line 1 (`enum Difficulty { BEGINNER INTERMEDIATE ADVANCED }`): Executes a core GraphQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Interfaces share common fields across Node types cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Unions, Interfaces & Enums in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Returning arbitrary magic strings instead of GraphQL Enums."
            ],
            "bestPractices": [
              "Use __typename in queries when selecting union/interface variants."
            ],
            "recap": "Unions, Interfaces & Enums lets you model polymorphic search results and fixed status enums in GraphQL. Key rule to remember: Use __typename in queries when selecting union/interface variants.",
            "practice": "Query type name of a union item.",
            "solution": "{ __typename ... on Course { title } }"
          }
        ],
        "practicalTask": {
          "title": "Unions, Interfaces & Enums Practice",
          "goal": "Experiment with Unions, Interfaces & Enums in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Unions, Interfaces & Enums behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "enum Difficulty { BEGINNER INTERMEDIATE ADVANCED }",
          "expected": "Restricts difficulty strictly to valid enum values."
        },
        "quiz": [
          {
            "q": "In GraphQL (Unions, Interfaces & Enums), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use __typename in queries when selecting union/interface variants.",
              "Returning arbitrary magic strings instead of GraphQL Enums.",
              "Skip testing edge cases and assume defaults handle Unions, Interfaces & Enums",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use __typename in queries when selecting union/interface variants."
          }
        ]
      },
      {
        "title": "10. Pagination (Cursor / Relay Connections)",
        "summary": "Paginate feeds reliably with edges, cursor, and pageInfo.",
        "lessons": [
          {
            "title": "Pagination (Cursor / Relay Connections)",
            "overview": "Paginate feeds reliably with edges, cursor, and pageInfo.",
            "why": "Pagination (Cursor / Relay Connections) is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Offset pagination drifts on live feeds; cursor pagination stays exact.",
            "steps": [
              "Start with the core goal: Paginate feeds reliably with edges, cursor, and pageInfo.",
              "Study the standard syntax pattern (`type PageInfo { hasNextPage: Boolean! endCursor: String }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Avoids skipped/duplicated items when new rows are inserted.`).",
              "Avoid common pitfalls (Returning an unbounded [Post!]! list without limit/cursor), then try the Practice Exercise below before moving on."
            ],
            "syntax": "type PageInfo { hasNextPage: Boolean! endCursor: String }",
            "examples": [
              {
                "title": "Pagination (Cursor / Relay Connections) — Simple Example",
                "lang": "GraphQL",
                "code": "type PageInfo { hasNextPage: Boolean! endCursor: String }",
                "output": "Avoids skipped/duplicated items when new rows are inserted.",
                "lineByLine": [
                  "Line 1 (`type PageInfo { hasNextPage: Boolean! endCursor: String }`): Executes a core GraphQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Offset pagination drifts on live feeds; cursor pagination stays exact."
                ]
              }
            ],
            "useCases": [
              "Applying Pagination (Cursor / Relay Connections) in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Returning an unbounded [Post!]! list without limit/cursor. Fix: Cap maximum page size on the server (e.g., first <= 50)."
            ],
            "bestPractices": [
              "Cap maximum page size on the server (e.g., first <= 50)."
            ],
            "recap": "Pagination (Cursor / Relay Connections) lets you paginate feeds reliably with edges, cursor, and pageinfo in GraphQL. Key rule to remember: Cap maximum page size on the server (e.g., first <= 50).",
            "practice": "Field indicating more pages exist?",
            "solution": "hasNextPage"
          }
        ],
        "practicalTask": {
          "title": "Pagination (Cursor / Relay Connections) Practice",
          "goal": "Experiment with Pagination (Cursor / Relay Connections) in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Pagination (Cursor / Relay Connections) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "type PageInfo { hasNextPage: Boolean! endCursor: String }",
          "expected": "Avoids skipped/duplicated items when new rows are inserted."
        },
        "quiz": [
          {
            "q": "In GraphQL (Pagination (Cursor / Relay Connections)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Cap maximum page size on the server (e.g., first <= 50).",
              "Returning an unbounded [Post!]! list without limit/cursor.",
              "Skip testing edge cases and assume defaults handle Pagination (Cursor / Relay Connections)",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Cap maximum page size on the server (e.g., first <= 50)."
          }
        ]
      },
      {
        "title": "11. Error Handling & Partial Data",
        "summary": "Return structured errors[] alongside valid partial data.",
        "lessons": [
          {
            "title": "Error Handling & Partial Data",
            "overview": "Return structured errors[] alongside valid partial data.",
            "why": "Error Handling & Partial Data is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Clients switch cleanly on extensions.code without parsing prose strings.",
            "steps": [
              "Start with the core goal: Return structured errors[] alongside valid partial data.",
              "Study the standard syntax pattern (`// Throw GraphQLError('Not found', { extensions: { code: 'NOT_FOUND' } })`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Use extensions.code for machine-readable errors`).",
              "Avoid common pitfalls (Exposing raw SQL stack traces in production GraphQL errors), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Throw GraphQLError('Not found', { extensions: { code: 'NOT_FOUND' } })",
            "examples": [
              {
                "title": "Error Handling & Partial Data — Simple Example",
                "lang": "GraphQL",
                "code": "// Throw GraphQLError('Not found', { extensions: { code: 'NOT_FOUND' } })\nconsole.log('Use extensions.code for machine-readable errors');",
                "output": "Use extensions.code for machine-readable errors",
                "lineByLine": [
                  "Line 1 (Comment): Throw GraphQLError('Not found', { extensions: { code: 'NOT_FOUND' } })",
                  "Line 2 (`console.log('Use extensions.code for machine-readable errors');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Clients switch cleanly on extensions.code without parsing prose strings."
                ]
              }
            ],
            "useCases": [
              "Applying Error Handling & Partial Data in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Exposing raw SQL stack traces in production GraphQL errors. Fix: Disable stack traces and GraphiQL introspection in production if private."
            ],
            "bestPractices": [
              "Disable stack traces and GraphiQL introspection in production if private."
            ],
            "recap": "Error Handling & Partial Data lets you return structured errors[] alongside valid partial data in GraphQL. Key rule to remember: Disable stack traces and GraphiQL introspection in production if private.",
            "practice": "Where do custom GraphQL error codes live?",
            "solution": "error.extensions.code"
          }
        ],
        "practicalTask": {
          "title": "Error Handling & Partial Data Practice",
          "goal": "Experiment with Error Handling & Partial Data in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Error Handling & Partial Data behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Throw GraphQLError('Not found', { extensions: { code: 'NOT_FOUND' } })\nconsole.log('Use extensions.code for machine-readable errors');",
          "expected": "Use extensions.code for machine-readable errors"
        },
        "quiz": [
          {
            "q": "In GraphQL (Error Handling & Partial Data), which practice should you follow to avoid common mistakes?",
            "options": [
              "Disable stack traces and GraphiQL introspection in production if private.",
              "Exposing raw SQL stack traces in production GraphQL errors.",
              "Skip testing edge cases and assume defaults handle Error Handling & Partial Data",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Disable stack traces and GraphiQL introspection in production if private."
          }
        ]
      },
      {
        "title": "12. Authentication & Field Authorization",
        "summary": "Enforce login and role checks inside resolvers or directives.",
        "lessons": [
          {
            "title": "Authentication & Field Authorization",
            "overview": "Enforce login and role checks inside resolvers or directives.",
            "why": "Authentication & Field Authorization is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Never rely only on hiding fields in the frontend.",
            "steps": [
              "Start with the core goal: Enforce login and role checks inside resolvers or directives.",
              "Study the standard syntax pattern (`if (!ctx.user) throw new GraphQLError('Unauthorized', { extensions: { code: 'UNAUTHENTICATED' } });`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Rejects unauthenticated queries consistently.`).",
              "Avoid common pitfalls (Checking auth only on root Query while leaving nested mutations open), then try the Practice Exercise below before moving on."
            ],
            "syntax": "if (!ctx.user) throw new GraphQLError('Unauthorized', { extensions: { code: 'UNAUTHENTICATED' } });",
            "examples": [
              {
                "title": "Authentication & Field Authorization — Simple Example",
                "lang": "GraphQL",
                "code": "if (!ctx.user) throw new GraphQLError('Unauthorized', { extensions: { code: 'UNAUTHENTICATED' } });",
                "output": "Rejects unauthenticated queries consistently.",
                "lineByLine": [
                  "Line 1 (`if (!ctx.user) throw new GraphQLError('Unauthorized', { extensions: { code: 'UNAUTHENTICATED' } });`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Key takeaway: Never rely only on hiding fields in the frontend."
                ]
              }
            ],
            "useCases": [
              "Applying Authentication & Field Authorization in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Checking auth only on root Query while leaving nested mutations open. Fix: Put auth checks in service helpers called by resolvers."
            ],
            "bestPractices": [
              "Put auth checks in service helpers called by resolvers."
            ],
            "recap": "Authentication & Field Authorization lets you enforce login and role checks inside resolvers or directives in GraphQL. Key rule to remember: Put auth checks in service helpers called by resolvers.",
            "practice": "Return code when user lacks permission.",
            "solution": "FORBIDDEN"
          }
        ],
        "practicalTask": {
          "title": "Authentication & Field Authorization Practice",
          "goal": "Experiment with Authentication & Field Authorization in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Authentication & Field Authorization behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "if (!ctx.user) throw new GraphQLError('Unauthorized', { extensions: { code: 'UNAUTHENTICATED' } });",
          "expected": "Rejects unauthenticated queries consistently."
        },
        "quiz": [
          {
            "q": "In GraphQL (Authentication & Field Authorization), which practice should you follow to avoid common mistakes?",
            "options": [
              "Put auth checks in service helpers called by resolvers.",
              "Checking auth only on root Query while leaving nested mutations open.",
              "Skip testing edge cases and assume defaults handle Authentication & Field Authorization",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Put auth checks in service helpers called by resolvers."
          }
        ]
      },
      {
        "title": "13. Query Depth & Complexity Limiting",
        "summary": "Protect against malicious deeply-nested circular queries.",
        "lessons": [
          {
            "title": "Query Depth & Complexity Limiting",
            "overview": "Protect against malicious deeply-nested circular queries.",
            "why": "Query Depth & Complexity Limiting is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Blocks { author { posts { author { posts ... } } } } DoS attacks.",
            "steps": [
              "Start with the core goal: Protect against malicious deeply-nested circular queries.",
              "Study the standard syntax pattern (`// Limit max query depth (e.g. depthLimit(6))`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Always cap query depth and complexity`).",
              "Avoid common pitfalls (Leaving public GraphQL endpoints with zero depth limits), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Limit max query depth (e.g. depthLimit(6))",
            "examples": [
              {
                "title": "Query Depth & Complexity Limiting — Simple Example",
                "lang": "GraphQL",
                "code": "// Limit max query depth (e.g. depthLimit(6))\nconsole.log('Always cap query depth and complexity');",
                "output": "Always cap query depth and complexity",
                "lineByLine": [
                  "Line 1 (Comment): Limit max query depth (e.g. depthLimit(6))",
                  "Line 2 (`console.log('Always cap query depth and complexity');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Blocks { author { posts { author { posts ... } } } } DoS attacks."
                ]
              }
            ],
            "useCases": [
              "Applying Query Depth & Complexity Limiting in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Leaving public GraphQL endpoints with zero depth limits. Fix: Enable depth-limit and disable introspection in sensitive production APIs."
            ],
            "bestPractices": [
              "Enable depth-limit and disable introspection in sensitive production APIs."
            ],
            "recap": "Query Depth & Complexity Limiting lets you protect against malicious deeply-nested circular queries in GraphQL. Key rule to remember: Enable depth-limit and disable introspection in sensitive production APIs.",
            "practice": "Why limit query depth in GraphQL?",
            "solution": "Prevents denial-of-service from deeply nested cyclic queries."
          }
        ],
        "practicalTask": {
          "title": "Query Depth & Complexity Limiting Practice",
          "goal": "Experiment with Query Depth & Complexity Limiting in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Query Depth & Complexity Limiting behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Limit max query depth (e.g. depthLimit(6))\nconsole.log('Always cap query depth and complexity');",
          "expected": "Always cap query depth and complexity"
        },
        "quiz": [
          {
            "q": "In GraphQL (Query Depth & Complexity Limiting), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable depth-limit and disable introspection in sensitive production APIs.",
              "Leaving public GraphQL endpoints with zero depth limits.",
              "Skip testing edge cases and assume defaults handle Query Depth & Complexity Limiting",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable depth-limit and disable introspection in sensitive production APIs."
          }
        ]
      },
      {
        "title": "14. Subscriptions & Real-Time Updates",
        "summary": "Stream live events over WebSockets with Subscription.",
        "lessons": [
          {
            "title": "Subscriptions & Real-Time Updates",
            "overview": "Stream live events over WebSockets with Subscription.",
            "why": "Subscriptions & Real-Time Updates is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Great for chat, live scores, and notifications.",
            "steps": [
              "Start with the core goal: Stream live events over WebSockets with Subscription.",
              "Study the standard syntax pattern (`type Subscription { messageAdded(roomId: ID!): Message! }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Pushes new messages instantly to subscribed clients.`).",
              "Avoid common pitfalls (Keeping HTTP-only polling when true sub-second updates are needed), then try the Practice Exercise below before moving on."
            ],
            "syntax": "type Subscription { messageAdded(roomId: ID!): Message! }",
            "examples": [
              {
                "title": "Subscriptions & Real-Time Updates — Simple Example",
                "lang": "GraphQL",
                "code": "type Subscription { messageAdded(roomId: ID!): Message! }",
                "output": "Pushes new messages instantly to subscribed clients.",
                "lineByLine": [
                  "Line 1 (`type Subscription { messageAdded(roomId: ID!): Message! }`): Executes a core GraphQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Great for chat, live scores, and notifications."
                ]
              }
            ],
            "useCases": [
              "Applying Subscriptions & Real-Time Updates in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Keeping HTTP-only polling when true sub-second updates are needed. Fix: Authenticate WebSocket connectionParams on connect."
            ],
            "bestPractices": [
              "Authenticate WebSocket connectionParams on connect."
            ],
            "recap": "Subscriptions & Real-Time Updates lets you stream live events over websockets with subscription in GraphQL. Key rule to remember: Authenticate WebSocket connectionParams on connect.",
            "practice": "Operation keyword for GraphQL real-time streams?",
            "solution": "subscription"
          }
        ],
        "practicalTask": {
          "title": "Subscriptions & Real-Time Updates Practice",
          "goal": "Experiment with Subscriptions & Real-Time Updates in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how Subscriptions & Real-Time Updates behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "type Subscription { messageAdded(roomId: ID!): Message! }",
          "expected": "Pushes new messages instantly to subscribed clients."
        },
        "quiz": [
          {
            "q": "In GraphQL (Subscriptions & Real-Time Updates), which practice should you follow to avoid common mistakes?",
            "options": [
              "Authenticate WebSocket connectionParams on connect.",
              "Keeping HTTP-only polling when true sub-second updates are needed.",
              "Skip testing edge cases and assume defaults handle Subscriptions & Real-Time Updates",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Authenticate WebSocket connectionParams on connect."
          }
        ]
      },
      {
        "title": "15. GraphQL Tooling, Codegen & Testing",
        "summary": "Generate TypeScript types straight from your GraphQL schema.",
        "lessons": [
          {
            "title": "GraphQL Tooling, Codegen & Testing",
            "overview": "Generate TypeScript types straight from your GraphQL schema.",
            "why": "GraphQL Tooling, Codegen & Testing is an essential building block in GraphQL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Client and server stay 100% synced at compile time.",
            "steps": [
              "Start with the core goal: Generate TypeScript types straight from your GraphQL schema.",
              "Study the standard syntax pattern (`// graphql-codegen generates typed hooks automatically`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Schema acts as single source of truth`).",
              "Avoid common pitfalls (Manually maintaining duplicate TypeScript interfaces alongside SDL), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// graphql-codegen generates typed hooks automatically",
            "examples": [
              {
                "title": "GraphQL Tooling, Codegen & Testing — Simple Example",
                "lang": "GraphQL",
                "code": "// graphql-codegen generates typed hooks automatically\nconsole.log('Schema acts as single source of truth');",
                "output": "Schema acts as single source of truth",
                "lineByLine": [
                  "Line 1 (Comment): graphql-codegen generates typed hooks automatically",
                  "Line 2 (`console.log('Schema acts as single source of truth');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Client and server stay 100% synced at compile time."
                ]
              }
            ],
            "useCases": [
              "Applying GraphQL Tooling, Codegen & Testing in day-to-day GraphQL development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Manually maintaining duplicate TypeScript interfaces alongside SDL. Fix: Test resolvers and operations with executeOperation in CI."
            ],
            "bestPractices": [
              "Test resolvers and operations with executeOperation in CI."
            ],
            "recap": "GraphQL Tooling, Codegen & Testing lets you generate typescript types straight from your graphql schema in GraphQL. Key rule to remember: Test resolvers and operations with executeOperation in CI.",
            "practice": "Benefit of GraphQL Code Generator?",
            "solution": "Auto-generates strict TypeScript types from schema & queries."
          }
        ],
        "practicalTask": {
          "title": "GraphQL Tooling, Codegen & Testing Practice",
          "goal": "Experiment with GraphQL Tooling, Codegen & Testing in GraphQL.",
          "steps": [
            "Read the lesson overview and trace how GraphQL Tooling, Codegen & Testing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// graphql-codegen generates typed hooks automatically\nconsole.log('Schema acts as single source of truth');",
          "expected": "Schema acts as single source of truth"
        },
        "quiz": [
          {
            "q": "In GraphQL (GraphQL Tooling, Codegen & Testing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Test resolvers and operations with executeOperation in CI.",
              "Manually maintaining duplicate TypeScript interfaces alongside SDL.",
              "Skip testing edge cases and assume defaults handle GraphQL Tooling, Codegen & Testing",
              "Copy code blindly without checking GraphQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Test resolvers and operations with executeOperation in CI."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "GraphQL Course Catalog Server",
        "difficulty": "Intermediate",
        "description": "Build a GraphQL endpoint supporting queries and mutations for courses and reviews.",
        "skills": [
          "GraphQL SDL",
          "Resolvers",
          "Apollo/Yoga"
        ],
        "requirements": [
          "Query courses by difficulty.",
          "Mutation to add a review."
        ],
        "setup": "npm install graphql graphql-yoga",
        "plan": [
          "Write typeDefs.",
          "Implement Query and Mutation resolvers.",
          "Test in GraphiQL."
        ],
        "starterCode": "const typeDefs = `type Query { hello: String! }`;",
        "explanation": "GraphQL Yoga spins up an interactive GraphiQL explorer automatically.",
        "expectedResult": "Interactive GraphQL API.",
        "extensions": [
          "Add DataLoader caching."
        ]
      }
    ]
  },
  "mern-fullstack": {
    "id": "mern-fullstack",
    "title": "Full-Stack Web (MERN)",
    "category": "Full-Stack Development",
    "difficulty": "Intermediate",
    "intro": "Combine MongoDB, Express.js, React.js, and Node.js into cohesive full-stack JavaScript applications with REST APIs, auth, and persistent storage.",
    "prerequisites": [
      "React.js, Node.js, Express, and basic MongoDB"
    ],
    "outcomes": [
      "Connect React frontend state to Express REST endpoints",
      "Model MongoDB documents and secure APIs with CORS & JWT",
      "Structure monorepo client/server folders cleanly"
    ],
    "modules": [
      {
        "title": "1. MERN Architecture Overview",
        "summary": "Understand how MongoDB, Express, React, and Node connect.",
        "lessons": [
          {
            "title": "MERN Architecture Overview",
            "overview": "Understand how MongoDB, Express, React, and Node connect.",
            "why": "MERN Architecture Overview is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Unified JavaScript/JSON across client, server, and DB.",
            "steps": [
              "Start with the core goal: Understand how MongoDB, Express, React, and Node connect.",
              "Study the standard syntax pattern (`console.log('React (UI) -> Express/Node (API) -> MongoDB (DB)');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`React (UI) -> Express/Node (API) -> MongoDB (DB)`).",
              "Avoid common pitfalls (Putting DB credentials inside React client code), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('React (UI) -> Express/Node (API) -> MongoDB (DB)');",
            "examples": [
              {
                "title": "MERN Architecture Overview — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "console.log('React (UI) -> Express/Node (API) -> MongoDB (DB)');",
                "output": "React (UI) -> Express/Node (API) -> MongoDB (DB)",
                "lineByLine": [
                  "Line 1 (`console.log('React (UI) -> Express/Node (API) -> MongoDB (DB)');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Unified JavaScript/JSON across client, server, and DB."
                ]
              }
            ],
            "useCases": [
              "Applying MERN Architecture Overview in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Putting DB credentials inside React client code. Fix: Keep client/ and server/ clearly separated in your repo."
            ],
            "bestPractices": [
              "Keep client/ and server/ clearly separated in your repo."
            ],
            "recap": "MERN Architecture Overview lets you understand how mongodb, express, react, and node connect in Full-Stack Web (MERN). Key rule to remember: Keep client/ and server/ clearly separated in your repo.",
            "practice": "Which MERN layer serves REST JSON endpoints?",
            "solution": "Express.js on Node.js"
          }
        ],
        "practicalTask": {
          "title": "MERN Architecture Overview Practice",
          "goal": "Experiment with MERN Architecture Overview in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how MERN Architecture Overview behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('React (UI) -> Express/Node (API) -> MongoDB (DB)');",
          "expected": "React (UI) -> Express/Node (API) -> MongoDB (DB)"
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (MERN Architecture Overview), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep client/ and server/ clearly separated in your repo.",
              "Putting DB credentials inside React client code.",
              "Skip testing edge cases and assume defaults handle MERN Architecture Overview",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep client/ and server/ clearly separated in your repo."
          }
        ]
      },
      {
        "title": "2. Monorepo Folder Structure",
        "summary": "Organize client/, server/, routes/, models/, and controllers/ cleanly.",
        "lessons": [
          {
            "title": "Monorepo Folder Structure",
            "overview": "Organize client/, server/, routes/, models/, and controllers/ cleanly.",
            "why": "Monorepo Folder Structure is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Makes debugging and scaling team PRs effortless.",
            "steps": [
              "Start with the core goal: Organize client/, server/, routes/, models/, and controllers/ cleanly.",
              "Study the standard syntax pattern (`// server/src/{models,routes,controllers,middleware}`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Clean separation of concerns`).",
              "Avoid common pitfalls (Putting all routes, DB schemas, and React components in one directory), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// server/src/{models,routes,controllers,middleware}",
            "examples": [
              {
                "title": "Monorepo Folder Structure — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "// server/src/{models,routes,controllers,middleware}\nconsole.log('Clean separation of concerns');",
                "output": "Clean separation of concerns",
                "lineByLine": [
                  "Line 1 (Comment): server/src/{models,routes,controllers,middleware}",
                  "Line 2 (`console.log('Clean separation of concerns');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Makes debugging and scaling team PRs effortless."
                ]
              }
            ],
            "useCases": [
              "Applying Monorepo Folder Structure in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Putting all routes, DB schemas, and React components in one directory. Fix: Use separate package.json in client/ and server/."
            ],
            "bestPractices": [
              "Use separate package.json in client/ and server/."
            ],
            "recap": "Monorepo Folder Structure lets you organize client/, server/, routes/, models/, and controllers/ cleanly in Full-Stack Web (MERN). Key rule to remember: Use separate package.json in client/ and server/.",
            "practice": "Where do Mongoose schemas live?",
            "solution": "server/src/models/"
          }
        ],
        "practicalTask": {
          "title": "Monorepo Folder Structure Practice",
          "goal": "Experiment with Monorepo Folder Structure in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how Monorepo Folder Structure behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// server/src/{models,routes,controllers,middleware}\nconsole.log('Clean separation of concerns');",
          "expected": "Clean separation of concerns"
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (Monorepo Folder Structure), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use separate package.json in client/ and server/.",
              "Putting all routes, DB schemas, and React components in one directory.",
              "Skip testing edge cases and assume defaults handle Monorepo Folder Structure",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use separate package.json in client/ and server/."
          }
        ]
      },
      {
        "title": "3. MongoDB & Mongoose Modeling",
        "summary": "Define strict Mongoose schemas with timestamps and validation.",
        "lessons": [
          {
            "title": "MongoDB & Mongoose Modeling",
            "overview": "Define strict Mongoose schemas with timestamps and validation.",
            "why": "MongoDB & Mongoose Modeling is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Mongoose validates types before saving to MongoDB.",
            "steps": [
              "Start with the core goal: Define strict Mongoose schemas with timestamps and validation.",
              "Study the standard syntax pattern (`const taskSchema = new mongoose.Schema({ title: { type: String, required: true } }, { timestamps: true });`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Automatically tracks createdAt and updatedAt.`).",
              "Avoid common pitfalls (Skipping required/trim rules in Mongoose schemas), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const taskSchema = new mongoose.Schema({ title: { type: String, required: true } }, { timestamps: true });",
            "examples": [
              {
                "title": "MongoDB & Mongoose Modeling — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "const taskSchema = new mongoose.Schema({ title: { type: String, required: true } }, { timestamps: true });",
                "output": "Automatically tracks createdAt and updatedAt.",
                "lineByLine": [
                  "Line 1 (`const taskSchema = new mongoose.Schema({ title: { type: String, required: true } }, { timestamps: true });`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Mongoose validates types before saving to MongoDB."
                ]
              }
            ],
            "useCases": [
              "Applying MongoDB & Mongoose Modeling in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Skipping required/trim rules in Mongoose schemas. Fix: Call lean() on read-only Mongoose queries for faster plain objects."
            ],
            "bestPractices": [
              "Call lean() on read-only Mongoose queries for faster plain objects."
            ],
            "recap": "MongoDB & Mongoose Modeling lets you define strict mongoose schemas with timestamps and validation in Full-Stack Web (MERN). Key rule to remember: Call lean() on read-only Mongoose queries for faster plain objects.",
            "practice": "Enable automatic timestamps in Mongoose.",
            "solution": "{ timestamps: true }"
          }
        ],
        "practicalTask": {
          "title": "MongoDB & Mongoose Modeling Practice",
          "goal": "Experiment with MongoDB & Mongoose Modeling in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how MongoDB & Mongoose Modeling behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const taskSchema = new mongoose.Schema({ title: { type: String, required: true } }, { timestamps: true });",
          "expected": "Automatically tracks createdAt and updatedAt."
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (MongoDB & Mongoose Modeling), which practice should you follow to avoid common mistakes?",
            "options": [
              "Call lean() on read-only Mongoose queries for faster plain objects.",
              "Skipping required/trim rules in Mongoose schemas.",
              "Skip testing edge cases and assume defaults handle MongoDB & Mongoose Modeling",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Call lean() on read-only Mongoose queries for faster plain objects."
          }
        ]
      },
      {
        "title": "4. Building RESTful Express Endpoints",
        "summary": "Create CRUD routes /api/tasks with clean status codes.",
        "lessons": [
          {
            "title": "Building RESTful Express Endpoints",
            "overview": "Create CRUD routes /api/tasks with clean status codes.",
            "why": "Building RESTful Express Endpoints is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Consistent REST contracts simplify React integration.",
            "steps": [
              "Start with the core goal: Create CRUD routes /api/tasks with clean status codes.",
              "Study the standard syntax pattern (`router.get('/', async (req, res) => res.json(await Task.find().lean()));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns JSON array of tasks with HTTP 200.`).",
              "Avoid common pitfalls (Returning 200 on failed inserts instead of 400/500), then try the Practice Exercise below before moving on."
            ],
            "syntax": "router.get('/', async (req, res) => res.json(await Task.find().lean()));",
            "examples": [
              {
                "title": "Building RESTful Express Endpoints — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "router.get('/', async (req, res) => res.json(await Task.find().lean()));",
                "output": "Returns JSON array of tasks with HTTP 200.",
                "lineByLine": [
                  "Line 1 (`router.get('/', async (req, res) => res.json(await Task.find().lean()));`): Executes a core MERN Full-Stack step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Consistent REST contracts simplify React integration."
                ]
              }
            ],
            "useCases": [
              "Applying Building RESTful Express Endpoints in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Returning 200 on failed inserts instead of 400/500."
            ],
            "bestPractices": [
              "Validate req.body before calling Model.create()."
            ],
            "recap": "Building RESTful Express Endpoints lets you create crud routes /api/tasks with clean status codes in Full-Stack Web (MERN). Key rule to remember: Validate req.body before calling Model.create().",
            "practice": "Status code for newly created document?",
            "solution": "201"
          }
        ],
        "practicalTask": {
          "title": "Building RESTful Express Endpoints Practice",
          "goal": "Experiment with Building RESTful Express Endpoints in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how Building RESTful Express Endpoints behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "router.get('/', async (req, res) => res.json(await Task.find().lean()));",
          "expected": "Returns JSON array of tasks with HTTP 200."
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (Building RESTful Express Endpoints), which practice should you follow to avoid common mistakes?",
            "options": [
              "Validate req.body before calling Model.create().",
              "Returning 200 on failed inserts instead of 400/500.",
              "Skip testing edge cases and assume defaults handle Building RESTful Express Endpoints",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Validate req.body before calling Model.create()."
          }
        ]
      },
      {
        "title": "5. CORS & Vite Proxy Setup",
        "summary": "Connect React (5173) to Express (5000) seamlessly.",
        "lessons": [
          {
            "title": "CORS & Vite Proxy Setup",
            "overview": "Connect React (5173) to Express (5000) seamlessly.",
            "why": "CORS & Vite Proxy Setup is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Avoids CORS headaches in dev while cors() protects production.",
            "steps": [
              "Start with the core goal: Connect React (5173) to Express (5000) seamlessly.",
              "Study the standard syntax pattern (`// vite.config.js: server: { proxy: { '/api': 'http://localhost:5000' } }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Proxies /api cleanly in dev`).",
              "Avoid common pitfalls (Hardcoding http://localhost:5000 inside every React fetch call), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// vite.config.js: server: { proxy: { '/api': 'http://localhost:5000' } }",
            "examples": [
              {
                "title": "CORS & Vite Proxy Setup — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "// vite.config.js: server: { proxy: { '/api': 'http://localhost:5000' } }\nconsole.log('Proxies /api cleanly in dev');",
                "output": "Proxies /api cleanly in dev",
                "lineByLine": [
                  "Line 1 (Comment): vite.config.js: server: { proxy: { '/api': 'http://localhost:5000' } }",
                  "Line 2 (`console.log('Proxies /api cleanly in dev');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Avoids CORS headaches in dev while cors() protects production."
                ]
              }
            ],
            "useCases": [
              "Applying CORS & Vite Proxy Setup in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Hardcoding http://localhost:5000 inside every React fetch call. Fix: Use relative '/api/...' or VITE_API_URL env var."
            ],
            "bestPractices": [
              "Use relative '/api/...' or VITE_API_URL env var."
            ],
            "recap": "CORS & Vite Proxy Setup lets you connect react (5173) to express (5000) seamlessly in Full-Stack Web (MERN). Key rule to remember: Use relative '/api/...' or VITE_API_URL env var.",
            "practice": "Where is Vite's dev proxy configured?",
            "solution": "vite.config.js"
          }
        ],
        "practicalTask": {
          "title": "CORS & Vite Proxy Setup Practice",
          "goal": "Experiment with CORS & Vite Proxy Setup in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how CORS & Vite Proxy Setup behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// vite.config.js: server: { proxy: { '/api': 'http://localhost:5000' } }\nconsole.log('Proxies /api cleanly in dev');",
          "expected": "Proxies /api cleanly in dev"
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (CORS & Vite Proxy Setup), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use relative '/api/...' or VITE_API_URL env var.",
              "Hardcoding http://localhost:5000 inside every React fetch call.",
              "Skip testing edge cases and assume defaults handle CORS & Vite Proxy Setup",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use relative '/api/...' or VITE_API_URL env var."
          }
        ]
      },
      {
        "title": "6. Fetching & Mutating from React",
        "summary": "Connect React components to Express + MongoDB via fetch.",
        "lessons": [
          {
            "title": "Connecting React Fetch to Express + MongoDB",
            "overview": "In a MERN stack, React sends JSON requests via fetch(), Express validates and runs Mongoose queries, and returns JSON state.",
            "why": "Using JavaScript/TypeScript across client, server, and JSON database models simplifies full-stack development.",
            "steps": [
              "Configure CORS and express.json() on the backend.",
              "Create REST routes /api/items backed by Mongoose.",
              "Fetch from React inside useEffect with loading/error handling."
            ],
            "syntax": "// Client -> Express -> MongoDB\nfetch('/api/tasks', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ title }) })",
            "examples": [
              {
                "title": "Full-Stack Task Submit Handler",
                "lang": "JavaScript (React + Express)",
                "code": "// React handler\nasync function addTask(title) {\n  const res = await fetch('http://localhost:5000/api/tasks', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ title })\n  });\n  if (!res.ok) throw new Error('Save failed');\n  return res.json();\n}",
                "output": "Persists the new task in MongoDB and returns the created document with _id.",
                "lineByLine": [
                  "Line 1 (Comment): React handler",
                  "Line 2 (`async function addTask(title) {`): Executes a core JavaScript (React + Express) step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`const res = await fetch('http://localhost:5000/api/tasks', {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`method: 'POST',`): Executes a core JavaScript (React + Express) step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`headers: { 'Content-Type': 'application/json' },`): Executes a core JavaScript (React + Express) step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`body: JSON.stringify({ title })`): Executes a core JavaScript (React + Express) step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Always check res.ok so HTTP 400/500 errors are caught cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Connecting React Fetch to Express + MongoDB in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Forgetting CORS middleware on Express when React runs on a different port. Fix: Keep MongoDB URIs and JWT secrets in server .env files, never in React."
            ],
            "bestPractices": [
              "Keep MongoDB URIs and JWT secrets in server .env files, never in React."
            ],
            "recap": "MERN unifies UI, API, and database layers around JSON and JavaScript.",
            "practice": "List the 4 layers of MERN and the role each plays.",
            "solution": "MongoDB (database), Express (API routing), React (UI), Node.js (server runtime)."
          }
        ],
        "practicalTask": {
          "title": "Fetching & Mutating from React Mini-Task",
          "goal": "Practice Fetching & Mutating from React in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how Connecting React Fetch to Express + MongoDB behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// React handler\nasync function addTask(title) {\n  const res = await fetch('http://localhost:5000/api/tasks', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ title })\n  });\n  if (!res.ok) throw new Error('Save failed');\n  return res.json();\n}",
          "expected": "Persists the new task in MongoDB and returns the created document with _id."
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (Fetching & Mutating from React), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep MongoDB URIs and JWT secrets in server .env files, never in React.",
              "Forgetting CORS middleware on Express when React runs on a different port.",
              "Skip testing edge cases and assume defaults handle Fetching & Mutating from React",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep MongoDB URIs and JWT secrets in server .env files, never in React."
          }
        ]
      },
      {
        "title": "7. Loading, Error & Optimistic UI States",
        "summary": "Give instant feedback during network requests.",
        "lessons": [
          {
            "title": "Loading, Error & Optimistic UI States",
            "overview": "Give instant feedback during network requests.",
            "why": "Loading, Error & Optimistic UI States is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Always disable submit buttons while isSubmitting is true.",
            "steps": [
              "Start with the core goal: Give instant feedback during network requests.",
              "Study the standard syntax pattern (`const [status, setStatus] = useState('idle'); // 'idle'|'loading'|'error'`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Prevents double-clicks and silent failures.`).",
              "Avoid common pitfalls (Leaving users staring at a blank screen while data loads), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const [status, setStatus] = useState('idle'); // 'idle'|'loading'|'error'",
            "examples": [
              {
                "title": "Loading, Error & Optimistic UI States — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "const [status, setStatus] = useState('idle'); // 'idle'|'loading'|'error'",
                "output": "Prevents double-clicks and silent failures.",
                "lineByLine": [
                  "Line 1 (`const [status, setStatus] = useState('idle'); // 'idle'|'loading'|'error'`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Always disable submit buttons while isSubmitting is true."
                ]
              }
            ],
            "useCases": [
              "Applying Loading, Error & Optimistic UI States in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Leaving users staring at a blank screen while data loads. Fix: Show clear retry buttons when fetch fails."
            ],
            "bestPractices": [
              "Show clear retry buttons when fetch fails."
            ],
            "recap": "Loading, Error & Optimistic UI States lets you give instant feedback during network requests in Full-Stack Web (MERN). Key rule to remember: Show clear retry buttons when fetch fails.",
            "practice": "How prevent duplicate form submits?",
            "solution": "Disable button while loading === true"
          }
        ],
        "practicalTask": {
          "title": "Loading, Error & Optimistic UI States Practice",
          "goal": "Experiment with Loading, Error & Optimistic UI States in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how Loading, Error & Optimistic UI States behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const [status, setStatus] = useState('idle'); // 'idle'|'loading'|'error'",
          "expected": "Prevents double-clicks and silent failures."
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (Loading, Error & Optimistic UI States), which practice should you follow to avoid common mistakes?",
            "options": [
              "Show clear retry buttons when fetch fails.",
              "Leaving users staring at a blank screen while data loads.",
              "Skip testing edge cases and assume defaults handle Loading, Error & Optimistic UI States",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Show clear retry buttons when fetch fails."
          }
        ]
      },
      {
        "title": "8. JWT Authentication & Password Hashing",
        "summary": "Hash passwords with bcrypt and issue signed JWTs.",
        "lessons": [
          {
            "title": "JWT Authentication & Password Hashing",
            "overview": "Hash passwords with bcrypt and issue signed JWTs.",
            "why": "JWT Authentication & Password Hashing is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Cost factor 10–12 protects passwords if DB leaks.",
            "steps": [
              "Start with the core goal: Hash passwords with bcrypt and issue signed JWTs.",
              "Study the standard syntax pattern (`// const hash = await bcrypt.hash(pw, 12);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Never store plaintext passwords`).",
              "Avoid common pitfalls (Storing raw JWTs in unsafe places without expiration), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// const hash = await bcrypt.hash(pw, 12);",
            "examples": [
              {
                "title": "JWT Authentication & Password Hashing — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "// const hash = await bcrypt.hash(pw, 12);\nconsole.log('Never store plaintext passwords');",
                "output": "Never store plaintext passwords",
                "lineByLine": [
                  "Line 1 (Comment): const hash = await bcrypt.hash(pw, 12);",
                  "Line 2 (`console.log('Never store plaintext passwords');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Cost factor 10–12 protects passwords if DB leaks."
                ]
              }
            ],
            "useCases": [
              "Applying JWT Authentication & Password Hashing in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Storing raw JWTs in unsafe places without expiration. Fix: Prefer HttpOnly, Secure, SameSite cookies for session tokens."
            ],
            "bestPractices": [
              "Prefer HttpOnly, Secure, SameSite cookies for session tokens."
            ],
            "recap": "JWT Authentication & Password Hashing lets you hash passwords with bcrypt and issue signed jwts in Full-Stack Web (MERN). Key rule to remember: Prefer HttpOnly, Secure, SameSite cookies for session tokens.",
            "practice": "Minimum recommended bcrypt salt rounds?",
            "solution": "10–12"
          }
        ],
        "practicalTask": {
          "title": "JWT Authentication & Password Hashing Practice",
          "goal": "Experiment with JWT Authentication & Password Hashing in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how JWT Authentication & Password Hashing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// const hash = await bcrypt.hash(pw, 12);\nconsole.log('Never store plaintext passwords');",
          "expected": "Never store plaintext passwords"
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (JWT Authentication & Password Hashing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer HttpOnly, Secure, SameSite cookies for session tokens.",
              "Storing raw JWTs in unsafe places without expiration.",
              "Skip testing edge cases and assume defaults handle JWT Authentication & Password Hashing",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer HttpOnly, Secure, SameSite cookies for session tokens."
          }
        ]
      },
      {
        "title": "9. Protected Routes & User Ownership",
        "summary": "Scope every query by req.user.id on the backend.",
        "lessons": [
          {
            "title": "Protected Routes & User Ownership",
            "overview": "Scope every query by req.user.id on the backend.",
            "why": "Protected Routes & User Ownership is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Closes IDOR security vulnerabilities completely.",
            "steps": [
              "Start with the core goal: Scope every query by req.user.id on the backend.",
              "Study the standard syntax pattern (`const note = await Note.findOne({ _id: req.params.id, userId: req.user.id });`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Users can only read or edit their own notes.`).",
              "Avoid common pitfalls (Checking only req.params.id without matching userId), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const note = await Note.findOne({ _id: req.params.id, userId: req.user.id });",
            "examples": [
              {
                "title": "Protected Routes & User Ownership — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "const note = await Note.findOne({ _id: req.params.id, userId: req.user.id });",
                "output": "Users can only read or edit their own notes.",
                "lineByLine": [
                  "Line 1 (`const note = await Note.findOne({ _id: req.params.id, userId: req.user.id });`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Closes IDOR security vulnerabilities completely."
                ]
              }
            ],
            "useCases": [
              "Applying Protected Routes & User Ownership in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Checking only req.params.id without matching userId. Fix: Protect both backend APIs AND React route wrappers."
            ],
            "bestPractices": [
              "Protect both backend APIs AND React route wrappers."
            ],
            "recap": "Protected Routes & User Ownership lets you scope every query by req.user.id on the backend in Full-Stack Web (MERN). Key rule to remember: Protect both backend APIs AND React route wrappers.",
            "practice": "HTTP code when user lacks ownership?",
            "solution": "403 or 404"
          }
        ],
        "practicalTask": {
          "title": "Protected Routes & User Ownership Practice",
          "goal": "Experiment with Protected Routes & User Ownership in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how Protected Routes & User Ownership behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const note = await Note.findOne({ _id: req.params.id, userId: req.user.id });",
          "expected": "Users can only read or edit their own notes."
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (Protected Routes & User Ownership), which practice should you follow to avoid common mistakes?",
            "options": [
              "Protect both backend APIs AND React route wrappers.",
              "Checking only req.params.id without matching userId.",
              "Skip testing edge cases and assume defaults handle Protected Routes & User Ownership",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Protect both backend APIs AND React route wrappers."
          }
        ]
      },
      {
        "title": "10. Pagination, Search & Sorting End-to-End",
        "summary": "Sync React search inputs with Express MongoDB queries.",
        "lessons": [
          {
            "title": "Pagination, Search & Sorting End-to-End",
            "overview": "Sync React search inputs with Express MongoDB queries.",
            "why": "Pagination, Search & Sorting End-to-End is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Debounce search inputs ~300ms on the React frontend.",
            "steps": [
              "Start with the core goal: Sync React search inputs with Express MongoDB queries.",
              "Study the standard syntax pattern (`const page = Math.max(1, Number(req.query.page) || 1);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns fast 10-item slices instead of loading 50,000 docs.`).",
              "Avoid common pitfalls (Fetching the entire collection on every keystroke), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const page = Math.max(1, Number(req.query.page) || 1);",
            "examples": [
              {
                "title": "Pagination, Search & Sorting End-to-End — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "const page = Math.max(1, Number(req.query.page) || 1);\n// Task.find(filter).skip((page-1)*10).limit(10)",
                "output": "Returns fast 10-item slices instead of loading 50,000 docs.",
                "lineByLine": [
                  "Line 1 (`const page = Math.max(1, Number(req.query.page) || 1);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (Comment): Task.find(filter).skip((page-1)*10).limit(10)",
                  "Key takeaway: Debounce search inputs ~300ms on the React frontend."
                ]
              }
            ],
            "useCases": [
              "Applying Pagination, Search & Sorting End-to-End in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Fetching the entire collection on every keystroke. Fix: Index searchable fields in MongoDB."
            ],
            "bestPractices": [
              "Index searchable fields in MongoDB."
            ],
            "recap": "Pagination, Search & Sorting End-to-End lets you sync react search inputs with express mongodb queries in Full-Stack Web (MERN). Key rule to remember: Index searchable fields in MongoDB.",
            "practice": "Why debounce search input?",
            "solution": "Avoids firing unnecessary API calls on every keystroke."
          }
        ],
        "practicalTask": {
          "title": "Pagination, Search & Sorting End-to-End Practice",
          "goal": "Experiment with Pagination, Search & Sorting End-to-End in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how Pagination, Search & Sorting End-to-End behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const page = Math.max(1, Number(req.query.page) || 1);\n// Task.find(filter).skip((page-1)*10).limit(10)",
          "expected": "Returns fast 10-item slices instead of loading 50,000 docs."
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (Pagination, Search & Sorting End-to-End), which practice should you follow to avoid common mistakes?",
            "options": [
              "Index searchable fields in MongoDB.",
              "Fetching the entire collection on every keystroke.",
              "Skip testing edge cases and assume defaults handle Pagination, Search & Sorting End-to-End",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Index searchable fields in MongoDB."
          }
        ]
      },
      {
        "title": "11. File Uploads & Validation",
        "summary": "Accept avatars or attachments safely with size/MIME limits.",
        "lessons": [
          {
            "title": "File Uploads & Validation",
            "overview": "Accept avatars or attachments safely with size/MIME limits.",
            "why": "File Uploads & Validation is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Stops 500MB upload attacks and executable uploads.",
            "steps": [
              "Start with the core goal: Accept avatars or attachments safely with size/MIME limits.",
              "Study the standard syntax pattern (`// Multer limits: { fileSize: 2 * 1024 * 1024 }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Validate MIME type and size on server`).",
              "Avoid common pitfalls (Saving uploaded files into executable code folders), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Multer limits: { fileSize: 2 * 1024 * 1024 }",
            "examples": [
              {
                "title": "File Uploads & Validation — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "// Multer limits: { fileSize: 2 * 1024 * 1024 }\nconsole.log('Validate MIME type and size on server');",
                "output": "Validate MIME type and size on server",
                "lineByLine": [
                  "Line 1 (Comment): Multer limits: { fileSize: 2 * 1024 * 1024 }",
                  "Line 2 (`console.log('Validate MIME type and size on server');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Stops 500MB upload attacks and executable uploads."
                ]
              }
            ],
            "useCases": [
              "Applying File Uploads & Validation in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Saving uploaded files into executable code folders. Fix: Store user uploads in object storage (S3/Cloudinary) in production."
            ],
            "bestPractices": [
              "Store user uploads in object storage (S3/Cloudinary) in production."
            ],
            "recap": "File Uploads & Validation lets you accept avatars or attachments safely with size/mime limits in Full-Stack Web (MERN). Key rule to remember: Store user uploads in object storage (S3/Cloudinary) in production.",
            "practice": "Max size check should run on client or server?",
            "solution": "Always on server (client checks are UX-only)."
          }
        ],
        "practicalTask": {
          "title": "File Uploads & Validation Practice",
          "goal": "Experiment with File Uploads & Validation in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how File Uploads & Validation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Multer limits: { fileSize: 2 * 1024 * 1024 }\nconsole.log('Validate MIME type and size on server');",
          "expected": "Validate MIME type and size on server"
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (File Uploads & Validation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Store user uploads in object storage (S3/Cloudinary) in production.",
              "Saving uploaded files into executable code folders.",
              "Skip testing edge cases and assume defaults handle File Uploads & Validation",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Store user uploads in object storage (S3/Cloudinary) in production."
          }
        ]
      },
      {
        "title": "12. Global State & Context for Auth",
        "summary": "Share logged-in user state across React pages via AuthContext.",
        "lessons": [
          {
            "title": "Global State & Context for Auth",
            "overview": "Share logged-in user state across React pages via AuthContext.",
            "why": "Global State & Context for Auth is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Verify session on initial load via GET /api/auth/me.",
            "steps": [
              "Start with the core goal: Share logged-in user state across React pages via AuthContext.",
              "Study the standard syntax pattern (`const { user, logout } = useAuth();`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Navbar and protected pages react immediately on login/logout.`).",
              "Avoid common pitfalls (Trusting stale user objects in localStorage without /me verification), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const { user, logout } = useAuth();",
            "examples": [
              {
                "title": "Global State & Context for Auth — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "const { user, logout } = useAuth();",
                "output": "Navbar and protected pages react immediately on login/logout.",
                "lineByLine": [
                  "Line 1 (`const { user, logout } = useAuth();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Verify session on initial load via GET /api/auth/me."
                ]
              }
            ],
            "useCases": [
              "Applying Global State & Context for Auth in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Trusting stale user objects in localStorage without /me verification. Fix: Handle 401 responses globally by redirecting to /login."
            ],
            "bestPractices": [
              "Handle 401 responses globally by redirecting to /login."
            ],
            "recap": "Global State & Context for Auth lets you share logged-in user state across react pages via authcontext in Full-Stack Web (MERN). Key rule to remember: Handle 401 responses globally by redirecting to /login.",
            "practice": "Hook used to read AuthContext?",
            "solution": "useContext(AuthContext)"
          }
        ],
        "practicalTask": {
          "title": "Global State & Context for Auth Practice",
          "goal": "Experiment with Global State & Context for Auth in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how Global State & Context for Auth behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const { user, logout } = useAuth();",
          "expected": "Navbar and protected pages react immediately on login/logout."
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (Global State & Context for Auth), which practice should you follow to avoid common mistakes?",
            "options": [
              "Handle 401 responses globally by redirecting to /login.",
              "Trusting stale user objects in localStorage without /me verification.",
              "Skip testing edge cases and assume defaults handle Global State & Context for Auth",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Handle 401 responses globally by redirecting to /login."
          }
        ]
      },
      {
        "title": "13. Error Handling & Request Validation",
        "summary": "Unify Mongoose CastError / validation errors in Express middleware.",
        "lessons": [
          {
            "title": "Error Handling & Request Validation",
            "overview": "Unify Mongoose CastError / validation errors in Express middleware.",
            "why": "Error Handling & Request Validation is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Clean 400 messages help frontend forms display exact issues.",
            "steps": [
              "Start with the core goal: Unify Mongoose CastError / validation errors in Express middleware.",
              "Study the standard syntax pattern (`if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid ID' });`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Prevents invalid Mongo ObjectIds from returning ugly 500 errors.`).",
              "Avoid common pitfalls (Exposing raw Mongoose stack traces to users), then try the Practice Exercise below before moving on."
            ],
            "syntax": "if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid ID' });",
            "examples": [
              {
                "title": "Error Handling & Request Validation — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid ID' });",
                "output": "Prevents invalid Mongo ObjectIds from returning ugly 500 errors.",
                "lineByLine": [
                  "Line 1 (`if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid ID' });`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Key takeaway: Clean 400 messages help frontend forms display exact issues."
                ]
              }
            ],
            "useCases": [
              "Applying Error Handling & Request Validation in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Exposing raw Mongoose stack traces to users. Fix: Validate req.params.id with mongoose.isValidObjectId()."
            ],
            "bestPractices": [
              "Validate req.params.id with mongoose.isValidObjectId()."
            ],
            "recap": "Error Handling & Request Validation lets you unify mongoose casterror / validation errors in express middleware in Full-Stack Web (MERN). Key rule to remember: Validate req.params.id with mongoose.isValidObjectId().",
            "practice": "Helper checking valid MongoDB ObjectId?",
            "solution": "mongoose.isValidObjectId(id)"
          }
        ],
        "practicalTask": {
          "title": "Error Handling & Request Validation Practice",
          "goal": "Experiment with Error Handling & Request Validation in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how Error Handling & Request Validation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid ID' });",
          "expected": "Prevents invalid Mongo ObjectIds from returning ugly 500 errors."
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (Error Handling & Request Validation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Validate req.params.id with mongoose.isValidObjectId().",
              "Exposing raw Mongoose stack traces to users.",
              "Skip testing edge cases and assume defaults handle Error Handling & Request Validation",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Validate req.params.id with mongoose.isValidObjectId()."
          }
        ]
      },
      {
        "title": "14. Testing & Environment Separation",
        "summary": "Keep dev/test/prod MongoDB URIs and secrets isolated.",
        "lessons": [
          {
            "title": "Testing & Environment Separation",
            "overview": "Keep dev/test/prod MongoDB URIs and secrets isolated.",
            "why": "Testing & Environment Separation is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Automated tests wipe collections cleanly without touching user data.",
            "steps": [
              "Start with the core goal: Keep dev/test/prod MongoDB URIs and secrets isolated.",
              "Study the standard syntax pattern (`// .env.test points to separate test DB`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Never run tests against production DB`).",
              "Avoid common pitfalls (Pointing local tests at the live Atlas production cluster), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// .env.test points to separate test DB",
            "examples": [
              {
                "title": "Testing & Environment Separation — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "// .env.test points to separate test DB\nconsole.log('Never run tests against production DB');",
                "output": "Never run tests against production DB",
                "lineByLine": [
                  "Line 1 (Comment): .env.test points to separate test DB",
                  "Line 2 (`console.log('Never run tests against production DB');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Automated tests wipe collections cleanly without touching user data."
                ]
              }
            ],
            "useCases": [
              "Applying Testing & Environment Separation in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Pointing local tests at the live Atlas production cluster. Fix: Add .env to .gitignore immediately."
            ],
            "bestPractices": [
              "Add .env to .gitignore immediately."
            ],
            "recap": "Testing & Environment Separation lets you keep dev/test/prod mongodb uris and secrets isolated in Full-Stack Web (MERN). Key rule to remember: Add .env to .gitignore immediately.",
            "practice": "What should .gitignore always include in MERN?",
            "solution": "node_modules/ and .env"
          }
        ],
        "practicalTask": {
          "title": "Testing & Environment Separation Practice",
          "goal": "Experiment with Testing & Environment Separation in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how Testing & Environment Separation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// .env.test points to separate test DB\nconsole.log('Never run tests against production DB');",
          "expected": "Never run tests against production DB"
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (Testing & Environment Separation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add .env to .gitignore immediately.",
              "Pointing local tests at the live Atlas production cluster.",
              "Skip testing edge cases and assume defaults handle Testing & Environment Separation",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add .env to .gitignore immediately."
          }
        ]
      },
      {
        "title": "15. Deploying MERN (Vercel/Netlify + Render + Atlas)",
        "summary": "Deploy React frontend, Express API, and MongoDB Atlas together.",
        "lessons": [
          {
            "title": "Deploying MERN (Vercel/Netlify + Render + Atlas)",
            "overview": "Deploy React frontend, Express API, and MongoDB Atlas together.",
            "why": "Deploying MERN (Vercel/Netlify + Render + Atlas) is an essential building block in Full-Stack Web (MERN). Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Set ALLOWED_ORIGINS on Express to your deployed frontend domain.",
            "steps": [
              "Start with the core goal: Deploy React frontend, Express API, and MongoDB Atlas together.",
              "Study the standard syntax pattern (`// Frontend: static Vite dist on Vercel/Pages`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Full-stack app live over HTTPS.`).",
              "Avoid common pitfalls (Forgetting to whitelist Render/Railway IPs or allow Atlas TLS), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Frontend: static Vite dist on Vercel/Pages",
            "examples": [
              {
                "title": "Deploying MERN (Vercel/Netlify + Render + Atlas) — Simple Example",
                "lang": "MERN Full-Stack",
                "code": "// Frontend: static Vite dist on Vercel/Pages\n// Backend: Express on Render with Atlas URI & CORS origin",
                "output": "Full-stack app live over HTTPS.",
                "lineByLine": [
                  "Line 1 (Comment): Frontend: static Vite dist on Vercel/Pages",
                  "Line 2 (Comment): Backend: Express on Render with Atlas URI & CORS origin",
                  "Key takeaway: Set ALLOWED_ORIGINS on Express to your deployed frontend domain."
                ]
              }
            ],
            "useCases": [
              "Applying Deploying MERN (Vercel/Netlify + Render + Atlas) in day-to-day Full-Stack Web (MERN) development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Forgetting to whitelist Render/Railway IPs or allow Atlas TLS. Fix: Verify /api/health after every deployment."
            ],
            "bestPractices": [
              "Verify /api/health after every deployment."
            ],
            "recap": "Deploying MERN (Vercel/Netlify + Render + Atlas) lets you deploy react frontend, express api, and mongodb atlas together in Full-Stack Web (MERN). Key rule to remember: Verify /api/health after every deployment.",
            "practice": "Where should VITE_API_URL point in production?",
            "solution": "Your deployed Express HTTPS backend URL"
          }
        ],
        "practicalTask": {
          "title": "Deploying MERN (Vercel/Netlify + Render + Atlas) Practice",
          "goal": "Experiment with Deploying MERN (Vercel/Netlify + Render + Atlas) in MERN Full-Stack.",
          "steps": [
            "Read the lesson overview and trace how Deploying MERN (Vercel/Netlify + Render + Atlas) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Frontend: static Vite dist on Vercel/Pages\n// Backend: Express on Render with Atlas URI & CORS origin",
          "expected": "Full-stack app live over HTTPS."
        },
        "quiz": [
          {
            "q": "In Full-Stack Web (MERN) (Deploying MERN (Vercel/Netlify + Render + Atlas)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Verify /api/health after every deployment.",
              "Forgetting to whitelist Render/Railway IPs or allow Atlas TLS.",
              "Skip testing edge cases and assume defaults handle Deploying MERN (Vercel/Netlify + Render + Atlas)",
              "Copy code blindly without checking Full-Stack Web (MERN) output or types"
            ],
            "answer": 0,
            "explain": "Correct! Verify /api/health after every deployment."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "MERN Study Tracker Portal",
        "difficulty": "Advanced",
        "description": "Build a full-stack study tracker with Express + MongoDB backend and React + Vite frontend.",
        "skills": [
          "React",
          "Express",
          "MongoDB",
          "CORS",
          "REST"
        ],
        "requirements": [
          "Create, toggle, and delete study goals.",
          "Persist across reloads in MongoDB."
        ],
        "setup": "client/ (Vite React) + server/ (Express + Mongoose).",
        "plan": [
          "Build Mongoose Goal model.",
          "Create Express CRUD routes.",
          "Wire React UI with loading states."
        ],
        "starterCode": "const Goal = mongoose.model('Goal', { title: String, done: Boolean });",
        "explanation": "Separating client/ and server/ keeps dependencies and deployment clean.",
        "expectedResult": "Working full-stack CRUD web application.",
        "extensions": [
          "Add bcrypt + JWT authentication."
        ]
      }
    ]
  },
  "json": {
    "id": "json",
    "title": "JSON",
    "category": "Full-Stack Development",
    "difficulty": "Beginner",
    "intro": "JSON (JavaScript Object Notation) is the universal lightweight text format for REST APIs, configuration files, and data interchange.",
    "prerequisites": [
      "None"
    ],
    "outcomes": [
      "Write valid JSON objects, arrays, and nested structures",
      "Parse and serialize JSON safely in JavaScript and Python",
      "Validate JSON against schemas"
    ],
    "modules": [
      {
        "title": "1. JSON Syntax & Data Types",
        "summary": "Master JSON objects, arrays, quotes, and escaping.",
        "lessons": [
          {
            "title": "Valid JSON Syntax, Parse & Stringify",
            "overview": "JSON supports 6 types: string, number, boolean, null, object ({}), and array ([]). Keys must use double quotes.",
            "why": "Almost every web API and config file (package.json, tsconfig.json) uses JSON.",
            "steps": [
              "Use double quotes around all keys and string values.",
              "Never leave trailing commas or comments in strict JSON.",
              "Parse with JSON.parse() inside try/catch."
            ],
            "syntax": "{\n  \"course\": \"JSON\",\n  \"lessons\": 4,\n  \"free\": true\n}",
            "examples": [
              {
                "title": "Safe Parsing in JS",
                "lang": "JavaScript",
                "code": "const raw = '{\"user\":\"Asha\",\"skills\":[\"HTML\",\"JS\"]}';\ntry {\n  const data = JSON.parse(raw);\n  console.log(data.user, data.skills.join(', '));\n} catch (err) {\n  console.error('Invalid JSON:', err.message);\n}",
                "output": "Asha HTML, JS",
                "lineByLine": [
                  "Line 1 (`const raw = '{\"user\":\"Asha\",\"skills\":[\"HTML\",\"JS\"]}';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`try {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`const data = JSON.parse(raw);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`console.log(data.user, data.skills.join(', '));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`} catch (err) {`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`console.error('Invalid JSON:', err.message);`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: JSON.parse throws SyntaxError on malformed text, so wrap untrusted input in try/catch."
                ]
              }
            ],
            "useCases": [
              "REST API payloads",
              "LocalStorage persistence",
              "package.json configs"
            ],
            "commonErrors": [
              "Using single quotes ('key') or trailing commas, which make JSON invalid. Fix: Pretty-print config files with JSON.stringify(obj, null, 2)."
            ],
            "bestPractices": [
              "Pretty-print config files with JSON.stringify(obj, null, 2)."
            ],
            "recap": "Double quotes, no trailing commas, and try/catch parsing keep JSON rock solid.",
            "practice": "Fix this broken JSON: {'id': 1, 'tags': ['a',],}",
            "solution": "{\"id\": 1, \"tags\": [\"a\"]}"
          }
        ],
        "practicalTask": {
          "title": "JSON Syntax & Data Types Mini-Task",
          "goal": "Practice JSON Syntax & Data Types in JSON.",
          "steps": [
            "Read the lesson overview and trace how Valid JSON Syntax, Parse & Stringify behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const raw = '{\"user\":\"Asha\",\"skills\":[\"HTML\",\"JS\"]}';\ntry {\n  const data = JSON.parse(raw);\n  console.log(data.user, data.skills.join(', '));\n} catch (err) {\n  console.error('Invalid JSON:', err.message);\n}",
          "expected": "Asha HTML, JS"
        },
        "quiz": [
          {
            "q": "In JSON (JSON Syntax & Data Types), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pretty-print config files with JSON.stringify(obj, null, 2).",
              "Using single quotes ('key') or trailing commas, which make JSON invalid.",
              "Skip testing edge cases and assume defaults handle JSON Syntax & Data Types",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pretty-print config files with JSON.stringify(obj, null, 2)."
          }
        ]
      },
      {
        "title": "2. JSON Arrays & Nested Objects",
        "summary": "Combine arrays [] and nested objects {} for complex trees.",
        "lessons": [
          {
            "title": "JSON Arrays & Nested Objects",
            "overview": "Combine arrays [] and nested objects {} for complex trees.",
            "why": "JSON Arrays & Nested Objects is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: API responses wrap lists inside metadata objects cleanly.",
            "steps": [
              "Start with the core goal: Combine arrays [] and nested objects {} for complex trees.",
              "Study the standard syntax pattern (`{\"course\": \"JSON\", \"modules\": [{\"id\": 1, \"done\": true}]}`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Represents hierarchical records cleanly.`).",
              "Avoid common pitfalls (Trailing commas after the last array item), then try the Practice Exercise below before moving on."
            ],
            "syntax": "{\"course\": \"JSON\", \"modules\": [{\"id\": 1, \"done\": true}]}",
            "examples": [
              {
                "title": "JSON Arrays & Nested Objects — Simple Example",
                "lang": "JSON",
                "code": "{\"course\": \"JSON\", \"modules\": [{\"id\": 1, \"done\": true}]}",
                "output": "Represents hierarchical records cleanly.",
                "lineByLine": [
                  "Line 1 (`{\"course\": \"JSON\", \"modules\": [{\"id\": 1, \"done\": true}]}`): Executes a core JSON step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: API responses wrap lists inside metadata objects cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying JSON Arrays & Nested Objects in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Trailing commas after the last array item. Fix: Keep nesting shallow (2–4 levels) for readable payloads."
            ],
            "bestPractices": [
              "Keep nesting shallow (2–4 levels) for readable payloads."
            ],
            "recap": "JSON Arrays & Nested Objects lets you combine arrays [] and nested objects {} for complex trees in JSON. Key rule to remember: Keep nesting shallow (2–4 levels) for readable payloads.",
            "practice": "Write a JSON array of 2 numbers.",
            "solution": "[10, 20]"
          }
        ],
        "practicalTask": {
          "title": "JSON Arrays & Nested Objects Practice",
          "goal": "Experiment with JSON Arrays & Nested Objects in JSON.",
          "steps": [
            "Read the lesson overview and trace how JSON Arrays & Nested Objects behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "{\"course\": \"JSON\", \"modules\": [{\"id\": 1, \"done\": true}]}",
          "expected": "Represents hierarchical records cleanly."
        },
        "quiz": [
          {
            "q": "In JSON (JSON Arrays & Nested Objects), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep nesting shallow (2–4 levels) for readable payloads.",
              "Trailing commas after the last array item.",
              "Skip testing edge cases and assume defaults handle JSON Arrays & Nested Objects",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep nesting shallow (2–4 levels) for readable payloads."
          }
        ]
      },
      {
        "title": "3. Parsing Safely in JavaScript",
        "summary": "Wrap JSON.parse() in try/catch and validate shape.",
        "lessons": [
          {
            "title": "Parsing Safely in JavaScript",
            "overview": "Wrap JSON.parse() in try/catch and validate shape.",
            "why": "Parsing Safely in JavaScript is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Untrusted strings from network or localStorage can be corrupted.",
            "steps": [
              "Start with the core goal: Wrap JSON.parse() in try/catch and validate shape.",
              "Study the standard syntax pattern (`try { const d = JSON.parse('{\"a\":1}'); console.log(d.a); } catch { console.log('bad'); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1`).",
              "Avoid common pitfalls (Assuming localStorage.getItem() always returns valid JSON), then try the Practice Exercise below before moving on."
            ],
            "syntax": "try { const d = JSON.parse('{\"a\":1}'); console.log(d.a); } catch { console.log('bad'); }",
            "examples": [
              {
                "title": "Parsing Safely in JavaScript — Simple Example",
                "lang": "JSON",
                "code": "try { const d = JSON.parse('{\"a\":1}'); console.log(d.a); } catch { console.log('bad'); }",
                "output": "1",
                "lineByLine": [
                  "Line 1 (`try { const d = JSON.parse('{\"a\":1}'); console.log(d.a); } catch { console.log('bad'); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Untrusted strings from network or localStorage can be corrupted."
                ]
              }
            ],
            "useCases": [
              "Applying Parsing Safely in JavaScript in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Assuming localStorage.getItem() always returns valid JSON. Fix: Provide a safe fallback default inside catch."
            ],
            "bestPractices": [
              "Provide a safe fallback default inside catch."
            ],
            "recap": "Parsing Safely in JavaScript lets you wrap json.parse() in try/catch and validate shape in JSON. Key rule to remember: Provide a safe fallback default inside catch.",
            "practice": "Convert JS object { ok: true } to JSON string.",
            "solution": "JSON.stringify({ ok: true })"
          }
        ],
        "practicalTask": {
          "title": "Parsing Safely in JavaScript Practice",
          "goal": "Experiment with Parsing Safely in JavaScript in JSON.",
          "steps": [
            "Read the lesson overview and trace how Parsing Safely in JavaScript behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "try { const d = JSON.parse('{\"a\":1}'); console.log(d.a); } catch { console.log('bad'); }",
          "expected": "1"
        },
        "quiz": [
          {
            "q": "In JSON (Parsing Safely in JavaScript), which practice should you follow to avoid common mistakes?",
            "options": [
              "Provide a safe fallback default inside catch.",
              "Assuming localStorage.getItem() always returns valid JSON.",
              "Skip testing edge cases and assume defaults handle Parsing Safely in JavaScript",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Provide a safe fallback default inside catch."
          }
        ]
      },
      {
        "title": "4. Formatting & Pretty-Printing",
        "summary": "Indent JSON cleanly with stringify(obj, null, 2).",
        "lessons": [
          {
            "title": "Formatting & Pretty-Printing",
            "overview": "Indent JSON cleanly with stringify(obj, null, 2).",
            "why": "Formatting & Pretty-Printing is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Readable 2-space diffs make Git PRs easy to review.",
            "steps": [
              "Start with the core goal: Indent JSON cleanly with stringify(obj, null, 2).",
              "Study the standard syntax pattern (`console.log(JSON.stringify({ a: 1, b: 2 }, null, 2));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{`).",
              "Avoid common pitfalls (Saving minified 1-line config files that are impossible to diff), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log(JSON.stringify({ a: 1, b: 2 }, null, 2));",
            "examples": [
              {
                "title": "Formatting & Pretty-Printing — Simple Example",
                "lang": "JSON",
                "code": "console.log(JSON.stringify({ a: 1, b: 2 }, null, 2));",
                "output": "{\n  \"a\": 1,\n  \"b\": 2\n}",
                "lineByLine": [
                  "Line 1 (`console.log(JSON.stringify({ a: 1, b: 2 }, null, 2));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Readable 2-space diffs make Git PRs easy to review."
                ]
              }
            ],
            "useCases": [
              "Applying Formatting & Pretty-Printing in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Saving minified 1-line config files that are impossible to diff. Fix: Use replacer arrays to pick only safe fields in stringify."
            ],
            "bestPractices": [
              "Use replacer arrays to pick only safe fields in stringify."
            ],
            "recap": "Formatting & Pretty-Printing lets you indent json cleanly with stringify(obj, null, 2) in JSON. Key rule to remember: Use replacer arrays to pick only safe fields in stringify.",
            "practice": "Third argument to JSON.stringify for 2-space indent?",
            "solution": "2"
          }
        ],
        "practicalTask": {
          "title": "Formatting & Pretty-Printing Practice",
          "goal": "Experiment with Formatting & Pretty-Printing in JSON.",
          "steps": [
            "Read the lesson overview and trace how Formatting & Pretty-Printing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log(JSON.stringify({ a: 1, b: 2 }, null, 2));",
          "expected": "{\n  \"a\": 1,\n  \"b\": 2\n}"
        },
        "quiz": [
          {
            "q": "In JSON (Formatting & Pretty-Printing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use replacer arrays to pick only safe fields in stringify.",
              "Saving minified 1-line config files that are impossible to diff.",
              "Skip testing edge cases and assume defaults handle Formatting & Pretty-Printing",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use replacer arrays to pick only safe fields in stringify."
          }
        ]
      },
      {
        "title": "5. Working with JSON in Python",
        "summary": "Use json.loads/dumps and json.load/dump with encoding='utf-8'.",
        "lessons": [
          {
            "title": "Working with JSON in Python",
            "overview": "Use json.loads/dumps and json.load/dump with encoding='utf-8'.",
            "why": "Working with JSON in Python is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Maps Python dict/list/bool/None cleanly to JSON.",
            "steps": [
              "Start with the core goal: Use json.loads/dumps and json.load/dump with encoding='utf-8'.",
              "Study the standard syntax pattern (`import json`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha`).",
              "Avoid common pitfalls (Confusing json.load (file object) with json.loads (string)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import json",
            "examples": [
              {
                "title": "Working with JSON in Python — Simple Example",
                "lang": "JSON",
                "code": "import json\ns = json.dumps({'name': 'Asha', 'ok': True})\nprint(json.loads(s)['name'])",
                "output": "Asha",
                "lineByLine": [
                  "Line 1 (`import json`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`s = json.dumps({'name': 'Asha', 'ok': True})`): Executes a core JSON step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print(json.loads(s)['name'])`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Maps Python dict/list/bool/None cleanly to JSON."
                ]
              }
            ],
            "useCases": [
              "Applying Working with JSON in Python in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Confusing json.load (file object) with json.loads (string). Fix: Catch json.JSONDecodeError on bad input."
            ],
            "bestPractices": [
              "Catch json.JSONDecodeError on bad input."
            ],
            "recap": "Working with JSON in Python lets you use json.loads/dumps and json.load/dump with encoding='utf-8' in JSON. Key rule to remember: Catch json.JSONDecodeError on bad input.",
            "practice": "Pretty-print JSON in Python with indent 2.",
            "solution": "json.dumps(data, indent=2)"
          }
        ],
        "practicalTask": {
          "title": "Working with JSON in Python Practice",
          "goal": "Experiment with Working with JSON in Python in JSON.",
          "steps": [
            "Read the lesson overview and trace how Working with JSON in Python behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import json\ns = json.dumps({'name': 'Asha', 'ok': True})\nprint(json.loads(s)['name'])",
          "expected": "Asha"
        },
        "quiz": [
          {
            "q": "In JSON (Working with JSON in Python), which practice should you follow to avoid common mistakes?",
            "options": [
              "Catch json.JSONDecodeError on bad input.",
              "Confusing json.load (file object) with json.loads (string).",
              "Skip testing edge cases and assume defaults handle Working with JSON in Python",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Catch json.JSONDecodeError on bad input."
          }
        ]
      },
      {
        "title": "6. Handling Dates, Numbers & Precision",
        "summary": "Represent timestamps in ISO-8601 strings (2026-12-17T10:00:00Z).",
        "lessons": [
          {
            "title": "Handling Dates, Numbers & Precision",
            "overview": "Represent timestamps in ISO-8601 strings (2026-12-17T10:00:00Z).",
            "why": "Handling Dates, Numbers & Precision is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: JSON has no native Date type—ISO-8601 UTC strings sort and parse universally.",
            "steps": [
              "Start with the core goal: Represent timestamps in ISO-8601 strings (2026-12-17T10:00:00Z).",
              "Study the standard syntax pattern (`console.log(new Date('2026-12-17T00:00:00Z').toISOString());`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`2026-12-17T00:00:00.000Z`).",
              "Avoid common pitfalls (Using locale date strings like '12/17/26' across timezones), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log(new Date('2026-12-17T00:00:00Z').toISOString());",
            "examples": [
              {
                "title": "Handling Dates, Numbers & Precision — Simple Example",
                "lang": "JSON",
                "code": "console.log(new Date('2026-12-17T00:00:00Z').toISOString());",
                "output": "2026-12-17T00:00:00.000Z",
                "lineByLine": [
                  "Line 1 (`console.log(new Date('2026-12-17T00:00:00Z').toISOString());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: JSON has no native Date type—ISO-8601 UTC strings sort and parse universally."
                ]
              }
            ],
            "useCases": [
              "Applying Handling Dates, Numbers & Precision in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Using locale date strings like '12/17/26' across timezones. Fix: Convert huge 64-bit IDs (>2^53) to strings in JSON so JS doesn't round them."
            ],
            "bestPractices": [
              "Convert huge 64-bit IDs (>2^53) to strings in JSON so JS doesn't round them."
            ],
            "recap": "Handling Dates, Numbers & Precision lets you represent timestamps in iso-8601 strings (2026-12-17t10:00:00z) in JSON. Key rule to remember: Convert huge 64-bit IDs (>2^53) to strings in JSON so JS doesn't round them.",
            "practice": "Standard timestamp string format for JSON APIs?",
            "solution": "ISO-8601 UTC (YYYY-MM-DDTHH:mm:ssZ)"
          }
        ],
        "practicalTask": {
          "title": "Handling Dates, Numbers & Precision Practice",
          "goal": "Experiment with Handling Dates, Numbers & Precision in JSON.",
          "steps": [
            "Read the lesson overview and trace how Handling Dates, Numbers & Precision behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log(new Date('2026-12-17T00:00:00Z').toISOString());",
          "expected": "2026-12-17T00:00:00.000Z"
        },
        "quiz": [
          {
            "q": "In JSON (Handling Dates, Numbers & Precision), which practice should you follow to avoid common mistakes?",
            "options": [
              "Convert huge 64-bit IDs (>2^53) to strings in JSON so JS doesn't round them.",
              "Using locale date strings like '12/17/26' across timezones.",
              "Skip testing edge cases and assume defaults handle Handling Dates, Numbers & Precision",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Convert huge 64-bit IDs (>2^53) to strings in JSON so JS doesn't round them."
          }
        ]
      },
      {
        "title": "7. JSON Schema Validation",
        "summary": "Validate structure, types, and required fields with JSON Schema.",
        "lessons": [
          {
            "title": "JSON Schema Validation",
            "overview": "Validate structure, types, and required fields with JSON Schema.",
            "why": "JSON Schema Validation is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Catches missing keys or wrong types automatically.",
            "steps": [
              "Start with the core goal: Validate structure, types, and required fields with JSON Schema.",
              "Study the standard syntax pattern (`{\"type\":\"object\",\"required\":[\"email\"],\"properties\":{\"email\":{\"type\":\"string\",\"format\":\"email\"}}}`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Validates incoming JSON against strict contract.`).",
              "Avoid common pitfalls (Assuming JSON syntax validity guarantees business validity), then try the Practice Exercise below before moving on."
            ],
            "syntax": "{\"type\":\"object\",\"required\":[\"email\"],\"properties\":{\"email\":{\"type\":\"string\",\"format\":\"email\"}}}",
            "examples": [
              {
                "title": "JSON Schema Validation — Simple Example",
                "lang": "JSON",
                "code": "{\"type\":\"object\",\"required\":[\"email\"],\"properties\":{\"email\":{\"type\":\"string\",\"format\":\"email\"}}}",
                "output": "Validates incoming JSON against strict contract.",
                "lineByLine": [
                  "Line 1 (`{\"type\":\"object\",\"required\":[\"email\"],\"properties\":{\"email\":{\"type\":\"string\",\"format\":\"email\"}}}`): Executes a core JSON step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Catches missing keys or wrong types automatically."
                ]
              }
            ],
            "useCases": [
              "Applying JSON Schema Validation in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Assuming JSON syntax validity guarantees business validity. Fix: Use Ajv (JS) or jsonschema (Python) on API boundaries."
            ],
            "bestPractices": [
              "Use Ajv (JS) or jsonschema (Python) on API boundaries."
            ],
            "recap": "JSON Schema Validation lets you validate structure, types, and required fields with json schema in JSON. Key rule to remember: Use Ajv (JS) or jsonschema (Python) on API boundaries.",
            "practice": "Keyword listing mandatory keys in JSON Schema?",
            "solution": "required"
          }
        ],
        "practicalTask": {
          "title": "JSON Schema Validation Practice",
          "goal": "Experiment with JSON Schema Validation in JSON.",
          "steps": [
            "Read the lesson overview and trace how JSON Schema Validation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "{\"type\":\"object\",\"required\":[\"email\"],\"properties\":{\"email\":{\"type\":\"string\",\"format\":\"email\"}}}",
          "expected": "Validates incoming JSON against strict contract."
        },
        "quiz": [
          {
            "q": "In JSON (JSON Schema Validation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Ajv (JS) or jsonschema (Python) on API boundaries.",
              "Assuming JSON syntax validity guarantees business validity.",
              "Skip testing edge cases and assume defaults handle JSON Schema Validation",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Ajv (JS) or jsonschema (Python) on API boundaries."
          }
        ]
      },
      {
        "title": "8. JSON Lines (NDJSON) for Streaming",
        "summary": "Store one JSON object per line for huge logs and datasets.",
        "lessons": [
          {
            "title": "JSON Lines (NDJSON) for Streaming",
            "overview": "Store one JSON object per line for huge logs and datasets.",
            "why": "JSON Lines (NDJSON) for Streaming is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: AI datasets and server logs prefer .jsonl over single giant JSON arrays.",
            "steps": [
              "Start with the core goal: Store one JSON object per line for huge logs and datasets.",
              "Study the standard syntax pattern (`{\"id\":1,\"ev\":\"click\"}`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Streams millions of records line-by-line without huge RAM arrays.`).",
              "Avoid common pitfalls (Trying to JSON.parse() a multi-line .jsonl file as one string), then try the Practice Exercise below before moving on."
            ],
            "syntax": "{\"id\":1,\"ev\":\"click\"}",
            "examples": [
              {
                "title": "JSON Lines (NDJSON) for Streaming — Simple Example",
                "lang": "JSON",
                "code": "{\"id\":1,\"ev\":\"click\"}\n{\"id\":2,\"ev\":\"save\"}",
                "output": "Streams millions of records line-by-line without huge RAM arrays.",
                "lineByLine": [
                  "Line 1 (`{\"id\":1,\"ev\":\"click\"}`): Executes a core JSON step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`{\"id\":2,\"ev\":\"save\"}`): Executes a core JSON step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: AI datasets and server logs prefer .jsonl over single giant JSON arrays."
                ]
              }
            ],
            "useCases": [
              "Applying JSON Lines (NDJSON) for Streaming in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Trying to JSON.parse() a multi-line .jsonl file as one string. Fix: Split by newline and parse each non-empty line independently."
            ],
            "bestPractices": [
              "Split by newline and parse each non-empty line independently."
            ],
            "recap": "JSON Lines (NDJSON) for Streaming lets you store one json object per line for huge logs and datasets in JSON. Key rule to remember: Split by newline and parse each non-empty line independently.",
            "practice": "File extension for newline-delimited JSON?",
            "solution": ".jsonl or .ndjson"
          }
        ],
        "practicalTask": {
          "title": "JSON Lines (NDJSON) for Streaming Practice",
          "goal": "Experiment with JSON Lines (NDJSON) for Streaming in JSON.",
          "steps": [
            "Read the lesson overview and trace how JSON Lines (NDJSON) for Streaming behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "{\"id\":1,\"ev\":\"click\"}\n{\"id\":2,\"ev\":\"save\"}",
          "expected": "Streams millions of records line-by-line without huge RAM arrays."
        },
        "quiz": [
          {
            "q": "In JSON (JSON Lines (NDJSON) for Streaming), which practice should you follow to avoid common mistakes?",
            "options": [
              "Split by newline and parse each non-empty line independently.",
              "Trying to JSON.parse() a multi-line .jsonl file as one string.",
              "Skip testing edge cases and assume defaults handle JSON Lines (NDJSON) for Streaming",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Split by newline and parse each non-empty line independently."
          }
        ]
      },
      {
        "title": "9. JSONPatch & Partial Updates",
        "summary": "Express minimal updates cleanly in PATCH payloads.",
        "lessons": [
          {
            "title": "JSONPatch & Partial Updates",
            "overview": "Express minimal updates cleanly in PATCH payloads.",
            "why": "JSONPatch & Partial Updates is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Saves bandwidth and avoids overwriting concurrent edits to other fields.",
            "steps": [
              "Start with the core goal: Express minimal updates cleanly in PATCH payloads.",
              "Study the standard syntax pattern (`[{\"op\":\"replace\",\"path\":\"/status\",\"value\":\"published\"}]`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Updates only /status instead of resending the whole document.`).",
              "Avoid common pitfalls (Sending full objects to PATCH endpoints unnecessarily), then try the Practice Exercise below before moving on."
            ],
            "syntax": "[{\"op\":\"replace\",\"path\":\"/status\",\"value\":\"published\"}]",
            "examples": [
              {
                "title": "JSONPatch & Partial Updates — Simple Example",
                "lang": "JSON",
                "code": "[{\"op\":\"replace\",\"path\":\"/status\",\"value\":\"published\"}]",
                "output": "Updates only /status instead of resending the whole document.",
                "lineByLine": [
                  "Line 1 (`[{\"op\":\"replace\",\"path\":\"/status\",\"value\":\"published\"}]`): Executes a core JSON step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Saves bandwidth and avoids overwriting concurrent edits to other fields."
                ]
              }
            ],
            "useCases": [
              "Applying JSONPatch & Partial Updates in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Sending full objects to PATCH endpoints unnecessarily. Fix: Use JSON Merge Patch (RFC 7396) for simple partial updates."
            ],
            "bestPractices": [
              "Use JSON Merge Patch (RFC 7396) for simple partial updates."
            ],
            "recap": "JSONPatch & Partial Updates lets you express minimal updates cleanly in patch payloads in JSON. Key rule to remember: Use JSON Merge Patch (RFC 7396) for simple partial updates.",
            "practice": "HTTP method paired with partial JSON updates?",
            "solution": "PATCH"
          }
        ],
        "practicalTask": {
          "title": "JSONPatch & Partial Updates Practice",
          "goal": "Experiment with JSONPatch & Partial Updates in JSON.",
          "steps": [
            "Read the lesson overview and trace how JSONPatch & Partial Updates behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "[{\"op\":\"replace\",\"path\":\"/status\",\"value\":\"published\"}]",
          "expected": "Updates only /status instead of resending the whole document."
        },
        "quiz": [
          {
            "q": "In JSON (JSONPatch & Partial Updates), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use JSON Merge Patch (RFC 7396) for simple partial updates.",
              "Sending full objects to PATCH endpoints unnecessarily.",
              "Skip testing edge cases and assume defaults handle JSONPatch & Partial Updates",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use JSON Merge Patch (RFC 7396) for simple partial updates."
          }
        ]
      },
      {
        "title": "10. JSONC & Config Files (tsconfig, VS Code)",
        "summary": "Understand JSON with Comments (.jsonc) vs strict JSON.",
        "lessons": [
          {
            "title": "JSONC & Config Files (tsconfig, VS Code)",
            "overview": "Understand JSON with Comments (.jsonc) vs strict JSON.",
            "why": "JSONC & Config Files (tsconfig, VS Code) is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: package.json rejects comments, while VS Code settings.json allows JSONC.",
            "steps": [
              "Start with the core goal: Understand JSON with Comments (.jsonc) vs strict JSON.",
              "Study the standard syntax pattern (`// Strict JSON forbids comments!`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Use JSON5/YAML or VS Code jsonc when comments are needed`).",
              "Avoid common pitfalls (Putting // comments inside package.json or API responses), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Strict JSON forbids comments!",
            "examples": [
              {
                "title": "JSONC & Config Files (tsconfig, VS Code) — Simple Example",
                "lang": "JSON",
                "code": "// Strict JSON forbids comments!\nconsole.log('Use JSON5/YAML or VS Code jsonc when comments are needed');",
                "output": "Use JSON5/YAML or VS Code jsonc when comments are needed",
                "lineByLine": [
                  "Line 1 (Comment): Strict JSON forbids comments!",
                  "Line 2 (`console.log('Use JSON5/YAML or VS Code jsonc when comments are needed');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: package.json rejects comments, while VS Code settings.json allows JSONC."
                ]
              }
            ],
            "useCases": [
              "Applying JSONC & Config Files (tsconfig, VS Code) in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Putting // comments inside package.json or API responses. Fix: Validate strict JSON configs in CI."
            ],
            "bestPractices": [
              "Validate strict JSON configs in CI."
            ],
            "recap": "JSONC & Config Files (tsconfig, VS Code) lets you understand json with comments (.jsonc) vs strict json in JSON. Key rule to remember: Validate strict JSON configs in CI.",
            "practice": "Are // comments valid in standard RFC 8259 JSON?",
            "solution": "No"
          }
        ],
        "practicalTask": {
          "title": "JSONC & Config Files (tsconfig, VS Code) Practice",
          "goal": "Experiment with JSONC & Config Files (tsconfig, VS Code) in JSON.",
          "steps": [
            "Read the lesson overview and trace how JSONC & Config Files (tsconfig, VS Code) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Strict JSON forbids comments!\nconsole.log('Use JSON5/YAML or VS Code jsonc when comments are needed');",
          "expected": "Use JSON5/YAML or VS Code jsonc when comments are needed"
        },
        "quiz": [
          {
            "q": "In JSON (JSONC & Config Files (tsconfig, VS Code)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Validate strict JSON configs in CI.",
              "Putting // comments inside package.json or API responses.",
              "Skip testing edge cases and assume defaults handle JSONC & Config Files (tsconfig, VS Code)",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Validate strict JSON configs in CI."
          }
        ]
      },
      {
        "title": "11. JSON vs YAML vs XML vs CSV",
        "summary": "Pick the right format for APIs, configs, and spreadsheets.",
        "lessons": [
          {
            "title": "JSON vs YAML vs XML vs CSV",
            "overview": "Pick the right format for APIs, configs, and spreadsheets.",
            "why": "JSON vs YAML vs XML vs CSV is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: JSON excels at nested API payloads; CSV excels at flat spreadsheets.",
            "steps": [
              "Start with the core goal: Pick the right format for APIs, configs, and spreadsheets.",
              "Study the standard syntax pattern (`console.log('APIs -> JSON | Configs -> YAML/TOML | Tables -> CSV');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`APIs -> JSON | Configs -> YAML/TOML | Tables -> CSV`).",
              "Avoid common pitfalls (Forcing deeply nested trees into CSV columns), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('APIs -> JSON | Configs -> YAML/TOML | Tables -> CSV');",
            "examples": [
              {
                "title": "JSON vs YAML vs XML vs CSV — Simple Example",
                "lang": "JSON",
                "code": "console.log('APIs -> JSON | Configs -> YAML/TOML | Tables -> CSV');",
                "output": "APIs -> JSON | Configs -> YAML/TOML | Tables -> CSV",
                "lineByLine": [
                  "Line 1 (`console.log('APIs -> JSON | Configs -> YAML/TOML | Tables -> CSV');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: JSON excels at nested API payloads; CSV excels at flat spreadsheets."
                ]
              }
            ],
            "useCases": [
              "Applying JSON vs YAML vs XML vs CSV in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Forcing deeply nested trees into CSV columns. Fix: Avoid XML unless required by enterprise/SVG/RSS specs."
            ],
            "bestPractices": [
              "Avoid XML unless required by enterprise/SVG/RSS specs."
            ],
            "recap": "JSON vs YAML vs XML vs CSV lets you pick the right format for apis, configs, and spreadsheets in JSON. Key rule to remember: Avoid XML unless required by enterprise/SVG/RSS specs.",
            "practice": "Best lightweight format for nested web APIs?",
            "solution": "JSON"
          }
        ],
        "practicalTask": {
          "title": "JSON vs YAML vs XML vs CSV Practice",
          "goal": "Experiment with JSON vs YAML vs XML vs CSV in JSON.",
          "steps": [
            "Read the lesson overview and trace how JSON vs YAML vs XML vs CSV behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('APIs -> JSON | Configs -> YAML/TOML | Tables -> CSV');",
          "expected": "APIs -> JSON | Configs -> YAML/TOML | Tables -> CSV"
        },
        "quiz": [
          {
            "q": "In JSON (JSON vs YAML vs XML vs CSV), which practice should you follow to avoid common mistakes?",
            "options": [
              "Avoid XML unless required by enterprise/SVG/RSS specs.",
              "Forcing deeply nested trees into CSV columns.",
              "Skip testing edge cases and assume defaults handle JSON vs YAML vs XML vs CSV",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Avoid XML unless required by enterprise/SVG/RSS specs."
          }
        ]
      },
      {
        "title": "12. Querying JSON with jq & SQL JSONB",
        "summary": "Filter JSON from the command line using jq or PostgreSQL JSONB.",
        "lessons": [
          {
            "title": "Querying JSON with jq & SQL JSONB",
            "overview": "Filter JSON from the command line using jq or PostgreSQL JSONB.",
            "why": "Querying JSON with jq & SQL JSONB is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Saves writing throwaway scripts when inspecting API responses.",
            "steps": [
              "Start with the core goal: Filter JSON from the command line using jq or PostgreSQL JSONB.",
              "Study the standard syntax pattern (`// jq '.[] | select(.active == true) | .name' users.json`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`jq slices JSON streams in seconds`).",
              "Avoid common pitfalls (Manually scrolling 5,000-line JSON dumps), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// jq '.[] | select(.active == true) | .name' users.json",
            "examples": [
              {
                "title": "Querying JSON with jq & SQL JSONB — Simple Example",
                "lang": "JSON",
                "code": "// jq '.[] | select(.active == true) | .name' users.json\nconsole.log('jq slices JSON streams in seconds');",
                "output": "jq slices JSON streams in seconds",
                "lineByLine": [
                  "Line 1 (Comment): jq '.[] | select(.active == true) | .name' users.json",
                  "Line 2 (`console.log('jq slices JSON streams in seconds');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Saves writing throwaway scripts when inspecting API responses."
                ]
              }
            ],
            "useCases": [
              "Applying Querying JSON with jq & SQL JSONB in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Manually scrolling 5,000-line JSON dumps. Fix: Pipe curl output straight into jq '.' for colored formatting."
            ],
            "bestPractices": [
              "Pipe curl output straight into jq '.' for colored formatting."
            ],
            "recap": "Querying JSON with jq & SQL JSONB lets you filter json from the command line using jq or postgresql jsonb in JSON. Key rule to remember: Pipe curl output straight into jq '.' for colored formatting.",
            "practice": "Command-line tool for filtering JSON?",
            "solution": "jq"
          }
        ],
        "practicalTask": {
          "title": "Querying JSON with jq & SQL JSONB Practice",
          "goal": "Experiment with Querying JSON with jq & SQL JSONB in JSON.",
          "steps": [
            "Read the lesson overview and trace how Querying JSON with jq & SQL JSONB behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// jq '.[] | select(.active == true) | .name' users.json\nconsole.log('jq slices JSON streams in seconds');",
          "expected": "jq slices JSON streams in seconds"
        },
        "quiz": [
          {
            "q": "In JSON (Querying JSON with jq & SQL JSONB), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pipe curl output straight into jq '.' for colored formatting.",
              "Manually scrolling 5,000-line JSON dumps.",
              "Skip testing edge cases and assume defaults handle Querying JSON with jq & SQL JSONB",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pipe curl output straight into jq '.' for colored formatting."
          }
        ]
      },
      {
        "title": "13. Security: Prototype Pollution & XSS",
        "summary": "Never inject raw JSON into HTML or assign __proto__ keys.",
        "lessons": [
          {
            "title": "Security: Prototype Pollution & XSS",
            "overview": "Never inject raw JSON into HTML or assign __proto__ keys.",
            "why": "Security: Prototype Pollution & XSS is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prevents XSS even when JSON originates from your own DB.",
            "steps": [
              "Start with the core goal: Never inject raw JSON into HTML or assign __proto__ keys.",
              "Study the standard syntax pattern (`const clean = JSON.parse('{\"name\":\"<img src=x>\"}');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Safely renders literal text without executing HTML.`).",
              "Avoid common pitfalls (Inserting JSON strings into <script> tags unescaped), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const clean = JSON.parse('{\"name\":\"<img src=x>\"}');",
            "examples": [
              {
                "title": "Security: Prototype Pollution & XSS — Simple Example",
                "lang": "JSON",
                "code": "const clean = JSON.parse('{\"name\":\"<img src=x>\"}');\n// Always use el.textContent = clean.name",
                "output": "Safely renders literal text without executing HTML.",
                "lineByLine": [
                  "Line 1 (`const clean = JSON.parse('{\"name\":\"<img src=x>\"}');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (Comment): Always use el.textContent = clean.name",
                  "Key takeaway: Prevents XSS even when JSON originates from your own DB."
                ]
              }
            ],
            "useCases": [
              "Applying Security: Prototype Pollution & XSS in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Inserting JSON strings into <script> tags unescaped. Fix: Use textContent or React JSX auto-escaping."
            ],
            "bestPractices": [
              "Use textContent or React JSX auto-escaping."
            ],
            "recap": "Security: Prototype Pollution & XSS lets you never inject raw json into html or assign __proto__ keys in JSON. Key rule to remember: Use textContent or React JSX auto-escaping.",
            "practice": "Safe DOM property for rendering JSON string text?",
            "solution": "element.textContent"
          }
        ],
        "practicalTask": {
          "title": "Security: Prototype Pollution & XSS Practice",
          "goal": "Experiment with Security: Prototype Pollution & XSS in JSON.",
          "steps": [
            "Read the lesson overview and trace how Security: Prototype Pollution & XSS behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const clean = JSON.parse('{\"name\":\"<img src=x>\"}');\n// Always use el.textContent = clean.name",
          "expected": "Safely renders literal text without executing HTML."
        },
        "quiz": [
          {
            "q": "In JSON (Security: Prototype Pollution & XSS), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use textContent or React JSX auto-escaping.",
              "Inserting JSON strings into <script> tags unescaped.",
              "Skip testing edge cases and assume defaults handle Security: Prototype Pollution & XSS",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use textContent or React JSX auto-escaping."
          }
        ]
      },
      {
        "title": "14. Compression & Payload Optimization",
        "summary": "Keep API JSON lean with pagination, gzip/Brotli, and field selection.",
        "lessons": [
          {
            "title": "Compression & Payload Optimization",
            "overview": "Keep API JSON lean with pagination, gzip/Brotli, and field selection.",
            "why": "Compression & Payload Optimization is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Smaller JSON payloads load faster on 3G/4G mobile networks.",
            "steps": [
              "Start with the core goal: Keep API JSON lean with pagination, gzip/Brotli, and field selection.",
              "Study the standard syntax pattern (`console.log('Use short clear keys + pagination limits');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Use short clear keys + pagination limits`).",
              "Avoid common pitfalls (Returning 2MB of unused nested arrays on list endpoints), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Use short clear keys + pagination limits');",
            "examples": [
              {
                "title": "Compression & Payload Optimization — Simple Example",
                "lang": "JSON",
                "code": "console.log('Use short clear keys + pagination limits');",
                "output": "Use short clear keys + pagination limits",
                "lineByLine": [
                  "Line 1 (`console.log('Use short clear keys + pagination limits');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Smaller JSON payloads load faster on 3G/4G mobile networks."
                ]
              }
            ],
            "useCases": [
              "Applying Compression & Payload Optimization in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Returning 2MB of unused nested arrays on list endpoints. Fix: Enable gzip/Brotli compression on your HTTP server."
            ],
            "bestPractices": [
              "Enable gzip/Brotli compression on your HTTP server."
            ],
            "recap": "Compression & Payload Optimization lets you keep api json lean with pagination, gzip/brotli, and field selection in JSON. Key rule to remember: Enable gzip/Brotli compression on your HTTP server.",
            "practice": "Why paginate JSON list endpoints?",
            "solution": "Keeps payload size and latency predictable."
          }
        ],
        "practicalTask": {
          "title": "Compression & Payload Optimization Practice",
          "goal": "Experiment with Compression & Payload Optimization in JSON.",
          "steps": [
            "Read the lesson overview and trace how Compression & Payload Optimization behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Use short clear keys + pagination limits');",
          "expected": "Use short clear keys + pagination limits"
        },
        "quiz": [
          {
            "q": "In JSON (Compression & Payload Optimization), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable gzip/Brotli compression on your HTTP server.",
              "Returning 2MB of unused nested arrays on list endpoints.",
              "Skip testing edge cases and assume defaults handle Compression & Payload Optimization",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable gzip/Brotli compression on your HTTP server."
          }
        ]
      },
      {
        "title": "15. Testing & Mocking JSON APIs",
        "summary": "Create realistic JSON fixtures and verify edge cases.",
        "lessons": [
          {
            "title": "Testing & Mocking JSON APIs",
            "overview": "Create realistic JSON fixtures and verify edge cases.",
            "why": "Testing & Mocking JSON APIs is an essential building block in JSON. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Testing empty arrays, nulls, and missing optional fields prevents UI crashes.",
            "steps": [
              "Start with the core goal: Create realistic JSON fixtures and verify edge cases.",
              "Study the standard syntax pattern (`const fixture = { users: [], meta: { total: 0 } };`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true`).",
              "Avoid common pitfalls (Testing only with 1 idealized sample JSON payload), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const fixture = { users: [], meta: { total: 0 } };",
            "examples": [
              {
                "title": "Testing & Mocking JSON APIs — Simple Example",
                "lang": "JSON",
                "code": "const fixture = { users: [], meta: { total: 0 } };\nconsole.log(Array.isArray(fixture.users));",
                "output": "true",
                "lineByLine": [
                  "Line 1 (`const fixture = { users: [], meta: { total: 0 } };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(Array.isArray(fixture.users));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Testing empty arrays, nulls, and missing optional fields prevents UI crashes."
                ]
              }
            ],
            "useCases": [
              "Applying Testing & Mocking JSON APIs in day-to-day JSON development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Testing only with 1 idealized sample JSON payload. Fix: Include empty, long-text, and special-character JSON test fixtures."
            ],
            "bestPractices": [
              "Include empty, long-text, and special-character JSON test fixtures."
            ],
            "recap": "Testing & Mocking JSON APIs lets you create realistic json fixtures and verify edge cases in JSON. Key rule to remember: Include empty, long-text, and special-character JSON test fixtures.",
            "practice": "Verify response Content-Type header for JSON.",
            "solution": "application/json"
          }
        ],
        "practicalTask": {
          "title": "Testing & Mocking JSON APIs Practice",
          "goal": "Experiment with Testing & Mocking JSON APIs in JSON.",
          "steps": [
            "Read the lesson overview and trace how Testing & Mocking JSON APIs behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const fixture = { users: [], meta: { total: 0 } };\nconsole.log(Array.isArray(fixture.users));",
          "expected": "true"
        },
        "quiz": [
          {
            "q": "In JSON (Testing & Mocking JSON APIs), which practice should you follow to avoid common mistakes?",
            "options": [
              "Include empty, long-text, and special-character JSON test fixtures.",
              "Testing only with 1 idealized sample JSON payload.",
              "Skip testing edge cases and assume defaults handle Testing & Mocking JSON APIs",
              "Copy code blindly without checking JSON output or types"
            ],
            "answer": 0,
            "explain": "Correct! Include empty, long-text, and special-character JSON test fixtures."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "JSON Config Validator Tool",
        "difficulty": "Beginner",
        "description": "Build a browser validator checking JSON syntax and pretty-printing valid payloads.",
        "skills": [
          "JSON.parse",
          "JSON.stringify",
          "Error Handling"
        ],
        "requirements": [
          "Highlight exact SyntaxError message.",
          "Format valid JSON with 2-space indent."
        ],
        "setup": "Runs directly in Techspace Web Playground.",
        "plan": [
          "Read textarea input.",
          "Try JSON.parse and stringify(val, null, 2).",
          "Display clear error banner on catch."
        ],
        "starterCode": "const pretty = JSON.stringify(JSON.parse(input), null, 2);",
        "explanation": "Zero dependencies needed—browser native JSON handles validation.",
        "expectedResult": "Instant JSON formatter and validator.",
        "extensions": [
          "Add key-sorting option."
        ]
      }
    ]
  },
  "xml": {
    "id": "xml",
    "title": "XML",
    "category": "Backend Development",
    "difficulty": "Beginner",
    "intro": "XML (eXtensible Markup Language) is a hierarchical markup format widely used in SOAP APIs, SVG graphics, RSS feeds, Android layouts, and Maven configs.",
    "prerequisites": [
      "Basic tag syntax"
    ],
    "outcomes": [
      "Write well-formed XML with proper prolog, root element, and escaping",
      "Use attributes vs child elements cleanly",
      "Parse XML with DOMParser"
    ],
    "modules": [
      {
        "title": "1. XML Fundamentals & Well-Formed Rules",
        "summary": "Understand single-root tags, case sensitivity, and entity escaping.",
        "lessons": [
          {
            "title": "XML Rules, Entities & DOMParser",
            "overview": "Every XML document must have a single root element, matching case-sensitive closing tags, and escaped special characters (&lt;, &amp;).",
            "why": "Enterprise integrations, SVG icons, pom.xml, and Android XML layouts rely on strict XML parsing.",
            "steps": [
              "Start with <?xml version=\"1.0\" encoding=\"UTF-8\"?>.",
              "Wrap everything in one root tag.",
              "Escape <, >, & with &lt;, &gt;, &amp;."
            ],
            "syntax": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<catalog><course id=\"1\">XML</course></catalog>",
            "examples": [
              {
                "title": "Parsing XML in Browser JS",
                "lang": "JavaScript + XML",
                "code": "const xml = `<books><book id=\"101\"><title>Clean Code</title></book></books>`;\nconst doc = new DOMParser().parseFromString(xml, 'application/xml');\nconsole.log(doc.querySelector('book title').textContent);",
                "output": "Clean Code",
                "lineByLine": [
                  "Line 1 (`const xml = `<books><book id=\"101\"><title>Clean Code</title></book></books>`;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const doc = new DOMParser().parseFromString(xml, 'application/xml');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(doc.querySelector('book title').textContent);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: DOMParser converts XML text into a queryable DOM tree."
                ]
              }
            ],
            "useCases": [
              "SVG vector graphics",
              "RSS/Atom feeds and sitemaps.xml",
              "Java Maven & Android UI XML"
            ],
            "commonErrors": [
              "Unescaped '&' inside text content causing XML parse failure. Fix: Use CDATA sections for blocks containing many < or & characters."
            ],
            "bestPractices": [
              "Use CDATA sections for blocks containing many < or & characters."
            ],
            "recap": "XML enforces strict single-root, case-sensitive nesting for structured interchange.",
            "practice": "Write a well-formed XML <student> record with <name> and <gpa>.",
            "solution": "<?xml version=\"1.0\" encoding=\"UTF-8\"?><student id=\"1\"><name>Asha</name><gpa>9.1</gpa></student>"
          }
        ],
        "practicalTask": {
          "title": "XML Fundamentals & Well-Formed Rules Mini-Task",
          "goal": "Practice XML Fundamentals & Well-Formed Rules in XML.",
          "steps": [
            "Read the lesson overview and trace how XML Rules, Entities & DOMParser behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const xml = `<books><book id=\"101\"><title>Clean Code</title></book></books>`;\nconst doc = new DOMParser().parseFromString(xml, 'application/xml');\nconsole.log(doc.querySelector('book title').textContent);",
          "expected": "Clean Code"
        },
        "quiz": [
          {
            "q": "In XML (XML Fundamentals & Well-Formed Rules), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use CDATA sections for blocks containing many < or & characters.",
              "Unescaped '&' inside text content causing XML parse failure.",
              "Skip testing edge cases and assume defaults handle XML Fundamentals & Well-Formed Rules",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use CDATA sections for blocks containing many < or & characters."
          }
        ]
      },
      {
        "title": "2. Attributes vs Child Elements",
        "summary": "Decide cleanly when to store data in attributes vs nested tags.",
        "lessons": [
          {
            "title": "Attributes vs Child Elements",
            "overview": "Decide cleanly when to store data in attributes vs nested tags.",
            "why": "Attributes vs Child Elements is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Attributes work well for IDs/flags; elements work well for multi-value or long text.",
            "steps": [
              "Start with the core goal: Decide cleanly when to store data in attributes vs nested tags.",
              "Study the standard syntax pattern (`<course id=\"101\" lang=\"en\"><title>XML</title></course>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Uses id attribute for metadata and <title> child for text content.`).",
              "Avoid common pitfalls (Putting huge multi-line paragraphs inside attributes), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<course id=\"101\" lang=\"en\"><title>XML</title></course>",
            "examples": [
              {
                "title": "Attributes vs Child Elements — Simple Example",
                "lang": "XML",
                "code": "<course id=\"101\" lang=\"en\"><title>XML</title></course>",
                "output": "Uses id attribute for metadata and <title> child for text content.",
                "lineByLine": [
                  "Line 1 (`<course id=\"101\" lang=\"en\"><title>XML</title></course>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Attributes work well for IDs/flags; elements work well for multi-value or long text."
                ]
              }
            ],
            "useCases": [
              "Applying Attributes vs Child Elements in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Putting huge multi-line paragraphs inside attributes. Fix: Keep attributes atomic and short."
            ],
            "bestPractices": [
              "Keep attributes atomic and short."
            ],
            "recap": "Attributes vs Child Elements lets you decide cleanly when to store data in attributes vs nested tags in XML. Key rule to remember: Keep attributes atomic and short.",
            "practice": "Rewrite <book title='SQL'/> using a child element.",
            "solution": "<book><title>SQL</title></book>"
          }
        ],
        "practicalTask": {
          "title": "Attributes vs Child Elements Practice",
          "goal": "Experiment with Attributes vs Child Elements in XML.",
          "steps": [
            "Read the lesson overview and trace how Attributes vs Child Elements behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<course id=\"101\" lang=\"en\"><title>XML</title></course>",
          "expected": "Uses id attribute for metadata and <title> child for text content."
        },
        "quiz": [
          {
            "q": "In XML (Attributes vs Child Elements), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep attributes atomic and short.",
              "Putting huge multi-line paragraphs inside attributes.",
              "Skip testing edge cases and assume defaults handle Attributes vs Child Elements",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep attributes atomic and short."
          }
        ]
      },
      {
        "title": "3. Character Entities & CDATA Sections",
        "summary": "Include literal <, >, and & safely inside XML text.",
        "lessons": [
          {
            "title": "Character Entities & CDATA Sections",
            "overview": "Include literal <, >, and & safely inside XML text.",
            "why": "Character Entities & CDATA Sections is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Ideal for embedding code snippets or HTML inside RSS feeds.",
            "steps": [
              "Start with the core goal: Include literal <, >, and & safely inside XML text.",
              "Study the standard syntax pattern (`<code_sample><![CDATA[if (a < b && c > 0) {}]]></code_sample>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Preserves < and && verbatim inside XML without escaping every symbol.`).",
              "Avoid common pitfalls (Leaving raw '&' unescaped outside CDATA (breaks XML parsers!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<code_sample><![CDATA[if (a < b && c > 0) {}]]></code_sample>",
            "examples": [
              {
                "title": "Character Entities & CDATA Sections — Simple Example",
                "lang": "XML",
                "code": "<code_sample><![CDATA[if (a < b && c > 0) {}]]></code_sample>",
                "output": "Preserves < and && verbatim inside XML without escaping every symbol.",
                "lineByLine": [
                  "Line 1 (`<code_sample><![CDATA[if (a < b && c > 0) {}]]></code_sample>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Ideal for embedding code snippets or HTML inside RSS feeds."
                ]
              }
            ],
            "useCases": [
              "Applying Character Entities & CDATA Sections in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Leaving raw '&' unescaped outside CDATA (breaks XML parsers!). Fix: Escape & as &amp; and < as &lt; in regular text."
            ],
            "bestPractices": [
              "Escape & as &amp; and < as &lt; in regular text."
            ],
            "recap": "Character Entities & CDATA Sections lets you include literal <, >, and & safely inside xml text in XML. Key rule to remember: Escape & as &amp; and < as &lt; in regular text.",
            "practice": "Escape 'A & B' for XML text.",
            "solution": "A &amp; B"
          }
        ],
        "practicalTask": {
          "title": "Character Entities & CDATA Sections Practice",
          "goal": "Experiment with Character Entities & CDATA Sections in XML.",
          "steps": [
            "Read the lesson overview and trace how Character Entities & CDATA Sections behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<code_sample><![CDATA[if (a < b && c > 0) {}]]></code_sample>",
          "expected": "Preserves < and && verbatim inside XML without escaping every symbol."
        },
        "quiz": [
          {
            "q": "In XML (Character Entities & CDATA Sections), which practice should you follow to avoid common mistakes?",
            "options": [
              "Escape & as &amp; and < as &lt; in regular text.",
              "Leaving raw '&' unescaped outside CDATA (breaks XML parsers!).",
              "Skip testing edge cases and assume defaults handle Character Entities & CDATA Sections",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Escape & as &amp; and < as &lt; in regular text."
          }
        ]
      },
      {
        "title": "4. XML Namespaces (xmlns)",
        "summary": "Prevent tag name collisions when mixing SVG, XHTML, or SOAP.",
        "lessons": [
          {
            "title": "XML Namespaces (xmlns)",
            "overview": "Prevent tag name collisions when mixing SVG, XHTML, or SOAP.",
            "why": "XML Namespaces (xmlns) is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Allows RSS/Atom feeds to embed custom extensions without conflict.",
            "steps": [
              "Start with the core goal: Prevent tag name collisions when mixing SVG, XHTML, or SOAP.",
              "Study the standard syntax pattern (`<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"></svg>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Binds <svg> and child shapes to the official W3C SVG namespace.`).",
              "Avoid common pitfalls (Copying SVG snippets without xmlns when saving standalone .svg files), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"></svg>",
            "examples": [
              {
                "title": "XML Namespaces (xmlns) — Simple Example",
                "lang": "XML",
                "code": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"></svg>",
                "output": "Binds <svg> and child shapes to the official W3C SVG namespace.",
                "lineByLine": [
                  "Line 1 (`<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"></svg>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Allows RSS/Atom feeds to embed custom extensions without conflict."
                ]
              }
            ],
            "useCases": [
              "Applying XML Namespaces (xmlns) in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Copying SVG snippets without xmlns when saving standalone .svg files. Fix: Declare default xmlns on the root element cleanly."
            ],
            "bestPractices": [
              "Declare default xmlns on the root element cleanly."
            ],
            "recap": "XML Namespaces (xmlns) lets you prevent tag name collisions when mixing svg, xhtml, or soap in XML. Key rule to remember: Declare default xmlns on the root element cleanly.",
            "practice": "Attribute declaring an XML namespace?",
            "solution": "xmlns"
          }
        ],
        "practicalTask": {
          "title": "XML Namespaces (xmlns) Practice",
          "goal": "Experiment with XML Namespaces (xmlns) in XML.",
          "steps": [
            "Read the lesson overview and trace how XML Namespaces (xmlns) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"></svg>",
          "expected": "Binds <svg> and child shapes to the official W3C SVG namespace."
        },
        "quiz": [
          {
            "q": "In XML (XML Namespaces (xmlns)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Declare default xmlns on the root element cleanly.",
              "Copying SVG snippets without xmlns when saving standalone .svg files.",
              "Skip testing edge cases and assume defaults handle XML Namespaces (xmlns)",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Declare default xmlns on the root element cleanly."
          }
        ]
      },
      {
        "title": "5. XSD Schema Validation",
        "summary": "Enforce strict XML element types, order, and counts using XSD.",
        "lessons": [
          {
            "title": "XSD Schema Validation",
            "overview": "Enforce strict XML element types, order, and counts using XSD.",
            "why": "XSD Schema Validation is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Banking, healthcare (HL7), and invoicing systems rely on XSD contracts.",
            "steps": [
              "Start with the core goal: Enforce strict XML element types, order, and counts using XSD.",
              "Study the standard syntax pattern (`<xs:element name=\"age\" type=\"xs:integer\"/>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Rejects non-integer <age> values at validation time.`).",
              "Avoid common pitfalls (Assuming well-formed XML automatically matches business rules), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<xs:element name=\"age\" type=\"xs:integer\"/>",
            "examples": [
              {
                "title": "XSD Schema Validation — Simple Example",
                "lang": "XML",
                "code": "<xs:element name=\"age\" type=\"xs:integer\"/>",
                "output": "Rejects non-integer <age> values at validation time.",
                "lineByLine": [
                  "Line 1 (`<xs:element name=\"age\" type=\"xs:integer\"/>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Banking, healthcare (HL7), and invoicing systems rely on XSD contracts."
                ]
              }
            ],
            "useCases": [
              "Applying XSD Schema Validation in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Assuming well-formed XML automatically matches business rules. Fix: Validate incoming XML partners' feeds against XSD before processing."
            ],
            "bestPractices": [
              "Validate incoming XML partners' feeds against XSD before processing."
            ],
            "recap": "XSD Schema Validation lets you enforce strict xml element types, order, and counts using xsd in XML. Key rule to remember: Validate incoming XML partners' feeds against XSD before processing.",
            "practice": "What does XSD validate beyond well-formedness?",
            "solution": "Data types, required elements, and structure."
          }
        ],
        "practicalTask": {
          "title": "XSD Schema Validation Practice",
          "goal": "Experiment with XSD Schema Validation in XML.",
          "steps": [
            "Read the lesson overview and trace how XSD Schema Validation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<xs:element name=\"age\" type=\"xs:integer\"/>",
          "expected": "Rejects non-integer <age> values at validation time."
        },
        "quiz": [
          {
            "q": "In XML (XSD Schema Validation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Validate incoming XML partners' feeds against XSD before processing.",
              "Assuming well-formed XML automatically matches business rules.",
              "Skip testing edge cases and assume defaults handle XSD Schema Validation",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Validate incoming XML partners' feeds against XSD before processing."
          }
        ]
      },
      {
        "title": "6. DTD (Document Type Definition) Overview",
        "summary": "Recognize legacy <!DOCTYPE> declarations and prevent XXE attacks.",
        "lessons": [
          {
            "title": "DTD (Document Type Definition) Overview",
            "overview": "Recognize legacy <!DOCTYPE> declarations and prevent XXE attacks.",
            "why": "DTD (Document Type Definition) Overview is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Untrusted DTD external entities can read local server files (XXE vulnerability).",
            "steps": [
              "Start with the core goal: Recognize legacy <!DOCTYPE> declarations and prevent XXE attacks.",
              "Study the standard syntax pattern (`// SECURITY: Always disable external entities (XXE) in XML parsers!`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Disable DTD / external entities for untrusted XML`).",
              "Avoid common pitfalls (Parsing user-uploaded XML with default insecure external entity resolution enabled), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// SECURITY: Always disable external entities (XXE) in XML parsers!",
            "examples": [
              {
                "title": "DTD (Document Type Definition) Overview — Simple Example",
                "lang": "XML",
                "code": "// SECURITY: Always disable external entities (XXE) in XML parsers!\nconsole.log('Disable DTD / external entities for untrusted XML');",
                "output": "Disable DTD / external entities for untrusted XML",
                "lineByLine": [
                  "Line 1 (Comment): SECURITY: Always disable external entities (XXE) in XML parsers!",
                  "Line 2 (`console.log('Disable DTD / external entities for untrusted XML');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Untrusted DTD external entities can read local server files (XXE vulnerability)."
                ]
              }
            ],
            "useCases": [
              "Applying DTD (Document Type Definition) Overview in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Parsing user-uploaded XML with default insecure external entity resolution enabled. Fix: Configure parsers with defusedxml (Python) or disallow-doctype-decl."
            ],
            "bestPractices": [
              "Configure parsers with defusedxml (Python) or disallow-doctype-decl."
            ],
            "recap": "DTD (Document Type Definition) Overview lets you recognize legacy <!doctype> declarations and prevent xxe attacks in XML. Key rule to remember: Configure parsers with defusedxml (Python) or disallow-doctype-decl.",
            "practice": "Which Python library defends against XXE attacks?",
            "solution": "defusedxml"
          }
        ],
        "practicalTask": {
          "title": "DTD (Document Type Definition) Overview Practice",
          "goal": "Experiment with DTD (Document Type Definition) Overview in XML.",
          "steps": [
            "Read the lesson overview and trace how DTD (Document Type Definition) Overview behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// SECURITY: Always disable external entities (XXE) in XML parsers!\nconsole.log('Disable DTD / external entities for untrusted XML');",
          "expected": "Disable DTD / external entities for untrusted XML"
        },
        "quiz": [
          {
            "q": "In XML (DTD (Document Type Definition) Overview), which practice should you follow to avoid common mistakes?",
            "options": [
              "Configure parsers with defusedxml (Python) or disallow-doctype-decl.",
              "Parsing user-uploaded XML with default insecure external entity resolution enabled.",
              "Skip testing edge cases and assume defaults handle DTD (Document Type Definition) Overview",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Configure parsers with defusedxml (Python) or disallow-doctype-decl."
          }
        ]
      },
      {
        "title": "7. Querying XML with XPath",
        "summary": "Select exact nodes cleanly using path expressions like //book[@id='1'].",
        "lessons": [
          {
            "title": "Querying XML with XPath",
            "overview": "Select exact nodes cleanly using path expressions like //book[@id='1'].",
            "why": "Querying XML with XPath is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Finds deeply nested elements in 1 line without nested loops.",
            "steps": [
              "Start with the core goal: Select exact nodes cleanly using path expressions like //book[@id='1'].",
              "Study the standard syntax pattern (`// Expression: /catalog/book[price < 20]/title`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`XPath navigates XML trees concisely`).",
              "Avoid common pitfalls (Using fragile regex to extract XML tags instead of XPath/DOM), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Expression: /catalog/book[price < 20]/title",
            "examples": [
              {
                "title": "Querying XML with XPath — Simple Example",
                "lang": "XML",
                "code": "// Expression: /catalog/book[price < 20]/title\nconsole.log('XPath navigates XML trees concisely');",
                "output": "XPath navigates XML trees concisely",
                "lineByLine": [
                  "Line 1 (Comment): Expression: /catalog/book[price < 20]/title",
                  "Line 2 (`console.log('XPath navigates XML trees concisely');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Finds deeply nested elements in 1 line without nested loops."
                ]
              }
            ],
            "useCases": [
              "Applying Querying XML with XPath in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using fragile regex to extract XML tags instead of XPath/DOM."
            ],
            "bestPractices": [
              "Never parse XML with regular expressions—use an XML parser + XPath."
            ],
            "recap": "Querying XML with XPath lets you select exact nodes cleanly using path expressions like //book[@id='1'] in XML. Key rule to remember: Never parse XML with regular expressions—use an XML parser + XPath.",
            "practice": "XPath selecting all <title> elements anywhere?",
            "solution": "//title"
          }
        ],
        "practicalTask": {
          "title": "Querying XML with XPath Practice",
          "goal": "Experiment with Querying XML with XPath in XML.",
          "steps": [
            "Read the lesson overview and trace how Querying XML with XPath behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Expression: /catalog/book[price < 20]/title\nconsole.log('XPath navigates XML trees concisely');",
          "expected": "XPath navigates XML trees concisely"
        },
        "quiz": [
          {
            "q": "In XML (Querying XML with XPath), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never parse XML with regular expressions—use an XML parser + XPath.",
              "Using fragile regex to extract XML tags instead of XPath/DOM.",
              "Skip testing edge cases and assume defaults handle Querying XML with XPath",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never parse XML with regular expressions—use an XML parser + XPath."
          }
        ]
      },
      {
        "title": "8. Transforming XML with XSLT",
        "summary": "Convert XML data into HTML or another XML format declaratively.",
        "lessons": [
          {
            "title": "Transforming XML with XSLT",
            "overview": "Convert XML data into HTML or another XML format declaratively.",
            "why": "Transforming XML with XSLT is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Used in publishing, doc pipelines, and enterprise adapters.",
            "steps": [
              "Start with the core goal: Convert XML data into HTML or another XML format declaratively.",
              "Study the standard syntax pattern (`<xsl:value-of select=\"course/title\"/>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Outputs the text value of course/title in the transformed document.`).",
              "Avoid common pitfalls (Writing hard-to-maintain string templates to emit XML), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<xsl:value-of select=\"course/title\"/>",
            "examples": [
              {
                "title": "Transforming XML with XSLT — Simple Example",
                "lang": "XML",
                "code": "<xsl:value-of select=\"course/title\"/>",
                "output": "Outputs the text value of course/title in the transformed document.",
                "lineByLine": [
                  "Line 1 (`<xsl:value-of select=\"course/title\"/>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Used in publishing, doc pipelines, and enterprise adapters."
                ]
              }
            ],
            "useCases": [
              "Applying Transforming XML with XSLT in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Writing hard-to-maintain string templates to emit XML. Fix: Keep XSLT templates modular using <xsl:template match=...>."
            ],
            "bestPractices": [
              "Keep XSLT templates modular using <xsl:template match=...>."
            ],
            "recap": "Transforming XML with XSLT lets you convert xml data into html or another xml format declaratively in XML. Key rule to remember: Keep XSLT templates modular using <xsl:template match=...>.",
            "practice": "Purpose of XSLT?",
            "solution": "Transforming XML documents into HTML, text, or other XML."
          }
        ],
        "practicalTask": {
          "title": "Transforming XML with XSLT Practice",
          "goal": "Experiment with Transforming XML with XSLT in XML.",
          "steps": [
            "Read the lesson overview and trace how Transforming XML with XSLT behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<xsl:value-of select=\"course/title\"/>",
          "expected": "Outputs the text value of course/title in the transformed document."
        },
        "quiz": [
          {
            "q": "In XML (Transforming XML with XSLT), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep XSLT templates modular using <xsl:template match=...>.",
              "Writing hard-to-maintain string templates to emit XML.",
              "Skip testing edge cases and assume defaults handle Transforming XML with XSLT",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep XSLT templates modular using <xsl:template match=...>."
          }
        ]
      },
      {
        "title": "9. Parsing XML in JavaScript (DOMParser)",
        "summary": "Read XML strings natively in browser JavaScript.",
        "lessons": [
          {
            "title": "Parsing XML in JavaScript (DOMParser)",
            "overview": "Read XML strings natively in browser JavaScript.",
            "why": "Parsing XML in JavaScript (DOMParser) is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Built into every modern browser with CSS-style querySelector.",
            "steps": [
              "Start with the core goal: Read XML strings natively in browser JavaScript.",
              "Study the standard syntax pattern (`const doc = new DOMParser().parseFromString('<item><name>XML</name></item>', 'application/xml');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`XML`).",
              "Avoid common pitfalls (Checking for parse errors without inspecting doc.querySelector('parsererror')), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const doc = new DOMParser().parseFromString('<item><name>XML</name></item>', 'application/xml');",
            "examples": [
              {
                "title": "Parsing XML in JavaScript (DOMParser) — Simple Example",
                "lang": "XML",
                "code": "const doc = new DOMParser().parseFromString('<item><name>XML</name></item>', 'application/xml');\nconsole.log(doc.querySelector('name').textContent);",
                "output": "XML",
                "lineByLine": [
                  "Line 1 (`const doc = new DOMParser().parseFromString('<item><name>XML</name></item>', 'application/xml');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(doc.querySelector('name').textContent);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Built into every modern browser with CSS-style querySelector."
                ]
              }
            ],
            "useCases": [
              "Applying Parsing XML in JavaScript (DOMParser) in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Checking for parse errors without inspecting doc.querySelector('parsererror'). Fix: Always check for <parsererror> after DOMParser.parseFromString()."
            ],
            "bestPractices": [
              "Always check for <parsererror> after DOMParser.parseFromString()."
            ],
            "recap": "Parsing XML in JavaScript (DOMParser) lets you read xml strings natively in browser javascript in XML. Key rule to remember: Always check for <parsererror> after DOMParser.parseFromString().",
            "practice": "MIME type passed to DOMParser for XML?",
            "solution": "'application/xml'"
          }
        ],
        "practicalTask": {
          "title": "Parsing XML in JavaScript (DOMParser) Practice",
          "goal": "Experiment with Parsing XML in JavaScript (DOMParser) in XML.",
          "steps": [
            "Read the lesson overview and trace how Parsing XML in JavaScript (DOMParser) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const doc = new DOMParser().parseFromString('<item><name>XML</name></item>', 'application/xml');\nconsole.log(doc.querySelector('name').textContent);",
          "expected": "XML"
        },
        "quiz": [
          {
            "q": "In XML (Parsing XML in JavaScript (DOMParser)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always check for <parsererror> after DOMParser.parseFromString().",
              "Checking for parse errors without inspecting doc.querySelector('parsererror').",
              "Skip testing edge cases and assume defaults handle Parsing XML in JavaScript (DOMParser)",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always check for <parsererror> after DOMParser.parseFromString()."
          }
        ]
      },
      {
        "title": "10. Parsing XML Safely in Python",
        "summary": "Read XML using xml.etree.ElementTree (or defusedxml for untrusted input).",
        "lessons": [
          {
            "title": "Parsing XML Safely in Python",
            "overview": "Read XML using xml.etree.ElementTree (or defusedxml for untrusted input).",
            "why": "Parsing XML Safely in Python is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: ElementTree is built into Python's standard library.",
            "steps": [
              "Start with the core goal: Read XML using xml.etree.ElementTree (or defusedxml for untrusted input).",
              "Study the standard syntax pattern (`import xml.etree.ElementTree as ET`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha`).",
              "Avoid common pitfalls (Using stdlib ET on untrusted public uploads (prefer defusedxml)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import xml.etree.ElementTree as ET",
            "examples": [
              {
                "title": "Parsing XML Safely in Python — Simple Example",
                "lang": "XML",
                "code": "import xml.etree.ElementTree as ET\nroot = ET.fromstring('<user id=\"1\"><name>Asha</name></user>')\nprint(root.find('name').text)",
                "output": "Asha",
                "lineByLine": [
                  "Line 1 (`import xml.etree.ElementTree as ET`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`root = ET.fromstring('<user id=\"1\"><name>Asha</name></user>')`): Executes a core XML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print(root.find('name').text)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: ElementTree is built into Python's standard library."
                ]
              }
            ],
            "useCases": [
              "Applying Parsing XML Safely in Python in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using stdlib ET on untrusted public uploads (prefer defusedxml). Fix: Use root.findall('.//tag') for XPath-like nested search."
            ],
            "bestPractices": [
              "Use root.findall('.//tag') for XPath-like nested search."
            ],
            "recap": "Parsing XML Safely in Python lets you read xml using xml.etree.elementtree (or defusedxml for untrusted input) in XML. Key rule to remember: Use root.findall('.//tag') for XPath-like nested search.",
            "practice": "Access attribute 'id' on Element root.",
            "solution": "root.attrib['id']"
          }
        ],
        "practicalTask": {
          "title": "Parsing XML Safely in Python Practice",
          "goal": "Experiment with Parsing XML Safely in Python in XML.",
          "steps": [
            "Read the lesson overview and trace how Parsing XML Safely in Python behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import xml.etree.ElementTree as ET\nroot = ET.fromstring('<user id=\"1\"><name>Asha</name></user>')\nprint(root.find('name').text)",
          "expected": "Asha"
        },
        "quiz": [
          {
            "q": "In XML (Parsing XML Safely in Python), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use root.findall('.//tag') for XPath-like nested search.",
              "Using stdlib ET on untrusted public uploads (prefer defusedxml).",
              "Skip testing edge cases and assume defaults handle Parsing XML Safely in Python",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use root.findall('.//tag') for XPath-like nested search."
          }
        ]
      },
      {
        "title": "11. RSS & Atom Feeds",
        "summary": "Publish and parse syndication feeds using standard XML schemas.",
        "lessons": [
          {
            "title": "RSS & Atom Feeds",
            "overview": "Publish and parse syndication feeds using standard XML schemas.",
            "why": "RSS & Atom Feeds is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Blogs, podcasts, and changelogs still use RSS/Atom feeds widely.",
            "steps": [
              "Start with the core goal: Publish and parse syndication feeds using standard XML schemas.",
              "Study the standard syntax pattern (`<rss version=\"2.0\"><channel><title>Techspace</title></channel></rss>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Valid RSS 2.0 channel header.`).",
              "Avoid common pitfalls (Forgetting RFC-822 pubDate or ISO-8601 Atom updated timestamps), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<rss version=\"2.0\"><channel><title>Techspace</title></channel></rss>",
            "examples": [
              {
                "title": "RSS & Atom Feeds — Simple Example",
                "lang": "XML",
                "code": "<rss version=\"2.0\"><channel><title>Techspace</title></channel></rss>",
                "output": "Valid RSS 2.0 channel header.",
                "lineByLine": [
                  "Line 1 (`<rss version=\"2.0\"><channel><title>Techspace</title></channel></rss>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Blogs, podcasts, and changelogs still use RSS/Atom feeds widely."
                ]
              }
            ],
            "useCases": [
              "Applying RSS & Atom Feeds in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting RFC-822 pubDate or ISO-8601 Atom updated timestamps. Fix: Include <link> and <guid> on every <item>."
            ],
            "bestPractices": [
              "Include <link> and <guid> on every <item>."
            ],
            "recap": "RSS & Atom Feeds lets you publish and parse syndication feeds using standard xml schemas in XML. Key rule to remember: Include <link> and <guid> on every <item>.",
            "practice": "Root tag of an RSS 2.0 feed?",
            "solution": "<rss version=\"2.0\">"
          }
        ],
        "practicalTask": {
          "title": "RSS & Atom Feeds Practice",
          "goal": "Experiment with RSS & Atom Feeds in XML.",
          "steps": [
            "Read the lesson overview and trace how RSS & Atom Feeds behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<rss version=\"2.0\"><channel><title>Techspace</title></channel></rss>",
          "expected": "Valid RSS 2.0 channel header."
        },
        "quiz": [
          {
            "q": "In XML (RSS & Atom Feeds), which practice should you follow to avoid common mistakes?",
            "options": [
              "Include <link> and <guid> on every <item>.",
              "Forgetting RFC-822 pubDate or ISO-8601 Atom updated timestamps.",
              "Skip testing edge cases and assume defaults handle RSS & Atom Feeds",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Include <link> and <guid> on every <item>."
          }
        ]
      },
      {
        "title": "12. SVG & Sitemaps in Web Dev",
        "summary": "Author SEO sitemaps (sitemap.xml) and crisp inline SVG icons.",
        "lessons": [
          {
            "title": "SVG & Sitemaps in Web Dev",
            "overview": "Author SEO sitemaps (sitemap.xml) and crisp inline SVG icons.",
            "why": "SVG & Sitemaps in Web Dev is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: SVG is literally XML, so all XML rules apply to .svg files.",
            "steps": [
              "Start with the core goal: Author SEO sitemaps (sitemap.xml) and crisp inline SVG icons.",
              "Study the standard syntax pattern (`<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://example.com/</loc></url></urlset>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Guides search engine crawlers to every page.`).",
              "Avoid common pitfalls (Leaving unescaped & in query URLs inside sitemap.xml), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://example.com/</loc></url></urlset>",
            "examples": [
              {
                "title": "SVG & Sitemaps in Web Dev — Simple Example",
                "lang": "XML",
                "code": "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://example.com/</loc></url></urlset>",
                "output": "Guides search engine crawlers to every page.",
                "lineByLine": [
                  "Line 1 (`<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://example.com/</loc></url></urlset>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: SVG is literally XML, so all XML rules apply to .svg files."
                ]
              }
            ],
            "useCases": [
              "Applying SVG & Sitemaps in Web Dev in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Leaving unescaped & in query URLs inside sitemap.xml. Fix: Escape & as &amp; in <loc> URLs."
            ],
            "bestPractices": [
              "Escape & as &amp; in <loc> URLs."
            ],
            "recap": "SVG & Sitemaps in Web Dev lets you author seo sitemaps (sitemap.xml) and crisp inline svg icons in XML. Key rule to remember: Escape & as &amp; in <loc> URLs.",
            "practice": "Tag wrapping each URL in sitemap.xml?",
            "solution": "<url><loc>...</loc></url>"
          }
        ],
        "practicalTask": {
          "title": "SVG & Sitemaps in Web Dev Practice",
          "goal": "Experiment with SVG & Sitemaps in Web Dev in XML.",
          "steps": [
            "Read the lesson overview and trace how SVG & Sitemaps in Web Dev behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://example.com/</loc></url></urlset>",
          "expected": "Guides search engine crawlers to every page."
        },
        "quiz": [
          {
            "q": "In XML (SVG & Sitemaps in Web Dev), which practice should you follow to avoid common mistakes?",
            "options": [
              "Escape & as &amp; in <loc> URLs.",
              "Leaving unescaped & in query URLs inside sitemap.xml.",
              "Skip testing edge cases and assume defaults handle SVG & Sitemaps in Web Dev",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Escape & as &amp; in <loc> URLs."
          }
        ]
      },
      {
        "title": "13. Maven pom.xml & Android XML Layouts",
        "summary": "Read XML build manifests and UI trees confidently.",
        "lessons": [
          {
            "title": "Maven pom.xml & Android XML Layouts",
            "overview": "Read XML build manifests and UI trees confidently.",
            "why": "Maven pom.xml & Android XML Layouts is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Understanding XML makes pom.xml, web.xml, and Android layouts easy.",
            "steps": [
              "Start with the core goal: Read XML build manifests and UI trees confidently.",
              "Study the standard syntax pattern (`<LinearLayout><TextView android:text=\"Hello\" /></LinearLayout>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Declares Android UI hierarchy cleanly in XML.`).",
              "Avoid common pitfalls (Mismatching opening/closing layout tags), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<LinearLayout><TextView android:text=\"Hello\" /></LinearLayout>",
            "examples": [
              {
                "title": "Maven pom.xml & Android XML Layouts — Simple Example",
                "lang": "XML",
                "code": "<LinearLayout><TextView android:text=\"Hello\" /></LinearLayout>",
                "output": "Declares Android UI hierarchy cleanly in XML.",
                "lineByLine": [
                  "Line 1 (`<LinearLayout><TextView android:text=\"Hello\" /></LinearLayout>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Understanding XML makes pom.xml, web.xml, and Android layouts easy."
                ]
              }
            ],
            "useCases": [
              "Applying Maven pom.xml & Android XML Layouts in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Mismatching opening/closing layout tags. Fix: Use IDE XML schema validation for instant autocomplete."
            ],
            "bestPractices": [
              "Use IDE XML schema validation for instant autocomplete."
            ],
            "recap": "Maven pom.xml & Android XML Layouts lets you read xml build manifests and ui trees confidently in XML. Key rule to remember: Use IDE XML schema validation for instant autocomplete.",
            "practice": "File configuring Java Maven dependencies?",
            "solution": "pom.xml"
          }
        ],
        "practicalTask": {
          "title": "Maven pom.xml & Android XML Layouts Practice",
          "goal": "Experiment with Maven pom.xml & Android XML Layouts in XML.",
          "steps": [
            "Read the lesson overview and trace how Maven pom.xml & Android XML Layouts behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<LinearLayout><TextView android:text=\"Hello\" /></LinearLayout>",
          "expected": "Declares Android UI hierarchy cleanly in XML."
        },
        "quiz": [
          {
            "q": "In XML (Maven pom.xml & Android XML Layouts), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use IDE XML schema validation for instant autocomplete.",
              "Mismatching opening/closing layout tags.",
              "Skip testing edge cases and assume defaults handle Maven pom.xml & Android XML Layouts",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use IDE XML schema validation for instant autocomplete."
          }
        ]
      },
      {
        "title": "14. Streaming Huge XML with SAX / StAX",
        "summary": "Process gigabyte XML dumps event-by-event with tiny RAM.",
        "lessons": [
          {
            "title": "Streaming Huge XML with SAX / StAX",
            "overview": "Process gigabyte XML dumps event-by-event with tiny RAM.",
            "why": "Streaming Huge XML with SAX / StAX is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: DOM loads the whole tree into RAM; SAX/iterparse streams tags incrementally.",
            "steps": [
              "Start with the core goal: Process gigabyte XML dumps event-by-event with tiny RAM.",
              "Study the standard syntax pattern (`// SAX fires startElement / characters / endElement callbacks`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`O(1) memory streaming for huge XML`).",
              "Avoid common pitfalls (Loading a 1GB XML dump into DOMParser/ElementTree.parse()), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// SAX fires startElement / characters / endElement callbacks",
            "examples": [
              {
                "title": "Streaming Huge XML with SAX / StAX — Simple Example",
                "lang": "XML",
                "code": "// SAX fires startElement / characters / endElement callbacks\nconsole.log('O(1) memory streaming for huge XML');",
                "output": "O(1) memory streaming for huge XML",
                "lineByLine": [
                  "Line 1 (Comment): SAX fires startElement / characters / endElement callbacks",
                  "Line 2 (`console.log('O(1) memory streaming for huge XML');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: DOM loads the whole tree into RAM; SAX/iterparse streams tags incrementally."
                ]
              }
            ],
            "useCases": [
              "Applying Streaming Huge XML with SAX / StAX in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Loading a 1GB XML dump into DOMParser/ElementTree.parse(). Fix: Use ET.iterparse() in Python and clear processed elements."
            ],
            "bestPractices": [
              "Use ET.iterparse() in Python and clear processed elements."
            ],
            "recap": "Streaming Huge XML with SAX / StAX lets you process gigabyte xml dumps event-by-event with tiny ram in XML. Key rule to remember: Use ET.iterparse() in Python and clear processed elements.",
            "practice": "When prefer SAX/iterparse over DOM?",
            "solution": "When processing very large XML files."
          }
        ],
        "practicalTask": {
          "title": "Streaming Huge XML with SAX / StAX Practice",
          "goal": "Experiment with Streaming Huge XML with SAX / StAX in XML.",
          "steps": [
            "Read the lesson overview and trace how Streaming Huge XML with SAX / StAX behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// SAX fires startElement / characters / endElement callbacks\nconsole.log('O(1) memory streaming for huge XML');",
          "expected": "O(1) memory streaming for huge XML"
        },
        "quiz": [
          {
            "q": "In XML (Streaming Huge XML with SAX / StAX), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use ET.iterparse() in Python and clear processed elements.",
              "Loading a 1GB XML dump into DOMParser/ElementTree.parse().",
              "Skip testing edge cases and assume defaults handle Streaming Huge XML with SAX / StAX",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use ET.iterparse() in Python and clear processed elements."
          }
        ]
      },
      {
        "title": "15. XML Security & Best Practices",
        "summary": "Defend against XXE and Billion Laughs expansion attacks.",
        "lessons": [
          {
            "title": "XML Security & Best Practices",
            "overview": "Defend against XXE and Billion Laughs expansion attacks.",
            "why": "XML Security & Best Practices is an essential building block in XML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Nested entity expansion ('Billion Laughs') can exhaust server RAM.",
            "steps": [
              "Start with the core goal: Defend against XXE and Billion Laughs expansion attacks.",
              "Study the standard syntax pattern (`// 1. Disable external entities`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Secure XML parsing checklist ready`).",
              "Avoid common pitfalls (Accepting arbitrary XML sizes without body limits), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// 1. Disable external entities",
            "examples": [
              {
                "title": "XML Security & Best Practices — Simple Example",
                "lang": "XML",
                "code": "// 1. Disable external entities\n// 2. Cap document size\nconsole.log('Secure XML parsing checklist ready');",
                "output": "Secure XML parsing checklist ready",
                "lineByLine": [
                  "Line 1 (Comment): 1. Disable external entities",
                  "Line 2 (Comment): 2. Cap document size",
                  "Line 3 (`console.log('Secure XML parsing checklist ready');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Nested entity expansion ('Billion Laughs') can exhaust server RAM."
                ]
              }
            ],
            "useCases": [
              "Applying XML Security & Best Practices in day-to-day XML development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Accepting arbitrary XML sizes without body limits. Fix: Prefer JSON for new public web APIs; harden XML parsers when XML is required."
            ],
            "bestPractices": [
              "Prefer JSON for new public web APIs; harden XML parsers when XML is required."
            ],
            "recap": "XML Security & Best Practices lets you defend against xxe and billion laughs expansion attacks in XML. Key rule to remember: Prefer JSON for new public web APIs; harden XML parsers when XML is required.",
            "practice": "Name of the XML entity expansion DoS attack?",
            "solution": "Billion Laughs (XML Bomb)"
          }
        ],
        "practicalTask": {
          "title": "XML Security & Best Practices Practice",
          "goal": "Experiment with XML Security & Best Practices in XML.",
          "steps": [
            "Read the lesson overview and trace how XML Security & Best Practices behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// 1. Disable external entities\n// 2. Cap document size\nconsole.log('Secure XML parsing checklist ready');",
          "expected": "Secure XML parsing checklist ready"
        },
        "quiz": [
          {
            "q": "In XML (XML Security & Best Practices), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer JSON for new public web APIs; harden XML parsers when XML is required.",
              "Accepting arbitrary XML sizes without body limits.",
              "Skip testing edge cases and assume defaults handle XML Security & Best Practices",
              "Copy code blindly without checking XML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer JSON for new public web APIs; harden XML parsers when XML is required."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "RSS Feed Reader Snippet",
        "difficulty": "Beginner",
        "description": "Parse an XML RSS feed string and render article titles and links in HTML.",
        "skills": [
          "XML",
          "DOMParser",
          "querySelectorAll"
        ],
        "requirements": [
          "Extract <item> title and link.",
          "Render cleanly as an HTML list."
        ],
        "setup": "Works in Techspace Web Playground.",
        "plan": [
          "Parse XML string.",
          "Loop over item nodes.",
          "Escape text when rendering."
        ],
        "starterCode": "const items = [...doc.querySelectorAll('item')];",
        "explanation": "DOMParser handles RSS XML natively in browsers.",
        "expectedResult": "Readable article feed.",
        "extensions": [
          "Show publication dates formatted nicely."
        ]
      }
    ]
  },
  "php": {
    "id": "php",
    "title": "PHP",
    "category": "Backend Development",
    "difficulty": "Beginner",
    "intro": "PHP powers a vast portion of the web (WordPress, Laravel, Wikipedia). Modern PHP 8.x offers strict types, Composer, and fast server-side rendering.",
    "prerequisites": [
      "HTML basics"
    ],
    "outcomes": [
      "Write modern PHP 8 syntax with typed functions",
      "Handle forms and JSON safely",
      "Use PDO prepared statements against SQL injection"
    ],
    "modules": [
      {
        "title": "1. PHP Setup & First Script",
        "summary": "Run server-side PHP 8 scripts with php -S localhost:8000.",
        "lessons": [
          {
            "title": "PHP Setup & First Script",
            "overview": "Run server-side PHP 8 scripts with php -S localhost:8000.",
            "why": "PHP Setup & First Script is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Runs out of the box via built-in CLI and dev server.",
            "steps": [
              "Start with the core goal: Run server-side PHP 8 scripts with php -S localhost:8000.",
              "Study the standard syntax pattern (`<?php`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, PHP 8!`).",
              "Avoid common pitfalls (Forgetting semicolons ';' at the end of statements), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<?php",
            "examples": [
              {
                "title": "PHP Setup & First Script — Simple Example",
                "lang": "PHP",
                "code": "<?php\necho \"Hello, PHP 8!\\n\";\n?>",
                "output": "Hello, PHP 8!",
                "lineByLine": [
                  "Line 1 (`<?php`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`echo \"Hello, PHP 8!\\n\";`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`?>`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Runs out of the box via built-in CLI and dev server."
                ]
              }
            ],
            "useCases": [
              "Applying PHP Setup & First Script in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting semicolons ';' at the end of statements. Fix: Keep pure PHP files without a closing '?>' tag to avoid trailing whitespace."
            ],
            "bestPractices": [
              "Keep pure PHP files without a closing '?>' tag to avoid trailing whitespace."
            ],
            "recap": "PHP Setup & First Script lets you run server-side php 8 scripts with php -s localhost:8000 in PHP. Key rule to remember: Keep pure PHP files without a closing '?>' tag to avoid trailing whitespace.",
            "practice": "Print 'Techspace' in PHP.",
            "solution": "<?php echo 'Techspace';"
          }
        ],
        "practicalTask": {
          "title": "PHP Setup & First Script Practice",
          "goal": "Experiment with PHP Setup & First Script in PHP.",
          "steps": [
            "Read the lesson overview and trace how PHP Setup & First Script behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<?php\necho \"Hello, PHP 8!\\n\";\n?>",
          "expected": "Hello, PHP 8!"
        },
        "quiz": [
          {
            "q": "In PHP (PHP Setup & First Script), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep pure PHP files without a closing '?>' tag to avoid trailing whitespace.",
              "Forgetting semicolons ';' at the end of statements.",
              "Skip testing edge cases and assume defaults handle PHP Setup & First Script",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep pure PHP files without a closing '?>' tag to avoid trailing whitespace."
          }
        ]
      },
      {
        "title": "2. Strict Types, Functions & Arrays",
        "summary": "Use declare(strict_types=1), typed functions, and arrays.",
        "lessons": [
          {
            "title": "Variables, Arrays, Functions & PDO",
            "overview": "PHP variables start with $, associative arrays map keys to values, and PDO prepares safe SQL queries.",
            "why": "Modern PHP 8+ has strong typing, match expressions, and high performance.",
            "steps": [
              "Start files with <?php declare(strict_types=1);.",
              "Use htmlspecialchars() whenever echoing user input into HTML.",
              "Use PDO prepare/execute with ? placeholders for SQL."
            ],
            "syntax": "<?php\nfunction greet(string $name): string {\n  return \"Hello, $name\";\n}",
            "examples": [
              {
                "title": "Safe JSON Output & Typed Function",
                "lang": "PHP 8",
                "code": "<?php\ndeclare(strict_types=1);\n\nfunction discount(float $price, float $pct): float {\n    return round($price * (1 - $pct / 100), 2);\n}\n\n$item = ['name' => 'Course', 'final' => discount(100.0, 20.0)];\necho json_encode($item);\n",
                "output": "{\"name\":\"Course\",\"final\":80}",
                "lineByLine": [
                  "declare(strict_types=1) catches type mismatches.",
                  "json_encode serializes associative arrays to JSON."
                ]
              }
            ],
            "useCases": [
              "Applying Variables, Arrays, Functions & PDO in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Echoing $_POST values directly without htmlspecialchars() (XSS risk). Fix: Always use PDO prepared statements instead of string concatenation in SQL."
            ],
            "bestPractices": [
              "Always use PDO prepared statements instead of string concatenation in SQL."
            ],
            "recap": "Modern PHP 8+ combines strict types, Composer packages, and PDO database safety.",
            "practice": "Write a PHP function isAdult(int $age): bool.",
            "solution": "function isAdult(int $age): bool { return $age >= 18; }"
          }
        ],
        "practicalTask": {
          "title": "Strict Types, Functions & Arrays Mini-Task",
          "goal": "Practice Strict Types, Functions & Arrays in PHP.",
          "steps": [
            "Read the lesson overview and trace how Variables, Arrays, Functions & PDO behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<?php\ndeclare(strict_types=1);\n\nfunction discount(float $price, float $pct): float {\n    return round($price * (1 - $pct / 100), 2);\n}\n\n$item = ['name' => 'Course', 'final' => discount(100.0, 20.0)];\necho json_encode($item);\n",
          "expected": "{\"name\":\"Course\",\"final\":80}"
        },
        "quiz": [
          {
            "q": "In PHP (Strict Types, Functions & Arrays), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always use PDO prepared statements instead of string concatenation in SQL.",
              "Echoing $_POST values directly without htmlspecialchars() (XSS risk).",
              "Skip testing edge cases and assume defaults handle Strict Types, Functions & Arrays",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always use PDO prepared statements instead of string concatenation in SQL."
          }
        ]
      },
      {
        "title": "3. Indexed & Associative Arrays",
        "summary": "Store lists and key-value maps using PHP's versatile arrays.",
        "lessons": [
          {
            "title": "Indexed & Associative Arrays",
            "overview": "Store lists and key-value maps using PHP's versatile arrays.",
            "why": "Indexed & Associative Arrays is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: PHP arrays cover both lists ([1, 2]) and dictionaries (['k' => 'v']).",
            "steps": [
              "Start with the core goal: Store lists and key-value maps using PHP's versatile arrays.",
              "Study the standard syntax pattern (`$scores = ['Asha' => 92, 'Ravi' => 84];`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`92`).",
              "Avoid common pitfalls (Accessing missing keys without ?? fallback (triggers Undefined array key warning)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "$scores = ['Asha' => 92, 'Ravi' => 84];",
            "examples": [
              {
                "title": "Indexed & Associative Arrays — Simple Example",
                "lang": "PHP",
                "code": "$scores = ['Asha' => 92, 'Ravi' => 84];\necho $scores['Asha'];",
                "output": "92",
                "lineByLine": [
                  "Line 1 (`$scores = ['Asha' => 92, 'Ravi' => 84];`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`echo $scores['Asha'];`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: PHP arrays cover both lists ([1, 2]) and dictionaries (['k' => 'v'])."
                ]
              }
            ],
            "useCases": [
              "Applying Indexed & Associative Arrays in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Accessing missing keys without ?? fallback (triggers Undefined array key warning). Fix: Use $arr['key'] ?? 'default' for safe lookups."
            ],
            "bestPractices": [
              "Use $arr['key'] ?? 'default' for safe lookups."
            ],
            "recap": "Indexed & Associative Arrays lets you store lists and key-value maps using php's versatile arrays in PHP. Key rule to remember: Use $arr['key'] ?? 'default' for safe lookups.",
            "practice": "Iterate key and value over $scores.",
            "solution": "foreach ($scores as $k => $v) { echo \"$k:$v \"; }"
          }
        ],
        "practicalTask": {
          "title": "Indexed & Associative Arrays Practice",
          "goal": "Experiment with Indexed & Associative Arrays in PHP.",
          "steps": [
            "Read the lesson overview and trace how Indexed & Associative Arrays behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "$scores = ['Asha' => 92, 'Ravi' => 84];\necho $scores['Asha'];",
          "expected": "92"
        },
        "quiz": [
          {
            "q": "In PHP (Indexed & Associative Arrays), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use $arr['key'] ?? 'default' for safe lookups.",
              "Accessing missing keys without ?? fallback (triggers Undefined array key warning).",
              "Skip testing edge cases and assume defaults handle Indexed & Associative Arrays",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use $arr['key'] ?? 'default' for safe lookups."
          }
        ]
      },
      {
        "title": "4. Strings & Modern PHP 8 Helpers",
        "summary": "Use str_contains, str_starts_with, and clean interpolation.",
        "lessons": [
          {
            "title": "Strings & Modern PHP 8 Helpers",
            "overview": "Use str_contains, str_starts_with, and clean interpolation.",
            "why": "Strings & Modern PHP 8 Helpers is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: PHP 8 added readable str_contains/str_starts_with replacing strpos !== false.",
            "steps": [
              "Start with the core goal: Use str_contains, str_starts_with, and clean interpolation.",
              "Study the standard syntax pattern (`$url = 'https://techspace.dev';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`bool(true)`).",
              "Avoid common pitfalls (Using single quotes 'Hi $name' expecting variable interpolation), then try the Practice Exercise below before moving on."
            ],
            "syntax": "$url = 'https://techspace.dev';",
            "examples": [
              {
                "title": "Strings & Modern PHP 8 Helpers — Simple Example",
                "lang": "PHP",
                "code": "$url = 'https://techspace.dev';\nvar_dump(str_starts_with($url, 'https://'));",
                "output": "bool(true)",
                "lineByLine": [
                  "Line 1 (`$url = 'https://techspace.dev';`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`var_dump(str_starts_with($url, 'https://'));`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: PHP 8 added readable str_contains/str_starts_with replacing strpos !== false."
                ]
              }
            ],
            "useCases": [
              "Applying Strings & Modern PHP 8 Helpers in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using single quotes 'Hi $name' expecting variable interpolation. Fix: Use double quotes \"Hi $name\" for interpolation."
            ],
            "bestPractices": [
              "Use double quotes \"Hi $name\" for interpolation."
            ],
            "recap": "Strings & Modern PHP 8 Helpers lets you use str_contains, str_starts_with, and clean interpolation in PHP. Key rule to remember: Use double quotes \"Hi $name\" for interpolation.",
            "practice": "Check if $email contains '@'.",
            "solution": "str_contains($email, '@')"
          }
        ],
        "practicalTask": {
          "title": "Strings & Modern PHP 8 Helpers Practice",
          "goal": "Experiment with Strings & Modern PHP 8 Helpers in PHP.",
          "steps": [
            "Read the lesson overview and trace how Strings & Modern PHP 8 Helpers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "$url = 'https://techspace.dev';\nvar_dump(str_starts_with($url, 'https://'));",
          "expected": "bool(true)"
        },
        "quiz": [
          {
            "q": "In PHP (Strings & Modern PHP 8 Helpers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use double quotes \"Hi $name\" for interpolation.",
              "Using single quotes 'Hi $name' expecting variable interpolation.",
              "Skip testing edge cases and assume defaults handle Strings & Modern PHP 8 Helpers",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use double quotes \"Hi $name\" for interpolation."
          }
        ]
      },
      {
        "title": "5. Control Flow & match Expressions",
        "summary": "Replace verbose switch blocks with concise PHP 8 match().",
        "lessons": [
          {
            "title": "Control Flow & match Expressions",
            "overview": "Replace verbose switch blocks with concise PHP 8 match().",
            "why": "Control Flow & match Expressions is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: match uses strict === comparison and returns a value directly.",
            "steps": [
              "Start with the core goal: Replace verbose switch blocks with concise PHP 8 match().",
              "Study the standard syntax pattern (`$code = 201;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Created`).",
              "Avoid common pitfalls (Forgetting break in traditional switch statements), then try the Practice Exercise below before moving on."
            ],
            "syntax": "$code = 201;",
            "examples": [
              {
                "title": "Control Flow & match Expressions — Simple Example",
                "lang": "PHP",
                "code": "$code = 201;\n$msg = match($code) { 200 => 'OK', 201 => 'Created', default => 'Other' };\necho $msg;",
                "output": "Created",
                "lineByLine": [
                  "Line 1 (`$code = 201;`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`$msg = match($code) { 200 => 'OK', 201 => 'Created', default => 'Other' };`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`echo $msg;`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: match uses strict === comparison and returns a value directly."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow & match Expressions in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting break in traditional switch statements. Fix: Prefer match() for clean value mapping."
            ],
            "bestPractices": [
              "Prefer match() for clean value mapping."
            ],
            "recap": "Control Flow & match Expressions lets you replace verbose switch blocks with concise php 8 match() in PHP. Key rule to remember: Prefer match() for clean value mapping.",
            "practice": "Write match returning 'Pass' for >=50 else 'Fail' using match(true).",
            "solution": "match(true) { $s >= 50 => 'Pass', default => 'Fail' }"
          }
        ],
        "practicalTask": {
          "title": "Control Flow & match Expressions Practice",
          "goal": "Experiment with Control Flow & match Expressions in PHP.",
          "steps": [
            "Read the lesson overview and trace how Control Flow & match Expressions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "$code = 201;\n$msg = match($code) { 200 => 'OK', 201 => 'Created', default => 'Other' };\necho $msg;",
          "expected": "Created"
        },
        "quiz": [
          {
            "q": "In PHP (Control Flow & match Expressions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer match() for clean value mapping.",
              "Forgetting break in traditional switch statements.",
              "Skip testing edge cases and assume defaults handle Control Flow & match Expressions",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer match() for clean value mapping."
          }
        ]
      },
      {
        "title": "6. Classes, Constructors & Visibility",
        "summary": "Use PHP 8 constructor property promotion for concise OOP.",
        "lessons": [
          {
            "title": "Classes, Constructors & Visibility",
            "overview": "Use PHP 8 constructor property promotion for concise OOP.",
            "why": "Classes, Constructors & Visibility is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Constructor promotion declares and assigns properties in one line.",
            "steps": [
              "Start with the core goal: Use PHP 8 constructor property promotion for concise OOP.",
              "Study the standard syntax pattern (`class Course {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`PHP`).",
              "Avoid common pitfalls (Making all fields public by default), then try the Practice Exercise below before moving on."
            ],
            "syntax": "class Course {",
            "examples": [
              {
                "title": "Classes, Constructors & Visibility — Simple Example",
                "lang": "PHP",
                "code": "class Course {\n  public function __construct(public string $title, private int $hours) {}\n}\n$c = new Course('PHP', 10);\necho $c->title;",
                "output": "PHP",
                "lineByLine": [
                  "Line 1 (`class Course {`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`public function __construct(public string $title, private int $hours) {}`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`}`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`$c = new Course('PHP', 10);`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`echo $c->title;`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Constructor promotion declares and assigns properties in one line."
                ]
              }
            ],
            "useCases": [
              "Applying Classes, Constructors & Visibility in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Making all fields public by default. Fix: Use readonly properties for immutable value objects (PHP 8.1+)."
            ],
            "bestPractices": [
              "Use readonly properties for immutable value objects (PHP 8.1+)."
            ],
            "recap": "Classes, Constructors & Visibility lets you use php 8 constructor property promotion for concise oop in PHP. Key rule to remember: Use readonly properties for immutable value objects (PHP 8.1+).",
            "practice": "Access a static method on class Math.",
            "solution": "Math::add(2, 3)"
          }
        ],
        "practicalTask": {
          "title": "Classes, Constructors & Visibility Practice",
          "goal": "Experiment with Classes, Constructors & Visibility in PHP.",
          "steps": [
            "Read the lesson overview and trace how Classes, Constructors & Visibility behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "class Course {\n  public function __construct(public string $title, private int $hours) {}\n}\n$c = new Course('PHP', 10);\necho $c->title;",
          "expected": "PHP"
        },
        "quiz": [
          {
            "q": "In PHP (Classes, Constructors & Visibility), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use readonly properties for immutable value objects (PHP 8.1+).",
              "Making all fields public by default.",
              "Skip testing edge cases and assume defaults handle Classes, Constructors & Visibility",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use readonly properties for immutable value objects (PHP 8.1+)."
          }
        ]
      },
      {
        "title": "7. Namespaces & Composer Autoloading",
        "summary": "Organize multi-file PHP apps with PSR-4 autoloading via Composer.",
        "lessons": [
          {
            "title": "Namespaces & Composer Autoloading",
            "overview": "Organize multi-file PHP apps with PSR-4 autoloading via Composer.",
            "why": "Namespaces & Composer Autoloading is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Composer eliminates manual require_once chains.",
            "steps": [
              "Start with the core goal: Organize multi-file PHP apps with PSR-4 autoloading via Composer.",
              "Study the standard syntax pattern (`// namespace App\\Models;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`PSR-4 maps App\\ to src/`).",
              "Avoid common pitfalls (Forgetting composer dump-autoload after adding PSR-4 roots), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// namespace App\\Models;",
            "examples": [
              {
                "title": "Namespaces & Composer Autoloading — Simple Example",
                "lang": "PHP",
                "code": "// namespace App\\Models;\n// composer require monolog/monolog\nconsole_log_placeholder: echo 'PSR-4 maps App\\\\ to src/';",
                "output": "PSR-4 maps App\\ to src/",
                "lineByLine": [
                  "Line 1 (Comment): namespace App\\Models;",
                  "Line 2 (Comment): composer require monolog/monolog",
                  "Line 3 (`console_log_placeholder: echo 'PSR-4 maps App\\\\ to src/';`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Composer eliminates manual require_once chains."
                ]
              }
            ],
            "useCases": [
              "Applying Namespaces & Composer Autoloading in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting composer dump-autoload after adding PSR-4 roots. Fix: Follow PSR-12 coding style across PHP projects."
            ],
            "bestPractices": [
              "Follow PSR-12 coding style across PHP projects."
            ],
            "recap": "Namespaces & Composer Autoloading lets you organize multi-file php apps with psr-4 autoloading via composer in PHP. Key rule to remember: Follow PSR-12 coding style across PHP projects.",
            "practice": "File defining Composer dependencies?",
            "solution": "composer.json"
          }
        ],
        "practicalTask": {
          "title": "Namespaces & Composer Autoloading Practice",
          "goal": "Experiment with Namespaces & Composer Autoloading in PHP.",
          "steps": [
            "Read the lesson overview and trace how Namespaces & Composer Autoloading behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// namespace App\\Models;\n// composer require monolog/monolog\nconsole_log_placeholder: echo 'PSR-4 maps App\\\\ to src/';",
          "expected": "PSR-4 maps App\\ to src/"
        },
        "quiz": [
          {
            "q": "In PHP (Namespaces & Composer Autoloading), which practice should you follow to avoid common mistakes?",
            "options": [
              "Follow PSR-12 coding style across PHP projects.",
              "Forgetting composer dump-autoload after adding PSR-4 roots.",
              "Skip testing edge cases and assume defaults handle Namespaces & Composer Autoloading",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Follow PSR-12 coding style across PHP projects."
          }
        ]
      },
      {
        "title": "8. Handling Forms, $_GET & $_POST",
        "summary": "Read query/form inputs safely and validate before using.",
        "lessons": [
          {
            "title": "Handling Forms, $_GET & $_POST",
            "overview": "Read query/form inputs safely and validate before using.",
            "why": "Handling Forms, $_GET & $_POST is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Null coalescing ?? avoids Undefined index warnings cleanly.",
            "steps": [
              "Start with the core goal: Read query/form inputs safely and validate before using.",
              "Study the standard syntax pattern (`$name = trim($_POST['name'] ?? '');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Name required`).",
              "Avoid common pitfalls (Trusting $_GET/$_POST directly without trimming or validation), then try the Practice Exercise below before moving on."
            ],
            "syntax": "$name = trim($_POST['name'] ?? '');",
            "examples": [
              {
                "title": "Handling Forms, $_GET & $_POST — Simple Example",
                "lang": "PHP",
                "code": "$name = trim($_POST['name'] ?? '');\nif ($name === '') { echo 'Name required'; }",
                "output": "Name required",
                "lineByLine": [
                  "Line 1 (`$name = trim($_POST['name'] ?? '');`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`if ($name === '') { echo 'Name required'; }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Null coalescing ?? avoids Undefined index warnings cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Handling Forms, $_GET & $_POST in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Trusting $_GET/$_POST directly without trimming or validation. Fix: Validate emails with filter_var($email, FILTER_VALIDATE_EMAIL)."
            ],
            "bestPractices": [
              "Validate emails with filter_var($email, FILTER_VALIDATE_EMAIL)."
            ],
            "recap": "Handling Forms, $_GET & $_POST lets you read query/form inputs safely and validate before using in PHP. Key rule to remember: Validate emails with filter_var($email, FILTER_VALIDATE_EMAIL).",
            "practice": "Validate an integer ID from $_GET['id'].",
            "solution": "filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT)"
          }
        ],
        "practicalTask": {
          "title": "Handling Forms, $_GET & $_POST Practice",
          "goal": "Experiment with Handling Forms, $_GET & $_POST in PHP.",
          "steps": [
            "Read the lesson overview and trace how Handling Forms, $_GET & $_POST behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "$name = trim($_POST['name'] ?? '');\nif ($name === '') { echo 'Name required'; }",
          "expected": "Name required"
        },
        "quiz": [
          {
            "q": "In PHP (Handling Forms, $_GET & $_POST), which practice should you follow to avoid common mistakes?",
            "options": [
              "Validate emails with filter_var($email, FILTER_VALIDATE_EMAIL).",
              "Trusting $_GET/$_POST directly without trimming or validation.",
              "Skip testing edge cases and assume defaults handle Handling Forms, $_GET & $_POST",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Validate emails with filter_var($email, FILTER_VALIDATE_EMAIL)."
          }
        ]
      },
      {
        "title": "9. Preventing XSS with htmlspecialchars()",
        "summary": "Escape every user-provided string printed into HTML.",
        "lessons": [
          {
            "title": "Preventing XSS with htmlspecialchars()",
            "overview": "Escape every user-provided string printed into HTML.",
            "why": "Preventing XSS with htmlspecialchars() is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Stops Cross-Site Scripting (XSS) in server-rendered PHP pages.",
            "steps": [
              "Start with the core goal: Escape every user-provided string printed into HTML.",
              "Study the standard syntax pattern (`$raw = '<script>alert(1)</script>';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`&lt;script&gt;alert(1)&lt;/script&gt;`).",
              "Avoid common pitfalls (Echoing $_GET['q'] directly into HTML), then try the Practice Exercise below before moving on."
            ],
            "syntax": "$raw = '<script>alert(1)</script>';",
            "examples": [
              {
                "title": "Preventing XSS with htmlspecialchars() — Simple Example",
                "lang": "PHP",
                "code": "$raw = '<script>alert(1)</script>';\necho htmlspecialchars($raw, ENT_QUOTES, 'UTF-8');",
                "output": "&lt;script&gt;alert(1)&lt;/script&gt;",
                "lineByLine": [
                  "Line 1 (`$raw = '<script>alert(1)</script>';`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`echo htmlspecialchars($raw, ENT_QUOTES, 'UTF-8');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Stops Cross-Site Scripting (XSS) in server-rendered PHP pages."
                ]
              }
            ],
            "useCases": [
              "Applying Preventing XSS with htmlspecialchars() in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Echoing $_GET['q'] directly into HTML. Fix: Wrap helper e($s) around htmlspecialchars(..., ENT_QUOTES, 'UTF-8')."
            ],
            "bestPractices": [
              "Wrap helper e($s) around htmlspecialchars(..., ENT_QUOTES, 'UTF-8')."
            ],
            "recap": "Preventing XSS with htmlspecialchars() lets you escape every user-provided string printed into html in PHP. Key rule to remember: Wrap helper e($s) around htmlspecialchars(..., ENT_QUOTES, 'UTF-8').",
            "practice": "Which flag escapes both single and double quotes?",
            "solution": "ENT_QUOTES"
          }
        ],
        "practicalTask": {
          "title": "Preventing XSS with htmlspecialchars() Practice",
          "goal": "Experiment with Preventing XSS with htmlspecialchars() in PHP.",
          "steps": [
            "Read the lesson overview and trace how Preventing XSS with htmlspecialchars() behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "$raw = '<script>alert(1)</script>';\necho htmlspecialchars($raw, ENT_QUOTES, 'UTF-8');",
          "expected": "&lt;script&gt;alert(1)&lt;/script&gt;"
        },
        "quiz": [
          {
            "q": "In PHP (Preventing XSS with htmlspecialchars()), which practice should you follow to avoid common mistakes?",
            "options": [
              "Wrap helper e($s) around htmlspecialchars(..., ENT_QUOTES, 'UTF-8').",
              "Echoing $_GET['q'] directly into HTML.",
              "Skip testing edge cases and assume defaults handle Preventing XSS with htmlspecialchars()",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Wrap helper e($s) around htmlspecialchars(..., ENT_QUOTES, 'UTF-8')."
          }
        ]
      },
      {
        "title": "10. JSON APIs & Fetch Backends",
        "summary": "Send clean JSON responses and read JSON request bodies.",
        "lessons": [
          {
            "title": "JSON APIs & Fetch Backends",
            "overview": "Send clean JSON responses and read JSON request bodies.",
            "why": "JSON APIs & Fetch Backends is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: json_decode(file_get_contents('php://input'), true) reads incoming JSON.",
            "steps": [
              "Start with the core goal: Send clean JSON responses and read JSON request bodies.",
              "Study the standard syntax pattern (`header('Content-Type: application/json');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"status\":\"ok\"}`).",
              "Avoid common pitfalls (Printing warnings/whitespace before header() (triggers headers already sent)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "header('Content-Type: application/json');",
            "examples": [
              {
                "title": "JSON APIs & Fetch Backends — Simple Example",
                "lang": "PHP",
                "code": "header('Content-Type: application/json');\necho json_encode(['status' => 'ok']);",
                "output": "{\"status\":\"ok\"}",
                "lineByLine": [
                  "Line 1 (`header('Content-Type: application/json');`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`echo json_encode(['status' => 'ok']);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: json_decode(file_get_contents('php://input'), true) reads incoming JSON."
                ]
              }
            ],
            "useCases": [
              "Applying JSON APIs & Fetch Backends in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Printing warnings/whitespace before header() (triggers headers already sent). Fix: Set HTTP status via http_response_code(201)."
            ],
            "bestPractices": [
              "Set HTTP status via http_response_code(201)."
            ],
            "recap": "JSON APIs & Fetch Backends lets you send clean json responses and read json request bodies in PHP. Key rule to remember: Set HTTP status via http_response_code(201).",
            "practice": "Decode JSON string into associative array.",
            "solution": "json_decode($raw, true)"
          }
        ],
        "practicalTask": {
          "title": "JSON APIs & Fetch Backends Practice",
          "goal": "Experiment with JSON APIs & Fetch Backends in PHP.",
          "steps": [
            "Read the lesson overview and trace how JSON APIs & Fetch Backends behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "header('Content-Type: application/json');\necho json_encode(['status' => 'ok']);",
          "expected": "{\"status\":\"ok\"}"
        },
        "quiz": [
          {
            "q": "In PHP (JSON APIs & Fetch Backends), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set HTTP status via http_response_code(201).",
              "Printing warnings/whitespace before header() (triggers headers already sent).",
              "Skip testing edge cases and assume defaults handle JSON APIs & Fetch Backends",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set HTTP status via http_response_code(201)."
          }
        ]
      },
      {
        "title": "11. PDO Prepared Statements (SQL Safety)",
        "summary": "Execute parameterized SQL queries safely against MySQL/PostgreSQL/SQLite.",
        "lessons": [
          {
            "title": "PDO Prepared Statements (SQL Safety)",
            "overview": "Execute parameterized SQL queries safely against MySQL/PostgreSQL/SQLite.",
            "why": "PDO Prepared Statements (SQL Safety) is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: PDO supports SQLite, MySQL, and Postgres with one clean API.",
            "steps": [
              "Start with the core goal: Execute parameterized SQL queries safely against MySQL/PostgreSQL/SQLite.",
              "Study the standard syntax pattern (`$stmt = $pdo->prepare('SELECT * FROM users WHERE email = ?');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Executes safely with zero SQL injection risk.`).",
              "Avoid common pitfalls (Concatenating $_POST values into $pdo->query(\"SELECT ... '$x'\")), then try the Practice Exercise below before moving on."
            ],
            "syntax": "$stmt = $pdo->prepare('SELECT * FROM users WHERE email = ?');",
            "examples": [
              {
                "title": "PDO Prepared Statements (SQL Safety) — Simple Example",
                "lang": "PHP",
                "code": "$stmt = $pdo->prepare('SELECT * FROM users WHERE email = ?');\n$stmt->execute([$email]);",
                "output": "Executes safely with zero SQL injection risk.",
                "lineByLine": [
                  "Line 1 (`$stmt = $pdo->prepare('SELECT * FROM users WHERE email = ?');`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`$stmt->execute([$email]);`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: PDO supports SQLite, MySQL, and Postgres with one clean API."
                ]
              }
            ],
            "useCases": [
              "Applying PDO Prepared Statements (SQL Safety) in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Concatenating $_POST values into $pdo->query(\"SELECT ... '$x'\"). Fix: Set PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION on connection."
            ],
            "bestPractices": [
              "Set PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION on connection."
            ],
            "recap": "PDO Prepared Statements (SQL Safety) lets you execute parameterized sql queries safely against mysql/postgresql/sqlite in PHP. Key rule to remember: Set PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION on connection.",
            "practice": "Fetch all matching rows as associative arrays.",
            "solution": "$stmt->fetchAll(PDO::FETCH_ASSOC)"
          }
        ],
        "practicalTask": {
          "title": "PDO Prepared Statements (SQL Safety) Practice",
          "goal": "Experiment with PDO Prepared Statements (SQL Safety) in PHP.",
          "steps": [
            "Read the lesson overview and trace how PDO Prepared Statements (SQL Safety) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "$stmt = $pdo->prepare('SELECT * FROM users WHERE email = ?');\n$stmt->execute([$email]);",
          "expected": "Executes safely with zero SQL injection risk."
        },
        "quiz": [
          {
            "q": "In PHP (PDO Prepared Statements (SQL Safety)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION on connection.",
              "Concatenating $_POST values into $pdo->query(\"SELECT ... '$x'\").",
              "Skip testing edge cases and assume defaults handle PDO Prepared Statements (SQL Safety)",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION on connection."
          }
        ]
      },
      {
        "title": "12. Password Hashing & Sessions",
        "summary": "Hash user passwords securely with password_hash() and password_verify().",
        "lessons": [
          {
            "title": "Password Hashing & Sessions",
            "overview": "Hash user passwords securely with password_hash() and password_verify().",
            "why": "Password Hashing & Sessions is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: password_hash uses strong bcrypt/argon2 with automatic random salts.",
            "steps": [
              "Start with the core goal: Hash user passwords securely with password_hash() and password_verify().",
              "Study the standard syntax pattern (`$hash = password_hash('mypass', PASSWORD_DEFAULT);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`bool(true)`).",
              "Avoid common pitfalls (Using md5() or sha1() for passwords), then try the Practice Exercise below before moving on."
            ],
            "syntax": "$hash = password_hash('mypass', PASSWORD_DEFAULT);",
            "examples": [
              {
                "title": "Password Hashing & Sessions — Simple Example",
                "lang": "PHP",
                "code": "$hash = password_hash('mypass', PASSWORD_DEFAULT);\nvar_dump(password_verify('mypass', $hash));",
                "output": "bool(true)",
                "lineByLine": [
                  "Line 1 (`$hash = password_hash('mypass', PASSWORD_DEFAULT);`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`var_dump(password_verify('mypass', $hash));`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: password_hash uses strong bcrypt/argon2 with automatic random salts."
                ]
              }
            ],
            "useCases": [
              "Applying Password Hashing & Sessions in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using md5() or sha1() for passwords. Fix: Call session_regenerate_id(true) right after login."
            ],
            "bestPractices": [
              "Call session_regenerate_id(true) right after login."
            ],
            "recap": "Password Hashing & Sessions lets you hash user passwords securely with password_hash() and password_verify() in PHP. Key rule to remember: Call session_regenerate_id(true) right after login.",
            "practice": "Verify a login password against stored hash.",
            "solution": "password_verify($input, $hash)"
          }
        ],
        "practicalTask": {
          "title": "Password Hashing & Sessions Practice",
          "goal": "Experiment with Password Hashing & Sessions in PHP.",
          "steps": [
            "Read the lesson overview and trace how Password Hashing & Sessions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "$hash = password_hash('mypass', PASSWORD_DEFAULT);\nvar_dump(password_verify('mypass', $hash));",
          "expected": "bool(true)"
        },
        "quiz": [
          {
            "q": "In PHP (Password Hashing & Sessions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Call session_regenerate_id(true) right after login.",
              "Using md5() or sha1() for passwords.",
              "Skip testing edge cases and assume defaults handle Password Hashing & Sessions",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Call session_regenerate_id(true) right after login."
          }
        ]
      },
      {
        "title": "13. Error Handling & Exceptions",
        "summary": "Catch recoverable failures cleanly with try/catch/finally.",
        "lessons": [
          {
            "title": "Error Handling & Exceptions",
            "overview": "Catch recoverable failures cleanly with try/catch/finally.",
            "why": "Error Handling & Exceptions is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Exceptions separate happy paths from error recovery.",
            "steps": [
              "Start with the core goal: Catch recoverable failures cleanly with try/catch/finally.",
              "Study the standard syntax pattern (`try {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Zero divisor`).",
              "Avoid common pitfalls (Enabling display_errors=On in production (leaks file paths/DB details)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "try {",
            "examples": [
              {
                "title": "Error Handling & Exceptions — Simple Example",
                "lang": "PHP",
                "code": "try {\n  if ($b === 0) throw new InvalidArgumentException('Zero divisor');\n} catch (InvalidArgumentException $e) {\n  echo $e->getMessage();\n}",
                "output": "Zero divisor",
                "lineByLine": [
                  "Line 1 (`try {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 2 (`if ($b === 0) throw new InvalidArgumentException('Zero divisor');`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`} catch (InvalidArgumentException $e) {`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`echo $e->getMessage();`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core PHP step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Exceptions separate happy paths from error recovery."
                ]
              }
            ],
            "useCases": [
              "Applying Error Handling & Exceptions in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Enabling display_errors=On in production (leaks file paths/DB details). Fix: Log errors to server logs and show generic friendly messages to users."
            ],
            "bestPractices": [
              "Log errors to server logs and show generic friendly messages to users."
            ],
            "recap": "Error Handling & Exceptions lets you catch recoverable failures cleanly with try/catch/finally in PHP. Key rule to remember: Log errors to server logs and show generic friendly messages to users.",
            "practice": "Base interface for exceptions and runtime errors in PHP 8?",
            "solution": "Throwable"
          }
        ],
        "practicalTask": {
          "title": "Error Handling & Exceptions Practice",
          "goal": "Experiment with Error Handling & Exceptions in PHP.",
          "steps": [
            "Read the lesson overview and trace how Error Handling & Exceptions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "try {\n  if ($b === 0) throw new InvalidArgumentException('Zero divisor');\n} catch (InvalidArgumentException $e) {\n  echo $e->getMessage();\n}",
          "expected": "Zero divisor"
        },
        "quiz": [
          {
            "q": "In PHP (Error Handling & Exceptions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Log errors to server logs and show generic friendly messages to users.",
              "Enabling display_errors=On in production (leaks file paths/DB details).",
              "Skip testing edge cases and assume defaults handle Error Handling & Exceptions",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Log errors to server logs and show generic friendly messages to users."
          }
        ]
      },
      {
        "title": "14. Unit Testing with PHPUnit / Pest",
        "summary": "Test functions and API logic automatically before shipping.",
        "lessons": [
          {
            "title": "Unit Testing with PHPUnit / Pest",
            "overview": "Test functions and API logic automatically before shipping.",
            "why": "Unit Testing with PHPUnit / Pest is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Pest offers clean modern syntax on top of PHPUnit.",
            "steps": [
              "Start with the core goal: Test functions and API logic automatically before shipping.",
              "Study the standard syntax pattern (`// expect(add(2, 3))->toBe(5);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Automated tests catch regressions`).",
              "Avoid common pitfalls (Only testing forms manually in browser), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// expect(add(2, 3))->toBe(5);",
            "examples": [
              {
                "title": "Unit Testing with PHPUnit / Pest — Simple Example",
                "lang": "PHP",
                "code": "// expect(add(2, 3))->toBe(5);\nconsole_echo: echo 'Automated tests catch regressions';",
                "output": "Automated tests catch regressions",
                "lineByLine": [
                  "Line 1 (Comment): expect(add(2, 3))->toBe(5);",
                  "Line 2 (`console_echo: echo 'Automated tests catch regressions';`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Pest offers clean modern syntax on top of PHPUnit."
                ]
              }
            ],
            "useCases": [
              "Applying Unit Testing with PHPUnit / Pest in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Only testing forms manually in browser. Fix: Test validation helpers and DB repositories with an in-memory SQLite PDO."
            ],
            "bestPractices": [
              "Test validation helpers and DB repositories with an in-memory SQLite PDO."
            ],
            "recap": "Unit Testing with PHPUnit / Pest lets you test functions and api logic automatically before shipping in PHP. Key rule to remember: Test validation helpers and DB repositories with an in-memory SQLite PDO.",
            "practice": "Popular modern PHP testing framework?",
            "solution": "PHPUnit / Pest"
          }
        ],
        "practicalTask": {
          "title": "Unit Testing with PHPUnit / Pest Practice",
          "goal": "Experiment with Unit Testing with PHPUnit / Pest in PHP.",
          "steps": [
            "Read the lesson overview and trace how Unit Testing with PHPUnit / Pest behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// expect(add(2, 3))->toBe(5);\nconsole_echo: echo 'Automated tests catch regressions';",
          "expected": "Automated tests catch regressions"
        },
        "quiz": [
          {
            "q": "In PHP (Unit Testing with PHPUnit / Pest), which practice should you follow to avoid common mistakes?",
            "options": [
              "Test validation helpers and DB repositories with an in-memory SQLite PDO.",
              "Only testing forms manually in browser.",
              "Skip testing edge cases and assume defaults handle Unit Testing with PHPUnit / Pest",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Test validation helpers and DB repositories with an in-memory SQLite PDO."
          }
        ]
      },
      {
        "title": "15. Laravel / Production Deployment Overview",
        "summary": "Understand modern MVC routing, .env secrets, and OPCache.",
        "lessons": [
          {
            "title": "Laravel / Production Deployment Overview",
            "overview": "Understand modern MVC routing, .env secrets, and OPCache.",
            "why": "Laravel / Production Deployment Overview is an essential building block in PHP. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Keep public/ as webroot so .env and vendor/ are never served over HTTP.",
            "steps": [
              "Start with the core goal: Understand modern MVC routing, .env secrets, and OPCache.",
              "Study the standard syntax pattern (`// php artisan serve (Laravel) | OPCache enabled in prod`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Keep secrets in .env outside webroot`).",
              "Avoid common pitfalls (Putting index.php and .env in the same public folder without blocking dotfiles), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// php artisan serve (Laravel) | OPCache enabled in prod",
            "examples": [
              {
                "title": "Laravel / Production Deployment Overview — Simple Example",
                "lang": "PHP",
                "code": "// php artisan serve (Laravel) | OPCache enabled in prod\necho 'Keep secrets in .env outside webroot';",
                "output": "Keep secrets in .env outside webroot",
                "lineByLine": [
                  "Line 1 (Comment): php artisan serve (Laravel) | OPCache enabled in prod",
                  "Line 2 (`echo 'Keep secrets in .env outside webroot';`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Keep public/ as webroot so .env and vendor/ are never served over HTTP."
                ]
              }
            ],
            "useCases": [
              "Applying Laravel / Production Deployment Overview in day-to-day PHP development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Putting index.php and .env in the same public folder without blocking dotfiles. Fix: Point Apache/Nginx DocumentRoot strictly to public/."
            ],
            "bestPractices": [
              "Point Apache/Nginx DocumentRoot strictly to public/."
            ],
            "recap": "Laravel / Production Deployment Overview lets you understand modern mvc routing, .env secrets, and opcache in PHP. Key rule to remember: Point Apache/Nginx DocumentRoot strictly to public/.",
            "practice": "Why keep .env outside public webroot?",
            "solution": "Prevents visitors from downloading database passwords via HTTP."
          }
        ],
        "practicalTask": {
          "title": "Laravel / Production Deployment Overview Practice",
          "goal": "Experiment with Laravel / Production Deployment Overview in PHP.",
          "steps": [
            "Read the lesson overview and trace how Laravel / Production Deployment Overview behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// php artisan serve (Laravel) | OPCache enabled in prod\necho 'Keep secrets in .env outside webroot';",
          "expected": "Keep secrets in .env outside webroot"
        },
        "quiz": [
          {
            "q": "In PHP (Laravel / Production Deployment Overview), which practice should you follow to avoid common mistakes?",
            "options": [
              "Point Apache/Nginx DocumentRoot strictly to public/.",
              "Putting index.php and .env in the same public folder without blocking dotfiles.",
              "Skip testing edge cases and assume defaults handle Laravel / Production Deployment Overview",
              "Copy code blindly without checking PHP output or types"
            ],
            "answer": 0,
            "explain": "Correct! Point Apache/Nginx DocumentRoot strictly to public/."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "PHP + SQLite Guestbook",
        "difficulty": "Beginner",
        "description": "Build a server-rendered guestbook storing messages in SQLite via PDO with XSS escaping.",
        "skills": [
          "PHP 8",
          "PDO",
          "XSS Protection"
        ],
        "requirements": [
          "Form submission + list display.",
          "htmlspecialchars on every displayed field."
        ],
        "setup": "Run php -S localhost:8000.",
        "plan": [
          "Connect PDO('sqlite:db.sqlite').",
          "Insert via prepare/execute.",
          "Render escaped list."
        ],
        "starterCode": "$pdo = new PDO('sqlite:app.db');",
        "explanation": "Built-in SQLite + PHP server makes local testing effortless.",
        "expectedResult": "Secure guestbook web app.",
        "extensions": [
          "Add CSRF token check."
        ]
      }
    ]
  },
  "ruby": {
    "id": "ruby",
    "title": "Ruby",
    "category": "Programming Languages",
    "difficulty": "Beginner",
    "intro": "Ruby is an expressive, human-friendly object-oriented language celebrated for developer happiness and the Ruby on Rails web framework.",
    "prerequisites": [
      "None"
    ],
    "outcomes": [
      "Use Ruby blocks, iterators (.map, .select), and symbols",
      "Define clean classes and modules",
      "Automate tasks and build Rails-ready logic"
    ],
    "modules": [
      {
        "title": "1. Ruby Philosophy & Interactive irb",
        "summary": "Start with Ruby's readable syntax and test expressions in irb.",
        "lessons": [
          {
            "title": "Ruby Philosophy & Interactive irb",
            "overview": "Start with Ruby's readable syntax and test expressions in irb.",
            "why": "Ruby Philosophy & Interactive irb is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Ruby optimizes for clarity and developer joy.",
            "steps": [
              "Start with the core goal: Start with Ruby's readable syntax and test expressions in irb.",
              "Study the standard syntax pattern (`puts 'Hello, Ruby!'`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Ruby!`).",
              "Avoid common pitfalls (Forgetting that puts adds a newline while print does not), then try the Practice Exercise below before moving on."
            ],
            "syntax": "puts 'Hello, Ruby!'",
            "examples": [
              {
                "title": "Ruby Philosophy & Interactive irb — Simple Example",
                "lang": "Ruby",
                "code": "puts 'Hello, Ruby!'",
                "output": "Hello, Ruby!",
                "lineByLine": [
                  "Line 1 (`puts 'Hello, Ruby!'`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Ruby optimizes for clarity and developer joy."
                ]
              }
            ],
            "useCases": [
              "Applying Ruby Philosophy & Interactive irb in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting that puts adds a newline while print does not. Fix: Experiment quickly in irb from your terminal."
            ],
            "bestPractices": [
              "Experiment quickly in irb from your terminal."
            ],
            "recap": "Ruby Philosophy & Interactive irb lets you start with ruby's readable syntax and test expressions in irb in Ruby. Key rule to remember: Experiment quickly in irb from your terminal.",
            "practice": "Print 'Welcome' without trailing newline.",
            "solution": "print 'Welcome'"
          }
        ],
        "practicalTask": {
          "title": "Ruby Philosophy & Interactive irb Practice",
          "goal": "Experiment with Ruby Philosophy & Interactive irb in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Ruby Philosophy & Interactive irb behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "puts 'Hello, Ruby!'",
          "expected": "Hello, Ruby!"
        },
        "quiz": [
          {
            "q": "In Ruby (Ruby Philosophy & Interactive irb), which practice should you follow to avoid common mistakes?",
            "options": [
              "Experiment quickly in irb from your terminal.",
              "Forgetting that puts adds a newline while print does not.",
              "Skip testing edge cases and assume defaults handle Ruby Philosophy & Interactive irb",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Experiment quickly in irb from your terminal."
          }
        ]
      },
      {
        "title": "2. Variables, Symbols & Strings",
        "summary": "Understand strings vs immutable :symbols and string interpolation.",
        "lessons": [
          {
            "title": "Variables, Symbols & Strings",
            "overview": "Understand strings vs immutable :symbols and string interpolation.",
            "why": "Variables, Symbols & Strings is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Symbols (:id, :name) save memory as immutable hash keys.",
            "steps": [
              "Start with the core goal: Understand strings vs immutable :symbols and string interpolation.",
              "Study the standard syntax pattern (`name = 'Asha'`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Asha!`).",
              "Avoid common pitfalls (Using 'Hello, #{name}' with single quotes (does not interpolate!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "name = 'Asha'",
            "examples": [
              {
                "title": "Variables, Symbols & Strings — Simple Example",
                "lang": "Ruby",
                "code": "name = 'Asha'\nputs \"Hello, #{name}!\"",
                "output": "Hello, Asha!",
                "lineByLine": [
                  "Line 1 (`name = 'Asha'`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`puts \"Hello, #{name}!\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Symbols (:id, :name) save memory as immutable hash keys."
                ]
              }
            ],
            "useCases": [
              "Applying Variables, Symbols & Strings in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using 'Hello, #{name}' with single quotes (does not interpolate!). Fix: Use frozen_string_literal: true at the top of Ruby files."
            ],
            "bestPractices": [
              "Use frozen_string_literal: true at the top of Ruby files."
            ],
            "recap": "Variables, Symbols & Strings lets you understand strings vs immutable :symbols and string interpolation in Ruby. Key rule to remember: Use frozen_string_literal: true at the top of Ruby files.",
            "practice": "Create a symbol named status.",
            "solution": ":status"
          }
        ],
        "practicalTask": {
          "title": "Variables, Symbols & Strings Practice",
          "goal": "Experiment with Variables, Symbols & Strings in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Variables, Symbols & Strings behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "name = 'Asha'\nputs \"Hello, #{name}!\"",
          "expected": "Hello, Asha!"
        },
        "quiz": [
          {
            "q": "In Ruby (Variables, Symbols & Strings), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use frozen_string_literal: true at the top of Ruby files.",
              "Using 'Hello, #{name}' with single quotes (does not interpolate!).",
              "Skip testing edge cases and assume defaults handle Variables, Symbols & Strings",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use frozen_string_literal: true at the top of Ruby files."
          }
        ]
      },
      {
        "title": "3. Numbers, Booleans & Truthiness",
        "summary": "Know Ruby's super simple truthiness rule: ONLY false and nil are falsy!",
        "lessons": [
          {
            "title": "Numbers, Booleans & Truthiness",
            "overview": "Know Ruby's super simple truthiness rule: ONLY false and nil are falsy!",
            "why": "Numbers, Booleans & Truthiness is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Unlike Python/JS, 0 and '' are TRUTHY in Ruby!",
            "steps": [
              "Start with the core goal: Know Ruby's super simple truthiness rule: ONLY false and nil are falsy!.",
              "Study the standard syntax pattern (`puts !!0, !!'', !!nil`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true`).",
              "Avoid common pitfalls (Checking `if count` expecting 0 to be falsy), then try the Practice Exercise below before moving on."
            ],
            "syntax": "puts !!0, !!'', !!nil",
            "examples": [
              {
                "title": "Numbers, Booleans & Truthiness — Simple Example",
                "lang": "Ruby",
                "code": "puts !!0, !!'', !!nil",
                "output": "true\ntrue\nfalse",
                "lineByLine": [
                  "Line 1 (`puts !!0, !!'', !!nil`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Unlike Python/JS, 0 and '' are TRUTHY in Ruby!"
                ]
              }
            ],
            "useCases": [
              "Applying Numbers, Booleans & Truthiness in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Checking `if count` expecting 0 to be falsy. Fix: Check explicit `count > 0` or `.empty?`."
            ],
            "bestPractices": [
              "Check explicit `count > 0` or `.empty?`."
            ],
            "recap": "Numbers, Booleans & Truthiness lets you know ruby's super simple truthiness rule: only false and nil are falsy! in Ruby. Key rule to remember: Check explicit `count > 0` or `.empty?`.",
            "practice": "Is empty string '' truthy or falsy in Ruby?",
            "solution": "Truthy (only false and nil are falsy)."
          }
        ],
        "practicalTask": {
          "title": "Numbers, Booleans & Truthiness Practice",
          "goal": "Experiment with Numbers, Booleans & Truthiness in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Numbers, Booleans & Truthiness behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "puts !!0, !!'', !!nil",
          "expected": "true\ntrue\nfalse"
        },
        "quiz": [
          {
            "q": "In Ruby (Numbers, Booleans & Truthiness), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check explicit `count > 0` or `.empty?`.",
              "Checking `if count` expecting 0 to be falsy.",
              "Skip testing edge cases and assume defaults handle Numbers, Booleans & Truthiness",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check explicit `count > 0` or `.empty?`."
          }
        ]
      },
      {
        "title": "4. Arrays & Ranges",
        "summary": "Create dynamic arrays and inclusive (1..5) / exclusive (1...5) ranges.",
        "lessons": [
          {
            "title": "Arrays & Ranges",
            "overview": "Create dynamic arrays and inclusive (1..5) / exclusive (1...5) ranges.",
            "why": "Arrays & Ranges is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Negative indices like arr[-1] read from the end cleanly.",
            "steps": [
              "Start with the core goal: Create dynamic arrays and inclusive (1..5) / exclusive (1...5) ranges.",
              "Study the standard syntax pattern (`arr = (1..5).to_a`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1`).",
              "Avoid common pitfalls (Confusing .. (includes end) with ... (excludes end)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "arr = (1..5).to_a",
            "examples": [
              {
                "title": "Arrays & Ranges — Simple Example",
                "lang": "Ruby",
                "code": "arr = (1..5).to_a\nputs arr.first, arr.last",
                "output": "1\n5",
                "lineByLine": [
                  "Line 1 (`arr = (1..5).to_a`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`puts arr.first, arr.last`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Negative indices like arr[-1] read from the end cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Arrays & Ranges in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Confusing .. (includes end) with ... (excludes end). Fix: Use .empty? and .include?(x) for readable checks."
            ],
            "bestPractices": [
              "Use .empty? and .include?(x) for readable checks."
            ],
            "recap": "Arrays & Ranges lets you create dynamic arrays and inclusive (1..5) / exclusive (1...5) ranges in Ruby. Key rule to remember: Use .empty? and .include?(x) for readable checks.",
            "practice": "Create array [1, 2, 3] using a Range.",
            "solution": "(1..3).to_a"
          }
        ],
        "practicalTask": {
          "title": "Arrays & Ranges Practice",
          "goal": "Experiment with Arrays & Ranges in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Arrays & Ranges behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "arr = (1..5).to_a\nputs arr.first, arr.last",
          "expected": "1\n5"
        },
        "quiz": [
          {
            "q": "In Ruby (Arrays & Ranges), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use .empty? and .include?(x) for readable checks.",
              "Confusing .. (includes end) with ... (excludes end).",
              "Skip testing edge cases and assume defaults handle Arrays & Ranges",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use .empty? and .include?(x) for readable checks."
          }
        ]
      },
      {
        "title": "5. Hashes & Enumerable Blocks",
        "summary": "Process collections cleanly with .each, .map, .select, and blocks.",
        "lessons": [
          {
            "title": "Objects, Symbols & Blocks (.each, .map, .select)",
            "overview": "In Ruby, everything—even numbers like 5—is an object, and blocks ({ |x| ... }) make collection processing concise.",
            "why": "Ruby's expressive blocks eliminate verbose boilerplate loops.",
            "steps": [
              "Use snake_case for variables and methods.",
              "Prefer :symbols for immutable hash keys.",
              "Chain .select and .map with blocks."
            ],
            "syntax": "nums = [1, 2, 3, 4]\nevens = nums.select { |n| n.even? }",
            "examples": [
              {
                "title": "Ruby Hash & Enumerable Pipeline",
                "lang": "Ruby",
                "code": "courses = [\n  { name: 'Ruby', hours: 8 },\n  { name: 'Rails', hours: 16 }\n]\ntotal = courses.sum { |c| c[:hours] }\nputs \"Total hours: #{total}\"\nputs courses.map { |c| c[:name].upcase }.join(', ')",
                "output": "Total hours: 24\nRUBY, RAILS",
                "lineByLine": [
                  "#{total} interpolates expressions inside double-quoted strings.",
                  ".sum and .map accept concise blocks."
                ]
              }
            ],
            "useCases": [
              "Applying Objects, Symbols & Blocks (.each, .map, .select) in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using single quotes 'Hi #{name}' expecting interpolation (only double quotes interpolate). Fix: Use predicate methods ending in ? (empty?, even?) for booleans."
            ],
            "bestPractices": [
              "Use predicate methods ending in ? (empty?, even?) for booleans."
            ],
            "recap": "Ruby blends pure OOP with clean blocks and expressive string interpolation.",
            "practice": "Filter [5, 12, 3, 20] for numbers > 10 and double them.",
            "solution": "p [5, 12, 3, 20].select { |n| n > 10 }.map { |n| n * 2 }"
          }
        ],
        "practicalTask": {
          "title": "Hashes & Enumerable Blocks Mini-Task",
          "goal": "Practice Hashes & Enumerable Blocks in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Objects, Symbols & Blocks (.each, .map, .select) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "courses = [\n  { name: 'Ruby', hours: 8 },\n  { name: 'Rails', hours: 16 }\n]\ntotal = courses.sum { |c| c[:hours] }\nputs \"Total hours: #{total}\"\nputs courses.map { |c| c[:name].upcase }.join(', ')",
          "expected": "Total hours: 24\nRUBY, RAILS"
        },
        "quiz": [
          {
            "q": "In Ruby (Hashes & Enumerable Blocks), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use predicate methods ending in ? (empty?, even?) for booleans.",
              "Using single quotes 'Hi #{name}' expecting interpolation (only double quotes interpolate).",
              "Skip testing edge cases and assume defaults handle Hashes & Enumerable Blocks",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use predicate methods ending in ? (empty?, even?) for booleans."
          }
        ]
      },
      {
        "title": "6. Methods, Default Args & Keyword Args",
        "summary": "Define clean methods with keyword parameters and implicit return.",
        "lessons": [
          {
            "title": "Methods, Default Args & Keyword Args",
            "overview": "Define clean methods with keyword parameters and implicit return.",
            "why": "Methods, Default Args & Keyword Args is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: The last evaluated expression is returned automatically without writing 'return'.",
            "steps": [
              "Start with the core goal: Define clean methods with keyword parameters and implicit return.",
              "Study the standard syntax pattern (`def greet(name:, role: 'Student')`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Ravi (Student)`).",
              "Avoid common pitfalls (Mixing up positional vs keyword arguments when calling), then try the Practice Exercise below before moving on."
            ],
            "syntax": "def greet(name:, role: 'Student')",
            "examples": [
              {
                "title": "Methods, Default Args & Keyword Args — Simple Example",
                "lang": "Ruby",
                "code": "def greet(name:, role: 'Student')\n  \"#{name} (#{role})\"\nend\nputs greet(name: 'Ravi')",
                "output": "Ravi (Student)",
                "lineByLine": [
                  "Line 1 (`def greet(name:, role: 'Student')`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`\"#{name} (#{role})\"`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`end`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`puts greet(name: 'Ravi')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: The last evaluated expression is returned automatically without writing 'return'."
                ]
              }
            ],
            "useCases": [
              "Applying Methods, Default Args & Keyword Args in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Mixing up positional vs keyword arguments when calling. Fix: Use keyword arguments when a method takes 3+ inputs."
            ],
            "bestPractices": [
              "Use keyword arguments when a method takes 3+ inputs."
            ],
            "recap": "Methods, Default Args & Keyword Args lets you define clean methods with keyword parameters and implicit return in Ruby. Key rule to remember: Use keyword arguments when a method takes 3+ inputs.",
            "practice": "Predicate method naming convention in Ruby?",
            "solution": "Ends with '?' (e.g., valid?)"
          }
        ],
        "practicalTask": {
          "title": "Methods, Default Args & Keyword Args Practice",
          "goal": "Experiment with Methods, Default Args & Keyword Args in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Methods, Default Args & Keyword Args behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "def greet(name:, role: 'Student')\n  \"#{name} (#{role})\"\nend\nputs greet(name: 'Ravi')",
          "expected": "Ravi (Student)"
        },
        "quiz": [
          {
            "q": "In Ruby (Methods, Default Args & Keyword Args), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use keyword arguments when a method takes 3+ inputs.",
              "Mixing up positional vs keyword arguments when calling.",
              "Skip testing edge cases and assume defaults handle Methods, Default Args & Keyword Args",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use keyword arguments when a method takes 3+ inputs."
          }
        ]
      },
      {
        "title": "7. Control Flow: if, unless, case",
        "summary": "Write natural conditionals with unless and inline modifiers.",
        "lessons": [
          {
            "title": "Control Flow: if, unless, case",
            "overview": "Write natural conditionals with unless and inline modifiers.",
            "why": "Control Flow: if, unless, case is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: unless means 'if not'—great for single clean conditions.",
            "steps": [
              "Start with the core goal: Write natural conditionals with unless and inline modifiers.",
              "Study the standard syntax pattern (`score = 85`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Passed`).",
              "Avoid common pitfalls (Writing confusing `unless !cond` double negatives), then try the Practice Exercise below before moving on."
            ],
            "syntax": "score = 85",
            "examples": [
              {
                "title": "Control Flow: if, unless, case — Simple Example",
                "lang": "Ruby",
                "code": "score = 85\nputs 'Passed' unless score < 50",
                "output": "Passed",
                "lineByLine": [
                  "Line 1 (`score = 85`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`puts 'Passed' unless score < 50`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: unless means 'if not'—great for single clean conditions."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow: if, unless, case in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing confusing `unless !cond` double negatives. Fix: Never combine unless with else; use standard if/else instead."
            ],
            "bestPractices": [
              "Never combine unless with else; use standard if/else instead."
            ],
            "recap": "Control Flow: if, unless, case lets you write natural conditionals with unless and inline modifiers in Ruby. Key rule to remember: Never combine unless with else; use standard if/else instead.",
            "practice": "Write an inline if printing 'Hot' when temp > 30.",
            "solution": "puts 'Hot' if temp > 30"
          }
        ],
        "practicalTask": {
          "title": "Control Flow: if, unless, case Practice",
          "goal": "Experiment with Control Flow: if, unless, case in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Control Flow: if, unless, case behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "score = 85\nputs 'Passed' unless score < 50",
          "expected": "Passed"
        },
        "quiz": [
          {
            "q": "In Ruby (Control Flow: if, unless, case), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never combine unless with else; use standard if/else instead.",
              "Writing confusing `unless !cond` double negatives.",
              "Skip testing edge cases and assume defaults handle Control Flow: if, unless, case",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never combine unless with else; use standard if/else instead."
          }
        ]
      },
      {
        "title": "8. Safe Navigation (&.) & Nil Handling",
        "summary": "Avoid NoMethodError on nil using &. safe navigation.",
        "lessons": [
          {
            "title": "Safe Navigation (&.) & Nil Handling",
            "overview": "Avoid NoMethodError on nil using &. safe navigation.",
            "why": "Safe Navigation (&.) & Nil Handling is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: &. returns nil instead of crashing if receiver is nil.",
            "steps": [
              "Start with the core goal: Avoid NoMethodError on nil using &. safe navigation.",
              "Study the standard syntax pattern (`user = nil`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Guest`).",
              "Avoid common pitfalls (Calling .downcase directly on params that might be nil), then try the Practice Exercise below before moving on."
            ],
            "syntax": "user = nil",
            "examples": [
              {
                "title": "Safe Navigation (&.) & Nil Handling — Simple Example",
                "lang": "Ruby",
                "code": "user = nil\nputs user&.upcase || 'Guest'",
                "output": "Guest",
                "lineByLine": [
                  "Line 1 (`user = nil`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`puts user&.upcase || 'Guest'`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: &. returns nil instead of crashing if receiver is nil."
                ]
              }
            ],
            "useCases": [
              "Applying Safe Navigation (&.) & Nil Handling in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Calling .downcase directly on params that might be nil. Fix: Chain &. and || fallback for optional values."
            ],
            "bestPractices": [
              "Chain &. and || fallback for optional values."
            ],
            "recap": "Safe Navigation (&.) & Nil Handling lets you avoid nomethoderror on nil using &. safe navigation in Ruby. Key rule to remember: Chain &. and || fallback for optional values.",
            "practice": "Safely get length of possibly-nil string s.",
            "solution": "s&.length || 0"
          }
        ],
        "practicalTask": {
          "title": "Safe Navigation (&.) & Nil Handling Practice",
          "goal": "Experiment with Safe Navigation (&.) & Nil Handling in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Safe Navigation (&.) & Nil Handling behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "user = nil\nputs user&.upcase || 'Guest'",
          "expected": "Guest"
        },
        "quiz": [
          {
            "q": "In Ruby (Safe Navigation (&.) & Nil Handling), which practice should you follow to avoid common mistakes?",
            "options": [
              "Chain &. and || fallback for optional values.",
              "Calling .downcase directly on params that might be nil.",
              "Skip testing edge cases and assume defaults handle Safe Navigation (&.) & Nil Handling",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Chain &. and || fallback for optional values."
          }
        ]
      },
      {
        "title": "9. Classes, attr_accessor & Modules",
        "summary": "Model OOP entities cleanly and share mixins with Module.",
        "lessons": [
          {
            "title": "Classes, attr_accessor & Modules",
            "overview": "Model OOP entities cleanly and share mixins with Module.",
            "why": "Classes, attr_accessor & Modules is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: attr_reader/attr_accessor generate getters/setters automatically.",
            "steps": [
              "Start with the core goal: Model OOP entities cleanly and share mixins with Module.",
              "Study the standard syntax pattern (`class Course`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Ruby`).",
              "Avoid common pitfalls (Forgetting '@' on instance variables inside methods (creates a local variable!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "class Course",
            "examples": [
              {
                "title": "Classes, attr_accessor & Modules — Simple Example",
                "lang": "Ruby",
                "code": "class Course\n  attr_reader :title\n  def initialize(title); @title = title; end\nend\nputs Course.new('Ruby').title",
                "output": "Ruby",
                "lineByLine": [
                  "Line 1 (`class Course`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`attr_reader :title`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`def initialize(title); @title = title; end`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`end`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`puts Course.new('Ruby').title`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: attr_reader/attr_accessor generate getters/setters automatically."
                ]
              }
            ],
            "useCases": [
              "Applying Classes, attr_accessor & Modules in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting '@' on instance variables inside methods (creates a local variable!). Fix: Prefer composition and Module mixins over deep inheritance."
            ],
            "bestPractices": [
              "Prefer composition and Module mixins over deep inheritance."
            ],
            "recap": "Classes, attr_accessor & Modules lets you model oop entities cleanly and share mixins with module in Ruby. Key rule to remember: Prefer composition and Module mixins over deep inheritance.",
            "practice": "Shortcut creating both getter and setter for :name?",
            "solution": "attr_accessor :name"
          }
        ],
        "practicalTask": {
          "title": "Classes, attr_accessor & Modules Practice",
          "goal": "Experiment with Classes, attr_accessor & Modules in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Classes, attr_accessor & Modules behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "class Course\n  attr_reader :title\n  def initialize(title); @title = title; end\nend\nputs Course.new('Ruby').title",
          "expected": "Ruby"
        },
        "quiz": [
          {
            "q": "In Ruby (Classes, attr_accessor & Modules), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer composition and Module mixins over deep inheritance.",
              "Forgetting '@' on instance variables inside methods (creates a local variable!).",
              "Skip testing edge cases and assume defaults handle Classes, attr_accessor & Modules",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer composition and Module mixins over deep inheritance."
          }
        ]
      },
      {
        "title": "10. Blocks, Procs & Lambdas",
        "summary": "Pass reusable behavior into methods using yield or -> lambdas.",
        "lessons": [
          {
            "title": "Blocks, Procs & Lambdas",
            "overview": "Pass reusable behavior into methods using yield or -> lambdas.",
            "why": "Blocks, Procs & Lambdas is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Lambdas check exact argument counts cleanly.",
            "steps": [
              "Start with the core goal: Pass reusable behavior into methods using yield or -> lambdas.",
              "Study the standard syntax pattern (`double = ->(x) { x * 2 }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`[2, 4, 6]`).",
              "Avoid common pitfalls (Using 'return' inside a Proc (returns from enclosing method, unlike Lambda!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "double = ->(x) { x * 2 }",
            "examples": [
              {
                "title": "Blocks, Procs & Lambdas — Simple Example",
                "lang": "Ruby",
                "code": "double = ->(x) { x * 2 }\nputs [1, 2, 3].map(&double).inspect",
                "output": "[2, 4, 6]",
                "lineByLine": [
                  "Line 1 (`double = ->(x) { x * 2 }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`puts [1, 2, 3].map(&double).inspect`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Lambdas check exact argument counts cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Blocks, Procs & Lambdas in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using 'return' inside a Proc (returns from enclosing method, unlike Lambda!). Fix: Prefer ->(x) { ... } lambdas when storing callables in variables."
            ],
            "bestPractices": [
              "Prefer ->(x) { ... } lambdas when storing callables in variables."
            ],
            "recap": "Blocks, Procs & Lambdas lets you pass reusable behavior into methods using yield or -> lambdas in Ruby. Key rule to remember: Prefer ->(x) { ... } lambdas when storing callables in variables.",
            "practice": "Call a lambda named fn with argument 5.",
            "solution": "fn.call(5)"
          }
        ],
        "practicalTask": {
          "title": "Blocks, Procs & Lambdas Practice",
          "goal": "Experiment with Blocks, Procs & Lambdas in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Blocks, Procs & Lambdas behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "double = ->(x) { x * 2 }\nputs [1, 2, 3].map(&double).inspect",
          "expected": "[2, 4, 6]"
        },
        "quiz": [
          {
            "q": "In Ruby (Blocks, Procs & Lambdas), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer ->(x) { ... } lambdas when storing callables in variables.",
              "Using 'return' inside a Proc (returns from enclosing method, unlike Lambda!).",
              "Skip testing edge cases and assume defaults handle Blocks, Procs & Lambdas",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer ->(x) { ... } lambdas when storing callables in variables."
          }
        ]
      },
      {
        "title": "11. Exceptions (begin / rescue / ensure)",
        "summary": "Handle runtime errors gracefully and clean up resources.",
        "lessons": [
          {
            "title": "Exceptions (begin / rescue / ensure)",
            "overview": "Handle runtime errors gracefully and clean up resources.",
            "why": "Exceptions (begin / rescue / ensure) is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Catch specific exception classes rather than bare rescue.",
            "steps": [
              "Start with the core goal: Handle runtime errors gracefully and clean up resources.",
              "Study the standard syntax pattern (`begin`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Bad int: invalid value for Integer(): \"abc\"`).",
              "Avoid common pitfalls (Writing bare `rescue => e` swallowing Syntax/System bugs), then try the Practice Exercise below before moving on."
            ],
            "syntax": "begin",
            "examples": [
              {
                "title": "Exceptions (begin / rescue / ensure) — Simple Example",
                "lang": "Ruby",
                "code": "begin\n  Integer('abc')\nrescue ArgumentError => e\n  puts \"Bad int: #{e.message}\"\nend",
                "output": "Bad int: invalid value for Integer(): \"abc\"",
                "lineByLine": [
                  "Line 1 (`begin`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`Integer('abc')`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`rescue ArgumentError => e`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`puts \"Bad int: #{e.message}\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`end`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Catch specific exception classes rather than bare rescue."
                ]
              }
            ],
            "useCases": [
              "Applying Exceptions (begin / rescue / ensure) in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing bare `rescue => e` swallowing Syntax/System bugs. Fix: Use ensure for guaranteed cleanup (like finally)."
            ],
            "bestPractices": [
              "Use ensure for guaranteed cleanup (like finally)."
            ],
            "recap": "Exceptions (begin / rescue / ensure) lets you handle runtime errors gracefully and clean up resources in Ruby. Key rule to remember: Use ensure for guaranteed cleanup (like finally).",
            "practice": "Keyword equivalent to Python's finally in Ruby?",
            "solution": "ensure"
          }
        ],
        "practicalTask": {
          "title": "Exceptions (begin / rescue / ensure) Practice",
          "goal": "Experiment with Exceptions (begin / rescue / ensure) in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Exceptions (begin / rescue / ensure) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "begin\n  Integer('abc')\nrescue ArgumentError => e\n  puts \"Bad int: #{e.message}\"\nend",
          "expected": "Bad int: invalid value for Integer(): \"abc\""
        },
        "quiz": [
          {
            "q": "In Ruby (Exceptions (begin / rescue / ensure)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use ensure for guaranteed cleanup (like finally).",
              "Writing bare `rescue => e` swallowing Syntax/System bugs.",
              "Skip testing edge cases and assume defaults handle Exceptions (begin / rescue / ensure)",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use ensure for guaranteed cleanup (like finally)."
          }
        ]
      },
      {
        "title": "12. File I/O & JSON Processing",
        "summary": "Read/write files safely with File.open blocks and JSON.",
        "lessons": [
          {
            "title": "File I/O & JSON Processing",
            "overview": "Read/write files safely with File.open blocks and JSON.",
            "why": "File I/O & JSON Processing is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: File.open('a.txt', 'w') { |f| f.puts 'hi' } auto-closes the file.",
            "steps": [
              "Start with the core goal: Read/write files safely with File.open blocks and JSON.",
              "Study the standard syntax pattern (`require 'json'`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true`).",
              "Avoid common pitfalls (Leaving File.open handles unclosed without a block), then try the Practice Exercise below before moving on."
            ],
            "syntax": "require 'json'",
            "examples": [
              {
                "title": "File I/O & JSON Processing — Simple Example",
                "lang": "Ruby",
                "code": "require 'json'\ndata = JSON.parse('{\"ok\":true}')\nputs data['ok']",
                "output": "true",
                "lineByLine": [
                  "Line 1 (`require 'json'`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`data = JSON.parse('{\"ok\":true}')`): Executes a core Ruby step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`puts data['ok']`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: File.open('a.txt', 'w') { |f| f.puts 'hi' } auto-closes the file."
                ]
              }
            ],
            "useCases": [
              "Applying File I/O & JSON Processing in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Leaving File.open handles unclosed without a block. Fix: Always pass a block to File.open or use File.read/File.write."
            ],
            "bestPractices": [
              "Always pass a block to File.open or use File.read/File.write."
            ],
            "recap": "File I/O & JSON Processing lets you read/write files safely with file.open blocks and json in Ruby. Key rule to remember: Always pass a block to File.open or use File.read/File.write.",
            "practice": "Serialize a Ruby hash to JSON string.",
            "solution": "JSON.generate(hash)"
          }
        ],
        "practicalTask": {
          "title": "File I/O & JSON Processing Practice",
          "goal": "Experiment with File I/O & JSON Processing in Ruby.",
          "steps": [
            "Read the lesson overview and trace how File I/O & JSON Processing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "require 'json'\ndata = JSON.parse('{\"ok\":true}')\nputs data['ok']",
          "expected": "true"
        },
        "quiz": [
          {
            "q": "In Ruby (File I/O & JSON Processing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always pass a block to File.open or use File.read/File.write.",
              "Leaving File.open handles unclosed without a block.",
              "Skip testing edge cases and assume defaults handle File I/O & JSON Processing",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always pass a block to File.open or use File.read/File.write."
          }
        ]
      },
      {
        "title": "13. Gems & Bundler (Gemfile)",
        "summary": "Manage packages reproducibly with Gemfile and bundle exec.",
        "lessons": [
          {
            "title": "Gems & Bundler (Gemfile)",
            "overview": "Manage packages reproducibly with Gemfile and bundle exec.",
            "why": "Gems & Bundler (Gemfile) is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Gemfile.lock locks exact dependency versions across machines.",
            "steps": [
              "Start with the core goal: Manage packages reproducibly with Gemfile and bundle exec.",
              "Study the standard syntax pattern (`# Gemfile: source 'https://rubygems.org'; gem 'rspec'`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run bundle install`).",
              "Avoid common pitfalls (Installing gems globally and hitting version conflicts across projects), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Gemfile: source 'https://rubygems.org'; gem 'rspec'",
            "examples": [
              {
                "title": "Gems & Bundler (Gemfile) — Simple Example",
                "lang": "Ruby",
                "code": "# Gemfile: source 'https://rubygems.org'; gem 'rspec'\nputs 'Run bundle install'",
                "output": "Run bundle install",
                "lineByLine": [
                  "Line 1 (Comment): Gemfile: source 'https://rubygems.org'; gem 'rspec'",
                  "Line 2 (`puts 'Run bundle install'`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Gemfile.lock locks exact dependency versions across machines."
                ]
              }
            ],
            "useCases": [
              "Applying Gems & Bundler (Gemfile) in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Installing gems globally and hitting version conflicts across projects. Fix: Run project scripts via bundle exec."
            ],
            "bestPractices": [
              "Run project scripts via bundle exec."
            ],
            "recap": "Gems & Bundler (Gemfile) lets you manage packages reproducibly with gemfile and bundle exec in Ruby. Key rule to remember: Run project scripts via bundle exec.",
            "practice": "File locking exact gem versions?",
            "solution": "Gemfile.lock"
          }
        ],
        "practicalTask": {
          "title": "Gems & Bundler (Gemfile) Practice",
          "goal": "Experiment with Gems & Bundler (Gemfile) in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Gems & Bundler (Gemfile) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Gemfile: source 'https://rubygems.org'; gem 'rspec'\nputs 'Run bundle install'",
          "expected": "Run bundle install"
        },
        "quiz": [
          {
            "q": "In Ruby (Gems & Bundler (Gemfile)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run project scripts via bundle exec.",
              "Installing gems globally and hitting version conflicts across projects.",
              "Skip testing edge cases and assume defaults handle Gems & Bundler (Gemfile)",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run project scripts via bundle exec."
          }
        ]
      },
      {
        "title": "14. Testing with RSpec / Minitest",
        "summary": "Write readable behavior specs in RSpec.",
        "lessons": [
          {
            "title": "Testing with RSpec / Minitest",
            "overview": "Write readable behavior specs in RSpec.",
            "why": "Testing with RSpec / Minitest is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Descriptive it '...' blocks double as living documentation.",
            "steps": [
              "Start with the core goal: Write readable behavior specs in RSpec.",
              "Study the standard syntax pattern (`# expect(2 + 3).to eq(5)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Minitest ships with Ruby; RSpec is widely used in Rails`).",
              "Avoid common pitfalls (Testing implementation internals instead of public method outputs), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# expect(2 + 3).to eq(5)",
            "examples": [
              {
                "title": "Testing with RSpec / Minitest — Simple Example",
                "lang": "Ruby",
                "code": "# expect(2 + 3).to eq(5)\nputs 'Minitest ships with Ruby; RSpec is widely used in Rails'",
                "output": "Minitest ships with Ruby; RSpec is widely used in Rails",
                "lineByLine": [
                  "Line 1 (Comment): expect(2 + 3).to eq(5)",
                  "Line 2 (`puts 'Minitest ships with Ruby; RSpec is widely used in Rails'`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Descriptive it '...' blocks double as living documentation."
                ]
              }
            ],
            "useCases": [
              "Applying Testing with RSpec / Minitest in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Testing implementation internals instead of public method outputs."
            ],
            "bestPractices": [
              "Run rspec before opening pull requests."
            ],
            "recap": "Testing with RSpec / Minitest lets you write readable behavior specs in rspec in Ruby. Key rule to remember: Run rspec before opening pull requests.",
            "practice": "Assertion style in RSpec?",
            "solution": "expect(actual).to eq(expected)"
          }
        ],
        "practicalTask": {
          "title": "Testing with RSpec / Minitest Practice",
          "goal": "Experiment with Testing with RSpec / Minitest in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Testing with RSpec / Minitest behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# expect(2 + 3).to eq(5)\nputs 'Minitest ships with Ruby; RSpec is widely used in Rails'",
          "expected": "Minitest ships with Ruby; RSpec is widely used in Rails"
        },
        "quiz": [
          {
            "q": "In Ruby (Testing with RSpec / Minitest), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run rspec before opening pull requests.",
              "Testing implementation internals instead of public method outputs.",
              "Skip testing edge cases and assume defaults handle Testing with RSpec / Minitest",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run rspec before opening pull requests."
          }
        ]
      },
      {
        "title": "15. Ruby on Rails Overview",
        "summary": "See how Rails turns Ruby conventions into rapid full-stack web apps.",
        "lessons": [
          {
            "title": "Ruby on Rails Overview",
            "overview": "See how Rails turns Ruby conventions into rapid full-stack web apps.",
            "why": "Ruby on Rails Overview is an essential building block in Ruby. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: ActiveRecord, migrations, and RESTful routes ship ready out of the box.",
            "steps": [
              "Start with the core goal: See how Rails turns Ruby conventions into rapid full-stack web apps.",
              "Study the standard syntax pattern (`# rails new techapp -> MVC (Models, Views, Controllers)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Convention over Configuration`).",
              "Avoid common pitfalls (Putting complex SQL and domain logic inside Controllers ('fat controllers')), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# rails new techapp -> MVC (Models, Views, Controllers)",
            "examples": [
              {
                "title": "Ruby on Rails Overview — Simple Example",
                "lang": "Ruby",
                "code": "# rails new techapp -> MVC (Models, Views, Controllers)\nputs 'Convention over Configuration'",
                "output": "Convention over Configuration",
                "lineByLine": [
                  "Line 1 (Comment): rails new techapp -> MVC (Models, Views, Controllers)",
                  "Line 2 (`puts 'Convention over Configuration'`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: ActiveRecord, migrations, and RESTful routes ship ready out of the box."
                ]
              }
            ],
            "useCases": [
              "Applying Ruby on Rails Overview in day-to-day Ruby development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Putting complex SQL and domain logic inside Controllers ('fat controllers'). Fix: Keep controllers thin; put domain logic in models/service objects."
            ],
            "bestPractices": [
              "Keep controllers thin; put domain logic in models/service objects."
            ],
            "recap": "Ruby on Rails Overview lets you see how rails turns ruby conventions into rapid full-stack web apps in Ruby. Key rule to remember: Keep controllers thin; put domain logic in models/service objects.",
            "practice": "Rails ORM layer name?",
            "solution": "ActiveRecord"
          }
        ],
        "practicalTask": {
          "title": "Ruby on Rails Overview Practice",
          "goal": "Experiment with Ruby on Rails Overview in Ruby.",
          "steps": [
            "Read the lesson overview and trace how Ruby on Rails Overview behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# rails new techapp -> MVC (Models, Views, Controllers)\nputs 'Convention over Configuration'",
          "expected": "Convention over Configuration"
        },
        "quiz": [
          {
            "q": "In Ruby (Ruby on Rails Overview), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep controllers thin; put domain logic in models/service objects.",
              "Putting complex SQL and domain logic inside Controllers ('fat controllers').",
              "Skip testing edge cases and assume defaults handle Ruby on Rails Overview",
              "Copy code blindly without checking Ruby output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep controllers thin; put domain logic in models/service objects."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "CLI Flashcard Quizzer in Ruby",
        "difficulty": "Beginner",
        "description": "Build an interactive terminal flashcard trainer tracking right/wrong counts.",
        "skills": [
          "Ruby Classes",
          "Hashes",
          "Blocks"
        ],
        "requirements": [
          "Shuffle cards with .shuffle.",
          "Calculate final accuracy %."
        ],
        "setup": "Run ruby quiz.rb.",
        "plan": [
          "Store Q&A in array of hashes.",
          "Loop with .each.",
          "Print score summary."
        ],
        "starterCode": "cards = [{ q: 'Array length method?', a: 'length' }]",
        "explanation": "Ruby's Array#shuffle and gets.chomp make CLI tools clean.",
        "expectedResult": "Fun terminal quizzer.",
        "extensions": [
          "Load cards from JSON."
        ]
      }
    ]
  },
  "elixir": {
    "id": "elixir",
    "title": "Elixir",
    "category": "Backend Development",
    "difficulty": "Advanced",
    "intro": "Elixir is a functional, concurrent language running on the battle-tested Erlang BEAM VM—ideal for fault-tolerant, real-time distributed systems.",
    "prerequisites": [
      "Basic programming experience in any language"
    ],
    "outcomes": [
      "Use immutable data and pattern matching",
      "Chain transformations cleanly with the pipe operator |>",
      "Understand lightweight BEAM processes and supervision"
    ],
    "modules": [
      {
        "title": "1. Elixir, Erlang BEAM & iex",
        "summary": "Meet the fault-tolerant BEAM VM and interactive iex shell.",
        "lessons": [
          {
            "title": "Elixir, Erlang BEAM & iex",
            "overview": "Meet the fault-tolerant BEAM VM and interactive iex shell.",
            "why": "Elixir, Erlang BEAM & iex is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: BEAM powers ultra-reliable telecom, chat (WhatsApp/Discord), and IoT systems.",
            "steps": [
              "Start with the core goal: Meet the fault-tolerant BEAM VM and interactive iex shell.",
              "Study the standard syntax pattern (`IO.puts(\"Hello, Elixir!\")`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Elixir!`).",
              "Avoid common pitfalls (Forgetting double quotes for strings (single quotes are charlists!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "IO.puts(\"Hello, Elixir!\")",
            "examples": [
              {
                "title": "Elixir, Erlang BEAM & iex — Simple Example",
                "lang": "Elixir",
                "code": "IO.puts(\"Hello, Elixir!\")",
                "output": "Hello, Elixir!",
                "lineByLine": [
                  "Line 1 (`IO.puts(\"Hello, Elixir!\")`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: BEAM powers ultra-reliable telecom, chat (WhatsApp/Discord), and IoT systems."
                ]
              }
            ],
            "useCases": [
              "Applying Elixir, Erlang BEAM & iex in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting double quotes for strings (single quotes are charlists!). Fix: Use \"double quotes\" for UTF-8 strings everywhere."
            ],
            "bestPractices": [
              "Use \"double quotes\" for UTF-8 strings everywhere."
            ],
            "recap": "Elixir, Erlang BEAM & iex lets you meet the fault-tolerant beam vm and interactive iex shell in Elixir. Key rule to remember: Use \"double quotes\" for UTF-8 strings everywhere.",
            "practice": "Print a value for debugging in Elixir.",
            "solution": "IO.inspect(value)"
          }
        ],
        "practicalTask": {
          "title": "Elixir, Erlang BEAM & iex Practice",
          "goal": "Experiment with Elixir, Erlang BEAM & iex in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Elixir, Erlang BEAM & iex behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "IO.puts(\"Hello, Elixir!\")",
          "expected": "Hello, Elixir!"
        },
        "quiz": [
          {
            "q": "In Elixir (Elixir, Erlang BEAM & iex), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use \"double quotes\" for UTF-8 strings everywhere.",
              "Forgetting double quotes for strings (single quotes are charlists!).",
              "Skip testing edge cases and assume defaults handle Elixir, Erlang BEAM & iex",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use \"double quotes\" for UTF-8 strings everywhere."
          }
        ]
      },
      {
        "title": "2. Immutability & Basic Types",
        "summary": "Understand immutable bindings, atoms (:ok), tuples, and maps.",
        "lessons": [
          {
            "title": "Immutability & Basic Types",
            "overview": "Understand immutable bindings, atoms (:ok), tuples, and maps.",
            "why": "Immutability & Basic Types is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Data is never mutated in place—updates return new lightweight structural copies.",
            "steps": [
              "Start with the core goal: Understand immutable bindings, atoms (:ok), tuples, and maps.",
              "Study the standard syntax pattern (`user = %{name: \"Asha\", role: :student}`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha`).",
              "Avoid common pitfalls (Expecting variables inside an inner block to mutate outer bindings), then try the Practice Exercise below before moving on."
            ],
            "syntax": "user = %{name: \"Asha\", role: :student}",
            "examples": [
              {
                "title": "Immutability & Basic Types — Simple Example",
                "lang": "Elixir",
                "code": "user = %{name: \"Asha\", role: :student}\nIO.puts(user.name)",
                "output": "Asha",
                "lineByLine": [
                  "Line 1 (`user = %{name: \"Asha\", role: :student}`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`IO.puts(user.name)`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Data is never mutated in place—updates return new lightweight structural copies."
                ]
              }
            ],
            "useCases": [
              "Applying Immutability & Basic Types in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Expecting variables inside an inner block to mutate outer bindings. Fix: Always capture updated return values: user = %{user | role: :mentor}."
            ],
            "bestPractices": [
              "Always capture updated return values: user = %{user | role: :mentor}."
            ],
            "recap": "Immutability & Basic Types lets you understand immutable bindings, atoms (:ok), tuples, and maps in Elixir. Key rule to remember: Always capture updated return values: user = %{user | role: :mentor}.",
            "practice": "Update :role on user map cleanly.",
            "solution": "%{user | role: :mentor}"
          }
        ],
        "practicalTask": {
          "title": "Immutability & Basic Types Practice",
          "goal": "Experiment with Immutability & Basic Types in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Immutability & Basic Types behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "user = %{name: \"Asha\", role: :student}\nIO.puts(user.name)",
          "expected": "Asha"
        },
        "quiz": [
          {
            "q": "In Elixir (Immutability & Basic Types), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always capture updated return values: user = %{user | role: :mentor}.",
              "Expecting variables inside an inner block to mutate outer bindings.",
              "Skip testing edge cases and assume defaults handle Immutability & Basic Types",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always capture updated return values: user = %{user | role: :mentor}."
          }
        ]
      },
      {
        "title": "3. Pattern Matching & Pipe |>",
        "summary": "Match shapes with = and chain pipelines cleanly with |>.",
        "lessons": [
          {
            "title": "Pattern Matching & The Pipe Operator |>",
            "overview": "In Elixir, = is a match operator that binds variables by matching shapes, and |> passes the result of one function as the first argument to the next.",
            "why": "Immutability + pattern matching eliminate shared-state bugs in highly concurrent servers.",
            "steps": [
              "Start with the core goal: In Elixir, = is a match operator that binds variables by matching shapes, and |> passes the result of one function as the first argument to the next.",
              "Study the standard syntax pattern (`[1, 2, 3, 4]`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`%{\"elixir\" => 2, \"is\" => 1, \"fast\" => 1, \"scales\" => 1}`).",
              "Avoid common pitfalls (Expecting x = 1; list = [x]; x = 2 to mutate existing lists—data is always immutable), then try the Practice Exercise below before moving on."
            ],
            "syntax": "[1, 2, 3, 4]\n|> Enum.filter(&(rem(&1, 2) == 0))\n|> Enum.map(&(&1 * 10))",
            "examples": [
              {
                "title": "Elixir Pipeline & Pattern Match",
                "lang": "Elixir",
                "code": "defmodule TextStats do\n  def top_words(text) do\n    text\n    |> String.downcase()\n    |> String.split()\n    |> Enum.frequencies()\n  end\nend\n\nIO.inspect(TextStats.top_words(\"Elixir is fast Elixir scales\"))",
                "output": "%{\"elixir\" => 2, \"is\" => 1, \"fast\" => 1, \"scales\" => 1}",
                "lineByLine": [
                  "Line 1 (`defmodule TextStats do`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`def top_words(text) do`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`text`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`|> String.downcase()`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`|> String.split()`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`|> Enum.frequencies()`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: |> feeds the output of String.downcase directly into String.split."
                ]
              }
            ],
            "useCases": [
              "Applying Pattern Matching & The Pipe Operator |> in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Expecting x = 1; list = [x]; x = 2 to mutate existing lists—data is always immutable. Fix: Use {:ok, val} / {:error, reason} tuples for clean control flow."
            ],
            "bestPractices": [
              "Use {:ok, val} / {:error, reason} tuples for clean control flow."
            ],
            "recap": "Elixir pairs readable |> pipelines with BEAM fault tolerance.",
            "practice": "Use |> to trim '  hello  ' and uppercase it.",
            "solution": "\"  hello  \" |> String.trim() |> String.upcase()"
          }
        ],
        "practicalTask": {
          "title": "Pattern Matching & Pipe |> Mini-Task",
          "goal": "Practice Pattern Matching & Pipe |> in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Pattern Matching & The Pipe Operator |> behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "defmodule TextStats do\n  def top_words(text) do\n    text\n    |> String.downcase()\n    |> String.split()\n    |> Enum.frequencies()\n  end\nend\n\nIO.inspect(TextStats.top_words(\"Elixir is fast Elixir scales\"))",
          "expected": "%{\"elixir\" => 2, \"is\" => 1, \"fast\" => 1, \"scales\" => 1}"
        },
        "quiz": [
          {
            "q": "In Elixir (Pattern Matching & Pipe |>), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use {:ok, val} / {:error, reason} tuples for clean control flow.",
              "Expecting x = 1; list = [x]; x = 2 to mutate existing lists—data is always immutable.",
              "Skip testing edge cases and assume defaults handle Pattern Matching & Pipe |>",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use {:ok, val} / {:error, reason} tuples for clean control flow."
          }
        ]
      },
      {
        "title": "4. Lists, Keyword Lists & Recursion",
        "summary": "Understand linked lists [head | tail] and O(1) prepending.",
        "lessons": [
          {
            "title": "Lists, Keyword Lists & Recursion",
            "overview": "Understand linked lists [head | tail] and O(1) prepending.",
            "why": "Lists, Keyword Lists & Recursion is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prepending [0 | list] is O(1); appending list ++ [4] copies the list.",
            "steps": [
              "Start with the core goal: Understand linked lists [head | tail] and O(1) prepending.",
              "Study the standard syntax pattern (`[head | tail] = [1, 2, 3]`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Head: 1, Tail len: 2`).",
              "Avoid common pitfalls (Using list ++ [item] inside large loops), then try the Practice Exercise below before moving on."
            ],
            "syntax": "[head | tail] = [1, 2, 3]",
            "examples": [
              {
                "title": "Lists, Keyword Lists & Recursion — Simple Example",
                "lang": "Elixir",
                "code": "[head | tail] = [1, 2, 3]\nIO.puts(\"Head: #{head}, Tail len: #{length(tail)}\")",
                "output": "Head: 1, Tail len: 2",
                "lineByLine": [
                  "Line 1 (`[head | tail] = [1, 2, 3]`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`IO.puts(\"Head: #{head}, Tail len: #{length(tail)}\")`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Prepending [0 | list] is O(1); appending list ++ [4] copies the list."
                ]
              }
            ],
            "useCases": [
              "Applying Lists, Keyword Lists & Recursion in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using list ++ [item] inside large loops. Fix: Prepend items in loops and Enum.reverse once at the end."
            ],
            "bestPractices": [
              "Prepend items in loops and Enum.reverse once at the end."
            ],
            "recap": "Lists, Keyword Lists & Recursion lets you understand linked lists [head | tail] and o(1) prepending in Elixir. Key rule to remember: Prepend items in loops and Enum.reverse once at the end.",
            "practice": "Pattern match the first item of [10, 20, 30].",
            "solution": "[first | _rest] = [10, 20, 30]"
          }
        ],
        "practicalTask": {
          "title": "Lists, Keyword Lists & Recursion Practice",
          "goal": "Experiment with Lists, Keyword Lists & Recursion in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Lists, Keyword Lists & Recursion behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "[head | tail] = [1, 2, 3]\nIO.puts(\"Head: #{head}, Tail len: #{length(tail)}\")",
          "expected": "Head: 1, Tail len: 2"
        },
        "quiz": [
          {
            "q": "In Elixir (Lists, Keyword Lists & Recursion), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prepend items in loops and Enum.reverse once at the end.",
              "Using list ++ [item] inside large loops.",
              "Skip testing edge cases and assume defaults handle Lists, Keyword Lists & Recursion",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prepend items in loops and Enum.reverse once at the end."
          }
        ]
      },
      {
        "title": "5. Modules & Multi-Clause Functions",
        "summary": "Define clean modules with defmodule and pattern-matched function heads.",
        "lessons": [
          {
            "title": "Modules & Multi-Clause Functions",
            "overview": "Define clean modules with defmodule and pattern-matched function heads.",
            "why": "Modules & Multi-Clause Functions is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Elixir matches the first function clause whose parameters and guards fit!",
            "steps": [
              "Start with the core goal: Define clean modules with defmodule and pattern-matched function heads.",
              "Study the standard syntax pattern (`defmodule Math do`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{:ok, 5.0}`).",
              "Avoid common pitfalls (Putting specific patterns AFTER a catch-all clause), then try the Practice Exercise below before moving on."
            ],
            "syntax": "defmodule Math do",
            "examples": [
              {
                "title": "Modules & Multi-Clause Functions — Simple Example",
                "lang": "Elixir",
                "code": "defmodule Math do\n  def div_safe(_, 0), do: {:error, :zero_div}\n  def div_safe(a, b), do: {:ok, a / b}\nend\nIO.inspect(Math.div_safe(10, 2))",
                "output": "{:ok, 5.0}",
                "lineByLine": [
                  "Line 1 (`defmodule Math do`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`def div_safe(_, 0), do: {:error, :zero_div}`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`def div_safe(a, b), do: {:ok, a / b}`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`end`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`IO.inspect(Math.div_safe(10, 2))`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Elixir matches the first function clause whose parameters and guards fit!"
                ]
              }
            ],
            "useCases": [
              "Applying Modules & Multi-Clause Functions in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Putting specific patterns AFTER a catch-all clause. Fix: Order specific pattern-match clauses from most specific to most general."
            ],
            "bestPractices": [
              "Order specific pattern-match clauses from most specific to most general."
            ],
            "recap": "Modules & Multi-Clause Functions lets you define clean modules with defmodule and pattern-matched function heads in Elixir. Key rule to remember: Order specific pattern-match clauses from most specific to most general.",
            "practice": "Add a guard checking b > 0 on a function head.",
            "solution": "def f(a, b) when b > 0, do: a / b"
          }
        ],
        "practicalTask": {
          "title": "Modules & Multi-Clause Functions Practice",
          "goal": "Experiment with Modules & Multi-Clause Functions in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Modules & Multi-Clause Functions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "defmodule Math do\n  def div_safe(_, 0), do: {:error, :zero_div}\n  def div_safe(a, b), do: {:ok, a / b}\nend\nIO.inspect(Math.div_safe(10, 2))",
          "expected": "{:ok, 5.0}"
        },
        "quiz": [
          {
            "q": "In Elixir (Modules & Multi-Clause Functions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Order specific pattern-match clauses from most specific to most general.",
              "Putting specific patterns AFTER a catch-all clause.",
              "Skip testing edge cases and assume defaults handle Modules & Multi-Clause Functions",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Order specific pattern-match clauses from most specific to most general."
          }
        ]
      },
      {
        "title": "6. Control Flow: case, cond & with",
        "summary": "Chain {:ok, val} steps cleanly without nested if/else pyramids.",
        "lessons": [
          {
            "title": "Control Flow: case, cond & with",
            "overview": "Chain {:ok, val} steps cleanly without nested if/else pyramids.",
            "why": "Control Flow: case, cond & with is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 'with' short-circuits immediately on the first non-matching {:error, ...} tuple.",
            "steps": [
              "Start with the core goal: Chain {:ok, val} steps cleanly without nested if/else pyramids.",
              "Study the standard syntax pattern (`with {:ok, a} <- {:ok, 10}, {:ok, b} <- {:ok, 5} do`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`15`).",
              "Avoid common pitfalls (Deeply nesting 4 case statements inside each other), then try the Practice Exercise below before moving on."
            ],
            "syntax": "with {:ok, a} <- {:ok, 10}, {:ok, b} <- {:ok, 5} do",
            "examples": [
              {
                "title": "Control Flow: case, cond & with — Simple Example",
                "lang": "Elixir",
                "code": "with {:ok, a} <- {:ok, 10}, {:ok, b} <- {:ok, 5} do\n  IO.puts(a + b)\nend",
                "output": "15",
                "lineByLine": [
                  "Line 1 (`with {:ok, a} <- {:ok, 10}, {:ok, b} <- {:ok, 5} do`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`IO.puts(a + b)`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`end`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 'with' short-circuits immediately on the first non-matching {:error, ...} tuple."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow: case, cond & with in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Deeply nesting 4 case statements inside each other. Fix: Use 'with' for multi-step validation pipelines."
            ],
            "bestPractices": [
              "Use 'with' for multi-step validation pipelines."
            ],
            "recap": "Control Flow: case, cond & with lets you chain {:ok, val} steps cleanly without nested if/else pyramids in Elixir. Key rule to remember: Use 'with' for multi-step validation pipelines.",
            "practice": "When use cond instead of case?",
            "solution": "When checking multiple boolean conditions rather than matching one value."
          }
        ],
        "practicalTask": {
          "title": "Control Flow: case, cond & with Practice",
          "goal": "Experiment with Control Flow: case, cond & with in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Control Flow: case, cond & with behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "with {:ok, a} <- {:ok, 10}, {:ok, b} <- {:ok, 5} do\n  IO.puts(a + b)\nend",
          "expected": "15"
        },
        "quiz": [
          {
            "q": "In Elixir (Control Flow: case, cond & with), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 'with' for multi-step validation pipelines.",
              "Deeply nesting 4 case statements inside each other.",
              "Skip testing edge cases and assume defaults handle Control Flow: case, cond & with",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 'with' for multi-step validation pipelines."
          }
        ]
      },
      {
        "title": "7. Enum & Stream Pipelines",
        "summary": "Contrast eager Enum with lazy Stream for big data.",
        "lessons": [
          {
            "title": "Enum & Stream Pipelines",
            "overview": "Contrast eager Enum with lazy Stream for big data.",
            "why": "Enum & Stream Pipelines is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Stream computes elements lazily without building huge intermediate lists.",
            "steps": [
              "Start with the core goal: Contrast eager Enum with lazy Stream for big data.",
              "Study the standard syntax pattern (`1..100 |> Stream.filter(&(rem(&1, 2) == 0)) |> Enum.take(3) |> IO.inspect()`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`[2, 4, 6]`).",
              "Avoid common pitfalls (Using Enum.map |> Enum.filter |> Enum.take on 10M items instead of Stream), then try the Practice Exercise below before moving on."
            ],
            "syntax": "1..100 |> Stream.filter(&(rem(&1, 2) == 0)) |> Enum.take(3) |> IO.inspect()",
            "examples": [
              {
                "title": "Enum & Stream Pipelines — Simple Example",
                "lang": "Elixir",
                "code": "1..100 |> Stream.filter(&(rem(&1, 2) == 0)) |> Enum.take(3) |> IO.inspect()",
                "output": "[2, 4, 6]",
                "lineByLine": [
                  "Line 1 (`1..100 |> Stream.filter(&(rem(&1, 2) == 0)) |> Enum.take(3) |> IO.inspect()`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Stream computes elements lazily without building huge intermediate lists."
                ]
              }
            ],
            "useCases": [
              "Applying Enum & Stream Pipelines in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Using Enum.map |> Enum.filter |> Enum.take on 10M items instead of Stream."
            ],
            "bestPractices": [
              "Use Enum for normal lists, Stream for huge files/infinite sequences."
            ],
            "recap": "Enum & Stream Pipelines lets you contrast eager enum with lazy stream for big data in Elixir. Key rule to remember: Use Enum for normal lists, Stream for huge files/infinite sequences.",
            "practice": "Square [1, 2, 3] with Enum.map.",
            "solution": "Enum.map([1, 2, 3], &(&1 * &1))"
          }
        ],
        "practicalTask": {
          "title": "Enum & Stream Pipelines Practice",
          "goal": "Experiment with Enum & Stream Pipelines in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Enum & Stream Pipelines behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "1..100 |> Stream.filter(&(rem(&1, 2) == 0)) |> Enum.take(3) |> IO.inspect()",
          "expected": "[2, 4, 6]"
        },
        "quiz": [
          {
            "q": "In Elixir (Enum & Stream Pipelines), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Enum for normal lists, Stream for huge files/infinite sequences.",
              "Using Enum.map |> Enum.filter |> Enum.take on 10M items instead of Stream.",
              "Skip testing edge cases and assume defaults handle Enum & Stream Pipelines",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Enum for normal lists, Stream for huge files/infinite sequences."
          }
        ]
      },
      {
        "title": "8. Structs & Protocols",
        "summary": "Define compile-time checked record maps with defstruct.",
        "lessons": [
          {
            "title": "Structs & Protocols",
            "overview": "Define compile-time checked record maps with defstruct.",
            "why": "Structs & Protocols is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Structs enforce valid keys at compile time unlike open maps.",
            "steps": [
              "Start with the core goal: Define compile-time checked record maps with defstruct.",
              "Study the standard syntax pattern (`defmodule Course do`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`10`).",
              "Avoid common pitfalls (Trying to access missing struct keys without default values), then try the Practice Exercise below before moving on."
            ],
            "syntax": "defmodule Course do",
            "examples": [
              {
                "title": "Structs & Protocols — Simple Example",
                "lang": "Elixir",
                "code": "defmodule Course do\n  defstruct [:title, hours: 10]\nend\nc = %Course{title: \"Elixir\"}\nIO.puts(c.hours)",
                "output": "10",
                "lineByLine": [
                  "Line 1 (`defmodule Course do`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`defstruct [:title, hours: 10]`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`end`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`c = %Course{title: \"Elixir\"}`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`IO.puts(c.hours)`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Structs enforce valid keys at compile time unlike open maps."
                ]
              }
            ],
            "useCases": [
              "Applying Structs & Protocols in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Trying to access missing struct keys without default values. Fix: Use @enforce_keys [:title] for required fields."
            ],
            "bestPractices": [
              "Use @enforce_keys [:title] for required fields."
            ],
            "recap": "Structs & Protocols lets you define compile-time checked record maps with defstruct in Elixir. Key rule to remember: Use @enforce_keys [:title] for required fields.",
            "practice": "Make :title required in defstruct.",
            "solution": "@enforce_keys [:title]"
          }
        ],
        "practicalTask": {
          "title": "Structs & Protocols Practice",
          "goal": "Experiment with Structs & Protocols in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Structs & Protocols behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "defmodule Course do\n  defstruct [:title, hours: 10]\nend\nc = %Course{title: \"Elixir\"}\nIO.puts(c.hours)",
          "expected": "10"
        },
        "quiz": [
          {
            "q": "In Elixir (Structs & Protocols), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use @enforce_keys [:title] for required fields.",
              "Trying to access missing struct keys without default values.",
              "Skip testing edge cases and assume defaults handle Structs & Protocols",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use @enforce_keys [:title] for required fields."
          }
        ]
      },
      {
        "title": "9. Processes & Message Passing (spawn / send)",
        "summary": "Spawn isolated lightweight processes communicating by messages.",
        "lessons": [
          {
            "title": "Processes & Message Passing (spawn / send)",
            "overview": "Spawn isolated lightweight processes communicating by messages.",
            "why": "Processes & Message Passing (spawn / send) is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Each BEAM process uses ~2KB of RAM—millions can run concurrently!",
            "steps": [
              "Start with the core goal: Spawn isolated lightweight processes communicating by messages.",
              "Study the standard syntax pattern (`parent = self()`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`42`).",
              "Avoid common pitfalls (Sharing mutable memory between threads (impossible on BEAM!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "parent = self()",
            "examples": [
              {
                "title": "Processes & Message Passing (spawn / send) — Simple Example",
                "lang": "Elixir",
                "code": "parent = self()\nspawn(fn -> send(parent, {:done, 42}) end)\nreceive do {:done, v} -> IO.puts(v) end",
                "output": "42",
                "lineByLine": [
                  "Line 1 (`parent = self()`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`spawn(fn -> send(parent, {:done, 42}) end)`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`receive do {:done, v} -> IO.puts(v) end`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Each BEAM process uses ~2KB of RAM—millions can run concurrently!"
                ]
              }
            ],
            "useCases": [
              "Applying Processes & Message Passing (spawn / send) in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Sharing mutable memory between threads (impossible on BEAM!). Fix: Always include an 'after 5000 -> :timeout' clause in receive if needed."
            ],
            "bestPractices": [
              "Always include an 'after 5000 -> :timeout' clause in receive if needed."
            ],
            "recap": "Processes & Message Passing (spawn / send) lets you spawn isolated lightweight processes communicating by messages in Elixir. Key rule to remember: Always include an 'after 5000 -> :timeout' clause in receive if needed.",
            "practice": "Function returning current process PID?",
            "solution": "self()"
          }
        ],
        "practicalTask": {
          "title": "Processes & Message Passing (spawn / send) Practice",
          "goal": "Experiment with Processes & Message Passing (spawn / send) in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Processes & Message Passing (spawn / send) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "parent = self()\nspawn(fn -> send(parent, {:done, 42}) end)\nreceive do {:done, v} -> IO.puts(v) end",
          "expected": "42"
        },
        "quiz": [
          {
            "q": "In Elixir (Processes & Message Passing (spawn / send)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always include an 'after 5000 -> :timeout' clause in receive if needed.",
              "Sharing mutable memory between threads (impossible on BEAM!).",
              "Skip testing edge cases and assume defaults handle Processes & Message Passing (spawn / send)",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always include an 'after 5000 -> :timeout' clause in receive if needed."
          }
        ]
      },
      {
        "title": "10. Tasks & Agents",
        "summary": "Run concurrent async jobs cleanly with Task.async and Task.await.",
        "lessons": [
          {
            "title": "Tasks & Agents",
            "overview": "Run concurrent async jobs cleanly with Task.async and Task.await.",
            "why": "Tasks & Agents is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Task wraps spawn/send/receive into one ergonomic async/await pattern.",
            "steps": [
              "Start with the core goal: Run concurrent async jobs cleanly with Task.async and Task.await.",
              "Study the standard syntax pattern (`t = Task.async(fn -> 21 * 2 end)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`42`).",
              "Avoid common pitfalls (Forgetting Task.await leaving uncollected messages), then try the Practice Exercise below before moving on."
            ],
            "syntax": "t = Task.async(fn -> 21 * 2 end)",
            "examples": [
              {
                "title": "Tasks & Agents — Simple Example",
                "lang": "Elixir",
                "code": "t = Task.async(fn -> 21 * 2 end)\nIO.puts(Task.await(t))",
                "output": "42",
                "lineByLine": [
                  "Line 1 (`t = Task.async(fn -> 21 * 2 end)`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`IO.puts(Task.await(t))`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Task wraps spawn/send/receive into one ergonomic async/await pattern."
                ]
              }
            ],
            "useCases": [
              "Applying Tasks & Agents in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Forgetting Task.await leaving uncollected messages. Fix: Use Task.async_stream for bounded concurrency over collections."
            ],
            "bestPractices": [
              "Use Task.async_stream for bounded concurrency over collections."
            ],
            "recap": "Tasks & Agents lets you run concurrent async jobs cleanly with task.async and task.await in Elixir. Key rule to remember: Use Task.async_stream for bounded concurrency over collections.",
            "practice": "Run 4 concurrent tasks across a list.",
            "solution": "Task.async_stream(items, &work/1, max_concurrency: 4)"
          }
        ],
        "practicalTask": {
          "title": "Tasks & Agents Practice",
          "goal": "Experiment with Tasks & Agents in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Tasks & Agents behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "t = Task.async(fn -> 21 * 2 end)\nIO.puts(Task.await(t))",
          "expected": "42"
        },
        "quiz": [
          {
            "q": "In Elixir (Tasks & Agents), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Task.async_stream for bounded concurrency over collections.",
              "Forgetting Task.await leaving uncollected messages.",
              "Skip testing edge cases and assume defaults handle Tasks & Agents",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Task.async_stream for bounded concurrency over collections."
          }
        ]
      },
      {
        "title": "11. GenServer State Machines",
        "summary": "Hold stateful servers cleanly with GenServer callbacks.",
        "lessons": [
          {
            "title": "GenServer State Machines",
            "overview": "Hold stateful servers cleanly with GenServer callbacks.",
            "why": "GenServer State Machines is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Serialized message handling eliminates lock/mutex bugs.",
            "steps": [
              "Start with the core goal: Hold stateful servers cleanly with GenServer callbacks.",
              "Study the standard syntax pattern (`// GenServer handles handle_call (sync) and handle_cast (async)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`GenServer manages state via serialized mailbox messages`).",
              "Avoid common pitfalls (Putting slow blocking CPU work in handle_call (stalls all callers!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// GenServer handles handle_call (sync) and handle_cast (async)",
            "examples": [
              {
                "title": "GenServer State Machines — Simple Example",
                "lang": "Elixir",
                "code": "// GenServer handles handle_call (sync) and handle_cast (async)\nIO.puts(\"GenServer manages state via serialized mailbox messages\")",
                "output": "GenServer manages state via serialized mailbox messages",
                "lineByLine": [
                  "Line 1 (Comment): GenServer handles handle_call (sync) and handle_cast (async)",
                  "Line 2 (`IO.puts(\"GenServer manages state via serialized mailbox messages\")`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Serialized message handling eliminates lock/mutex bugs."
                ]
              }
            ],
            "useCases": [
              "Applying GenServer State Machines in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Putting slow blocking CPU work in handle_call (stalls all callers!). Fix: Keep GenServer callbacks fast; offload heavy work to Tasks."
            ],
            "bestPractices": [
              "Keep GenServer callbacks fast; offload heavy work to Tasks."
            ],
            "recap": "GenServer State Machines lets you hold stateful servers cleanly with genserver callbacks in Elixir. Key rule to remember: Keep GenServer callbacks fast; offload heavy work to Tasks.",
            "practice": "Callback used for synchronous request/reply in GenServer?",
            "solution": "handle_call/3"
          }
        ],
        "practicalTask": {
          "title": "GenServer State Machines Practice",
          "goal": "Experiment with GenServer State Machines in Elixir.",
          "steps": [
            "Read the lesson overview and trace how GenServer State Machines behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// GenServer handles handle_call (sync) and handle_cast (async)\nIO.puts(\"GenServer manages state via serialized mailbox messages\")",
          "expected": "GenServer manages state via serialized mailbox messages"
        },
        "quiz": [
          {
            "q": "In Elixir (GenServer State Machines), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep GenServer callbacks fast; offload heavy work to Tasks.",
              "Putting slow blocking CPU work in handle_call (stalls all callers!).",
              "Skip testing edge cases and assume defaults handle GenServer State Machines",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep GenServer callbacks fast; offload heavy work to Tasks."
          }
        ]
      },
      {
        "title": "12. Supervisors & 'Let It Crash'",
        "summary": "Recover automatically from transient failures with Supervision trees.",
        "lessons": [
          {
            "title": "Supervisors & 'Let It Crash'",
            "overview": "Recover automatically from transient failures with Supervision trees.",
            "why": "Supervisors & 'Let It Crash' is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Instead of defensive try/catch everywhere, Supervisors reset crashed workers to clean state.",
            "steps": [
              "Start with the core goal: Recover automatically from transient failures with Supervision trees.",
              "Study the standard syntax pattern (`// Strategy: :one_for_one restarts only the crashed child process`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Supervisors isolate faults and restart cleanly`).",
              "Avoid common pitfalls (Wrapping every line in try/rescue masking corrupted state), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Strategy: :one_for_one restarts only the crashed child process",
            "examples": [
              {
                "title": "Supervisors & 'Let It Crash' — Simple Example",
                "lang": "Elixir",
                "code": "// Strategy: :one_for_one restarts only the crashed child process\nIO.puts(\"Supervisors isolate faults and restart cleanly\")",
                "output": "Supervisors isolate faults and restart cleanly",
                "lineByLine": [
                  "Line 1 (Comment): Strategy: :one_for_one restarts only the crashed child process",
                  "Line 2 (`IO.puts(\"Supervisors isolate faults and restart cleanly\")`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Instead of defensive try/catch everywhere, Supervisors reset crashed workers to clean state."
                ]
              }
            ],
            "useCases": [
              "Applying Supervisors & 'Let It Crash' in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Wrapping every line in try/rescue masking corrupted state. Fix: Design isolated workers under Supervisors."
            ],
            "bestPractices": [
              "Design isolated workers under Supervisors."
            ],
            "recap": "Supervisors & 'Let It Crash' lets you recover automatically from transient failures with supervision trees in Elixir. Key rule to remember: Design isolated workers under Supervisors.",
            "practice": "Restart strategy restarting only the failed child?",
            "solution": ":one_for_one"
          }
        ],
        "practicalTask": {
          "title": "Supervisors & 'Let It Crash' Practice",
          "goal": "Experiment with Supervisors & 'Let It Crash' in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Supervisors & 'Let It Crash' behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Strategy: :one_for_one restarts only the crashed child process\nIO.puts(\"Supervisors isolate faults and restart cleanly\")",
          "expected": "Supervisors isolate faults and restart cleanly"
        },
        "quiz": [
          {
            "q": "In Elixir (Supervisors & 'Let It Crash'), which practice should you follow to avoid common mistakes?",
            "options": [
              "Design isolated workers under Supervisors.",
              "Wrapping every line in try/rescue masking corrupted state.",
              "Skip testing edge cases and assume defaults handle Supervisors & 'Let It Crash'",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Design isolated workers under Supervisors."
          }
        ]
      },
      {
        "title": "13. Mix Build Tool & ExUnit Testing",
        "summary": "Create, test, and format Elixir projects with Mix.",
        "lessons": [
          {
            "title": "Mix Build Tool & ExUnit Testing",
            "overview": "Create, test, and format Elixir projects with Mix.",
            "why": "Mix Build Tool & ExUnit Testing is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: mix format enforces consistent style automatically.",
            "steps": [
              "Start with the core goal: Create, test, and format Elixir projects with Mix.",
              "Study the standard syntax pattern (`# mix new my_app && mix test && mix format`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`ExUnit doctests verify README examples too!`).",
              "Avoid common pitfalls (Skipping doctests when documenting library helpers), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# mix new my_app && mix test && mix format",
            "examples": [
              {
                "title": "Mix Build Tool & ExUnit Testing — Simple Example",
                "lang": "Elixir",
                "code": "# mix new my_app && mix test && mix format\nIO.puts(\"ExUnit doctests verify README examples too!\")",
                "output": "ExUnit doctests verify README examples too!",
                "lineByLine": [
                  "Line 1 (Comment): mix new my_app && mix test && mix format",
                  "Line 2 (`IO.puts(\"ExUnit doctests verify README examples too!\")`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: mix format enforces consistent style automatically."
                ]
              }
            ],
            "useCases": [
              "Applying Mix Build Tool & ExUnit Testing in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Skipping doctests when documenting library helpers. Fix: Run mix test --stale during rapid development."
            ],
            "bestPractices": [
              "Run mix test --stale during rapid development."
            ],
            "recap": "Mix Build Tool & ExUnit Testing lets you create, test, and format elixir projects with mix in Elixir. Key rule to remember: Run mix test --stale during rapid development.",
            "practice": "Command to run tests in a Mix project?",
            "solution": "mix test"
          }
        ],
        "practicalTask": {
          "title": "Mix Build Tool & ExUnit Testing Practice",
          "goal": "Experiment with Mix Build Tool & ExUnit Testing in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Mix Build Tool & ExUnit Testing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# mix new my_app && mix test && mix format\nIO.puts(\"ExUnit doctests verify README examples too!\")",
          "expected": "ExUnit doctests verify README examples too!"
        },
        "quiz": [
          {
            "q": "In Elixir (Mix Build Tool & ExUnit Testing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run mix test --stale during rapid development.",
              "Skipping doctests when documenting library helpers.",
              "Skip testing edge cases and assume defaults handle Mix Build Tool & ExUnit Testing",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run mix test --stale during rapid development."
          }
        ]
      },
      {
        "title": "14. Ecto & Database Safety",
        "summary": "Validate inputs with Ecto Changesets and write composable queries.",
        "lessons": [
          {
            "title": "Ecto & Database Safety",
            "overview": "Validate inputs with Ecto Changesets and write composable queries.",
            "why": "Ecto & Database Safety is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Explicit changesets block mass-assignment vulnerabilities.",
            "steps": [
              "Start with the core goal: Validate inputs with Ecto Changesets and write composable queries.",
              "Study the standard syntax pattern (`// cast(attrs, [:title]) |> validate_required([:title])`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Ecto changesets validate before touching SQL`).",
              "Avoid common pitfalls (Trusting unvalidated controller params straight in Repo.insert), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// cast(attrs, [:title]) |> validate_required([:title])",
            "examples": [
              {
                "title": "Ecto & Database Safety — Simple Example",
                "lang": "Elixir",
                "code": "// cast(attrs, [:title]) |> validate_required([:title])\nIO.puts(\"Ecto changesets validate before touching SQL\")",
                "output": "Ecto changesets validate before touching SQL",
                "lineByLine": [
                  "Line 1 (Comment): cast(attrs, [:title]) |> validate_required([:title])",
                  "Line 2 (`IO.puts(\"Ecto changesets validate before touching SQL\")`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Explicit changesets block mass-assignment vulnerabilities."
                ]
              }
            ],
            "useCases": [
              "Applying Ecto & Database Safety in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Trusting unvalidated controller params straight in Repo.insert. Fix: Use Repo.transaction / Ecto.Multi for atomic multi-table writes."
            ],
            "bestPractices": [
              "Use Repo.transaction / Ecto.Multi for atomic multi-table writes."
            ],
            "recap": "Ecto & Database Safety lets you validate inputs with ecto changesets and write composable queries in Elixir. Key rule to remember: Use Repo.transaction / Ecto.Multi for atomic multi-table writes.",
            "practice": "What Ecto concept validates and casts user inputs?",
            "solution": "Ecto.Changeset"
          }
        ],
        "practicalTask": {
          "title": "Ecto & Database Safety Practice",
          "goal": "Experiment with Ecto & Database Safety in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Ecto & Database Safety behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// cast(attrs, [:title]) |> validate_required([:title])\nIO.puts(\"Ecto changesets validate before touching SQL\")",
          "expected": "Ecto changesets validate before touching SQL"
        },
        "quiz": [
          {
            "q": "In Elixir (Ecto & Database Safety), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Repo.transaction / Ecto.Multi for atomic multi-table writes.",
              "Trusting unvalidated controller params straight in Repo.insert.",
              "Skip testing edge cases and assume defaults handle Ecto & Database Safety",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Repo.transaction / Ecto.Multi for atomic multi-table writes."
          }
        ]
      },
      {
        "title": "15. Phoenix & LiveView Overview",
        "summary": "Build real-time interactive web apps without heavy client JS.",
        "lessons": [
          {
            "title": "Phoenix & LiveView Overview",
            "overview": "Build real-time interactive web apps without heavy client JS.",
            "why": "Phoenix & LiveView Overview is an essential building block in Elixir. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Combines fast server HTML with real-time interactivity.",
            "steps": [
              "Start with the core goal: Build real-time interactive web apps without heavy client JS.",
              "Study the standard syntax pattern (`// Phoenix LiveView diffs minimal DOM updates over WebSockets`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Server-rendered real-time UI on BEAM`).",
              "Avoid common pitfalls (Pulling in complex SPA state stores when LiveView handles it natively), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Phoenix LiveView diffs minimal DOM updates over WebSockets",
            "examples": [
              {
                "title": "Phoenix & LiveView Overview — Simple Example",
                "lang": "Elixir",
                "code": "// Phoenix LiveView diffs minimal DOM updates over WebSockets\nIO.puts(\"Server-rendered real-time UI on BEAM\")",
                "output": "Server-rendered real-time UI on BEAM",
                "lineByLine": [
                  "Line 1 (Comment): Phoenix LiveView diffs minimal DOM updates over WebSockets",
                  "Line 2 (`IO.puts(\"Server-rendered real-time UI on BEAM\")`): Executes a core Elixir step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Combines fast server HTML with real-time interactivity."
                ]
              }
            ],
            "useCases": [
              "Applying Phoenix & LiveView Overview in day-to-day Elixir development",
              "Designing predictable server routes, request validation, and JSON API responses",
              "Connecting securely to relational or NoSQL databases without leaking credentials or N+1 bottlenecks"
            ],
            "commonErrors": [
              "Pulling in complex SPA state stores when LiveView handles it natively. Fix: Keep LiveView socket assigns lean for minimal memory per user."
            ],
            "bestPractices": [
              "Keep LiveView socket assigns lean for minimal memory per user."
            ],
            "recap": "Phoenix & LiveView Overview lets you build real-time interactive web apps without heavy client js in Elixir. Key rule to remember: Keep LiveView socket assigns lean for minimal memory per user.",
            "practice": "Transport powering Phoenix LiveView updates?",
            "solution": "WebSockets (Phoenix Channels)"
          }
        ],
        "practicalTask": {
          "title": "Phoenix & LiveView Overview Practice",
          "goal": "Experiment with Phoenix & LiveView Overview in Elixir.",
          "steps": [
            "Read the lesson overview and trace how Phoenix & LiveView Overview behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Phoenix LiveView diffs minimal DOM updates over WebSockets\nIO.puts(\"Server-rendered real-time UI on BEAM\")",
          "expected": "Server-rendered real-time UI on BEAM"
        },
        "quiz": [
          {
            "q": "In Elixir (Phoenix & LiveView Overview), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep LiveView socket assigns lean for minimal memory per user.",
              "Pulling in complex SPA state stores when LiveView handles it natively.",
              "Skip testing edge cases and assume defaults handle Phoenix & LiveView Overview",
              "Copy code blindly without checking Elixir output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep LiveView socket assigns lean for minimal memory per user."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Concurrent Word Counter with Tasks",
        "difficulty": "Advanced",
        "description": "Spawn concurrent BEAM Tasks with Task.async_stream to count lines across text batches.",
        "skills": [
          "Elixir Modules",
          "Pipe Operator",
          "Task.async_stream"
        ],
        "requirements": [
          "Process lists concurrently.",
          "Aggregate map frequencies."
        ],
        "setup": "Run iex or mix new.",
        "plan": [
          "Split text chunks.",
          "Map over Task.async_stream.",
          "Merge frequency maps."
        ],
        "starterCode": "Task.async_stream(chunks, &TextStats.top_words/1)",
        "explanation": "BEAM processes cost just a few KB each, allowing massive concurrency.",
        "expectedResult": "Fault-tolerant concurrent aggregator.",
        "extensions": [
          "Add GenServer state cache."
        ]
      }
    ]
  }
});
