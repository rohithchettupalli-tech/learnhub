/* =========================================================
   TECHSPACE PLAYGROUND STARTER SYNTAX LIBRARY (ALL 90 TECHS)
   ========================================================= */

window.TECHSPACE_PLAYGROUND_SYNTAX = {
  python: {
    name: "Python 3", runtime: "py",
    rule: "4-space indentation defines blocks; print() outputs; # starts comments.",
    runCmd: "python main.py (or runs live here via Pyodide!)",
    code: `# Python 3 Basic Syntax: Variables, Loop & Function\nname = "Techspace"\nscores = [85, 92, 98]\n\ndef average(nums):\n    return sum(nums) / len(nums)\n\nfor s in scores:\n    if s >= 90:\n        print(f"Great score: {s}")\n\nprint(f"{name} Avg:", round(average(scores), 1))`,
    expected: "Great score: 92\nGreat score: 98\nTechspace Avg: 91.7"
  },
  javascript: {
    name: "JavaScript (ES6+)", runtime: "js",
    rule: "Use const/let for variables, => for arrow functions, console.log() for output.",
    runCmd: "node index.js (or runs live here in Web Worker!)",
    code: `// JavaScript Basic Syntax: Variables, Array map & Output\nconst platform = "Techspace";\nconst scores = [80, 95, 88];\nconst high = scores.filter(s => s >= 85);\n\nfunction greet(name) {\n  return \`Hello, \${name}!\`;\n}\n\nconsole.log(greet(platform));\nconsole.log("High scores:", high);`,
    expected: "Hello, Techspace!\nHigh scores: [95,88]"
  },
  typescript: {
    name: "TypeScript", runtime: "syntax",
    rule: "Annotate types with `: type` and define shapes using `interface` or `type`.",
    runCmd: "npx tsx index.ts",
    code: `// TypeScript Basic Syntax: Types, Interface & Function\ninterface Student {\n  name: string;\n  credits: number;\n}\n\nfunction formatStudent(s: Student): string {\n  return \`\${s.name} (\${s.credits} credits)\`;\n}\n\nconst learner: Student = { name: "Asha", credits: 12 };\nconsole.log(formatStudent(learner));`,
    expected: "Asha (12 credits)"
  },
  java: {
    name: "Java", runtime: "syntax",
    rule: "Code lives inside `class Main`; execution starts at `public static void main`.",
    runCmd: "javac Main.java && java Main",
    code: `// Java Basic Syntax: Class, Array Loop & System.out.println\npublic class Main {\n    public static void main(String[] args) {\n        String name = "Techspace";\n        int[] nums = {10, 20, 30};\n        int sum = 0;\n        for (int n : nums) {\n            sum += n;\n        }\n        System.out.println(name + " Sum: " + sum);\n    }\n}`,
    expected: "Techspace Sum: 60"
  },
  c: {
    name: "C", runtime: "syntax",
    rule: "Include <stdio.h>; end statements with `;`; entry point is `int main(void)`.",
    runCmd: "gcc main.c -o main && ./main",
    code: `/* C Basic Syntax: Variables, Loop & printf */\n#include <stdio.h>\n\nint main(void) {\n    int total = 0;\n    for (int i = 1; i <= 5; i++) {\n        total += i;\n    }\n    printf("Sum 1..5 = %d\\n", total);\n    return 0;\n}`,
    expected: "Sum 1..5 = 15"
  },
  cpp: {
    name: "C++", runtime: "syntax",
    rule: "Include <iostream> & <vector>; use std::cout << and range-for loops.",
    runCmd: "g++ -std=c++20 main.cpp -o main && ./main",
    code: `// C++ Basic Syntax: std::vector, Range Loop & cout\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> nums = {2, 4, 6};\n    int sum = 0;\n    for (int n : nums) sum += n;\n    std::cout << "Total: " << sum << "\\n";\n    return 0;\n}`,
    expected: "Total: 12"
  },
  csharp: {
    name: "C#", runtime: "syntax",
    rule: "Strong static types, `Console.WriteLine()`, and top-level or Main() entry.",
    runCmd: "dotnet run",
    code: `// C# Basic Syntax: Top-level Program, List & LINQ\nusing System;\nusing System.Linq;\n\nint[] scores = { 72, 91, 88 };\nvar top = scores.Where(s => s >= 85);\nConsole.WriteLine("Count >= 85: " + top.Count());`,
    expected: "Count >= 85: 2"
  },
  go: {
    name: "Go", runtime: "syntax",
    rule: "Package declaration first; `:=` declares & infers local variables; `for` is the sole loop keyword.",
    runCmd: "go run main.go",
    code: `// Go Basic Syntax: package main, := short var & fmt.Println\npackage main\nimport "fmt"\n\nfunc add(a, b int) int { return a + b }\n\nfunc main() {\n    name := "Go Developer"\n    fmt.Println(name, "Sum:", add(7, 8))\n}`,
    expected: "Go Developer Sum: 15"
  },
  rust: {
    name: "Rust", runtime: "syntax",
    rule: "Variables are immutable by default (`let`); add `mut` to mutate; `println!` prints.",
    runCmd: "rustc main.rs && ./main",
    code: `// Rust Basic Syntax: let, mut, Vector Loop & println!\nfn main() {\n    let mut total = 0;\n    for n in [10, 20, 30] {\n        total += n;\n    }\n    println!("Rust total: {}", total);\n}`,
    expected: "Rust total: 60"
  },
  kotlin: {
    name: "Kotlin", runtime: "syntax",
    rule: "`val` is read-only, `var` is mutable; String templates use `$var`.",
    runCmd: "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
    code: `// Kotlin Basic Syntax: val, Null-Safe Type & println\nfun greet(name: String?): String {\n    val safe = name ?: "Learner"\n    return "Welcome, $safe!"\n}\n\nfun main() {\n    println(greet("Kotlin"))\n}`,
    expected: "Welcome, Kotlin!"
  },
  swift: {
    name: "Swift", runtime: "syntax",
    rule: "`let` creates constants, `var` creates variables; `\\(expr)` interpolates strings.",
    runCmd: "swift main.swift",
    code: `// Swift Basic Syntax: let, Function & String Interpolation\nlet role = "iOS Builder"\nfunc square(_ x: Int) -> Int { x * x }\nprint("\\(role): 6^2 = \\(square(6))")`,
    expected: "iOS Builder: 6^2 = 36"
  },
  dart: {
    name: "Dart", runtime: "syntax",
    rule: "Null-safe types (`String?`), `final`/`const`, entry at `void main()`.",
    runCmd: "dart run main.dart",
    code: `// Dart Basic Syntax: Named Parameters & main()\nvoid showBadge({required String lang, int level = 1}) {\n  print('$lang — Level $level');\n}\n\nvoid main() {\n  showBadge(lang: 'Dart', level: 2);\n}`,
    expected: "Dart — Level 2"
  },
  r: {
    name: "R", runtime: "syntax",
    rule: "`<-` assigns values; `c(...)` builds vectors; 1-based indexing.",
    runCmd: "Rscript script.R",
    code: `# R Basic Syntax: Vectors, Assignment (<-) & mean()\nscores <- c(78, 88, 94, 82)\npassed <- scores[scores >= 80]\nprint(passed)\ncat("Mean:", mean(scores), "\\n")`,
    expected: "[1] 88 94 82\nMean: 85.5"
  },
  php: {
    name: "PHP", runtime: "syntax",
    rule: "Tags start with `<?php`; variables start with `$`; lines end with `;`.",
    runCmd: "php index.php",
    code: `<?php\n// PHP Basic Syntax: Variables ($), Associative Arrays & echo\n$user = ["name" => "Asha", "track" => "Backend"];\necho "Hello, " . $user["name"] . " (" . $user["track"] . ")\\n";\n?>`,
    expected: "Hello, Asha (Backend)"
  },
  ruby: {
    name: "Ruby", runtime: "syntax",
    rule: "Blocks end with `end`; everything is an object; `#` starts comments.",
    runCmd: "ruby app.rb",
    code: `# Ruby Basic Syntax: Variables, Blocks (.each) & puts\nlanguages = ["Ruby", "Rails", "PostgreSQL"]\nlanguages.each_with_index do |item, i|\n  puts "#{i + 1}. #{item}"\nend`,
    expected: "1. Ruby\n2. Rails\n3. PostgreSQL"
  },
  elixir: {
    name: "Elixir", runtime: "syntax",
    rule: "Immutable bindings; pipe operator `|>` chains functions left to right.",
    runCmd: "elixir script.exs",
    code: `# Elixir Basic Syntax: Pipe Operator |> & Enum\n[1, 2, 3, 4]\n|> Enum.map(&(&1 * 2))\n|> Enum.sum()\n|> IO.inspect(label: "Doubled Sum")`,
    expected: "Doubled Sum: 20"
  },
  scala: {
    name: "Scala 3", runtime: "syntax",
    rule: "`val` is immutable; case classes & pattern matching replace boilerplate.",
    runCmd: "scala-cli run Main.scala",
    code: `// Scala 3 Basic Syntax: val, case class & Pattern Matching\ncase class Course(name: String, modules: Int)\nval c = Course("Scala", 15)\nprintln(s"\${c.name} has \${c.modules} modules")`,
    expected: "Scala has 15 modules"
  },
  julia: {
    name: "Julia", runtime: "syntax",
    rule: "Dot syntax `.+` broadcasts vectorized math; blocks end with `end`.",
    runCmd: "julia main.jl",
    code: `# Julia Basic Syntax: Function, Dot Broadcasting & println\nsq(x) = x .^ 2\nnums = [2, 4, 6]\nprintln("Squared: ", sq(nums))`,
    expected: "Squared: [4, 16, 36]"
  },
  lua: {
    name: "Lua", runtime: "syntax",
    rule: "Declare variables `local`; arrays start at 1; concatenation uses `..`.",
    runCmd: "lua main.lua",
    code: `-- Lua Basic Syntax: local Table (1-indexed) & Loop\nlocal items = {"Sword", "Shield", "Potion"}\nfor i, v in ipairs(items) do\n  print(i .. ": " .. v)\nend`,
    expected: "1: Sword\n2: Shield\n3: Potion"
  },
  perl: {
    name: "Perl", runtime: "syntax",
    rule: "`$` scalars, `@` arrays, `%` hashes; enable `use strict; use warnings;`.",
    runCmd: "perl script.pl",
    code: `# Perl Basic Syntax: Scalars ($), Arrays (@) & Regex\nuse strict;\nuse warnings;\nmy $text = "Techspace 2026";\nprint "Matched year!\\n" if $text =~ /\\d{4}/;`,
    expected: "Matched year!"
  },
  "objective-c": {
    name: "Objective-C", runtime: "syntax",
    rule: "Messages use `[object method]`; string literals start with `@\"...\"`.",
    runCmd: "clang -framework Foundation main.m -o app && ./app",
    code: `// Objective-C Basic Syntax: NSArray Literal & NSLog\n#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray *tags = @[@"Swift", @"Objective-C"];\n        NSLog(@"First tag: %@", tags[0]);\n    }\n    return 0;\n}`,
    expected: "First tag: Swift"
  },
  assembly: {
    name: "x86-64 Assembly", runtime: "syntax",
    rule: "Instructions move/add registers (`mov`, `add`); `syscall` invokes Linux kernel.",
    runCmd: "nasm -f elf64 app.asm && ld app.o -o app && ./app",
    code: `; x86-64 NASM Syntax: Exit with status 42\nsection .text\nglobal _start\n_start:\n    mov rax, 60     ; sys_exit\n    mov rdi, 42     ; return status\n    syscall`,
    expected: "Process exits cleanly with code 42"
  },
  solidity: {
    name: "Solidity", runtime: "syntax",
    rule: "Specify `pragma solidity ^0.8.20;`; state lives inside `contract` blocks.",
    runCmd: "forge test / Hardhat",
    code: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract Counter {\n    uint256 public count;\n    function increment() external {\n        count += 1;\n    }\n}`,
    expected: "increment() updates on-chain count from 0 to 1"
  },
  fortran: {
    name: "Fortran", runtime: "syntax",
    rule: "Always put `implicit none` first; programs start with `program` & `end program`.",
    runCmd: "gfortran main.f90 -o main && ./main",
    code: `! Fortran 90 Basic Syntax: implicit none & Whole-Array Math\nprogram hello\n    implicit none\n    integer :: a(3) = [1, 2, 3]\n    print *, "Sum =", sum(a * 10)\nend program hello`,
    expected: "Sum = 60"
  },
  html: {
    name: "HTML5", runtime: "web",
    rule: "Wrap content in semantic tags like <main>, <article>, <h1>, <p>.",
    runCmd: "Runs live in the HTML/CSS/JS Preview on the right!",
    code: `<main class="card">\n  <h1>HTML5 Semantic Page</h1>\n  <p>Edit tags cleanly and watch live preview update.</p>\n  <a href="#learn">Explore Tags</a>\n</main>`,
    expected: "Renders a clean heading, paragraph, and link in Preview."
  },
  css: {
    name: "CSS3", runtime: "web",
    rule: "Target selectors (`class`, `tag`) inside `{ property: value; }` blocks.",
    runCmd: "Runs live in the CSS tab of HTML/CSS/JS Studio!",
    code: `.card {\n  display: grid;\n  gap: 12px;\n  padding: 24px;\n  border-radius: 12px;\n  background: #ffffff;\n  color: #0f172a;\n}`,
    expected: "Applies card padding, radius, and grid layout immediately."
  },
  react: {
    name: "React.js", runtime: "syntax",
    rule: "Components return JSX (`className=`); state updates use `useState`.",
    runCmd: "npm run dev (Vite React app)",
    code: `// React Basic Syntax: Component, Props & useState\nimport { useState } from "react";\n\nexport default function Counter({ label = "Clicks" }) {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(c => c + 1)}>\n      {label}: {count}\n    </button>\n  );\n}`,
    expected: "Renders an interactive button showing Clicks: 0 -> 1 on click"
  },
  nextjs: {
    name: "Next.js", runtime: "syntax",
    rule: "Files inside `app/` become routes; Server Components are default.",
    runCmd: "npm run dev",
    code: `// Next.js App Router Basic Syntax (app/page.tsx)\nimport Link from "next/link";\n\nexport default async function HomePage() {\n  return (\n    <main>\n      <h1>Techspace Next.js</h1>\n      <Link href="/courses">Browse Courses</Link>\n    </main>\n  );\n}`,
    expected: "Server-renders heading with prefetched Link to /courses"
  },
  angular: {
    name: "Angular", runtime: "syntax",
    rule: "`@Component` binds class state cleanly with `{{ interpolation }}`.",
    runCmd: "ng serve",
    code: `// Angular Standalone Component Syntax\nimport { Component, signal } from "@angular/core";\n\n@Component({\n  selector: "app-counter",\n  standalone: true,\n  template: \`<button (click)="count.set(count() + 1)">Count: {{ count() }}</button>\`\n})\nexport class CounterComponent {\n  count = signal(0);\n}`,
    expected: "Signal increments reactive Angular view cleanly"
  },
  vue: {
    name: "Vue.js", runtime: "syntax",
    rule: "Composition API `<script setup>` uses `ref()` and `{{ mustache }}` templates.",
    runCmd: "npm run dev",
    code: `<!-- Vue 3 Single-File Component Syntax -->\n<script setup>\nimport { ref } from "vue";\nconst count = ref(0);\n</script>\n<template>\n  <button @click="count++">Vue Clicks: {{ count }}</button>\n</template>`,
    expected: "Reactive template renders Clicks: 0 -> 1"
  },
  tailwind: {
    name: "Tailwind CSS", runtime: "syntax",
    rule: "Compose utility classes (`flex`, `p-6`, `rounded-xl`, `bg-sky-600`) right on HTML.",
    runCmd: "Use utility classes directly in HTML elements",
    code: `<!-- Tailwind CSS Basic Utility Layout -->\n<div class="max-w-sm rounded-xl bg-white p-6 shadow-md">\n  <span class="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700">New</span>\n  <h2 class="mt-3 text-lg font-bold text-slate-900">Tailwind Card</h2>\n</div>`,
    expected: "Styled white rounded card with soft shadow and sky pill badge"
  },
  bootstrap: {
    name: "Bootstrap", runtime: "syntax",
    rule: "12-column responsive `.container` -> `.row` -> `.col-md-6` grid classes.",
    runCmd: "Include Bootstrap CSS bundle in HTML <head>",
    code: `<!-- Bootstrap 5 Grid & Button Syntax -->\n<div class="container py-4">\n  <div class="row g-3">\n    <div class="col-md-6"><div class="p-3 border rounded">Column 1</div></div>\n    <div class="col-md-6"><button class="btn btn-primary">Explore</button></div>\n  </div>\n</div>`,
    expected: "Responsive two-column desktop row stacking cleanly on mobile"
  },
  nodejs: {
    name: "Node.js", runtime: "syntax",
    rule: "Server JS runtime using built-in `fs`, `path`, `http`, or `process.env`.",
    runCmd: "node server.js",
    code: `// Node.js Basic HTTP Server Syntax\nimport http from "node:http";\n\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { "Content-Type": "application/json" });\n  res.end(JSON.stringify({ status: "ok", app: "Techspace" }));\n});\nconsole.log("HTTP server pattern ready on port 3000");`,
    expected: "Starts lightweight JSON server on http://localhost:3000"
  },
  express: {
    name: "Express.js", runtime: "syntax",
    rule: "Register JSON middleware (`app.use(express.json())`) and `app.get/post` routes.",
    runCmd: "node app.js",
    code: `// Express.js Basic Route & Middleware Syntax\nimport express from "express";\nconst app = express();\napp.use(express.json());\n\napp.get("/api/health", (req, res) => {\n  res.json({ ok: true, time: new Date().toISOString() });\n});\napp.listen(3000, () => console.log("Listening on 3000"));`,
    expected: "GET /api/health returns HTTP 200 { ok: true }"
  },
  django: {
    name: "Django", runtime: "syntax",
    rule: "Views return HttpResponse/JsonResponse; map paths cleanly in `urls.py`.",
    runCmd: "python manage.py runserver",
    code: `# Django View & Model Basic Syntax\nfrom django.http import JsonResponse\n\ndef course_detail(request, slug):\n    return JsonResponse({"course": slug, "status": "published"})`,
    expected: "Maps /courses/python/ to JSON response cleanly"
  },
  flask: {
    name: "Flask", runtime: "syntax",
    rule: "`@app.get('/path')` decorates Python functions into HTTP routes.",
    runCmd: "flask --app app run",
    code: `# Flask Basic App Syntax\nfrom flask import Flask, jsonify\napp = Flask(__name__)\n\n@app.get("/api/ping")\ndef ping():\n    return jsonify({"pong": True})`,
    expected: "GET /api/ping returns {\"pong\": true}"
  },
  fastapi: {
    name: "FastAPI", runtime: "syntax",
    rule: "Python type hints + Pydantic `BaseModel` generate auto validation & Swagger docs.",
    runCmd: "fastapi dev main.py",
    code: `# FastAPI Basic Endpoint + Pydantic Schema\nfrom fastapi import FastAPI\nfrom pydantic import BaseModel\n\nclass CourseIn(BaseModel):\n    title: str\n    level: str = "Beginner"\n\napp = FastAPI()\n@app.post("/courses")\ndef create_course(item: CourseIn):\n    return {"created": item.title}`,
    expected: "Validates JSON body automatically and serves OpenAPI at /docs"
  },
  graphql: {
    name: "GraphQL", runtime: "syntax",
    rule: "Define typed schema (`type Query`) and request exact needed fields only.",
    runCmd: "Run query against GraphQL server endpoint",
    code: `# GraphQL Schema & Query Basic Syntax\ntype Course {\n  id: ID!\n  title: String!\n  difficulty: String!\n}\n\nquery GetCourses {\n  courses {\n    id\n    title\n  }\n}`,
    expected: "Returns JSON containing only `id` and `title` fields"
  },
  "mern-fullstack": {
    name: "MERN Stack", runtime: "syntax",
    rule: "MongoDB -> Express -> React -> Node share JSON over clean REST/fetch calls.",
    runCmd: "Start Express API + Vite React frontend",
    code: `// MERN Fetch Integration Pattern (React -> Express API)\nasync function loadCourses() {\n  const res = await fetch("/api/courses");\n  if (!res.ok) throw new Error("API error " + res.status);\n  const data = await res.json();\n  console.log("Courses loaded:", data.length);\n}`,
    expected: "Connects React UI cleanly to Express + MongoDB JSON API"
  },
  json: {
    name: "JSON", runtime: "js",
    rule: "Double quotes strictly on keys & strings; zero trailing commas or comments.",
    runCmd: "Validate via JSON.parse() right here!",
    code: `// Validate JSON Basic Syntax cleanly in JavaScript\nconst rawJson = \`{\n  "platform": "Techspace",\n  "courses": 90,\n  "active": true\n}\`;\nconst parsed = JSON.parse(rawJson);\nconsole.log("Valid JSON:", parsed.platform, parsed.courses);`,
    expected: "Valid JSON: Techspace 90"
  },
  xml: {
    name: "XML", runtime: "syntax",
    rule: "One single root element; every opening tag requires an exact matching closing tag.",
    runCmd: "Parse via DOMParser or xmllint",
    code: `<?xml version="1.0" encoding="UTF-8"?>\n<catalog>\n  <course id="py-101">\n    <title>Python Fundamentals</title>\n    <difficulty>Beginner</difficulty>\n  </course>\n</catalog>`,
    expected: "Well-formed XML document tree validated"
  },
  sql: {
    name: "SQL", runtime: "syntax",
    rule: "SELECT cols FROM table WHERE filter ORDER BY col LIMIT n;",
    runCmd: "sqlite3 techspace.db < query.sql",
    code: `-- SQL Basic Syntax: CREATE TABLE, INSERT & SELECT Query\nCREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  score INTEGER\n);\n\nSELECT name, score\nFROM students\nWHERE score >= 85\nORDER BY score DESC;`,
    expected: "Returns qualifying student rows ordered highest score first"
  },
  mongodb: {
    name: "MongoDB", runtime: "syntax",
    rule: "Store JSON-like documents in collections; query with `find({ filter })`.",
    runCmd: "mongosh -> run query inside database shell",
    code: `// MongoDB Basic Syntax: insertOne & find Filter\ndb.courses.insertOne({\n  slug: "mongodb",\n  level: "Intermediate",\n  tags: ["nosql", "database"]\n});\n\ndb.courses.find({ level: "Intermediate" }, { slug: 1, _id: 0 });`,
    expected: "{ \"slug\": \"mongodb\" }"
  },
  postgresql: {
    name: "PostgreSQL", runtime: "syntax",
    rule: "Supports rich types (`SERIAL`, `JSONB`, `TIMESTAMPTZ`), CTEs (`WITH`), and `RETURNING`.",
    runCmd: "psql -d mydb -f query.sql",
    code: `-- PostgreSQL Basic Syntax: JSONB, Parameter Style & RETURNING\nCREATE TABLE enrollments (\n  id SERIAL PRIMARY KEY,\n  user_id INT NOT NULL,\n  meta JSONB DEFAULT '{}'\n);\n\nINSERT INTO enrollments (user_id, meta)\nVALUES (1, '{"track": "Full-Stack"}')\nRETURNING id, user_id;`,
    expected: "Inserts row atomically and immediately returns id = 1, user_id = 1"
  },
  bash: {
    name: "Bash Shell", runtime: "syntax",
    rule: "No spaces around `=` (`name=\"ok\"`); quote variables `\"$var\"`; pipe with `|`.",
    runCmd: "bash script.sh",
    code: `#!/usr/bin/env bash\nset -euo pipefail\n\nname="Techspace"\nfor i in 1 2 3; do\n  echo "$name step $i"\ndone`,
    expected: "Techspace step 1\nTechspace step 2\nTechspace step 3"
  },
  powershell: {
    name: "PowerShell", runtime: "syntax",
    rule: "Verb-Noun cmdlets (`Get-ChildItem`) pass rich objects cleanly down `|` pipelines.",
    runCmd: "pwsh script.ps1",
    code: `# PowerShell Basic Syntax: Variables ($), Cmdlets & Pipeline\n$courses = @("Python", "Docker", "SQL")\n$courses | Where-Object { $_ -like "*o*" } | ForEach-Object {\n    Write-Output "Track: $_"\n}`,
    expected: "Track: Python\nTrack: Docker"
  },
  yara: {
    name: "YARA", runtime: "syntax",
    rule: "Every rule contains optional `meta:`, `strings:` patterns, and `condition:`.",
    runCmd: "yara rules.yar target_file",
    code: `rule Detect_Suspicious_Script {\n  meta:\n    author = "Techspace"\n  strings:\n    $cmd = "powershell -enc" nocase\n  condition:\n    $cmd\n}`,
    expected: "Flags any scanned file matching case-insensitive encoded command"
  },
  sigma: {
    name: "Sigma", runtime: "syntax",
    rule: "YAML log detection rule with `logsource:`, `detection:`, and `condition:`.",
    runCmd: "sigma convert -t splunk rule.yml",
    code: `title: Suspicious Whoami Execution\nstatus: experimental\nlogsource:\n  category: process_creation\n  product: linux\ndetection:\n  selection:\n    Image|endswith: '/whoami'\n  condition: selection`,
    expected: "Compiles cleanly to Splunk, Elastic KQL, or Sentinel SIEM queries"
  },
  kql: {
    name: "KQL (Kusto)", runtime: "syntax",
    rule: "Start with TableName then pipe `|` into `where`, `summarize`, `project`.",
    runCmd: "Run in Azure Log Analytics / Sentinel query editor",
    code: `// KQL Basic Syntax: Time Filter, Where & Summarize\nSecurityEvent\n| where TimeGenerated > ago(24h)\n| where EventID == 4625\n| summarize FailedLogins = count() by Account\n| top 5 by FailedLogins desc`,
    expected: "Outputs top 5 accounts with failed logins in past 24 hours"
  },
  regex: {
    name: "Regex", runtime: "js",
    rule: "Wrap patterns in `/.../`: `\\d` digits, `\\w` word chars, `^`/`$` start/end anchors.",
    runCmd: "Test live right here in JavaScript Sandbox!",
    code: `// Regex Basic Syntax: Test Emails & Extract Digits in JS\nconst emailRe = /^[\\w.-]+@[\\w.-]+\\.[a-z]{2,}$/i;\nconsole.log("Valid?", emailRe.test("teamtechspace2026@gmail.com"));\nconsole.log("Numbers:", "Room 402 Batch 2026".match(/\\d+/g));`,
    expected: "Valid? true\nNumbers: [\"402\",\"2026\"]"
  },
  "network-security": {
    name: "Network Security", runtime: "syntax",
    rule: "Use parameterized SQL queries, encode HTML output, and enforce RBAC checks.",
    runCmd: "Audit & test against OWASP Top 10 checklist",
    code: `// Defensive Security Example: Parameterized Query (Safe vs Unsafe)\n// SAFE parameterized SQL prevents SQL Injection completely:\nconst userEmail = "asha@example.com";\nconst sql = "SELECT id, role FROM users WHERE email = $1";\nconsole.log("Execute safely with bind param:", sql, [userEmail]);`,
    expected: "Query structure & user data stay strictly separated"
  },
  yaml: {
    name: "YAML", runtime: "syntax",
    rule: "2-space indentation strictly (NO tabs!); keys end with `: `; lists use `- `.",
    runCmd: "yamllint config.yml",
    code: `# YAML Basic Syntax: Scalars, Objects & Lists\napp:\n  name: techspace\n  port: 8080\n  features:\n    - courses\n    - playground`,
    expected: "Parses to { app: { name: 'techspace', port: 8080, features: [...] } }"
  },
  hcl: {
    name: "HCL / Terraform", runtime: "syntax",
    rule: "Declarative `resource \"type\" \"name\" { ... }` blocks define cloud state.",
    runCmd: "terraform init && terraform plan",
    code: `# Terraform HCL Basic Syntax\nvariable "bucket_name" {\n  type    = string\n  default = "techspace-assets"\n}\n\nresource "aws_s3_bucket" "site" {\n  bucket = var.bucket_name\n}`,
    expected: "terraform plan previews 1 S3 bucket resource to create"
  },
  docker: {
    name: "Docker", runtime: "syntax",
    rule: "`FROM` base image -> `WORKDIR` -> copy manifests first -> `CMD` entrypoint.",
    runCmd: "docker build -t my-app . && docker run -p 3000:3000 my-app",
    code: `# Dockerfile Basic Syntax: Node.js Multi-Layer Caching\nFROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nEXPOSE 3000\nCMD ["node", "server.js"]`,
    expected: "Builds cached Alpine Linux container image ready on port 3000"
  },
  kubernetes: {
    name: "Kubernetes", runtime: "syntax",
    rule: "Manifests require `apiVersion`, `kind`, `metadata`, and `spec`.",
    runCmd: "kubectl apply -f deployment.yaml",
    code: `# Kubernetes Deployment Basic Manifest\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web-api\nspec:\n  replicas: 2\n  selector:\n    matchLabels: { app: web-api }\n  template:\n    metadata:\n      labels: { app: web-api }\n    spec:\n      containers:\n        - name: api\n          image: nginx:alpine`,
    expected: "Ensures 2 healthy nginx pods stay running across cluster nodes"
  },
  "aws-cloud": {
    name: "AWS Cloud", runtime: "syntax",
    rule: "Grant least-privilege IAM permissions (`Action` + `Resource`, avoid `*`).",
    runCmd: "aws sts get-caller-identity",
    code: `// AWS IAM Least-Privilege Policy Basic Syntax (JSON)\n{\n  "Version": "2012-10-17",\n  "Statement": [{\n    "Effect": "Allow",\n    "Action": ["s3:GetObject", "s3:PutObject"],\n    "Resource": "arn:aws:s3:::techspace-uploads/*"\n  }]\n}`,
    expected: "Restricts access strictly to read/write inside one specific bucket"
  },
  "git-github": {
    name: "Git & GitHub", runtime: "syntax",
    rule: "Create feature branch -> stage edits -> commit clear message -> pull/push.",
    runCmd: "Run commands cleanly in project terminal",
    code: `# Essential Daily Git Workflow Commands\ngit switch -c feature/navbar\ngit status\ngit add .\ngit commit -m "Improve responsive navbar spacing"\ngit push -u origin feature/navbar`,
    expected: "Safely isolates work on feature branch and opens clean PR"
  },
  "linux-admin": {
    name: "Linux Administration", runtime: "syntax",
    rule: "Check files with `ls -la`, permissions `chmod`, ports `ss -tulnp`, logs `journalctl`.",
    runCmd: "Run inside Linux terminal",
    code: `# Essential Linux Admin Commands\nls -la /var/www\nchmod 750 deploy.sh\nsystemctl status nginx --no-pager\nss -tulnp | grep :8080`,
    expected: "Inspects permissions, systemd service state, and listening ports"
  },
  flutter: {
    name: "Flutter", runtime: "syntax",
    rule: "Compose UI with `Widget build(BuildContext context)` returning Scaffold/Column/Text.",
    runCmd: "flutter run",
    code: `// Flutter StatelessWidget Basic Syntax\nimport 'package:flutter/material.dart';\n\nclass WelcomeCard extends StatelessWidget {\n  const WelcomeCard({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return const Card(\n      child: Padding(padding: EdgeInsets.all(16), child: Text('Hello Flutter!')),\n    );\n  }\n}`,
    expected: "Renders native cross-platform Card widget at 60fps"
  },
  "react-native": {
    name: "React Native", runtime: "syntax",
    rule: "Use native primitives (`<View>`, `<Text>`, `<Pressable>`) styled with StyleSheet.",
    runCmd: "npx expo start",
    code: `// React Native Basic Component Syntax\nimport { View, Text, StyleSheet } from "react-native";\n\nexport default function Badge() {\n  return <View style={styles.box}><Text>Techspace Mobile</Text></View>;\n}\nconst styles = StyleSheet.create({ box: { padding: 12, borderRadius: 8 } });`,
    expected: "Compiles to native iOS/Android text inside padded container"
  },
  "unity-csharp": {
    name: "Unity C#", runtime: "syntax",
    rule: "Inherit `MonoBehaviour`; read input in `Update()`, move Rigidbody in `FixedUpdate()`.",
    runCmd: "Attach script cleanly to GameObject in Unity Editor",
    code: `// Unity C# MonoBehaviour Movement Starter\nusing UnityEngine;\n\npublic class PlayerMove : MonoBehaviour {\n    public float speed = 5f;\n    void Update() {\n        float x = Input.GetAxis("Horizontal");\n        transform.Translate(Vector3.right * x * speed * Time.deltaTime);\n    }\n}`,
    expected: "Moves GameObject smoothly frame-rate independently left & right"
  },
  godot: {
    name: "Godot (GDScript)", runtime: "syntax",
    rule: "`extends Node` at top; `_physics_process(delta)` steps game movement cleanly.",
    runCmd: "Press F5 inside Godot Editor",
    code: `# Godot 4 GDScript Character Movement Starter\nextends CharacterBody2D\n@export var speed: float = 250.0\n\nfunc _physics_process(_delta: float) -> void:\n    var dir := Input.get_axis("ui_left", "ui_right")\n    velocity.x = dir * speed\n    move_and_slide()`,
    expected: "Smoothly moves 2D character with built-in collision sliding"
  },
  "embedded-c": {
    name: "Embedded C", runtime: "syntax",
    rule: "Use `<stdint.h>` (`uint8_t`, `uint32_t`), bitwise masks `|=` / `&= ~`, and `volatile`.",
    runCmd: "arm-none-eabi-gcc / avr-gcc firmware build",
    code: `// Embedded C Basic GPIO Bit-Toggle Syntax\n#include <stdint.h>\n#define LED_PIN (1U << 5)\n\nvolatile uint32_t GPIO_ODR = 0;\nint main(void) {\n    GPIO_ODR |= LED_PIN;   // Turn LED ON safely without changing other pins\n    GPIO_ODR &= ~LED_PIN;  // Turn LED OFF safely\n    return 0;\n}`,
    expected: "Sets bit 5 cleanly to 1 then clears bit 5 to 0"
  },
  micropython: {
    name: "MicroPython", runtime: "syntax",
    rule: "Import `Pin` from `machine`; blink LEDs or read ADC sensors smoothly.",
    runCmd: "mpremote run main.py",
    code: `# MicroPython LED Blink Basic Syntax\nfrom machine import Pin\nimport time\n\nled = Pin(2, Pin.OUT)\nfor _ in range(3):\n    led.toggle()\n    time.sleep_ms(500)`,
    expected: "Toggles GPIO pin 2 cleanly every 500ms on ESP32/Pico"
  },
  matlab: {
    name: "MATLAB", runtime: "syntax",
    rule: "Vectors use `[1 2 3]`; `.*` multiplies element-wise; `%` begins comments.",
    runCmd: "matlab -batch \"run('script.m')\"",
    code: `% MATLAB Basic Syntax: Vector & Element-Wise Math (.*)\nx = 0:2:6;\ny = x .* 2;\ndisp(y)`,
    expected: "0  4  8  12"
  },
  verilog: {
    name: "Verilog", runtime: "syntax",
    rule: "Use `=` inside `always @(*)` combinational logic and `<=` inside `posedge clk` flip-flops.",
    runCmd: "iverilog sim.v -o sim && vvp sim",
    code: `// Verilog Basic Syntax: D Flip-Flop with Async Reset\nmodule dff(input clk, rst, d, output reg q);\n  always @(posedge clk or posedge rst) begin\n    if (rst) q <= 1'b0;\n    else     q <= d;\n  end\nendmodule`,
    expected: "Latches input d cleanly on every rising clock edge"
  },
  vhdl: {
    name: "VHDL", runtime: "syntax",
    rule: "Entity declares ports; Architecture defines `process(clk)` behavior using `<=`.",
    runCmd: "ghdl -a design.vhd && ghdl -e design",
    code: `-- VHDL Basic Syntax: Entity & Synchronous Process\nlibrary ieee; use ieee.std_logic_1164.all;\nentity reg1 is port(clk, d: in std_logic; q: out std_logic); end entity;\narchitecture rtl of reg1 is begin\n  process(clk) begin\n    if rising_edge(clk) then q <= d; end if;\n  end process;\nend architecture;`,
    expected: "Synthesizes a standard FPGA D flip-flop register"
  },
  systemverilog: {
    name: "SystemVerilog", runtime: "syntax",
    rule: "Use unified `logic` type, `always_comb`, `always_ff`, and typed `enum` FSMs.",
    runCmd: "verilator --lint-only design.sv",
    code: `// SystemVerilog Basic Syntax: logic & always_ff\nmodule counter(input logic clk, rst, output logic [3:0] count);\n  always_ff @(posedge clk) begin\n    if (rst) count <= 4'd0;\n    else     count <= count + 1'b1;\n  end\nendmodule`,
    expected: "4-bit synchronous binary counter counting 0..15 cleanly"
  },
  "ladder-logic": {
    name: "Ladder Logic (PLC)", runtime: "syntax",
    rule: "Normally Open `--| |--` passes on TRUE; Seal-in branch latches Coil `--( )--`.",
    runCmd: "Import rung cleanly in PLC Studio / OpenPLC",
    code: `(* PLC Ladder Logic Rung Text Representation *)\n|---[ Start_PB ]---+---[/ Stop_NC ]---( Motor_Coil )---|\n|                  |\n|---[ Motor_Coil ]-+`,
    expected: "Pressing Start_PB latches Motor_Coil ON until fail-safe Stop_NC opens"
  },
  "structured-text": {
    name: "Structured Text (IEC 61131)", runtime: "syntax",
    rule: "Assign with `:=`; blocks end with `END_IF;`, `END_CASE;`; statements end with `;`.",
    runCmd: "Compile in CODESYS / OpenPLC Structured Text block",
    code: `(* Structured Text Basic Syntax *)\nIF Temperature > 75.0 AND NOT Fault THEN\n    CoolingFan := TRUE;\nELSE\n    CoolingFan := FALSE;\nEND_IF;`,
    expected: "Drives CoolingFan safely when temperature threshold exceeded"
  },
  labview: {
    name: "LabVIEW (Dataflow G)", runtime: "syntax",
    rule: "Nodes execute strictly when ALL wired input data arrives; pass Error Clusters cleanly.",
    runCmd: "Build Block Diagram VI in LabVIEW",
    code: `// LabVIEW Dataflow Equivalent Logic\n[Sensor Read VI] --(Value, ErrorOut)--> [Scale * 1.8 + 32] --(TempF)--> [Waveform Chart]`,
    expected: "Visual block diagram triggers strictly in dataflow order with error safety"
  },
  mqtt: {
    name: "MQTT", runtime: "syntax",
    rule: "Hierarchical topics `home/room/temp`; `+` single-level wildcard, `#` multi-level.",
    runCmd: "mosquitto_pub -t 'sensors/room1/temp' -m '24.5'",
    code: `# MQTT Python Client (paho-mqtt) Basic Syntax\n# Subscribe to: sensors/+/temp\nimport json\npayload = json.dumps({"device": "node-1", "tempC": 24.5})\nprint("Publish topic=sensors/node1/temp payload=", payload)`,
    expected: "Publish topic=sensors/node1/temp payload= {\"device\": \"node-1\", \"tempC\": 24.5}"
  },
  tcl: {
    name: "Tcl", runtime: "syntax",
    rule: "Everything is a command (`cmd arg1 arg2`); `{}` blocks defer `$var` substitution.",
    runCmd: "tclsh script.tcl",
    code: `# Tcl Basic Syntax: set, expr, proc & puts\nproc add {a b} {\n    return [expr {$a + $b}]\n}\nputs "Result: [add 12 8]"`,
    expected: "Result: 20"
  }
};

// Immediately register Python Data Science / ML / AI technologies so ALL 90 catalog items
// are ready synchronously before playground.js renders the dropdown.
(function () {
  const map = window.TECHSPACE_PLAYGROUND_SYNTAX;
  const pythonLibs = {
    numpy: `# NumPy Basic Syntax: Arrays & Vectorized Math\n# pip install numpy (standard local Python)\ndata = [10, 20, 30, 40]\nprint("Doubled (pure Python preview):", [x * 2 for x in data])`,
    pandas: `# Pandas Basic Syntax Preview\n# import pandas as pd -> df = pd.read_csv('data.csv')\nrows = [{"name": "Asha", "score": 92}, {"name": "Leo", "score": 85}]\nprint("Average:", sum(r["score"] for r in rows) / len(rows))`,
    matplotlib: `# Matplotlib OO Plot Pattern\n# fig, ax = plt.subplots(); ax.plot([1,2,3], [2,5,9]); fig.savefig('out.png')\nprint("Create Figure + Axes first, plot data, then call savefig!")`,
    seaborn: `# Seaborn Statistical Chart Pattern\n# sns.histplot(data=df, x="score", kde=True)\nprint("Seaborn maps tidy DataFrame columns to x, y, and hue!")`,
    scipy: `# SciPy Statistical & Optimization Pattern\n# from scipy import stats, optimize\nprint("SciPy solves integrals, curve fits, and t-tests via NumPy!")`,
    plotly: `# Plotly Express Interactive Chart Pattern\n# fig = px.scatter(df, x="hours", y="score"); fig.write_html("chart.html")\nprint("Plotly builds zoomable HTML charts with interactive tooltips!")`,
    jupyter: `# Jupyter Workflow Pattern\n# Use %timeit for benchmarks & Restart + Run All before sharing!\nprint("In [1]: Cell execution succeeded cleanly!")`,
    ai: `# AI State Search / Heuristic Basic Syntax\ndef manhattan(a, b):\n    return abs(a[0] - b[0]) + abs(a[1] - b[1])\nprint("Manhattan distance:", manhattan((0, 0), (3, 4)))`,
    "machine-learning": `# ML Train/Test Split & Accuracy Basic Syntax\ny_true = [1, 0, 1, 1]\ny_pred = [1, 0, 0, 1]\nacc = sum(t == p for t, p in zip(y_true, y_pred)) / len(y_true)\nprint("Accuracy:", acc)`,
    "deep-learning": `# Neural Layer Forward Step Basic Syntax\nx, w, b = 2.0, 1.5, -1.0\nrelu = max(0.0, w * x + b)\nprint("ReLU output:", relu)`,
    "generative-ai": `# Structured LLM Prompt Template Basic Syntax\ntopic = "RAG Embeddings"\nprompt = f"Explain {topic} in 2 crisp bullet points for beginners."\nprint(prompt)`,
    tensorflow: `# TensorFlow Keras Layer Pattern\n# model = tf.keras.Sequential([tf.keras.layers.Dense(64, activation='relu')])\nprint("Sequential -> compile(optimizer='adamW') -> fit()")`,
    pytorch: `# PyTorch Training Step Pattern\n# optimizer.zero_grad(); loss = criterion(model(x), y); loss.backward(); optimizer.step()\nprint("5-step loop: forward -> loss -> zero_grad -> backward -> step")`,
    "scikit-learn": `# scikit-learn Pipeline Pattern\n# make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)\nprint("Fit scalers strictly inside Pipelines to prevent data leakage!")`,
    "neural-networks": `# Artificial Neuron Computation\ninputs = [1.0, 2.0]\nweights = [0.6, 0.4]\nbias = 0.1\nz = sum(i * w for i, w in zip(inputs, weights)) + bias\nprint("Neuron sum:", round(z, 2), "ReLU:", round(max(0.0, z), 2))`,
    nlp: `# NLP Word Frequency Basic Syntax\ntext = "learn python learn ai build projects".split()\nfreq = {w: text.count(w) for w in set(text)}\nprint("Token counts:", freq)`,
    "computer-vision": `# Computer Vision IoU Overlap Basic Syntax\n# Intersection over Union evaluates object detection bounding boxes\nintersection = 20\nunion = 80\nprint("Bounding Box IoU:", intersection / union)`
  };

  for (const [id, code] of Object.entries(pythonLibs)) {
    if (!map[id]) {
      const tech = (window.TECHSPACE_TECHS || []).find(t => t.id === id);
      map[id] = {
        name: tech ? tech.name : id,
        runtime: "py",
        rule: "Valid Python 3 syntax; runs directly in Pyodide sandbox or local Python venv.",
        runCmd: "python script.py (or click Run to preview in Pyodide!)",
        code,
        expected: "Prints clean numeric/text calculation directly in Console"
      };
    }
  }
})();
